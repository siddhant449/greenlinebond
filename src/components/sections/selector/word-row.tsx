"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { materials } from "@/data/products";
import { cn } from "@/lib/cn";
import { useCompact } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import styles from "./selector.module.css";

/**
 * The selector's materials as a swipeable row of words (compact screens; docs/design/mobile.md 5,
 * after CoMinVi's minerals row). The row snaps each word to its centre; the word at the centre is in
 * ink and the rest are dimmed as the row moves, and when the row comes to rest that word is the
 * choice. Tapping a word glides it to the centre and chooses it. A thin gold tick sits under the
 * chosen word.
 *
 * Radio-group semantics, the same as the desktop index: Tab reaches the chosen word, the arrow keys,
 * Home and End move the choice and glide the row with it. Reduced motion: the row jumps.
 */
export function WordRow({ active, onChange, className }: { active: number; onChange: (i: number) => void; className?: string }) {
  const reduce = usePrefersReducedMotion();
  const compact = useCompact();
  const row = useRef<HTMLDivElement>(null);
  const words = useRef<(HTMLButtonElement | null)[]>([]);
  const [near, setNear] = useState(active);
  const nearRef = useRef(active);
  // The latest choice and callback, for the scroll listeners (kept current after each render).
  const activeRef = useRef(active);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    activeRef.current = active;
    onChangeRef.current = onChange;
  });
  const n = materials.length;

  /** The word nearest the row's centre line. */
  const nearest = useCallback(() => {
    const r = row.current;
    if (!r) return nearRef.current;
    const mid = r.scrollLeft + r.clientWidth / 2;
    let best = 0;
    let dist = Infinity;
    words.current.forEach((w, i) => {
      if (!w) return;
      const d = Math.abs(w.offsetLeft + w.offsetWidth / 2 - mid);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return best;
  }, []);

  /** Scroll word i to the centre of the row. */
  const centre = useCallback(
    (i: number, smooth: boolean) => {
      const r = row.current;
      const w = words.current[i];
      if (!r || !w || r.offsetParent === null) return;
      r.scrollTo({ left: w.offsetLeft + w.offsetWidth / 2 - r.clientWidth / 2, behavior: smooth && !reduce ? "smooth" : "auto" });
    },
    [reduce],
  );

  // Open on the chosen word; again once the display face has loaded (the words change width), and on resize.
  useEffect(() => {
    if (!compact) return;
    const again = () => centre(activeRef.current, false);
    again();
    let live = true;
    document.fonts?.ready.then(() => live && again());
    window.addEventListener("resize", again);
    return () => {
      live = false;
      window.removeEventListener("resize", again);
    };
  }, [compact, centre]);

  // Follow the row: light the word at the centre at once, choose it when the row comes to rest.
  useEffect(() => {
    const r = row.current;
    if (!r) return;
    let frame = 0;
    let rest = 0;
    const commit = () => {
      window.clearTimeout(rest);
      const i = nearest();
      if (i !== activeRef.current) onChangeRef.current(i);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const i = nearest();
        if (i !== nearRef.current) {
          nearRef.current = i;
          setNear(i);
        }
      });
      window.clearTimeout(rest);
      rest = window.setTimeout(commit, 140);
    };
    r.addEventListener("scroll", onScroll, { passive: true });
    r.addEventListener("scrollend", commit);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(rest);
      r.removeEventListener("scroll", onScroll);
      r.removeEventListener("scrollend", commit);
    };
  }, [nearest]);

  const pick = (i: number) => {
    nearRef.current = i;
    setNear(i);
    if (i !== activeRef.current) onChange(i);
    centre(i, true);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = n - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? Math.min(last, active + 1)
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? Math.max(0, active - 1)
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    pick(next);
    words.current[next]?.focus({ preventScroll: true });
  };

  return (
    <div className={className}>
      <p id="word-row-label" className="type-label text-ink-2">
        You are bonding
      </p>
      <div
        ref={row}
        role="radiogroup"
        aria-labelledby="word-row-label"
        onKeyDown={onKey}
        className={styles.row}
        data-word-row
        data-lenis-prevent-horizontal
      >
        {materials.map((m, i) => {
          const lit = i === near;
          const on = i === active;
          return (
            <button
              key={m.id}
              ref={(el) => {
                words.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              className={cn(
                styles.word,
                "font-display text-[28px] leading-[1.08] font-light tracking-[-0.02em] transition-[color,opacity] duration-300 ease-ui md:text-[44px]",
                lit ? "text-ink" : "text-ink-2 opacity-45",
              )}
            >
              {m.label}
              <span aria-hidden="true" className={styles.tick} data-on={on ? "" : undefined} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
