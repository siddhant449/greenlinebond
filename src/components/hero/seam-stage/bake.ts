import * as THREE from "three";

/* ------------------------------------------------------------------------ *
 * One-off GPU bakes, run once at load into render targets (with mipmaps):
 *  - the 18 mm ply edge (albedo, plus normal + roughness), and
 *  - each board's soft ground shadow from the softbox key and its ambient
 *    occlusion (an area-light visibility integral, not a shadow map).
 * Nothing here runs per frame.
 * ------------------------------------------------------------------------ */

const NOISE = /* glsl */ `
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i), b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
`;

const QUAD_VS = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// ---- ply edge ---------------------------------------------------------------

export type PlyKind = 0 | 1 | 2 | 3; // birch long grain, birch end grain, walnut long, walnut end
export type Ply = { mm: number; kind: PlyKind; tone: number };

const MAX_PLIES = 16;

const PLY_FS = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uLen;      // mm along u
uniform float uThick;    // mm along v
uniform float uTop[${MAX_PLIES}];  // top boundary of each ply, mm from the bottom
uniform float uKind[${MAX_PLIES}];
uniform float uTone[${MAX_PLIES}];
uniform int uCount;
uniform vec4 uVoid[3];   // x centre mm, ply index, length mm, height fraction
uniform float uSeed;
uniform vec2 uRes;
uniform int uMode;       // 0 albedo (linear, stored sRGB), 1 normal.xyz + roughness
${NOISE}

vec3 lin(vec3 c) { return pow(c, vec3(2.2)); }

// Everything about one point of the edge: colour, height (mm), roughness.
void sampleEdge(vec2 mm, out vec3 col, out float h, out float rough) {
  float x = mm.x + uSeed * 97.0;
  float y = mm.y;
  // Find the ply. Boundaries wander a few hundredths of a mm along the board.
  int idx = 0;
  float lo = 0.0, hi = uThick, dEdge = 10.0;
  float prev = 0.0;
  for (int i = 0; i < ${MAX_PLIES}; i++) {
    if (i >= uCount) break;
    float top = uTop[i];
    if (i < uCount - 1) top += 0.06 * (vnoise(vec2(x * 0.035, float(i) * 7.3)) - 0.5) + 0.02 * (vnoise(vec2(x * 0.4, float(i) * 3.1)) - 0.5);
    if (y >= prev && y < top) { idx = i; lo = prev; hi = top; }
    prev = top;
  }
  float kind = 0.0, tone = 1.0;
  for (int i = 0; i < ${MAX_PLIES}; i++) {
    if (i == idx) { kind = uKind[i]; tone = uTone[i]; }
  }
  float t = (y - lo) / max(hi - lo, 1e-3);
  dEdge = min(y - lo, hi - y);
  bool isWalnut = kind > 1.5;
  bool endGrain = kind == 1.0 || kind == 3.0;

  vec3 base = isWalnut ? lin(vec3(0.40, 0.27, 0.18)) : lin(vec3(0.85, 0.76, 0.61));
  if (endGrain) base *= isWalnut ? vec3(0.72, 0.7, 0.68) : vec3(0.78, 0.73, 0.66);
  // Per-ply tone and a slow mottle along the length (veneer sheets differ).
  base *= tone * (0.94 + 0.12 * fbm(vec2(x * 0.02, float(idx) * 5.1)));

  if (!endGrain) {
    // Long grain: fibres run along u. Long, thin streaks.
    float f = fbm(vec2(x * 0.07, y * 7.0));
    float fine = vnoise(vec2(x * 0.5, y * 22.0));
    col = base * (0.9 + 0.16 * f + 0.06 * fine);
    h = 0.004 * f + 0.0008 * fine;
    rough = 0.72 + 0.06 * f;
  } else {
    // End grain: cut fibre ends. Fine pores, tear-out, darker and rougher.
    float n = vnoise(mm * vec2(5.5, 6.5) + uSeed);
    float pores = smoothstep(0.72, 0.92, vnoise(mm * vec2(13.0, 15.0) + 3.7));
    float tear = smoothstep(0.55, 0.9, fbm(vec2(x * 0.9, y * 2.2)));
    col = base * (0.88 + 0.16 * n) * (1.0 - 0.35 * pores) * (1.0 - 0.12 * tear);
    h = 0.002 * n - 0.0012 * pores - 0.002 * tear;
    rough = 0.86 + 0.08 * n;
  }

  // Glue line: a dark hairline between plies (phenolic), slightly proud.
  float glue = 1.0 - smoothstep(0.04, 0.09, dEdge);
  if (idx == 0 && y - lo < hi - y) glue = 0.0;
  if (idx == uCount - 1 && hi - y < y - lo) glue = 0.0;
  col = mix(col, lin(vec3(0.2, 0.14, 0.09)), 0.8 * glue);
  h += 0.0015 * glue;
  rough = mix(rough, 0.55, glue);

  // Voids: an occasional gap in a core ply, with ragged edges.
  for (int k = 0; k < 3; k++) {
    vec4 v = uVoid[k];
    if (v.z <= 0.0 || float(idx) != v.y) continue;
    float dx = (mm.x - v.x) / (0.5 * v.z);
    float dy = (t - 0.5) / (0.5 * v.w);
    float r = dx * dx + dy * dy * (1.0 + 0.8 * dx * dx) + 0.35 * (vnoise(mm * vec2(2.0, 9.0) + float(k) * 11.0) - 0.5);
    float inside = 1.0 - smoothstep(0.85, 1.0, r);
    col = mix(col, lin(vec3(0.10, 0.075, 0.05)), inside);
    h -= 0.03 * inside;
    rough = mix(rough, 1.0, inside);
  }
}

void main() {
  vec2 scale = vec2(uLen, uThick);
  vec2 mm = vUv * scale;
  vec3 col; float h, rough;
  sampleEdge(mm, col, h, rough);
  if (uMode == 0) {
    gl_FragColor = vec4(col, 1.0);
  } else {
    // Height is in mm; take differences over about one texel.
    vec2 e = vec2(uLen, uThick) / uRes;
    vec3 c2; float hx, hy, r2;
    sampleEdge(mm + vec2(e.x, 0.0), c2, hx, r2);
    sampleEdge(mm + vec2(0.0, e.y), c2, hy, r2);
    vec3 n = normalize(vec3(-(hx - h) / e.x, -(hy - h) / e.y, 1.0));
    gl_FragColor = vec4(n * 0.5 + 0.5, rough);
  }
}
`;

export type PlyBake = { map: THREE.Texture; normalRough: THREE.Texture; targets: THREE.WebGLRenderTarget[] };

/**
 * Bakes one ply-edge texture. u runs along the board (lenMm), v across the
 * thickness from the underside (v = 0) to the face (v = 1).
 */
export function bakePlyEdge(
  renderer: THREE.WebGLRenderer,
  opts: { lenMm: number; plies: Ply[]; voids: [number, number, number, number][]; seed: number; width: number; height: number; aniso: number },
): PlyBake {
  const tops: number[] = [];
  let acc = 0;
  for (const p of opts.plies) tops.push((acc += p.mm));
  const pad = (a: number[]) => [...a, ...new Array(MAX_PLIES - a.length).fill(0)];
  const voids = [...opts.voids.map((v) => new THREE.Vector4(...v))];
  while (voids.length < 3) voids.push(new THREE.Vector4(0, -1, 0, 0));

  const mat = new THREE.ShaderMaterial({
    vertexShader: QUAD_VS,
    fragmentShader: PLY_FS,
    uniforms: {
      uLen: { value: opts.lenMm },
      uThick: { value: acc },
      uTop: { value: pad(tops) },
      uKind: { value: pad(opts.plies.map((p) => p.kind)) },
      uTone: { value: pad(opts.plies.map((p) => p.tone)) },
      uCount: { value: opts.plies.length },
      uVoid: { value: voids },
      uSeed: { value: opts.seed },
      uMode: { value: 0 },
      uRes: { value: new THREE.Vector2(opts.width, opts.height) },
    },
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
  });

  const make = (srgb: boolean) => {
    const rt = new THREE.WebGLRenderTarget(opts.width, opts.height, {
      colorSpace: srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.RepeatWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      depthBuffer: false,
      anisotropy: opts.aniso,
    });
    return rt;
  };
  const albedo = make(true);
  const nr = make(false);
  renderQuad(renderer, mat, albedo);
  mat.uniforms.uMode.value = 1;
  renderQuad(renderer, mat, nr);
  mat.dispose();
  return { map: albedo.texture, normalRough: nr.texture, targets: [albedo, nr] };
}

// ---- ground shadow / AO -----------------------------------------------------

const SHADOW_FS = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec4 uRect;        // world x0, z0, sizeX, sizeZ
uniform vec3 uBoxMin, uBoxMax;
uniform vec3 uLightC, uLightU, uLightV; // softbox centre and half extents
${NOISE}

bool hitBox(vec3 o, vec3 d, float tMax) {
  vec3 inv = 1.0 / d;
  vec3 t0 = (uBoxMin - o) * inv, t1 = (uBoxMax - o) * inv;
  vec3 tmin = min(t0, t1), tmax = max(t0, t1);
  float a = max(max(tmin.x, tmin.y), tmin.z);
  float b = min(min(tmax.x, tmax.y), tmax.z);
  return b > max(a, 1e-5) && a < tMax;
}

void main() {
  vec3 p = vec3(uRect.x + vUv.x * uRect.z, 0.0, uRect.y + vUv.y * uRect.w);
  if (p.x > uBoxMin.x && p.x < uBoxMax.x && p.z > uBoxMin.z && p.z < uBoxMax.z) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  // Key: visibility of the softbox rectangle (12 x 12 stratified samples).
  float jit = hash12(vUv * 913.0);
  float key = 0.0;
  for (int i = 0; i < 12; i++) {
    for (int j = 0; j < 12; j++) {
      vec2 s = (vec2(float(i), float(j)) + 0.5 + 0.35 * (vec2(hash12(vec2(i, j) + jit), hash12(vec2(j, i) - jit)) - 0.5)) / 12.0 * 2.0 - 1.0;
      vec3 q = uLightC + uLightU * s.x + uLightV * s.y;
      key += hitBox(p, q - p, 1.0) ? 0.0 : 1.0;
    }
  }
  key /= 144.0;
  // Contact: boards are never perfectly flat on the ground; a tight dark line
  // runs under the arris even on the lit side (Birke Multiplex photograph).
  vec2 dq = max(max(uBoxMin.xz - p.xz, p.xz - uBoxMax.xz), 0.0);
  float d = length(dq);
  key *= 1.0 - 0.55 * exp(-d / 0.012);
  // Ambient: cosine-weighted hemisphere, 96 directions.
  float ao = 0.0;
  for (int k = 0; k < 96; k++) {
    float fk = float(k) + 0.5;
    float r = sqrt(fk / 96.0);
    float th = fk * 2.39996323 + jit * 6.2831853;
    vec3 d = vec3(r * cos(th), sqrt(max(0.0, 1.0 - r * r)), r * sin(th));
    ao += hitBox(p, d, 50.0) ? 0.0 : 1.0;
  }
  ao /= 96.0;
  ao *= 1.0 - 0.6 * exp(-d / 0.03);
  gl_FragColor = vec4(key, ao, 0.0, 1.0);
}
`;

export type ShadowBake = { texture: THREE.Texture; rect: THREE.Vector4; target: THREE.WebGLRenderTarget };

/** Bakes a board's ground shadow (R: key visibility, G: ambient visibility) in board-relative world space. */
export function bakeGroundShadow(
  renderer: THREE.WebGLRenderer,
  opts: { boxMin: THREE.Vector3; boxMax: THREE.Vector3; margin: number; light: { c: THREE.Vector3; u: THREE.Vector3; v: THREE.Vector3 }; size: number },
): ShadowBake {
  const rect = new THREE.Vector4(
    opts.boxMin.x - opts.margin,
    opts.boxMin.z - opts.margin,
    opts.boxMax.x - opts.boxMin.x + 2 * opts.margin,
    opts.boxMax.z - opts.boxMin.z + 2 * opts.margin,
  );
  const mat = new THREE.ShaderMaterial({
    vertexShader: QUAD_VS,
    fragmentShader: SHADOW_FS,
    uniforms: {
      uRect: { value: rect },
      uBoxMin: { value: opts.boxMin },
      uBoxMax: { value: opts.boxMax },
      uLightC: { value: opts.light.c },
      uLightU: { value: opts.light.u },
      uLightV: { value: opts.light.v },
    },
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
  });
  const target = new THREE.WebGLRenderTarget(opts.size, opts.size, {
    colorSpace: THREE.NoColorSpace,
    generateMipmaps: false,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
  });
  renderQuad(renderer, mat, target);
  mat.dispose();
  return { texture: target.texture, rect, target };
}

// ---- helpers ----------------------------------------------------------------

let quad: { scene: THREE.Scene; camera: THREE.Camera; mesh: THREE.Mesh } | null = null;

function renderQuad(renderer: THREE.WebGLRenderer, material: THREE.Material, target: THREE.WebGLRenderTarget) {
  if (!quad) {
    const geo = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geo);
    mesh.frustumCulled = false;
    const scene = new THREE.Scene();
    scene.add(mesh);
    quad = { scene, camera: new THREE.Camera(), mesh };
  }
  quad.mesh.material = material;
  const prev = renderer.getRenderTarget();
  const prevTone = renderer.toneMapping;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setRenderTarget(target);
  renderer.render(quad.scene, quad.camera);
  renderer.setRenderTarget(prev);
  renderer.toneMapping = prevTone;
}

export function disposeBakeQuad() {
  if (quad) {
    quad.mesh.geometry.dispose();
    quad = null;
  }
}
