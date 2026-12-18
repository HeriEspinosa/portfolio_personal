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

/** Paso máximo de simulación por frame: evita saltos tras una pausa o un frame lento. */
const MAX_DT = 0.05;
/** Orientación fija de la nube cuando no hay animación continua. */
const STILL_ROTATION = { x: 0.25, y: 0.6, z: 0 } as const;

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

  // Modos bajo demanda ("lite" y "static"): sin bucle continuo. Se pide un único frame al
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
    const goal = target.current;
    const u = m.uniforms as typeof uniforms;

    // "lite" y "static": la escena salta directamente al objetivo en un solo frame.
    // En equipos lentos cada frame cuesta ~80 ms; interpolar obligaría a encadenar
    // decenas de ellos y el scroll iría a saltos durante cada cambio de sección.
    if (mode !== "full") {
      u.uMorph.value = goal.shape;
      u.uAlpha.value = goal.alpha;
      p.position.set(goal.x, goal.y, 0);
      p.scale.setScalar(goal.scale);
      p.rotation.set(STILL_ROTATION.x, STILL_ROTATION.y, STILL_ROTATION.z);
      return;
    }

    const dt = Math.min(rawDt, MAX_DT);
    u.uTime.value += dt;
    u.uMorph.value = damp(u.uMorph.value, goal.shape, 2.2, dt);
    u.uAlpha.value = damp(u.uAlpha.value, goal.alpha, 3, dt);
    p.position.x = damp(p.position.x, goal.x, 2.5, dt);
    p.position.y = damp(p.position.y, goal.y, 2.5, dt);
    p.scale.setScalar(damp(p.scale.x, goal.scale, 2.5, dt));
    p.rotation.y += dt * 0.08;
    p.rotation.x = damp(p.rotation.x, 0.2 + pointer.current.y * 0.18, 2, dt);
    p.rotation.z = damp(p.rotation.z, pointer.current.x * -0.12, 2, dt);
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
