#!/usr/bin/env node
/**
 * compare-sheet.mjs: side-by-side sheets of the product renders against the
 * brand's own product images and the product imagery in our references.
 *
 *   node scripts/products/compare-sheet.mjs      (after render.mjs)
 *
 * Writes docs/reference/products/shots/:
 *   compare-brand.jpg       live-site renders (top) vs ours on paper and on the stage
 *   compare-references.jpg  ours beside More Nutrition, Bucks, Sweet Tape, Seasats, Royal Beverage
 *   label-detail.jpg        label close-up, ours vs the pack render, same scale
 *   range.jpg               the group shot on both grounds
 *   loops.jpg               three frames (0, 1.25, 2.5 s) of every loop, when the videos exist
 */
import { spawnSync } from "node:child_process";
import os from "node:os";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const MEDIA = path.join(ROOT, "public", "media", "products");
const ASSETS = path.join(ROOT, "docs", "live-audit", "assets");
const REF = path.join(ROOT, "docs", "reference");
const OUT = path.join(ROOT, "docs", "reference", "products", "shots");
fs.mkdirSync(OUT, { recursive: true });

const KEYS = ["g3", "g6", "g9", "g11"];
const PAPER = "#f5f2e9", STAGE = "#0e120f";
const BRAND = {
  g3: "2024_08_Geenline-bond-G3-product.jpg",
  g6: "2024_08_Geenline-bond-G6-Product.jpg",
  g9: "2024_08_Geenline-bond-G9-Product.jpg",
  g11: "2024_08_Geenline-bond-G11-Product.jpg",
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function caption(text, w, h = 44, dark = false) {
  const fg = dark ? "#e8e6df" : "#1a1e19";
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><text x="16" y="${h - 15}" font-family="DejaVu Sans, sans-serif" font-size="19" fill="${fg}">${esc(text)}</text></svg>`,
  );
}

/** The transparent hero over a ground with its shadow layer (left/top aligned). */
async function heroOn(k, ground) {
  const tub = path.join(MEDIA, `${k}-hero.png`);
  const sh = path.join(MEDIA, `${k}-hero-shadow.png`);
  const sm = await sharp(sh).metadata();
  const shadow = await sharp(sh).toBuffer();
  const full = await sharp({ create: { width: sm.width, height: sm.height, channels: 4, background: ground } })
    .composite([{ input: shadow }, { input: tub, left: 0, top: 0 }])
    .png()
    .toBuffer();
  // crop a frame centred on the tub (it sits at x = 1000 of 2000), with room for the shadow
  return sharp(full).extract({ left: 0, top: 0, width: 2600, height: 2400 }).toBuffer();
}

async function cell(input, w, h, { fit = "cover", position = "centre", bg = "#ffffff" } = {}) {
  return sharp(input).resize(w, h, { fit, position, background: bg }).flatten({ background: bg }).toBuffer();
}

async function sheet(rows, file, { bg = "#ffffff", gap = 12 } = {}) {
  const width = Math.max(...rows.map((r) => r.cells.reduce((a, c) => a + c.w, 0) + gap * (r.cells.length + 1)));
  let y = gap;
  const comps = [];
  for (const r of rows) {
    comps.push({ input: caption(r.title, width, 44, r.dark), left: 0, top: y });
    y += 44;
    let x = gap;
    for (const c of r.cells) {
      comps.push({ input: c.buf, left: x, top: y });
      if (c.label) comps.push({ input: caption(c.label, c.w, 36, c.dark), left: x, top: y + c.h - 36 });
      x += c.w + gap;
    }
    y += Math.max(...r.cells.map((c) => c.h)) + gap;
  }
  await sharp({ create: { width, height: y, channels: 3, background: bg } })
    .composite(comps)
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(OUT, file));
  console.log(path.relative(ROOT, path.join(OUT, file)), (fs.statSync(path.join(OUT, file)).size / 1024).toFixed(0) + " KB");
}

const W = 520, H = 600;

// 1. brand renders vs ours
{
  const brand = [], paper = [], stage = [];
  for (const k of KEYS) {
    brand.push({ w: W, h: H, buf: await cell(path.join(ASSETS, BRAND[k]), W, H, { fit: "cover" }), label: `live site ${k.toUpperCase()}` });
    paper.push({ w: W, h: H, buf: await cell(await sharp(await heroOn(k, PAPER)).extract({ left: 0, top: 0, width: 2000, height: 2300 }).toBuffer(), W, H, { fit: "cover" }), label: `new ${k.toUpperCase()} hero, paper` });
    stage.push({ w: W, h: H, buf: await cell(await sharp(await heroOn(k, STAGE)).extract({ left: 0, top: 0, width: 2000, height: 2300 }).toBuffer(), W, H, { fit: "cover" }), label: `new ${k.toUpperCase()} hero, stage`, dark: true });
  }
  await sheet(
    [
      { title: "Brand renders from the live site (2024_08_Geenline-bond-G*-Product.jpg)", cells: brand },
      { title: "New: hero (transparent PNG + shadow layer) composited on the paper ground", cells: paper },
      { title: "New: the same hero layers on the stage ground (#08120C)", cells: stage },
    ],
    "compare-brand.jpg",
  );
}

// 2. ours vs the references' product imagery
{
  const R = (p) => path.join(REF, p);
  const refs = [
    ["sections/shots/hero-more-nutrition-f02.jpg", "More Nutrition", { left: 300, top: 0, width: 560, height: 650 }],
    ["awwwards/shots/bucks-four-products.jpg", "Bucks Sauce", { left: 368, top: 250, width: 347, height: 440 }],
    ["awwwards/shots/sweet-tape-hero.jpg", "Sweet Tape", { left: 470, top: 540, width: 470, height: 360 }],
    ["awwwards/shots/seasats-product-features-switcher.jpg", "Seasats", { left: 420, top: 0, width: 1000, height: 660 }],
    ["sections/shots/hero-royal-beverage-f01.jpg", "Royal Beverage", { left: 380, top: 120, width: 700, height: 740 }],
  ];
  const refCells = [];
  for (const [f, name, box] of refs) refCells.push({ w: W, h: H, buf: await cell(await sharp(R(f)).extract(box).toBuffer(), W, H, { fit: "contain", bg: "#ffffff" }), label: name });
  const ours = [
    { w: W, h: H, buf: await cell(await sharp(await heroOn("g6", PAPER)).extract({ left: 0, top: 0, width: 2000, height: 2300 }).toBuffer(), W, H), label: "new G6 hero, paper" },
    { w: W, h: H, buf: await cell(await sharp(await heroOn("g9", STAGE)).extract({ left: 0, top: 0, width: 2000, height: 2300 }).toBuffer(), W, H), label: "new G9 hero, stage", dark: true },
    { w: W, h: H, buf: await cell(path.join(MEDIA, "g11-top-1200.webp"), W, H, { fit: "contain", bg: PAPER }), label: "new G11 top" },
    { w: W, h: H, buf: await cell(path.join(MEDIA, "g3-front-1200.webp"), W, H, { fit: "contain", bg: PAPER }), label: "new G3 front" },
    { w: W, h: H, buf: await cell(path.join(MEDIA, "range-stage-1600.webp"), W, H, { fit: "cover" }), label: "new range, stage (crop)", dark: true },
  ];
  await sheet(
    [
      { title: "Reference product imagery (motion/, awwwards/, sections/ shots)", cells: refCells },
      { title: "New renders at the same cell size", cells: ours },
    ],
    "compare-references.jpg",
  );
}

// 3. label detail at the same scale (lid width 555 px in the brand render)
{
  const brand = await sharp(path.join(ASSETS, BRAND.g9)).extract({ left: 470, top: 300, width: 560, height: 420 }).toBuffer();
  const front = path.join(MEDIA, "g9-front-2400.webp");
  const fm = await sharp(front).metadata();
  // front view: the lid spans ~68% of the frame width; scale to a 555 px lid
  const s = 555 / (fm.width * 0.68);
  const ours = await sharp(front).resize(Math.round(fm.width * s)).flatten({ background: PAPER }).toBuffer();
  const om = await sharp(ours).metadata();
  const crop = await sharp(ours).extract({ left: Math.round(om.width / 2 - 280), top: Math.round(om.height * 0.36), width: 560, height: 420 }).toBuffer();
  await sheet([{ title: "Label at the same scale: brand render G9 (left) and the new G9 front view (right)", cells: [{ w: 560, h: 420, buf: brand }, { w: 560, h: 420, buf: crop }] }], "label-detail.jpg");
}

// 4. range
{
  const p = await cell(path.join(MEDIA, "range-paper-1600.webp"), 1600, 700);
  const s = await cell(path.join(MEDIA, "range-stage-1600.webp"), 1600, 700);
  await sheet(
    [
      { title: "Range, paper ground", cells: [{ w: 1600, h: 700, buf: p }] },
      { title: "Range, stage ground", cells: [{ w: 1600, h: 700, buf: s }] },
    ],
    "range.jpg",
  );
}

// 5. loops: frames at 0, 1.25 and 2.5 s (the turn's start, middle and far end)
if (KEYS.every((k) => fs.existsSync(path.join(MEDIA, `${k}-turn-paper.mp4`)) && fs.existsSync(path.join(MEDIA, `${k}-turn-stage.mp4`)))) {
  const FFMPEG = process.env.FFMPEG || path.join(os.homedir(), ".local", "bin", "ffmpeg");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "loop-frames-"));
  const rows = [];
  for (const ground of ["stage", "paper"]) {
    const cells = [];
    for (const k of KEYS) {
      for (const t of [0, 1.25, 2.5]) {
        const f = path.join(tmp, `${k}-${ground}-${t}.png`);
        spawnSync(FFMPEG, ["-hide_banner", "-loglevel", "error", "-y", "-ss", String(t), "-i", path.join(MEDIA, `${k}-turn-${ground}.mp4`), "-frames:v", "1", f]);
        cells.push({ w: 240, h: 300, buf: await sharp(f).resize(240, 300).toBuffer(), label: t === 0 ? k.toUpperCase() : "", dark: ground === "stage" });
      }
    }
    rows.push({ title: `Loops on the ${ground} ground: 0 / 1.25 / 2.5 s of each (H.264)`, cells });
  }
  await sheet(rows, "loops.jpg");
  fs.rmSync(tmp, { recursive: true, force: true });
}
