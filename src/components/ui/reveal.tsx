"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { duration, ease, inViewOnce, reducedFade, staggerDelay, type EaseName } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type RevealProps = {
  children: ReactNode;
  /** Seconds. For groups, prefer `index` + `count` so the 0.6 s group cap applies. */
  delay?: number;
  /** Position in a group, for the item stagger (0.12 s, capped). */
  index?: number;
  count?: number;
  /** Rise distance in px (spec: 16 for copy and CTAs, 24 for columns and tubs). */
  y?: number;
  x?: number;
  ease?: EaseName;
  as?: "div" | "li" | "p" | "span" | "section" | "article";
  /** Controlled: play when true instead of on entering view. */
  play?: boolean;
  className?: string;
};

/**
 * Fades and rises its content once when its top crosses 82% of the viewport
 * (0.7 s ease.settle by default). Reduced motion: a 0.2 s opacity fade.
 * Server HTML is hidden ([data-reveal]); the failsafe in globals.css shows it without JS.
 */
export function Reveal({
  children,
  delay = 0,
  index,
  count,
  y = 16,
  x = 0,
  ease: easeName = "settle",
  as = "div",
  play,
  className,
}: RevealProps) {
  const reduce = usePrefersReducedMotion();
  const M = motion[as];
  const d = index !== undefined ? staggerDelay(index, count ?? index + 1, undefined, delay) : delay;
  const transition = reduce ? { ...reducedFade, delay: d } : { duration: duration.l, ease: ease[easeName], delay: d };
  const trigger =
    play === undefined
      ? { whileInView: "shown" as const, viewport: inViewOnce }
      : { animate: play ? ("shown" as const) : ("hidden" as const) };
  return (
    <M
      data-reveal
      className={className}
      initial="hidden"
      {...trigger}
      variants={{ hidden: { opacity: 0, x, y }, shown: { opacity: 1, x: 0, y: 0 } }}
      transition={transition}
    >
      {children}
    </M>
  );
}
