"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { ParticleCore } from "./ParticleCore";
import { useSceneTarget } from "./useSceneTarget";

type Capabilities = { webgl: boolean; reducedMotion: boolean; count: number };

function detect(): Capabilities {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let webgl = false;
  try {
    const c = document.createElement("canvas");
    webgl = Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  const small = window.matchMedia("(max-width: 767px)").matches;
  const lowEnd = (navigator.hardwareConcurrency ?? 8) <= 4;
  return { webgl, reducedMotion, count: small || lowEnd ? 7000 : 18000 };
}

export default function SceneCanvas() {
  const [caps, setCaps] = useState<Capabilities | null>(null);
  const target = useSceneTarget();

  useEffect(() => {
    setCaps(detect());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setCaps(detect());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Sin WebGL queda el fondo CSS (gradiente) definido en globals.css.
  if (!caps?.webgl) return null;

  return (
    <Canvas
      aria-hidden
      className="scene-canvas"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      frameloop={caps.reducedMotion ? "demand" : "always"}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      <ParticleCore count={caps.count} reducedMotion={caps.reducedMotion} target={target} />
    </Canvas>
  );
}
