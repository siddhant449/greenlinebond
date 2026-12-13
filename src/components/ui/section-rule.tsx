"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { duration, inViewOnce, moves, reducedFade } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type SectionRuleProps = {
  /** "03" */
  index?: string;
  /** "Story" (rendered uppercase) */
  name: string;
  /** Right-aligned context, e.g. "Est. Ahmedabad", or a link. */
  context?: ReactNode;
  className?: string;
};

/**
 * The rule-and-label device (direction 2.1, signature move 2): a mono label row (index left, name,
 * right-aligned context) above a 1 px hairline across the content width. The hairline draws left to
 * right (0.7 s ease.settle), then the label row fades in (0.3 s). Reduced motion: both fade in 0.2 s.
 */
export function SectionRule({ index, name, context, className }: SectionRuleProps) {
  const reduce = usePrefersReducedMotion();
  const labelDelay = reduce ? 0 : duration.l * 0.6;
  return (
    <motion.div className={cn("relative", className)} initial="hidden" whileInView="shown" viewport={inViewOnce}>
      <motion.div
        data-reveal
        className="type-label flex items-baseline gap-x-6 pb-3 text-ink-2"
        variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
        transition={reduce ? reducedFade : { ...moves.ruleDraw.labelTransition, delay: labelDelay }}
      >
        {index && <span className="w-[4ch] shrink-0 text-eyebrow">{index}</span>}
        <span className="text-ink">{name}</span>
        {context && <span className="ml-auto text-right">{context}</span>}
      </motion.div>
      <motion.div
        aria-hidden
        data-reveal
        className="h-px w-full origin-left bg-hairline"
        variants={
          reduce
            ? { hidden: { opacity: 0, scaleX: 1 }, shown: { opacity: 1, scaleX: 1 } }
            : { hidden: { scaleX: 0 }, shown: { scaleX: 1 } }
        }
        transition={reduce ? reducedFade : moves.ruleDraw.transition}
      />
    </motion.div>
  );
}
