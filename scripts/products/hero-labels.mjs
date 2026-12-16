#!/usr/bin/env node
/**
 * hero-labels.mjs: the label textures the hero stage wraps round its packs (seam-stage/packs.ts).
 *
 *   node scripts/products/hero-labels.mjs
 *
 * Writes public/media/seam/packs/<g3|g6|g9|g11|g15|nailfree>.webp from label.js and packs.js.
 */
import { chromium } from "playwright-core";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startServer } from "./serve.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(ROOT, "public", "media", "seam", "packs");
fs.mkdirSync(OUT, { recursive: true });
const PORT = 3473;
const server = await startServer(PORT);
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("pageerror:", e.message));
await page.goto(`http://localhost:${PORT}/docs/live-audit/assets/2024_08_Greenline-Bond_logo.svg`);
await page.goto(`http://localhost:${PORT}/package.json`);
const get = (key, pxW) =>
  page.evaluate(
    async ([key, pxW]) => {
      for (const [family, file] of [["Noto Sans ExtraCondensed Bold", "NotoSans-ExtraCondensedBold.ttf"], ["Noto Sans Condensed SemiBold", "NotoSans-CondensedSemiBold.ttf"]]) {
        const f = new FontFace(family, `url(/sysfonts/${file})`);
        await f.load();
        document.fonts.add(f);
      }
      const opts = { pxW, logoUrl: "/docs/live-audit/assets/2024_08_Greenline-Bond_logo.svg" };
      const more = await import("/scripts/products/packs.js");
      const { drawLabel } = await import("/scripts/products/label.js");
      const c = key === "g15" ? await more.drawG15(opts) : key === "nailfree" ? await more.drawNailFree(opts) : await drawLabel(key, opts);
      return c.toDataURL("image/png");
    },
    [key, pxW],
  );
for (const [key, w] of [["g3", 640], ["g6", 640], ["g9", 640], ["g11", 640], ["g15", 560], ["nailfree", 160]]) {
  // Drawn at 4x and downsampled: the small print stays clean.
  const png = Buffer.from((await get(key, w * 4)).split(",")[1], "base64");
  const info = await sharp(png).resize({ width: w }).webp({ quality: 84, alphaQuality: 80 }).toFile(path.join(OUT, `${key}.webp`));
  console.log(key, `${info.width}x${info.height}`, Math.round(info.size / 1024) + " KB");
}
await browser.close();
server.close();
