import * as THREE from "three";
import type { PhotoProjection } from "./figure";

/* ------------------------------------------------------------------------ *
 * The adhesive on the first board. There is one spread in the story and it is
 * his: at the opening this is exactly the patch under his scraper in the photo,
 * projected from the opening camera on to the board's top, so it is on the wood,
 * not in the picture. From there the same patch runs out to the edges (uGrow),
 * combed the way the scraper went, and the second sheet comes down on it.
 * ------------------------------------------------------------------------ */

export type Coat = {
  mesh: THREE.Mesh;
  place(photo: PhotoProjection): void;
  /** `grow` 0..1: the run-out; `cover` 0..1: how far the second board has come down over it (its shade). */
  set(grow: number, cover: number): void;
  dispose(): void;
};

export function createCoat(film: THREE.Texture, box: { x0: number; x1: number; z0: number; z1: number; y: number }): Coat {
  const u = {
    uFilm: { value: film },
    uGrow: { value: 0 },
    uCover: { value: 0 },
    uEye: { value: new THREE.Vector3() },
    uContact: { value: new THREE.Vector3() },
    uRight: { value: new THREE.Vector3() },
    uUp: { value: new THREE.Vector3() },
    uNormal: { value: new THREE.Vector3() },
    uPhoto: { value: new THREE.Vector4() }, // contact px x, y; photo w, h
    uUnit: { value: 1 },
    uCentre: { value: new THREE.Vector2() },
    uDir: { value: new THREE.Vector2(1, 0) },
    uBox: { value: new THREE.Vector4(box.x0, box.x1, box.z0, box.z1) },
  };
  const mat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#fbf9f2"), roughness: 0.24, specularIntensity: 1, clearcoat: 0.5, clearcoatRoughness: 0.12, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vW;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
         varying vec3 vW;
         uniform sampler2D uFilm;
         uniform float uGrow, uUnit, uCover;
         uniform vec3 uEye, uContact, uRight, uUp, uNormal;
         uniform vec4 uPhoto, uBox;
         uniform vec2 uCentre, uDir;
         float h1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
         float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
         float coatA = 0.0;
         float coatH(vec2 p) {
           // The comb: ridges along the stroke, uneven in width and height, as a scraper leaves them.
           vec2 d = p - uCentre;
           float s = dot(d, vec2(-uDir.y, uDir.x)), t = dot(d, uDir);
           // His hand: the stroke bows a little and the pressure comes and goes, so no ridge runs the whole board.
           s += 0.05 * sin(t * 1.7 + 0.6) + 0.02 * (n1(t * 5.1 + 4.0) - 0.5);
           float press = n1(t * 2.3 + s * 3.0);
           return mix(0.35, 1.0, press) * (0.62 * n1(s * 34.0) + 0.2 * n1(s * 83.0 + 9.0)) + 0.28 * n1(s * 7.0 + t * 2.1);
         }`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
         {
           // The opening patch: this point of the board as the photo sees it.
           vec3 ray = vW - uEye;
           vec3 q = uEye + ray * (dot(uContact - uEye, uNormal) / dot(ray, uNormal)) - uContact;
           vec2 px = vec2(uPhoto.x + dot(q, uRight) / uUnit, uPhoto.y - dot(q, uUp) / uUnit);
           vec2 uv = vec2(px.x / uPhoto.z, 1.0 - px.y / uPhoto.w);
           vec2 film = vec2(0.0, 0.9);
           if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) film = texture2D(uFilm, uv).rg;
           // The run-out: from the patch to the edges, in fingers along the stroke.
           vec2 d = vW.xz - uCentre;
           float s = dot(d, vec2(-uDir.y, uDir.x)), t = dot(d, uDir);
           float fingers = 0.30 * n1(s * 9.0 + 2.0) + 0.16 * n1(s * 31.0) + 0.06 * n1(s * 88.0);
           float reach = uGrow * 2.9 - 0.02;
           float run = smoothstep(-0.015, 0.03, reach - fingers * smoothstep(0.0, 0.4, uGrow) * 1.2 - length(vec2(t * 0.8, s * 1.15))) * step(0.0005, uGrow);
           vec2 inset = min(vW.xz - uBox.xz, uBox.yw - vW.xz);
           float edge = smoothstep(0.006, 0.02, min(inset.x, inset.y) - 0.014 * n1(s * 11.0) - 0.004 * n1(s * 43.0));
           coatA = max(film.r, run) * edge;
           float h = coatH(vW.xz);
           diffuseColor.rgb *= mix(film.g, 0.95 + 0.05 * h, max(run, 0.35));
           // A thin film lets the wood through where the comb ran deep, and at its lip.
           diffuseColor.a = coatA * mix(0.93, 0.99, h);
           if (diffuseColor.a < 0.01) discard;
           // The second board's shade, from the side that touches first.
           diffuseColor.rgb *= 1.0 - 0.82 * smoothstep(0.35, 1.0, uCover) * mix(1.0, 0.55, (vW.x - uBox.x) / (uBox.y - uBox.x));
         }`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
         {
           float e = 0.004;
           float hx = coatH(vW.xz + vec2(e, 0.0)) - coatH(vW.xz - vec2(e, 0.0));
           float hz = coatH(vW.xz + vec2(0.0, e)) - coatH(vW.xz - vec2(0.0, e));
           vec3 nw = normalize(vec3(-hx * 0.75, 1.0, -hz * 0.75));
           normal = normalize((viewMatrix * vec4(nw, 0.0)).xyz);
         }`,
      );
  };
  const geo = new THREE.PlaneGeometry(box.x1 - box.x0, box.z1 - box.z0);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set((box.x0 + box.x1) / 2, box.y + 0.0008, (box.z0 + box.z1) / 2);
  mesh.renderOrder = 3;
  return {
    mesh,
    place(photo) {
      u.uEye.value.copy(photo.eye);
      u.uContact.value.copy(photo.contact);
      u.uRight.value.copy(photo.right);
      u.uUp.value.copy(photo.up);
      u.uNormal.value.copy(photo.right).cross(photo.up).normalize();
      u.uPhoto.value.set(photo.x, photo.y, photo.w, photo.h);
      u.uUnit.value = photo.unit;
      // The patch's middle, and the way the scraper drew it (left to right in the photo), on the board.
      const a = photo.onBoard(150, 625), b = photo.onBoard(470, 590);
      u.uCentre.value.set((a.x + b.x) / 2, (a.z + b.z) / 2);
      u.uDir.value.set(b.x - a.x, b.z - a.z).normalize();
    },
    set(grow, cover) {
      u.uGrow.value = grow;
      u.uCover.value = cover;
    },
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
}
