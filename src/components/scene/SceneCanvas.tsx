"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { FrameRateMonitor } from "./FrameRateMonitor";
import { ParticleCore } from "./ParticleCore";
import { persistLitePreference, readLitePreference, type SceneMode } from "./sceneMode";
import { useSceneTarget } from "./useSceneTarget";

type Capabilities = { webgl: boolean; reducedMotion: boolean; count: number };

/** Comprueba soporte WebGL y libera el contexto de prueba de inmediato. */
function supportsWebgl(): boolean {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    if (!gl) return false;
    // Los navegadores limitan los contextos WebGL activos: no se retiene el de prueba.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function detect(): Capabilities {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 767px)").matches;
  const lowEnd = (navigator.hardwareConcurrency ?? 8) <= 4;
  return { webgl: supportsWebgl(), reducedMotion, count: small || lowEnd ? 7000 : 18000 };
}

export default function SceneCanvas() {
  // El componente solo se monta en el cliente (dynamic con ssr: false en BackgroundScene),
  // así que window existe y las capacidades se leen al crear el estado, sin render extra.
  const [caps, setCaps] = useState<Capabilities>(detect);
  const [lite, setLite] = useState(readLitePreference);
  const source = useSceneTarget();

  // Solo se suscribe a cambios de "reducir movimiento" hechos con la página abierta.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setCaps(detect());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const mode: SceneMode | null = !caps.webgl ? null : caps.reducedMotion ? "static" : lite ? "lite" : "full";

  // Expone el modo en <html data-scene> para que el CSS adapte lo que depende de él
  // (p. ej. en "lite" se quita el desenfoque de los paneles de vidrio).
  useEffect(() => {
    if (!mode) return;
    const root = document.documentElement;
    root.dataset.scene = mode;
    return () => {
      delete root.dataset.scene;
    };
  }, [mode]);

  // Sin WebGL queda el fondo CSS (gradiente) definido en globals.css.
  if (!mode) return null;

  // Si el equipo no sostiene la animación continua, se pasa a "lite" para el resto de la sesión.
  const degradeToLite = () => {
    persistLitePreference();
    setLite(true);
  };

  return (
    <Canvas
      aria-hidden
      className="scene-canvas"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      frameloop={mode === "full" ? "always" : "demand"}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      <ParticleCore count={caps.count} mode={mode} source={source} />
      {mode === "full" && <FrameRateMonitor onLowFrameRate={degradeToLite} />}
    </Canvas>
  );
}
