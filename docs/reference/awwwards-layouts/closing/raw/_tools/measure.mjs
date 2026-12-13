// measure.mjs <url> <outdir> [--sel "css||text=Heading@minH"] [--only] [--tag t] [--at y1,y2] [--wheel px] [--no-shots] [--mobile]
// Loads the page like scripts/research/capture.mjs, wheels to the bottom so reveals run, then reads computed
// styles of the chosen blocks (type, grids, gaps, radii, colours, media) into measure[-tag].json.
// --at: viewport screenshots at those document y positions (reached with wheel events, not jumps).
import { chromium } from "/home/siddhant/Desktop/greenlinebond/node_modules/playwright-core/index.mjs";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const url = args[0];
const out = path.resolve(args[1]);
const opt = (k, d) => { const i = args.indexOf("--" + k); return i > -1 ? args[i + 1] : d; };
const mobile = args.includes("--mobile");
const extraSel = opt("sel", "") ? opt("sel", "").split("||") : [];
const only = args.includes("--only");
const noShots = args.includes("--no-shots");
const atList = opt("at", "") ? opt("at", "").split(",").map(Number) : [];
const tag = opt("tag", "");
const wheelPx = Number(opt("wheel", 600));
fs.mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch({ executablePath: "/opt/google/chrome/chrome", headless: true, args: ["--disable-dev-shm-usage", "--hide-scrollbars", "--mute-audio", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"] });
const ctx = await browser.newContext(mobile ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "en-US" } : { viewport: { width: 1840, height: 1000 }, deviceScaleFactor: 1, locale: "en-US" });
const page = await ctx.newPage();
const vp = page.viewportSize();
await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 }).catch((e) => console.error("goto", e.message));
await sleep(6000);
async function dismiss() {
  await page.evaluate(() => {
    const re = /^(accept( all)?( cookies)?|allow( all)?( cookies)?|agree|i agree|got it|ok|okay|accept & close|accept and continue|alle akzeptieren|akzeptieren|tout accepter|accetta tutto|accepter|aceptar( todo)?)$/i;
    for (const el of document.querySelectorAll('button, [role="button"], a')) {
      const t = (el.innerText || "").trim();
      if (t.length < 28 && re.test(t)) { const r = el.getBoundingClientRect(); if (r.width && r.height) el.click(); }
    }
  }).catch(() => {});
}
async function goTo(y) {
  for (let pass = 0; pass < 4; pass++) {
    const cur = await page.evaluate(() => scrollY);
    const delta = y - cur;
    if (Math.abs(delta) < 8) return;
    const dir = Math.sign(delta); let left = Math.abs(delta);
    while (left > 0) { const st = Math.min(220, left); await page.mouse.wheel(0, dir * st); left -= st; await sleep(30); }
    await sleep(900);
    const after = await page.evaluate(() => scrollY);
    if (after === cur) { await page.evaluate((y) => window.scrollTo(0, y), y); await sleep(600); return; }
  }
}
await dismiss();
await sleep(800);
await page.mouse.move(vp.width / 2, vp.height / 2);
for (let i = 0; i < 600; i++) {
  const s = await page.evaluate(() => ({ y: scrollY, h: document.documentElement.scrollHeight, vh: innerHeight }));
  if (s.y + s.vh >= s.h - 4 && i > 3) break;
  await page.mouse.wheel(0, wheelPx);
  await sleep(120);
}
await sleep(2500);
await dismiss();

const data = await page.evaluate(({ extraSel, only }) => {
  const vw = innerWidth, sy = scrollY;
  const cs = (el) => getComputedStyle(el);
  const short = (s, n = 90) => (s || "").replace(/\s+/g, " ").trim().slice(0, n);
  const cls = (el) => (typeof el.className === "string" ? el.className : el.getAttribute("class") || "").slice(0, 120);
  const rectOf = (el) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.left), y: Math.round(r.top + sy), w: Math.round(r.width), h: Math.round(r.height) }; };
  const box = (el) => { const s = cs(el); return { tag: el.tagName.toLowerCase(), id: el.id || undefined, cls: cls(el), rect: rectOf(el), bg: s.backgroundColor, bgImage: s.backgroundImage !== "none" ? s.backgroundImage.slice(0, 300) : undefined, color: s.color, pad: `${s.paddingTop} ${s.paddingRight} ${s.paddingBottom} ${s.paddingLeft}`, position: s.position !== "static" ? s.position : undefined, radius: s.borderRadius !== "0px" ? s.borderRadius : undefined, text: short(el.innerText, 160) }; };
  const byText = (txt) => {
    const [t, minH] = txt.split("@");
    const cand = Array.from(document.querySelectorAll("body *")).filter((e) => (e.innerText || "").trim().toLowerCase().startsWith(t.toLowerCase()) && e.getBoundingClientRect().height > 0);
    let el = cand[cand.length - 1]; if (!el) return null;
    const mh = Number(minH || 300);
    while (el.parentElement && (el.getBoundingClientRect().width < vw * 0.85 || el.getBoundingClientRect().height < mh)) el = el.parentElement;
    return el;
  };
  const extraEls = [];
  for (const s of extraSel) { if (s.startsWith("text=")) { const e = byText(s.slice(5)); if (e) extraEls.push(e); } else document.querySelectorAll(s).forEach((e) => extraEls.push(e)); }
  const sections = Array.from(document.querySelectorAll("section, footer")).filter((e) => e.getBoundingClientRect().height > 100).map(box);
  const kw = only ? [] : Array.from(document.querySelectorAll("footer, form")).slice(0, 6);
  const detailEls = Array.from(new Set([...extraEls, ...kw]));
  const detail = detailEls.map((root) => {
    const d = box(root); const seen = new Set(); d.type = [];
    for (const el of root.querySelectorAll("h1,h2,h3,h4,h5,h6,p,a,button,span,li,label,input,textarea,select,small,strong,em,div")) {
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const own = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim().length > 1) || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
      if (!own) continue;
      const s = cs(el);
      const key = [el.tagName, s.fontFamily.split(",")[0], s.fontSize, s.fontWeight, s.color, s.textTransform].join("|");
      if (seen.has(key)) continue; seen.add(key);
      d.type.push({ tag: el.tagName.toLowerCase(), text: short(el.innerText || el.value || el.placeholder, 60), font: s.fontFamily.split(",")[0].replace(/"/g, ""), size: s.fontSize, weight: s.fontWeight, lh: s.lineHeight, ls: s.letterSpacing, tt: s.textTransform !== "none" ? s.textTransform : undefined, style: s.fontStyle !== "normal" ? s.fontStyle : undefined, color: s.color, rect: rectOf(el), ...(/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(el.tagName) ? { bg: s.backgroundColor, border: `${s.borderTopWidth} ${s.borderTopStyle} ${s.borderTopColor} / bottom ${s.borderBottomWidth} ${s.borderBottomColor}`, radius: s.borderRadius, pad: s.padding } : {}) });
      if (d.type.length > 45) break;
    }
    d.layout = [];
    for (const el of [root, ...root.querySelectorAll("*")]) {
      const s = cs(el);
      if ((s.display === "grid" || s.display === "flex") && el.children.length >= 2) {
        const r = el.getBoundingClientRect(); if (r.width < 150 || r.height < 30) continue;
        d.layout.push({ tag: el.tagName.toLowerCase(), cls: cls(el).slice(0, 60), display: s.display, cols: s.display === "grid" ? s.gridTemplateColumns : s.flexDirection, gap: `${s.rowGap} / ${s.columnGap}`, pad: s.padding, children: el.children.length, rect: rectOf(el), bg: s.backgroundColor !== "rgba(0, 0, 0, 0)" ? s.backgroundColor : undefined, bgImage: s.backgroundImage !== "none" ? s.backgroundImage.slice(0, 200) : undefined, radius: s.borderRadius !== "0px" ? s.borderRadius : undefined });
        if (d.layout.length > 25) break;
      }
    }
    d.media = Array.from(root.querySelectorAll("img,video,canvas,svg,picture,iframe")).filter((m) => { const r = m.getBoundingClientRect(); return r.width > 60 && r.height > 60; }).slice(0, 14).map((m) => { const s = cs(m); return { tag: m.tagName.toLowerCase(), src: (m.currentSrc || m.src || "").toString().slice(-80), rect: rectOf(m), fit: s.objectFit, radius: s.borderRadius !== "0px" ? s.borderRadius : undefined }; });
    d.radii = Array.from(root.querySelectorAll("*")).map((el) => cs(el).borderRadius).filter((r) => r !== "0px").reduce((a, r) => ((a[r] = (a[r] || 0) + 1), a), {});
    return d;
  });
  return { url: location.href, title: document.title, viewport: { w: innerWidth, h: innerHeight }, pageHeight: document.documentElement.scrollHeight, sections, detail };
}, { extraSel, only });

fs.writeFileSync(path.join(out, (mobile ? "measure-mobile" : "measure") + (tag ? "-" + tag : "") + ".json"), JSON.stringify(data, null, 1));
console.log(JSON.stringify({ title: data.title, pageHeight: data.pageHeight, sections: data.sections.length, detail: data.detail.length }));
for (const [i, s] of data.detail.entries()) console.log(`D${i}`, s.tag, s.rect.y, s.rect.h, s.cls.slice(0, 50), "|", s.text.slice(0, 60));
for (const y of atList) { await goTo(y); await sleep(1500); await page.screenshot({ path: path.join(out, `${mobile ? "m-" : ""}at-${y}.jpg`), type: "jpeg", quality: 84 }); }
if (!noShots) {
  for (const [i, d] of data.detail.entries()) {
    if (d.rect.h > 3000 || d.rect.h < 100) continue;
    await goTo(d.rect.y); await sleep(1200);
    await page.screenshot({ path: path.join(out, `${mobile ? "m-" : ""}el-${String(i).padStart(2, "0")}.jpg`), type: "jpeg", quality: 82 });
  }
  await goTo(await page.evaluate(() => document.documentElement.scrollHeight)); await sleep(1500);
  await page.screenshot({ path: path.join(out, `${mobile ? "m-" : ""}bottom.jpg`), type: "jpeg", quality: 82 });
}
await browser.close();
