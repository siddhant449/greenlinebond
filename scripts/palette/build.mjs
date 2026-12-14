#!/usr/bin/env node
/**
 * Greenline Bond palette generator: a painter's value scale computed in OKLCH.
 *
 *   node scripts/palette/build.mjs            → writes src/app/palette.css and docs/design/palette.md
 *   node scripts/palette/build.mjs --check    → prints the contrast table only, exits 1 on a failed pair
 *
 * The rules (docs/design/palette.md explains them):
 * 1. Value: every ramp shares one lightness scale. The core runs 0.87 → 0.24 in seven equal steps of
 *    0.09 OKLab L (a Munsell-style value scale: equal steps look equally far apart); half-steps are
 *    added at both ends for paper (0.975, 0.945) and night grounds (0.205, 0.17, 0.135).
 * 2. Temperature: warm light, cool shadow. Each ramp's hue turns with its value: the neutral runs from
 *    a gold-warm paper (h 86) to a green-cool night (h 162); the green from yellow-green in the light
 *    (h 142) to blue-green in the dark (h 160); the gold from straw (h 88) to umber (h 72).
 * 3. Chroma: a sine arch over value, highest in the middle values and quiet at both ends (the way
 *    pigment saturates in the mid-tones), then clamped into the sRGB gamut.
 * 4. Contrast by value distance: body text ≥ 5 steps from its ground (WCAG ≥ 4.5:1), large type
 *    ≥ 4 steps (≥ 3:1 large), UI lines ≥ 3 steps (≥ 3:1). Every semantic pair is checked below.
 * 5. Proportion 60 / 30 / 10: neutral ground, green, gold-as-light.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const CHECK = process.argv.includes("--check");

/* ---------- colour maths (OKLCH → sRGB, WCAG contrast) ---------- */
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function oklchToLinearRgb(L, C, h) {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}
const inGamut = (rgb) => rgb.every((v) => v >= -1e-4 && v <= 1 + 1e-4);

/** Keep L and h, lower C until the colour fits sRGB (the perceptual way to clip). */
function fit(L, C, h) {
  if (inGamut(oklchToLinearRgb(L, C, h))) return C;
  let lo = 0, hi = C;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut(oklchToLinearRgb(L, mid, h))) lo = mid;
    else hi = mid;
  }
  return lo;
}

function hex(L, C, h) {
  const rgb = oklchToLinearRgb(L, C, h).map((v) => Math.round(Math.min(1, Math.max(0, toGamma(Math.min(1, Math.max(0, v))))) * 255));
  return "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
}

function hexToOklch(hx) {
  const [r, g, b] = [1, 3, 5].map((i) => toLinear(parseInt(hx.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363433989 * g + 0.0514347178 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(a, bb), ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360];
}

function luminance(hx) {
  const [r, g, b] = [1, 3, 5].map((i) => toLinear(parseInt(hx.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/* ---------- the value scale ---------- */
// Core: 200 → 900 in seven equal steps of 0.09. Half-steps at the paper and night ends.
const STEPS = [
  ["25", 0.99],
  ["50", 0.975],
  ["100", 0.945],
  ["200", 0.87],
  ["300", 0.78],
  ["400", 0.69],
  ["500", 0.6],
  ["600", 0.51],
  ["700", 0.42],
  ["800", 0.33],
  ["900", 0.24],
  ["925", 0.205],
  ["950", 0.17],
  ["975", 0.135],
];
const L_MAX = 0.99, L_MIN = 0.135;
const t = (L) => (L_MAX - L) / (L_MAX - L_MIN); // 0 at the lightest value, 1 at the darkest
const lerp = (a, b, k) => a + (b - a) * k;
const arch = (L, peak, bias = 0.5) => {
  // Sine arch over value: 0 at both ends, `peak` at L = bias. Power < 1 widens the shoulders.
  const k = L >= bias ? (L_MAX - L) / (L_MAX - bias) : (L - L_MIN) / (bias - L_MIN);
  return peak * Math.sin((Math.PI / 2) * Math.max(0, Math.min(1, k))) ** 0.75;
};

const RAMPS = {
  // Toned ground: warm paper in the light, night green in the dark. Low chroma, never grey.
  neutral: { hue: (L) => lerp(86, 162, t(L) ** 1.4), chroma: (L) => lerp(0.011, 0.02, t(L) ** 2) + arch(L, 0.007) },
  // The brand green: yellow-green lights, blue-green darks; saturated in the middle values.
  green: { hue: (L) => lerp(142, 160, t(L)), chroma: (L) => arch(L, 0.088, 0.46) + 0.012 },
  // Gold, only ever as light: straw lights, umber darks.
  gold: { hue: (L) => lerp(88, 72, t(L)), chroma: (L) => arch(L, 0.105, 0.68) + 0.01 },
  // Triadic partners of the brand green (h ≈ 155 ± 120), muted to the same painterly chroma.
  // Clay (terracotta, h ≈ 35): warm earth. Lights lean to apricot, shadows to oxide red.
  clay: { hue: (L) => lerp(52, 30, t(L)), chroma: (L) => arch(L, 0.1, 0.6) + 0.01 },
  // Indigo (Prussian, h ≈ 275): cool depth. Lights lean to sky slate, shadows to violet ink.
  indigo: { hue: (L) => lerp(250, 278, t(L)), chroma: (L) => arch(L, 0.075, 0.5) + 0.008 },
  // Raw umber (walnut, h ≈ 65): the wood itself, a low-chroma earth brown between gold and clay.
  umber: { hue: (L) => lerp(78, 52, t(L)), chroma: (L) => arch(L, 0.05, 0.5) + 0.012 },
};

/*
 * Chapters: an artist's palette, not one colour and a highlight. Each section is painted on one
 * pigment's ground and lit like a painting:
 *   ground    the local colour (60 %)
 *   surface   the half-tone, one value step off the ground (30 %)
 *   glow      the light source, a warm or self-coloured tint falling from the top right
 *   shade     where shadow pools (bottom left). On light grounds it is a pale, cool tint: light shadows,
 *             the way a painter shades white with blue rather than grey
 *   shadow    the deep tint used for depth and card shadows, never neutral black
 *   showcase  the one focal note (10 %): the ground's complement, or brass on the warm darks. Used for
 *             the italic phrase, the key figure, the bond line, a product's moment. One per screen.
 * Neighbouring chapters alternate warm / cool and light / dark; COMPOSITION gives the page's order.
 */
const ch = (ground, surface, ink, ink2, hairline, accentText, showcase, cta, ctaInk, glow, shade, shadow, glowA, shadeA) => {
  const s = (x) => x.split("-");
  return {
    roles: { ground: s(ground), surface: s(surface), ink: s(ink), "ink-2": s(ink2), hairline: s(hairline), "accent-text": s(accentText), showcase: s(showcase), cta: s(cta), "cta-ink": s(ctaInk), glow: s(glow), shade: s(shade), "shadow-tint": s(shadow) },
    glowA, shadeA,
  };
};
/* Dark theme only: umber and Prussian (L 0.205) and ochre (0.17) hung on a night wall of L 0.17 and fell to
 * near-identical browns and navies. `lift` raises their ground, surface and hairline together by that much
 * OKLab L, on their own ramp's hue and chroma (so the pigment shows), leaving ink, accents and buttons on
 * the ramp steps. Sage stays: lifted, it would meet viridian's value two canvases earlier. Every pair is
 * still checked below. */
const lift = (def, by) => ({ ...def, lift: by });
const LIFTED = ["ground", "surface", "hairline"];

//            ground          surface        ink            ink-2         hairline       accent-text  showcase      cta           cta-ink        glow          shade          shadow        glow% shade%
const CHAPTERS = {
  bone: {
    light: ch("neutral-50",  "neutral-100", "neutral-975", "neutral-700", "neutral-200", "gold-700",  "green-600",  "green-800",  "neutral-50",  "gold-100",   "indigo-100",  "indigo-900",  70, 55),
    dark:  ch("neutral-950", "neutral-925", "neutral-50",  "neutral-300", "neutral-800", "gold-300",  "green-300",  "green-300",  "neutral-975", "gold-900",   "indigo-975",  "neutral-975", 45, 70),
  },
  ochre: {
    light: ch("gold-50",     "gold-100",    "gold-975",    "gold-800",    "gold-200",    "clay-700",  "indigo-700", "gold-900",   "gold-50",     "clay-100",   "green-100",   "umber-900",   70, 50),
    dark:  lift(ch("gold-950",    "gold-925",    "gold-50",     "gold-200",    "gold-800",    "gold-300",  "indigo-300", "gold-200",   "gold-950",    "clay-900",   "green-975",   "umber-975",   55, 60), 0.05),
  },
  sage: {
    light: ch("green-50",    "green-100",   "green-975",   "green-800",   "green-200",   "green-700", "clay-600",   "green-800",  "green-50",    "gold-100",   "indigo-100",  "green-975",   70, 55),
    dark:  ch("green-950",   "green-925",   "green-50",    "green-200",   "green-800",   "gold-300",  "clay-300",   "green-300",  "green-975",   "gold-900",   "indigo-975",  "green-975",   45, 70),
  },
  viridian: {
    light: ch("green-800",   "green-700",   "neutral-25",  "green-200",   "green-600",   "gold-300",  "gold-200",   "neutral-25", "green-800",   "green-500",  "green-975",   "green-975",   45, 60),
    dark:  ch("green-900",   "green-800",   "neutral-25",  "green-200",   "green-700",   "gold-300",  "gold-200",   "green-200",  "green-900",   "green-600",  "indigo-975",  "green-975",   40, 65),
  },
  sienna: {
    light: ch("clay-700",    "clay-600",    "clay-25",     "clay-100",    "clay-500",    "gold-100",  "green-200",  "clay-25",    "clay-800",    "clay-400",   "umber-900",   "clay-975",    55, 60),
    dark:  ch("clay-800",    "clay-700",    "clay-25",     "clay-200",    "clay-600",    "gold-200",  "green-200",  "clay-100",   "clay-800",    "clay-500",   "indigo-950",  "clay-975",    45, 65),
  },
  prussian: {
    light: ch("indigo-900",  "indigo-800",  "indigo-25",   "indigo-200",  "indigo-700",  "gold-300",  "clay-300",   "indigo-25",  "indigo-900",  "indigo-500", "indigo-975",  "indigo-975",  45, 60),
    dark:  lift(ch("indigo-925",  "indigo-900",  "indigo-25",   "indigo-200",  "indigo-800",  "gold-300",  "clay-300",   "indigo-200", "indigo-925",  "indigo-600", "neutral-975", "indigo-975",  40, 65), 0.045),
  },
  umber: {
    light: ch("umber-900",   "umber-800",   "umber-25",    "umber-200",   "umber-700",   "gold-300",  "gold-200",   "umber-25",   "umber-900",   "gold-600",   "green-950",   "umber-975",   40, 60),
    dark:  lift(ch("umber-925",   "umber-900",   "umber-25",    "umber-200",   "umber-800",   "gold-300",  "gold-200",   "umber-200",  "umber-925",   "gold-700",   "green-975",   "umber-975",   35, 65), 0.045),
  },
  night: {
    light: ch("neutral-975", "neutral-950", "neutral-50",  "neutral-300", "neutral-800", "gold-300",  "gold-300",   "green-300",  "neutral-975", "green-700",  "indigo-950",  "neutral-975", 40, 60),
    dark:  ch("neutral-975", "neutral-950", "neutral-50",  "neutral-300", "neutral-800", "gold-300",  "gold-300",   "green-300",  "neutral-975", "green-700",  "indigo-950",  "neutral-975", 40, 60),
  },
};
/* The page as a composition: the chapter each section is painted on, in order. Light / dark and
 * warm / cool alternate; the warm dark sienna is saved for the close, the climax. */
const COMPOSITION = [
  ["hero", "night", "the 3D seam stage; showcase gold: Now the bond."],
  ["statement", "bone", "one sentence on paper; showcase viridian"],
  ["story", "umber", "walnut dark, the plant at work; showcase brass"],
  ["range", "bone", "the four tubs; each product's light from its own ramp (G3 clay, G6 indigo, G9 neutral, G11 gold)"],
  ["selector", "prussian", "cool dark; showcase clay (warm on cool)"],
  ["benefits", "ochre", "warm light; showcase indigo (its complement)"],
  ["numbers", "viridian", "the brand green as a field; showcase brass"],
  ["film", "night", "the plant on film"],
  ["how-to", "sage", "cool light; showcase clay (its complement)"],
  ["news", "bone", "quiet paper, dated list"],
  ["closing", "sienna", "the warm climax; showcase mint (its complement)"],
];
const CHAPTER_PAIRS = [
  ["ink", "ground", 7, "body"],
  ["ink-2", "ground", 4.5, "body"],
  ["ink", "surface", 4.5, "body on surface"],
  ["accent-text", "ground", 4.5, "label"],
  ["showcase", "ground", 3, "focal / large type"],
  ["cta-ink", "cta", 4.5, "button label"],
  ["cta", "ground", 3, "button shape"],
];

const ramp = {};
for (const [name, def] of Object.entries(RAMPS)) {
  ramp[name] = {};
  for (const [step, L] of STEPS) {
    const h = def.hue(L);
    const C = fit(L, def.chroma(L), h);
    ramp[name][step] = { L, C, h, hex: hex(L, C, h) };
  }
}

/* ---------- semantic roles, both themes ---------- */
const v = (r, s) => `var(--${r}-${s})`;
const H = (r, s) => ramp[r][s].hex;
/** A ramp step raised by `by` OKLab L, with the ramp's own hue and chroma at the new value. */
function lifted(r, s, by) {
  const L = ramp[r][s].L + by;
  const h = RAMPS[r].hue(L);
  const C = fit(L, RAMPS[r].chroma(L), h);
  return { L, C, h, hex: hex(L, C, h) };
}
/** A chapter role's colour (hex), honouring the chapter's dark lift. */
const roleHex = (T, role) => (T.lift && LIFTED.includes(role) ? lifted(...T.roles[role], T.lift).hex : H(...T.roles[role]));
/** A chapter role's CSS value: the ramp variable, or the lifted colour written out. */
const roleCss = (T, role) => {
  const [r, s] = T.roles[role];
  if (!(T.lift && LIFTED.includes(role))) return v(r, s);
  const c = lifted(r, s, T.lift);
  return `${c.hex}; /* ${r}-${s} lifted ${T.lift}: oklch(${c.L.toFixed(3)} ${c.C.toFixed(3)} ${c.h.toFixed(1)}) */`;
};

const THEMES = {
  light: {
    ground: ["neutral", "50"],
    surface: ["neutral", "100"],
    elevated: ["neutral", "25"],
    ink: ["neutral", "975"],
    "ink-2": ["neutral", "700"],
    hairline: ["neutral", "200"],
    control: ["neutral", "500"],
    brand: ["green", "800"],
    "brand-text": ["green", "700"],
    "brand-hover": ["green", "900"],
    cta: ["green", "800"],
    "cta-ink": ["neutral", "50"],
    "cta-hover": ["green", "900"],
    band: ["green", "800"],
    "band-ink": ["neutral", "25"],
    "band-ink-2": ["green", "200"],
    "band-label": ["gold", "300"],
    highlight: ["green", "600"],
    mint: ["green", "200"],
    accent: ["gold", "500"],
    "accent-text": ["gold", "700"],
    focus: ["green", "800"],
    stage: ["neutral", "975"],
    film: ["neutral", "975"],
  },
  dark: {
    ground: ["neutral", "950"],
    surface: ["neutral", "925"],
    elevated: ["neutral", "900"],
    ink: ["neutral", "50"],
    "ink-2": ["neutral", "300"],
    hairline: ["neutral", "800"],
    control: ["neutral", "600"],
    brand: ["green", "800"],
    "brand-text": ["green", "300"],
    "brand-hover": ["green", "200"],
    cta: ["green", "300"],
    "cta-ink": ["neutral", "975"],
    "cta-hover": ["green", "200"],
    band: ["green", "900"],
    "band-ink": ["neutral", "25"],
    "band-ink-2": ["green", "200"],
    "band-label": ["gold", "300"],
    highlight: ["green", "200"],
    mint: ["green", "200"],
    accent: ["gold", "400"],
    "accent-text": ["gold", "300"],
    focus: ["neutral", "50"],
    stage: ["neutral", "975"],
    film: ["neutral", "975"],
  },
};

/* Pairs that must hold. min = WCAG ratio; kind is for the report. */
const PAIRS = [
  ["ink", "ground", 7, "body"],
  ["ink", "surface", 7, "body"],
  ["ink", "elevated", 7, "body"],
  ["ink-2", "ground", 4.5, "body"],
  ["ink-2", "surface", 4.5, "body"],
  ["brand-text", "ground", 4.5, "body"],
  ["accent-text", "ground", 4.5, "small text"],
  ["highlight", "ground", 3, "large type"],
  ["cta-ink", "cta", 4.5, "button label"],
  ["band-ink", "band", 7, "body on band"],
  ["band-ink-2", "band", 4.5, "body on band"],
  ["band-label", "band", 4.5, "label on band"],
  ["control", "ground", 3, "UI line"],
  ["accent", "ground", 3, "UI mark"],
];

const report = [];
let failed = 0;
for (const [theme, roles] of Object.entries(THEMES)) {
  for (const [fg, bg, min, kind] of PAIRS) {
    const [rf, sf] = roles[fg];
    const [rb, sb] = roles[bg];
    const ratio = contrast(H(rf, sf), H(rb, sb));
    const steps = Math.abs(STEPS.findIndex((s) => s[0] === sf) - STEPS.findIndex((s) => s[0] === sb));
    const ok = ratio >= min;
    if (!ok) failed++;
    report.push({ theme, fg, bg, fgHex: H(rf, sf), bgHex: H(rb, sb), ratio, min, kind, ok, steps });
  }
}

for (const [chapter, themes] of Object.entries(CHAPTERS)) {
  for (const [theme, T] of Object.entries(themes)) {
    for (const [fg, bg, min, kind] of CHAPTER_PAIRS) {
      const fgHex = roleHex(T, fg);
      const bgHex = roleHex(T, bg);
      const ratio = contrast(fgHex, bgHex);
      const ok = ratio >= min;
      if (!ok) failed++;
      report.push({ theme: `${theme} · ${chapter}`, fg, bg, fgHex, bgHex, ratio, min, kind, ok, steps: "" });
    }
  }
}

/* ---------- output ---------- */
const brandRef = hexToOklch("#1f5233");
const goldRef = hexToOklch("#ab883a");

if (CHECK) {
  for (const r of report) console.log(`${r.ok ? "ok  " : "FAIL"} ${r.theme.padEnd(5)} ${r.fg.padEnd(12)} on ${r.bg.padEnd(9)} ${r.ratio.toFixed(2).padStart(5)} (min ${r.min}, ${r.kind})`);
  process.exit(failed ? 1 : 0);
}

const css = [];
css.push("/* GENERATED by scripts/palette/build.mjs. Do not edit by hand: change the generator and re-run it. */");
css.push("/* A painter's value scale in OKLCH: equal value steps, warm light and cool shadow, chroma arched over value. */");
css.push(":root {");
for (const [name, steps] of Object.entries(ramp)) {
  for (const [step, c] of Object.entries(steps)) {
    css.push(`  --${name}-${step}: ${c.hex}; /* oklch(${c.L.toFixed(3)} ${c.C.toFixed(3)} ${c.h.toFixed(1)}) */`);
  }
}
css.push("}");
for (const [theme, roles] of Object.entries(THEMES)) {
  css.push(theme === "light" ? ":root,\n[data-theme=\"light\"] {" : "[data-theme=\"dark\"] {");
  for (const [role, [r, s]] of Object.entries(roles)) css.push(`  --${role}: ${v(r, s)};`);
  css.push("}");
}
css.push("");
css.push("/* Chapters: one pigment ground per section (class chapter-<name>). They re-map the roles, so every");
css.push(" * primitive inside reads correctly; neighbouring sections alternate warm / cool and light / dark. */");
for (const [chapter, themes] of Object.entries(CHAPTERS)) {
  for (const [theme, T] of Object.entries(themes)) {
    const { roles, glowA, shadeA } = T;
    const sel = theme === "light" ? `.chapter-${chapter},\n[data-theme="light"] .chapter-${chapter}` : `[data-theme="dark"] .chapter-${chapter}`;
    css.push(`${sel} {`);
    for (const role of Object.keys(roles)) {
      const val = roleCss(T, role);
      css.push(`  --${role}: ${val}${val.endsWith("*/") ? "" : ";"}`);
    }
    css.push(`  --glow-a: ${glowA}%;`);
    css.push(`  --shade-a: ${shadeA}%;`);
    css.push("}");
  }
}
css.push(`/* Shared by every chapter: the derived roles and the painted light (glow top right, shade bottom left).
 * The chapter classes are named exactly: a [class*="chapter-"] match also caught .chapter-inner and
 * .chapter-head, painting them with an opaque ground that hid the light. */
${Object.keys(CHAPTERS).map((c) => `.chapter-${c}`).join(",\n")} {
  --highlight: var(--showcase);
  --brand-text: var(--showcase);
  --eyebrow: var(--accent-text);
  --marker: var(--showcase);
  --accent: var(--accent-text);
  --cta-hover: color-mix(in oklab, var(--cta) 86%, var(--ink));
  --control: color-mix(in oklab, var(--ink) 45%, var(--ground));
  --focus: var(--ink);
  --paint:
    radial-gradient(70% 90% at 100% 0%, color-mix(in oklab, var(--glow) var(--glow-a), transparent), transparent 68%),
    radial-gradient(80% 90% at 0% 100%, color-mix(in oklab, var(--shade) var(--shade-a), transparent), transparent 72%);
  --elev:
    0 1px 2px color-mix(in oklab, var(--shadow-tint) 10%, transparent),
    0 18px 40px -22px color-mix(in oklab, var(--shadow-tint) 38%, transparent),
    0 48px 90px -40px color-mix(in oklab, var(--shadow-tint) 45%, transparent);
  background-color: var(--ground);
  color: var(--ink);
}
/* Opt-in: paint the chapter's light onto its ground. */
.chapter-lit {
  background-image: var(--paint);
}`);
css.push("");
css.push("/* Tailwind utilities for every ramp step: bg-clay-700, text-indigo-200, border-umber-800 … */");
css.push("@theme inline {");
for (const name of Object.keys(ramp)) for (const [step] of STEPS) css.push(`  --color-${name}-${step}: var(--${name}-${step});`);
css.push("}");
const cssPath = resolve(root, "src/app/palette.css");
writeFileSync(cssPath, css.join("\n") + "\n");

const md = [];
md.push("# Palette: a painter's value scale (generated)");
md.push("");
md.push("Generated by `scripts/palette/build.mjs` (run `node scripts/palette/build.mjs`; `--check` prints the contrast table). Output: `src/app/palette.css`. The lead asked (2026-12-12) for colour \"by darker and lighter mathematical value\" with \"beautiful harmony and contrast, like a refined art painting\".");
md.push("");
md.push("## The rules");
md.push("");
md.push("1. **Value.** One lightness scale for every ramp, in OKLab L (perceptual). The core 200 → 900 runs in seven equal steps of 0.09, like the Munsell value scale painters use; half-steps at the ends give paper (25 / 50 / 100) and night grounds (925 / 950 / 975).");
md.push("2. **Temperature: warm light, cool shadow.** Each ramp's hue turns with its value. Neutral: gold-warm paper (h 86) to green-cool night (h 162). Green: yellow-green lights (h 142) to blue-green darks (h 160). Gold: straw (h 88) to umber (h 72).");
md.push("3. **Chroma arches over value**: strongest in the mid-tones, quiet at the ends, clipped into sRGB by lowering chroma only (value and hue never move).");
md.push("4. **Contrast by value distance.** Body text sits ≥ 5 steps from its ground, large type ≥ 4, UI lines ≥ 3; every pair below is checked against WCAG.");
md.push("5. **Proportion 60 / 30 / 10**: toned neutral ground, green, gold only as light (never a fill).");
md.push("7. **Chapters.** Each section is painted on one pigment ground (`chapter-bone | ochre | sage | viridian | sienna | prussian | umber | night`); neighbours alternate warm / cool and light / dark. Every chapter is contrast-checked in both themes below.");
md.push("6. **Harmony: a muted triad plus earths.** Clay (h ≈ 35) and indigo (h ≈ 275) sit 120° either side of the brand green (h ≈ 155). They are small accents (markers, data, one detail per section) and the product module's grounds: G3 orange → clay, G6 blue → indigo, G11 gold → gold, G9 black → neutral, so each product's backdrop is a tint from its own ramp.");
md.push("");
md.push(`Anchors: the logo green #1F5233 is oklch(${brandRef.map((x, i) => x.toFixed(i === 2 ? 1 : 3)).join(" ")}), the logo gold #AB883A is oklch(${goldRef.map((x, i) => x.toFixed(i === 2 ? 1 : 3)).join(" ")}). The logo keeps its own colours.`);
md.push("");
md.push("## Light, shade and the focal note");
md.push("");
md.push("Every chapter sets: **ground** (local colour, 60 %), **surface** (half-tone, 30 %), **glow** (the light source, top right), **shade** (where shadow pools, bottom left; on light grounds a pale cool tint, so light colours act as shadows), **shadow-tint** (deep tint for depth and card shadows, never neutral black) and **showcase** (one focal note, 10 %: the ground's complement, or brass on the warm darks; one per screen). `.chapter-lit` paints glow and shade onto the ground; `var(--elev)` is the chapter's tinted card shadow.");
md.push("");
md.push("## Composition (colour script)");
md.push("");
md.push("| section | chapter | note |");
md.push("|---|---|---|");
for (const [s, c, n] of COMPOSITION) md.push(`| ${s} | ${c} | ${n} |`);
md.push("");
md.push("## Ramps");
md.push("");
md.push("| step | L | neutral | green | gold | clay | indigo |");
md.push("|---|---|---|---|---|---|---|");
for (const [step, L] of STEPS) md.push(`| ${step} | ${L} | ${ramp.neutral[step].hex} | ${ramp.green[step].hex} | ${ramp.gold[step].hex} | ${ramp.clay[step].hex} | ${ramp.indigo[step].hex} |`);
md.push("");
md.push("## Semantic roles and contrast");
md.push("");
md.push("| theme | text | on | hex | ratio | needs | value steps |");
md.push("|---|---|---|---|---|---|---|");
for (const r of report) md.push(`| ${r.theme} | ${r.fg} | ${r.bg} | ${r.fgHex} on ${r.bgHex} | ${r.ratio.toFixed(2)} ${r.ok ? "" : "**FAIL**"} | ${r.min} (${r.kind}) | ${r.steps} |`);
const mdPath = resolve(root, "docs/design/palette.md");
mkdirSync(dirname(mdPath), { recursive: true });
writeFileSync(mdPath, md.join("\n") + "\n");

console.log(`wrote ${cssPath} and ${mdPath}; ${report.length - failed}/${report.length} pairs pass`);
console.log(`logo green oklch ${brandRef.map((x) => x.toFixed(3)).join(" ")}  vs green-800 ${ramp.green["800"].hex} oklch ${ramp.green["800"].L} ${ramp.green["800"].C.toFixed(3)} ${ramp.green["800"].h.toFixed(1)}`);
if (failed) process.exit(1);

/* ---------- preview page (public/research/palette/index.html) ---------- */
{
  const col = (name) => STEPS.map(([s]) => `<div class="sw" style="background:${ramp[name][s].hex};color:${ramp[name][s].L > 0.6 ? ramp.neutral["975"].hex : ramp.neutral["25"].hex}"><b>${name}-${s}</b><span>${ramp[name][s].hex}</span></div>`).join("");
  const scene = (theme) => {
    const r = THEMES[theme];
    const c = (role) => H(...r[role]);
    return `<section class="scene" style="background:${c("ground")};color:${c("ink")}">
      <p class="lab" style="color:${c("accent-text")}">${theme} theme · 60 / 30 / 10</p>
      <h2>First the board. <em style="background:linear-gradient(100deg,${H("gold", "500")},${H("gold", "200")} 50%,${H("gold", "400")});-webkit-background-clip:text;color:transparent">Now the bond.</em></h2>
      <p style="color:${c("ink-2")}">Body copy in ink-2 on the ground: five value steps apart. Every adhesive in the range is made for a named material.</p>
      <div class="row">
        <span class="btn" style="background:${c("cta")};color:${c("cta-ink")}">See the range</span>
        <span class="btn" style="border:1px solid ${c("control")};color:${c("ink")}">Become a dealer</span>
        <span style="color:${c("brand-text")}">Green that is read</span>
      </div>
      <div class="cards">
        <div style="background:${c("surface")}">surface</div>
        <div style="background:${c("elevated")};box-shadow:0 1px 0 ${c("hairline")}">elevated</div>
        <div style="background:${c("band")};color:${c("band-ink")}"><span style="color:${c("band-label")}">BAND LABEL</span><br/>Text on the green band<br/><span style="color:${c("band-ink-2")}">secondary on band</span></div>
        <div style="background:${c("stage")};color:${H("neutral", "50")}">stage / film</div>
      </div>
    </section>`;
  };
  const mixA = (hx, a) => hx + Math.round((a / 100) * 255).toString(16).padStart(2, "0");
  const paintBg = (T) => {
    const { glowA, shadeA } = T;
    const c = (k) => roleHex(T, k);
    return `radial-gradient(70% 90% at 100% 0%, ${mixA(c("glow"), glowA)}, transparent 68%), radial-gradient(80% 90% at 0% 100%, ${mixA(c("shade"), shadeA)}, transparent 72%), ${c("ground")}`;
  };
  const tile = (n, T) => {
    const c = (k) => roleHex(T, k);
    const sh = c("shadow-tint");
    return `<div class="ch" style="background:${paintBg(T)};color:${c("ink")}"><span class="lab" style="color:${c("accent-text")}">${n}</span><h3>Make every joint <em style="color:${c("showcase")}">strong.</em></h3><p style="color:${c("ink-2")}">Body copy, five value steps away.</p><span class="btn" style="background:${c("cta")};color:${c("cta-ink")}">Become a dealer</span><div class="sf" style="background:${c("surface")};box-shadow:0 1px 2px ${sh}1a,0 18px 40px -22px ${sh}61,0 48px 90px -40px ${sh}73">half-tone + shadow tint</div><div class="keys">${["glow", "shade", "shadow-tint", "showcase"].map((k) => `<span title="${k}" style="background:${c(k)}"></span>`).join("")}</div></div>`;
  };
  const html = `<!doctype html><meta charset="utf-8"><title>Greenline palette: value scale</title>
<style>body{margin:0;font:14px/1.4 system-ui,sans-serif;background:#888}h1{font:400 28px Georgia,serif;margin:24px 40px;color:#fff}
.ramps{display:grid;grid-template-columns:repeat(6,1fr);gap:16px;padding:0 40px}.sw{height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 14px}.sw span{opacity:.8;font-family:monospace}
.scenes{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:24px 40px 40px}.scene{padding:40px}.scene h2{font:300 44px/1.05 Georgia,serif;margin:12px 0}.scene em{font-style:italic}
.lab{font:12px monospace;text-transform:uppercase;letter-spacing:.08em}.row{display:flex;gap:16px;align-items:center;margin:20px 0}.btn{padding:12px 22px;border-radius:99px}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.cards div{height:110px;padding:12px;font-size:12px}.chapters{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;padding:0 40px 16px}.ch{padding:22px 18px;min-height:220px}.ch h3{font:300 24px/1.1 Georgia,serif;margin:10px 0}.ch p{font-size:12px}.ch .btn{display:inline-block;font-size:12px;padding:8px 14px;margin:6px 0 14px}.sf{font-size:11px;padding:14px 8px}.keys{display:flex;gap:4px;margin-top:14px}.keys span{width:18px;height:18px;border-radius:99px;box-shadow:0 0 0 1px #ffffff30}.script{display:grid;grid-template-columns:repeat(11,1fr);gap:0;margin:0 40px 16px}.beat{min-height:200px;padding:16px 12px;display:flex;flex-direction:column;gap:8px;font-size:11px}.beat b{font:400 20px Georgia,serif}.beat i{font-size:11px;line-height:1.35}</style>
<h1>An earth palette on one value scale: bone · viridian · ochre · sienna · Prussian · umber</h1>
<div class="ramps"><div>${col("neutral")}</div><div>${col("green")}</div><div>${col("gold")}</div><div>${col("clay")}</div><div>${col("indigo")}</div><div>${col("umber")}</div></div>
<div class="scenes">${scene("light")}${scene("dark")}</div>
<h1>Chapters: one pigment ground per section (light theme row, dark theme row)</h1>
${["light", "dark"].map((th) => `<div class="chapters">${Object.entries(CHAPTERS).map(([n, T]) => tile(n, T[th])).join("")}</div>`).join("")}
<h1>Colour script: the page in order (light theme, then dark)</h1>
${["light", "dark"].map((th) => `<div class="script">${COMPOSITION.map(([sec, chn, note]) => { const c = (k) => roleHex(CHAPTERS[chn][th], k); return `<div class="beat" style="background:${paintBg(CHAPTERS[chn][th])};color:${c("ink")}"><span class="lab" style="color:${c("accent-text")}">${sec}</span><b style="color:${c("showcase")}">${chn}</b><i style="color:${c("ink-2")}">${note}</i></div>`; }).join("")}</div>`).join("")}`;
  const out = resolve(root, "public/research/palette/index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}
