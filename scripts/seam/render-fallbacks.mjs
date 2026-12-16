#!/usr/bin/env node
/**
 * render-fallbacks.mjs: render the hero seam stage's fallbacks from the live scene.
 *
 *   npm run build && npx next start -p 3417   (any free port; never stop the dev server on 3000)
 *   node scripts/seam/render-fallbacks.mjs http://localhost:3417
 *
 * Uses /lab/webgl?capture (the bare stage, window.__seam.render(p, light)) in the
 * system Chrome with the GPU (ANGLE/Vulkan), and ffmpeg from ~/.local/bin.
 *
 * Writes public/media/seam/:
 *   seam-set-1600.avif, seam-set-800.avif   set state, 16:10 desktop framing (boards right)
 *   seam-set-portrait-800.avif               set state, 2:3 phone poster framing (800 x 1200)
 *   seam-close.mp4, seam-close.webm          9 s muted loop of the whole storyboard (640 x 960; only
 *                                            phones that cannot hold the live stage play it)
 *   seam-close-poster.jpg                    the loop's first frame
 * Frames are rendered at 2x and downsampled. No film grain is baked in: the page
 * lays its CSS grain over the image or video as it does over the canvas.
 */
import { chromium } from "playwright-core";
import sharp from "sharp";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const base = process.argv[2];
if (!base) {
  console.error("usage: node scripts/seam/render-fallbacks.mjs <base-url>");
  process.exit(1);
}
const OUT = path.join(ROOT, "public", "media", "seam");
fs.mkdirSync(OUT, { recursive: true });
const FFMPEG = process.env.FFMPEG || path.join(os.homedir(), ".local", "bin", "ffmpeg");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "seam-fallbacks-"));
process.on("exit", () => fs.rmSync(tmp, { recursive: true, force: true }));

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/opt/google/chrome/chrome",
  headless: true,
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--use-angle=vulkan", "--enable-features=Vulkan", "--enable-gpu-rasterization"],
});

async function openStage(width, height, dpr) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: dpr });
  page.on("pageerror", (e) => console.error("pageerror:", e.message));
  await page.goto(`${base}/lab/webgl?capture&p=1`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__seam && window.__seam.render, null, { timeout: 90000 });
  await page.waitForTimeout(500);
  return page;
}

/** Renders progress p at full light and returns the canvas as an image buffer. */
async function grab(page, p, type = "image/png") {
  const url = await page.evaluate(
    ([p, type]) => {
      window.__seam.render(p, 1);
      return document.querySelector("canvas").toDataURL(type, 0.95);
    },
    [p, type],
  );
  return Buffer.from(url.split(",")[1], "base64");
}

const kb = (f) => (fs.statSync(f).size / 1024).toFixed(1) + " KB";

// ---- stills: the set state ---------------------------------------------------
{
  const page = await openStage(1600, 1000, 2);
  const png = await grab(page, 1);
  for (const [w, q] of [
    [1600, 72],
    [800, 66],
  ]) {
    const f = path.join(OUT, `seam-set-${w}.avif`);
    await sharp(png).resize(w).avif({ quality: q, effort: 8, chromaSubsampling: "4:4:4", bitdepth: 10 }).toFile(f);
    console.log(path.relative(ROOT, f), kb(f));
  }
  await page.close();
}
{
  const page = await openStage(800, 1200, 2);
  const png = await grab(page, 1);
  const f = path.join(OUT, "seam-set-portrait-800.avif");
  await sharp(png).resize(800).avif({ quality: 66, effort: 8, chromaSubsampling: "4:4:4", bitdepth: 10 }).toFile(f);
  console.log(path.relative(ROOT, f), kb(f));
  await page.close();
}

// ---- loop: the storyboard ------------------------------------------------------
// 216 frames at 30 fps through p 0 -> 1 (he spreads, the second board comes down, the range lands and
// presses it), eased at both ends, the set frame held, then a dip to the ground colour (fade out 0.4 s,
// fade in 0.35 s) so the loop restarts without a cut.
{
  const FPS = 30, N = 216, LOOP = 9;
  const page = await openStage(640, 960, 2);
  const dir = path.join(tmp, "frames");
  fs.mkdirSync(dir);
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const p = 0.5 - 0.5 * Math.cos(Math.PI * t) * (1 - 0.35 * Math.sin(Math.PI * t) ** 2);
    const jpg = await grab(page, p, "image/jpeg");
    await sharp(jpg).resize(640, 960).jpeg({ quality: 95 }).toFile(path.join(dir, `f${String(i).padStart(4, "0")}.jpg`));
  }
  await page.close();
  const ground = "0x0a1a10";
  const graph =
    `[0:v]tpad=stop_mode=clone:stop_duration=${LOOP - N / FPS},` +
    `fade=t=in:st=0:d=0.35:color=${ground},fade=t=out:st=${LOOP - 0.4}:d=0.4:color=${ground},format=yuv420p[v]`;
  const input = ["-y", "-framerate", String(FPS), "-i", path.join(dir, "f%04d.jpg"), "-filter_complex", graph, "-map", "[v]", "-an"];
  const loopSec = LOOP;
  const run = (args) => {
    const r = spawnSync(FFMPEG, ["-hide_banner", "-loglevel", "error", ...args], { stdio: "inherit" });
    if (r.status !== 0) throw new Error("ffmpeg failed");
  };
  const mp4 = path.join(OUT, "seam-close.mp4");
  run([...input, "-c:v", "libx264", "-preset", "veryslow", "-crf", "24", "-profile:v", "high", "-movflags", "+faststart", "-t", String(loopSec), mp4]);
  const webm = path.join(OUT, "seam-close.webm");
  run([...input, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "38", "-row-mt", "1", "-deadline", "good", "-cpu-used", "1", "-t", String(loopSec), webm]);
  const poster = path.join(OUT, "seam-close-poster.jpg");
  await sharp(path.join(dir, "f0000.jpg")).jpeg({ quality: 72, mozjpeg: true }).toFile(poster);
  for (const f of [mp4, webm, poster]) console.log(path.relative(ROOT, f), kb(f));
}

await browser.close();
fs.rmSync(tmp, { recursive: true, force: true });
