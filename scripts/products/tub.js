/**
 * tub.js: the Greenline Bond tub as a studio product shot (three.js, browser module).
 *
 * Units are millimetres; y is up from the tub's base. The silhouette was measured
 * from the brand's renders (2024_09_G6-product.png alpha, 2024_08_Geenline-bond-G*-Product.jpg):
 * lid 302 mm across, lid underside at ~294 mm, a stacking ring 262..288 mm, wall
 * tapering from r 134 at the ring to r 116 at the base, a 12 mm base fillet.
 *
 * Light: one large soft key (upper left, in front), a faint cool fill from the
 * right, one thin rim from behind right. The key is both a PMREM environment
 * softbox (what the satin plastic reflects) and a soft-shadowed spot (the lid's
 * shadow on the wall). PBR Neutral tone mapping, no bloom.
 *
 * The ground is a shader: a ray-marched soft shadow of the key softbox plus
 * hemisphere ambient occlusion against the tubs' lathe radius, so contact
 * shadows are physical and the far ground is exactly the page token colour.
 */
import * as THREE from "three";
import { drawLabel, PRODUCTS, REF_R, PHI_SPAN, H_MIN, H_MAX } from "./label.js";

const LOGO_URL = "/docs/live-audit/assets/2024_08_Greenline-Bond_logo.svg";

/* ---------------- silhouette ---------------- */

const WALL_R0 = 116, WALL_R1 = 134, WALL_Y0 = 12, WALL_Y1 = 262;
const wallR = (y) => WALL_R0 + ((WALL_R1 - WALL_R0) * (y - WALL_Y0)) / (WALL_Y1 - WALL_Y0);

function arc(cx, cy, r, a0, a1, n) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}

function bodyProfile() {
  const p = [];
  p.push([0, 0.6], [60, 0.4], [100, 0]);
  // base fillet, centre (104, 12), r 12
  p.push(...arc(104, 12, 12, -Math.PI / 2, -0.04, 10).map(([x, y]) => [x, y]));
  // tapered wall, evenly spaced so the label shader has a clean surface
  for (let i = 1; i <= 24; i++) {
    const y = WALL_Y0 + ((WALL_Y1 - 1.5 - WALL_Y0) * i) / 24;
    p.push([wallR(y), y]);
  }
  // stacking ring: a flat underside, a slightly barrelled face, a bevel back in
  p.push([135.2, 261.6], [142.5, 262.0], [145.2, 262.9], [146.6, 265.0], [147.0, 268.5], [147.1, 276], [146.7, 281.5], [145.6, 284.4], [142.6, 286.6], [138.4, 288.0], [136.8, 288.6]);
  // lip and rolled rim (hidden by the lid unless it lifts)
  p.push([136.6, 293], [136.9, 297.2], [137.7, 298.8], [138.0, 300.2], [137.5, 301.6], [136.2, 302.2], [134.6, 301.6], [133.8, 300]);
  // inside wall and floor
  p.push([133.2, 290], [131.5, 250], [116.5, 30], [112, 16], [100, 14], [0, 14]);
  return p.map(([x, y]) => new THREE.Vector2(x, y));
}

/** Lid half-profile; its skirt's underside rests on the lip at y 293.6. */
function lidProfile() {
  const p = [];
  p.push([0, 314], [110, 314], [145.4, 312], [146.0, 296.5], [147.2, 294.2], [149.4, 293.6], [150.6, 294.0], [151.2, 295.0]);
  // skirt: a slight outward taper to the bottom bead, as on the renders
  p.push([151.5, 297.5], [151.4, 302], [151.0, 310], [150.9, 318], [151.0, 323.5], [150.6, 326.2]);
  // rounded outer edge and top rim
  p.push(...arc(147.6, 326.2, 3.0, 0, Math.PI / 2, 8));
  p.push([142.0, 329.2], [140.4, 328.9], [139.4, 327.6], [138.6, 325.9], [137.2, 325.2], [135.4, 325.4], [134.0, 326.3], [131.5, 326.9], [100, 327.5], [50, 327.9], [0, 328.0]);
  return p.map(([x, y]) => new THREE.Vector2(x, y));
}

/* ---------------- label decal in the body shader ---------------- */

function bodyMaterial(labelTex) {
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#f1f1ee"),
    roughness: 0.46,
    metalness: 0,
    specularIntensity: 0.55,
    ior: 1.53,
  });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uLabel = { value: labelTex };
    sh.uniforms.uLabelOn = { value: labelTex ? 1 : 0 };
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vObj;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvObj = position;");
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vObj;
uniform sampler2D uLabel;
uniform float uLabelOn;
float labelA = 0.0;`,
      )
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
{
  float phi = atan(vObj.x, vObj.z);
  float r = length(vObj.xz);
  float u = phi / ${((PHI_SPAN * Math.PI) / 180).toFixed(6)} + 0.5;
  float v = (vObj.y - ${H_MIN.toFixed(1)}) / ${(H_MAX - H_MIN).toFixed(1)};
  // only on the outer wall, not the inside
  float outer = step(${(WALL_R0 - 2).toFixed(1)} + (vObj.y - 12.0) * 0.072, r + 0.6);
  if (uLabelOn > 0.5 && u > 0.0 && u < 1.0 && v > 0.0 && v < 1.0 && outer > 0.5) {
    vec4 L = texture2D(uLabel, vec2(u, v));
    L.rgb = sRGBTransferEOTF(vec4(L.rgb, 1.0)).rgb; // the canvas is uploaded raw; decode once here
    diffuseColor.rgb = mix(diffuseColor.rgb, L.rgb, L.a);
    labelA = L.a;
  }
}`,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.34, labelA);`,
      );
  };
  return m;
}

/* ---------------- one tub ---------------- */

const bodyGeo = new THREE.LatheGeometry(bodyProfile(), 256);
const lidGeo = new THREE.LatheGeometry(lidProfile(), 256);

function ribsGeometry() {
  // 120 fine vertical grip ribs on the lower skirt
  const n = 120;
  const rib = new THREE.BoxGeometry(1.0, 13, 0.5);
  const g = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 151.1 + 0.2;
    const m = new THREE.Matrix4().makeRotationY(a).setPosition(Math.sin(a) * r, 303.5, Math.cos(a) * r);
    g.push(rib.clone().applyMatrix4(m));
  }
  return mergeGeos(g);
}

function mergeGeos(list) {
  const pos = [], nor = [], idx = [];
  let off = 0;
  for (const g of list) {
    pos.push(...g.attributes.position.array);
    nor.push(...g.attributes.normal.array);
    for (const i of g.index.array) idx.push(i + off);
    off += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  out.setIndex(idx);
  return out;
}
const ribGeo = ribsGeometry();

function lidMaterial(hex) {
  const c = new THREE.Color(hex);
  const dark = hex.toLowerCase() === "#0e0e0e";
  return new THREE.MeshPhysicalMaterial({
    color: c,
    roughness: dark ? 0.3 : 0.33,
    metalness: 0,
    specularIntensity: 0.6,
    ior: 1.5,
  });
}

/* ---------------- stage ---------------- */

/* Grounds follow the System v2 tokens (globals.css): paper #F8F7F2, stage #08120C.
 * The stage gets a soft pool of key light on the floor behind the tub, in the
 * stage-key green, falling to the token colour at the frame edges. */
const GROUNDS = {
  paper: { color: "#f8f7f2", bounce: 0.16, pool: 0, poolColor: "#f8f7f2" },
  stage: { color: "#08120c", bounce: 0.012, pool: 1, poolColor: "#0f2618" },
  none: { color: "#808080", bounce: 0.09, pool: 0, poolColor: "#808080" },
};

export async function createStage() {
  for (const [family, file] of [
    ["Noto Sans ExtraCondensed Bold", "NotoSans-ExtraCondensedBold.ttf"],
    ["Noto Sans Condensed SemiBold", "NotoSans-CondensedSemiBold.ttf"],
  ]) {
    const f = new FontFace(family, `url(/sysfonts/${file})`);
    await f.load();
    document.fonts.add(f);
  }

  const canvas = document.createElement("canvas");
  document.body.append(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true, premultipliedAlpha: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);

  // Light rig in world space; tubs stand around the origin.
  const KEY = new THREE.Vector3(-1500, 1600, 200);
  const KEY_W = 1000, KEY_H = 1300; // softbox, mm
  const FILL = new THREE.Vector3(1300, 380, 1300);
  const RIM = new THREE.Vector3(560, 520, -1500);
  const AIM = new THREE.Vector3(0, 170, 0);

  const envCache = {};
  function envFor(groundKey) {
    if (envCache[groundKey]) return envCache[groundKey];
    const g = GROUNDS[groundKey];
    const es = new THREE.Scene();
    const room = new THREE.Mesh(new THREE.SphereGeometry(6000, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.012, 0.012, 0.012), side: THREE.BackSide }));
    es.add(room);
    const panel = (pos, w, h, rgb) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...rgb), side: THREE.DoubleSide }));
      m.position.copy(pos);
      m.lookAt(AIM);
      es.add(m);
      return m;
    };
    panel(KEY, KEY_W, KEY_H, [8.2, 8.0, 7.7]); // key softbox, a touch warm
    panel(FILL, 1600, 1200, [1.05, 1.1, 1.2]); // faint cool fill (about 1/8 of the key)
    panel(RIM, 180, 1500, [15, 14.6, 14]); // thin rim strip
    panel(new THREE.Vector3(-350, 1500, -1100), 1800, 900, [0.8, 0.8, 0.79]); // top-back scrim: the soft gradient on the lid top
    const gc = new THREE.Color(g.color);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(5000, 48), new THREE.MeshBasicMaterial({ color: gc.multiplyScalar(g.bounce * 4) }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2;
    es.add(floor);
    const rt = pmrem.fromScene(es, 0, 10, 20000);
    envCache[groundKey] = rt.texture;
    return rt.texture;
  }

  const key = new THREE.SpotLight(0xfff8f0, 1.0, 0, Math.PI / 5, 1, 0);
  key.position.copy(KEY);
  key.target.position.copy(AIM);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 800;
  key.shadow.camera.far = 3500;
  key.shadow.radius = 14;
  key.shadow.blurSamples = 24;
  key.shadow.bias = -0.0004;
  scene.add(key, key.target);

  /* ground: the shadow is baked once per layout (top-down, in tiles), then sampled */
  const MAX_TUBS = 4;
  const BAKE = 1024;
  const shadowRT = new THREE.WebGLRenderTarget(BAKE, BAKE, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false });
  shadowRT.texture.minFilter = shadowRT.texture.magFilter = THREE.LinearFilter;
  shadowRT.texture.generateMipmaps = false;
  const region = new THREE.Vector4(); // centre x, z, half size x, z (mm)
  const bakeMat = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uTubs: { value: Array.from({ length: MAX_TUBS }, () => new THREE.Vector3()) },
      uCount: { value: 1 },
      uKey: { value: KEY.clone() },
      uKeyU: { value: new THREE.Vector3() },
      uKeyV: { value: new THREE.Vector3() },
      uRegion: { value: region },
      uAmb: { value: 0.4 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }`,
    fragmentShader: `
      varying vec2 vUv;
      uniform vec3 uTubs[${MAX_TUBS}];
      uniform int uCount;
      uniform vec3 uKey, uKeyU, uKeyV;
      uniform vec4 uRegion;
      uniform float uAmb;

      float radiusAt(float y) {
        if (y < 0.0) return 0.0;
        if (y < 12.0) return 104.0 + sqrt(max(0.0, 144.0 - (12.0 - y) * (12.0 - y)));
        if (y < 262.0) return ${WALL_R0.toFixed(1)} + (y - 12.0) * 0.072;
        if (y < 288.0) return 146.5;
        if (y < 293.6) return 137.0;
        if (y < 329.0) return 151.2;
        return 0.0;
      }
      // 1 if the ray from p along d hits a tub (marched against the lathe radius)
      float blocked(vec3 p, vec3 d) {
        if (d.y <= 0.001) return 0.0;
        float tMax = 330.0 / d.y;
        const int N = 32;
        for (int i = 1; i <= N; i++) {
          float t = tMax * (float(i) - 0.5) / float(N);
          vec3 q = p + d * t;
          float r = radiusAt(q.y);
          for (int k = 0; k < ${MAX_TUBS}; k++) {
            if (k >= uCount) break;
            if (length(q.xz - uTubs[k].xy) < r) return 1.0;
          }
        }
        return 0.0;
      }
      void main() {
        vec3 p = vec3(uRegion.x + (vUv.x * 2.0 - 1.0) * uRegion.z, 0.0, uRegion.y - (vUv.y * 2.0 - 1.0) * uRegion.w);
        // white-noise jitter per texel (a structured pattern shows as streaks once the floor is foreshortened)
        float ign = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        float ign2 = fract(sin(dot(gl_FragCoord.xy, vec2(39.3468, 11.1352))) * 24634.6345);
        // key: stratified, jittered samples over the softbox, cosine weighted
        float vis = 0.0, tot = 0.0;
        for (int i = 0; i < 8; i++) for (int j = 0; j < 8; j++) {
          vec2 s = (vec2(float(i) + ign, float(j) + ign2)) / 8.0 - 0.5;
          vec3 d = normalize(uKey + uKeyU * s.x + uKeyV * s.y - p);
          float w = max(d.y, 0.0);
          tot += w;
          vis += w * (1.0 - blocked(p, d));
        }
        float keyS = vis / max(tot, 1e-4);
        // ambient: cosine-weighted hemisphere (Fibonacci, rotated per pixel)
        float occ = 0.0;
        const int M = 96;
        for (int i = 0; i < M; i++) {
          float fi = float(i) + ign;
          float r = sqrt(fi / float(M));
          float a = fi * 2.39996323 + ign2 * 6.2831853;
          occ += blocked(p, vec3(r * cos(a), sqrt(max(0.0, 1.0 - r * r)), r * sin(a)));
        }
        float ambS = 1.0 - occ / float(M);
        float S = keyS * (1.0 - uAmb) + ambS * uAmb;
        // tight contact line where the base fillet meets the ground
        float dmin = 1e5;
        for (int k = 0; k < ${MAX_TUBS}; k++) {
          if (k >= uCount) break;
          dmin = min(dmin, length(p.xz - uTubs[k].xy) - 113.0);
        }
        S *= 1.0 - 0.55 * exp(-max(dmin, 0.0) / 5.0);
        gl_FragColor = vec4(S, keyS, ambS, 1.0);
      }`,
  });
  {
    const toAim = AIM.clone().sub(KEY).normalize();
    const u = new THREE.Vector3().crossVectors(toAim, new THREE.Vector3(0, 1, 0)).normalize();
    const v = new THREE.Vector3().crossVectors(u, toAim).normalize();
    bakeMat.uniforms.uKeyU.value.copy(u.multiplyScalar(KEY_W));
    bakeMat.uniforms.uKeyV.value.copy(v.multiplyScalar(KEY_H));
  }
  const bakeScene = new THREE.Scene();
  bakeScene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bakeMat));
  const bakeCam = new THREE.Camera();
  let bakedFor = "";
  function bakeShadow(positions) {
    const sig = JSON.stringify(positions);
    if (sig === bakedFor) return;
    bakedFor = sig;
    const t0 = performance.now();
    const xs = positions.map((p) => p[0]), zs = positions.map((p) => p[1]);
    const pad = 1100;
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
    const half = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)) / 2 + pad;
    region.set(cx, cz, half, half);
    positions.forEach((p, i) => bakeMat.uniforms.uTubs.value[i].set(p[0], p[1], 0));
    bakeMat.uniforms.uCount.value = positions.length;
    const prevTM = renderer.toneMapping;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setRenderTarget(shadowRT);
    renderer.setClearColor(0xffffff, 1);
    renderer.clear();
    // tiles keep each draw short (the GPU watchdog)
    const T = 8, ts = BAKE / T;
    shadowRT.scissorTest = true;
    for (let i = 0; i < T; i++)
      for (let j = 0; j < T; j++) {
        shadowRT.scissor.set(i * ts, j * ts, ts, ts);
        renderer.render(bakeScene, bakeCam);
        const px = new Uint16Array(4);
        renderer.readRenderTargetPixels(shadowRT, i * ts, j * ts, 1, 1, px); // forces the tile to finish
      }
    shadowRT.scissorTest = false;
    renderer.setRenderTarget(null);
    renderer.toneMapping = prevTM;
    console.log(`shadow bake ${(performance.now() - t0).toFixed(0)} ms`);
  }

  const groundMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    toneMapped: false,
    uniforms: {
      uShadow: { value: shadowRT.texture },
      uRegion: { value: region },
      uColor: { value: new THREE.Color() },
      uPoolColor: { value: new THREE.Color() },
      uPool: { value: 0 },
      uPoolAt: { value: new THREE.Vector2(-260, -620) }, // pool centre on the floor (x, z)
      uMode: { value: 0 },
      uStrength: { value: 1 },
      uRes: { value: new THREE.Vector2(1, 1) },
    },
    vertexShader: `
      varying vec3 vW;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      #include <common>
      varying vec3 vW;
      uniform sampler2D uShadow;
      uniform vec4 uRegion;
      uniform vec3 uColor, uPoolColor;
      uniform vec2 uPoolAt;
      uniform float uPool;
      uniform int uMode;
      uniform float uStrength;
      uniform vec2 uRes;
      void main() {
        vec2 uv = vec2((vW.x - uRegion.x) / uRegion.z, -(vW.z - uRegion.y) / uRegion.w) * 0.5 + 0.5;
        float S = 1.0;
        if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
          // 5 x 5 tent filter over the jittered bake (texel ~2 mm; the penumbra is 30 mm and up)
          vec2 t = 1.0 / vec2(textureSize(uShadow, 0));
          float acc = 0.0, wsum = 0.0;
          for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) {
            float w = (3.0 - abs(float(i))) * (3.0 - abs(float(j)));
            acc += w * texture2D(uShadow, uv + vec2(float(i), float(j)) * t).r;
            wsum += w;
          }
          S = acc / wsum;
          // fade the baked area out before its edge
          float e = max(abs(uv.x - 0.5), abs(uv.y - 0.5));
          S = mix(S, 1.0, smoothstep(0.42, 0.5, e));
        }
        float a = clamp((1.0 - S) * uStrength, 0.0, 1.0);
        // fade the shadow out within 8% of the short side at every frame edge, so a
        // layer or a video never ends on a step (the ambient term reaches ~800 mm)
        vec2 fc = gl_FragCoord.xy;
        float edge = min(min(fc.x, uRes.x - fc.x), min(fc.y, uRes.y - fc.y)) / (0.08 * min(uRes.x, uRes.y));
        a *= smoothstep(0.0, 1.0, edge);
        // roll off the faint ambient residue far from the tub (below ~7%), so the floor
        // reads as clean paper rather than a faint grey card
        a *= smoothstep(0.008, 0.07, a);
        if (uMode == 1) {
          gl_FragColor = vec4(0.0, 0.0, 0.0, a);
        } else {
          // the key's pool on the floor: an ellipse behind the tub, wider than deep
          vec2 q = (vW.xz - uPoolAt) / vec2(1500.0, 900.0);
          float pool = uPool * exp(-dot(q, q) * 1.6);
          vec3 base = mix(uColor, uPoolColor, pool);
          gl_FragColor = vec4(base * (1.0 - a), 1.0);
          #include <colorspace_fragment>
        }
      }`,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40000, 40000), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.renderOrder = -1;
  scene.add(ground);

  /* tubs */
  const labelCache = {};
  async function labelTex(k) {
    if (labelCache[k]) return labelCache[k];
    const c = await drawLabel(k, { pxW: 4096, logoUrl: LOGO_URL });
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.NoColorSpace; // decoded in the body shader (see bodyMaterial)
    t.anisotropy = maxAniso;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    t.premultiplyAlpha = false;
    labelCache[k] = { tex: t, canvas: c };
    return labelCache[k];
  }

  const tubCache = {};
  async function tub(k) {
    if (tubCache[k]) return tubCache[k];
    const { tex } = await labelTex(k);
    const g = new THREE.Group();
    const body = new THREE.Mesh(bodyGeo, bodyMaterial(tex));
    body.castShadow = body.receiveShadow = true;
    const lid = new THREE.Group();
    const lm = lidMaterial(PRODUCTS[k].lid);
    const lidMesh = new THREE.Mesh(lidGeo, lm);
    const ribs = new THREE.Mesh(ribGeo, lm);
    for (const m of [lidMesh, ribs]) m.castShadow = m.receiveShadow = true;
    lid.add(lidMesh, ribs);
    g.add(body, lid);
    g.userData = { body, lid };
    tubCache[k] = g;
    return g;
  }

  const camera = new THREE.PerspectiveCamera(16, 1, 50, 30000);

  /**
   * opts: products [keys], positions [[x,z]] (mm), yaw [deg] per tub (label centre
   * turned this far to the viewer's right), view { elev, azim, dist, fov, target },
   * width, height (output px), ss (supersample), mode 'tub' | 'shadow' | 'composite',
   * ground 'paper' | 'stage' | 'none', lidLift (mm).
   */
  async function render(opts) {
    const o = { ss: 1, mode: "composite", ground: "paper", lidLift: 0, ...opts };
    const keys = o.products;
    for (const ch of [...scene.children]) if (ch.userData.isTub) scene.remove(ch);
    const positions = o.positions || keys.map(() => [0, 0]);
    const yaws = o.yaw || keys.map(() => 0);
    for (let i = 0; i < keys.length; i++) {
      const t = await tub(keys[i]);
      const inst = t.clone();
      inst.userData = { isTub: true };
      inst.position.set(positions[i][0], 0, positions[i][1]);
      inst.rotation.y = THREE.MathUtils.degToRad(-yaws[i]);
      inst.children[1].position.y = Array.isArray(o.lidLift) ? o.lidLift[i] : o.lidLift;
      inst.traverse((m) => {
        if (m.isMesh) m.visible = o.mode !== "shadow";
      });
      scene.add(inst);
    }
    bakeShadow(positions);
    const gk = o.ground === "none" ? "none" : o.ground;
    scene.environment = envFor(gk);
    scene.environmentIntensity = o.envIntensity ?? 1;
    key.intensity = o.keyIntensity ?? 1.0;
    renderer.toneMappingExposure = o.exposure ?? 0.95;
    groundMat.uniforms.uColor.value.set(GROUNDS[gk].color);
    groundMat.uniforms.uPoolColor.value.set(GROUNDS[gk].poolColor);
    groundMat.uniforms.uPool.value = o.pool ?? GROUNDS[gk].pool;
    groundMat.uniforms.uMode.value = o.mode === "shadow" ? 1 : 0;
    groundMat.uniforms.uStrength.value = o.shadowStrength ?? (gk === "stage" ? 0.85 : 0.72);
    ground.visible = o.mode !== "tub";

    const v = { elev: 12, azim: 0, dist: 2300, fov: 15, target: [0, 168, 0], ...(o.view || {}) };
    camera.fov = v.fov;
    // v.frame = [fullW, fullH, x, y]: render a window of a larger virtual frame
    // (an off-centre extension that stays pixel-aligned with the centred render)
    camera.aspect = v.frame ? v.frame[0] / v.frame[1] : o.width / o.height;
    const el = THREE.MathUtils.degToRad(v.elev), az = THREE.MathUtils.degToRad(v.azim);
    const tgt = new THREE.Vector3(...v.target);
    camera.position.set(tgt.x + Math.sin(az) * Math.cos(el) * v.dist, tgt.y + Math.sin(el) * v.dist, tgt.z + Math.cos(az) * Math.cos(el) * v.dist);
    if (v.elev > 89) camera.up.set(0, 0, -1);
    else camera.up.set(0, 1, 0);
    camera.lookAt(tgt);
    if (v.frame) camera.setViewOffset(v.frame[0] * o.ss, v.frame[1] * o.ss, v.frame[2] * o.ss, v.frame[3] * o.ss, o.width * o.ss, o.height * o.ss);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();

    renderer.setPixelRatio(1);
    renderer.setSize(o.width * o.ss, o.height * o.ss, false);
    groundMat.uniforms.uRes.value.set(o.width * o.ss, o.height * o.ss);
    renderer.setClearColor(0x000000, 0);
    renderer.render(scene, camera);
    return canvas.toDataURL("image/png");
  }

  async function label(k) {
    const { canvas: c } = await labelTex(k);
    return c.toDataURL("image/png");
  }

  return { render, label, ready: true, REF_R };
}
