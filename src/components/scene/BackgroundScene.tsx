"use client";

import dynamic from "next/dynamic";
import { useIdleReady } from "./useIdleReady";

// three.js solo se descarga en el cliente y después del primer render.
const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

export function BackgroundScene() {
  // La escena es decorativa: se monta cuando el navegador queda ocioso para que crear
  // el contexto WebGL no retrase la primera pintura, la hidratación ni las interacciones.
  const ready = useIdleReady();

  return (
    <div className="scene-layer" aria-hidden>
      {ready && <SceneCanvas />}
    </div>
  );
}
