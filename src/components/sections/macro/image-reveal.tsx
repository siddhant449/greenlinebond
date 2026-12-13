"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { inViewOnce, moves, reducedFade } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Signature move 5, the image reveal, played once: the frame opens from inset(12% 0 12% 0) to inset(0)
 * while the still inside settles from 1.08 to 1 (1.2 s ease.settle), when the frame's top crosses 82%.
 * Reduced motion: a 0.2 s opacity fade. No JS: [data-reveal] shows it open.
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
  play,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Controlled: open when true instead of on entering view. */
  play?: boolean;
}) {
  const reduce = usePrefersReducedMotion();
  const trigger =
    play === undefined
      ? { whileInView: "shown" as const, viewport: inViewOnce }
      : { animate: play ? ("shown" as const) : ("hidden" as const) };
  const t = { ...moves.imageReveal.transition, delay };
  return (
    <motion.div
      data-reveal
      className={cn("overflow-clip", className)}
      initial="hidden"
      {...trigger}
      variants={
        reduce
          ? {
              hidden: { opacity: 0, clipPath: moves.imageReveal.clipTo },
              shown: { opacity: 1, clipPath: moves.imageReveal.clipTo, transition: { ...reducedFade, delay } },
            }
          : {
              hidden: { clipPath: moves.imageReveal.clipFrom },
              shown: { clipPath: moves.imageReveal.clipTo, transition: t },
            }
      }
    >
      <motion.div
        data-reveal
        className="size-full"
        variants={
          reduce
            ? { hidden: { scale: 1 }, shown: { scale: 1 } }
            : { hidden: { scale: moves.imageReveal.scaleFrom }, shown: { scale: 1, transition: t } }
        }
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
