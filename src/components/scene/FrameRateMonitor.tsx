"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

/** Los primeros frames incluyen la compilación de shaders y no representan el ritmo real. */
const WARMUP_SECONDS = 1.5;
/** Duración de cada ventana de medición. */
const WINDOW_SECONDS = 2;
/** Por debajo de este ritmo la animación continua se percibe a saltos y frena el scroll. */
const MIN_FPS = 40;
/** Un hueco mayor indica pestaña oculta o pausa del navegador: la ventana se descarta. */
const MAX_FRAME_GAP_SECONDS = 1;

type Props = { onLowFrameRate: () => void };

/**
 * Mide los FPS reales de la escena dentro del bucle de render y avisa una sola vez
 * si una ventana completa queda por debajo de MIN_FPS. No dibuja nada.
 */
export function FrameRateMonitor({ onLowFrameRate }: Props) {
  const stats = useRef({ warmup: 0, elapsed: 0, frames: 0, reported: false });

  useFrame((_, dt) => {
    const s = stats.current;
    if (s.reported) return;
    if (s.warmup < WARMUP_SECONDS) {
      s.warmup += dt;
      return;
    }
    if (dt > MAX_FRAME_GAP_SECONDS) {
      s.elapsed = 0;
      s.frames = 0;
      return;
    }
    s.elapsed += dt;
    s.frames += 1;
    if (s.elapsed < WINDOW_SECONDS) return;

    if (s.frames / s.elapsed < MIN_FPS) {
      s.reported = true;
      onLowFrameRate();
      return;
    }
    s.elapsed = 0;
    s.frames = 0;
  });

  return null;
}
