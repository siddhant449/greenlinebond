#!/usr/bin/env node
/**
 * phone-textures.mjs: the low tier's copies of the stage's textures, at about half size, in an `m/`
 * folder beside each set (public/media/seam/{tex,packs,figure}/m). A phone draws the board about 500
 * device pixels wide and a pack about 130, so nothing is lost; the download is less than half.
 *   node scripts/seam/phone-textures.mjs     (run again after any of the sources change)
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..", "public", "media", "seam");
const SETS = { tex: { scale: 0.5, quality: 74 }, packs: { scale: 0.6, quality: 80 }, figure: { scale: 0.75, quality: 80 } };
let before = 0, after = 0;
for (const [dir, { scale, quality }] of Object.entries(SETS)) {
  const out = path.join(ROOT, dir, "m");
  fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(path.join(ROOT, dir)).filter((n) => n.endsWith(".webp"))) {
    const src = path.join(ROOT, dir, f);
    const { width } = await sharp(src).metadata();
    await sharp(src).resize(Math.round(width * scale)).webp({ quality, alphaQuality: 90, effort: 6 }).toFile(path.join(out, f));
    before += fs.statSync(src).size;
    after += fs.statSync(path.join(out, f)).size;
  }
}
console.log(`${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
