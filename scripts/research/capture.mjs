#!/usr/bin/env node
/**
 * capture.mjs: one isolated headless Chrome per run, for design research.
 *
 *   node scripts/research/capture.mjs <url> --out <dir> [options]
 *
 * Options
 *   --name <slug>   file prefix (default: derived from the host name)
 *   --frames <n>    viewport frames spread evenly down the page (default 10)
 *   --every <f>     instead of --frames: one frame every f viewport-heights (e.g. 0.9), capped by --max
 *   --max <n>       cap for --every (default 28)
 *   --intro         also shoot 5 frames during the first ~5.5 s (preloader / entrance animation)
 *   --full          also save a full-page screenshot (fine for static pages; pinned sections look wrong)
 *   --mobile        390x844 touch viewport instead of the desktop one
 *   --dark          emulate prefers-color-scheme: dark
 *   --wait <ms>     settle time after load before scrolling (default 3000; raise for long preloaders)
 *   --settle <ms>   settle time at each scroll stop (default 900)
 *   --size <WxH>    desktop viewport (default 1440x900)
 *   --no-sheet      skip the contact sheet
 *
 * Output (in --out):
 *   <name>-intro-1..5.jpg   entrance frames (with --intro)
 *   <name>-f01..NN.jpg      viewport frames, top to bottom
 *   <name>-full.jpg         full page (with --full)
 *   <name>-sheet.jpg        the frames tiled in reading order (left to right, top to bottom)
 *   <name>-meta.json        fonts, colours, tech, headings, nav and CTA labels
 *
 * A one-line JSON summary is printed on stdout. Exit code 2 means the page was blocked or failed to load.
 * At most CAPTURE_SLOTS (default 3) captures run at once across all callers; extra runs wait their turn.
 */
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- arguments ----------
const argv = process.argv.slice(2);
const flags = {};
const positional = [];
const BOOLEAN = new Set(["intro", "full", "mobile", "dark", "no-sheet"]);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith("--")) {
    const key = a.slice(2);
    if (BOOLEAN.has(key)) flags[key] = true;
    else flags[key] = argv[++i];
  } else positional.push(a);
}
const url = positional[0];
if (!url || !flags.out) {
  console.error("usage: node scripts/research/capture.mjs <url> --out <dir> [--name slug] [--frames 10] [--intro] [--full] [--mobile] [--dark]");
  process.exit(1);
}
const outDir = path.resolve(flags.out);
fs.mkdirSync(outDir, { recursive: true });
const name =
  flags.name ||
  new URL(url).hostname.replace(/^www\./, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
const [W, H] = (flags.size || "1440x900").split("x").map(Number);
const vp = flags.mobile ? { width: 390, height: 844 } : { width: W, height: H };
const waitMs = Number(flags.wait ?? 3000);
const settleMs = Number(flags.settle ?? 900);
const file = (suffix) => path.join(outDir, `${name}-${suffix}`);
const JPEG = { type: "jpeg", quality: 72 };

// ---------- cross-process slot limiter (heartbeat based, so it works across sandboxes) ----------
const SLOT_DIR = path.join(ROOT, ".cache", "capture-slots");
const MAX_SLOTS = Number(process.env.CAPTURE_SLOTS || 3);
let slot = null;
let beat = null;
async function acquireSlot() {
  fs.mkdirSync(SLOT_DIR, { recursive: true });
  const started = Date.now();
  for (;;) {
    for (let i = 0; i < MAX_SLOTS; i++) {
      const dir = path.join(SLOT_DIR, `slot-${i}`);
      try {
        fs.mkdirSync(dir);
        slot = dir;
        beat = setInterval(() => {
          try {
            const now = new Date();
            fs.utimesSync(dir, now, now);
          } catch {}
        }, 4000);
        beat.unref();
        return;
      } catch {
        try {
          if (Date.now() - fs.statSync(dir).mtimeMs > 40000) fs.rmSync(dir, { recursive: true, force: true });
        } catch {}
      }
    }
    if (Date.now() - started > 15 * 60 * 1000) throw new Error("timed out waiting for a capture slot");
    await sleep(800);
  }
}
function releaseSlot() {
  if (beat) clearInterval(beat);
  if (slot) {
    try {
      fs.rmSync(slot, { recursive: true, force: true });
    } catch {}
    slot = null;
  }
}
process.on("exit", releaseSlot);
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => process.exit(130));

// ---------- page helpers ----------
const scrollInfo = (page) =>
  page.evaluate(() => ({
    y: Math.round(window.scrollY || document.documentElement.scrollTop || 0),
    h: Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0),
    vh: window.innerHeight,
  }));

async function settle(page, extra) {
  let prev = -1;
  let same = 0;
  const t0 = Date.now();
  while (Date.now() - t0 < 5000) {
    const { y } = await scrollInfo(page);
    if (y === prev) {
      if (++same >= 3) break;
    } else same = 0;
    prev = y;
    await sleep(110);
  }
  if (extra) await sleep(extra);
}

async function wheelBy(page, distance) {
  const dir = Math.sign(distance);
  let left = Math.abs(distance);
  while (left > 0) {
    const step = Math.min(220, left);
    await page.mouse.wheel(0, dir * step);
    left -= step;
    await sleep(28);
  }
}

// Scroll with real wheel events so smooth-scroll libraries and scroll-linked animation behave as for a visitor.
async function goToY(page, targetY) {
  for (let pass = 0; pass < 4; pass++) {
    const before = await scrollInfo(page);
    const delta = targetY - before.y;
    if (Math.abs(delta) < 8) return;
    await wheelBy(page, delta);
    await settle(page, 0);
    const after = await scrollInfo(page);
    if (after.y === before.y) {
      // wheel had no effect: fall back to a programmatic scroll
      await page.evaluate((y) => window.scrollTo(0, y), targetY);
      await settle(page, 0);
      return;
    }
  }
}

async function dismissBanners(page) {
  try {
    await page.evaluate(() => {
      const re = /^(accept( all)?( cookies)?|allow( all)?( cookies)?|agree|i agree|got it|ok|okay|understood|accept & close|accept and continue|alle akzeptieren|akzeptieren|tout accepter|accetta tutto)$/i;
      const els = Array.from(document.querySelectorAll('button, [role="button"], a'));
      for (const el of els) {
        const t = (el.innerText || "").trim();
        if (t.length < 28 && re.test(t)) {
          const r = el.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            el.click();
            return;
          }
        }
      }
    });
  } catch {}
}

function collectMeta() {
  const clean = (s) => (s || "").trim().replace(/\s+/g, " ");
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const type = (el) => {
    const cs = getComputedStyle(el);
    return {
      family: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(),
      weight: cs.fontWeight,
      size: cs.fontSize,
      lineHeight: cs.lineHeight,
      letterSpacing: cs.letterSpacing,
      transform: cs.textTransform,
      style: cs.fontStyle,
      color: cs.color,
    };
  };
  const sample = (sel, n) =>
    Array.from(document.querySelectorAll(sel))
      .filter(visible)
      .map((el) => ({ text: clean(el.innerText).slice(0, 90), ...type(el) }))
      .filter((x) => x.text.length > 1)
      .slice(0, n);
  const uniq = (arr) => Array.from(new Set(arr));

  const families = {};
  const textColors = {};
  const backgrounds = {};
  const all = Array.from(document.querySelectorAll("body *")).slice(0, 7000);
  for (const el of all) {
    const cs = getComputedStyle(el);
    let chars = 0;
    for (const n of el.childNodes) if (n.nodeType === 3) chars += n.textContent.trim().length;
    if (chars > 1) {
      const f = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
      families[f] = (families[f] || 0) + Math.min(chars, 240);
      textColors[cs.color] = (textColors[cs.color] || 0) + Math.min(chars, 240);
    }
    const bg = cs.backgroundColor;
    if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
      const r = el.getBoundingClientRect();
      const area = Math.round((r.width * r.height) / 1000);
      if (area > 0) backgrounds[bg] = (backgrounds[bg] || 0) + area;
    }
  }
  const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);

  const cssVars = {};
  for (const sheet of Array.from(document.styleSheets)) {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    for (const rule of Array.from(rules || [])) {
      if (!rule.selectorText || !rule.style) continue;
      if (!/^(:root|html|body|\[data-theme[^\]]*\]|\.dark|\.light)/.test(rule.selectorText.trim())) continue;
      for (const prop of Array.from(rule.style)) {
        if (!prop.startsWith("--")) continue;
        const v = rule.style.getPropertyValue(prop).trim();
        if (/#[0-9a-f]{3,8}\b|rgb|hsl|oklch|oklab|lab\(|lch\(/i.test(v) && Object.keys(cssVars).length < 90) {
          cssVars[`${rule.selectorText.trim().slice(0, 40)} ${prop}`] = v.slice(0, 80);
        }
      }
    }
  }

  const scripts = Array.from(document.scripts).map((s) => s.src).filter(Boolean);
  const has = (re) => scripts.some((s) => re.test(s));
  const html = document.documentElement;
  const canvases = Array.from(document.querySelectorAll("canvas")).map((c) => {
    const r = c.getBoundingClientRect();
    return `${Math.round(r.width)}x${Math.round(r.height)}`;
  });
  const tech = {
    next: !!window.__NEXT_DATA__ || !!window.next || !!document.querySelector('script[src*="/_next/"]'),
    nuxt: !!window.__NUXT__ || !!document.querySelector("#__nuxt"),
    astro: !!document.querySelector("astro-island, [data-astro-cid], [class*='astro-']"),
    svelte: !!document.querySelector("[class*='svelte-']"),
    webflow: html.hasAttribute("data-wf-site"),
    framerSite: !!document.querySelector("[data-framer-hydrate-v2], [data-framer-root]") || has(/framerusercontent|framer\.com\/m\//),
    wordpress: !!document.querySelector('link[href*="wp-content"], script[src*="wp-content"]'),
    shopify: !!window.Shopify,
    gsap: !!window.gsap || has(/gsap/i),
    scrollTrigger: !!window.ScrollTrigger || has(/ScrollTrigger/i),
    lenis: html.classList.contains("lenis") || !!window.lenis || has(/lenis/i),
    locomotiveScroll: !!document.querySelector("[data-scroll-container]") || html.classList.contains("has-scroll-init"),
    three: !!window.__THREE__ || !!window.THREE || has(/three(\.module)?(\.min)?\.js/i),
    pixi: !!window.PIXI || !!window.__PIXI_APP__,
    motionHint: !!document.querySelector("[data-projection-id], [data-framer-appear-id], [data-motion-pop-id]"),
    barba: !!window.barba || !!document.querySelector("[data-barba]"),
    swup: !!document.querySelector("#swup, [data-swup]"),
    swiper: !!document.querySelector(".swiper, .swiper-container"),
    lottie: !!window.lottie || !!document.querySelector("lottie-player, dotlottie-player, dotlottie-wc"),
    rive: has(/rive/i),
    spline: !!document.querySelector("spline-viewer") || has(/spline/i),
    unicornStudio: has(/unicorn/i) || !!document.querySelector("[data-us-project]"),
    canvases,
    videos: document.querySelectorAll("video").length,
    svgs: document.querySelectorAll("svg").length,
    images: document.querySelectorAll("img").length,
  };

  const fontFaces = [];
  try {
    document.fonts.forEach((f) => {
      if (f.status === "loaded") fontFaces.push(`${f.family.replace(/["']/g, "")} ${f.weight} ${f.style}`);
    });
  } catch {}

  const meta = (n) => {
    const el = document.querySelector(`meta[name="${n}"], meta[property="${n}"]`);
    return el ? el.getAttribute("content") : null;
  };
  const bodyCs = getComputedStyle(document.body);
  return {
    title: document.title,
    description: meta("description"),
    generator: meta("generator"),
    themeColor: meta("theme-color"),
    lang: html.lang || null,
    htmlClass: html.className ? String(html.className).slice(0, 200) : "",
    body: { background: bodyCs.backgroundColor, color: bodyCs.color, family: bodyCs.fontFamily.slice(0, 160) },
    fontsByCharacters: top(families, 8),
    loadedFontFaces: uniq(fontFaces).slice(0, 40),
    type: {
      h1: sample("h1", 4),
      h2: sample("h2", 6),
      h3: sample("h3", 4),
      paragraph: sample("p", 4),
      nav: sample("header a, nav a", 4),
      button: sample("button, a[class*='btn'], a[class*='button'], [role='button']", 4),
    },
    textColors: top(textColors, 8),
    backgroundsByArea: top(backgrounds, 10),
    cssColorVariables: cssVars,
    headings: uniq(Array.from(document.querySelectorAll("h1, h2")).map((h) => `${h.tagName}: ${clean(h.innerText).slice(0, 110)}`).filter((t) => t.length > 5)).slice(0, 24),
    navLabels: uniq(Array.from(document.querySelectorAll("header a, nav a")).filter(visible).map((a) => clean(a.innerText)).filter((t) => t && t.length < 32)).slice(0, 16),
    ctaLabels: uniq(Array.from(document.querySelectorAll("button, a[class*='btn'], a[class*='button'], a[class*='cta'], [role='button']")).filter(visible).map((a) => clean(a.innerText)).filter((t) => t && t.length < 36)).slice(0, 16),
    tech,
  };
}

// ---------- run ----------
let browser;
let exitCode = 0;
const summary = { url, name, out: outDir, files: [] };
try {
  await acquireSlot();
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/opt/google/chrome/chrome",
    headless: true,
    args: [
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      "--mute-audio",
      "--enable-unsafe-swiftshader",
      "--ignore-gpu-blocklist",
      "--autoplay-policy=no-user-gesture-required",
    ],
  });
  const context = await browser.newContext({
    viewport: vp,
    deviceScaleFactor: 1,
    isMobile: !!flags.mobile,
    hasTouch: !!flags.mobile,
    colorScheme: flags.dark ? "dark" : "light",
    reducedMotion: "no-preference",
    locale: "en-US",
  });
  const page = await context.newPage();
  const fontFiles = new Set();
  page.on("response", (res) => {
    try {
      const u = res.url();
      if (res.request().resourceType() === "font" || /\.(woff2?|ttf|otf)(\?|$)/i.test(u)) fontFiles.add(u.split("?")[0]);
    } catch {}
  });

  const t0 = Date.now();
  let response;
  try {
    response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  } catch (e) {
    throw Object.assign(new Error(`navigation failed: ${String(e.message).split("\n")[0]}`), { blocked: true });
  }
  const status = response ? response.status() : 0;
  summary.status = status;
  summary.finalUrl = page.url();
  if (status >= 400) throw Object.assign(new Error(`HTTP ${status}`), { blocked: true });

  if (flags.intro) {
    const marks = [400, 1200, 2200, 3600, 5500];
    for (let i = 0; i < marks.length; i++) {
      const due = t0 + marks[i] - Date.now();
      if (due > 0) await sleep(due);
      const f = file(`intro-${i + 1}.jpg`);
      await page.screenshot({ path: f, ...JPEG }).catch(() => {});
      summary.files.push(path.basename(f));
    }
  }
  await page.waitForLoadState("load", { timeout: 25000 }).catch(() => {});
  await sleep(waitMs);
  const title = await page.title().catch(() => "");
  if (/just a moment|attention required|access denied|are you a robot|verify you are human/i.test(title)) {
    throw Object.assign(new Error(`challenge page: "${title}"`), { blocked: true });
  }
  await dismissBanners(page);
  await sleep(400);
  await page.mouse.move(Math.round(vp.width / 2), Math.round(vp.height / 2));

  // frames
  let info = await scrollInfo(page);
  const nativeScroll = info.h > info.vh + 24;
  let count;
  if (flags.every) {
    const f = Number(flags.every);
    const cap = Number(flags.max || 28);
    count = nativeScroll ? Math.min(cap, Math.ceil((info.h - info.vh) / (f * info.vh)) + 1) : cap;
  } else count = Number(flags.frames || 10);
  count = Math.max(1, count);
  const positions = [];
  for (let i = 0; i < count; i++) {
    if (i > 0) {
      if (nativeScroll) {
        info = await scrollInfo(page);
        const target = Math.round((i / (count - 1)) * Math.max(0, info.h - info.vh));
        await goToY(page, target);
      } else {
        await wheelBy(page, Math.round(vp.height * 0.9));
      }
      await settle(page, settleMs);
    }
    const now = await scrollInfo(page);
    positions.push(now.y);
    const f = file(`f${String(i + 1).padStart(2, "0")}.jpg`);
    await page.screenshot({ path: f, ...JPEG });
    summary.files.push(path.basename(f));
  }
  info = await scrollInfo(page);
  summary.pageHeight = info.h;
  summary.nativeScroll = nativeScroll;
  summary.framePositions = positions;

  const meta = await page.evaluate(collectMeta).catch((e) => ({ error: String(e) }));
  meta.url = url;
  meta.finalUrl = page.url();
  meta.capturedAt = new Date().toISOString();
  meta.viewport = vp;
  meta.colorScheme = flags.dark ? "dark" : "light";
  meta.pageHeight = info.h;
  meta.nativeScroll = nativeScroll;
  meta.framePositions = positions;
  meta.fontFiles = Array.from(fontFiles).slice(0, 40);
  fs.writeFileSync(file("meta.json"), JSON.stringify(meta, null, 2));
  summary.files.push(`${name}-meta.json`);
  summary.title = meta.title;
  summary.fonts = meta.fontsByCharacters;
  summary.fontFiles = meta.fontFiles.map((u) => u.split("/").pop()).slice(0, 12);
  summary.tech = meta.tech ? Object.entries(meta.tech).filter(([, v]) => v === true).map(([k]) => k) : [];
  summary.canvases = meta.tech ? meta.tech.canvases : [];

  if (flags.full) {
    if (info.h <= 24000) {
      if (nativeScroll) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await settle(page, 500);
      }
      const f = file("full.jpg");
      await page.screenshot({ path: f, fullPage: true, type: "jpeg", quality: 62 }).catch((e) => (summary.fullError = String(e.message).split("\n")[0]));
      if (fs.existsSync(f)) summary.files.push(path.basename(f));
    } else summary.fullError = `page is ${info.h}px tall; full-page shot skipped`;
  }
  await context.close();
} catch (e) {
  summary.error = String(e.message || e);
  exitCode = e.blocked ? 2 : 1;
} finally {
  if (browser) await browser.close().catch(() => {});
  releaseSlot();
}

// contact sheet (frames tiled in reading order)
if (!flags["no-sheet"] && !summary.error) {
  const frames = summary.files.filter((f) => /-f\d+\.jpg$/.test(f));
  if (frames.length >= 2) {
    const cols = frames.length <= 6 ? 3 : frames.length <= 12 ? 4 : 5;
    const rows = Math.ceil(frames.length / cols);
    const tileW = flags.mobile ? 260 : 480;
    const sheet = file("sheet.jpg");
    const r = spawnSync(
      "ffmpeg",
      ["-y", "-loglevel", "error", "-framerate", "1", "-start_number", "1", "-i", file("f%02d.jpg"), "-vf", `scale=${tileW}:-2,tile=${cols}x${rows}:padding=6:margin=6:color=white`, "-frames:v", "1", "-q:v", "4", sheet],
      { encoding: "utf8" },
    );
    if (r.status === 0 && fs.existsSync(sheet)) summary.files.push(path.basename(sheet));
    else summary.sheetError = (r.stderr || r.error?.message || "ffmpeg failed").split("\n")[0];
  }
}

console.log(JSON.stringify(summary));
process.exit(exitCode);
