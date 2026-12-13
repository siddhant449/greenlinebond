"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { createContext, useContext, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { scrubSpring } from "@/lib/motion";
import { useMounted } from "@/lib/use-mounted";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Source: fancycomponents.dev "stacking-cards" by Khoa Phan (github.com/danielpetho/fancy), MIT
 * licence, copyright (c) Daniel Petho. Adapted for Greenline Bond:
 * - the stack's scroll progress is scrubbed through `scrubSpring` (no overshoot);
 * - each card is sticky a little lower than the last (`top` + index × `offset`), and as later cards
 *   cover it, it scales from 1 to 1 − (count − 1 − index) × `scaleStep` from the top edge, and dims to
 *   `dimTo` with a ground-coloured veil (`dimColor`); the last card never scales or dims;
 * - `onActive` reports which card is on top (for a sticky index beside the stack).
 * Server, no JS, before hydration and reduced motion: the cards still stack (that is plain sticky
 * scrolling) but nothing scales or dims.
 */

type Ctx = { progress: MotionValue<number>; count: number; scaleStep: number; dimTo: number; still: boolean };
const StackCtx = createContext<Ctx | null>(null);

export function StackingCards({
  count,
  scaleStep = 0.04,
  dimTo = 0.45,
  onActive,
  className,
  children,
}: {
  count: number;
  scaleStep?: number;
  dimTo?: number;
  onActive?: (index: number) => void;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = usePrefersReducedMotion();
  const mounted = useMounted();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, scrubSpring);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    onActive?.(Math.min(count - 1, Math.max(0, Math.floor(v * count))));
  });

  return (
    <StackCtx.Provider value={{ progress, count, scaleStep, dimTo, still: reduce || !mounted }}>
      <ol ref={ref} className={className}>
        {children}
      </ol>
    </StackCtx.Provider>
  );
}

export function StackingCardItem({
  index,
  top,
  offset = 14,
  dimColor = "var(--stage)",
  className,
  cardClassName,
  children,
}: {
  index: number;
  /** CSS length where the first card sticks. */
  top: string;
  /** Extra px per card, so the edges of covered cards show above the next. */
  offset?: number;
  dimColor?: string;
  className?: string;
  cardClassName?: string;
  children: ReactNode;
}) {
  const ctx = useContext(StackCtx);
  if (!ctx) throw new Error("StackingCardItem must be used inside StackingCards");
  const { progress, count, scaleStep, dimTo, still } = ctx;
  const last = index === count - 1;
  const range = [index / count, 1];
  const scale = useTransform(progress, range, [1, 1 - (count - 1 - index) * scaleStep], { clamp: true });
  const dim = useTransform(progress, range, [0, last ? 0 : dimTo], { clamp: true });

  return (
    <li className={cn("sticky", className)} style={{ top: `calc(${top} + ${index * offset}px)` } as CSSProperties}>
      <motion.div className={cn("relative origin-top", cardClassName)} style={still ? undefined : { scale }}>
        {children}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20"
          style={{ backgroundColor: dimColor, opacity: still ? 0 : dim }}
        />
      </motion.div>
    </li>
  );
}
