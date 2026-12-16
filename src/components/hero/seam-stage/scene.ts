import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { assetBases } from "./assets";
import { bakeGroundShadow, bakePlyEdge, disposeBakeQuad, type Ply, type PlyKind } from "./bake";
import { createCoat, type Coat } from "./coat";
import { FIGURE_ORDER, loadFigure, type Figure } from "./figure";
import { clamp01, easeJoin, easeSettle, lerp, range } from "./easing";
import { beadGeometry, glueMaterial, type GlintUniforms, type GlueUniforms } from "./glue";
import { loadPacks, PACK_SCALE, type PackKey, type Packs } from "./packs";

/* ------------------------------------------------------------------------ *
 * The seam, v4. One adhesive, one spread, and it is his: the man at the bench
 * draws the scraper across the first board, the second board comes down on that
 * adhesive, and the range lands on top, one pack after another, and presses it.
 * A fine squeeze-out line grows with each landing, and one warm glint runs along
 * it when the last is down.
 *
 * Lit like a studio product photograph: one large soft key upper left, a faint
 * cool fill, one thin warm rim, a ground that falls off to dark green. PBR
 * Neutral tone mapping at low exposure. No decals, no bloom.
 *
 * Everything visible is a pure function of (p, light): the React layer owns
 * time (smoothing, the light-up on load), which makes stills and the fallback
 * video deterministic.
 *
 * Scale: 1 unit = 100 mm. Boards 200 x 18 x 260 mm.
 * ------------------------------------------------------------------------ */

export type SeamQuality = "high" | "low";
export type SeamPhase = "board" | "bond" | "set";
export type SeamTheme = "light" | "dark";

/**
 * The stage per page theme (System v2). Dark: the deep night-green stage. Light: the brighter
 * emerald studio, the ground lifted and the fog a light emerald, so the far ground falls off to a
 * studio sweep, not to black. Same lights, same lens; no glow, no bloom.
 */
/*
 * near / far: the painted light on the ground (multipliers on the ground colour, linear). A warm pool
 * under the boards (the key's colour on green) cools to a prussian blue-green in the falloff: warm
 * light, cool shadow, the palette's rule (scripts/palette/build.mjs).
 */
/*
 * contact: the soft contact shadow painted round each board's footprint (a multiplier on the ground's
 * light, 0 = none). edge: a low grazing light from camera right that only rakes the vertical faces
 * (the joint edge and its plies), so the board keeps its form on the dark stage.
 */
type StageTheme = {
  far: string;
  ground: string;
  hemiGround: string;
  exposure: number;
  fogNear: number;
  fogFar: number;
  env: number;
  near: [number, number, number];
  farTint: [number, number, number];
  grid: number;
  contact: number;
  edge: number;
};
const THEMES: Record<SeamTheme, StageTheme> = {
  // Dark: the v3 stage, the floor lifted a step (it read as black on phones) and the board's edges raked.
  dark: { far: "#081a1d", ground: "#123420", hemiGround: "#123020", exposure: 0.86, fogNear: 14, fogFar: 28, env: 0.5, near: [1.6, 1.34, 0.86], farTint: [0.66, 0.84, 1.32], grid: 0.26, contact: 0.5, edge: 1.1 },
  // Light: a quieter, greyer green (it read as a lit kelly-green table), the grid down to a trace, a
  // contact shadow so the boards sit on the floor.
  light: { far: "#21493f", ground: "#3a614c", hemiGround: "#33583f", exposure: 0.86, fogNear: 12, fogFar: 26, env: 0.5, near: [1.16, 1.07, 0.9], farTint: [0.74, 0.86, 1.1], grid: 0.045, contact: 0.62, edge: 0.55 },
};

export type SeamSceneOptions = {
  canvas: HTMLCanvasElement;
  quality: SeamQuality;
  /** Base URL of the veneer textures (birch-albedo.webp ...). */
  textureBase: string;
  maxDpr?: number;
  /** Device pixels the canvas may use, in pixels (DPR is chosen once per resize). */
  pixelBudget?: number;
};

export type SeamScene = {
  ready: Promise<void>;
  resize(cssWidth: number, cssHeight: number): void;
  /** Renders progress p (0..1) with the key light at `light` (0..1). */
  /** Screen position (0..1 of the canvas, y down) of a world point under the last rendered camera. */
  project(x: number, y: number, z: number): { x: number; y: number };
  /** `tilt`: the damped pointer, −1..1 on each axis, added on top of the scroll pose. */
  render(p: number, light: number, tilt?: { x: number; y: number }): void;
  /** Ground, fog and exposure for the page theme. Takes effect on the next render. */
  setTheme(theme: SeamTheme): void;
  /** Captures only: shows `o` times as much round the same middle (render-first-frame.mjs). */
  setOverscan(o: number): void;
  /** Multiplies the resolution by `k` (under 1). False when it is already as low as it goes. */
  setScale(k: number): boolean;
  info(): { calls: number; triangles: number; dpr: number; software: boolean };
  dispose(): void;
};

export function phaseOf(p: number): SeamPhase {
  return p < 0.5 ? "board" : p < 0.9 ? "bond" : "set";
}

const W = 2.0, T = 0.18, L = 2.6;
const A_X = -W / 2;
/** The second board's height when it is down, and where it comes from (out of the frame). */
const SEAT_Y = T * 1.5, HIGH_Y = 3.4;
/** Where the scraper meets the first board (world), and the photo's scale (world units per pixel). */
const FIG = { at: [-0.82, T, 0.02] as const, unit: 0.00292 };
const FIG_C = { at: [-1.0, T, 0.1] as const, unit: 0.0034 };

/**
 * The storyboard, in progress. He draws the scraper across (SPREAD) and the light leaves him (LEAVE); the
 * second board comes down (JOIN); the packs cross over and land, one after another (PRESS: the first
 * start, the step between two, and how long one is in the air).
 */
const SPREAD = [0, 0.2] as const;
const LEAVE = [0.1, 0.24] as const;
const JOIN = [0.22, 0.5] as const;
const PRESS = { from: 0.5, step: 0.038, air: 0.15 };
const LANDED = PRESS.from + PRESS.step * 5 + PRESS.air;

/**
 * Each pack's place: on the floor beside him (two pairs stacked on their rings, as a dealer stands them),
 * then on the second board. x, z; y: what it stands on; turn in radians.
 */
type Place = { x: number; z: number; y?: number; turn: number };
/** A floor place from the opening camera's point of view: `s` to the right, `d` towards the lens. */
const seen = (s: number, d: number, turn: number, y = 0): Place => ({ x: s * 0.818 + d * 0.575, z: -s * 0.575 + d * 0.818, y, turn });
const ON_LID = 327 * PACK_SCALE;
const FLOOR: Record<PackKey, Place> = {
  g6: seen(0.62, -0.2, 0.56),
  g9: seen(0.62, -0.2, 0.7, ON_LID),
  g11: seen(1.25, -0.3, 0.48),
  g3: seen(1.25, -0.3, 0.64, ON_LID),
  g15: seen(0.86, 0.62, 0.6),
  nailfree: seen(0.42, 0.72, 0.64),
};
/** Stacked stages are tall and narrow: the six stand in a shallow arc in front of the board's near corner. */
const FLOOR_C: Record<PackKey, Place> = {
  g3: seen(-1.95, 1.0, 0.66),
  g9: seen(-1.4, 1.5, 0.62),
  nailfree: seen(-1.0, 1.95, 0.6),
  g15: seen(-0.7, 1.82, 0.58),
  g6: seen(-0.16, 1.5, 0.54),
  g11: seen(0.38, 1.0, 0.5),
};
const DECK: Record<PackKey, Place> = {
  // Three across the back, three in their gaps at the front, so every label reads.
  g3: seen(-1.36, -1.0, 0.62),
  g9: seen(-0.53, -1.0, 0.6),
  g6: seen(0.3, -1.0, 0.56),
  nailfree: seen(-1.46, 0.02, 0.64),
  g11: seen(-0.95, 0.0, 0.64),
  g15: seen(-0.32, 0.02, 0.6),
};
/** The top ones of the stacks first, and the back row first, so no pack passes through another. */
const ORDER: readonly PackKey[] = ["g3", "g9", "g6", "g11", "g15", "nailfree"];

const KEY_POS = new THREE.Vector3(-4.2, 7.5, 3.6);
const KEY_TARGET = new THREE.Vector3(0.1, 0, 0.3);
const KEY_AIM_C = new THREE.Vector3(-0.35, 0, 0.75);

export function createSeamScene(opts: SeamSceneOptions): SeamScene {
  const { canvas, quality } = opts;
  // A software rasteriser (SwiftShader, llvmpipe: headless browsers, blocklisted GPUs) spends 0.3-1 s
  // of the main thread presenting each frame of the high tier. It gets the low tier (no shadow map,
  // smaller bakes), no MSAA and a smaller pixel budget; the canvas leaf also paces its frames by cost.
  const software = probeSoftware();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !software, alpha: false, powerPreference: "high-performance" });
  const high = quality === "high" && !software;
  // A canvas has one GL context: a scene made again on the same canvas (React's development double
  // mount, a quality change) shares it with the one just disposed. Start from GL's defaults, and stop
  // the disposed scene's asynchronous setup (bakes into render targets, compile) before it touches the
  // context again, or it leaves its framebuffer bound under the new scene, which then draws off screen.
  renderer.resetState();
  let alive = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // Khronos PBR Neutral keeps material colour true, like a product photograph.
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.8;
  renderer.shadowMap.enabled = high;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const aniso = Math.min(high ? 16 : 8, renderer.capabilities.getMaxAnisotropy());
  const maxDpr = opts.maxDpr ?? 1.5;
  const budget = software ? Math.min(opts.pixelBudget ?? 1e6, 1e6) : (opts.pixelBudget ?? (high ? 2.6e6 : 1.4e6));
  let dpr = 1;

  const scene = new THREE.Scene();
  const disposables: { dispose(): void }[] = [];
  const keep = <D extends { dispose(): void }>(d: D) => (disposables.push(d), d);

  const FAR = new THREE.Color(THEMES.dark.far);
  scene.background = FAR;
  const fog = new THREE.Fog(FAR, THEMES.dark.fogNear, THEMES.dark.fogFar);
  scene.fog = fog;
  let envIntensity = THEMES.dark.env;

  // Key: one large soft source, upper left, ~4500 K. A spot so the ground gets
  // a pool that falls off to dark; its shadow map only shades the boards and
  // the glue (the ground's shadow is baked from the softbox's full area).
  const key = new THREE.SpotLight(new THREE.Color("#fff0dc"), 0, 0, 0.5, 1, 2);
  key.position.copy(KEY_POS);
  key.target.position.copy(KEY_TARGET);
  key.castShadow = high;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 4;
  key.shadow.camera.far = 16;
  key.shadow.bias = -0.0002;
  key.shadow.normalBias = 0.006;
  key.shadow.radius = 4;
  scene.add(key, key.target);
  const fill = new THREE.HemisphereLight(new THREE.Color("#c9d8e6"), new THREE.Color("#0f2a1a"), 0);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(new THREE.Color("#f2dcae"), 0);
  rim.position.set(1.5, 2.0, -6);
  scene.add(rim);
  // Edge light: low and from camera right, so it rakes the vertical faces (the glue line
  // and the front plies) and barely touches the tops and the floor (N.L about 0.15 there).
  // A soft-edged spot on the boards, no shadow; its strength follows the theme.
  const edge = new THREE.SpotLight(new THREE.Color("#e8eef2"), 0, 0, 0.62, 1, 0);
  edge.position.set(7.5, 1.4, 2.6);
  edge.target.position.set(0.2, 0.09, 0);
  scene.add(edge, edge.target);
  let edgeIntensity = THEMES.dark.edge;
  // The glint lives in the glue's shader (glue.ts, GlintUniforms).
  const glintU: GlintUniforms = { uGlintAt: { value: new THREE.Vector3() }, uGlintLight: { value: new THREE.Vector3() }, uGlintI: { value: 0 } };
  const glintWorld = new THREE.Vector3();
  const glintN = new THREE.Vector3();
  const tmpV = new THREE.Vector3();

  // ---- ground, with each board's baked soft shadow and AO -----------------
  const groundUniforms = {
    uShA: { value: null as THREE.Texture | null },
    uShB: { value: null as THREE.Texture | null },
    uRectA: { value: new THREE.Vector4() },
    uRectB: { value: new THREE.Vector4() },
    uShowB: { value: 0 },
    uNear: { value: new THREE.Vector3(...THEMES.dark.near) },
    uFarTint: { value: new THREE.Vector3(...THEMES.dark.farTint) },
    uPool: { value: new THREE.Vector2(KEY_TARGET.x + 0.4, KEY_TARGET.z) },
    uGrid: { value: THEMES.dark.grid },
    // Contact shadow: each board's footprint (centre x, z; half extents x, z) and the theme's strength.
    uBoxA: { value: new THREE.Vector4(A_X, 0, W / 2, L / 2) },
    uContact: { value: THEMES.dark.contact },
  };
  const groundMat = keep(new THREE.MeshStandardMaterial({ color: new THREE.Color("#0e2a1a"), roughness: 1, metalness: 0 }));
  groundMat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, groundUniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vGroundXZ;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGroundXZ = (modelMatrix * vec4(position, 1.0)).xz;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
         varying vec2 vGroundXZ;
         uniform sampler2D uShA, uShB;
         uniform vec4 uRectA, uRectB;
         uniform float uShowB;
         uniform vec3 uNear, uFarTint;
         uniform vec2 uPool;
         uniform float uGrid;
         uniform vec4 uBoxA;
         uniform float uContact;
         float sdRect(vec2 p, vec4 b) {
           vec2 d = abs(p - b.xy) - b.zw;
           return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
         }
         // Soft contact shadow: dark right at the board's foot, gone about 60 mm out, with a wider,
         // fainter occlusion under it, so the boards sit on the floor in both themes.
         float contactAt(vec4 b) {
           float d = max(sdRect(vGroundXZ, b), 0.0);
           float tight = 1.0 - smoothstep(0.0, 0.6, d);
           float wide = 1.0 - smoothstep(0.0, 1.0, d);
           return 0.72 * tight * tight + 0.28 * wide * wide;
         }
         vec2 shadowAt(sampler2D t, vec4 r) {
           vec2 uv = (vGroundXZ - r.xy) / r.zw;
           if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec2(1.0);
           return texture2D(t, uv).rg;
         }`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
         {
           // Painted light: an elliptical warm pool under the boards, cool falloff around it.
           vec2 d = (vGroundXZ - uPool) / vec2(5.2, 3.6);
           float k = smoothstep(1.6, 0.0, length(d));
           diffuseColor.rgb *= mix(uFarTint, uNear, k);
         }
         {
           // Workshop grid, the carpenter's marked table (after Fyrestar's THREE.InfiniteGridHelper,
           // MIT: anti-aliased lines from fwidth). Fine every 0.25 units, bold every 1.0, so bold lines
           // fall on the board edges and the joint; fine lines fade where they would alias; the whole
           // grid fades out from the light pool.
           vec2 c1 = vGroundXZ / 0.25;
           vec2 w1 = fwidth(c1);
           vec2 g1 = abs(fract(c1 - 0.5) - 0.5) / w1;
           float l1 = (1.0 - min(min(g1.x, g1.y), 1.0)) * (1.0 - smoothstep(0.12, 0.4, max(w1.x, w1.y)));
           vec2 c2 = vGroundXZ;
           vec2 w2 = fwidth(c2) * 1.4;
           vec2 g2 = abs(fract(c2 - 0.5) - 0.5) / w2;
           float l2 = 1.0 - min(min(g2.x, g2.y), 1.0);
           float fade = smoothstep(7.0, 1.2, length((vGroundXZ - uPool) / vec2(1.3, 1.0)));
           float line = max(l1 * 0.4, l2) * fade * uGrid;
           diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(2.1, 1.95, 1.6), line);
         }`,
      )
      .replace(
        "#include <aomap_fragment>",
        `{
           vec2 sa = shadowAt(uShA, uRectA);
           // B is the shadow of both boards together: it takes over from the first board's as the second
           // comes down on it.
           sa = mix(sa, shadowAt(uShB, uRectB), uShowB);
           reflectedLight.directDiffuse *= sa.r;
           reflectedLight.indirectDiffuse *= sa.g;
         }
         #include <aomap_fragment>`,
      )
      .replace(
        "#include <opaque_fragment>",
        `{
           float c = contactAt(uBoxA);
           outgoingLight *= 1.0 - uContact * c;
         }
         #include <opaque_fragment>`,
      );
  };
  const ground = new THREE.Mesh(keep(new THREE.PlaneGeometry(60, 60)), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = high; // the packs'
  scene.add(ground);

  // ---- boards ---------------------------------------------------------------
  const boardGeo = keep(new RoundedBoxGeometry(W, T, L, 2, 0.003));
  const boardA = new THREE.Mesh(boardGeo);
  const boardB = new THREE.Mesh(boardGeo);
  // The boards only receive (the packs' shadows). Their ground
  // shadow is baked, and three r187 binds the board's map into the shared
  // depth material, which fails its shadow-pass draw (GL_INVALID_OPERATION,
  // sampler mismatch), so they do not cast.
  for (const b of [boardA, boardB]) {
    b.receiveShadow = high;
    b.renderOrder = FIGURE_ORDER.boards;
  }
  boardA.position.set(A_X, T / 2, 0);
  boardB.position.set(A_X, SEAT_Y, 0);
  scene.add(boardA, boardB);

  // ---- squeeze-out: a fine line where the two boards meet, along the front and down the right side ----
  const sqU: GlueUniforms = { uHead: { value: 10 }, uCap: { value: 0.01 } };
  const sqMat = keep(glueMaterial(sqU, glintU));
  const squeeze = (length: number, seed: number) => {
    const m = new THREE.Mesh(
      keep(beadGeometry({ length, out: 0.016, half: 0.013, sag: 0.005, footTop: 0.004, footBottom: 0.008, wobble: 2.2, blobs: 1, wander: 0.0025, segs: high ? 360 : 200, radial: high ? 16 : 10, seed })),
      sqMat,
    );
    m.frustumCulled = false;
    scene.add(m);
    return m;
  };
  const sqSide = squeeze(L - 0.008, 9);
  sqSide.position.set(A_X + W / 2, T, 0);
  const sqFront = squeeze(W - 0.008, 13);
  sqFront.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0)));
  sqFront.position.set(A_X, T, L / 2);

  // ---- camera (about 85-100 mm equivalent) ----------------------------------
  const camera = new THREE.PerspectiveCamera(17, 1, 0.1, 60);
  const looks = [
    new THREE.Vector3(-0.6, 0.48, -0.27),
    new THREE.Vector3(-0.85, 0.24, 0.0),
    new THREE.Vector3(-0.7, 0.42, 0.0),
    new THREE.Vector3(-0.6, 0.5, 0.0),
    new THREE.Vector3(-0.72, 0.5, -0.1),
  ];
  const offsets = [
    new THREE.Vector3(8.2, 5.6, 11.6),
    new THREE.Vector3(6.2, 4.2, 8.6),
    new THREE.Vector3(6.4, 3.8, 9.2),
    new THREE.Vector3(6.6, 3.7, 9.8),
    new THREE.Vector3(6.6, 3.5, 10.2),
  ];
  const camPath = new THREE.CatmullRomCurve3(looks.map((l, i) => l.clone().add(offsets[i])));
  const lookPath = new THREE.CatmullRomCurve3(looks);
  // Stacked (phones, upright tablets: the stage under the copy, taller than wide or nearly). Its own
  // path, framed to the width, from a higher camera so the scene fills more of a tall frame: him, the
  // board and the packs in front of it; in a little on the spread; back out for the landings; then one
  // slow push-in to the finished stack.
  const looksC = [
    new THREE.Vector3(-0.76, 0.35, 0.38),
    new THREE.Vector3(-0.8, 0.3, 0.32),
    new THREE.Vector3(-0.76, 0.35, 0.38),
    new THREE.Vector3(-0.8, 0.35, 0.3),
    new THREE.Vector3(-0.94, 0.4, 0.1),
  ];
  // A long lens from further back (distances about 10.5, 9.8, 10.4, 10.3, 9): the packs at the front stand
  // straight, as in a product photograph; a wide lens leaned them outwards.
  const offsetsC = [
    new THREE.Vector3(4.72, 5.85, 7.22),
    new THREE.Vector3(4.40, 5.47, 6.73),
    new THREE.Vector3(4.72, 5.75, 7.26),
    new THREE.Vector3(4.69, 5.55, 7.19),
    new THREE.Vector3(4.26, 4.46, 6.62),
  ];
  const camPathC = new THREE.CatmullRomCurve3(looksC.map((l, i) => l.clone().add(offsetsC[i])));
  const lookPathC = new THREE.CatmullRomCurve3(looksC);
  /** Stacked lens, as a horizontal angle so the framing holds from a 0.7 phone stage to a 1.2 tablet one. */
  const HFOV_C = 21;
  /** The distance the stacked framing is worked out at. */
  const DIST_C = 10.35;
  /** The scene's height on a stacked stage, his head to the foot of the front packs, in units. */
  const SCENE_C = 3.72;
  const tmpPos = new THREE.Vector3();
  const tmpLook = new THREE.Vector3();

  // The man at the bench (figure.ts): the opening frame. He stands where the opening camera of the
  // current layout sees the first board, and the light leaves him as the lens goes in to the glue.
  let figure: Figure | null = null;
  let coat: Coat | null = null;
  let packs: Packs | null = null;
  function placeFigure() {
    if (!figure || !coat) return;
    const f = stacked ? FIG_C : FIG;
    coat.place(figure.place((stacked ? camPathC : camPath).points[0], (stacked ? lookPathC : lookPath).points[0], new THREE.Vector3(...f.at), f.unit));
  }

  // Studio environment built in code: a dark green room, one large neutral
  // softbox high camera-left (the key's reflection), a thin warm strip behind
  // (the rim), a faint cool card to the right.
  function buildStudio() {
    const env = new THREE.Scene();
    env.add(new THREE.Mesh(keep(new THREE.SphereGeometry(10, 32, 16)), keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(0.02, 0.045, 0.03), side: THREE.BackSide }))));
    const card = (w: number, h: number, rgb: [number, number, number], pos: [number, number, number]) => {
      const m = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, h)), keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(...rgb), side: THREE.DoubleSide })));
      m.position.set(...pos);
      m.lookAt(0, 0, 0);
      env.add(m);
    };
    card(7, 5, [2.6, 2.4, 2.1], [-5, 6.5, 3]);
    card(9, 0.35, [1.6, 1.3, 0.85], [1.5, 2.2, -7]);
    card(4, 4, [0.12, 0.15, 0.19], [7, 1.5, 3]);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = keep(pmrem.fromScene(env, 0.02).texture);
    pmrem.dispose();
  }

  // ---- asynchronous part: textures, bakes, shader compile, warm-up ----------
  // In short steps with a breath between them, so a phone's scroll and taps are answered while the
  // stage gets ready behind its first-frame picture.
  const ready = (async () => {
    const base = assetBases(opts.textureBase, !high);
    const loading = Promise.all([
      loadVeneer(base.tex, "birch", aniso),
      loadVeneer(base.tex, "walnut", aniso),
      loadFigure(base.figure),
      loadPacks(base.packs, high, aniso),
    ]);
    await breathe();
    if (alive) buildStudio();
    const [birch, walnut, man, range6] = await loading;
    if (!alive) {
      man.dispose();
      range6.dispose();
      for (const t of [...Object.values(birch), ...Object.values(walnut)]) t.dispose();
      return;
    }
    for (const t of [...Object.values(birch), ...Object.values(walnut)]) keep(t);

    figure = keep(man);
    for (const o of man.objects) scene.add(o);
    coat = keep(createCoat(man.film, { x0: A_X - W / 2, x1: A_X + W / 2, z0: -L / 2, z1: L / 2, y: T }));
    scene.add(coat.mesh);
    packs = keep(range6);
    for (const k of packs.list) scene.add(k.root, k.shadow);
    placeFigure();

    // Ply edges: irregular plies, per-ply tone, cross plies in end grain, an
    // occasional void. Two bakes per board: the long sides (260 mm) and the
    // ends (200 mm), where long and end grain swap.
    const rnd = mulberry(77);
    const plyStack = (walnutFace: boolean): { mm: number; long: boolean; walnut: boolean; tone: number }[] => {
      const out: { mm: number; long: boolean; walnut: boolean; tone: number }[] = [];
      if (walnutFace) {
        // Backer, 12 core plies, 0.6 mm walnut face.
        out.push({ mm: 0.7, long: true, walnut: false, tone: 0.98 });
        const raw = Array.from({ length: 12 }, () => 1 + (rnd() - 0.5) * 0.24);
        const sum = raw.reduce((a, b) => a + b, 0);
        raw.forEach((r, i) => out.push({ mm: (r / sum) * 16.7, long: i % 2 === 1, walnut: false, tone: 0.93 + rnd() * 0.12 }));
        out.push({ mm: 0.6, long: true, walnut: true, tone: 1 });
      } else {
        const raw = Array.from({ length: 13 }, () => 1 + (rnd() - 0.5) * 0.24);
        const sum = raw.reduce((a, b) => a + b, 0);
        raw.forEach((r, i) => out.push({ mm: (r / sum) * 18, long: i % 2 === 0, walnut: false, tone: 0.93 + rnd() * 0.12 }));
      }
      return out;
    };
    const toPlies = (stack: ReturnType<typeof plyStack>, ends: boolean): Ply[] =>
      stack.map((s) => {
        const long = ends ? !s.long : s.long;
        const kind = ((s.walnut ? 2 : 0) + (long ? 0 : 1)) as PlyKind;
        return { mm: s.mm, kind, tone: s.tone };
      });
    const stackA = plyStack(false), stackB = plyStack(true);
    const ew = high ? 2048 : 1024, eh = high ? 256 : 128;
    const bake = (stack: ReturnType<typeof plyStack>, ends: boolean, lenMm: number, seed: number, voids: [number, number, number, number][]) => {
      const b = bakePlyEdge(renderer, { lenMm, plies: toPlies(stack, ends), voids, seed, width: ends ? Math.round(ew * 0.77) : ew, height: eh, aniso });
      b.targets.forEach(keep);
      return b;
    };
    await breathe();
    if (!alive) return;
    const edgeAx = bake(stackA, false, 260, 1, [[171, 5, 9, 0.6], [62, 8, 4, 0.45]]);
    const edgeAz = bake(stackA, true, 200, 2, [[120, 7, 6, 0.5]]);
    await breathe();
    if (!alive) return;
    const edgeBx = bake(stackB, false, 260, 3, [[96, 6, 7, 0.55]]);
    const edgeBz = bake(stackB, true, 200, 4, []);
    await breathe();
    if (!alive) return;

    const edgeMat = (e: ReturnType<typeof bake>) => {
      const m = keep(new THREE.MeshStandardMaterial({ map: e.map, normalMap: e.normalRough, normalScale: new THREE.Vector2(1, 1), roughness: 1 }));
      m.onBeforeCompile = (shader) => {
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <roughnessmap_fragment>",
          "float roughnessFactor = roughness * texture2D( normalMap, vNormalMapUv ).a;",
        );
      };
      return m;
    };
    const faceMat = (t: Veneer, tint: string, normal: number) =>
      keep(new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.normal, normalScale: new THREE.Vector2(normal, normal), roughnessMap: t.rough, roughness: 1, color: new THREE.Color(tint) }));
    const underMat = (t: Veneer) => keep(new THREE.MeshStandardMaterial({ map: t.map, roughness: 0.9, color: new THREE.Color("#777") }));
    // Groups: +x, -x, +y, -y, +z, -z.
    boardA.material = [edgeMat(edgeAx), edgeMat(edgeAx), faceMat(walnut, "#8e8884", 0.8), underMat(walnut), edgeMat(edgeAz), edgeMat(edgeAz)];
    boardB.material = [edgeMat(edgeBx), edgeMat(edgeBx), faceMat(birch, "#e2dcd4", 0.8), underMat(birch), edgeMat(edgeBz), edgeMat(edgeBz)];

    // Ground shadows: the softbox (about 500 x 400 mm at 0.9 m) as an area.
    const dir = KEY_TARGET.clone().sub(KEY_POS).normalize();
    const u = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(2.5);
    const v = new THREE.Vector3().crossVectors(u, dir).normalize().multiplyScalar(2.0);
    const light = { c: KEY_POS, u, v };
    const sz = high ? 512 : 256;
    const shA = bakeGroundShadow(renderer, { boxMin: new THREE.Vector3(A_X - W / 2, 0, -L / 2), boxMax: new THREE.Vector3(A_X + W / 2, T, L / 2), margin: 0.7, light, size: sz });
    const shB = bakeGroundShadow(renderer, { boxMin: new THREE.Vector3(A_X - W / 2, 0, -L / 2), boxMax: new THREE.Vector3(A_X + W / 2, T * 2, L / 2), margin: 0.7, light, size: sz });
    keep(shA.target);
    keep(shB.target);
    disposeBakeQuad();
    groundUniforms.uShA.value = shA.texture;
    groundUniforms.uShB.value = shB.texture;
    groundUniforms.uRectA.value.copy(shA.rect);
    groundUniforms.uRectB.value.copy(shB.rect);

    // Upload the textures a few at a time, then compile off the main thread (a draw before this would
    // make the browser wait for every shader at once), then draw.
    const textures = [birch.map, birch.normal, birch.rough, walnut.map, walnut.normal, walnut.rough, ...man.textures, ...range6.textures];
    for (let i = 0; i < textures.length; i += 3) {
      await breathe();
      if (!alive) return;
      for (const t of textures.slice(i, i + 3)) renderer.initTexture(t);
    }
    renderer.setRenderTarget(null);
    pose(0.75, 1, { x: 0, y: 0 });
    await renderer.compileAsync(scene, camera);
    if (!alive) return;
    renderer.setRenderTarget(null);
    render(0.75, 1);
    await breathe();
    if (!alive) return;
    await fitToGpu();
    if (!alive) return;
    render(0, 1);
  })();

  /**
   * Times a few real frames before anyone sees the stage and, where the GPU needs more than about 14 ms
   * for one, lowers the resolution by what it is over (never under three quarters here; setScale goes on
   * from there if the scroll itself runs slow).
   */
  async function fitToGpu() {
    if (software) return;
    const gl = renderer.getContext() as WebGL2RenderingContext;
    // Draws n frames, then waits for a fence by asking now and then, so the page is not held up.
    const time = async (n: number) => {
      const t = performance.now();
      for (let i = 0; i < n; i++) render(0.75 - i * 0.05, 1);
      const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!fence) return 0;
      while (alive && performance.now() - t < 600 && gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) await breathe();
      gl.deleteSync(fence);
      return (performance.now() - t) / n;
    };
    await time(1); // the first one still carries set-up work
    const ms = await time(4);
    if (alive && ms > 14) setScale(Math.max(0.75, Math.sqrt(14 / ms)));
  }

  /** Lowers the resolution to `k` of the tier's own. False when it is already at its floor. */
  function setScale(k: number) {
    const was = dpr;
    scale = k;
    if (cw > 0) setSize(cw, ch);
    return dpr < was - 0.01;
  }

  let vw = 1, vh = 1;
  /** The canvas's CSS size, and the share of the tier's resolution in use (setScale). */
  let cw = 0, ch = 0, scale = 1;
  let framedAt = -1;
  let overscan = 1;
  // The hero's copy sits above the stage on phones and portrait screens (hero.module.css), beside
  // it otherwise. A portrait tablet's stage can still be wider than tall, so ask the layout.
  let stacked = false;
  /** Stacked: the room the scene has on the canvas, in px: from under the title to over the campaign mark. */
  let roomTop = 0, roomFoot = 1;
  const TIGHT_ZOOM = 0.55;
  const TIGHT_SHIFT = 0.1;
  // The squeeze-out is a few millimetres: a little fuller on a phone's stage, so it reads. Desktop: 1.
  let boost = 1;

  function setSize(w: number, h: number) {
    // Never under one device pixel per CSS pixel, except on very large windows (over 4.2 MP) and where a
    // slow GPU asks for it on a 1x screen.
    const floor = software ? 0.75 : Math.min(scale < 1 && window.devicePixelRatio < 1.25 ? 0.8 : 1, Math.sqrt(4.2e6 / (w * h)));
    dpr = Math.max(floor, Math.min(window.devicePixelRatio, maxDpr, Math.sqrt(budget / (w * h))) * scale);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
  }

  function resize(w: number, h: number) {
    if (w <= 0 || h <= 0) return;
    cw = w;
    ch = h;
    setSize(w, h);
    vw = w;
    vh = h;
    camera.aspect = w / h;
    stacked = window.matchMedia("(max-aspect-ratio: 1/1), (max-width: 767px) and (min-height: 501px)").matches;
    // The poster's room is the page's to say: from the title's foot to the mark's head. Without a page
    // round it (the fallback renders, 2:3) it is a share that suits tall and short phones, narrow enough
    // that a tall phone crops only the empty sides.
    [roomTop, roomFoot] = [0.28 * h, 0.68 * h];
    const hero = canvas.closest("[data-hero-track]");
    if (stacked && hero) {
      const c = canvas.getBoundingClientRect();
      const title = hero.querySelector("h1")?.getBoundingClientRect();
      const mark = hero.querySelector("[data-campaign]")?.getBoundingClientRect();
      const inside = (y?: number): y is number => y !== undefined && y > c.top && y < c.bottom;
      // He rises a little into the title's second line; the packs keep clear of the mark.
      roomTop = inside(title?.bottom) ? title!.bottom - c.top - 0.035 * h : 0.06 * h;
      roomFoot = inside(mark?.top) && mark!.top - c.top > h / 2 ? mark!.top - c.top - Math.min(56, Math.max(22, 0.045 * h)) : 0.92 * h;
    }
    boost = stacked ? lerp(1.9, 1.3, clamp01((w - 390) / 510)) : 1;
    // Stacked: the packs stand in front of the board, so the key is aimed between the two and opens a little.
    key.target.position.copy(KEY_TARGET);
    if (stacked) key.target.position.add(KEY_AIM_C);
    key.angle = stacked ? 0.6 : 0.5;
    key.target.updateMatrixWorld();
    framedAt = -1;
    frame(0);
    placeFigure();
  }

  // Wide: boards right of the headline. As the second board closes, the lens
  // widens a little and the pair moves right, so the closed joint sits clear of
  // the copy column ("Now the bond." and the sentence) at every desktop aspect
  // (the narrower the screen, the further right). Portrait (phones, the stage in
  // the lower part of the screen): a wider lens, the pair centred.
  function frame(k: number) {
    if (Math.abs(k - framedAt) < 1e-4) return;
    framedAt = k;
    const a = vw / vh;
    if (!stacked && a > 1) {
      const extra = Math.min(0.1, Math.max(0.05, 0.06 + 0.08 * (1.84 - a)));
      const widen = Math.min(0.16, Math.max(0.04, 0.04 + 0.3 * (1.84 - a)));
      // Below 1.6 (tablets in landscape) the copy column takes more of the width than the caps
      // above allow for: the lens backs off and the pair moves further right (layout pass).
      const tight = Math.min(1, Math.max(0, (1.6 - a) / 0.4));
      camera.fov = 17 * (1 + TIGHT_ZOOM * tight) * (1 + widen * k);
      camera.setViewOffset(vw, vh, -vw * (0.2 + TIGHT_SHIFT * tight + extra * k), -vh * (0.03 - 0.02 * k), vw, vh);
    } else {
      // Stacked: the scene (him, the board, the packs: SCENE_C units tall) fills the width, or the room
      // between the title and the mark if that is the tighter of the two. His head starts at the top of
      // the room; a little of any height left over goes above him.
      const byWidth = (2 * DIST_C * Math.tan(THREE.MathUtils.degToRad(HFOV_C / 2))) / a;
      const t = Math.max(byWidth, (vh * SCENE_C) / Math.max(1, roomFoot - roomTop));
      const spare = roomFoot - roomTop - (SCENE_C * vh) / t;
      const above = 2.0 + (t * (roomTop + 0.35 * spare)) / vh;
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(t / 2 / DIST_C));
      camera.setViewOffset(vw, vh, 0, vh * (0.5 - above / t), vw, vh);
    }
    if (overscan !== 1 && camera.view) {
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * overscan));
      camera.setViewOffset(vw, vh, camera.view.offsetX / overscan, camera.view.offsetY / overscan, vw, vh);
    }
    camera.updateProjectionMatrix();
  }

  let shadowKey = "";
  const pivot = new THREE.Vector3();
  const Z_AXIS = new THREE.Vector3(0, 0, 1);

  /** Where a pack is: on the floor beside him, in the air, or down on the second board. */
  function movePacks(p: number, lightUp: number, turn: number) {
    if (!packs) return 0;
    const top = SEAT_Y + T / 2;
    let down = 0;
    for (const k of packs.list) {
      const i = ORDER.indexOf(k.key);
      const a = (stacked ? FLOOR_C : FLOOR)[k.key], b = DECK[k.key];
      const t0 = PRESS.from + PRESS.step * i;
      const t = range(p, t0, t0 + PRESS.air);
      // Up first, then across, then straight down the last stretch: it is set down, not thrown.
      const across = easeJoin(range(t, 0.12, 0.8));
      const up = easeJoin(range(t, 0, 0.45));
      const fall = easeJoin(range(t, 0.5, 1));
      const foot = a.y ?? 0;
      const apex = top + 0.62 + foot * 0.5;
      const y = fall > 0 ? lerp(apex, top, fall) : lerp(foot, apex, up);
      // At the opening they are set down as the light comes up: the floor ones first, then the two on top.
      const turnIn = foot > 0 ? 4 + i : i - 2;
      const arrive = 1 - easeSettle(range(lightUp, 0.2 + turnIn * 0.07, 0.6 + turnIn * 0.07));
      k.root.position.set(lerp(a.x, b.x, across), y + arrive * 0.5, lerp(a.z, b.z, across));
      k.root.rotation.y = lerp(a.turn, b.turn, across) + arrive * 0.7 + turn;
      const under = across > 0.5 ? top : foot;
      packs.setContact(k, under, y + arrive * 0.5 - under);
      down += range(fall, 0.94, 1);
    }
    return down / packs.list.length;
  }

  function render(p: number, lightUp: number, tilt = { x: 0, y: 0 }) {
    pose(p, lightUp, tilt);
    renderer.render(scene, camera);
  }

  /** Puts everything where progress p has it, without drawing. */
  function pose(p: number, lightUp: number, tilt: { x: number; y: number }) {
    const stroke = 0.5 - 0.5 * Math.cos(Math.PI * range(p, SPREAD[0], SPREAD[1]));
    const close = easeJoin(range(p, JOIN[0], JOIN[1]));
    const glintFront = range(p, LANDED - 0.02, LANDED + 0.08);
    const glintSide = range(p, LANDED + 0.07, LANDED + 0.15);
    const set = easeSettle(range(p, LANDED, 1));

    key.intensity = 250 * lightUp;
    fill.intensity = 0.06 * lightUp;
    rim.intensity = 0.9 * lightUp;
    edge.intensity = edgeIntensity * lightUp;
    scene.environmentIntensity = envIntensity * lightUp;

    figure?.set(lightUp, 1 - easeSettle(range(p, LEAVE[0], LEAVE[1])), stroke);

    // The second board comes down on his adhesive: the far-left edge first, then flat.
    const lean = 0.2 * (1 - easeSettle(range(p, lerp(JOIN[0], JOIN[1], 0.55), JOIN[1])));
    boardB.visible = close > 0.001;
    boardB.rotation.z = lean;
    pivot.set(-W / 2, 0, 0).applyAxisAngle(Z_AXIS, lean);
    boardB.position.set(A_X - W / 2 - pivot.x, lerp(HIGH_Y, SEAT_Y, close) - pivot.y, 0);
    coat?.set(stroke, close);
    if (coat) coat.mesh.visible = close < 0.9995;
    groundUniforms.uShowB.value = range(close, 0.7, 1);

    const pressed = movePacks(p, lightUp, tilt.x * 0.16);

    // Squeeze-out: a hairline when the board is down, fuller with every pack that lands; wet when it
    // appears, then satin and slightly clearer.
    const squeezeT = easeSettle(range(p, JOIN[1] - 0.02, JOIN[1] + 0.05)) * lerp(0.4, 1, pressed);
    sqSide.visible = sqFront.visible = squeezeT > 0.001;
    for (const m of [sqSide, sqFront]) m.scale.set(squeezeT * boost, (0.6 + 0.4 * squeezeT) * boost, 1);
    sqMat.roughness = lerp(0.16, 0.46, set);
    sqMat.opacity = lerp(1, 0.9, set);

    frame(easeSettle(range(p, 0.42, 0.95)));
    (stacked ? camPathC : camPath).getPoint(clamp01(p), tmpPos);
    (stacked ? lookPathC : lookPath).getPoint(clamp01(p), tmpLook);
    // Pointer parallax (docs/reference/interaction, 4: Codrops' cursor-lerped camera group, MengTo's
    // look-at carry): a small offset on top of the scroll pose; the key light travels further, so the
    // highlight slides along the boards. No new light.
    const dist = tmpPos.distanceTo(tmpLook);
    const ox = tilt.x * 0.017 * dist;
    const oy = -tilt.y * 0.009 * dist;
    tmpPos.x += ox;
    tmpPos.y += oy;
    tmpLook.x += ox * 0.42;
    tmpLook.y += oy * 0.42;
    key.position.set(KEY_POS.x + tilt.x * 0.1 * dist, KEY_POS.y, KEY_POS.z - tilt.y * 0.04 * dist);
    camera.position.copy(tmpPos);
    camera.lookAt(tmpLook);
    camera.updateMatrixWorld();
    // The glint: once, when the last pack is down, along the front seam and up the right side. The source is
    // placed where the glue at that point mirrors it into the lens (a small warm card behind the camera).
    let gi = 0;
    if (glintFront > 0 && glintFront < 1) {
      glintU.uGlintAt.value.set(lerp(A_X - W / 2, A_X + W / 2, glintFront), T, L / 2 + 0.012);
      glintN.set(0, 0.3, 1).normalize();
      gi = 6 * Math.sin(Math.PI * glintFront);
    } else if (glintSide > 0 && glintSide < 1) {
      glintU.uGlintAt.value.set(A_X + W / 2 + 0.012, T, lerp(L / 2, -L / 2, glintSide));
      glintN.set(1, 0.3, 0).normalize();
      gi = 5 * Math.sin(Math.PI * glintSide);
    }
    glintU.uGlintI.value = gi * lightUp;
    if (gi > 0) {
      const v = tmpV.copy(camera.position).sub(glintU.uGlintAt.value).normalize();
      const l = v.multiplyScalar(-1).reflect(glintN); // the view ray mirrored about the glue normal
      glintWorld.copy(glintU.uGlintAt.value).addScaledVector(l, 1.2);
      glintU.uGlintLight.value.copy(glintWorld).applyMatrix4(camera.matrixWorldInverse);
    }
    // The key's shadow map holds only the packs (the boards' ground shadows are baked), so it is redrawn
    // only when a pack or the key moves, not every frame.
    if (high && packs) {
      const sk = packs.list.map((k) => `${k.root.position.x.toFixed(3)},${k.root.position.y.toFixed(3)}`).join("|");
      const kk = `${sk}|${key.position.x.toFixed(3)}|${key.position.z.toFixed(3)}`;
      if (kk !== shadowKey) {
        shadowKey = kk;
        renderer.shadowMap.needsUpdate = true;
      }
    }
  }

  function setTheme(theme: SeamTheme) {
    const t = THEMES[theme] ?? THEMES.dark;
    FAR.set(t.far);
    fog.color.copy(FAR);
    fog.near = t.fogNear;
    fog.far = t.fogFar;
    groundMat.color.set(t.ground);
    groundUniforms.uNear.value.set(...t.near);
    groundUniforms.uFarTint.value.set(...t.farTint);
    groundUniforms.uGrid.value = t.grid;
    groundUniforms.uContact.value = t.contact;
    edgeIntensity = t.edge;
    fill.groundColor.set(t.hemiGround);
    renderer.toneMappingExposure = t.exposure;
    envIntensity = t.env;
  }

  const projV = new THREE.Vector3();
  function project(x: number, y: number, z: number) {
    projV.set(x, y, z).project(camera);
    return { x: (projV.x + 1) / 2, y: (1 - projV.y) / 2 };
  }

  return {
    ready,
    resize,
    render,
    project,
    setTheme,
    setOverscan(o) {
      overscan = o;
      framedAt = -1;
    },
    setScale: (k) => setScale(scale * k),
    info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, dpr: Math.round(dpr * 100) / 100, software }),
    dispose() {
      alive = false;
      for (const d of disposables) d.dispose();
      renderer.dispose();
    },
  };
}

// ---- veneer textures (CC0 scans, see public/media/seam/tex/CREDITS.txt) ------

type Veneer = { map: THREE.Texture; normal: THREE.Texture; rough: THREE.Texture };

async function loadVeneer(base: string, name: "birch" | "walnut", aniso: number): Promise<Veneer> {
  const loader = new THREE.ImageBitmapLoader();
  loader.setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" });
  const load = async (kind: string, srgb: boolean) => {
    const bmp = await loader.loadAsync(`${base}/${name}-${kind}.webp`);
    const t = new THREE.Texture(bmp as unknown as HTMLImageElement);
    t.flipY = false;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.anisotropy = aniso;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.needsUpdate = true;
    return t;
  };
  const [map, normal, rough] = await Promise.all([load("albedo", true), load("normal", false), load("rough", false)]);
  return { map, normal, rough };
}

/** Whether WebGL runs on a software rasteriser, asked of a throwaway context before the real one. */
function probeSoftware() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return false;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /swiftshader|llvmpipe|softpipe|software/i.test(name);
  } catch {
    return false;
  }
}

/** Lets the browser answer input and paint between two steps of the set-up. */
const breathe = () => new Promise<void>((done) => setTimeout(done, 0));

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
