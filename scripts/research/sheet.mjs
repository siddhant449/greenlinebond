#!/usr/bin/env node
/**
 * sheet.mjs: labelled contact sheets from many images (local files or URLs), for scanning a gallery quickly.
 *
 *   node scripts/research/sheet.mjs --manifest items.json --out <dir> [--prefix sheet] [--cols 5] [--rows 4] [--tile 420x262] [--fit cover|contain]
 *   node scripts/research/sheet.mjs --dir <folder-of-images> --out <dir> [...]
 *
 * items.json is an array of { "label": "short name", "src": "https://… or /absolute/path" }.
 * Each tile is numbered; <prefix>-index.json maps the numbers back to label and src.
 * Writes <prefix>-01.jpg, <prefix>-02.jpg, … and prints the list of files.
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const argv = process.argv.slice(2);
const flags = {};
for (let i = 0; i < argv.length; i++) if (argv[i].startsWith("--")) flags[argv[i].slice(2)] = argv[++i];
if ((!flags.manifest && !flags.dir) || !flags.out) {
  console.error("usage: node scripts/research/sheet.mjs (--manifest items.json | --dir folder) --out <dir> [--prefix sheet] [--cols 5] [--rows 4] [--tile 420x262]");
  process.exit(1);
}
const outDir = path.resolve(flags.out);
fs.mkdirSync(outDir, { recursive: true });
const prefix = flags.prefix || "sheet";
const cols = Number(flags.cols || 5);
const rows = Number(flags.rows || 4);
const [TW, TH] = (flags.tile || "420x262").split("x").map(Number);
const fit = flags.fit === "contain" ? "contain" : "cover";
const LABEL_H = 30;
const GAP = 10;

let items;
if (flags.manifest) items = JSON.parse(fs.readFileSync(flags.manifest, "utf8"));
else {
  const dir = path.resolve(flags.dir);
  items = fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp|avif|gif)$/i.test(f))
    .sort()
    .map((f) => ({ label: f.replace(/\.[a-z0-9]+$/i, ""), src: path.join(dir, f) }));
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function load(src) {
  if (/^https?:\/\//.test(src)) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 25000);
    try {
      const res = await fetch(src, { signal: ctrl.signal, headers: { "User-Agent": "Mozilla/5.0", Accept: "image/avif,image/webp,image/*,*/*" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } finally {
      clearTimeout(timer);
    }
  }
  return fs.readFileSync(src);
}

async function tile(item, index) {
  let image;
  try {
    const buf = await load(item.src);
    image = await sharp(buf, { animated: false })
      .resize(TW, TH, { fit, position: "top", background: "#f2f2f2" })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 80 })
      .toBuffer();
  } catch (e) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}"><rect width="100%" height="100%" fill="#e5e5e5"/><text x="12" y="28" font-family="DejaVu Sans, Arial, sans-serif" font-size="15" fill="#a00">failed: ${esc(String(e.message).slice(0, 40))}</text></svg>`;
    image = await sharp(Buffer.from(svg)).jpeg().toBuffer();
  }
  const label = `#${index + 1}  ${String(item.label).slice(0, Math.floor(TW / 9))}`;
  const labelSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${LABEL_H}"><rect width="100%" height="100%" fill="#111"/><text x="8" y="20" font-family="DejaVu Sans, Arial, sans-serif" font-size="15" font-weight="700" fill="#fff">${esc(label)}</text></svg>`;
  return { image, label: await sharp(Buffer.from(labelSvg)).png().toBuffer() };
}

const perSheet = cols * rows;
const files = [];
const index = items.map((it, i) => ({ n: i + 1, label: it.label, src: it.src, url: it.url }));
for (let s = 0; s * perSheet < items.length; s++) {
  const chunk = items.slice(s * perSheet, (s + 1) * perSheet);
  const tiles = [];
  for (let i = 0; i < chunk.length; i += 6) {
    tiles.push(...(await Promise.all(chunk.slice(i, i + 6).map((it, j) => tile(it, s * perSheet + i + j)))));
  }
  const usedRows = Math.ceil(chunk.length / cols);
  const width = GAP + cols * (TW + GAP);
  const height = GAP + usedRows * (TH + LABEL_H + GAP);
  const composite = [];
  tiles.forEach((t, i) => {
    const x = GAP + (i % cols) * (TW + GAP);
    const y = GAP + Math.floor(i / cols) * (TH + LABEL_H + GAP);
    composite.push({ input: t.label, left: x, top: y });
    composite.push({ input: t.image, left: x, top: y + LABEL_H });
  });
  const out = path.join(outDir, `${prefix}-${String(s + 1).padStart(2, "0")}.jpg`);
  await sharp({ create: { width, height, channels: 3, background: "#ffffff" } }).composite(composite).jpeg({ quality: 78 }).toFile(out);
  files.push(out);
}
fs.writeFileSync(path.join(outDir, `${prefix}-index.json`), JSON.stringify(index, null, 2));
console.log(JSON.stringify({ sheets: files, items: items.length, index: path.join(outDir, `${prefix}-index.json`) }));
