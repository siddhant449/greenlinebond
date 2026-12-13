"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { scrubSpring } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Magnetic pull for the two closing CTA buttons only (direction 2.8, Motion Primitives Magnetic:
 * intensity 0.2, range 80 px). Fine pointers only; off under reduced motion. The spring is the
 * scrub spring, which is overdamped, so the button follows and returns without overshoot.
 */
export function Magnetic({
  children,
  intensity = 0.2,
  range = 80,
  className,
}: {
  children: ReactNode;
  intensity?: number;
  range?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduce = usePrefersReducedMotion();
  const on = fine && !reduce;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, scrubSpring);
  const y = useSpring(my, scrubSpring);

  useEffect(() => {
    if (!on) {
      mx.set(0);
      my.set(0);
      return;
    }
    const move = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      // Within `range` of the button's edge, not its centre: wide pills would otherwise never pull.
      const ex = Math.max(0, Math.abs(dx) - r.width / 2);
      const ey = Math.max(0, Math.abs(dy) - r.height / 2);
      const near = Math.hypot(ex, ey) < range;
      mx.set(near ? dx * intensity : 0);
      my.set(near ? dy * intensity : 0);
    };
    const leave = () => {
      mx.set(0);
      my.set(0);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [on, intensity, range, mx, my]);

  return (
    <motion.span ref={ref} className={cn("inline-flex", className)} style={{ x, y }}>
      {children}
    </motion.span>
  );
}
