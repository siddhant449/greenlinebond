"use client";

import { cn } from "@/lib/cn";
import { motion } from "motion/react";
import { duration, ease, inViewOnce, moves, reducedFade } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * "A joint takes / two sides." (direction 4.12, signature move 3, the close): the left half arrives
 * from the left, the right half from the right, and they meet over the last 32 px on 0.7 s ease.join,
 * the page's closing gesture (Northeast Tomato's objects entering from opposite edges).
 * Reduced motion: a 0.2 s opacity fade.
 */
export function CloseHeadline({ id, className }: { id: string; className?: string }) {
  const reduce = usePrefersReducedMotion();
  const d = moves.close.distance;
  const half = (from: number) => ({
    variants: reduce
      ? { hidden: { opacity: 0, x: 0 }, shown: { opacity: 1, x: 0 } }
      : { hidden: { opacity: 0, x: from }, shown: { opacity: 1, x: 0 } },
    transition: reduce
      ? reducedFade
      : { x: moves.close.transition, opacity: { duration: duration.m, ease: ease.settle } },
  });

  return (
    <motion.h2 id={id} className={cn("overflow-x-clip", className)} initial="hidden" whileInView="shown" viewport={inViewOnce}>
      <motion.span data-reveal className="block" {...half(-d)}>
        A joint takes
      </motion.span>
      <motion.span data-reveal className="block self-end text-right" {...half(d)}>
        <em className="text-highlight">two sides.</em>
      </motion.span>
    </motion.h2>
  );
}
