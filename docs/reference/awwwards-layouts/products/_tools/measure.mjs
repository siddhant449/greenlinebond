#!/usr/bin/env node
// measure.mjs <url> --out <file.json> --y 900,1800 [--size 1840x1000] [--mobile] [--wait 3500] [--click "exact text"] [--close "exact text"]
// For each scroll position: a viewport screenshot (<out>-y<Y>.jpg) plus computed specs of what is in view:
// text styles (family, size, weight, colour), boxes (background, gradient, radius, border, shadow, padding),
// grid/flex containers (columns, gaps, child boxes) and media. Shares capture.mjs's slot limiter.
import { chromium } from "/home/siddhant/Desktop/greenlinebond/node_modules/playwright-core/index.mjs";
import fs from "node:fs";
import path from "node:path";

const ROOT = "/home/siddhant/Desktop/greenlinebond";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const argv = process.argv.slice(2);
const flags = {};
const pos = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i].startsWith("--")) {
    const k = argv[i].slice(2);
    if (k === "mobile") flags.mobile = true;
    else flags[k] = argv[++i];
  } else pos.push(argv[i]);
}
const url = pos[0];
const out = path.resolve(flags.out);
const ys = (flags.y || "0").split(",").map((s) => s.trim());
const [W, H] = flags.mobile ? [390, 844] : (flags.size || "1840x1000").split("x").map(Number);

const SLOT_DIR = path.join(ROOT, ".cache", "capture-slots");
let slot = null, beat = null;
async function acquireSlot() {
  fs.mkdirSync(SLOT_DIR, { recursive: true });
  const t = Date.now();
  for (;;) {
    for (let i = 0; i < 3; i++) {
      const dir = path.join(SLOT_DIR, `slot-${i}`);
      try {
        fs.mkdirSync(dir);
        slot = dir;
        beat = setInterval(() => { try { const n = new Date(); fs.utimesSync(dir, n, n); } catch {} }, 4000);
        beat.unref();
        return;
      } catch {
        try { if (Date.now() - fs.statSync(dir).mtimeMs > 40000) fs.rmSync(dir, { recursive: true, force: true }); } catch {}
      }
    }
    if (Date.now() - t > 15 * 60 * 1000) throw new Error("slot timeout");
    await sleep(800);
  }
}
function releaseSlot() { if (beat) clearInterval(beat); if (slot) { try { fs.rmSync(slot, { recursive: true, force: true }); } catch {} slot = null; } }
process.on("exit", releaseSlot);

const scrollY = (page) => page.evaluate(() => Math.round(window.scrollY || document.documentElement.scrollTop || 0));
async function goTo(page, target) {
  for (let pass = 0; pass < 6; pass++) {
    const y = await scrollY(page);
    let d = target - y;
    if (Math.abs(d) < 8) break;
    while (Math.abs(d) > 0) { const s = Math.sign(d) * Math.min(220, Math.abs(d)); await page.mouse.wheel(0, s); d -= s; await sleep(30); }
    await sleep(700);
    if ((await scrollY(page)) === y) { await page.evaluate((t) => window.scrollTo(0, t), target); await sleep(500); break; }
  }
  await sleep(1400);
}
const clickText = (page, t) => page.evaluate((t) => {
  const el = Array.from(document.querySelectorAll("button,a,[role=tab],[role=button],li,span,div")).find((e) => (e.innerText || "").trim() === t && e.getBoundingClientRect().width > 0);
  if (el) { el.click(); return true; } return false;
}, t).catch(() => false);

function collect() {
  const vw = innerWidth, vh = innerHeight;
  const R = (r) => ({ x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) });
  const inView = (r) => r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
  const texts = [], boxes = [], layouts = [], media = [];
  const seenType = new Map();
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) continue;
    const r = el.getBoundingClientRect();
    if (!inView(r)) continue;
    const tag = el.tagName.toLowerCase();
    if (["img", "video", "canvas", "picture", "svg"].includes(tag) && r.width >= 80 && r.height >= 60) {
      media.push({ tag, ...R(r), fit: cs.objectFit, radius: cs.borderRadius, src: (el.currentSrc || el.getAttribute("src") || "").split("/").pop().slice(0, 60) });
    }
    let direct = "";
    for (const n of el.childNodes) if (n.nodeType === 3) direct += n.textContent;
    direct = clean(direct);
    if (direct.length >= 1 && parseFloat(cs.fontSize) >= 10) {
      const key = [cs.fontFamily.split(",")[0], cs.fontSize, cs.fontWeight, cs.textTransform, cs.color].join("|");
      const rec = seenType.get(key);
      if (rec) rec.count++;
      else {
        const o = { text: clean(el.innerText || direct).slice(0, 70), tag, ...R(r), family: cs.fontFamily.split(",")[0].replace(/["']/g, ""), size: cs.fontSize, weight: cs.fontWeight, lh: cs.lineHeight, ls: cs.letterSpacing, tt: cs.textTransform, style: cs.fontStyle, color: cs.color, count: 1 };
        seenType.set(key, o);
        texts.push(o);
      }
    }
    const bgImg = cs.backgroundImage !== "none" ? cs.backgroundImage.slice(0, 220) : "";
    const hasBg = cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent";
    const radius = cs.borderRadius !== "0px" ? cs.borderRadius : "";
    const border = cs.borderTopWidth !== "0px" || cs.borderLeftWidth !== "0px" || cs.borderBottomWidth !== "0px" ? `T ${cs.borderTopWidth} ${cs.borderTopStyle} ${cs.borderTopColor} / B ${cs.borderBottomWidth} / L ${cs.borderLeftWidth}` : "";
    if ((hasBg || bgImg || radius || (border && r.width > 100)) && r.width >= 60 && r.height >= 24) {
      boxes.push({ tag, cls: (typeof el.className === "string" ? el.className : "").slice(0, 60), ...R(r), bg: hasBg ? cs.backgroundColor : "", bgImg, radius, border, shadow: cs.boxShadow !== "none" ? cs.boxShadow.slice(0, 100) : "", pad: cs.padding });
    }
    if ((cs.display.includes("grid") || cs.display.includes("flex")) && r.width >= 300) {
      const kids = Array.from(el.children).filter((c) => { const cr = c.getBoundingClientRect(); return cr.width >= 60 && cr.height >= 30 && getComputedStyle(c).display !== "none"; });
      if (kids.length >= 2) {
        layouts.push({ tag, cls: (typeof el.className === "string" ? el.className : "").slice(0, 60), ...R(r), display: cs.display, dir: cs.flexDirection, cols: cs.gridTemplateColumns.slice(0, 160), gap: `${cs.rowGap} / ${cs.columnGap}`, pad: cs.padding, kids: kids.slice(0, 12).map((k) => { const kr = k.getBoundingClientRect(); return `${Math.round(kr.left)},${Math.round(kr.top)} ${Math.round(kr.width)}x${Math.round(kr.height)}`; }) });
      }
    }
  }
  texts.sort((a, b) => parseFloat(b.size) - parseFloat(a.size));
  boxes.sort((a, b) => b.w * b.h - a.w * a.h);
  layouts.sort((a, b) => b.w * b.h - a.w * a.h);
  return { viewport: { w: vw, h: vh }, scrollY: Math.round(scrollY), docH: document.documentElement.scrollHeight, texts: texts.slice(0, 40), boxes: boxes.slice(0, 40), layouts: layouts.slice(0, 25), media: media.slice(0, 25) };
}

const result = { url, size: `${W}x${H}`, at: new Date().toISOString(), frames: [] };
let browser;
try {
  await acquireSlot();
  browser = await chromium.launch({ executablePath: "/opt/google/chrome/chrome", headless: true, args: ["--disable-dev-shm-usage", "--hide-scrollbars", "--mute-audio", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: !!flags.mobile, hasTouch: !!flags.mobile, locale: "en-US" });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForLoadState("load", { timeout: 25000 }).catch(() => {});
  await sleep(Number(flags.wait || 3500));
  await page.evaluate(() => {
    const re = /^(accept( all)?( cookies)?|allow( all)?( cookies)?|agree|i agree|got it|ok|okay|understood|accept & close|accept and continue|alle akzeptieren|akzeptieren|tout accepter|accetta tutto)$/i;
    for (const el of document.querySelectorAll('button,[role="button"],a')) { const t = (el.innerText || "").trim(); if (t.length < 28 && re.test(t)) { const r = el.getBoundingClientRect(); if (r.width && r.height) { el.click(); return; } } }
  }).catch(() => {});
  if (flags.close) { await clickText(page, flags.close); await sleep(800); }
  await page.mouse.move(W / 2, H / 2);
  for (const yRaw of ys) {
    let y = yRaw;
    if (y.startsWith("sel:")) {
      y = String(await page.evaluate((s) => { const el = document.querySelector(s); return el ? Math.round(el.getBoundingClientRect().top + scrollY) : 0; }, y.slice(4)));
    }
    await goTo(page, Number(y));
    if (flags.close) { await clickText(page, flags.close); await sleep(500); }
    if (flags.click) { await clickText(page, flags.click); await sleep(1500); }
    const shot = out.replace(/\.json$/, "") + `-y${y}.jpg`;
    await page.screenshot({ path: shot, type: "jpeg", quality: 82, timeout: 45000 });
    const data = await page.evaluate(collect);
    data.shot = path.basename(shot);
    data.requested = y;
    result.frames.push(data);
  }
} catch (e) {
  result.error = String(e.message || e).split("\n")[0];
} finally {
  if (browser) await browser.close().catch(() => {});
  releaseSlot();
}
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(result, null, 1));
console.log(JSON.stringify({ out, frames: result.frames.map((f) => [f.requested, f.scrollY, f.texts.length, f.boxes.length]), error: result.error }));
