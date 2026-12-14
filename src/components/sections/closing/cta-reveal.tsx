"use client";

import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";
import { duration, ease, inViewOnce, reducedFade } from "@/lib/motion";
import { useCompact } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * The closing actions ("Become a dealer", the call button, the WhatsApp line): a 16 px rise and fade
 * on their own trigger, never waiting on the headline. Compact (phones, upright tablets): straight
 * away and short, 0.45 s ease.settle with no delay, so they are pressable within 0.6 s of arriving.
 * Wider screens keep their place after the headline and the sentence (0.28 s, then 0.7 s).
 * It plays when its top crosses 82 % of the screen, or as soon as the whole block is on screen (on a
 * one-screen canvas the actions can sit in the last 18 %). Reduced motion: a 0.2 s fade.
 */
export function CtaReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const compact = useCompact();
  const crossed = useInView(ref, inViewOnce);
  // 0.95, not "all": at fractional positions the ratio can stop a hair short of 1 and never fire.
  const whole = useInView(ref, { once: true, amount: 0.95 });
  const play = crossed || whole;
  const transition = reduce
    ? reducedFade
    : compact
      ? { duration: duration.m, ease: ease.settle }
      : { duration: duration.l, ease: ease.settle, delay: 0.28 };
  return (
    <motion.div
      ref={ref}
      data-reveal
      className={className}
      initial="hidden"
      animate={play ? "shown" : "hidden"}
      variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
