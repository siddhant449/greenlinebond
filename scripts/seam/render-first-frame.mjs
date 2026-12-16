#!/usr/bin/env node
/**
 * render-first-frame.mjs: the hero stage's opening frame as pictures, shown while the live stage loads
 * (src/components/sections/hero/first-frame.tsx places them; its constants belong to these two sizes).
 *
 *   npm run build && npx next start -p 3417   (any free port)
 *   node scripts/seam/render-first-frame.mjs http://localhost:3417
 *
 * Writes public/media/seam/first-{tall,wide}-{dark,light}.avif. Run it again when the opening of the
 * scene changes: camera, lights, the man, the packs, the boards or the ground.
 */
import { chromium } from "playwright-core";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const base = process.argv[2];
if (!base) {
  console.error("usage: node scripts/seam/render-first-frame.mjs <base-url>");
  process.exit(1);
}
const OUT = path.resolve(import.meta.dirname, "..", "..", "public", "media", "seam");
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/opt/google/chrome/chrome",
  headless: true,
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--use-angle=vulkan", "--enable-features=Vulkan", "--enable-gpu-rasterization"],
});
for (const [name, w, h, tier] of [
  ["tall", 1300, 1950, "&q=low"],
  ["wide", 2600, 1300, ""],
]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  page.on("pageerror", (e) => console.error("pageerror:", e.message));
  await page.goto(`${base}/lab/webgl?capture&p=1${tier}`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__seam?.render, null, { timeout: 90000 });
  await page.waitForTimeout(500);
  for (const theme of ["dark", "light"]) {
    const url = await page.evaluate((theme) => {
      window.__seam.setTheme(theme);
      window.__seam.setOverscan(1.3); // margin all round, for squat and very wide windows
      window.__seam.render(0, 1);
      return document.querySelector("canvas").toDataURL("image/png");
    }, theme);
    const f = path.join(OUT, `first-${name}-${theme}.avif`);
    await sharp(Buffer.from(url.split(",")[1], "base64")).resize(w, h).avif({ quality: 56, effort: 8 }).toFile(f);
    console.log(path.basename(f), (fs.statSync(f).size / 1024).toFixed(1), "KB");
  }
  await page.close();
}
await browser.close();
