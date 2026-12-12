"use client";

import dynamic from "next/dynamic";

// three.js solo se descarga en el cliente y después del primer render.
const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

export function BackgroundScene() {
  return (
    <div className="scene-layer" aria-hidden>
      <SceneCanvas />
    </div>
  );
}
