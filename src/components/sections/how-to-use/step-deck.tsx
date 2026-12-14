"use client";

import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, type CSSProperties } from "react";
import { StockImage } from "@/components/ui/stock-image";
import { scrubSpring } from "@/lib/motion";
import { useCompact } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import type { PanelStep } from "./step-panels";
import styles from "./how-to-use.module.css";

/**
 * How to use on phones and upright tablets (docs/design/mobile.md 9, Floema's stacked panels): the
 * five steps as dark cards that stick under the header and stack, each 12 px lower than the last,
 * the next sliding over it. Each card carries its number and verb along its top, above the photo,
 * which is inset 12 px inside the card; the sentence sits on the photo's foot. The next card covers
 * a card from the foot up, so the verb stays readable until the card is all but covered, and what
 * is left of a covered card is a clean 12 px band of the card itself, not a sliver of photograph.
 *
 * As the next card slides over, the covered card dims (a dark overlay, its opacity scrubbed with the
 * scroll: colour only, nothing moves or scales). The cards are plain CSS sticky; the dim is written
 * as --dim on each card from one scroll listener (scrubSpring). Reduced motion: plain sticky, no dim.
 */
export function StepDeck({ steps }: { steps: readonly PanelStep[] }) {
  const list = useRef<HTMLOListElement>(null);
  const compact = useCompact();
  const reduce = usePrefersReducedMotion();
  const on = compact && !reduce;
  // The deck's geometry, measured on mount and resize: the card height and pitch, and each card's
  // sticky top. (Where the list starts is read live: sections above can change height after mount.)
  const geo = useRef({ h: 1, pitch: 1, stick: [] as number[] });

  const { scrollY } = useScroll();
  const y = useSpring(scrollY, scrubSpring);

  const paint = (v: number) => {
    const ol = list.current;
    if (!ol) return;
    const { h, pitch, stick } = geo.current;
    // The list's top in the page (the list itself never sticks), then against the smoothed scroll.
    const top = ol.getBoundingClientRect().top + window.scrollY;
    const cards = ol.children;
    // The sticky tops move with the header (it slides away on the way down): read the first card's
    // live and keep the measured 12 px steps.
    const shift = cards[0] ? (parseFloat(getComputedStyle(cards[0]).top) || 0) - (stick[0] ?? 0) : 0;
    for (let i = 0; i < cards.length - 1; i++) {
      const card = cards[i] as HTMLElement;
      // Where the next card's top is on screen (in flow), against this card's foot: 0 when it reaches
      // the foot, 1 when it has slid all the way up and only this card's top band shows.
      const next = top + (i + 1) * pitch - v;
      const reach = h - ((stick[i + 1] ?? 0) - (stick[i] ?? 0));
      const k = Math.min(1, Math.max(0, ((stick[i] ?? 0) + shift + h - next) / Math.max(1, reach)));
      card.style.setProperty("--dim", k.toFixed(3));
    }
  };

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const cards = Array.from(ol.children) as HTMLElement[];
    if (!on) {
      for (const c of cards) c.style.removeProperty("--dim");
      return;
    }
    const measure = () => {
      const first = cards[0];
      if (!first) return;
      const gap = parseFloat(getComputedStyle(ol).rowGap) || 0;
      geo.current = {
        h: first.offsetHeight,
        pitch: first.offsetHeight + gap,
        stick: cards.map((c) => parseFloat(getComputedStyle(c).top) || 0),
      };
      paint(y.get());
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ol);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
    // paint reads refs only; y is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);

  useMotionValueEvent(y, "change", (v) => {
    if (on) paint(v);
  });

  const count = String(steps.length).padStart(2, "0");
  return (
    <ol ref={list} className={styles.deck} aria-label="Five steps" data-deck="">
      {steps.map((s, i) => (
        <li key={s.verb} className={styles.card} style={{ "--i": i } as CSSProperties}>
          {/* Read as "Step 02, Spread."; set as the verb left, the number right (row-reverse). */}
          <div className={styles.head}>
            <p className={`type-label ${styles.num}`}>
              <span className="sr-only">Step </span>
              {String(i + 1).padStart(2, "0")}
              <span aria-hidden="true"> / {count}</span>
            </p>
            <p className={styles.verb}>{s.verb}</p>
          </div>
          <div className={styles.frame}>
            <StockImage name={s.photo} alt="" sizes="100vw" focus={s.focus} className={styles.photo} />
            <span className={styles.shade} aria-hidden="true" />
            <p className={`type-small ${styles.line}`}>{s.sentence}</p>
          </div>
          <span className={styles.dim} aria-hidden="true" />
        </li>
      ))}
    </ol>
  );
}
