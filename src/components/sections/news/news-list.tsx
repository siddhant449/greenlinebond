"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, useState, type PointerEvent } from "react";
import { Arrow } from "@/components/ui/arrow";
import { StockImage } from "@/components/ui/stock-image";
import type { StockName } from "@/data/stock";
import { cn } from "@/lib/cn";
import { scrubSpring } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export type NewsRow = {
  date: string;
  dateLabel: string;
  title: string;
  href: string;
  /** A stock photo name, or a path for the post's own photograph. */
  image: { stock: StockName; focus?: string } | { src: string };
};

function Picture({ image, sizes, className }: { image: NewsRow["image"]; sizes: string; className?: string }) {
  if ("stock" in image) return <StockImage name={image.stock} focus={image.focus} sizes={sizes} className={className} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- the live site's own photograph, served as is
    <img src={image.src} alt="" loading="lazy" decoding="async" className={className} style={{ objectFit: "cover" }} />
  );
}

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
 * The news as a dated list with a picture that follows the pointer (the hover-image-follow list of
 * agency index pages). Pointer devices: moving over the list carries a 4:3 picture with the cursor
 * (scrubSpring), the hovered row's picture shown, the others cross-faded out (0.3 s ease.ui); the
 * hovered title slides 12 px (0.45 s ease.settle) and its rule darkens. Touch: a small picture sits
 * at the start of each row instead, and so does reduced motion (no following picture).
 *
 * Direction-aware row fill (docs/reference/interaction 5, after Osmo's Directional List Hover): fine
 * pointers get a surface fill behind the hot row that slides in from the edge the pointer entered by
 * and leaves through the edge it left by (0.45 s ease.settle). Keyboard focus and reduced motion fade
 * it in place instead (0.3 s ease.ui; 0.2 s under reduced motion). Touch: no fill.
 */
export function NewsList({ rows }: { rows: readonly NewsRow[] }) {
  const list = useRef<HTMLOListElement>(null);
  const rowEls = useRef<(HTMLAnchorElement | null)[]>([]);
  const [hot, setHot] = useState<number | null>(null);
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduce = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const follow = fine && !reduce;
  const sx = useSpring(x, scrubSpring);
  const sy = useSpring(y, scrubSpring);

  const move = (e: PointerEvent<HTMLOListElement>) => {
    if (!follow) return;
    const r = list.current?.getBoundingClientRect();
    if (!r) return;
    const nx = e.clientX - r.left;
    const ny = e.clientY - r.top;
    if (hot === null) {
      sx.jump(nx);
      sy.jump(ny);
    }
    x.set(nx);
    y.set(ny);
  };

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
  };

  return (
    <ol
      ref={list}
      onPointerMove={move}
      onPointerLeave={(e) => {
        const r = hot === null ? null : rowEls.current[hot]?.getBoundingClientRect();
        select(null, "fade", r && e.clientY > r.top + r.height / 2 ? "bottom" : "top");
      }}
      className="news-list relative border-t border-hairline"
    >
      {follow ? (
        <motion.div aria-hidden="true" className={cn("news-follow", hot !== null && "is-on")} style={{ x: sx, y: sy }}>
          {rows.map((r, i) => (
            <span key={r.href} className={cn("news-follow-img", hot === i && "is-on")}>
              <Picture image={r.image} sizes="320px" className="size-full" />
            </span>
          ))}
        </motion.div>
      ) : null}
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
            {!follow ? (
              <span className="news-thumb" aria-hidden="true">
                <Picture image={r.image} sizes="96px" className="size-full" />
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
