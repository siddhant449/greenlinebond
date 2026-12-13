#!/usr/bin/env node
/**
 * render-macro.mjs: render the macro still library from the seam scene.
 *
 *   node scripts/macro/render-macro.mjs [--base http://localhost:3000] [--only ply-edge,stack]
 *                                       [--ground paper|stage] [--quick] [--out <dir>]
 *
 * Opens /lab/macro?shot=<name>&ground=<g> (src/app/lab/macro/) in the system Chrome
 * with the GPU (ANGLE/Vulkan), calls window.__macro.render() (accumulated area
 * light, thin-lens depth of field, sub-pixel AA; see macro-scene.ts) and writes:
 *
 *   .cache/macro/masters/<file>.jpg               2400 px JPG master (q 95)
 *   public/media/macro/<file>-2400.avif|.webp     2400 x 1600
 *   public/media/macro/<file>-1200.avif|.webp     1200 x 800
 *
 * <file> is <shot>-<ground> (stage | paper), or <shot> for full-frame shots.
 * The wide veneer crops come from .cache/macro/tex (scripts/macro/bake-wide-textures.mjs),
 * served to the page through a request intercept on /lab/macro/__tex/.
 *
 * --quick renders at half size with 48 samples into --out (default
 * .cache/macro/quick) and does not touch public/.
 * Reads the dev server on :3000 by default (it is never stopped or restarted).
 */
import { chromium } from "playwright-core";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i < 0 ? d : args[i + 1];
};
const base = opt("base", "http://localhost:3000");
const only = opt("only", "")?.split(",").filter(Boolean) ?? [];
const onlyGround = opt("ground", "");
const quick = args.includes("--quick");
const OUT = path.join(ROOT, "public", "media", "macro");
const MASTERS = path.join(ROOT, ".cache", "macro", "masters");
const QUICK = path.resolve(opt("out", path.join(ROOT, ".cache", "macro", "quick")));
const TEX = path.join(ROOT, ".cache", "macro", "tex");
for (const d of quick ? [QUICK] : [OUT, MASTERS]) fs.mkdirSync(d, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/opt/google/chrome/chrome",
  headless: true,
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--use-angle=vulkan", "--enable-features=Vulkan", "--enable-gpu-rasterization"],
});

// The shot list: read it from the index page's links.
const list = await (async () => {
  const page = await browser.newPage();
  await page.goto(`${base}/lab/macro`, { waitUntil: "load" });
  await page.waitForSelector("li a", { timeout: 60000 });
  const links = await page.$$eval("li a", (as) => as.map((a) => [a.getAttribute("href"), a.dataset.file]));
  await page.close();
  return links.map(([h, file]) => {
    const q = new URLSearchParams(h.split("?")[1]);
    return { shot: q.get("shot"), ground: q.get("ground"), file };
  });
})();
const jobs = list.filter((j) => (only.length === 0 || only.includes(j.shot)) && (!onlyGround || j.file === j.shot || j.ground === onlyGround));

const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";

for (const j of jobs) {
  const t0 = Date.now();
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  page.on("pageerror", (e) => console.error("pageerror:", e.message));
  page.on("console", (m) => m.type() === "error" && console.error("console:", m.text()));
  await page.route("**/lab/macro/__tex/**", (route) => {
    const f = path.join(TEX, path.basename(new URL(route.request().url()).pathname));
    if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: "run scripts/macro/bake-wide-textures.mjs" });
    return route.fulfill({ path: f, contentType: "image/webp" });
  });
  const q = quick ? "&scale=0.5&samples=48" : "";
  await page.goto(`${base}/lab/macro?shot=${j.shot}&ground=${j.ground}${q}`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__macro?.ready, null, { timeout: 180000 });
  const url = await page.evaluate(() => window.__macro.render());
  await page.close();
  const png = Buffer.from(url.split(",")[1], "base64");

  if (quick) {
    const f = path.join(QUICK, `${j.file}.jpg`);
    await sharp(png).jpeg({ quality: 90 }).toFile(f);
    console.log(path.relative(ROOT, f), `${((Date.now() - t0) / 1000).toFixed(1)} s`);
    continue;
  }
  const master = path.join(MASTERS, `${j.file}.jpg`);
  await sharp(png).jpeg({ quality: 95, chromaSubsampling: "4:4:4" }).toFile(master);
  const outs = [master];
  for (const w of [2400, 1200]) {
    const img = () => sharp(png).resize(w, null, { kernel: "lanczos3" });
    const avif = path.join(OUT, `${j.file}-${w}.avif`);
    const webp = path.join(OUT, `${j.file}-${w}.webp`);
    await img().avif({ quality: w === 2400 ? 62 : 66, effort: 7, chromaSubsampling: "4:4:4", bitdepth: 10 }).toFile(avif);
    await img().webp({ quality: w === 2400 ? 82 : 84, effort: 6, smartSubsample: true }).toFile(webp);
    outs.push(avif, webp);
  }
  console.log(j.file, `${((Date.now() - t0) / 1000).toFixed(1)} s`, outs.map((f) => `${path.basename(f)} ${kb(f)}`).join(", "));
}

await browser.close();
