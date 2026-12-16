"use client";

import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { stageSpring } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export type InkToken = { word: string } | { em: string };
/** A line of the sentence (a block line from 768 px; phones wrap freely). `rule`: a glue line is laid beneath it, edge to edge. */
export type InkLineRow = { tokens: InkToken[]; rule?: boolean };

/**
 * The statement sentence inks in with scroll (the ink-in move, 18 % → 100 %, scrubbed), word by word.
 * One CSS variable (--p) is written per frame; every word reads its own share of it.
 * A `rule` row lays a glue line beneath itself as the ink reaches its last word: a gold-light rule
 * drawn edge to edge (the rule-draw move, scrubbed) with the bead riding its tip, as the hero lays
 * its bead. The sentence reads as a section through a panel: the surface above the line, the rest
 * beneath it. Reduced motion and no JS: fully inked, the line laid.
 */
export function InkLine({ rows, id, className }: { rows: InkLineRow[]; id?: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();
  // Done while the whole sentence is still low on the screen, so it reads complete as the section
  // settles and stays complete while it is there (the lead: it was still inking on the way out).
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.88"] });
  const p = useSpring(scrollYProgress, stageSpring);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--p", reduced ? "1" : String(p.get()));
    el.dataset.inked = "";
  }, [reduced, p]);
  useMotionValueEvent(p, "change", (v) => {
    if (!reduced) ref.current?.style.setProperty("--p", v.toFixed(4));
  });

  const n = rows.reduce((s, r) => s + r.tokens.length, 0);
  const starts = rows.map((_, r) => rows.slice(0, r).reduce((s, row) => s + row.tokens.length, 0));
  const token = (t: InkToken, i: number) => {
    const style = { ["--i" as string]: i };
    if ("word" in t)
      return (
        <span key={i} className="ink-word" style={style}>
          {t.word}{" "}
        </span>
      );
    return (
      <span key={i} className="ink-word" style={style}>
        <em className="whitespace-nowrap text-highlight">{t.em}</em>{" "}
      </span>
    );
  };
  return (
    <p ref={ref} id={id} className={`ink-line ${className ?? ""}`} style={{ ["--n" as string]: n }}>
      {rows.map((row, r) => (
        <span key={r} className="contents">
          <span className="ink-row">{row.tokens.map((tk, j) => token(tk, starts[r] + j))}</span>
          {row.rule ? (
            <span
              aria-hidden="true"
              className="ink-rule"
              style={{ ["--ri" as string]: starts[r] + row.tokens.length - 2 }}
            />
          ) : null}
        </span>
      ))}
    </p>
  );
}
