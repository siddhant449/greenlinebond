import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { bakeGroundShadow, bakePlyEdge, disposeBakeQuad, type Ply, type PlyKind } from "./bake";
import { clamp01, easeJoin, easeSettle, lerp, range } from "./easing";
import { beadGeometry, glueDepthMaterial, glueMaterial, valueNoise1D, wetMaterial, type GlintUniforms, type GlueUniforms } from "./glue";

/* ------------------------------------------------------------------------ *
 * The seam, v3. An 18 mm birch-ply offcut, a PVA bead laid along its edge, a
 * walnut-veneered board closed into the joint, a fine squeeze-out line and one
 * warm glint along it as the joint closes.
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
  info(): { calls: number; triangles: number; dpr: number; software: boolean };
  dispose(): void;
};

export function phaseOf(p: number): SeamPhase {
  return p < 0.5 ? "board" : p < 0.9 ? "bond" : "set";
}

const W = 2.0, T = 0.18, L = 2.6;
const A_X = -W / 2, B_X = W / 2, B_FROM = W / 2 + 3.4;
const KEY_POS = new THREE.Vector3(-4.2, 7.5, 3.6);
const KEY_TARGET = new THREE.Vector3(0.1, 0, 0.3);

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

  // Studio environment built in code: a dark green room, one large neutral
  // softbox high camera-left (the key's reflection), a thin warm strip behind
  // (the rim), a faint cool card to the right.
  {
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
  // Edge light: low and from camera right, so it rakes the vertical faces (the joint edge where the
  // bead is laid, the front plies) and barely touches the tops and the floor (N.L about 0.15 there).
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
    uBoxB: { value: new THREE.Vector4(B_X, 0, W / 2, L / 2) },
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
         uniform vec4 uBoxA, uBoxB;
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
           vec2 sb = mix(vec2(1.0), shadowAt(uShB, uRectB), uShowB);
           reflectedLight.directDiffuse *= sa.r * sb.r;
           reflectedLight.indirectDiffuse *= sa.g * sb.g;
         }
         #include <aomap_fragment>`,
      )
      .replace(
        "#include <opaque_fragment>",
        `{
           float c = max(contactAt(uBoxA), uShowB * contactAt(uBoxB));
           outgoingLight *= 1.0 - uContact * c;
         }
         #include <opaque_fragment>`,
      );
  };
  const ground = new THREE.Mesh(keep(new THREE.PlaneGeometry(60, 60)), groundMat);
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // ---- boards ---------------------------------------------------------------
  const boardGeo = keep(new RoundedBoxGeometry(W, T, L, 2, 0.003));
  const boardA = new THREE.Mesh(boardGeo);
  const boardB = new THREE.Mesh(boardGeo);
  // The boards only receive (the bead's shadow on the edge). Their ground
  // shadow is baked, and three r187 binds the board's map into the shared
  // depth material, which fails its shadow-pass draw (GL_INVALID_OPERATION,
  // sampler mismatch), so they do not cast.
  for (const b of [boardA, boardB]) b.receiveShadow = high;
  boardA.position.set(A_X, T / 2, 0);
  boardB.position.set(B_X, T / 2, 0);
  scene.add(boardA, boardB);

  // ---- glue -----------------------------------------------------------------
  const beadU: GlueUniforms = { uHead: { value: -10 }, uCap: { value: 0.04 } };
  const beadLen = L - 0.1;
  const beadGeo = keep(
    beadGeometry({ length: beadLen, out: 0.024, half: 0.025, sag: 0.011, footTop: 0.006, footBottom: 0.014, wobble: 1, blobs: 0.6, wander: 0.004, segs: high ? 320 : 180, radial: high ? 28 : 16, seed: 5 }),
  );
  const beadMat = keep(glueMaterial(beadU));
  const bead = new THREE.Mesh(beadGeo, beadMat);
  bead.customDepthMaterial = keep(glueDepthMaterial(beadU));
  bead.castShadow = high;
  bead.position.set(0, T / 2, 0);
  bead.frustumCulled = false;
  scene.add(bead);
  // Wet band on the ply edge beside the bead.
  const wetEdge = new THREE.Mesh(keep(new THREE.PlaneGeometry(0.1, beadLen)), keep(wetMaterial(beadU, 0.3)));
  wetEdge.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0)));
  wetEdge.position.set(0.0003, T / 2 - 0.008, 0);
  scene.add(wetEdge);

  // Squeeze-out along the top of the closed seam and down the front.
  const sqU: GlueUniforms = { uHead: { value: 10 }, uCap: { value: 0.01 } };
  const sqMat = keep(glueMaterial(sqU, glintU));
  const sqTop = new THREE.Mesh(
    keep(beadGeometry({ length: L - 0.008, out: 0.009, half: 0.012, sag: 0, footTop: 0.006, footBottom: 0.006, wobble: 2.2, blobs: 1, wander: 0.0025, segs: high ? 360 : 200, radial: high ? 16 : 10, seed: 9 })),
    sqMat,
  );
  sqTop.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1)));
  sqTop.position.set(0, T, 0);
  sqTop.frustumCulled = false;
  scene.add(sqTop);
  const sqFront = new THREE.Mesh(
    keep(beadGeometry({ length: T - 0.004, out: 0.006, half: 0.009, sag: 0, footTop: 0.004, footBottom: 0.004, wobble: 0.8, blobs: 0.3, wander: 0.002, segs: 40, radial: 10, seed: 13 })),
    sqMat,
  );
  sqFront.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0)));
  sqFront.position.set(0, T / 2, L / 2);
  sqFront.frustumCulled = false;
  scene.add(sqFront);
  const wetTopMat = keep(wetMaterial(sqU, 0.26));
  const wetTop = new THREE.Mesh(keep(new THREE.PlaneGeometry(0.075, L - 0.004)), wetTopMat);
  wetTop.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0)));
  wetTop.position.set(0, T + 0.0003, 0);
  scene.add(wetTop);

  // ---- camera (about 85-100 mm equivalent) ----------------------------------
  const camera = new THREE.PerspectiveCamera(17, 1, 0.1, 60);
  const looks = [
    new THREE.Vector3(-1.0, 0.09, 0.0),
    new THREE.Vector3(-0.2, 0.09, 0.15),
    new THREE.Vector3(0.25, 0.09, 0.0),
    new THREE.Vector3(0.6, 0.09, 0.35),
    new THREE.Vector3(0.7, 0.09, 0.25),
  ];
  const offsets = [
    new THREE.Vector3(6.6, 4.6, 9.4),
    new THREE.Vector3(5.0, 1.7, 4.0),
    new THREE.Vector3(6.0, 4.3, 9.4),
    new THREE.Vector3(6.6, 3.6, 10.2),
    new THREE.Vector3(7.0, 3.9, 10.8),
  ];
  const camPath = new THREE.CatmullRomCurve3(looks.map((l, i) => l.clone().add(offsets[i])));
  const lookPath = new THREE.CatmullRomCurve3(looks);
  // Stacked (phones, upright tablets: the stage under the copy, taller than wide or nearly). Its own
  // path, framed to the width: board A about 74 % of the stage at Board, about 88 % at Spread (lower,
  // from the right, on the joint edge so the bead reads), the pair about 88 % once joined, then a
  // gentle push-in to the set state (about 92 %), never a pull-back at the climax. A higher camera
  // than the desktop's, so the boards fill more of a tall frame.
  const looksC = [
    new THREE.Vector3(-0.95, 0.09, 0.1),
    new THREE.Vector3(-0.55, 0.09, 0.25),
    new THREE.Vector3(0.2, 0.09, 0.1),
    new THREE.Vector3(-0.02, 0.09, 0.05),
    new THREE.Vector3(0.0, 0.09, 0.1),
  ];
  // Distances 6.9, 5.7, 9.5, 9.3, 8.9: from Join on the camera only moves in.
  const offsetsC = [
    new THREE.Vector3(3.1, 3.85, 4.75),
    new THREE.Vector3(4.1, 2.3, 3.2),
    new THREE.Vector3(4.6, 4.6, 6.95),
    new THREE.Vector3(4.55, 4.45, 6.75),
    new THREE.Vector3(4.4, 4.2, 6.5),
  ];
  const camPathC = new THREE.CatmullRomCurve3(looksC.map((l, i) => l.clone().add(offsetsC[i])));
  const lookPathC = new THREE.CatmullRomCurve3(looksC);
  /** Stacked lens, as a horizontal angle so the framing holds from a 0.7 phone stage to a 1.2 tablet one. */
  const HFOV_C = 34;
  const tmpPos = new THREE.Vector3();
  const tmpLook = new THREE.Vector3();

  const rectB0 = new THREE.Vector4();

  // ---- asynchronous part: textures, bakes, shader compile, warm-up ----------
  const ready = (async () => {
    const [birch, walnut] = await Promise.all([loadVeneer(opts.textureBase, "birch", aniso), loadVeneer(opts.textureBase, "walnut", aniso)]);
    if (!alive) {
      for (const t of [...Object.values(birch), ...Object.values(walnut)]) t.dispose();
      return;
    }
    for (const t of [...Object.values(birch), ...Object.values(walnut)]) keep(t);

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
    const edgeAx = bake(stackA, false, 260, 1, [[171, 5, 9, 0.6], [62, 8, 4, 0.45]]);
    const edgeAz = bake(stackA, true, 200, 2, [[120, 7, 6, 0.5]]);
    const edgeBx = bake(stackB, false, 260, 3, [[96, 6, 7, 0.55]]);
    const edgeBz = bake(stackB, true, 200, 4, []);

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
    boardA.material = [edgeMat(edgeAx), edgeMat(edgeAx), faceMat(birch, "#e2dcd4", 0.8), underMat(birch), edgeMat(edgeAz), edgeMat(edgeAz)];
    boardB.material = [edgeMat(edgeBx), edgeMat(edgeBx), faceMat(walnut, "#8e8884", 0.8), underMat(walnut), edgeMat(edgeBz), edgeMat(edgeBz)];

    // Ground shadows: the softbox (about 500 x 400 mm at 0.9 m) as an area.
    const dir = KEY_TARGET.clone().sub(KEY_POS).normalize();
    const u = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(2.5);
    const v = new THREE.Vector3().crossVectors(u, dir).normalize().multiplyScalar(2.0);
    const light = { c: KEY_POS, u, v };
    const sz = high ? 512 : 256;
    const shA = bakeGroundShadow(renderer, { boxMin: new THREE.Vector3(A_X - W / 2, 0, -L / 2), boxMax: new THREE.Vector3(A_X + W / 2, T, L / 2), margin: 0.7, light, size: sz });
    const shB = bakeGroundShadow(renderer, { boxMin: new THREE.Vector3(B_X - W / 2, 0, -L / 2), boxMax: new THREE.Vector3(B_X + W / 2, T, L / 2), margin: 0.7, light, size: sz });
    keep(shA.target);
    keep(shB.target);
    disposeBakeQuad();
    groundUniforms.uShA.value = shA.texture;
    groundUniforms.uShB.value = shB.texture;
    groundUniforms.uRectA.value.copy(shA.rect);
    groundUniforms.uRectB.value.copy(shB.rect);
    rectB0.copy(shB.rect);

    // Compile everything with everything visible, then one warm-up frame.
    for (const t of [birch.map, birch.normal, birch.rough, walnut.map, walnut.normal, walnut.rough]) renderer.initTexture(t);
    renderer.setRenderTarget(null);
    render(0.75, 1);
    await renderer.compileAsync(scene, camera);
    if (!alive) return;
    renderer.setRenderTarget(null);
    render(0.75, 1);
    render(0, 0);
  })();

  let vw = 1, vh = 1;
  let framedAt = -1;
  // The hero's copy sits above the stage on phones and portrait screens (hero.module.css), beside
  // it otherwise. A portrait tablet's stage can still be wider than tall, so ask the layout.
  let stacked = false;
  const TIGHT_ZOOM = 0.55;
  const TIGHT_SHIFT = 0.1;
  // Glue at small stage sizes: an 18 mm edge is about 12 px tall on a phone, and the 5 mm bead about
  // 4 px, so the spread did not read. Stacked stages scale the bead's section (1.9 at a 390 px stage,
  // easing to 1.3 at 900 px; the section still fits inside the edge) and make it glossier and a little
  // milky-clear, and widen the wet film beside it. Desktop: 1.
  let boost = 1;

  function resize(w: number, h: number) {
    if (w <= 0 || h <= 0) return;
    dpr = Math.max(software ? 0.75 : 1, Math.min(window.devicePixelRatio, maxDpr, Math.sqrt(budget / (w * h))));
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    vw = w;
    vh = h;
    camera.aspect = w / h;
    stacked = window.matchMedia("(max-width: 767px), (max-aspect-ratio: 1/1)").matches;
    boost = stacked ? lerp(1.9, 1.3, clamp01((w - 390) / 510)) : 1;
    const g = clamp01((boost - 1) / 0.9);
    beadMat.roughness = lerp(0.38, 0.2, g);
    beadMat.specularIntensity = lerp(0.7, 1, g);
    beadMat.sheen = lerp(0.3, 0.45, g);
    wetEdge.scale.set(lerp(1, 1.6, g), 1, 1);
    framedAt = -1;
    frame(0);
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
      const widen = Math.min(0.38, Math.max(0.24, 0.24 + 0.35 * (1.84 - a)));
      // Below 1.6 (tablets in landscape) the copy column takes more of the width than the caps
      // above allow for: the lens backs off and the pair moves further right (layout pass).
      const tight = Math.min(1, Math.max(0, (1.6 - a) / 0.4));
      camera.fov = 17 * (1 + TIGHT_ZOOM * tight) * (1 + widen * k);
      camera.setViewOffset(vw, vh, -vw * (0.2 + TIGHT_SHIFT * tight + extra * k), -vh * (0.03 - 0.02 * k), vw, vh);
    } else {
      // Stacked: the lens is set by its horizontal angle, so the pair fills the same share of the width
      // on a 0.7 phone stage and a 1.2 upright tablet one (this replaces the 30° → 26° step by aspect:
      // about 38° at 0.9 and 29° at 1.2). The frame is lifted a little (the view window moves down by
      // 15 % of the height), so the boards sit above the stage's middle, close under the caption.
      const v = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(HFOV_C / 2)) / a);
      camera.fov = Math.min(50, Math.max(20, THREE.MathUtils.radToDeg(v)));
      camera.setViewOffset(vw, vh, 0, vh * 0.15, vw, vh);
    }
    camera.updateProjectionMatrix();
  }

  const n1 = valueNoise1D(3);
  let shadowKey = "";

  function render(p: number, lightUp: number, tilt = { x: 0, y: 0 }) {
    // Storyboard and timing unchanged from v2.
    const laid = 0.5 - 0.5 * Math.cos(Math.PI * range(p, 0.06, 0.4));
    const close = easeJoin(range(p, 0.4, 0.62));
    const squeezeT = easeSettle(range(p, 0.56, 0.7));
    const glintTop = range(p, 0.6, 0.8);
    const glintFront = range(p, 0.79, 0.88);
    const set = easeSettle(range(p, 0.86, 1));

    key.intensity = 250 * lightUp;
    fill.intensity = 0.06 * lightUp;
    rim.intensity = 0.9 * lightUp;
    edge.intensity = edgeIntensity * lightUp;
    scene.environmentIntensity = envIntensity * lightUp;

    // Board B is pushed along the ground into the joint.
    const bx = lerp(B_FROM, B_X, close);
    boardB.position.x = bx;
    boardB.visible = close > 0.001;
    groundUniforms.uShowB.value = boardB.visible ? 1 : 0;
    groundUniforms.uRectB.value.set(rectB0.x + (bx - B_X), rectB0.y, rectB0.z, rectB0.w);
    groundUniforms.uBoxB.value.x = bx;

    // Bead: the head moves back to front at a steady hand's pace; a slight
    // pulse in pace (n1) so it does not look machine-laid.
    const zHead = -beadLen / 2 + laid * beadLen + 0.004 * n1(laid * 20);
    beadU.uHead.value = laid > 0 ? zHead : -10;
    bead.visible = wetEdge.visible = laid > 0.002 && close < 0.999;
    // As B closes, the bead is pressed flat and spreads across the edge.
    const press = range(close, 0.82, 1);
    bead.scale.set(lerp(1, 0.12, press) * boost, lerp(1, 1.5, press) * Math.min(boost, 1.9 / lerp(1, 1.5, press)), 1);
    beadMat.opacity = lerp(1, 0.9, clamp01((boost - 1) / 0.9));

    // Squeeze-out: wet and glossy when it appears, then it dries satin and
    // slightly clearer.
    sqTop.visible = sqFront.visible = wetTop.visible = squeezeT > 0.001;
    const sqBoost = 1 + (boost - 1) * 0.7;
    sqTop.scale.set(squeezeT * sqBoost, (0.6 + 0.4 * squeezeT) * sqBoost, 1);
    sqFront.scale.set(squeezeT * sqBoost, (0.6 + 0.4 * squeezeT) * sqBoost, 1);
    sqMat.roughness = lerp(0.16, 0.46, set);
    sqMat.opacity = lerp(1, 0.86, set);
    (wetTopMat.uniforms.uOpacity as THREE.IUniform).value = squeezeT * lerp(1, 0.75, set);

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
    // The glint: once, as the joint closes, along the top seam back to front,
    // then down the front edge. The source is placed where the glue at that
    // point mirrors it into the lens (a small warm card behind the seam).
    let gi = 0;
    if (glintTop > 0 && glintTop < 1) {
      glintU.uGlintAt.value.set(0, T + 0.006, lerp(-L * 0.55, L * 0.5, glintTop));
      glintN.set(0.12, 1, 0).normalize();
      gi = 6 * Math.sin(Math.PI * glintTop);
    } else if (glintFront > 0 && glintFront < 1) {
      glintU.uGlintAt.value.set(0.004, lerp(T, 0.02, glintFront), L / 2);
      glintN.set(0.15, 0.1, 1).normalize();
      gi = 4 * Math.sin(Math.PI * glintFront);
    }
    glintU.uGlintI.value = gi * lightUp;
    if (gi > 0) {
      const v = tmpV.copy(camera.position).sub(glintU.uGlintAt.value).normalize();
      const l = v.multiplyScalar(-1).reflect(glintN); // the view ray mirrored about the glue normal
      glintWorld.copy(glintU.uGlintAt.value).addScaledVector(l, 1.2);
      glintU.uGlintLight.value.copy(glintWorld).applyMatrix4(camera.matrixWorldInverse);
    }
    // The key's shadow map holds only the bead (the boards' ground shadows are baked), so it is
    // redrawn only when the bead or the key moves, not every frame.
    if (high) {
      const sk = bead.visible ? `${zHead.toFixed(4)}|${bead.scale.x.toFixed(4)}|${bead.scale.y.toFixed(4)}` : "-";
      const kk = `${sk}|${key.position.x.toFixed(4)}|${key.position.z.toFixed(4)}`;
      if (kk !== shadowKey) {
        shadowKey = kk;
        renderer.shadowMap.needsUpdate = true;
      }
    }
    renderer.render(scene, camera);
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
