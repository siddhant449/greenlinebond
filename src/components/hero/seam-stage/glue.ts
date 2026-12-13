import * as THREE from "three";

/* ------------------------------------------------------------------------ *
 * PVA, laid from a bottle. The bead is a swept cross-section with
 *  - a flattened, sagging belly (gravity pulls it down the vertical edge),
 *  - wetting feet: the profile meets the wood tangentially, like a meniscus,
 *  - a hand-laid wander in width, height and line,
 * and a rounded leading drop made in the vertex shader (uHead), so the bead
 * grows by moving its head instead of revealing pre-cut segments.
 *
 * Local frame of every bead: z runs along the bead, x points out of the
 * surface it sits on, y runs across it.
 * ------------------------------------------------------------------------ */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function valueNoise1D(seed: number) {
  const r = mulberry32(seed);
  const table = Array.from({ length: 256 }, () => r() * 2 - 1);
  return (x: number) => {
    const i = Math.floor(x), f = x - i;
    const a = table[i & 255], b = table[(i + 1) & 255];
    const s = f * f * (3 - 2 * f);
    return a + (b - a) * s;
  };
}

export type BeadShape = {
  length: number;
  /** Distance the belly stands off the surface. */
  out: number;
  /** Half the width of the wetted band on the surface (without feet). */
  half: number;
  /** How far the belly sags towards -y (0 on a horizontal surface). */
  sag: number;
  /** Meniscus feet: extra wetted width at +y and -y. */
  footTop: number;
  footBottom: number;
  /** Along-length variation (0..1). */
  wobble: number;
  /** Small blobs where the hand paused (0..1). */
  blobs: number;
  /** Wander of the centre line across the surface. */
  wander: number;
  segs: number;
  radial: number;
  seed: number;
};

/** Returns the geometry; attribute aYc is the centre line used by the head taper. */
export function beadGeometry(s: BeadShape) {
  const n1 = valueNoise1D(s.seed);
  const n2 = valueNoise1D(s.seed + 1);
  const n3 = valueNoise1D(s.seed + 2);
  const pos: number[] = [];
  const yc: number[] = [];
  const foot: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= s.segs; i++) {
    const t = i / s.segs;
    const z = -s.length / 2 + t * s.length;
    let k = 1 + s.wobble * (0.07 * n1(t * 9) + 0.035 * n1(t * 31 + 7));
    k += s.blobs * 0.35 * Math.pow(Math.max(0, n3(t * 26 + 3)), 4);
    // Start: where the nozzle first touched, a slightly fuller rounded end.
    const start = clamp01(t / 0.012);
    k *= Math.sqrt(1 - (1 - start) * (1 - start)) * (1 + 0.12 * (1 - clamp01(t / 0.05)));
    const end = clamp01((1 - t) / 0.004);
    k *= Math.sqrt(1 - (1 - end) * (1 - end));
    const c0 = s.wander * n2(t * 4 + 5);
    const sag = s.sag * (0.8 + 0.4 * (0.5 + 0.5 * n2(t * 11 + 2)));
    for (let j = 0; j <= s.radial; j++) {
      // theta from +90 deg (top foot) round the belly to -90 deg (bottom foot).
      const th = Math.PI / 2 - (j / s.radial) * Math.PI;
      const c = Math.max(0, Math.cos(th)), sn = Math.sin(th);
      const ft = sn > 0 ? s.footTop : s.footBottom;
      const x = s.out * k * Math.pow(c, 1.35) + 0.0004;
      const y = c0 + s.half * k * sn - sag * k * c * c + Math.sign(sn) * ft * k * Math.pow(1 - c, 3);
      pos.push(x, y, z);
      yc.push(c0);
      foot.push(1 - c);
    }
  }
  const row = s.radial + 1;
  for (let i = 0; i < s.segs; i++) {
    for (let j = 0; j < s.radial; j++) {
      const a = i * row + j, b = a + row;
      // Wound so the outside faces +x.
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aYc", new THREE.Float32BufferAttribute(yc, 1));
  geo.setAttribute("aFoot", new THREE.Float32BufferAttribute(foot, 1));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function clamp01(x: number) {
  return Math.min(1, Math.max(0, x));
}

export type GlueUniforms = {
  uHead: { value: number };
  uCap: { value: number };
};

/**
 * The glint: a small warm source whose specular reflection runs along the
 * glue. It lights only the glue (a moving point light also pooled warm light
 * on the wood, which read as a spotlight). uGlintAt is the world point the
 * reflection is centred on, uGlintLight the source in view space.
 */
export type GlintUniforms = {
  uGlintAt: { value: THREE.Vector3 };
  uGlintLight: { value: THREE.Vector3 };
  uGlintI: { value: number };
};

// Head taper. Vertices past the head collapse onto the centre line at the
// head; just behind it, a quarter-ellipse cap rounds the drop and tilts the
// normals forward.
const TAPER_PARS = /* glsl */ `
attribute float aYc;
attribute float aFoot;
uniform float uHead;
uniform float uCap;
varying float vFoot;
#ifdef GLINT
varying vec3 vGW;
#endif
float beadU() { return clamp((position.z - (uHead - uCap)) / uCap, 0.0, 1.0); }
`;
const TAPER_NORMAL = /* glsl */ `
float bu = beadU();
float br = sqrt(max(1.0 - bu * bu, 0.0));
vec3 objectNormal = normalize(vec3(normal.xy * br, normal.z * br + bu));
`;
const TAPER_POS = /* glsl */ `
vec3 transformed = vec3(position.x * br, aYc + (position.y - aYc) * br, min(position.z, uHead));
vFoot = aFoot;
#ifdef GLINT
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif
`;

function patchVertex(shader: { vertexShader: string; uniforms: Record<string, THREE.IUniform> }, u: GlueUniforms, withNormal: boolean) {
  shader.uniforms.uHead = u.uHead;
  shader.uniforms.uCap = u.uCap;
  shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\n" + TAPER_PARS);
  if (withNormal) {
    shader.vertexShader = shader.vertexShader.replace("#include <beginnormal_vertex>", TAPER_NORMAL);
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", TAPER_POS);
  } else {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      "float bu = beadU(); float br = sqrt(max(1.0 - bu * bu, 0.0));\n" + TAPER_POS,
    );
  }
}

/** PVA: off-white, satin, a little translucent where it thins at the feet. */
export function glueMaterial(u: GlueUniforms, glint?: GlintUniforms) {
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#ede6d2"),
    roughness: 0.38,
    sheen: 0.3,
    sheenRoughness: 0.5,
    sheenColor: new THREE.Color("#fff4dc"),
    specularIntensity: 0.7,
    specularColor: new THREE.Color("#f6e6bf"),
    transparent: true,
  });
  if (glint) m.defines = { GLINT: "" };
  m.onBeforeCompile = (shader) => {
    patchVertex(shader, u, true);
    if (glint) Object.assign(shader.uniforms, glint);
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
         varying float vFoot;
         #ifdef GLINT
         varying vec3 vGW;
         uniform vec3 uGlintAt, uGlintLight;
         uniform float uGlintI;
         #endif`,
      )
      .replace(
        "#include <opaque_fragment>",
        `// Thin at the wetted feet: darker (the wood shows through) and see-through.
         float thin = smoothstep(0.55, 0.98, vFoot);
         outgoingLight *= mix(1.0, 0.55, thin);
         float facing = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
         diffuseColor.a *= mix(0.7, 1.0, smoothstep(0.05, 0.5, facing)) * (1.0 - 0.75 * thin);
         #ifdef GLINT
         {
           vec3 gL = normalize(uGlintLight + vViewPosition);
           vec3 gH = normalize(gL + normalize(vViewPosition));
           float gs = pow(max(dot(normal, gH), 0.0), 10.0) * max(dot(normal, gL), 0.0);
           float near = exp(-dot(vGW - uGlintAt, vGW - uGlintAt) / 0.08);
           outgoingLight += vec3(1.0, 0.83, 0.55) * gs * near * uGlintI;
         }
         #endif
         #include <opaque_fragment>`,
      );
  };
  return m;
}

/** Depth material for the spot's shadow map, with the same head taper. */
export function glueDepthMaterial(u: GlueUniforms) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = (shader) => patchVertex(shader, u, false);
  return m;
}

/**
 * A wet band on the wood next to glue: PVA darkens the wood it wets. Drawn as a
 * thin quad just off the surface, revealed up to uHead like the bead.
 */
export function wetMaterial(u: GlueUniforms, strength: number) {
  return new THREE.ShaderMaterial({
    uniforms: { uHead: u.uHead, uStrength: { value: strength }, uOpacity: { value: 1 } },
    vertexShader: /* glsl */ `
      varying vec2 vUv; varying float vZ;
      void main() { vUv = uv; vZ = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; varying float vZ;
      uniform float uHead, uStrength, uOpacity;
      float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        float across = abs(vUv.x - 0.5) * 2.0;
        float band = 1.0 - smoothstep(0.35, 1.0, across + 0.15 * (h(floor(vUv * vec2(1.0, 400.0))) - 0.5));
        float reveal = 1.0 - smoothstep(uHead - 0.01, uHead + 0.01, vZ);
        gl_FragColor = vec4(0.04, 0.025, 0.01, band * reveal * uStrength * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
}
