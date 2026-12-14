"use client";

import { animate, type AnimationPlaybackControls } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { moves, reducedFade } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useNewsHot } from "./news-hot";
import type { NewsRow } from "./news-list";
import { Picture } from "./picture";
import styles from "./news.module.css";

/**
 * The picture slot under "Workshop notes." (wider screens; Son Daven's news cards): one fixed frame
 * in the title's column that shows the note being read, so no picture ever lies over a row. It rests
 * on the newest note. When another row is hovered or focused, that note's picture is laid on top with
 * the image reveal (move 5: clip inset(12% 0 12% 0) → inset(0), the picture settling 1.08 → 1,
 * 1.2 s ease.settle) over the one before it. Every note's picture is stacked in the frame from the
 * start (so each is loaded before its turn); only the stacking order changes. Reduced motion: the new
 * picture fades in over the old (0.2 s). Decorative: the rows carry the titles.
 */
export function NewsSlot({ rows, className }: { rows: readonly NewsRow[]; className?: string }) {
  const { shown } = useNewsHot();
  const reduce = usePrefersReducedMotion();
  const layers = useRef<(HTMLSpanElement | null)[]>([]);
  const pictures = useRef<(HTMLSpanElement | null)[]>([]);
  const top = useRef(rows.length);
  const current = useRef(0);
  const running = useRef<AnimationPlaybackControls[]>([]);

  useEffect(() => {
    if (shown === current.current) return;
    current.current = shown;
    const layer = layers.current[shown];
    const picture = pictures.current[shown];
    if (!layer || !picture) return;
    // A reveal still running underneath lands at once, so the new one opens over a whole picture.
    for (const a of running.current) a.complete();
    layer.style.zIndex = String(++top.current);
    const { clipFrom, clipTo, scaleFrom, transition } = moves.imageReveal;
    running.current = reduce
      ? [animate(layer, { opacity: [0, 1], clipPath: clipTo }, reducedFade)]
      : [
          animate(layer, { clipPath: [clipFrom, clipTo], opacity: 1 }, transition),
          animate(picture, { scale: [scaleFrom, 1] }, transition),
        ];
  }, [shown, reduce]);

  useEffect(() => () => running.current.forEach((a) => a.stop()), []);

  return (
    <div aria-hidden="true" className={cn(styles.slot, className)}>
      {rows.map((r, i) => (
        <span
          key={r.href}
          ref={(el) => {
            layers.current[i] = el;
          }}
          className={styles.layer}
          style={{ zIndex: rows.length - i }}
        >
          <span
            ref={(el) => {
              pictures.current[i] = el;
            }}
            className={styles.layerPicture}
          >
            <Picture image={r.image} sizes="(min-width: 1440px) 34vw, 40vw" className="size-full" />
          </span>
        </span>
      ))}
    </div>
  );
}
