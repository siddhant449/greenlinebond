#!/usr/bin/env node
// crop.mjs <in.jpg> <out.jpg> [left top width height]  (omit rect = whole frame). Resizes to <= 1600 wide.
// Multiple inputs stacked vertically: crop.mjs --stack out.jpg a.jpg[:l,t,w,h] b.jpg[:l,t,w,h] ...
import sharp from "sharp";
const a = process.argv.slice(2);
async function piece(spec) {
  const [file, rect] = spec.split(":");
  let img = sharp(file);
  if (rect) { const [left, top, width, height] = rect.split(",").map(Number); img = img.extract({ left, top, width, height }); }
  return img.toBuffer({ resolveWithObject: true });
}
if (a[0] === "--stack") {
  const out = a[1];
  const parts = await Promise.all(a.slice(2).map(piece));
  const W = Math.max(...parts.map((p) => p.info.width));
  const H = parts.reduce((s, p) => s + p.info.height, 0);
  let y = 0; const comp = [];
  for (const p of parts) { comp.push({ input: p.data, left: 0, top: y }); y += p.info.height; }
  await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } }).composite(comp).resize({ width: Math.min(W, 1600) }).jpeg({ quality: 84 }).toFile(out);
  console.log(out, W, H);
} else {
  const [inp, out, ...r] = a;
  let img = sharp(inp);
  if (r.length === 4) { const [left, top, width, height] = r.map(Number); img = img.extract({ left, top, width, height }); }
  const buf = await img.toBuffer();
  const meta = await sharp(buf).metadata();
  await sharp(buf).resize({ width: Math.min(meta.width, 1600) }).jpeg({ quality: 84 }).toFile(out);
  console.log(out, meta.width, meta.height);
}
