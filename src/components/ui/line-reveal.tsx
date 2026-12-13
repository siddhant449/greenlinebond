"use client";

import { motion } from "motion/react";
import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { duration, ease, inViewOnce, reducedFade, stagger, staggerStep } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type LineRevealProps = {
  /** One entry per line, authored. Each line rises from its own mask; a line that wraps rises as one block. */
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  /** Seconds before the first line. */
  delay?: number;
  /** Controlled: play when true instead of on entering view. */
  play?: boolean;
  /** Lines sit side by side (inline-block) instead of stacking, e.g. a two-sentence headline that should wrap naturally. */
  inline?: boolean;
  className?: string;
  lineClassName?: string;
  id?: string;
};

/**
 * Signature move 1, the mask rise: each line rises 110% out of an overflow-clip line box,
 * 0.7 s ease.arrive, line stagger 0.08 s. Reduced motion: a 0.2 s opacity fade.
 *
 * <LineReveal as="h2" className="type-h2" lines={["The part", <>between <em>the</em> parts.</>]} />
 */
export function LineReveal({
  lines,
  as = "h2",
  delay = 0,
  play,
  inline,
  className,
  lineClassName,
  id,
}: LineRevealProps) {
  const reduce = usePrefersReducedMotion();
  const M = motion[as];
  const step = staggerStep(lines.length, stagger.line);
  const trigger =
    play === undefined
      ? { whileInView: "shown" as const, viewport: inViewOnce }
      : { animate: play ? ("shown" as const) : ("hidden" as const) };

  return (
    <M id={id} className={className} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <Fragment key={i}>
        <span
          className={cn(
            // The mask: padding keeps descenders, accents and italic overhang inside the clip.
            "overflow-clip py-[0.12em] pr-[0.08em] -my-[0.12em] -mr-[0.08em]",
            inline ? "inline-block align-top" : "block",
          )}
        >
          <motion.span
            data-reveal
            className={cn("block", lineClassName)}
            variants={{ hidden: { y: "110%", opacity: 0 }, shown: { y: "0%", opacity: 1 } }}
            transition={
              reduce
                ? { ...reducedFade, delay: delay + i * step }
                : {
                    y: { duration: duration.l, ease: ease.arrive, delay: delay + i * step },
                    opacity: { duration: duration.s, ease: ease.ui, delay: delay + i * step },
                  }
            }
          >
            {line}
          </motion.span>
        </span>
        {/* The separating space sits outside the inline-block mask, where it does not collapse. */}
        {inline && i < lines.length - 1 ? " " : null}
        </Fragment>
      ))}
    </M>
  );
}
