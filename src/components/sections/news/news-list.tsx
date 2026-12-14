"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Arrow } from "@/components/ui/arrow";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useNewsHot } from "./news-hot";
import type { NewsImage } from "./picture";

export type NewsRow = {
  date: string;
  dateLabel: string;
  title: string;
  href: string;
  /** A stock photo name, or a path for the post's own photograph. */
  image: NewsImage;
};

type Edge = "top" | "bottom" | "fade";

/** The edge the pointer came in by: where it was one event ago, or failing that, the nearer half. */
function entryEdge(e: PointerEvent<HTMLElement>): Edge {
  const r = e.currentTarget.getBoundingClientRect();
  const was = e.clientY - e.movementY;
  if (was <= r.top) return "top";
  if (was >= r.bottom) return "bottom";
  return e.clientY < r.top + r.height / 2 ? "top" : "bottom";
}

/**
 * The news as a dated list (wider screens). The picture is not in the list: it has a fixed slot in
 * the title's column (news-slot.tsx), and hovering or focusing a row shows that row's note there, so
 * no picture ever lies over the titles being read. The hovered title slides 12 px (0.45 s
 * ease.settle) and its rule darkens.
 *
 * Direction-aware row fill (docs/reference/interaction 5, after Osmo's Directional List Hover): fine
 * pointers get a surface fill behind the hot row that slides in from the edge the pointer entered by
 * and leaves through the edge it left by (0.45 s ease.settle). Keyboard focus and reduced motion fade
 * it in place instead (0.3 s ease.ui; 0.2 s under reduced motion). Touch: no fill.
 */
export function NewsList({ rows }: { rows: readonly NewsRow[] }) {
  const rowEls = useRef<(HTMLAnchorElement | null)[]>([]);
  const [hot, setHot] = useState<number | null>(null);
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduce = usePrefersReducedMotion();
  const { show } = useNewsHot();

  // Makes a row hot. The row it leaves sends its fill out through `leave`; the new row's fill is put
  // at `enter` with its transition off, then the reflow fixes that start, so it slides in from there
  // rather than from wherever it last left (Osmo's reflow step).
  const select = (next: number | null, enter: Edge, leave: Edge) => {
    if (next === hot) return;
    const prev = hot === null ? null : rowEls.current[hot];
    if (prev) prev.dataset.leave = reduce ? "fade" : leave;
    const row = next === null ? null : rowEls.current[next];
    const fill = row?.querySelector<HTMLElement>(".news-tile-fill");
    if (row && fill) {
      fill.style.transition = "none";
      row.dataset.enter = reduce ? "fade" : enter;
      delete row.dataset.leave;
      void fill.offsetWidth;
      fill.style.transition = "";
    }
    setHot(next);
    // The slot keeps the last note shown when the pointer leaves the list.
    if (next !== null) show(next);
  };

  return (
    <ol
      onPointerLeave={(e) => {
        const r = hot === null ? null : rowEls.current[hot]?.getBoundingClientRect();
        select(null, "fade", r && e.clientY > r.top + r.height / 2 ? "bottom" : "top");
      }}
      className="news-list relative border-t border-hairline"
    >
      {rows.map((r, i) => (
        <li key={r.href} className="border-b border-hairline">
          <a
            ref={(el) => {
              rowEls.current[i] = el;
            }}
            href={r.href}
            onPointerMove={(e) => {
              // Real mouse travel only (rows slide under a still pointer while the page scrolls).
              if (e.pointerType !== "mouse" || !(e.movementX || e.movementY) || hot === i) return;
              select(i, entryEdge(e), hot !== null && i < hot ? "top" : "bottom");
            }}
            onFocus={() => select(i, "fade", "fade")}
            onBlur={() => select(null, "fade", "fade")}
            className={cn("news-row group grid items-center gap-x-6 gap-y-1 py-5 md:py-6", hot === i && "is-hot")}
          >
            {fine ? (
              <span className="news-tile" aria-hidden="true">
                <span className="news-tile-fill" />
              </span>
            ) : null}
            <time dateTime={r.date} className="type-label text-ink-2">
              {r.dateLabel}
            </time>
            <span className="news-title font-display text-[clamp(24px,2.3vw,40px)] leading-[1.08] font-light tracking-[-0.015em] text-ink">
              {r.title}
            </span>
            <span className="news-arrow text-ink-2" aria-hidden="true">
              <Arrow />
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
