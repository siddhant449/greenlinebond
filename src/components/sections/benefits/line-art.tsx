"use client";

import { motion, useAnimate, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { duration, ease, inViewOnce, scrubSpring, stagger, staggerStep } from "@/lib/motion";
import { useMediaQuery, useTouch } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export type ArtName = "wet" | "clock" | "grain";

/** Each drawing as stroke paths on a 160 × 160 grid. `accent` paths are drawn in the showcase colour. */
const ART: Record<ArtName, { d: string; accent?: boolean; w?: number }[]> = {
  // Holds when wet: two laminated boards, the glue line between them, water beading off the top.
  wet: [
    { d: "M18 78 H142 V100 H18 Z" },
    { d: "M18 103 H142 V125 H18 Z" },
    { d: "M18 101.5 H142", accent: true, w: 2.4 },
    { d: "M52 22 C46 32 43 38 43 43 A9 9 0 0 0 61 43 C61 38 58 32 52 22 Z" },
    { d: "M86 34 C82 41 80 45 80 48 A6 6 0 0 0 92 48 C92 45 90 41 86 34 Z" },
    { d: "M114 18 C109 26 107 31 107 35 A7.5 7.5 0 0 0 122 35 C122 31 119 26 114 18 Z" },
    { d: "M30 138 C40 134 50 142 60 138 S80 134 90 138 S110 142 130 138" },
  ],
  // Full strength in 24: a dial, the hand, and the arc of the bond (2–3 h with G9) laid on it.
  clock: [
    { d: "M80 20 A60 60 0 1 1 79.99 20" },
    { d: "M80 26 V36 M134 80 H124 M80 134 V124 M26 80 H36" },
    { d: "M80 80 L80 46 M80 80 L104 92" },
    { d: "M80 12 A68 68 0 0 1 139 46", accent: true, w: 2.4 },
    { d: "M80 80 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0" },
  ],
  // Termites leave it alone: the end grain of a log, rings intact, one check from drying.
  grain: [
    { d: "M80 18 C116 18 142 44 142 80 C142 118 114 142 78 142 C42 142 18 116 18 80 C18 44 46 18 80 18 Z" },
    { d: "M80 34 C108 34 126 54 126 80 C126 108 106 126 79 126 C52 126 34 106 34 80 C34 54 54 34 80 34 Z" },
    { d: "M80 50 C98 50 110 62 110 80 C110 98 98 110 80 110 C62 110 50 98 50 80 C50 62 62 50 80 50 Z" },
    { d: "M80 64 C90 64 96 71 96 80 C96 90 89 96 80 96 C70 96 64 89 64 80 C64 71 71 64 80 64 Z", accent: true, w: 2.2 },
    { d: "M80 18 L84 40 L80 52" },
  ],
};

/**
 * A benefit's line drawing, drawn on once when it enters view (the rule-draw move, applied to a
 * path: pathLength 0 → 1, 1.2 s ease.settle, paths staggered within 0.6 s). Strokes in --ink-2, the
 * accent path in the chapter's showcase. Reduced motion: drawn, with a fade.
 *
 * Redraw on hover (docs/reference/interaction 11): when a fine pointer moves into the column (the
 * nearest [data-art-column]), the drawing redraws once from nothing (pathLength 0 → 1, 0.7 s
 * ease.settle, line stagger) and its strokes darken to --ink (0.3 s ease.ui, globals.css); leaving
 * the column lets them lighten again. Real pointer travel only, so a column sliding under a still
 * pointer while the page scrolls does not redraw. The column itself is marked data-hot too, for the
 * hover dim (benefits.module.css). Reduced motion: the colour change only. Keyboard: focus arriving
 * on one of the column's product links redraws it the same way.
 *
 * Touch (docs/design/mobile.md 6, the touch alternate): no played-once draw and no hover; the
 * drawing draws scrubbed with the scroll instead (ScrubArt), from when its top enters at the foot of
 * the screen to when it reaches the upper third, and stays drawn. Reduced motion: drawn, with a fade.
 */
export function LineArt({ name, delay = 0, className }: { name: ArtName; delay?: number; className?: string }) {
  const reduce = usePrefersReducedMotion();
  const touch = useTouch();
  if (touch && !reduce) return <ScrubArt name={name} className={className} />;
  return <OnceArt name={name} delay={delay} className={className} reduce={reduce} />;
}

function OnceArt({ name, delay, className, reduce }: { name: ArtName; delay: number; className?: string; reduce: boolean }) {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [scope, animate] = useAnimate<SVGSVGElement>();
  const seen = useRef(false);
  const paths = ART[name];
  const step = staggerStep(paths.length, 0.12);

  useEffect(() => {
    const svg = scope.current;
    const column = svg?.closest<HTMLElement>("[data-art-column]");
    if (!svg || !column) return;
    let hot = false;
    const redraw = () => {
      if (reduce || !seen.current) return;
      const els = svg.querySelectorAll("path");
      const redrawStep = staggerStep(els.length, stagger.line);
      els.forEach((el, i) =>
        animate(el, { pathLength: [0, 1] }, { duration: duration.l, ease: ease.settle, delay: i * redrawStep }),
      );
    };
    // The column is hot (its strokes darken, the other columns dim: benefits.module.css) while a fine
    // pointer travels in it.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !(e.movementX || e.movementY) || hot) return;
      hot = true;
      svg.dataset.hot = "";
      column.dataset.hot = "";
      redraw();
    };
    const onLeave = () => {
      hot = false;
      delete svg.dataset.hot;
      delete column.dataset.hot;
    };
    // Keyboard (interaction 11): focus arriving on the column's link redraws it, as the pointer does.
    const onFocus = (e: FocusEvent) => {
      const from = e.relatedTarget as Node | null;
      if (from && column.contains(from)) return;
      if ((e.target as HTMLElement).matches(":focus-visible")) redraw();
    };
    if (fine) {
      column.addEventListener("pointermove", onMove);
      column.addEventListener("pointerleave", onLeave);
    }
    column.addEventListener("focusin", onFocus);
    return () => {
      column.removeEventListener("pointermove", onMove);
      column.removeEventListener("pointerleave", onLeave);
      column.removeEventListener("focusin", onFocus);
      delete svg.dataset.hot;
      delete column.dataset.hot;
    };
  }, [fine, reduce, animate, scope]);

  return (
    <motion.svg
      ref={scope}
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={cn("line-art", className)}
      initial="hidden"
      whileInView="shown"
      viewport={inViewOnce}
      onViewportEnter={() => {
        seen.current = true;
      }}
    >
      {paths.map((p, i) => (
        <motion.path
          key={i}
          d={p.d}
          data-accent={p.accent ? "" : undefined}
          stroke={p.accent ? "var(--showcase)" : "var(--ink-2)"}
          strokeWidth={p.w ?? 1.3}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          variants={
            reduce
              ? { hidden: { opacity: 0, pathLength: 1 }, shown: { opacity: 1, pathLength: 1, transition: { duration: duration.xs, delay } } }
              : {
                  hidden: { pathLength: 0, opacity: 0 },
                  shown: {
                    pathLength: 1,
                    opacity: 1,
                    transition: {
                      pathLength: { duration: duration.xl, ease: ease.settle, delay: delay + i * step },
                      opacity: { duration: duration.xs, delay: delay + i * step },
                    },
                  },
                }
          }
        />
      ))}
    </motion.svg>
  );
}

/**
 * The touch alternate: each path's length follows the scroll (scrubSpring), path after path within
 * the window, and the drawing never undraws (the progress only grows). A path at length 0 is hidden,
 * so its round caps do not leave a dot.
 */
function ScrubArt({ name, className }: { name: ArtName; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const paths = ART[name];
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.33"] });
  const sprung = useSpring(scrollYProgress, scrubSpring);
  const drawn = useMotionValue(0);
  useMotionValueEvent(sprung, "change", (v) => {
    if (v > drawn.get()) drawn.set(Math.min(1, v));
  });
  const step = Math.min(stagger.line, 0.4 / Math.max(1, paths.length - 1));
  const span = 1 - step * (paths.length - 1);
  return (
    <div ref={ref} className={cn("shrink-0", className)}>
      <svg viewBox="0 0 160 160" fill="none" aria-hidden="true" className="line-art block size-full">
        {paths.map((p, i) => (
          <ScrubPath key={i} d={p.d} accent={p.accent} w={p.w} drawn={drawn} from={i * step} span={span} />
        ))}
      </svg>
    </div>
  );
}

function ScrubPath({
  d,
  accent,
  w,
  drawn,
  from,
  span,
}: {
  d: string;
  accent?: boolean;
  w?: number;
  drawn: MotionValue<number>;
  from: number;
  span: number;
}) {
  const pathLength = useTransform(drawn, [from, from + span], [0, 1], { clamp: true });
  const opacity = useTransform(pathLength, (v) => (v > 0.001 ? 1 : 0));
  return (
    <motion.path
      d={d}
      data-accent={accent ? "" : undefined}
      stroke={accent ? "var(--showcase)" : "var(--ink-2)"}
      strokeWidth={w ?? 1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      style={{ pathLength, opacity }}
    />
  );
}
