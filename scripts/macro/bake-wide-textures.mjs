#!/usr/bin/env node
/**
 * bake-wide-textures.mjs: larger veneer crops for the macro stills (lab only).
 *
 *   node scripts/macro/bake-wide-textures.mjs <dir-with-polyhaven-jpgs>
 *
 * The hero stage's textures (public/media/seam/tex/) cover exactly one 200 x 260 mm
 * board face. The macro library also needs bigger boards (the stack) and flat
 * veneer fields, so this cuts 640 x 440 mm from the same two CC0 Poly Haven scans
 * (see public/media/seam/tex/CREDITS.txt):
 *   white_maple_veneer_{diff,rough,nor_gl}_4k.jpg   (1000 mm tile; stands in for rotary birch)
 *   walnut_veneer_{diff,rough,nor_gl}_8k.jpg        (1800 mm tile)
 *
 * Output: .cache/macro/tex/{birch,walnut}-wide-{albedo,normal,rough}.webp, grain
 * running along u (the image width), at about 4.4 px/mm, which is the scans' own
 * resolution. These never ship: scripts/macro/render-macro.mjs serves them to the
 * lab route through a request intercept.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const src = process.argv[2];
if (!src) {
  console.error("usage: node scripts/macro/bake-wide-textures.mjs <dir>");
  process.exit(1);
}
const out = path.join(ROOT, ".cache", "macro", "tex");
fs.mkdirSync(out, { recursive: true });

const U_MM = 640, V_MM = 440; // u along the grain
const OUT_W = 2816, OUT_H = 1936;

const boards = [
  // grainAlong: the axis the scan's grain runs along. We want it along x (u).
  { name: "birch", id: "white_maple_veneer", res: "4k", tileMm: 1000, grainAlong: "x", at: [0.4, 0.55], rough: [0.6, 0.05] },
  { name: "walnut", id: "walnut_veneer", res: "8k", tileMm: 1800, grainAlong: "y", at: [0.3, 0.3], rough: [0.5, 0.05] },
];

for (const b of boards) {
  const file = (k) => path.join(src, `${b.id}_${k}_${b.res}.jpg`);
  const meta = await sharp(file("diff")).metadata();
  const pxPerMm = meta.width / b.tileMm;
  const along = Math.round(U_MM * pxPerMm), across = Math.round(V_MM * pxPerMm);
  const cw = b.grainAlong === "x" ? along : across;
  const ch = b.grainAlong === "x" ? across : along;
  const region = { left: Math.round(b.at[0] * (meta.width - cw)), top: Math.round(b.at[1] * (meta.height - ch)), width: cw, height: ch };
  // Rotate 90 deg counter-clockwise (-90) so grain that ran along y runs along x.
  const rotate = b.grainAlong === "y" ? -90 : 0;
  const prep = (k) => {
    let s = sharp(file(k), { limitInputPixels: false }).extract(region);
    if (rotate) s = s.rotate(rotate);
    return s.resize(OUT_W, OUT_H, { fit: "fill", kernel: "lanczos3" });
  };

  await prep("diff").webp({ quality: 92, effort: 5 }).toFile(path.join(out, `${b.name}-wide-albedo.webp`));

  {
    const { data, info } = await prep("nor_gl").removeAlpha().raw().toBuffer({ resolveWithObject: true });
    if (rotate === -90) {
      // Image rotated 90 deg counter-clockwise: vector (x, y) -> (-y, x) in image
      // axes; with OpenGL normals (G up) that is R' = 1 - G, G' = R.
      for (let i = 0; i < data.length; i += 3) {
        const r = data[i], g = data[i + 1];
        data[i] = 255 - g;
        data[i + 1] = r;
      }
    }
    await sharp(data, { raw: info }).webp({ quality: 92, effort: 5 }).toFile(path.join(out, `${b.name}-wide-normal.webp`));
  }

  {
    const img = prep("rough").greyscale().resize(OUT_W / 2, OUT_H / 2);
    const { mean, stdev } = (await img.clone().stats()).channels[0];
    const [tMean, tSd] = b.rough;
    const gain = (tSd * 255) / Math.max(1, stdev);
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i++) data[i] = Math.max(0, Math.min(255, Math.round(tMean * 255 + (data[i] - mean) * gain)));
    await sharp(data, { raw: info }).webp({ quality: 85, effort: 5 }).toFile(path.join(out, `${b.name}-wide-rough.webp`));
  }
}

for (const f of fs.readdirSync(out).sort()) console.log(f.padEnd(26), (fs.statSync(path.join(out, f)).size / 1024).toFixed(0), "KB");
