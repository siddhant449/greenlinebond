/**
 * The merged motion spec (docs/design/direction.md 2.7) as typed constants.
 * CSS mirrors these as --ease-*, --dur-* and --stagger-* in globals.css; keep the two in step.
 *
 * Rules: every animation uses a named easing and duration from here. No bounce outside
 * `ease.seat`, which is used at most once per screen. The object is scrubbed; the words
 * that explain it play once. Continuous idle loops belong in CSS, not Motion.
 */
import type { LenisOptions } from "lenis";
import type { Transition } from "motion/react";

export type Bezier = readonly [number, number, number, number];

export const ease = {
  /** Default out for text: lines, words, labels, fades, hovers that move. */
  settle: [0.165, 0.84, 0.44, 1],
  /** Things that land and hold: image reveals, cards laminating, panels, the poster. */
  set: [0.5, 0, 0, 1],
  /** Headlines rising from masks, the footer wordmark, the intro word. */
  arrive: [0.16, 1, 0.3, 1],
  /** Surfaces and closings: the second board, menu sheet, theme wipe, header collapse, intro split. */
  join: [0.76, 0, 0.24, 1],
  /** Colour, underline and hover state changes. */
  ui: [0.4, 0, 0.2, 1],
  /** Anything leaving: menu closing, toasts, the intro word lifting. */
  exit: [0.4, 0, 1, 1],
  /** The only overshoot. At most once per screen (selector chip seating, form tick). Never WebGL or headlines. */
  seat: [0.34, 1.15, 0.64, 1],
} as const satisfies Record<string, Bezier>;

export type EaseName = keyof typeof ease;

/** Seconds. No played-once animation runs longer than xl (the intro, 1.6 s, is the one exception). */
export const duration = {
  xs: 0.2,
  s: 0.3,
  m: 0.45,
  l: 0.7,
  xl: 1.2,
  intro: 1.6,
} as const;

/**
 * Seconds. Continuous idle loops (CSS only, never Motion): the gradient drift on panels
 * (`grad-drift`), the LiveDot ping, the running ProgressTick. Mirrored as --dur-drift, --dur-live,
 * --dur-tick. All stop under reduced motion.
 */
export const idle = {
  drift: 48,
  live: 2.4,
  tick: 6,
} as const;

/** Seconds between members of a group. */
export const stagger = {
  char: 0.03,
  word: 0.05,
  line: 0.08,
  item: 0.12,
} as const;

/** A group never takes longer than this to start its last member. */
export const MAX_GROUP_START = 0.6;

/**
 * The stagger step for a group of `count`, capped so the last member starts by 0.6 s.
 * staggerStep(20, stagger.char) → 0.03; staggerStep(40, stagger.char) → 0.0154.
 */
export function staggerStep(count: number, step: number = stagger.item) {
  if (count <= 1) return step;
  return Math.min(step, MAX_GROUP_START / (count - 1));
}

/** Delay of member `index` in a group of `count`. */
export function staggerDelay(index: number, count: number, step: number = stagger.item, base = 0) {
  return base + index * staggerStep(count, step);
}

/** All scroll-linked values: linear progress, then this spring (about 0.6–1 s of lag). */
export const scrubSpring = { stiffness: 100, damping: 30, restDelta: 0.0005 } as const;

/**
 * The hero's stage and the statement's ink follow the scroll closer (about 0.13 s behind; scrubSpring
 * is about 0.3): on a touch screen nothing else smooths the scroll, and more than that reads as a slow
 * page. Critically damped.
 */
export const stageSpring = { stiffness: 260, damping: 34, restDelta: 0.0005 } as const;

/**
 * Something that stands in for the pointer (the film's PLAY disc, shown with the cursor hidden):
 * close behind it, about 0.35 s of lag, and never past it. Critically damped or more
 * (damping ≥ 2√stiffness, here 36 ≥ 34.6), so it cannot overshoot. Pictures that only travel with
 * the pointer (the news preview, the wordmark light) keep the slower scrubSpring.
 */
export const followSpring = { stiffness: 300, damping: 36, restDelta: 0.0005 } as const;

/** Played-once trigger: when the element's top crosses 82% of the viewport. */
export const inViewOnce = { once: true, margin: "0px 0px -18% 0px" } as const;

/**
 * Lenis, driven from Motion's frame loop (see components/providers/smooth-scroll.tsx).
 * Anchor offset: the spec's -72 px comes from `html { scroll-padding-top: var(--header-h) }`
 * (72 desktop, 60 phones), which Lenis adds itself and native scroll uses under reduced motion.
 * Passing `offset: -72` as well would double it.
 */
export const lenisOptions = {
  lerp: 0.1,
  smoothWheel: true,
  syncTouch: false,
  wheelMultiplier: 1,
  autoRaf: false,
  anchors: true,
} as const satisfies LenisOptions;

/** A Motion transition from the named scale. */
export function tr(dur: keyof typeof duration, easeName: EaseName = "settle", delay = 0): Transition {
  return { duration: duration[dur], ease: ease[easeName], delay };
}

/** Under prefers-reduced-motion every reveal becomes this: a 0.2 s opacity fade. */
export const reducedFade: Transition = { duration: duration.xs, ease: ease.ui };

/** CSS string for an easing, e.g. for WAAPI or inline styles. */
export function cssEase(name: EaseName) {
  return `cubic-bezier(${ease[name].join(", ")})`;
}

/** The five signature moves (direction 2.7). Reuse these, invent nothing else. */
export const moves = {
  /** 1. Lines rise 110% from an overflow-clip line box. */
  maskRise: { from: "110%", transition: tr("l", "arrive"), lineStagger: stagger.line },
  /** 2. A 1 px hairline draws left to right, then the label row fades in. */
  ruleDraw: { transition: tr("l", "settle"), labelTransition: tr("s", "settle") },
  /** 3. Two parts slide toward each other the last 24–48 px and meet. FloatCard arrives with it. */
  close: { distance: 32, transition: tr("l", "join") },
  /** 4. Words ink in from 18% to 100% opacity in reading order as scroll passes. */
  inkIn: { from: 0.18, fromDark: 0.22 },
  /** 5. clip-path inset(12% 0 12% 0) → inset(0) with the image scaling 1.08 → 1. */
  imageReveal: {
    clipFrom: "inset(12% 0% 12% 0%)",
    clipTo: "inset(0% 0% 0% 0%)",
    scaleFrom: 1.08,
    transition: tr("xl", "settle"),
  },
} as const;
