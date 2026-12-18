"use client";

import { useEffect, useState } from "react";

export type SceneTarget = { shape: number; alpha: number; x: number; y: number; scale: number };

/**
 * Fuente del objetivo de la escena. El objetivo se lee en cada frame desde `target`
 * (sin re-renderizar React); `subscribe` permite reaccionar cuando cambia, para que
 * los modos que dibujan bajo demanda pidan un frame solo cuando hace falta.
 */
export type SceneTargetSource = {
  target: React.RefObject<SceneTarget>;
  /** Registra un callback para cada cambio de objetivo. Devuelve la función para cancelarlo. */
  subscribe: (listener: () => void) => () => void;
};

type WritableSceneTargetSource = SceneTargetSource & { set: (next: SceneTarget) => void };

const DESKTOP_QUERY = "(min-width: 900px)";
const INITIAL_TARGET: SceneTarget = { shape: 0, alpha: 1, x: 0, y: 0, scale: 1 };

function createSceneTargetSource(): WritableSceneTargetSource {
  const listeners = new Set<() => void>();
  const target = { current: INITIAL_TARGET };
  return {
    target,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    set(next) {
      target.current = next;
      listeners.forEach((listener) => listener());
    },
  };
}

/**
 * Observa las secciones marcadas con data-shape y data-side, y traduce
 * la sección activa en el objetivo hacia el que se anima la escena.
 */
export function useSceneTarget(): SceneTargetSource {
  // Se crea una sola vez: la identidad estable evita re-suscripciones.
  const [source] = useState(createSceneTargetSource);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-shape]"));
    if (sections.length === 0) return;

    let active: HTMLElement | undefined = sections[0];

    const apply = (el: HTMLElement) => {
      active = el;
      const shape = Number(el.dataset.shape ?? 0);
      const side = el.dataset.side ?? "center";
      const isDesktop = desktop.matches;
      const x = !isDesktop ? 0 : side === "right" ? 2.7 : side === "left" ? -2.7 : 0;
      const alpha = Number(el.dataset.alpha ?? 0.6);
      source.set({
        shape: Number.isFinite(shape) ? shape : 0,
        // En móvil el texto va encima de la escena: se atenúa para mantener el contraste.
        alpha: isDesktop ? alpha : Math.min(alpha, 0.4),
        x,
        y: isDesktop ? 0 : 1.2,
        scale: isDesktop ? 0.82 : 0.62,
      });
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
    if (active) apply(active);

    // Al cruzar el breakpoint (rotar la tablet, redimensionar) se recalcula la posición
    // de la sección activa; antes quedaba la de escritorio hasta el siguiente cambio de sección.
    const onBreakpoint = () => {
      if (active) apply(active);
    };
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [source]);

  return source;
}
