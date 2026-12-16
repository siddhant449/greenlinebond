import * as THREE from "three";

/* ------------------------------------------------------------------------ *
 * The man at the bench, from the brand's own "चलो जोड़े मजबूती से"
 * banner, leaning over the first board and spreading the adhesive: the stage's
 * opening frame is the campaign's picture, with our board in place of its table.
 *
 * One photo on one plane, drawn in two passes so it sits in the scene:
 * - back: all of him, after the ground and before the boards, so the board's
 *   far edges cover his hem (he stands behind it);
 * - front: the near forearm, the hand and the scraper, after the boards (they
 *   are on top of the board).
 * The adhesive in the photo is not part of either: it is painted on the board
 * itself (coat.ts), because it stays when he goes.
 * The plane faces the opening camera and passes through the point where the
 * scraper meets the board, so the contact holds when the pointer tilts the lens.
 *
 * The photo is already lit (soft key, upper left, like the stage's), so the
 * shader only brings it up with the key light and takes it down again.
 * ------------------------------------------------------------------------ */

/** The textures' size and the point of the photo that touches the board (the scraper's edge), in pixels. */
const PHOTO = { w: 790, h: 700, x: 391, y: 574 };

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uLight;
  uniform float uShow;
  uniform float uFront;
  uniform vec3 uGrade;
  varying vec2 vUv;
  void main() {
    vec4 t = texture2D(uMap, vUv);            // premultiplied, display-referred
    // The photo's frame cuts his elbow: it goes into the dark of the stage instead.
    float edge = smoothstep(0.0, 0.17, vUv.x);
    // Light: the shadows come up last, as they do when a key is faded in.
    float lum = dot(t.rgb, vec3(0.2126, 0.7152, 0.0722)) / max(t.a, 1e-3);
    // Going: the light leaves him, and what is left of him goes into the dark of the stage. The hand is
    // over the white adhesive, where a dark hand would be a hole: it keeps its light and fades away.
    float key = uLight * mix(smoothstep(0.2, 1.0, uShow), smoothstep(-0.6, 0.6, uShow), uFront);
    float lit = key * mix(smoothstep(0.0, 0.9, key), 1.0, lum);
    float on = edge * mix(smoothstep(0.08, 0.8, uShow), smoothstep(0.3, 0.95, uShow), uFront);
    gl_FragColor = vec4(t.rgb * uGrade * lit * mix(0.45, 1.0, edge), t.a) * on;
  }
`;

/** A soft shadow under the hand and the forearm, on the board's top. */
const shadowFragment = /* glsl */ `
  uniform float uShow;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0, 2.0);
    float d = length(p);
    float a = 0.62 * pow(1.0 - smoothstep(0.0, 1.0, d), 1.4) * smoothstep(0.3, 0.95, uShow);
    gl_FragColor = vec4(0.0, 0.0, 0.0, a);
  }
`;

/** How the photo maps on to the scene: the coat uses it to put his patch of adhesive on the board. */
export type PhotoProjection = {
  eye: THREE.Vector3;
  contact: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
  unit: number;
  x: number;
  y: number;
  w: number;
  h: number;
  /** The point of the board's top that the opening camera sees at a photo pixel. */
  onBoard(px: number, py: number): THREE.Vector3;
};

export type Figure = {
  /** Stand him at the board as the opening camera sees it. `unit`: world units per photo pixel. */
  place(camera: THREE.Vector3, look: THREE.Vector3, contact: THREE.Vector3, unit: number): PhotoProjection;
  /** `light` 0..1 (the stage's key), `show` 0..1 (1 = at the bench, 0 = gone), `stroke` 0..1 (the scraper's draw across the board). */
  set(light: number, show: number, stroke: number): void;
  objects: THREE.Object3D[];
  textures: THREE.Texture[];
  film: THREE.Texture;
  dispose(): void;
};

export const FIGURE_ORDER = { back: 1, boards: 2, shadow: 4, front: 5 };

export async function loadFigure(base: string): Promise<Figure> {
  const loader = new THREE.ImageBitmapLoader();
  loader.setOptions({ imageOrientation: "flipY", premultiplyAlpha: "premultiply", colorSpaceConversion: "none" });
  const load = async (name: string) => {
    const bmp = await loader.loadAsync(`${base}/${name}.webp`);
    const t = new THREE.Texture(bmp as unknown as HTMLImageElement);
    t.flipY = false;
    t.colorSpace = THREE.NoColorSpace; // used as it is: no tone mapping on a finished photograph
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  };
  const [back, front, film] = await Promise.all([load("back"), load("front"), load("film")]);

  const uLight = { value: 0 };
  const uShow = { value: 1 };
  const uGrade = { value: new THREE.Vector3(0.95, 0.97, 0.94) };
  const layer = (map: THREE.Texture, isFront: boolean) =>
    new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms: { uMap: { value: map }, uFront: { value: isFront ? 1 : 0 }, uLight, uShow, uGrade },
      // Premultiplied "over", in the opaque list (transparent: false), so renderOrder can put the back
      // pass between the ground and the boards.
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
  const geo = new THREE.PlaneGeometry(1, 1);
  const backMat = layer(back, false);
  const frontMat = layer(front, true);
  frontMat.transparent = true;
  const shadowMat = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: shadowFragment,
    uniforms: { uShow },
    transparent: true,
    depthWrite: false,
  });
  const backMesh = new THREE.Mesh(geo, backMat);
  const frontMesh = new THREE.Mesh(geo, frontMat);
  const shadow = new THREE.Mesh(geo, shadowMat);
  backMesh.renderOrder = FIGURE_ORDER.back;
  shadow.renderOrder = FIGURE_ORDER.shadow;
  frontMesh.renderOrder = FIGURE_ORDER.front;
  for (const m of [backMesh, frontMesh, shadow]) m.frustumCulled = false;

  const home = new THREE.Vector3();
  const away = new THREE.Vector3();
  const along = new THREE.Vector3();
  const shadowHome = new THREE.Vector3();
  const m4 = new THREE.Matrix4();
  const ray = new THREE.Vector3();

  return {
    objects: [backMesh, frontMesh, shadow],
    textures: [back, front, film],
    film,
    place(camera, look, contact, unit) {
      m4.lookAt(camera, look, THREE.Object3D.DEFAULT_UP);
      const right = new THREE.Vector3().setFromMatrixColumn(m4, 0);
      const up = new THREE.Vector3().setFromMatrixColumn(m4, 1);
      home
        .copy(contact)
        .addScaledVector(right, (PHOTO.w / 2 - PHOTO.x) * unit)
        .addScaledVector(up, (PHOTO.y - PHOTO.h / 2) * unit);
      // He straightens up and back as he leaves.
      away.copy(up).multiplyScalar(26 * unit).addScaledVector(right, 20 * unit);
      // The stroke: the way the scraper is drawn in the photo, left to right, level with the board.
      along.copy(right).setY(0).normalize().multiplyScalar(105 * unit);
      for (const m of [backMesh, frontMesh]) {
        m.quaternion.setFromRotationMatrix(m4);
        m.scale.set(PHOTO.w * unit, PHOTO.h * unit, 1);
        m.position.copy(home);
      }
      // The shadow lies on the board's top, where the opening camera sees the space under the hand.
      const eye = camera.clone();
      const at = contact.clone();
      const onBoard = (px: number, py: number) => {
        const out = new THREE.Vector3()
          .copy(at)
          .addScaledVector(right, (px - PHOTO.x) * unit)
          .addScaledVector(up, (PHOTO.y - py) * unit);
        ray.copy(out).sub(eye).normalize();
        return out.copy(eye).addScaledVector(ray, (at.y - eye.y) / ray.y);
      };
      const a = onBoard(120, 560);
      const b = onBoard(430, 575);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const dir = b.clone().sub(a);
      const len = dir.length();
      dir.normalize();
      const n = new THREE.Vector3(0, 1, 0);
      shadow.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(dir, new THREE.Vector3().crossVectors(n, dir), n));
      shadow.scale.set(len * 1.35, len * 0.62, 1);
      shadowHome.copy(mid).setY(contact.y + 0.0012);
      shadow.position.copy(shadowHome);
      return { eye, contact: at, right, up, unit, x: PHOTO.x, y: PHOTO.y, w: PHOTO.w, h: PHOTO.h, onBoard };
    },
    set(light, show, stroke) {
      uLight.value = light;
      uShow.value = show;
      const on = show > 0.002 && light > 0.002;
      for (const m of [backMesh, frontMesh, shadow]) m.visible = on;
      shadow.position.copy(shadowHome).addScaledVector(along, stroke);
      const k = 1 - show;
      for (const m of [backMesh, frontMesh]) m.position.copy(home).addScaledVector(along, stroke).addScaledVector(away, k * k);
    },
    dispose() {
      geo.dispose();
      for (const d of [backMat, frontMat, shadowMat, back, front, film]) d.dispose();
    },
  };
}
