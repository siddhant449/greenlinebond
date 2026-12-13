#!/usr/bin/env node
/**
 * motion.mjs: record how a site moves, not just how it looks.
 *
 *   node scripts/research/motion.mjs <url> --out <dir> [--name slug] [--load 8000] [--speed 900] [--no-menu] [--mobile]
 *
 * One run does, in order, while recording the screen:
 *   1. loads the page and holds for --load ms (preloader and entrance animation);
 *   2. scrolls to the bottom with real wheel events at about --speed px per second, pausing briefly
 *      every viewport and a half so reveals can finish;
 *   3. scrolls back to the top and hovers the main interactive elements (nav links, buttons, cards);
 *   4. opens the menu if it finds a menu button, then closes it.
 *
 * Output (in --out):
 *   <name>.mp4                 the whole recording, to watch
 *   <name>-intro-fast.jpg      first 2.4 s at 10 frames a second (entrance easing), reading order
 *   <name>-intro.jpg           first 9.6 s at 2.5 frames a second (whole load sequence)
 *   <name>-scroll-01..NN.jpg   the scroll-through, 2 frames a second, 24 frames a sheet
 *   <name>-hover.jpg           the hover pass, 4 frames a second
 *   <name>-menu.jpg            the menu opening, 8 frames a second (if a menu button was found)
 *   <name>-hover-N-a/b.jpg     each hovered element before and after
 *   <name>-motion.json         timeline of what happened when (seconds into the video), plus the
 *                              animation data read from the page: running animations and transitions,
 *                              easing curves and durations found in its CSS and JavaScript, GSAP tweens
 *                              and ScrollTriggers, smooth-scroll settings, custom cursor, hover changes
 *
 * Exit code 2 = blocked or failed to load. Shares the capture slot limit with capture.mjs.
 */
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const argv = process.argv.slice(2);
const flags = {};
const positional = [];
const BOOLEAN = new Set(["no-menu", "mobile"]);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith("--")) {
    const k = a.slice(2);
    if (BOOLEAN.has(k)) flags[k] = true;
    else flags[k] = argv[++i];
  } else positional.push(a);
}
const url = positional[0];
if (!url || !flags.out) {
  console.error("usage: node scripts/research/motion.mjs <url> --out <dir> [--name slug] [--load 8000] [--speed 900] [--no-menu] [--mobile]");
  process.exit(1);
}
const outDir = path.resolve(flags.out);
fs.mkdirSync(outDir, { recursive: true });
const name = flags.name || new URL(url).hostname.replace(/^www\./, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
const vp = flags.mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const loadMs = Number(flags.load ?? 8000);
const speed = Number(flags.speed ?? 900);
const file = (suffix) => path.join(outDir, `${name}-${suffix}`);
const tmp = path.join(ROOT, ".cache", "motion-tmp", `${name}-${process.pid}`);
fs.mkdirSync(tmp, { recursive: true });

// ---------- shared slot limiter (same directory as capture.mjs) ----------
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
    if (Date.now() - started > 25 * 60 * 1000) throw new Error("timed out waiting for a capture slot");
    await sleep(800);
  }
}
function cleanup() {
  if (beat) clearInterval(beat);
  if (slot) {
    try {
      fs.rmSync(slot, { recursive: true, force: true });
    } catch {}
    slot = null;
  }
  try {
    fs.rmSync(tmp, { recursive: true, force: true });
  } catch {}
}
process.on("exit", cleanup);
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => process.exit(130));

// ---------- in-page readers ----------
function readAnimations() {
  const label = (el) => {
    if (!el || !el.tagName) return "?";
    const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
    return `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}${cls ? `.${cls}` : ""}`.slice(0, 70);
  };
  const out = [];
  let list = [];
  try {
    list = document.getAnimations();
  } catch {}
  for (const a of list.slice(0, 160)) {
    try {
      const t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : {};
      const kf = a.effect && a.effect.getKeyframes ? a.effect.getKeyframes() : [];
      const props = Array.from(new Set(kf.flatMap((k) => Object.keys(k)).filter((k) => !["offset", "easing", "composite", "computedOffset"].includes(k)))).slice(0, 6);
      out.push({
        kind: a.constructor ? a.constructor.name : "Animation",
        name: a.animationName || a.transitionProperty || a.id || "",
        duration: typeof t.duration === "number" ? Math.round(t.duration) : t.duration,
        delay: Math.round(t.delay || 0),
        easing: (t.easing || "").slice(0, 60),
        iterations: t.iterations === Infinity ? "infinite" : t.iterations,
        target: label(a.effect && a.effect.target),
        properties: props,
      });
    } catch {}
  }
  return out;
}

function readRuntime() {
  const out = {};
  const label = (el) => {
    if (!el || !el.tagName) return typeof el === "string" ? el.slice(0, 60) : "?";
    const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
    return `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}${cls ? `.${cls}` : ""}`.slice(0, 70);
  };
  try {
    const g = window.gsap;
    if (g) {
      out.gsap = { version: g.version };
      const kids = g.globalTimeline.getChildren(true, true, false).slice(0, 400);
      const eases = {};
      const durations = {};
      let staggered = 0;
      const samples = [];
      for (const tw of kids) {
        const v = tw.vars || {};
        const ease = typeof v.ease === "string" ? v.ease : v.ease ? "custom-function" : "default(power1.out)";
        eases[ease] = (eases[ease] || 0) + 1;
        const d = typeof tw.duration === "function" ? Number(tw.duration().toFixed(2)) : null;
        if (d !== null) durations[d] = (durations[d] || 0) + 1;
        if (v.stagger) staggered++;
        if (samples.length < 25) {
          const targets = typeof tw.targets === "function" ? tw.targets() : [];
          samples.push({ target: label(targets[0]), targets: targets.length, duration: d, ease, delay: v.delay || 0, stagger: v.stagger && typeof v.stagger !== "object" ? v.stagger : v.stagger ? "object" : undefined, props: Object.keys(v).filter((k) => !["ease", "duration", "delay", "stagger", "scrollTrigger", "onComplete", "onUpdate", "onStart", "overwrite", "paused", "immediateRender", "lazy"].includes(k)).slice(0, 6) });
        }
      }
      out.gsap.tweens = kids.length;
      out.gsap.eases = Object.entries(eases).sort((a, b) => b[1] - a[1]).slice(0, 12);
      out.gsap.durations = Object.entries(durations).sort((a, b) => b[1] - a[1]).slice(0, 12);
      out.gsap.staggered = staggered;
      out.gsap.samples = samples;
      const ST = window.ScrollTrigger;
      if (ST && ST.getAll) {
        const all = ST.getAll();
        out.scrollTrigger = {
          count: all.length,
          pinned: all.filter((s) => s.pin).length,
          scrubbed: all.filter((s) => s.vars && s.vars.scrub).length,
          scrubValues: Array.from(new Set(all.map((s) => (s.vars ? String(s.vars.scrub) : "")).filter((s) => s && s !== "undefined" && s !== "false"))).slice(0, 8),
          samples: all.slice(0, 30).map((s) => ({ trigger: label(s.trigger), pin: !!s.pin, scrub: s.vars ? s.vars.scrub : undefined, start: Math.round(s.start), end: Math.round(s.end), length: Math.round(s.end - s.start) })),
        };
      }
    }
  } catch (e) {
    out.gsapError = String(e).slice(0, 120);
  }
  try {
    const l = window.lenis || window.__lenis || (window.Lenis && window.Lenis.instance);
    if (l && l.options) {
      const o = l.options;
      out.lenis = { lerp: o.lerp, duration: o.duration, wheelMultiplier: o.wheelMultiplier, smoothWheel: o.smoothWheel, syncTouch: o.syncTouch, orientation: o.orientation };
    } else if (document.documentElement.classList.contains("lenis")) out.lenis = { present: true, options: "not exposed on window" };
  } catch {}
  try {
    out.locomotive = !!document.querySelector("[data-scroll-container]");
    const cs = getComputedStyle(document.documentElement);
    out.scrollBehavior = cs.scrollBehavior;
    out.scrollSnap = Array.from(document.querySelectorAll("*")).slice(0, 3000).some((el) => getComputedStyle(el).scrollSnapType !== "none");
    out.stickyElements = Array.from(document.querySelectorAll("*")).slice(0, 6000).filter((el) => getComputedStyle(el).position === "sticky").length;
    out.blendModes = Array.from(new Set(Array.from(document.querySelectorAll("*")).slice(0, 6000).map((el) => getComputedStyle(el).mixBlendMode).filter((m) => m && m !== "normal")));
    out.viewTransitions = !!document.startViewTransition && Array.from(document.querySelectorAll("*")).slice(0, 4000).some((el) => getComputedStyle(el).viewTransitionName && getComputedStyle(el).viewTransitionName !== "none");
    out.willChangeCount = Array.from(document.querySelectorAll("*")).slice(0, 6000).filter((el) => getComputedStyle(el).willChange !== "auto").length;
    out.splitTextHint = document.querySelectorAll(".char, .word, .line, [class*='split'], [data-split], .split-line, .split-word").length;
  } catch {}
  return out;
}

function readCursor(point) {
  // a small fixed, non-interactive element sitting at the pointer is a custom cursor
  const hits = [];
  for (const el of Array.from(document.querySelectorAll("body *")).slice(0, 8000)) {
    const cs = getComputedStyle(el);
    if (cs.position !== "fixed" || cs.pointerEvents !== "none") continue;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.width > 260 || r.height < 4 || r.height > 260) continue;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    if (Math.abs(cx - point.x) < 90 && Math.abs(cy - point.y) < 90) {
      hits.push({ size: `${Math.round(r.width)}x${Math.round(r.height)}`, radius: cs.borderRadius, background: cs.backgroundColor, blend: cs.mixBlendMode, text: (el.innerText || "").trim().slice(0, 24), class: typeof el.className === "string" ? el.className.slice(0, 60) : "" });
    }
  }
  return { nativeCursor: getComputedStyle(document.body).cursor, custom: hits.slice(0, 3) };
}

function pickHoverTargets(max) {
  const seen = new Set();
  const out = [];
  const add = (el, kind) => {
    const r = el.getBoundingClientRect();
    if (r.width < 24 || r.height < 14 || r.top < 0 || r.bottom > innerHeight || r.left < 0 || r.right > innerWidth) return;
    const key = `${Math.round(r.left / 20)}-${Math.round(r.top / 20)}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ kind, text: (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 40), x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), box: { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) } });
  };
  const q = (sel, kind, n) => {
    let c = 0;
    for (const el of document.querySelectorAll(sel)) {
      if (c >= n || out.length >= max) break;
      const before = out.length;
      add(el, kind);
      if (out.length > before) c++;
    }
  };
  q("a[class*='btn'], a[class*='button'], a[class*='cta'], button[class*='btn'], button[class*='button'], main a[href] > span, [role='button']", "button", 3);
  q("header a, nav a", "nav-link", 3);
  q("main a[href] img, main a[href] picture, main article, main [class*='card']", "card", 3);
  q("main a[href]", "link", 2);
  return out.slice(0, max);
}

function styleAt(pt) {
  let el = document.elementFromPoint(pt.x, pt.y);
  const chain = [];
  for (let i = 0; el && i < 3; i++, el = el.parentElement) {
    const cs = getComputedStyle(el);
    chain.push({ tag: el.tagName.toLowerCase(), color: cs.color, background: cs.backgroundColor, transform: cs.transform, opacity: cs.opacity, borderRadius: cs.borderRadius, boxShadow: cs.boxShadow.slice(0, 80), letterSpacing: cs.letterSpacing, clipPath: cs.clipPath.slice(0, 60), filter: cs.filter.slice(0, 60), scale: cs.scale, transition: cs.transition.slice(0, 200), cursor: cs.cursor });
  }
  return chain;
}

// ---------- text mining of the page's CSS and JS for motion vocabulary ----------
const cssTexts = [];
const jsTexts = [];
let mined = 0;
const MINE_CAP = 14 * 1024 * 1024;
function tally(map, key) {
  map[key] = (map[key] || 0) + 1;
}
function mineMotion() {
  const css = { cubicBeziers: {}, namedEasings: {}, transitionDurations: {}, animationDurations: {}, keyframes: new Set(), linearEasing: 0, easeVariables: {} };
  for (const t of cssTexts) {
    for (const m of t.matchAll(/cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/g)) tally(css.cubicBeziers, `cubic-bezier(${[m[1], m[2], m[3], m[4]].map((n) => String(Number(n))).join(", ")})`);
    for (const m of t.matchAll(/transition(?:-timing-function)?\s*:[^;}]*?\b(ease-in-out|ease-out|ease-in|ease|linear)\b/g)) tally(css.namedEasings, m[1]);
    for (const m of t.matchAll(/transition(?:-duration)?\s*:[^;}]*?(\d*\.?\d+m?s)\b/g)) tally(css.transitionDurations, m[1]);
    for (const m of t.matchAll(/animation(?:-duration)?\s*:[^;}]*?(\d*\.?\d+m?s)\b/g)) tally(css.animationDurations, m[1]);
    for (const m of t.matchAll(/@keyframes\s+([\w-]+)/g)) css.keyframes.add(m[1]);
    css.linearEasing += (t.match(/linear\(\s*0/g) || []).length;
    for (const m of t.matchAll(/(--[\w-]*(?:ease|easing|bezier|duration|speed|timing)[\w-]*)\s*:\s*([^;}]{1,70})/gi)) if (Object.keys(css.easeVariables).length < 40) css.easeVariables[m[1]] = m[2].trim();
  }
  const js = { gsapEases: {}, bezierArrays: {}, durations: {}, staggers: {}, springs: 0, lerps: {}, libraries: {} };
  for (const t of jsTexts) {
    for (const m of t.matchAll(/ease\s*:\s*["'`]([a-zA-Z][\w.]*(?:\([^)"'`]{0,40}\))?)["'`]/g)) tally(js.gsapEases, m[1]);
    for (const m of t.matchAll(/ease\s*:\s*\[\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\]/g)) tally(js.bezierArrays, `[${[m[1], m[2], m[3], m[4]].map((n) => String(Number(n))).join(", ")}]`);
    for (const m of t.matchAll(/CustomEase\.create\(\s*["'`][\w-]+["'`]\s*,\s*["'`]([^"'`]{3,60})["'`]/g)) tally(js.bezierArrays, `CustomEase ${m[1]}`);
    for (const m of t.matchAll(/duration\s*:\s*(\d*\.?\d+)\s*[,}]/g)) tally(js.durations, m[1]);
    for (const m of t.matchAll(/stagger(?:Children)?\s*:\s*(\d*\.?\d+)\s*[,}]/g)) tally(js.staggers, m[1]);
    for (const m of t.matchAll(/lerp\s*:\s*(\d*\.?\d+)\s*[,}]/g)) tally(js.lerps, m[1]);
    js.springs += (t.match(/type\s*:\s*["'`]spring["'`]/g) || []).length + (t.match(/stiffness\s*:\s*\d/g) || []).length;
    for (const [lib, re] of Object.entries({ gsap: /GreenSock|gsap\.registerPlugin|ScrollTrigger/, lenis: /Lenis|lenis-smooth/, "motion (framer-motion)": /framer-motion|motion-dom|data-projection-id|useMotionValue/, three: /THREE\.|WebGLRenderer/, "locomotive-scroll": /LocomotiveScroll|locomotive-scroll/, barba: /barba\.init|@barba/, swup: /\bswup\b/i, splitText: /SplitText/, "split-type": /SplitType/, ogl: /\bogl\b|OGLRenderingContext/, pixi: /PIXI\.|pixi\.js/, lottie: /lottie|bodymovin/i, rive: /@rive-app|RiveCanvas/, theatre: /@theatre/, curtains: /curtainsjs|Curtains\(/ })) if (re.test(t)) js.libraries[lib] = true;
  }
  const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
  return {
    css: { cubicBeziers: top(css.cubicBeziers, 12), namedEasings: top(css.namedEasings, 6), transitionDurations: top(css.transitionDurations, 10), animationDurations: top(css.animationDurations, 10), keyframes: Array.from(css.keyframes).slice(0, 40), linearEasingFunctions: css.linearEasing, easeVariables: css.easeVariables },
    js: { easeNames: top(js.gsapEases, 14), bezierEases: top(js.bezierArrays, 10), durationsSeconds: top(js.durations, 12), staggers: top(js.staggers, 8), smoothScrollLerp: top(js.lerps, 4), springHints: js.springs, libraries: Object.keys(js.libraries) },
  };
}

// ---------- run ----------
let browser;
let exitCode = 0;
const timeline = [];
const result = { url, name, out: outDir, files: [] };
const frames = [];
let t0 = null;
const mark = (event, extra = {}) => timeline.push({ t: t0 === null ? 0 : Number((Date.now() / 1000 - t0).toFixed(2)), event, ...extra });

try {
  await acquireSlot();
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/opt/google/chrome/chrome",
    headless: true,
    args: ["--disable-dev-shm-usage", "--hide-scrollbars", "--mute-audio", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"],
  });
  const context = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: !!flags.mobile, hasTouch: !!flags.mobile, colorScheme: "light", reducedMotion: "no-preference", locale: "en-US" });
  const page = await context.newPage();
  page.on("response", async (res) => {
    try {
      if (mined > MINE_CAP) return;
      const type = res.request().resourceType();
      if (type !== "stylesheet" && type !== "script") return;
      const body = await res.text();
      mined += body.length;
      (type === "stylesheet" ? cssTexts : jsTexts).push(body);
    } catch {}
  });

  const cdp = await context.newCDPSession(page);
  let n = 0;
  cdp.on("Page.screencastFrame", (ev) => {
    try {
      const f = path.join(tmp, `f${String(n++).padStart(6, "0")}.jpg`);
      fs.writeFileSync(f, Buffer.from(ev.data, "base64"));
      frames.push({ f, t: ev.metadata.timestamp });
      if (t0 === null) t0 = ev.metadata.timestamp;
    } catch {}
    cdp.send("Page.screencastFrameAck", { sessionId: ev.sessionId }).catch(() => {});
  });
  const startCast = () => cdp.send("Page.startScreencast", { format: "jpeg", quality: 62, maxWidth: vp.width, maxHeight: vp.height, everyNthFrame: 2 }).catch(() => {});

  let response;
  try {
    response = await page.goto(url, { waitUntil: "commit", timeout: 60000 });
  } catch (e) {
    throw Object.assign(new Error(`navigation failed: ${String(e.message).split("\n")[0]}`), { blocked: true });
  }
  await startCast();
  const navAt = Date.now() / 1000;
  result.status = response ? response.status() : 0;
  if (result.status >= 400) throw Object.assign(new Error(`HTTP ${result.status}`), { blocked: true });
  // wait until the first frame arrives so the clock exists
  for (let i = 0; i < 40 && t0 === null; i++) await sleep(50);
  if (t0 === null) t0 = navAt;
  mark("recording-started");
  page.waitForLoadState("domcontentloaded", { timeout: 30000 }).then(() => mark("dom-content-loaded")).catch(() => {});
  page.waitForLoadState("load", { timeout: 40000 }).then(() => mark("window-load")).catch(() => {});

  const animSnapshots = {};
  await sleep(Math.min(1200, loadMs));
  animSnapshots["during-load"] = await page.evaluate(readAnimations).catch(() => []);
  await sleep(Math.max(0, loadMs - 1200));
  const title = await page.title().catch(() => "");
  result.title = title;
  if (/just a moment|attention required|access denied|are you a robot|verify you are human/i.test(title)) throw Object.assign(new Error(`challenge page: "${title}"`), { blocked: true });
  mark("load-hold-ended");
  animSnapshots["after-load"] = await page.evaluate(readAnimations).catch(() => []);
  await page.evaluate(() => {
    const re = /^(accept( all)?( cookies)?|allow( all)?( cookies)?|agree|i agree|got it|ok|okay|understood|accept & close|accept and continue)$/i;
    for (const el of document.querySelectorAll('button, [role="button"], a')) {
      const t = (el.innerText || "").trim();
      if (t.length < 28 && re.test(t) && el.getBoundingClientRect().width > 0) {
        el.click();
        return;
      }
    }
  }).catch(() => {});
  await sleep(400);

  const info = () => page.evaluate(() => ({ y: Math.round(window.scrollY), h: Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0), vh: window.innerHeight }));
  await page.mouse.move(Math.round(vp.width / 2), Math.round(vp.height / 2));
  let s = await info();
  const native = s.h > s.vh + 24;
  const distance = native ? s.h - s.vh : s.vh * 14;
  // keep the scroll pass between about 8 and 45 seconds
  const pxPerSec = Math.min(2200, Math.max(speed, distance / 45));
  const tick = 50;
  const step = Math.max(8, Math.round((pxPerSec * tick) / 1000));
  mark("scroll-started", { pageHeight: s.h, nativeScroll: native, pxPerSecond: Math.round(pxPerSec) });
  const scrollStart = Date.now() / 1000 - t0;
  let travelled = 0;
  let sincePause = 0;
  let midSnapshot = false;
  let stuck = 0;
  let lastY = -1;
  while (travelled < distance) {
    await page.mouse.wheel(0, step);
    travelled += step;
    sincePause += step;
    await sleep(tick);
    if (sincePause >= vp.height * 1.5) {
      sincePause = 0;
      await sleep(650);
      if (native) {
        const now = await info();
        if (now.y === lastY && ++stuck >= 3) break;
        if (now.y !== lastY) stuck = 0;
        lastY = now.y;
        if (now.y >= now.h - now.vh - 4) break;
        mark("scroll-position", { y: now.y });
      }
    }
    if (!midSnapshot && travelled > distance / 2) {
      midSnapshot = true;
      animSnapshots["mid-scroll"] = await page.evaluate(readAnimations).catch(() => []);
    }
  }
  await sleep(1200);
  s = await info();
  const scrollEnd = Date.now() / 1000 - t0;
  mark("scroll-ended", { y: s.y, pageHeight: s.h });
  result.pageHeight = s.h;
  const runtime = await page.evaluate(readRuntime).catch((e) => ({ error: String(e).slice(0, 120) }));

  // back to the top for the hover pass
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" })).catch(() => {});
  await page.mouse.wheel(0, -400);
  await sleep(1500);
  mark("back-at-top");
  const hoverStart = Date.now() / 1000 - t0;
  const hovers = [];
  let cursor = null;
  const targets = await page.evaluate(pickHoverTargets, 8).catch(() => []);
  for (let i = 0; i < targets.length; i++) {
    const tg = targets[i];
    try {
      await page.mouse.move(Math.max(5, tg.x - 160), Math.max(5, tg.y - 90), { steps: 6 });
      await sleep(250);
      const before = await page.evaluate(styleAt, { x: tg.x, y: tg.y });
      const pad = 70;
      const clip = { x: Math.max(0, tg.box.x - pad), y: Math.max(0, tg.box.y - pad), width: Math.min(vp.width - Math.max(0, tg.box.x - pad), tg.box.w + pad * 2), height: Math.min(vp.height - Math.max(0, tg.box.y - pad), tg.box.h + pad * 2) };
      await page.screenshot({ path: file(`hover-${i + 1}-a.jpg`), type: "jpeg", quality: 78, clip }).catch(() => {});
      mark("hover", { target: `${tg.kind}: ${tg.text}` });
      await page.mouse.move(tg.x, tg.y, { steps: 10 });
      await sleep(700);
      const after = await page.evaluate(styleAt, { x: tg.x, y: tg.y });
      await page.screenshot({ path: file(`hover-${i + 1}-b.jpg`), type: "jpeg", quality: 78, clip }).catch(() => {});
      if (!cursor) cursor = await page.evaluate(readCursor, { x: tg.x, y: tg.y }).catch(() => null);
      const changed = {};
      for (let d = 0; d < Math.min(before.length, after.length); d++) {
        for (const k of Object.keys(before[d])) {
          if (k === "transition" || k === "tag") continue;
          if (before[d][k] !== after[d][k]) changed[`${after[d].tag}${d ? `(^${d})` : ""}.${k}`] = `${before[d][k]} -> ${after[d][k]}`;
        }
      }
      hovers.push({ n: i + 1, kind: tg.kind, text: tg.text, changed, transition: after[0] ? after[0].transition : "", cursor: after[0] ? after[0].cursor : "" });
      result.files.push(`${name}-hover-${i + 1}-a.jpg`, `${name}-hover-${i + 1}-b.jpg`);
    } catch {}
  }
  const hoverEnd = Date.now() / 1000 - t0;
  await page.mouse.move(Math.round(vp.width / 2), Math.round(vp.height * 0.6), { steps: 8 });
  await sleep(400);

  // menu
  let menu = null;
  let menuStart = null;
  if (!flags["no-menu"]) {
    try {
      const pt = await page.evaluate(() => {
        const cands = Array.from(document.querySelectorAll("header button, nav button, [class*='menu'] button, button[class*='menu'], button[aria-label*='enu'], [class*='burger'], [class*='hamburger'], a[class*='menu-btn'], [aria-controls*='menu']"));
        for (const el of cands) {
          const r = el.getBoundingClientRect();
          const text = (el.innerText || el.getAttribute("aria-label") || "").trim();
          if (r.width > 12 && r.height > 12 && r.top < 160 && r.top >= 0 && (/menu|nav|open/i.test(text + el.className) || text === "")) return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), text: text.slice(0, 30) };
        }
        return null;
      });
      if (pt) {
        await page.mouse.move(pt.x, pt.y, { steps: 8 });
        await sleep(300);
        menuStart = Date.now() / 1000 - t0;
        mark("menu-click", { label: pt.text });
        await page.mouse.click(pt.x, pt.y);
        await sleep(2200);
        await page.screenshot({ path: file("menu-open.jpg"), type: "jpeg", quality: 74 }).catch(() => {});
        result.files.push(`${name}-menu-open.jpg`);
        menu = { label: pt.text, animations: await page.evaluate(readAnimations).catch(() => []) };
        await page.keyboard.press("Escape").catch(() => {});
        await sleep(500);
        await page.mouse.click(pt.x, pt.y).catch(() => {});
        await sleep(1400);
        mark("menu-closed");
      }
    } catch {}
  }
  await sleep(300);
  await cdp.send("Page.stopScreencast").catch(() => {});
  const end = frames.length ? frames[frames.length - 1].t - t0 : 0;

  const mine = mineMotion();
  const summarise = (list) => {
    const eas = {};
    const dur = {};
    for (const a of list) {
      if (a.easing) eas[a.easing] = (eas[a.easing] || 0) + 1;
      if (typeof a.duration === "number") dur[a.duration] = (dur[a.duration] || 0) + 1;
    }
    const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 8);
    return { count: list.length, infinite: list.filter((a) => a.iterations === "infinite").length, easings: top(eas), durationsMs: top(dur), samples: list.slice(0, 14) };
  };
  const motion = {
    url,
    finalUrl: page.url(),
    title,
    capturedAt: new Date().toISOString(),
    viewport: vp,
    video: { file: `${name}.mp4`, seconds: Number(end.toFixed(1)), frames: frames.length },
    phases: { load: [0, Number(scrollStart.toFixed(1))], scroll: [Number(scrollStart.toFixed(1)), Number(scrollEnd.toFixed(1))], hover: [Number(hoverStart.toFixed(1)), Number(hoverEnd.toFixed(1))], menu: menuStart ? [Number(menuStart.toFixed(1)), Number(end.toFixed(1))] : null },
    timeline,
    runningAnimations: Object.fromEntries(Object.entries(animSnapshots).map(([k, v]) => [k, summarise(v)])),
    runtime,
    cursor,
    hovers,
    menu: menu ? { label: menu.label, animations: summarise(menu.animations) } : null,
    vocabulary: mine,
  };
  fs.writeFileSync(file("motion.json"), JSON.stringify(motion, null, 2));
  result.files.push(`${name}-motion.json`);
  result.phases = motion.phases;
  result.seconds = motion.video.seconds;
  result.libraries = mine.js.libraries;
  result.topEases = [...mine.js.easeNames.slice(0, 4), ...mine.js.bezierEases.slice(0, 3), ...mine.css.cubicBeziers.slice(0, 3)].map((e) => `${e[0]} x${e[1]}`);
  result.smoothScroll = runtime.lenis || (runtime.locomotive ? "locomotive" : null);
  result.scrollTrigger = runtime.scrollTrigger ? { count: runtime.scrollTrigger.count, pinned: runtime.scrollTrigger.pinned, scrubbed: runtime.scrollTrigger.scrubbed } : null;
  result.customCursor = cursor && cursor.custom.length ? cursor.custom[0] : null;
  await context.close();
} catch (e) {
  result.error = String(e.message || e);
  exitCode = e.blocked ? 2 : 1;
} finally {
  if (browser) await browser.close().catch(() => {});
}

// ---------- video and filmstrips ----------
if (!result.error && frames.length > 10) {
  const list = [];
  for (let i = 0; i < frames.length; i++) {
    const next = i + 1 < frames.length ? frames[i + 1].t : frames[i].t + 0.2;
    list.push(`file '${frames[i].f}'`, `duration ${Math.max(0.001, next - frames[i].t).toFixed(4)}`);
  }
  list.push(`file '${frames[frames.length - 1].f}'`);
  const listFile = path.join(tmp, "list.txt");
  fs.writeFileSync(listFile, list.join("\n"));
  const mp4 = path.join(outDir, `${name}.mp4`);
  const even = `scale=${vp.width % 2 ? vp.width - 1 : vp.width}:-2`;
  let enc = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", listFile, "-vf", `fps=30,${even},format=yuv420p`, "-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-movflags", "+faststart", mp4], { encoding: "utf8" });
  if (enc.status !== 0) enc = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", listFile, "-vf", `fps=30,${even},format=yuv420p`, "-q:v", "6", mp4], { encoding: "utf8" });
  if (enc.status === 0 && fs.existsSync(mp4)) {
    result.files.push(`${name}.mp4`);
    result.videoMB = Number((fs.statSync(mp4).size / 1048576).toFixed(1));
    const tileW = flags.mobile ? 200 : 400;
    const cols = flags.mobile ? 8 : 6;
    const strip = (suffix, from, length, fps, rows = 4) => {
      if (length <= 0.2) return;
      const out = file(suffix);
      const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(Math.max(0, from)), "-t", String(length), "-i", mp4, "-vf", `fps=${fps},scale=${tileW}:-2,tile=${cols}x${rows}:padding=4:margin=4:color=white`, "-frames:v", "1", "-q:v", "4", out], { encoding: "utf8" });
      if (r.status === 0 && fs.existsSync(out)) result.files.push(path.basename(out));
    };
    const per = cols * 4;
    strip("intro-fast.jpg", 0, per / 10, 10);
    strip("intro.jpg", 0, per / 2.5, 2.5);
    const [sa, sb] = result.phases.scroll;
    let k = 1;
    for (let t = sa; t < sb && k <= 6; t += per / 2, k++) strip(`scroll-${String(k).padStart(2, "0")}.jpg`, t, Math.min(per / 2, sb - t + 0.5), 2);
    const [ha, hb] = result.phases.hover;
    strip("hover.jpg", ha, Math.min(per / 4, hb - ha + 0.5), 4);
    if (result.phases.menu) strip("menu.jpg", result.phases.menu[0], per / 8, 8);
  } else result.videoError = (enc.stderr || "ffmpeg failed").split("\n")[0];
} else if (!result.error) result.videoError = `only ${frames.length} frames recorded`;

cleanup();
console.log(JSON.stringify(result));
process.exit(exitCode);
