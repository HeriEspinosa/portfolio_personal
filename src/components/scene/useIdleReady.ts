"use client";

import { useEffect, useState } from "react";

/** Margen máximo de espera si el navegador nunca queda ocioso. */
const IDLE_TIMEOUT_MS = 2500;
/** Respaldo para navegadores sin requestIdleCallback (Safari antiguo). */
const FALLBACK_DELAY_MS = 300;

/**
 * Devuelve true cuando la página terminó de cargar y el navegador queda ocioso.
 * Sirve para diferir trabajo costoso no crítico (crear el contexto WebGL bloquea
 * el hilo principal ~1 s en GPUs integradas) y que no compita con la primera
 * pintura, la hidratación ni las primeras interacciones.
 */
export function useIdleReady(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idleId: number | undefined;
    let timerId: number | undefined;
    const markReady = () => setReady(true);

    const schedule = () => {
      // Las tipificaciones DOM lo dan por existente, pero Safari < 18 no lo implementa.
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(markReady, { timeout: IDLE_TIMEOUT_MS });
      } else {
        timerId = window.setTimeout(markReady, FALLBACK_DELAY_MS);
      }
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  return ready;
}
