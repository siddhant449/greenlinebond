#!/usr/bin/env node
/**
 * contact-sheet.mjs: docs/reference/macro/shots/sheet.jpg from the JPG masters
 * in .cache/macro/masters (written by render-macro.mjs). Three per row, each
 * labelled with its file stem.
 *
 *   node scripts/macro/contact-sheet.mjs
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const MASTERS = path.join(ROOT, ".cache", "macro", "masters");
const OUT = path.join(ROOT, "docs", "reference", "macro", "shots", "sheet.jpg");
fs.mkdirSync(path.dirname(OUT), { recursive: true });

// Library order: macro, top, fields, stack, then the how-to steps; stage before paper.
const order = ["ply-edge", "glue-bead", "squeeze-out", "joint-top", "veneer-birch", "veneer-walnut", "stack", "howto-1", "howto-2", "howto-3", "howto-4", "howto-5"];
const rank = (f) => order.findIndex((o) => f.startsWith(o)) * 10 + (f.includes("-paper") ? 1 : 0);
const files = fs.readdirSync(MASTERS).filter((f) => f.endsWith(".jpg")).sort((a, b) => rank(a) - rank(b));

const COLS = 3, W = 760, H = Math.round((W * 2) / 3), PAD = 16, LABEL = 34;
const rows = Math.ceil(files.length / COLS);
const comps = [];
for (const [i, f] of files.entries()) {
  const x = PAD + (i % COLS) * (W + PAD), y = PAD + Math.floor(i / COLS) * (H + LABEL + PAD);
  comps.push({ input: await sharp(path.join(MASTERS, f)).resize(W, H).toBuffer(), left: x, top: y });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${LABEL}"><text x="0" y="23" font-family="DejaVu Sans Mono, monospace" font-size="17" fill="#d8d4c8">${f.replace(".jpg", "")}</text></svg>`;
  comps.push({ input: Buffer.from(svg), left: x, top: y + H + 2 });
}
await sharp({ create: { width: PAD + COLS * (W + PAD), height: PAD + rows * (H + LABEL + PAD), channels: 3, background: "#2a2c29" } })
  .composite(comps)
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(OUT);
console.log(path.relative(ROOT, OUT), files.length, "frames", (fs.statSync(OUT).size / 1024).toFixed(0), "KB");
