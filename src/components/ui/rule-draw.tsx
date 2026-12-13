"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { inViewOnce, moves, reducedFade } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Signature move 2, standalone: a 1 px --hairline draws left to right (scaleX 0 → 1, origin left,
 * 0.7 s ease.settle). Use `tone="ink"` for a rule in --ink (card hover rules), "accent" for the gold mark.
 */
export function RuleDraw({
  className,
  delay = 0,
  tone = "hairline",
  play,
}: {
  className?: string;
  delay?: number;
  tone?: "hairline" | "ink" | "accent";
  play?: boolean;
}) {
  const reduce = usePrefersReducedMotion();
  const bg = tone === "ink" ? "bg-ink" : tone === "accent" ? "bg-accent" : "bg-hairline";
  const trigger =
    play === undefined
      ? { whileInView: "shown" as const, viewport: inViewOnce }
      : { animate: play ? ("shown" as const) : ("hidden" as const) };
  return (
    <motion.div
      aria-hidden
      data-reveal
      className={cn("h-px w-full origin-left", bg, className)}
      initial="hidden"
      {...trigger}
      variants={
        reduce
          ? { hidden: { opacity: 0, scaleX: 1 }, shown: { opacity: 1, scaleX: 1 } }
          : { hidden: { scaleX: 0 }, shown: { scaleX: 1 } }
      }
      transition={reduce ? { ...reducedFade, delay } : { ...moves.ruleDraw.transition, delay }}
    />
  );
}
