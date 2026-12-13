// Lists elements wider than the viewport at a given width. Usage: node overflow.mjs <url> [width]
import { chromium } from "playwright-core";
const [url, w = "390"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: "/opt/google/chrome/chrome" });
const p = await b.newPage({ viewport: { width: Number(w), height: 844 } });
await p.goto(url, { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
const r = await p.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const out = [];
  for (const el of document.querySelectorAll("body *")) {
    const b = el.getBoundingClientRect();
    if (b.right > vw + 1 && b.width > 0) out.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 90), right: Math.round(b.right), section: el.closest("section")?.id || "" });
  }
  return { vw, scrollW: document.documentElement.scrollWidth, out: out.slice(0, 15) };
});
console.log(JSON.stringify(r, null, 1));
await b.close();
