"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, type Points, type ShaderMaterial } from "three";
import { buildShapes } from "./shapes";
import { fragmentShader, vertexShader } from "./shaders";
import type { SceneMode } from "./sceneMode";
import type { SceneTargetSource } from "./useSceneTarget";

type Props = {
  count: number;
  mode: SceneMode;
  source: SceneTargetSource;
};

const damp = (current: number, goal: number, lambda: number, dt: number): number =>
  current + (goal - current) * (1 - Math.exp(-lambda * dt));

/**
 * Diferencia por debajo de la cual una interpolación se considera terminada.
 * 5e-3 unidades equivalen a menos de 1 px en pantalla: el corte es imperceptible.
 */
const SETTLE_EPSILON = 5e-3;
const isNear = (a: number, b: number): boolean => Math.abs(a - b) < SETTLE_EPSILON;

/**
 * Paso máximo de simulación por frame. Evita saltos tras una pausa, pero en modo "lite"
 * (equipos lentos, ~10-20 FPS) se permite un paso mayor para que la transición dure lo
 * mismo en tiempo real y no se alargue generando más frames lentos.
 */
const MAX_DT: Record<SceneMode, number> = { full: 0.05, lite: 0.1, static: 0.05 };

export function ParticleCore({ count, mode, source }: Props) {
  const { target } = source;
  const points = useRef<Points>(null);
  const material = useRef<ShaderMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { gl, invalidate } = useThree();

  const geometry = useMemo(() => {
    const { positions, seeds } = buildShapes(count);
    const g = new BufferGeometry();
    // "position" es obligatorio para el frustum culling; usamos la forma inicial.
    g.setAttribute("position", new BufferAttribute(positions.core, 3));
    g.setAttribute("aCore", new BufferAttribute(positions.core, 3));
    g.setAttribute("aDatabase", new BufferAttribute(positions.database, 3));
    g.setAttribute("aKnot", new BufferAttribute(positions.knot, 3));
    g.setAttribute("aWave", new BufferAttribute(positions.wave, 3));
    g.setAttribute("aSeed", new BufferAttribute(seeds, 1));
    g.computeBoundingSphere();
    if (g.boundingSphere) g.boundingSphere.radius = 6;
    return g;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uMorph: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: 34 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.75) },
      uAlpha: { value: 1 },
      uBone: { value: new Color("#ece6da") },
      uEmber: { value: new Color("#ff5b2e") },
    }),
    [gl],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  // La reacción al puntero solo existe en modo "full": en los demás cada movimiento
  // del ratón obligaría a dibujar frames.
  useEffect(() => {
    if (mode !== "full") return;
    const tilt = pointer.current;
    const onMove = (e: PointerEvent) => {
      tilt.x = (e.clientX / window.innerWidth) * 2 - 1;
      tilt.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      tilt.x = 0;
      tilt.y = 0;
    };
  }, [mode]);

  // Modos bajo demanda ("lite" y "static"): sin bucle continuo. Se pide un frame al
  // cambiar de sección o de tamaño, y uno al entrar en el modo para asentar la escena.
  useEffect(() => {
    if (mode === "full") return;
    const redraw = () => invalidate();
    redraw();
    const unsubscribe = source.subscribe(redraw);
    window.addEventListener("resize", redraw);
    return () => {
      unsubscribe();
      window.removeEventListener("resize", redraw);
    };
  }, [mode, source, invalidate]);

  useFrame((_, rawDt) => {
    const p = points.current;
    const m = material.current;
    if (!p || !m) return;
    const dt = Math.min(rawDt, MAX_DT[mode]);
    const goal = target.current;
    const u = m.uniforms as typeof uniforms;

    if (mode === "static") {
      u.uMorph.value = goal.shape;
      u.uAlpha.value = goal.alpha;
      p.position.set(goal.x, goal.y, 0);
      p.scale.setScalar(goal.scale);
      p.rotation.set(0.25, 0.6, 0);
      return;
    }

    const tiltX = 0.2 + pointer.current.y * 0.18;
    const tiltZ = pointer.current.x * -0.12;

    // La deriva ambiental (tiempo del shader y giro lento) solo corre en modo "full".
    if (mode === "full") {
      u.uTime.value += dt;
      p.rotation.y += dt * 0.08;
    }
    u.uMorph.value = damp(u.uMorph.value, goal.shape, 2.2, dt);
    u.uAlpha.value = damp(u.uAlpha.value, goal.alpha, 3, dt);
    p.position.x = damp(p.position.x, goal.x, 2.5, dt);
    p.position.y = damp(p.position.y, goal.y, 2.5, dt);
    p.scale.setScalar(damp(p.scale.x, goal.scale, 2.5, dt));
    p.rotation.x = damp(p.rotation.x, tiltX, 2, dt);
    p.rotation.z = damp(p.rotation.z, tiltZ, 2, dt);

    // En modo "lite" se siguen pidiendo frames solo mientras la transición no termina.
    if (mode !== "lite") return;
    const settled =
      isNear(u.uMorph.value, goal.shape) &&
      isNear(u.uAlpha.value, goal.alpha) &&
      isNear(p.position.x, goal.x) &&
      isNear(p.position.y, goal.y) &&
      isNear(p.scale.x, goal.scale) &&
      isNear(p.rotation.x, tiltX) &&
      isNear(p.rotation.z, tiltZ);
    if (!settled) invalidate();
  });

  return (
    <points ref={points} geometry={geometry}>
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
