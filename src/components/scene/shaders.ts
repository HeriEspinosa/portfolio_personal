export const vertexShader = /* glsl */ `
  attribute vec3 aCore;
  attribute vec3 aDatabase;
  attribute vec3 aKnot;
  attribute vec3 aWave;
  attribute float aSeed;

  uniform float uMorph;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;

  varying float vSeed;
  varying float vDepth;

  float ease(float x) { return x * x * (3.0 - 2.0 * x); }

  void main() {
    float m = clamp(uMorph, 0.0, 3.0);
    // Cada partícula llega con un pequeño desfase: la transición se siente orgánica.
    float lag = aSeed * 0.35;
    vec3 p = mix(aCore, aDatabase, ease(clamp((m - lag) / 0.65, 0.0, 1.0)));
    p = mix(p, aKnot, ease(clamp((m - 1.0 - lag) / 0.65, 0.0, 1.0)));
    p = mix(p, aWave, ease(clamp((m - 2.0 - lag) / 0.65, 0.0, 1.0)));

    float t = uTime * 0.6 + aSeed * 6.2831;
    p += 0.035 * vec3(sin(t + p.y * 2.1), cos(t * 0.9 + p.z * 1.7), sin(t * 1.1 + p.x * 1.9));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.45 + aSeed * 0.9) / -mv.z;
    vSeed = aSeed;
    vDepth = clamp((-mv.z - 4.0) / 6.0, 0.0, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  uniform vec3 uBone;
  uniform vec3 uEmber;
  uniform float uAlpha;

  varying float vSeed;
  varying float vDepth;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, d);
    vec3 color = vSeed > 0.86 ? uEmber : uBone;
    float alpha = glow * uAlpha * mix(1.0, 0.35, vDepth) * (vSeed > 0.86 ? 1.0 : 0.7);
    gl_FragColor = vec4(color, alpha);
  }
`;
