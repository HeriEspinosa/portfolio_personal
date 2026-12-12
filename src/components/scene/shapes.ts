/**
 * Generadores deterministas de nubes de puntos. Cada forma devuelve
 * un Float32Array de longitud count * 3 para usarse como atributo del shader.
 * Se usa un PRNG con semilla para que SSR/cliente y recargas sean estables.
 */

export type ShapeName = "core" | "database" | "knot" | "wave";
export const SHAPES: readonly ShapeName[] = ["core", "database", "knot", "wave"] as const;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TAU = Math.PI * 2;

/** Núcleo neuronal: esfera de Fibonacci con un interior disperso. */
function core(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const tilt = 0.42;
  for (let i = 0; i < count; i++) {
    // ~22% de las partículas forman un anillo orbital inclinado alrededor del núcleo.
    if (rand() < 0.22) {
      const a = rand() * TAU;
      const r = 2.75 + rand() * 0.55 + (rand() < 0.15 ? 0.5 : 0);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const yy = (rand() - 0.5) * 0.06;
      out[i * 3] = x;
      out[i * 3 + 1] = yy * Math.cos(tilt) - z * Math.sin(tilt);
      out[i * 3 + 2] = yy * Math.sin(tilt) + z * Math.cos(tilt);
      continue;
    }
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const shell = rand() < 0.8 ? 1.9 : 0.4 + rand() * 1.4;
    const jitter = 1 + (rand() - 0.5) * 0.04;
    out[i * 3] = Math.cos(theta) * radius * shell * jitter;
    out[i * 3 + 1] = y * shell * jitter;
    out[i * 3 + 2] = Math.sin(theta) * radius * shell * jitter;
  }
  return out;
}

/** Tres discos apilados: el icono universal de una base de datos. */
function database(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3);
  const r = 1.75;
  for (let i = 0; i < count; i++) {
    const level = Math.floor(rand() * 3);
    const baseY = (level - 1) * 1.05;
    const a = rand() * TAU;
    const onRim = rand() < 0.35;
    const y = onRim ? baseY + (rand() < 0.5 ? 0.38 : -0.38) : baseY + (rand() - 0.5) * 0.76;
    const rr = onRim && rand() < 0.4 ? r * Math.sqrt(rand()) : r;
    out[i * 3] = Math.cos(a) * rr;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = Math.sin(a) * rr;
  }
  return out;
}

/** Nudo toroidal (2,3): integraciones que se entrelazan. */
function knot(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3);
  const p = 2;
  const q = 3;
  for (let i = 0; i < count; i++) {
    const t = rand() * TAU;
    const rq = 1.35 + 0.55 * Math.cos(q * t);
    const cx = rq * Math.cos(p * t);
    const cy = 0.55 * Math.sin(q * t) * 1.6;
    const cz = rq * Math.sin(p * t);
    const s = 0.22 * Math.sqrt(rand());
    const a = rand() * TAU;
    out[i * 3] = cx + Math.cos(a) * s;
    out[i * 3 + 1] = cy + Math.sin(a) * s;
    out[i * 3 + 2] = cz + (rand() - 0.5) * s * 2;
  }
  return out;
}

/** Malla ondulada: una señal abierta, para el cierre y contacto. */
function wave(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const x = (rand() - 0.5) * 9;
    const z = (rand() - 0.5) * 6;
    const y = Math.sin(x * 0.9) * 0.35 + Math.cos(z * 1.3 + x * 0.4) * 0.3;
    out[i * 3] = x;
    out[i * 3 + 1] = y - 1.7;
    out[i * 3 + 2] = z;
  }
  return out;
}

const GENERATORS: Record<ShapeName, (count: number, rand: () => number) => Float32Array> = {
  core,
  database,
  knot,
  wave,
};

export function buildShapes(count: number): { positions: Record<ShapeName, Float32Array>; seeds: Float32Array } {
  const positions = {} as Record<ShapeName, Float32Array>;
  SHAPES.forEach((name, idx) => {
    positions[name] = GENERATORS[name](count, mulberry32(1337 + idx * 97));
  });
  const rand = mulberry32(42);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) seeds[i] = rand();
  return { positions, seeds };
}
