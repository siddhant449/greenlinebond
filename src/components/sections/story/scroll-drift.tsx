"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { scrubSpring } from "@/lib/motion";
import { useCompact } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * The touch alternate for the story collage's pointer drift (docs/design/mobile.md 3, interaction table):
 * on compact screens the small inset photo moves slower than the page, scroll-linked. Over the block's
 * pass through the screen it travels `range` px down against the scroll (linear progress, then
 * scrubSpring), so it trails the photo it sits on. The wrapper it measures is never transformed.
 * Desktop and landscape tablets keep the pointer drift (Floating); reduced motion: it sits still.
 */
export function ScrollDrift({ children, className, range = 72 }: { children: ReactNode; className?: string; range?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const compact = useCompact();
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, scrubSpring);
  const y = useTransform(p, [0, 1], [-range / 2, range / 2]);
  const live = compact && !reduced;
  return (
    <div ref={ref} className={className}>
      <motion.div className="size-full" style={{ y: live ? y : 0 }}>
        {children}
      </motion.div>
    </div>
  );
}
