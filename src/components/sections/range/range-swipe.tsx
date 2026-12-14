"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Chip } from "@/components/ui/chip";
import { TextLink } from "@/components/ui/text-link";
import { products } from "@/data/products";
import { dealerCta } from "@/data/site";
import { cn } from "@/lib/cn";
import { reducedFade, scrubSpring, staggerDelay, tr, inViewOnce } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { RAMP, TUB } from "./range-showcase";
import styles from "./range.module.css";

/**
 * The range on compact screens (docs/design/mobile.md 4; Polpharma's key pillars, Bucks' slider):
 * no pin, a horizontal swipe of the four product cards with the next card peeking (84 % wide on a
 * phone, 46 % and two at a time on an upright tablet), native scroll snap. At the end of the row the
 * last card sits on the right margin, the one before it peeking at the left.
 *
 * Each card: the tub on its plinth over a disc of its own pigment (the ramps of the desktop stage),
 * the lid, the name, bond forms and full strength, the use chips, "View G3" and "Enquire".
 *
 * Under the row, the four codes are the pager (ARIA tabs; each card is a tab panel). The tab of the
 * card at rest is selected, and each tab's rule fills as the swipe arrives at its card (gold light,
 * scroll-linked to the row). Tapping a tab, or the arrow keys, Home and End, scroll the row to that
 * card. As a card enters or leaves the view, its plinth and tub slide against the swipe (10 % of the
 * card width per card, on the sprung row scroll), so the tub floats on its disc; a card at rest holds
 * its tub centred. Cards never scale. The cards arrive
 * with the close move (32 px, 0.7 s ease.join, item stagger). Reduced motion: no float, the row
 * jumps instead of gliding, cards fade in (0.2 s).
 */
export function RangeSwipe({ className }: { className?: string }) {
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const row = useRef<HTMLDivElement>(null);
  const pager = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  // While the row glides to a tapped card, that card stays selected (no flicker through the ones between).
  const target = useRef<number | null>(null);
  const n = products.length;

  const { scrollX } = useScroll({ container: row });
  const drift = useSpring(scrollX, scrubSpring);

  /**
   * Where each card comes to rest: its start on the page margin, or the end of the row for the last
   * cards (on an upright tablet, with two in view, G9 and G11 share the last stop).
   */
  const geometry = useCallback(() => {
    const r = row.current;
    const a = cards.current[0];
    const b = cards.current[1];
    if (!r || !a || !b) return null;
    const step = b.offsetLeft - a.offsetLeft;
    const max = r.scrollWidth - r.clientWidth;
    if (step <= 0 || max <= 0) return null;
    const rests = cards.current.map((_, i) => Math.min(i * step, max));
    return { r, a, step, max, rests };
  }, []);

  /**
   * The row's scroll position in cards, 0 (G3 at rest) to n − 1 (the end of the row). Linear between
   * stops; where the last stops coincide (two cards in view), the last stretch counts out the cards
   * still to come, so the end of the row is G11's.
   */
  const cardsAt = useCallback(
    (x: number) => {
      const g = geometry();
      if (!g) return 0;
      const { step, max, rests } = g;
      const last = n - 1;
      if (x <= 0) return 0;
      if (x >= max) return last;
      let m = rests.findIndex((v) => v >= max - 0.5);
      if (m < 1) m = last;
      const k = Math.min(Math.floor(x / step), m - 1);
      if (k < m - 1) return k + (x - rests[k]) / step;
      const span = max - rests[m - 1];
      return span > 0 ? m - 1 + (last - (m - 1)) * ((x - rests[m - 1]) / span) : last;
    },
    [geometry, n],
  );

  const follow = useCallback(
    (x: number) => {
      const p = cardsAt(x);
      pager.current?.style.setProperty("--pos", p.toFixed(3));
      if (target.current !== null && Math.abs(p - target.current) < 0.02) target.current = null;
      const i = target.current ?? Math.round(p);
      setActive((a) => (a === i ? a : i));
    },
    [cardsAt],
  );
  useMotionValueEvent(scrollX, "change", follow);
  // The float: a card wholly in view (between the page margins) holds its tub still; one entering
  // or leaving carries it up to 10 % of its width per card against its travel.
  useMotionValueEvent(drift, "change", (x) => {
    if (reduce) return;
    const g = geometry();
    if (!g) return;
    const lo = g.a.offsetLeft;
    cards.current.forEach((c) => {
      if (!c) return;
      const hi = g.r.clientWidth - lo - c.offsetWidth;
      const at = c.offsetLeft - x;
      const d = at < lo ? (at - lo) / g.step : at > hi ? (at - hi) / g.step : 0;
      c.style.setProperty("--d", Math.max(-1.5, Math.min(1.5, d)).toFixed(3));
    });
  });
  useEffect(() => {
    if (!reduce) return;
    cards.current.forEach((c) => c?.style.removeProperty("--d"));
  }, [reduce]);

  /** Scroll the row so card i comes to rest. */
  const go = (i: number) => {
    target.current = i;
    setActive(i);
    const g = geometry();
    if (!g) return;
    g.r.scrollTo({ left: g.rests[i], behavior: reduce ? "auto" : "smooth" });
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
    go(next);
    tabs.current[next]?.focus();
  };

  // A finger or wheel on the row takes over from a glide that is still running.
  const release = () => {
    target.current = null;
  };

  return (
    <div className={className}>
      <motion.div
        ref={row}
        className={styles.row}
        data-range-row
        data-lenis-prevent-horizontal
        onPointerDown={release}
        onWheel={release}
        initial="hidden"
        whileInView="shown"
        viewport={inViewOnce}
      >
        {products.map((p, i) => (
          <motion.article
            key={p.slug}
            ref={(el: HTMLElement | null) => {
              cards.current[i] = el;
            }}
            id={`range-card-${p.slug}`}
            role="tabpanel"
            aria-labelledby={`range-pager-${p.slug}`}
            data-reveal
            className={styles.card}
            variants={
              reduce
                ? { hidden: { opacity: 0 }, shown: { opacity: 1, transition: { ...reducedFade, delay: staggerDelay(i, n) } } }
                : { hidden: { opacity: 0, y: 32 }, shown: { opacity: 1, y: 0, transition: tr("l", "join", staggerDelay(i, n)) } }
            }
          >
            {/* Tile: pigment field, disc, plinth and tub. */}
            <div className={cn(styles.tile, "relative aspect-[16/10] overflow-hidden rounded-card md:aspect-[3/2]")} data-ramp={RAMP[p.slug]}>
              <div aria-hidden="true" className="range-disc absolute top-[6%] left-1/2 aspect-square h-[88%] -translate-x-1/2 rounded-full" />
              <div className={cn(styles.float, "absolute inset-0")}>
                <div className="absolute top-[6%] left-1/2 aspect-square h-[88%] -translate-x-1/2">
                  <div aria-hidden="true" className="range-plinth absolute bottom-[14%] left-1/2 w-[46%] -translate-x-1/2">
                    <span className="range-plinth-side" />
                    <span className="range-plinth-top" />
                  </div>
                  <div className="absolute inset-x-0 bottom-[25%] flex justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element -- the same cut-out WebP as the desktop stage */}
                    <img
                      src={`/media/range/v3/${p.slug}.webp`}
                      alt={p.image.alt}
                      width={TUB[p.slug].w}
                      height={TUB[p.slug].h}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-[40%] drop-shadow-[0_16px_18px_color-mix(in_oklab,var(--shadow-tint)_35%,transparent)]"
                    />
                  </div>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="type-figure pointer-events-none absolute top-3 left-4 text-[44px] leading-none text-ink/80 mix-blend-multiply md:top-4 md:left-5 md:text-[56px] dark:mix-blend-normal"
              >
                {p.code}
              </span>
            </div>

            {/* Text: the card is a grid of four rows (tile, heading, particulars, links; styles.card), the
                particulars take the slack, so every card's links sit on the same line at its foot. */}
            <div className="pt-3.5 md:pt-5">
              <p className="type-label flex items-center gap-2 text-ink-2">
                <span
                  aria-hidden="true"
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ background: `var(--lid-${p.slug})`, boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--ink) 18%, transparent)" }}
                />
                {p.code} · {p.lid.name}
              </p>
              <h3 className="mt-2 font-display text-[22px] leading-[1.12] font-light tracking-[-0.01em] text-balance text-ink md:text-[26px]">
                {p.name}
              </h3>
            </div>
            <div>
              <dl className="mt-3 grid grid-cols-2 gap-2 md:mt-4">
                <div className="float-card-row px-3 py-2">
                  <dt className="type-label text-ink-2">Bond forms</dt>
                  <dd className="type-figure mt-0.5 text-[20px] text-ink">
                    {p.bondHours.min}–{p.bondHours.max} h
                  </dd>
                </div>
                <div className="float-card-row px-3 py-2">
                  <dt className="type-label text-ink-2">Full strength</dt>
                  <dd className="type-figure mt-0.5 text-[20px] text-ink">{p.fullStrengthHours} h</dd>
                </div>
              </dl>
              {/* One line of chips: a chip that would wrap to a second line is left out (styles.chips). */}
              <div className={cn(styles.chips, "mt-2.5 md:mt-3")}>
                {p.chips.slice(0, 2).map((c) => (
                  <Chip key={c}>{c}</Chip>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center gap-6 md:mt-5">
              <TextLink href={p.pageHref} arrow>
                View {p.code}
              </TextLink>
              <TextLink href={dealerCta.href}>Enquire</TextLink>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Pager */}
      <div
        ref={pager}
        role="tablist"
        aria-label="The range"
        aria-orientation="horizontal"
        data-range-pager
        onKeyDown={onKey}
        className="mt-[18px] grid grid-cols-4 gap-px overflow-hidden rounded-card bg-hairline"
      >
        {products.map((q, i) => {
          const on = i === active;
          return (
            <button
              key={q.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`range-pager-${q.slug}`}
              aria-selected={on}
              aria-controls={`range-card-${q.slug}`}
              tabIndex={on ? 0 : -1}
              onClick={() => go(i)}
              className="focus-inset relative isolate flex items-center justify-center gap-2.5 bg-ground py-3 md:py-4"
            >
              {on ? (
                <motion.span
                  layoutId="range-pager-ground"
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-surface"
                  transition={reduce ? { duration: 0 } : tr("m", "settle")}
                />
              ) : null}
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: `var(--lid-${q.slug})`, boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--ink) 18%, transparent)" }}
              />
              <span className={cn("type-figure text-[20px] leading-none md:text-[24px]", on ? "text-ink" : "text-ink-2")}>{q.code}</span>
              <span aria-hidden="true" className={styles.tick} style={{ "--i": i } as CSSProperties} data-past={i < active ? "" : undefined} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
