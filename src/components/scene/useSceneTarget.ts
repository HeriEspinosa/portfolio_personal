"use client";

import { useEffect, useRef } from "react";

export type SceneTarget = { shape: number; alpha: number; x: number; y: number; scale: number };

const DESKTOP_QUERY = "(min-width: 900px)";

/**
 * Observa las secciones marcadas con data-shape y data-side, y traduce
 * la sección activa en el objetivo hacia el que se anima la escena.
 * Se usa un ref (no estado) para no re-renderizar React en cada scroll.
 */
export function useSceneTarget(): React.RefObject<SceneTarget> {
  const target = useRef<SceneTarget>({ shape: 0, alpha: 1, x: 0, y: 0, scale: 1 });

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-shape]"));
    if (sections.length === 0) return;

    const apply = (el: HTMLElement) => {
      const shape = Number(el.dataset.shape ?? 0);
      const side = el.dataset.side ?? "center";
      const isDesktop = desktop.matches;
      const x = !isDesktop ? 0 : side === "right" ? 2.7 : side === "left" ? -2.7 : 0;
      const alpha = Number(el.dataset.alpha ?? 0.6);
      target.current = {
        shape: Number.isFinite(shape) ? shape : 0,
        // En móvil el texto va encima de la escena: se atenúa para mantener el contraste.
        alpha: isDesktop ? alpha : Math.min(alpha, 0.4),
        x,
        y: isDesktop ? 0 : 1.2,
        scale: isDesktop ? 0.82 : 0.62,
      };
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        const last = visible[visible.length - 1];
        if (last) apply(last.target as HTMLElement);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    if (sections[0]) apply(sections[0]);
    return () => observer.disconnect();
  }, []);

  return target;
}
