import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { bakeGroundShadow, bakePlyEdge, disposeBakeQuad, type Ply, type PlyKind } from "@/components/hero/seam-stage/bake";
import { beadGeometry, glueDepthMaterial, glueMaterial, wetMaterial, type GlueUniforms } from "@/components/hero/seam-stage/glue";

/* ------------------------------------------------------------------------ *
 * Macro stills from the hero's seam scene (lab only, never shipped).
 *
 * Same materials as src/components/hero/seam-stage/: the CC0 veneer scans, the
 * GPU-baked ply edges (bake.ts), the PVA bead and squeeze-out (glue.ts), the
 * same face/edge material settings and tints. What is added here, for stills
 * only, is a photographic accumulation renderer:
 *
 *  - every frame of a shot is the average of N renders (float accumulation);
 *  - per sample the key light moves across the softbox rectangle, so shadows
 *    get a true area-light penumbra;
 *  - per sample the camera moves across a lens aperture while aiming at the
 *    focus point (a thin-lens depth of field: f-number and focal length from a
 *    full-frame camera), plus sub-pixel jitter for antialiasing;
 *  - the ground is a shadow catcher graded to exactly the page's ground colour
 *    at the frame edge (--stage #0e120f or paper #f5f2e9), so stills sit in
 *    their section without a visible box.
 *
 * Scale as in the hero: 1 unit = 100 mm. Boards default to 200 x 18 x 260 mm.
 * ------------------------------------------------------------------------ */

export type V3 = [number, number, number];
export type Ground = "stage" | "paper";

export type BoardSpec = {
  veneer: "birch" | "walnut";
  /** Footprint centre (x, z) and the height of its underside (y). */
  at: V3;
  /** Width (x), thickness (y), length (z). Default [2, 0.18, 2.6]. */
  size?: V3;
  /** "face": the hero's 200 x 260 mm crops; "wide": 640 x 440 mm crops (grain along x). */
  tex?: "face" | "wide";
  seed: number;
  /** Ply edge bake resolution in px per mm (the hero uses about 8). */
  edgePx?: number;
  /** Damp, cloth-wiped sheen on the +x edge (0..1). */
  wipe?: number;
  /** Rotation about y, radians. */
  rotY?: number;
};

export type ShotSpec = {
  /** Output size in px at scale 1. */
  size: [number, number];
  boards: BoardSpec[];
  /** PVA bead on board 0's +x edge: laid fraction 0..1 (back to front) and press 0..1. */
  bead?: { laid: number; press?: number };
  /** Squeeze-out along the seam (x of board 0's +x edge): amount 0..1, dry 0..1. */
  squeeze?: { amount: number; dry: number };
  /** Masking tape across the seam on top. */
  tape?: { z: number; width: number; length: number; angle?: number };
  camera: { pos: V3; look: V3; fov: number; focus?: V3; fstop?: number; up?: V3 };
  key: { pos: V3; target: V3; size: [number, number]; lux?: number; cone?: number; color?: string };
  fill?: number;
  rim?: number;
  env?: number;
  exposure?: number;
  /** A soft lift of the ground around the subject (x, z centre, radius, amount 0..1). */
  pool?: { at: [number, number]; radius: number; amount: number };
  /** Darkest the ground gets in full key shadow (0..1). */
  shadowFloor?: number;
  samples?: number;
};

export type MacroScene = {
  ready: Promise<void>;
  /** Renders the shot (accumulating all samples) to the canvas. */
  render(): void;
  dispose(): void;
};

// Page grounds (src/app/globals.css): --stage and paper --ground.
const GROUND_SRGB: Record<Ground, string> = { stage: "#0e120f", paper: "#f5f2e9" };
// The stage's key falls off from --stage-key #1f5233; the pool lifts towards a dim version of it.
const POOL_SRGB: Record<Ground, string> = { stage: "#1d3324", paper: "#fbf9f3" };

export function createMacroScene(opts: {
  canvas: HTMLCanvasElement;
  shot: ShotSpec;
  ground: Ground;
  scale?: number;
  samples?: number;
  faceBase: string;
  wideBase: string;
}): MacroScene {
  const { canvas, shot, ground } = opts;
  const scale = opts.scale ?? 1;
  const W = Math.round(shot.size[0] * scale), H = Math.round(shot.size[1] * scale);
  const samples = opts.samples ?? shot.samples ?? 96;
  const exposure = shot.exposure ?? 0.8;
  const paper = ground === "paper";

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping; // applied in the final pass
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const aniso = renderer.capabilities.getMaxAnisotropy();

  const disposables: { dispose(): void }[] = [];
  const keep = <D extends { dispose(): void }>(d: D) => (disposables.push(d), d);
  const scene = new THREE.Scene();

  // ---- grade: the ground's far colour must come out as the page colour ------
  const farLin = invertGrade(srgbToLinear(GROUND_SRGB[ground]), exposure);
  const poolLin = invertGrade(srgbToLinear(POOL_SRGB[ground]), exposure);
  renderer.setClearColor(new THREE.Color().setRGB(farLin[0], farLin[1], farLin[2], THREE.LinearSRGBColorSpace), 1);

  // ---- studio environment (reflections, soft fill) ---------------------------
  {
    const env = new THREE.Scene();
    const room = paper ? new THREE.Color(0.5, 0.48, 0.44) : new THREE.Color(0.02, 0.045, 0.03);
    env.add(new THREE.Mesh(keep(new THREE.SphereGeometry(10, 32, 16)), keep(new THREE.MeshBasicMaterial({ color: room, side: THREE.BackSide }))));
    if (paper) {
      // The paper sweep under the subject bounces warm light up.
      const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(30, 30)), keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(0.95, 0.92, 0.84), side: THREE.DoubleSide })));
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = -0.5;
      env.add(floor);
    }
    const card = (w: number, h: number, rgb: [number, number, number], pos: V3) => {
      const m = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, h)), keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(...rgb), side: THREE.DoubleSide })));
      m.position.set(...pos);
      m.lookAt(0, 0, 0);
      env.add(m);
    };
    const k = new THREE.Vector3(...shot.key.pos).normalize().multiplyScalar(8);
    card(7, 5, [2.6, 2.4, 2.1], [k.x, k.y, k.z]);
    card(9, 0.35, [1.6, 1.3, 0.85], [1.5, 2.2, -7]);
    card(4, 4, [0.12, 0.15, 0.19], [7, 1.5, 3]);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = keep(pmrem.fromScene(env, 0.02).texture);
    pmrem.dispose();
  }
  scene.environmentIntensity = shot.env ?? (paper ? 0.7 : 0.45);

  // ---- lights ------------------------------------------------------------------
  const keyPos = new THREE.Vector3(...shot.key.pos);
  const keyTarget = new THREE.Vector3(...shot.key.target);
  const keyDist = keyPos.distanceTo(keyTarget);
  const key = new THREE.SpotLight(new THREE.Color(shot.key.color ?? "#fff0dc"), (shot.key.lux ?? 6) * keyDist * keyDist, 0, shot.key.cone ?? 0.35, 1, 2);
  key.position.copy(keyPos);
  key.target.position.copy(keyTarget);
  key.castShadow = true;
  key.shadow.mapSize.set(4096, 4096);
  key.shadow.camera.near = Math.max(0.1, keyDist - 4);
  key.shadow.camera.far = keyDist + 4;
  key.shadow.bias = -0.00005;
  key.shadow.normalBias = 0.0015;
  key.shadow.radius = 1.5;
  scene.add(key, key.target);
  const dir = keyTarget.clone().sub(keyPos).normalize();
  const helper = Math.abs(dir.y) > 0.95 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
  const keyU = new THREE.Vector3().crossVectors(dir, helper).normalize().multiplyScalar(shot.key.size[0] / 2);
  const keyV = new THREE.Vector3().crossVectors(keyU, dir).normalize().multiplyScalar(shot.key.size[1] / 2);

  const fill = paper
    ? new THREE.HemisphereLight(new THREE.Color("#e9e7e2"), new THREE.Color("#f5f0e2"), shot.fill ?? 0.35)
    : new THREE.HemisphereLight(new THREE.Color("#c9d8e6"), new THREE.Color("#0f2a1a"), shot.fill ?? 0.06);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(new THREE.Color("#f2dcae"), shot.rim ?? 0.9);
  rim.position.set(1.5, 2.0, -6);
  scene.add(rim);

  // ---- ground: a shadow catcher graded to the page colour ------------------------
  const groundU = {
    uFar: { value: new THREE.Vector3(...farLin) },
    uPool: { value: new THREE.Vector3(poolLin[0] - farLin[0], poolLin[1] - farLin[1], poolLin[2] - farLin[2]).multiplyScalar(shot.pool?.amount ?? 0) },
    uPoolAt: { value: new THREE.Vector2(...(shot.pool?.at ?? [0, 0])) },
    uPoolR: { value: shot.pool?.radius ?? 1 },
    uFloor: { value: shot.shadowFloor ?? (paper ? 0.62 : 0.4) },
    uAo: { value: null as THREE.Texture | null },
    uAoRect: { value: new THREE.Vector4(0, 0, 0, 0) },
    uAoAmt: { value: paper ? 0.55 : 0.8 },
  };
  const groundMat = keep(new THREE.ShadowMaterial({ transparent: false }));
  groundMat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, groundU);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWp;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
         varying vec3 vWp;
         uniform vec3 uFar, uPool;
         uniform vec2 uPoolAt;
         uniform float uPoolR, uFloor, uAoAmt;
         uniform sampler2D uAo;
         uniform vec4 uAoRect;`,
      )
      .replace(
        "gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );",
        `float lit = getShadowMask();
         vec2 pd = (vWp.xz - uPoolAt) / uPoolR;
         vec3 base = uFar + uPool * exp(-dot(pd, pd));
         float ao = 1.0;
         if (uAoRect.z > 0.0) {
           vec2 uv = (vWp.xz - uAoRect.xy) / uAoRect.zw;
           if (all(greaterThan(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)))) ao = mix(1.0, texture2D(uAo, uv).g, uAoAmt);
         }
         gl_FragColor = vec4(base * mix(uFloor, 1.0, lit) * ao, 1.0);`,
      );
  };
  const groundMesh = new THREE.Mesh(keep(new THREE.PlaneGeometry(80, 80)), groundMat);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  // ---- boards --------------------------------------------------------------------
  const boards = shot.boards.map((b) => {
    const [bw, bt, bl] = b.size ?? [2, 0.18, 2.6];
    const geo = keep(new RoundedBoxGeometry(bw, bt, bl, 2, 0.003));
    const mesh = new THREE.Mesh(geo);
    mesh.position.set(b.at[0], b.at[1] + bt / 2, b.at[2]);
    mesh.rotation.y = b.rotY ?? 0;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    // Plain depth material: three r187 binds the board's map into the shared
    // one and that draw fails on this GPU (README 6.6, bug 1).
    mesh.customDepthMaterial = keep(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }));
    scene.add(mesh);
    return { spec: b, mesh, w: bw, t: bt, l: bl };
  });
  const b0 = boards[0];
  const seamX = b0.spec.at[0] + b0.w / 2;
  const T = b0.t, L = b0.l;

  // ---- glue (glue.ts, the hero's shapes, more segments for macro) ----------------------
  const beadU: GlueUniforms = { uHead: { value: -10 }, uCap: { value: 0.04 } };
  const beadLen = L - 0.1;
  if (shot.bead) {
    // Slightly flatter and fuller in the belly than the hero's, and fresh: a
    // glossier surface so the highlight breaks along the hand-laid wander.
    const geo = keep(beadGeometry({ length: beadLen, out: 0.021, half: 0.027, sag: 0.015, footTop: 0.007, footBottom: 0.016, wobble: 1.5, blobs: 0.25, wander: 0.005, segs: 1400, radial: 56, seed: 5 }));
    const beadMat = keep(glueMaterial(beadU));
    beadMat.roughness = 0.24;
    const bead = new THREE.Mesh(geo, beadMat);
    bead.customDepthMaterial = keep(glueDepthMaterial(beadU));
    bead.castShadow = true;
    bead.receiveShadow = true;
    bead.position.set(seamX, b0.spec.at[1] + T / 2, b0.spec.at[2]);
    bead.frustumCulled = false;
    const press = shot.bead.press ?? 0;
    bead.scale.set(lerp(1, 0.12, press), lerp(1, 1.5, press), 1);
    beadU.uHead.value = -beadLen / 2 + shot.bead.laid * beadLen;
    scene.add(bead);
    const wet = new THREE.Mesh(keep(new THREE.PlaneGeometry(0.1, beadLen)), keep(wetMaterial(beadU, 0.3)));
    wet.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0)));
    wet.position.set(seamX + 0.0003, b0.spec.at[1] + T / 2 - 0.008, b0.spec.at[2]);
    scene.add(wet);
  }

  if (shot.squeeze) {
    const sqU: GlueUniforms = { uHead: { value: 10 }, uCap: { value: 0.01 } };
    const mat = keep(glueMaterial(sqU));
    const s = easeSettle(shot.squeeze.amount);
    mat.roughness = lerp(0.16, 0.46, shot.squeeze.dry);
    mat.opacity = lerp(1, 0.86, shot.squeeze.dry);
    const top = new THREE.Mesh(
      keep(beadGeometry({ length: L - 0.008, out: 0.009, half: 0.012, sag: 0, footTop: 0.006, footBottom: 0.006, wobble: 2.2, blobs: 1, wander: 0.0025, segs: 1600, radial: 32, seed: 9 })),
      mat,
    );
    top.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1)));
    top.position.set(seamX, b0.spec.at[1] + T, b0.spec.at[2]);
    top.scale.set(s, 0.6 + 0.4 * s, 1);
    top.frustumCulled = false;
    top.receiveShadow = true;
    const front = new THREE.Mesh(
      keep(beadGeometry({ length: T - 0.004, out: 0.006, half: 0.009, sag: 0, footTop: 0.004, footBottom: 0.004, wobble: 0.8, blobs: 0.3, wander: 0.002, segs: 120, radial: 24, seed: 13 })),
      mat,
    );
    front.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0)));
    front.position.set(seamX, b0.spec.at[1] + T / 2, b0.spec.at[2] + L / 2);
    front.scale.set(s, 0.6 + 0.4 * s, 1);
    front.frustumCulled = false;
    const wetMat = keep(wetMaterial(sqU, 0.26));
    (wetMat.uniforms.uOpacity as THREE.IUniform).value = s * lerp(1, 0.75, shot.squeeze.dry);
    const wet = new THREE.Mesh(keep(new THREE.PlaneGeometry(0.075, L - 0.004)), wetMat);
    wet.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0)));
    wet.position.set(seamX, b0.spec.at[1] + T + 0.0003, b0.spec.at[2]);
    scene.add(top, front, wet);
  }

  if (shot.tape) scene.add(makeTape(shot.tape, seamX, b0.spec.at[1] + T, keep));

  // ---- camera ---------------------------------------------------------------------
  const camera = new THREE.PerspectiveCamera(shot.camera.fov, W / H, 0.02, 120);
  const camPos = new THREE.Vector3(...shot.camera.pos);
  const camLook = new THREE.Vector3(...shot.camera.look);
  const camUp = new THREE.Vector3(...(shot.camera.up ?? [0, 1, 0]));
  const fwd = camLook.clone().sub(camPos).normalize();
  const focusPt = new THREE.Vector3(...(shot.camera.focus ?? shot.camera.look));
  const focusDist = focusPt.clone().sub(camPos).dot(fwd);
  const focusAim = camPos.clone().addScaledVector(fwd, focusDist);
  const right = new THREE.Vector3().crossVectors(fwd, camUp).normalize();
  const upv = new THREE.Vector3().crossVectors(right, fwd).normalize();
  // Thin lens on a full-frame body: focal length from the vertical field of view
  // (24 mm sensor height), aperture diameter = f / N. Units are 100 mm.
  const focalMm = 12 / Math.tan(THREE.MathUtils.degToRad(shot.camera.fov / 2));
  const lensR = shot.camera.fstop ? focalMm / shot.camera.fstop / 2 / 100 : 0;
  camera.up.copy(camUp);

  // ---- accumulation -----------------------------------------------------------------
  const frameRT = keep(new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4, depthBuffer: true }));
  const accRT = [0, 1].map(() => keep(new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter })));
  const quadScene = new THREE.Scene();
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)));
  quad.frustumCulled = false;
  quadScene.add(quad);
  const QUAD_VS = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
  const accMat = keep(
    new THREE.ShaderMaterial({
      uniforms: { uPrev: { value: null }, uCur: { value: null }, uW: { value: 0 } },
      vertexShader: QUAD_VS,
      fragmentShader: "precision highp float; varying vec2 vUv; uniform sampler2D uPrev, uCur; uniform float uW; void main() { gl_FragColor = texture2D(uPrev, vUv) + texture2D(uCur, vUv) * uW; }",
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
    }),
  );
  const finalMat = keep(
    new THREE.ShaderMaterial({
      uniforms: { uAcc: { value: null }, uExposure: { value: exposure } },
      vertexShader: QUAD_VS,
      fragmentShader: /* glsl */ `
        precision highp float;
        varying vec2 vUv;
        uniform sampler2D uAcc;
        uniform float uExposure;
        ${NEUTRAL_GLSL}
        float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          vec3 c = neutral(texture2D(uAcc, vUv).rgb * uExposure);
          c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
          // Half-LSB dither so smooth grounds do not band in 8-bit files.
          c += (h(gl_FragCoord.xy) - 0.5) / 255.0;
          gl_FragColor = vec4(c, 1.0);
        }`,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    }),
  );

  function quadPass(mat: THREE.Material, target: THREE.WebGLRenderTarget | null) {
    quad.material = mat;
    renderer.setRenderTarget(target);
    renderer.render(quadScene, quadCam);
  }

  // ---- asynchronous part: textures and bakes ---------------------------------------------
  const ready = (async () => {
    const need = new Set(shot.boards.map((b) => `${b.veneer}:${b.tex ?? "face"}`));
    const veneers = new Map<string, Veneer>();
    await Promise.all(
      [...need].map(async (k) => {
        const [name, kind] = k.split(":") as ["birch" | "walnut", "face" | "wide"];
        const v = await loadVeneer(kind === "wide" ? opts.wideBase : opts.faceBase, kind === "wide" ? `${name}-wide` : name, aniso);
        for (const t of Object.values(v)) keep(t);
        veneers.set(k, v);
      }),
    );

    for (const b of boards) {
      const rnd = mulberry(77 + b.spec.seed * 13);
      const stack = plyStack(b.spec.veneer === "walnut", rnd, b.t * 100);
      const px = b.spec.edgePx ?? 8;
      const bake = (ends: boolean, lenMm: number, seed: number, voids: [number, number, number, number][]) => {
        const res = bakePlyEdge(renderer, {
          lenMm,
          plies: toPlies(stack, ends),
          voids,
          seed,
          width: Math.min(8192, Math.round(lenMm * px)),
          height: Math.min(2048, Math.round(b.t * 100 * px * 1.5)),
          aniso,
        });
        res.targets.forEach(keep);
        return res;
      };
      const lenX = b.l * 100, lenZ = b.w * 100;
      const s = b.spec.seed;
      // Face grain runs along z for "face" boards (as the hero), along x for "wide".
      const alongX = b.spec.tex === "wide";
      const ex = bake(alongX, lenX, s * 4 + 1, s === 0 ? [[171, 5, 9, 0.6], [62, 8, 4, 0.45]] : [[(s * 97) % lenX, 4 + (s % 5), 6, 0.5]]);
      const ez = bake(!alongX, lenZ, s * 4 + 2, s === 0 ? [[120, 7, 6, 0.5]] : []);
      const v = veneers.get(`${b.spec.veneer}:${b.spec.tex ?? "face"}`)!;
      const tint = b.spec.veneer === "birch" ? "#e2dcd4" : "#8e8884";
      b.mesh.material = [
        edgeMaterial(ex, b.spec.wipe ?? 0, keep),
        edgeMaterial(ex, 0, keep),
        keep(new THREE.MeshStandardMaterial({ map: v.map, normalMap: v.normal, normalScale: new THREE.Vector2(0.8, 0.8), roughnessMap: v.rough, roughness: 1, color: new THREE.Color(tint) })),
        keep(new THREE.MeshStandardMaterial({ map: v.map, roughness: 0.9, color: new THREE.Color("#777") })),
        edgeMaterial(ez, 0, keep),
        edgeMaterial(ez, 0, keep),
      ];
    }

    // Ambient occlusion on the ground under everything that rests on it (one box).
    const onGround = boards.filter((b) => b.spec.at[1] < 0.01);
    if (onGround.length) {
      const box = new THREE.Box3();
      for (const b of boards) box.expandByObject(b.mesh);
      const sh = bakeGroundShadow(renderer, {
        boxMin: new THREE.Vector3(box.min.x, 0, box.min.z),
        boxMax: new THREE.Vector3(box.max.x, box.max.y, box.max.z),
        margin: 1.2,
        light: { c: keyPos, u: keyU, v: keyV },
        size: 1024,
      });
      keep(sh.target);
      groundU.uAo.value = sh.texture;
      groundU.uAoRect.value.copy(sh.rect);
    }
    disposeBakeQuad();
    renderer.setRenderTarget(frameRT);
    await renderer.compileAsync(scene, camera);
  })();

  function render() {
    let read = 0;
    for (const rt of accRT) {
      renderer.setRenderTarget(rt);
      renderer.setClearColor(0x000000, 1);
      renderer.clear();
    }
    renderer.setClearColor(new THREE.Color().setRGB(farLin[0], farLin[1], farLin[2], THREE.LinearSRGBColorSpace), 1);
    for (let i = 0; i < samples; i++) {
      // Low-discrepancy samples: light, lens, pixel.
      const lu = halton(i + 1, 2) * 2 - 1, lv = halton(i + 1, 3) * 2 - 1;
      const [dx, dy] = concentric(halton(i + 1, 5), halton(i + 1, 7));
      const jx = halton(i + 1, 11) - 0.5, jy = halton(i + 1, 13) - 0.5;

      key.position.copy(keyPos).addScaledVector(keyU, lu).addScaledVector(keyV, lv);
      key.shadow.needsUpdate = true;

      camera.position.copy(camPos).addScaledVector(right, dx * lensR).addScaledVector(upv, dy * lensR);
      camera.lookAt(focusAim);
      camera.setViewOffset(W, H, jx, jy, W, H);
      camera.updateMatrixWorld();

      renderer.setRenderTarget(frameRT);
      renderer.clear();
      renderer.render(scene, camera);

      accMat.uniforms.uPrev.value = accRT[read].texture;
      accMat.uniforms.uCur.value = frameRT.texture;
      accMat.uniforms.uW.value = 1 / samples;
      quadPass(accMat, accRT[1 - read]);
      read = 1 - read;
    }
    finalMat.uniforms.uAcc.value = accRT[read].texture;
    quadPass(finalMat, null);
  }

  return {
    ready,
    render,
    dispose() {
      for (const d of disposables) d.dispose();
      renderer.dispose();
    },
  };
}

// ---- materials (as the hero's scene.ts: edge roughness lives in the normal map's alpha) ----

function edgeMaterial(e: { map: THREE.Texture; normalRough: THREE.Texture }, wipe: number, keep: <D extends { dispose(): void }>(d: D) => D) {
  const m = keep(new THREE.MeshStandardMaterial({ map: e.map, normalMap: e.normalRough, normalScale: new THREE.Vector2(1, 1), roughness: 1 }));
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uWipe = { value: wipe };
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uWipe;")
      .replace(
        "#include <roughnessmap_fragment>",
        `float roughnessFactor = roughness * texture2D( normalMap, vNormalMapUv ).a;
         // A cloth wipe: damp, a step darker, satin. Long soft streaks along the edge.
         float wipeS = 0.65 + 0.35 * sin(vNormalMapUv.y * 23.0 + sin(vNormalMapUv.x * 9.0) * 1.7);
         roughnessFactor *= mix(1.0, 0.36 + 0.1 * wipeS, uWipe);
         diffuseColor.rgb *= mix(1.0, 0.84 - 0.04 * wipeS, uWipe);`,
      );
  };
  return m;
}

type Veneer = { map: THREE.Texture; normal: THREE.Texture; rough: THREE.Texture };

async function loadVeneer(base: string, name: string, aniso: number): Promise<Veneer> {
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

type PlyLayer = { mm: number; long: boolean; walnut: boolean; tone: number };

/** As scene.ts: 13 birch plies, or backer + 12 core plies + 0.6 mm walnut face. */
function plyStack(walnutFace: boolean, rnd: () => number, thickMm: number): PlyLayer[] {
  const out: PlyLayer[] = [];
  if (walnutFace) {
    out.push({ mm: 0.7, long: true, walnut: false, tone: 0.98 });
    const raw = Array.from({ length: 12 }, () => 1 + (rnd() - 0.5) * 0.24);
    const sum = raw.reduce((a, b) => a + b, 0);
    raw.forEach((r, i) => out.push({ mm: (r / sum) * (thickMm - 1.3), long: i % 2 === 1, walnut: false, tone: 0.93 + rnd() * 0.12 }));
    out.push({ mm: 0.6, long: true, walnut: true, tone: 1 });
  } else {
    const raw = Array.from({ length: 13 }, () => 1 + (rnd() - 0.5) * 0.24);
    const sum = raw.reduce((a, b) => a + b, 0);
    raw.forEach((r, i) => out.push({ mm: (r / sum) * thickMm, long: i % 2 === 0, walnut: false, tone: 0.93 + rnd() * 0.12 }));
  }
  return out;
}

function toPlies(stack: PlyLayer[], ends: boolean): Ply[] {
  return stack.map((s) => {
    const long = ends ? !s.long : s.long;
    return { mm: s.mm, kind: ((s.walnut ? 2 : 0) + (long ? 0 : 1)) as PlyKind, tone: s.tone };
  });
}

// ---- masking tape: crepe paper, torn ends ------------------------------------------------

function makeTape(t: NonNullable<ShotSpec["tape"]>, x: number, y: number, keep: <D extends { dispose(): void }>(d: D) => D) {
  const cw = 2048, ch = 256;
  const rnd = mulberry(31);
  // Height: crepe crinkles run across the tape (perpendicular to its length).
  const hgt = new Float32Array(cw * ch);
  const waves = Array.from({ length: 220 }, () => ({ u: rnd(), a: 0.4 + rnd() * 0.6, w: 0.6 + rnd() * 1.6, tilt: (rnd() - 0.5) * 0.08 }));
  for (let j = 0; j < ch; j++) {
    for (let i = 0; i < cw; i++) {
      let h = 0;
      const v = j / ch;
      for (const wv of waves) {
        const d = (i - (wv.u + wv.tilt * v) * cw) / wv.w;
        if (d > -6 && d < 6) h += wv.a * Math.exp(-d * d * 0.5);
      }
      hgt[j * cw + i] = h + 0.15 * Math.sin(j * 0.9 + i * 0.05);
    }
  }
  // Torn ends: a ragged alpha edge at both ends.
  // Torn by hand: a random walk across the width with small fibre teeth, and
  // a slight slant (tape tears at an angle).
  const tear = (slant: number) => {
    let x = 14 + rnd() * 6;
    return Array.from({ length: ch }, (_, j) => {
      x = Math.max(4, Math.min(40, x + (rnd() - 0.5) * 3.2));
      return x + slant * (j / ch) + (rnd() < 0.2 ? rnd() * 5 : 0);
    });
  };
  const tornL = tear(9), tornR = tear(-7);
  const nrm = new Uint8Array(cw * ch * 4);
  const alb = new Uint8Array(cw * ch * 4);
  for (let j = 0; j < ch; j++) {
    for (let i = 0; i < cw; i++) {
      const k = j * cw + i;
      const hx = hgt[j * cw + Math.min(cw - 1, i + 1)] - hgt[k];
      const hy = hgt[Math.min(ch - 1, j + 1) * cw + i] - hgt[k];
      const n = new THREE.Vector3(-hx * 0.35, -hy * 0.35, 1).normalize();
      nrm.set([(n.x * 0.5 + 0.5) * 255, (n.y * 0.5 + 0.5) * 255, (n.z * 0.5 + 0.5) * 255, 255], k * 4);
      const tone = 0.96 + 0.04 * Math.sin(hgt[k]) - 0.015 * rnd();
      const inside = i > tornL[j] && i < cw - tornR[j] ? 255 : 0;
      alb.set([236 * tone, 229 * tone, 208 * tone, inside], k * 4);
    }
  }
  const mk = (data: Uint8Array, srgb: boolean) => {
    const tex = keep(new THREE.DataTexture(data, cw, ch, THREE.RGBAFormat));
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  };
  const mat = keep(
    new THREE.MeshStandardMaterial({ map: mk(alb, true), normalMap: mk(nrm, false), normalScale: new THREE.Vector2(1.1, 1.1), roughness: 0.84, alphaTest: 0.5, transparent: true, opacity: 0.9 }),
  );
  const geo = keep(new THREE.PlaneGeometry(t.length, t.width, 160, 8));
  // Lie flat; ride up over the squeeze-out line at the seam.
  const p = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const px = p.getX(i);
    p.setZ(i, 0.0035 * Math.exp(-(px * px) / (2 * 0.018 * 0.018)));
  }
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.set(-Math.PI / 2, 0, t.angle ?? 0);
  mesh.position.set(x, y + 0.0012, t.z);
  mesh.receiveShadow = true;
  // A paper-thin strip still draws a fine shadow line along its edges.
  mesh.castShadow = true;
  mesh.customDepthMaterial = keep(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }));
  return mesh;
}

// ---- grade: Khronos PBR Neutral (as three's NeutralToneMapping), in GLSL and JS ------------

const NEUTRAL_GLSL = /* glsl */ `
vec3 neutral(vec3 color) {
  const float startCompression = 0.8 - 0.04;
  const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return color;
  const float d = 1.0 - startCompression;
  float newPeak = 1.0 - d * d / (peak + d - startCompression);
  color *= newPeak / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}`;

function neutral([r0, g0, b0]: number[]): number[] {
  let c = [r0, g0, b0];
  const x = Math.min(...c);
  const offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  c = c.map((v) => v - offset);
  const peak = Math.max(...c);
  const sc = 0.76;
  if (peak < sc) return c;
  const d = 1 - sc;
  const np = 1 - (d * d) / (peak + d - sc);
  c = c.map((v) => (v * np) / peak);
  const g = 1 - 1 / (0.15 * (peak - np) + 1);
  return c.map((v) => v + (np - v) * g);
}

/** The linear scene value whose graded output is `target` (linear). */
function invertGrade(target: number[], exposure: number): [number, number, number] {
  let l = target.slice();
  for (let i = 0; i < 200; i++) {
    const out = neutral(l.map((v) => v * exposure));
    l = l.map((v, k) => Math.max(0, v + (target[k] - out[k]) * 0.8));
  }
  return [l[0], l[1], l[2]];
}

function srgbToLinear(hex: string): number[] {
  const c = new THREE.Color(hex); // three stores linear
  return [c.r, c.g, c.b];
}

// ---- small helpers ---------------------------------------------------------------------

function halton(i: number, b: number) {
  let f = 1, r = 0;
  while (i > 0) {
    f /= b;
    r += f * (i % b);
    i = Math.floor(i / b);
  }
  return r;
}

function concentric(u: number, v: number): [number, number] {
  const a = 2 * u - 1, b = 2 * v - 1;
  if (a === 0 && b === 0) return [0, 0];
  let r: number, th: number;
  if (Math.abs(a) > Math.abs(b)) {
    r = a;
    th = (Math.PI / 4) * (b / a);
  } else {
    r = b;
    th = Math.PI / 2 - (Math.PI / 4) * (a / b);
  }
  return [r * Math.cos(th), r * Math.sin(th)];
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeSettle(t: number) {
  // cubic-bezier(0.165, 0.84, 0.44, 1) is close to an ease-out quart for a still.
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);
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
