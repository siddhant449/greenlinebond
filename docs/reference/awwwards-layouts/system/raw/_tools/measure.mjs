#!/usr/bin/env node
// measure.mjs <url> --out <dir> --name <slug> [--size 1840x1000] [--dark] [--mobile] [--shot]
// Loads the page, scrolls once to wake lazy content, then reads computed styles of
// panels (rounded large boxes), cards, gradients, shadows, nav, headings, buttons, sections.
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const argv = process.argv.slice(2);
const flags = {}; const pos = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith("--")) { const k = a.slice(2); if (["dark", "mobile", "shot", "shotonly"].includes(k)) flags[k] = true; else flags[k] = argv[++i]; }
  else pos.push(a);
}
const url = pos[0];
const out = path.resolve(flags.out || ".");
fs.mkdirSync(out, { recursive: true });
const name = flags.name || new URL(url).hostname;
const [W, H] = flags.mobile ? [390, 844] : (flags.size || "1840x1000").split("x").map(Number);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch({
  executablePath: "/opt/google/chrome/chrome", headless: true,
  args: ["--disable-dev-shm-usage", "--hide-scrollbars", "--mute-audio", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: !!flags.mobile, hasTouch: !!flags.mobile, colorScheme: flags.dark ? "dark" : "light" });
const page = await ctx.newPage();
let result = { url, name, viewport: { W, H }, dark: !!flags.dark };
try {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await sleep(Number(flags.wait || 5000));
  try { if (flags.shot) await page.screenshot({ path: path.join(out, `${name}${flags.dark ? "-dark" : ""}${flags.mobile ? "-mobile" : ""}-hero.jpg`), type: "jpeg", quality: 80, timeout: 20000 }); } catch (e) { result.shotError = String(e).slice(0, 120); }
  if (flags.shotonly) { await browser.close(); console.log(JSON.stringify({ name, shot: true })); process.exit(0); }
  // hero/nav at the top, before any scroll
  result.top = await page.evaluate(() => {
    const vw = window.innerWidth;
    const out = [];
    const all = [...document.querySelectorAll("body *")];
    for (const el of all) {
      const r = el.getBoundingClientRect(); if (r.top > window.innerHeight || r.bottom < 0 || r.width < 40 || r.height < 20) continue;
      const cs = getComputedStyle(el);
      const rad = parseFloat(cs.borderTopLeftRadius) || 0;
      const vis = cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none" || cs.boxShadow !== "none" || cs.backdropFilter !== "none" || parseFloat(cs.borderTopWidth) > 0;
      if (!vis) continue;
      out.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 60), x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), insetR: Math.round(vw - r.right), radius: cs.borderRadius, bg: cs.backgroundColor, bgImage: cs.backgroundImage !== "none" ? cs.backgroundImage.slice(0, 600) : undefined, shadow: cs.boxShadow !== "none" ? cs.boxShadow : undefined, border: parseFloat(cs.borderTopWidth) ? `${cs.borderTopWidth} ${cs.borderTopColor}` : undefined, backdrop: cs.backdropFilter !== "none" ? cs.backdropFilter : undefined, pos: cs.position !== "static" ? cs.position : undefined, text: (el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 50), font: `${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight} ${cs.fontFamily.split(",")[0]} ls ${cs.letterSpacing}`, color: cs.color });
      if (out.length > 120) break;
    }
    return out;
  });
  // wake lazy content
  const docH = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < Math.min(docH, 40000); y += H * 0.8) { await page.mouse.wheel(0, H * 0.8); await sleep(250); }
  await sleep(800);
  result.measure = await page.evaluate(() => {
    const px = (v) => parseFloat(v) || 0;
    const sy = window.scrollY;
    const vw = window.innerWidth;
    const rnd = (n) => Math.round(n);
    const pick = (el) => {
      const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(), cls: (el.className && el.className.baseVal === undefined ? String(el.className) : "").slice(0, 80),
        x: rnd(r.left), y: rnd(r.top + sy), w: rnd(r.width), h: rnd(r.height),
        insetL: rnd(r.left), insetR: rnd(vw - r.right),
        radius: cs.borderRadius, bg: cs.backgroundColor, bgImage: cs.backgroundImage !== "none" ? cs.backgroundImage.slice(0, 900) : undefined,
        shadow: cs.boxShadow !== "none" ? cs.boxShadow : undefined, border: px(cs.borderTopWidth) ? `${cs.borderTopWidth} ${cs.borderTopStyle} ${cs.borderTopColor}` : undefined,
        backdrop: cs.backdropFilter && cs.backdropFilter !== "none" ? cs.backdropFilter : undefined,
        padding: cs.padding, color: cs.color, opacity: cs.opacity !== "1" ? cs.opacity : undefined,
        text: (el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 70),
      };
    };
    const all = [...document.querySelectorAll("body *")].filter((el) => {
      const cs = getComputedStyle(el); return cs.display !== "none" && cs.visibility !== "hidden";
    });
    const panels = [], cards = [], gradients = [], pills = [];
    for (const el of all) {
      const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
      const rad = px(cs.borderTopLeftRadius);
      const hasBg = cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none" || cs.boxShadow !== "none" || px(cs.borderTopWidth) > 0;
      if (rad >= 12 && r.width >= vw * 0.6 && r.height >= 300) panels.push(pick(el));
      else if (rad >= 8 && r.width >= 140 && r.height >= 80 && r.width < vw * 0.6 && hasBg && cards.length < 80) cards.push(pick(el));
      if (cs.backgroundImage.includes("gradient") && r.width >= 100 && r.height >= 40 && gradients.length < 60) gradients.push(pick(el));
      if ((el.tagName === "A" || el.tagName === "BUTTON") && r.height >= 28 && rad >= r.height / 2 - 1 && pills.length < 30 && hasBg) pills.push({ ...pick(el), font: `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily.split(",")[0]}` });
    }
    const typo = (sel) => [...document.querySelectorAll(sel)].filter((e) => e.getBoundingClientRect().width > 0).slice(0, 12).map((e) => {
      const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
      return { sel, text: e.innerText.trim().replace(/\s+/g, " ").slice(0, 80), size: cs.fontSize, weight: cs.fontWeight, family: cs.fontFamily.split(",")[0], lh: cs.lineHeight, ls: cs.letterSpacing, color: cs.color, style: cs.fontStyle, y: rnd(r.top + sy), w: rnd(r.width) };
    });
    // header / nav
    const header = document.querySelector("header") || document.querySelector("nav");
    let nav = null;
    if (header) {
      nav = { header: pick(header), position: getComputedStyle(header).position, inner: [] };
      header.querySelectorAll("*").forEach((el) => {
        const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
        if (r.width > 60 && r.height > 24 && (cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none" || px(cs.borderTopWidth) > 0 || cs.backdropFilter !== "none") && nav.inner.length < 15)
          nav.inner.push({ ...pick(el), font: `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily.split(",")[0]}` });
      });
      nav.links = [...header.querySelectorAll("a")].slice(0, 12).map((a) => { const cs = getComputedStyle(a); return { text: a.innerText.trim().slice(0, 30), font: `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily.split(",")[0]}`, color: cs.color, h: rnd(a.getBoundingClientRect().height) }; });
    }
    // sections: direct big blocks
    const sections = [...document.querySelectorAll("section, footer, main > div, [class*=section]")].filter((e) => e.getBoundingClientRect().height > 200 && e.getBoundingClientRect().width > vw * 0.5).slice(0, 40).map(pick);
    // section rhythm: descend to the element whose children stack down the page
    let host = document.body;
    for (let i = 0; i < 8; i++) {
      const kids = [...host.children].filter((k) => k.getBoundingClientRect().height > 50);
      const big = kids.filter((k) => k.getBoundingClientRect().height > document.documentElement.scrollHeight * 0.8);
      if (kids.length === 1 || big.length === 1) host = big[0] || kids[0]; else break;
    }
    const rhythm = [...host.children].filter((k) => k.getBoundingClientRect().height > 80).slice(0, 40).map((k) => {
      const p = pick(k);
      // first visible coloured descendant (the panel inside a wrapper)
      let inner = null;
      for (const d of k.querySelectorAll("*")) {
        const cs = getComputedStyle(d); const r = d.getBoundingClientRect();
        if (r.width > vw * 0.6 && r.height > 200 && (cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none")) { inner = pick(d); break; }
      }
      return { ...p, inner };
    });
    // glows: pseudo-element gradients and blurred blobs
    const glows = [];
    for (const el of all) {
      for (const pe of ["::before", "::after"]) {
        const cs = getComputedStyle(el, pe);
        if (cs.content !== "none" && (cs.backgroundImage.includes("gradient") || (cs.filter && cs.filter.includes("blur")) || cs.maskImage !== "none") && glows.length < 40) {
          const r = el.getBoundingClientRect();
          glows.push({ host: el.tagName.toLowerCase() + "." + String(el.className).slice(0, 50), pe, y: Math.round(r.top + sy), w: Math.round(r.width), h: Math.round(r.height), bgImage: cs.backgroundImage.slice(0, 700), bg: cs.backgroundColor, filter: cs.filter !== "none" ? cs.filter : undefined, opacity: cs.opacity, mix: cs.mixBlendMode !== "normal" ? cs.mixBlendMode : undefined, inset: `${cs.top} ${cs.right} ${cs.bottom} ${cs.left}`, size: cs.backgroundSize, mask: cs.maskImage !== "none" ? cs.maskImage.slice(0, 200) : undefined });
        }
      }
      const cs = getComputedStyle(el);
      if (cs.filter && cs.filter.includes("blur(") && glows.length < 40) { const r = el.getBoundingClientRect(); if (r.width > 100) glows.push({ host: el.tagName.toLowerCase() + "." + String(el.className).slice(0, 50), pe: "", y: Math.round(r.top + sy), w: Math.round(r.width), h: Math.round(r.height), bg: cs.backgroundColor, bgImage: cs.backgroundImage.slice(0, 500), filter: cs.filter, opacity: cs.opacity }); }
    }
    const canvases = [...document.querySelectorAll("canvas")].map((c) => { const r = c.getBoundingClientRect(); return { y: Math.round(r.top + sy), w: Math.round(r.width), h: Math.round(r.height) }; });
    const rootVars = {};
    for (const sheet of [...document.styleSheets]) {
      try { for (const rule of sheet.cssRules) if (rule.selectorText === ":root" || rule.selectorText === "html" || (rule.selectorText || "").includes("dark")) for (const p of rule.style) if (p.startsWith("--") && Object.keys(rootVars).length < 250) rootVars[`${rule.selectorText}|${p}`] = rule.style.getPropertyValue(p).trim(); } catch (e) {}
    }
    return {
      docH: document.documentElement.scrollHeight, bodyBg: getComputedStyle(document.body).backgroundColor, htmlBg: getComputedStyle(document.documentElement).backgroundColor,
      htmlClass: document.documentElement.className, nav, panels: panels.slice(0, 40), cards, gradients, pills,
      rhythm, glows, canvases, type: [...typo("h1"), ...typo("h2"), ...typo("h3"), ...typo("p")].slice(0, 45), sections, rootVars,
    };
  });
} catch (e) { result.error = String(e); }
fs.writeFileSync(path.join(out, `${name}${flags.dark ? "-dark" : ""}${flags.mobile ? "-mobile" : ""}-measure.json`), JSON.stringify(result, null, 1));
console.log(JSON.stringify({ name, ok: !result.error, error: result.error, panels: result.measure?.panels?.length, cards: result.measure?.cards?.length, gradients: result.measure?.gradients?.length }));
await browser.close();
