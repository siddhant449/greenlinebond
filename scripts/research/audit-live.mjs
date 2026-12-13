#!/usr/bin/env node
/**
 * audit-live.mjs: capture the live greenlinebond.com content verbatim.
 *
 *   node scripts/research/audit-live.mjs
 *
 * For every page listed below it writes docs/live-audit/pages/<slug>.json (text blocks grouped by top-level
 * section, with headings, links, images and embedded video) and appends to docs/live-audit/fulltext.md.
 * It then downloads every content image and the logo into docs/live-audit/assets/ and writes
 * docs/live-audit/assets/_manifest.json (file, source URL, size, where it is used).
 */
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(ROOT, "docs", "live-audit");
const ORIGIN = "https://greenlinebond.com";
const PAGES = [
  ["home", "/"],
  ["about-us", "/about-us/"],
  ["products", "/products/"],
  ["g3", "/g3/"],
  ["g6", "/g6/"],
  ["g9", "/g9/"],
  ["g11", "/g11/"],
  ["contact-us", "/contact-us/"],
  ["events-and-update", "/events-and-update/"],
  ["post-launching-event", "/greenline-bond-launching-event/"],
  ["post-5-crucial-considerations", "/5-crucial-considerations-for-selecting-the-perfect-adhesive/"],
  ["post-breaking-barriers", "/breaking-barriers-greenline-bonds-pioneering-waterproof-adhesive-innovations/"],
  ["post-6-crucial-factors", "/6-crucial-factors-for-selecting-the-perfect-adhesive/"],
];

fs.mkdirSync(path.join(OUT, "pages"), { recursive: true });
fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });

function extract() {
  const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
  const abs = (u) => {
    try {
      return new URL(u, location.href).href;
    } catch {
      return u;
    }
  };
  const imgSrc = (img) => img.getAttribute("data-src") || img.currentSrc || img.getAttribute("src") || "";
  const main = document.querySelector("main") || document.body;
  // top-level Elementor containers are the page's sections
  let sections = Array.from(main.querySelectorAll(".elementor > .elementor-element, .elementor > section, .elementor-section-wrap > *"));
  if (!sections.length) sections = Array.from(main.children);
  const describe = (root) => {
    const blocks = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) {
        const parent = node.parentElement;
        if (!parent || parent.closest("script, style, noscript, svg, form")) continue;
        const t = clean(node.textContent);
        if (t.length < 2) continue;
        const h = parent.closest("h1,h2,h3,h4,h5,h6");
        const a = parent.closest("a");
        blocks.push({ tag: h ? h.tagName.toLowerCase() : a ? "a" : parent.tagName.toLowerCase(), text: t, ...(a && a.getAttribute("href") ? { href: abs(a.getAttribute("href")) } : {}) });
      }
    }
    const images = Array.from(root.querySelectorAll("img")).map((i) => ({ src: abs(imgSrc(i)), alt: i.getAttribute("alt") || "", width: Number(i.getAttribute("width")) || null, height: Number(i.getAttribute("height")) || null })).filter((i) => i.src && !i.src.startsWith("data:"));
    const backgrounds = Array.from(root.querySelectorAll("*")).map((el) => getComputedStyle(el).backgroundImage).filter((b) => b && b.includes("url(")).map((b) => abs((b.match(/url\(["']?([^"')]+)/) || [])[1] || "")).filter((u) => u && !u.startsWith("data:"));
    const videos = Array.from(root.querySelectorAll("[data-settings]")).map((el) => el.getAttribute("data-settings")).filter((s) => /youtube|vimeo|video/.test(s)).map((s) => {
      try {
        const j = JSON.parse(s);
        return j.youtube_url || j.vimeo_url || j.hosted_url?.url || null;
      } catch {
        return null;
      }
    }).filter(Boolean);
    const bg = getComputedStyle(root).backgroundColor;
    return { id: root.id || null, background: bg, blocks, images, backgroundImages: Array.from(new Set(backgrounds)), videos: Array.from(new Set(videos)) };
  };
  const forms = Array.from(document.querySelectorAll("main form")).map((f) => ({ action: f.getAttribute("action"), fields: Array.from(f.querySelectorAll("input, textarea, select")).filter((i) => i.type !== "hidden").map((i) => ({ name: i.name, type: i.type, placeholder: i.placeholder || null })) }));
  const meta = (n) => document.querySelector(`meta[name="${n}"], meta[property="${n}"]`)?.getAttribute("content") || null;
  return {
    url: location.href,
    title: document.title,
    metaDescription: meta("description"),
    ogImage: meta("og:image"),
    sections: sections.map(describe).filter((s) => s.blocks.length || s.images.length || s.backgroundImages.length || s.videos.length),
    forms,
    header: Array.from(document.querySelectorAll("header a")).map((a) => ({ text: clean(a.innerText), href: abs(a.getAttribute("href") || "") })).filter((a) => a.text),
    footer: (() => {
      const f = document.querySelector("footer");
      return f ? describe(f) : null;
    })(),
  };
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/opt/google/chrome/chrome", headless: true, args: ["--disable-dev-shm-usage", "--mute-audio"] });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "en-US" });
const page = await context.newPage();
const assets = new Map(); // url -> Set(usage)
const use = (url, where) => {
  if (!url || !url.startsWith(ORIGIN) || !/\.(jpe?g|png|webp|svg|gif|avif)(\?|$)/i.test(url)) return;
  const u = url.split("?")[0];
  if (!assets.has(u)) assets.set(u, new Set());
  assets.get(u).add(where);
};
let fulltext = `# greenlinebond.com: verbatim text\n\nCaptured ${new Date().toISOString().slice(0, 10)} by scripts/research/audit-live.mjs. Blocks are in document order; hidden carousel slides are included.\n`;
const summary = [];
for (const [slug, p] of PAGES) {
  try {
    const res = await page.goto(ORIGIN + p, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForLoadState("load", { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(800);
    const data = await page.evaluate(extract);
    data.status = res ? res.status() : null;
    fs.writeFileSync(path.join(OUT, "pages", `${slug}.json`), JSON.stringify(data, null, 2));
    fulltext += `\n\n## ${slug} (${data.url})\n\nTitle: ${data.title}\n`;
    data.sections.forEach((s, i) => {
      fulltext += `\n### Section ${i + 1}${s.id ? ` #${s.id}` : ""} (background ${s.background})\n\n`;
      for (const b of s.blocks) fulltext += `- [${b.tag}] ${b.text}${b.href ? ` -> ${b.href}` : ""}\n`;
      for (const im of s.images) {
        fulltext += `- [img] ${im.src}${im.alt ? ` (alt: ${im.alt})` : ""}\n`;
        use(im.src, `${slug} section ${i + 1}`);
      }
      for (const bgUrl of s.backgroundImages) {
        fulltext += `- [background] ${bgUrl}\n`;
        use(bgUrl, `${slug} section ${i + 1} background`);
      }
      for (const v of s.videos) fulltext += `- [video] ${v}\n`;
    });
    if (slug === "home" && data.footer) {
      fulltext += `\n### Footer\n\n`;
      for (const b of data.footer.blocks) fulltext += `- [${b.tag}] ${b.text}${b.href ? ` -> ${b.href}` : ""}\n`;
      for (const im of data.footer.images) use(im.src, "footer");
    }
    if (data.ogImage) use(data.ogImage, `${slug} og:image`);
    summary.push({ slug, status: data.status, sections: data.sections.length, blocks: data.sections.reduce((n, s) => n + s.blocks.length, 0) });
  } catch (e) {
    summary.push({ slug, error: String(e.message).split("\n")[0] });
  }
}
use(`${ORIGIN}/wp-content/uploads/2024/08/Greenline-Bond_logo.svg`, "header logo");
fs.writeFileSync(path.join(OUT, "fulltext.md"), fulltext);

// download assets; also try the original of any WordPress-resized file (name-720x510.jpg -> name.jpg)
const manifest = [];
const seen = new Set();
for (const [url, usage] of assets) {
  const candidates = [url];
  const original = url.replace(/-\d{2,4}x\d{2,4}(\.[a-z]+)$/i, "$1");
  if (original !== url) candidates.unshift(original);
  for (const u of candidates) {
    const name = decodeURIComponent(u.split("/").slice(-3).join("_"));
    if (seen.has(name)) break;
    try {
      const res = await context.request.get(u, { timeout: 45000 });
      if (!res.ok()) continue;
      const buf = await res.body();
      fs.writeFileSync(path.join(OUT, "assets", name), buf);
      seen.add(name);
      manifest.push({ file: name, source: u, bytes: buf.length, usedIn: Array.from(usage) });
      break;
    } catch {}
  }
}
fs.writeFileSync(path.join(OUT, "assets", "_manifest.json"), JSON.stringify(manifest, null, 2));
await browser.close();
console.log(JSON.stringify({ pages: summary, assets: manifest.length, bytes: manifest.reduce((n, m) => n + m.bytes, 0) }, null, 1));
