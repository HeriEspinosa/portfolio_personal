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
  const [caps, setCaps] = useState<Capabilities | null>(null);
  const [lite, setLite] = useState(false);
  const source = useSceneTarget();

  useEffect(() => {
    setCaps(detect());
    setLite(readLitePreference());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setCaps(detect());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Sin WebGL queda el fondo CSS (gradiente) definido en globals.css.
  if (!caps?.webgl) return null;

  const mode: SceneMode = caps.reducedMotion ? "static" : lite ? "lite" : "full";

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
