"use client";

import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";
import { duration, ease, inViewOnce, reducedFade } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * The bond times' entrance: Reveal's rise (16 px, 0.7 s ease.settle; reduced motion a 0.2 s fade),
 * played when its top crosses 82 % of the screen as usual, or as soon as the whole row is on screen.
 * The chapter is exactly one screen and the panels fill it, so the row sits in the last 18 % of the
 * screen when the chapter is framed; the usual trigger alone would leave it hidden there.
 */
export function TimesReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const crossed = useInView(ref, inViewOnce);
  // 0.95, not "all": at fractional positions the ratio can stop a hair short of 1 and never fire.
  const whole = useInView(ref, { once: true, amount: 0.95 });
  const play = crossed || whole;
  return (
    <motion.div
      ref={ref}
      data-reveal
      className={className}
      initial="hidden"
      animate={play ? "shown" : "hidden"}
      variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } }}
      transition={reduce ? reducedFade : { duration: duration.l, ease: ease.settle }}
    >
      {children}
    </motion.div>
  );
}
