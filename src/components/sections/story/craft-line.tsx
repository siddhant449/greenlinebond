"use client";

import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { scrubSpring } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import styles from "./story.module.css";

/**
 * The group's path on compact screens (docs/design/mobile.md 3): five stops, Handcraft to the adhesive,
 * on a line that draws as it scrolls up the screen (the rule draw, scrubbed: linear progress from when
 * its top passes 90 % of the screen until its foot passes 55 %, then scrubSpring). Upright tablets: one
 * horizontal line, labels under the stops. Phones (< 768): the line runs down the left, labels to the
 * right of each stop at 13 px, so nothing wraps or collides. Each stop lights as the fill reaches it;
 * the last, the adhesive, fills with the gold light. One CSS variable (--p) is written per frame and the
 * stops' data-on only when it changes. Reduced motion and no JS: the line is drawn, every stop lit.
 */
export function CraftLine({
  steps,
  last,
  className,
}: {
  steps: readonly string[];
  /** The adhesive's label, set as two lines. */
  last: readonly [string, string];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const p = useSpring(scrollYProgress, scrubSpring);
  const span = steps.length;
  const reachedRef = useRef(-1);

  const write = useCallback(
    (v: number) => {
      const el = ref.current;
      if (!el) return;
      el.style.setProperty("--p", v.toFixed(4));
      const reached = Math.floor(v * span + 0.02);
      if (reached === reachedRef.current) return;
      reachedRef.current = reached;
      el.querySelectorAll<HTMLElement>("[data-stop]").forEach((stop, i) => stop.toggleAttribute("data-on", i <= reached));
    },
    [span],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.live = "";
    write(reduced ? 1 : p.get());
  }, [reduced, p, write]);
  useMotionValueEvent(p, "change", (v) => {
    if (!reduced) write(v);
  });

  return (
    <div ref={ref} className={cn(styles.craft, className)}>
      <span aria-hidden="true" className={styles.craftRail}>
        <span className={styles.craftFill} />
      </span>
      <ol aria-label="How the group grew" className={styles.craftStops}>
        {steps.map((step, i) => (
          <li key={step} data-stop="" className={styles.craftStop} style={{ ["--x" as string]: i / span }}>
            <span aria-hidden="true" className={styles.craftNode} />
            <span className={`type-label ${styles.craftLabel}`}>{step}</span>
          </li>
        ))}
        <li data-stop="" className={`${styles.craftStop} ${styles.craftLast}`} style={{ ["--x" as string]: 1 }}>
          <span aria-hidden="true" className={styles.craftNode} />
          <span className={`type-label ${styles.craftLabel}`}>
            <span className={styles.craftLabelLine}>{last[0]}</span> <span className={styles.craftLabelLine}>{last[1]}</span>
          </span>
        </li>
      </ol>
    </div>
  );
}
