#!/usr/bin/env node
/**
 * bake-textures.mjs: crop, orient and compress the two CC0 veneer scans used by
 * the hero seam stage (src/components/hero/seam-stage/).
 *
 *   node scripts/seam/bake-textures.mjs <dir-with-polyhaven-jpgs>
 *
 * Inputs (Poly Haven, CC0 1.0, https://polyhaven.com/license), downloaded by hand
 * from https://polyhaven.com/a/<id> into one folder:
 *   white_maple_veneer_{diff,rough,nor_gl}_4k.jpg   (1000 mm tile; stands in for rotary birch)
 *   walnut_veneer_{diff,rough,nor_gl}_8k.jpg        (1800 mm tile)
 *
 * Output: public/media/seam/tex/{birch,walnut}-{albedo,normal,rough}.webp
 * Each face texture covers exactly one board top (200 x 260 mm, u across the
 * board, v along it) with the grain running along v, so the stage never repeats
 * a tile. Normals are OpenGL convention; when the image is rotated the normal
 * vectors are rotated with it.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const src = process.argv[2];
if (!src) {
  console.error("usage: node scripts/seam/bake-textures.mjs <dir>");
  process.exit(1);
}
const out = path.join(ROOT, "public", "media", "seam", "tex");
fs.mkdirSync(out, { recursive: true });

const BOARD_W = 200, BOARD_L = 260; // mm
const OUT_W = 1024, OUT_H = 1344; // texels: u across (200 mm), v along (260 mm)

const boards = [
  // grainAlong: "x" = the scan's grain runs left-right and must be rotated.
  { name: "birch", id: "white_maple_veneer", res: "4k", tileMm: 1000, grainAlong: "x", at: [0.18, 0.3], rough: [0.6, 0.05] },
  { name: "walnut", id: "walnut_veneer", res: "8k", tileMm: 1800, grainAlong: "y", at: [0.42, 0.36], rough: [0.5, 0.05] },
];

for (const b of boards) {
  const file = (k) => path.join(src, `${b.id}_${k}_${b.res}.jpg`);
  const meta = await sharp(file("diff")).metadata();
  const pxPerMm = meta.width / b.tileMm;
  // Crop size in source pixels, before any rotation.
  const along = Math.round(BOARD_L * pxPerMm), across = Math.round(BOARD_W * pxPerMm);
  const cw = b.grainAlong === "x" ? along : across;
  const ch = b.grainAlong === "x" ? across : along;
  const region = { left: Math.round(b.at[0] * (meta.width - cw)), top: Math.round(b.at[1] * (meta.height - ch)), width: cw, height: ch };
  const rotate = b.grainAlong === "x" ? 90 : 0;

  const prep = (k) => {
    let s = sharp(file(k), { limitInputPixels: false }).extract(region);
    if (rotate) s = s.rotate(rotate);
    return s.resize(OUT_W, OUT_H, { fit: "fill", kernel: "lanczos3" });
  };

  // Albedo.
  await prep("diff").webp({ quality: 88, effort: 6 }).toFile(path.join(out, `${b.name}-albedo.webp`));

  // Normal: rotate the vectors with the image (90 deg clockwise: R' = G, G' = 1 - R).
  {
    const { data, info } = await prep("nor_gl").removeAlpha().raw().toBuffer({ resolveWithObject: true });
    if (rotate === 90) {
      for (let i = 0; i < data.length; i += 3) {
        const r = data[i], g = data[i + 1];
        data[i] = g;
        data[i + 1] = 255 - r;
      }
    }
    await sharp(data, { raw: info }).webp({ quality: 90, effort: 6 }).toFile(path.join(out, `${b.name}-normal.webp`));
  }

  // Roughness: remap the scan's spread to an oiled, satin finish (target mean, sd).
  {
    const img = prep("rough").greyscale().resize(OUT_W / 2, OUT_H / 2);
    const stats = await img.clone().stats();
    const { mean, stdev } = stats.channels[0];
    const [tMean, tSd] = b.rough;
    const gain = (tSd * 255) / Math.max(1, stdev);
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i++) data[i] = Math.max(0, Math.min(255, Math.round(tMean * 255 + (data[i] - mean) * gain)));
    await sharp(data, { raw: info }).webp({ quality: 80, effort: 6 }).toFile(path.join(out, `${b.name}-rough.webp`));
  }
}

let total = 0;
for (const f of fs.readdirSync(out).filter((f) => f.endsWith(".webp")).sort()) {
  const kb = fs.statSync(path.join(out, f)).size / 1024;
  total += kb;
  console.log(`${f.padEnd(22)} ${kb.toFixed(1)} KB`);
}
console.log(`total ${total.toFixed(1)} KB`);
