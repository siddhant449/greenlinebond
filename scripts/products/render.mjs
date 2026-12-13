#!/usr/bin/env node
/**
 * render.mjs: studio renders of the Greenline Bond tubs (the scene is tub.js).
 *
 *   node scripts/products/render.mjs                 everything (about 90 min; resumable: finished sets are skipped, FORCE=1 redoes them)
 *   node scripts/products/render.mjs stills g6,g9    hero, front, top for some products
 *   node scripts/products/render.mjs loops           the 5 s loops, all products
 *   node scripts/products/render.mjs range           the group shot
 *   node scripts/products/render.mjs preview '<json>' <outdir>   ad-hoc frames (iteration)
 *
 * Starts its own static server (PORT, default 3471; never 3000), drives the
 * system Chrome with the GPU (ANGLE/Vulkan) through playwright-core, encodes
 * with sharp and ffmpeg (~/.local/bin/ffmpeg or $FFMPEG).
 *
 * Writes public/media/products/ (sizes in docs/reference/products/README.md).
 */
import { chromium } from "playwright-core";
import sharp from "sharp";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { startServer } from "./serve.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(ROOT, "public", "media", "products");
const FFMPEG = process.env.FFMPEG || path.join(os.homedir(), ".local", "bin", "ffmpeg");
const PORT = Number(process.env.PORT || 3471);
if (PORT === 3000) throw new Error("port 3000 belongs to the dev server");

const ALL = ["g3", "g6", "g9", "g11"];
const [what = "all", arg, arg2] = process.argv.slice(2);
const only = arg && arg.split(",").every((k) => ALL.includes(k)) ? arg.split(",") : ALL;

/* ---- views (mm, degrees). The label centre faces the viewer turned YAW to the key side. ---- */
const YAW = 14;
const HERO = { elev: 14, fov: 15, dist: 2050, target: [0, 162, 0] };
const FRONT = { elev: 4, fov: 15, dist: 2050, target: [0, 162, 0] };
const TOP = { elev: 90, fov: 15, dist: 1900, target: [0, 0, 0] };
const LOOP = { elev: 13, fov: 15, dist: 2150, target: [0, 158, 0] };
const RANGE_POS = [
  [-540, 40],
  [-180, -30],
  [180, 30],
  [540, -40],
];
const RANGE = { elev: 11, fov: 15, dist: 3900, target: [0, 150, 0] };

const server = await startServer(PORT);
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/opt/google/chrome/chrome",
  headless: true,
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--use-angle=vulkan", "--enable-features=Vulkan", "--enable-gpu-rasterization"],
});
const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
page.on("pageerror", (e) => console.error("pageerror:", e.message));
page.on("console", (m) => {
  const t = m.text();
  if (/shadow bake|error/i.test(t) && !/GL Driver/.test(t)) console.log("  page:", t);
});
await page.goto(`http://127.0.0.1:${PORT}/scripts/products/stage.html`, { waitUntil: "load" });
await page.waitForFunction(() => window.__tub && window.__tub.ready, null, { timeout: 120000 });

async function grab(opts) {
  const url = await page.evaluate((o) => window.__tub.render(o), opts);
  return Buffer.from(url.split(",")[1], "base64");
}

const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
const rel = (f) => path.relative(ROOT, f);
function log(f) {
  console.log(`${rel(f).padEnd(56)} ${kb(f)}`);
}

/** Supersampled render, downsampled to the output size with Lanczos. */
async function still(opts, ss = 2) {
  const png = await grab({ ...opts, ss });
  return sharp(png).resize(opts.width, opts.height, { kernel: "lanczos3" }).png().toBuffer();
}

async function writeImageSet(buf, base, widths, { png = false, alphaQuality = 100 } = {}) {
  if (png) {
    const f = path.join(OUT, `${base}.png`);
    await sharp(buf).png({ compressionLevel: 9 }).toFile(f);
    log(f);
  }
  const meta = await sharp(buf).metadata();
  for (const [tag, w] of widths) {
    const img = () => sharp(buf).resize(w, Math.round((meta.height * w) / meta.width), { kernel: "lanczos3" });
    const a = path.join(OUT, `${base}-${tag}.avif`);
    await img().avif({ quality: 62, effort: 5, chromaSubsampling: "4:4:4" }).toFile(a);
    const wp = path.join(OUT, `${base}-${tag}.webp`);
    await img().webp({ quality: 84, alphaQuality, effort: 6, smartSubsample: true }).toFile(wp);
    log(a);
    log(wp);
  }
}

/** Resumable: a set counts as done when its last file exists (FORCE=1 re-renders). */
const done = (...files) => !process.env.FORCE && files.every((f) => fs.existsSync(path.join(OUT, f)));

function ff(args) {
  const r = spawnSync(FFMPEG, ["-hide_banner", "-loglevel", "error", ...args], { stdio: "inherit" });
  if (r.status !== 0) throw new Error("ffmpeg failed: " + args.join(" "));
}

fs.mkdirSync(OUT, { recursive: true });

/* ---------------- stills ---------------- */
async function stills(k) {
  const W = 2000, H = 2400;
  const base = { products: [k], yaw: [YAW], width: W, height: H, view: HERO };
  // hero: transparent tub + separate shadow layer (same framing, stack them)
  if (!done(`${k}-hero-2400.webp`)) {
    const tub = await still({ ...base, mode: "tub", ground: "none" });
    await writeImageSet(tub, `${k}-hero`, [["1200", 1000], ["2400", 2000]], { png: true });
  }
  // The shadow runs right, away from the key: its layer is the same frame extended
  // 1600 px to the right (left and top edges align with the tub image, same scale).
  const SW = W + 1600;
  const frame = [2 * (SW - W / 2), H, SW - W, 0];
  if (!done(`${k}-hero-shadow-2400.webp`)) {
    const sh = await still({ ...base, width: SW, view: { ...HERO, frame }, mode: "shadow", ground: "paper" }, 1);
    await writeImageSet(sh, `${k}-hero-shadow`, [["1200", SW / 2], ["2400", SW]], { png: true });
  }
  // front and top: transparent
  if (!done(`${k}-front-2400.webp`)) {
    const front = await still({ products: [k], yaw: [0], width: W, height: H, view: FRONT, mode: "tub", ground: "none" });
    await writeImageSet(front, `${k}-front`, [["1200", 1000], ["2400", 2000]]);
  }
  if (!done(`${k}-top-2400.webp`)) {
    const top = await still({ products: [k], yaw: [0], width: 2400, height: 2400, view: TOP, mode: "tub", ground: "none" });
    await writeImageSet(top, `${k}-top`, [["1200", 1200], ["2400", 2400]]);
  }
}

/* ---------------- loops ---------------- */
// A slow 20 degree turn and back: the label sweeps from 4 to 24 degrees on a
// sine (zero velocity at both ends, so the reversal has no jolt and the loop
// has no seam). 5 s, 30 fps, 960 x 1200.
const FPS = 30, SECS = 5, LW = 960, LH = 1200;
async function loops(k) {
  for (const ground of ["stage", "paper"]) {
    if (done(`${k}-turn-${ground}.mp4`, `${k}-turn-${ground}.webm`, `${k}-turn-${ground}-poster.jpg`)) continue;
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tub-loop-"));
    const N = FPS * SECS;
    for (let i = 0; i < N; i++) {
      const t = i / N;
      const yaw = 4 + 20 * (0.5 - 0.5 * Math.cos(2 * Math.PI * t));
      const png = await grab({ products: [k], yaw: [yaw], width: LW, height: LH, ss: 1.5, view: LOOP, mode: "composite", ground });
      await sharp(png).resize(LW, LH, { kernel: "lanczos3" }).png({ compressionLevel: 1 }).toFile(path.join(dir, `f${String(i).padStart(4, "0")}.png`));
    }
    const input = ["-y", "-framerate", String(FPS), "-i", path.join(dir, "f%04d.png"), "-an"];
    const mp4 = path.join(OUT, `${k}-turn-${ground}.mp4`);
    ff([...input, "-c:v", "libx264", "-preset", "veryslow", "-crf", ground === "stage" ? "25" : "26", "-tune", "film", "-pix_fmt", "yuv420p", "-profile:v", "high", "-movflags", "+faststart", mp4]);
    const webm = path.join(OUT, `${k}-turn-${ground}.webm`);
    ff([...input, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "36", "-row-mt", "1", "-deadline", "good", "-cpu-used", "1", "-pix_fmt", "yuv420p", webm]);
    const poster = path.join(OUT, `${k}-turn-${ground}-poster.jpg`);
    await sharp(path.join(dir, "f0000.png")).jpeg({ quality: 78, mozjpeg: true }).toFile(poster);
    for (const f of [mp4, webm, poster]) log(f);
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

/* ---------------- range ---------------- */
async function range() {
  const W = 3200, H = 1400;
  const base = { products: ALL, positions: RANGE_POS, yaw: [YAW, YAW, YAW, YAW], width: W, height: H, view: RANGE };
  for (const ground of ["paper", "stage"]) {
    if (done(`range-${ground}-3200.webp`)) continue;
    const img = await still({ ...base, mode: "composite", ground });
    await writeImageSet(img, `range-${ground}`, [["1600", 1600], ["3200", 3200]]);
  }
  if (!done("range-3200.webp")) {
    const tub = await still({ ...base, mode: "tub", ground: "none" });
    await writeImageSet(tub, `range`, [["1600", 1600], ["3200", 3200]], { png: true });
  }
  if (!done("range-shadow-3200.webp")) {
    const sh = await still({ ...base, mode: "shadow", ground: "paper" });
    await writeImageSet(sh, `range-shadow`, [["1600", 1600], ["3200", 3200]]);
  }
}

/* ---------------- preview (iteration) ---------------- */
async function preview(json, dir) {
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, o] of Object.entries(JSON.parse(json))) {
    const t = Date.now();
    const buf = o.ss && o.ss > 1 ? await still(o, o.ss) : await grab(o);
    fs.writeFileSync(path.join(dir, `${name}.png`), buf);
    console.log(name, Date.now() - t, "ms");
  }
}

try {
  if (what === "preview") await preview(arg, arg2);
  if (what === "all" || what === "stills") for (const k of only) await stills(k);
  if (what === "all" || what === "loops") for (const k of only) await loops(k);
  if (what === "all" || what === "range") await range();
} finally {
  await browser.close();
  server.close();
}
