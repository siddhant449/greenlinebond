#!/usr/bin/env node
// shaders.mjs <url> --out <dir> --name <slug> [--dark] [--wait 9000] [--scroll]
// Records every WebGL shader source compiled by the page, and 2D-canvas gradients, at runtime.
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
const argv = process.argv.slice(2);
const flags = {}; const pos = [];
for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a.startsWith("--")) { const k = a.slice(2); if (["dark", "scroll"].includes(k)) flags[k] = true; else flags[k] = argv[++i]; } else pos.push(a); }
const url = pos[0]; const out = path.resolve(flags.out || "."); fs.mkdirSync(out, { recursive: true });
const name = flags.name || "site";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: "/opt/google/chrome/chrome", headless: true, args: ["--disable-dev-shm-usage", "--hide-scrollbars", "--mute-audio", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const ctx = await browser.newContext({ viewport: { width: 1840, height: 1000 }, colorScheme: flags.dark ? "dark" : "light" });
await ctx.addInitScript(() => {
  window.__shaders = []; window.__grads = []; window.__uniforms = {};
  const hook = (proto) => {
    if (!proto) return;
    const ss = proto.shaderSource;
    proto.shaderSource = function (sh, src) { try { if (!window.__shaders.includes(src)) window.__shaders.push(src); } catch (e) {} return ss.call(this, sh, src); };
    for (const fn of ["uniform3f", "uniform4f", "uniform3fv", "uniform4fv", "uniform1f"]) {
      const orig = proto[fn]; if (!orig) continue;
      proto[fn] = function (loc, ...v) { try { const k = fn + ":" + (loc && loc.__n || "?"); if (Object.keys(window.__uniforms).length < 400) window.__uniforms[k] = JSON.stringify(v.map((x) => (x && x.length ? Array.from(x).slice(0, 16) : x))).slice(0, 200); } catch (e) {} return orig.call(this, loc, ...v); };
    }
    const gul = proto.getUniformLocation;
    proto.getUniformLocation = function (p, n) { const l = gul.call(this, p, n); try { if (l) l.__n = n; } catch (e) {} return l; };
  };
  hook(window.WebGLRenderingContext && WebGLRenderingContext.prototype);
  hook(window.WebGL2RenderingContext && WebGL2RenderingContext.prototype);
  const C = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (C) {
    for (const fn of ["createRadialGradient", "createLinearGradient", "createConicGradient"]) {
      const o = C[fn]; if (!o) continue;
      C[fn] = function (...a) { const g = o.apply(this, a); const rec = { fn, args: a.map((x) => Math.round(x * 10) / 10), stops: [] }; if (window.__grads.length < 60) window.__grads.push(rec); const add = g.addColorStop.bind(g); g.addColorStop = (o2, c) => { rec.stops.push([o2, c]); return add(o2, c); }; return g; };
    }
  }
});
const page = await ctx.newPage();
const res = { url, name, dark: !!flags.dark };
try {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await sleep(Number(flags.wait || 9000));
  const snap = async () => Object.assign(res, await page.evaluate(() => ({ shaders: window.__shaders, grads: window.__grads, uniforms: window.__uniforms })));
  await snap(); fs.writeFileSync(path.join(out, `${name}${flags.dark ? "-dark" : ""}-shaders.json`), JSON.stringify(res, null, 1));
  if (flags.scroll) { for (let i = 0; i < 25; i++) { await page.mouse.wheel(0, 800); await sleep(300); } await sleep(1500); }
  Object.assign(res, await page.evaluate(() => ({ shaders: window.__shaders, grads: window.__grads, uniforms: window.__uniforms, canvases: [...document.querySelectorAll("canvas")].map((c) => { const r = c.getBoundingClientRect(); return { y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height), cls: String(c.className).slice(0, 60), parent: String(c.parentElement?.className || "").slice(0, 60) }; }) })));
} catch (e) { res.error = String(e); }
fs.writeFileSync(path.join(out, `${name}${flags.dark ? "-dark" : ""}-shaders.json`), JSON.stringify(res, null, 1));
console.log(JSON.stringify({ name, shaders: res.shaders?.length, grads: res.grads?.length, canvases: res.canvases?.length, error: res.error }));
await browser.close();
