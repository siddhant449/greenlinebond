import * as THREE from "three";

/* ------------------------------------------------------------------------ *
 * The range, as objects on the stage: the four white tubs (the silhouette and
 * the label wrap of scripts/products/tub.js, measured from the brand's renders),
 * the G15 can and the Nail Free Glue cartridge (from their 2026 hero banners).
 * Millimetres, y up from the base; the group is scaled to the stage. Labels are
 * drawn art (scripts/products/hero-labels.mjs), wrapped round the wall in the
 * shader, so the packs take the stage's light like the boards do.
 * ------------------------------------------------------------------------ */

export type PackKey = "g3" | "g6" | "g9" | "g11" | "g15" | "nailfree";
export const PACK_KEYS: readonly PackKey[] = ["g15", "g9", "g11", "g3", "g6", "nailfree"];

/** World units per millimetre of pack. */
export const PACK_SCALE = 0.002;

const LID: Partial<Record<PackKey, string>> = { g3: "#E88D28", g6: "#1F63B8", g9: "#121212", g11: "#A98A2E" };

function arc(cx: number, cy: number, r: number, a0: number, a1: number, n: number): [number, number][] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
}
const lathe = (p: [number, number][], seg: number) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), seg);

const wallR = (y: number) => 116 + ((134 - 116) * (y - 12)) / 250;
const tubBody = (): [number, number][] => [
  [0, 0.4],
  [100, 0],
  ...arc(104, 12, 12, -Math.PI / 2, -0.04, 6),
  ...Array.from({ length: 8 }, (_, i): [number, number] => [wallR(12 + ((i + 1) / 8) * 250), 12 + ((i + 1) / 8) * 250]),
  [142.5, 262], [146.6, 265], [147.1, 276], [145.6, 284.4], [138.4, 288], [136.8, 288.6], [136.8, 300],
];
const tubLid = (): [number, number][] => [
  [137, 296], [147.2, 294.2], [150.6, 294], [151.5, 297.5], [151, 310], [151, 323.5],
  ...arc(147.6, 326.2, 3, 0, Math.PI / 2, 5),
  [142, 329.2], [139.4, 327.6], [137.2, 325.2], [134, 326.3], [100, 327.5], [0, 328],
];
const canBody = (): [number, number][] => [[0, 2], [104, 2], [107, 6], [107, 60], [107, 120], [107, 180], [107, 240], [107, 262]];
const canRims = (): [number, number][] => [[104, 0], [109.6, 0.6], [110.2, 4], [107.4, 7]];
const canTop = (): [number, number][] => [[107.2, 259], [110.4, 261], [110.8, 265.5], [108.6, 268.4], [105.4, 267], [103.6, 261.5], [99, 259.8], [88, 260.4], [84, 263.4], [0, 264]];
const tubeBody = (): [number, number][] => [[0, 0], [23.6, 0], [25, 1.6], [25, 60], [25, 120], [25, 180], [25, 213], [23.8, 215], [0, 215.4]];
const tubeNozzle = (): [number, number][] => [[12.4, 214], [12, 226], [9.6, 231], [8.8, 236], [5.4, 284]];
const tubeTip = (): [number, number][] => [[7, 282], [7.2, 285], [5.6, 288], [2, 330], [0, 331]];

/** The label wraps 150 degrees of the front between two heights; its outer columns carry on round the back. */
function labelled(tex: THREE.Texture, y0: number, y1: number, rMin: number, params: THREE.MeshPhysicalMaterialParameters) {
  const m = new THREE.MeshPhysicalMaterial(params);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uLabel = { value: tex };
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vObj;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvObj = position;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vObj;\nuniform sampler2D uLabel;\nfloat labelA = 0.0;")
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
         {
           float u = clamp(atan(vObj.x, vObj.z) / ${((150 * Math.PI) / 180).toFixed(6)} + 0.5, 0.004, 0.996);
           float v = (vObj.y - ${y0.toFixed(1)}) / ${(y1 - y0).toFixed(1)};
           if (v > 0.0 && v < 1.0 && length(vObj.xz) > ${rMin.toFixed(1)}) {
             // The back of the pack has no seam in u (clamped), so take the gradient from the position.
             float k = 1.0 / ${((150 * Math.PI) / 180).toFixed(6)} / max(length(vObj.xz), 1.0);
             vec2 dx = vec2(length(dFdx(vObj.xz)) * k, dFdx(v)), dy = vec2(length(dFdy(vObj.xz)) * k, dFdy(v));
             vec4 L = textureGrad(uLabel, vec2(u, v), dx, dy);
             diffuseColor.rgb = mix(diffuseColor.rgb, L.rgb, L.a);
             labelA = L.a;
           }
         }`,
      )
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, roughnessFactor * 0.8, labelA);");
  };
  m.customProgramCacheKey = () => `pack-${y0}-${y1}-${rMin}`;
  return m;
}

export type Pack = { key: PackKey; root: THREE.Group; shadow: THREE.Mesh; radius: number; height: number };
export type Packs = { list: Pack[]; textures: THREE.Texture[]; setContact(pack: Pack, y: number, lift: number): void; dispose(): void };

export async function loadPacks(base: string, high: boolean, aniso: number): Promise<Packs> {
  const loader = new THREE.ImageBitmapLoader();
  loader.setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" });
  const textures = await Promise.all(
    PACK_KEYS.map(async (k) => {
      const t = new THREE.Texture((await loader.loadAsync(`${base}/${k}.webp`)) as unknown as HTMLImageElement);
      t.flipY = false;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = aniso;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.generateMipmaps = true;
      t.needsUpdate = true;
      return t;
    }),
  );
  const seg = high ? 72 : 40;
  const trash: { dispose(): void }[] = [...textures];
  const keep = <D extends { dispose(): void }>(d: D) => (trash.push(d), d);
  const G = {
    tub: keep(lathe(tubBody(), seg)),
    lid: keep(lathe(tubLid(), seg)),
    can: keep(lathe(canBody(), seg)),
    canRims: keep(lathe(canRims(), seg)),
    canTop: keep(lathe(canTop(), seg)),
    tube: keep(lathe(tubeBody(), Math.round(seg / 2))),
    nozzle: keep(lathe(tubeNozzle(), Math.round(seg / 2))),
    tip: keep(lathe(tubeTip(), Math.round(seg / 2))),
  };
  const plastic = { color: new THREE.Color("#e9e9e4"), roughness: 0.46, specularIntensity: 0.55 };
  const steel = keep(new THREE.MeshStandardMaterial({ color: new THREE.Color("#b9bbb8"), metalness: 0.9, roughness: 0.34, side: THREE.DoubleSide }));
  const shadowGeo = keep(new THREE.PlaneGeometry(1, 1));

  const list = PACK_KEYS.map((key, i): Pack => {
    const root = new THREE.Group();
    const add = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = high;
      m.receiveShadow = high;
      m.renderOrder = 2;
      root.add(m);
    };
    let radius = 151, height = 328;
    if (key === "g15") {
      [radius, height] = [110, 268];
      add(G.can, keep(labelled(textures[i], 4, 262, 100, { roughness: 0.36, specularIntensity: 0.6, color: "#e2571f" })));
      add(G.canRims, steel);
      add(G.canTop, steel);
    } else if (key === "nailfree") {
      [radius, height] = [25, 331];
      add(G.tube, keep(labelled(textures[i], 1, 215, 22, { ...plastic, roughness: 0.34 })));
      add(G.nozzle, keep(new THREE.MeshPhysicalMaterial({ ...plastic, side: THREE.DoubleSide })));
      add(G.tip, keep(new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#1c6a43"), roughness: 0.4 })));
    } else {
      add(G.tub, keep(labelled(textures[i], 26, 250, 112, plastic)));
      add(G.lid, keep(new THREE.MeshPhysicalMaterial({ color: new THREE.Color(LID[key]), roughness: 0.34, specularIntensity: 0.6 })));
    }
    root.scale.setScalar(PACK_SCALE);
    // Contact: a soft dark patch under the pack, drawn out away from the key. It closes as the pack lands.
    const shadowMat = keep(
      new THREE.ShaderMaterial({
        uniforms: { uA: { value: 0 } },
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader:
          "uniform float uA; varying vec2 vUv; void main(){ float d = length(vUv - 0.5) * 2.0; float a = uA * pow(1.0 - smoothstep(0.35, 1.0, d), 1.6); gl_FragColor = vec4(0.0, 0.0, 0.0, a); }",
      }),
    );
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.renderOrder = 3;
    return { key, root, shadow, radius: radius * PACK_SCALE, height: height * PACK_SCALE };
  });

  return {
    list,
    textures,
    /** The contact patch on the surface at height `y`, for a pack `lift` units above it. */
    setContact(pack, y, lift) {
      const near = 1 - Math.min(1, lift / 0.9);
      const u = (pack.shadow.material as THREE.ShaderMaterial).uniforms.uA;
      u.value = 0.78 * near * near;
      pack.shadow.visible = near > 0.01 && pack.root.visible;
      const s = pack.radius * (2.75 + lift * 1.4);
      pack.shadow.scale.set(s, s, 1);
      pack.shadow.position.set(pack.root.position.x + pack.radius * 0.16, y + 0.0016, pack.root.position.z - pack.radius * 0.1);
    },
    dispose() {
      for (const d of trash) d.dispose();
    },
  };
}
