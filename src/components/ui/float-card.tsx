"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { duration, ease, inViewOnce, moves, reducedFade } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type FloatCardProps = {
  children: ReactNode;
  /**
   * The honest footnote under the card. `true` prints "Illustrative"; pass text for anything else
   * ("Illustrative example"). Use it on every card that shows a made-up state (System v2 rule 4).
   */
  footnote?: boolean | ReactNode;
  /**
   * view (default): arrives once when its top crosses 82% of the viewport, with the close move
   * (32 px, 0.7 s ease.join) and a fade. none: no entrance (the parent animates it, e.g. the hero's CSS).
   * Reduced motion: a 0.2 s fade.
   */
  entrance?: "view" | "none";
  /** Seconds before the entrance. */
  delay?: number;
  /** Which way it closes in from: from below (default) or from the right. */
  from?: "below" | "right";
  as?: "div" | "aside" | "article" | "figure" | "li";
  className?: string;
  /** Accessible name when the card is a landmark (aside). */
  "aria-label"?: string;
};

/**
 * An opt-in rounded card that floats over a ground or panel (System v2): radius 20, white in light / elevated green in dark, a soft layered shadow, and its
 * own token scope (--ink, --ink-2, --hairline, --brand-text, --cta), so primitives inside read
 * correctly on paper, band or stage. Inner rows: `float-card-row` (radius 16, hairline).
 * Cards never lift or scale on hover.
 */
export function FloatCard({
  children,
  footnote,
  entrance = "view",
  delay = 0,
  from = "below",
  as = "div",
  className,
  ...aria
}: FloatCardProps) {
  const reduce = usePrefersReducedMotion();
  const note = footnote === true ? "Illustrative" : footnote || null;
  const body = (
    <>
      {children}
      {note && <p className="float-card-note">{note}</p>}
    </>
  );

  if (entrance === "none") {
    const Tag = as;
    return (
      <Tag className={cn("float-card", className)} {...aria}>
        {body}
      </Tag>
    );
  }

  const M = motion[as];
  const d = moves.close.distance;
  const offset = from === "right" ? { x: d, y: 0 } : { x: 0, y: d };
  return (
    <M
      data-reveal
      className={cn("float-card", className)}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={inViewOnce}
      transition={
        reduce
          ? { ...reducedFade, delay }
          : {
              x: { duration: duration.l, ease: ease.join, delay },
              y: { duration: duration.l, ease: ease.join, delay },
              opacity: { duration: duration.m, ease: ease.ui, delay },
            }
      }
      {...aria}
    >
      {body}
    </M>
  );
}
