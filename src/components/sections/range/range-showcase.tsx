"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Chip } from "@/components/ui/chip";
import { TextLink } from "@/components/ui/text-link";
import { products, type ProductSlug } from "@/data/products";
import { dealerCta } from "@/data/site";
import { cn } from "@/lib/cn";
import { duration, ease, reducedFade, tr } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Each product is lit by its own pigment ramp (palette COMPOSITION, "range"): the lid's colour, painted. */
export const RAMP: Record<ProductSlug, string> = { g3: "clay", g6: "indigo", g9: "neutral", g11: "gold" };
export const TUB: Record<ProductSlug, { w: number; h: number }> = {
  g3: { w: 680, h: 772 },
  g6: { w: 680, h: 772 },
  g9: { w: 310, h: 327 },
  g11: { w: 317, h: 334 },
};

/**
 * The range (copy deck 6, 7) as one pinned screen: the headline and the four adhesives as tabs on the
 * left, and a stage on the right where the chosen tub stands on a plinth inside a disc of its own
 * pigment, its spec card beside it.
 *
 * Scroll steps through the range: the section's track (range.tsx, [data-range-track]) is taller than
 * the screen and the chapter is sticky inside it (md+, motion allowed). Each quarter of the track is
 * one product, G3 to G11; the active tab's rule fills with the scroll through its quarter (gold light,
 * a progress tick). Clicking a tab, or the arrow keys, scrolls to that product's quarter, so clicking
 * and scrolling never disagree. Without the pin (short landscape screens, reduced motion) the tabs
 * simply switch. On compact screens (phones, upright tablets) the tabs and the stage are hidden and
 * the swipe row takes their place (range-swipe.tsx); only the intro shows from here.
 * Changing product crossfades the pigment (0.45 s ease.ui) and the tub closes in from below (the close
 * move, 0.7 s ease.join). ARIA tabs pattern (arrow keys, Home, End). Reduced motion: 0.2 s fades only.
 */
export function RangeShowcase({ intro }: { intro?: ReactNode }) {
  const [active, setActive] = useState(0);
  const reduce = usePrefersReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLElement | null>(null);
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const n = products.length;
  const p = products[active];
  const ramp = RAMP[p.slug];

  /** The pinned track's geometry, or null when it is not pinned (one screen tall). */
  const measure = useCallback(() => {
    const el = (track.current ??= list.current?.closest<HTMLElement>("[data-range-track]") ?? null);
    if (!el) return null;
    // Pinned only where the CSS makes the chapter sticky (.range-track: md+, tall enough, motion
    // allowed). On phones the unpinned chapter is still taller than the screen, and reading its
    // scroll as the pin there stepped G3 → G11 as the page passed, unmounting a focused spec link.
    const pin = el.firstElementChild;
    if (!pin || getComputedStyle(pin).position !== "sticky") return null;
    const r = el.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    if (span < 2) return null;
    return { p: Math.min(1, Math.max(0, -r.top / span)), top: r.top + window.scrollY, span };
  }, []);

  const follow = useCallback(() => {
    const m = measure();
    if (!m) {
      list.current?.style.setProperty("--tp", "1");
      return;
    }
    const i = Math.min(n - 1, Math.floor(m.p * n));
    list.current?.style.setProperty("--tp", String(Math.min(1, m.p * n - i)));
    setActive((a) => (a === i ? a : i));
  }, [measure, n]);
  useMotionValueEvent(scrollY, "change", follow);
  useEffect(() => {
    // Read the pin once after mount (a reload mid-section); the state update is the scroll position's.
    const id = requestAnimationFrame(follow);
    window.addEventListener("resize", follow);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", follow);
    };
  }, [follow]);

  const select = (i: number) => {
    setActive(i);
    const m = measure();
    if (!m) return;
    const y = m.top + ((i + 0.08) / n) * m.span;
    if (lenis) lenis.scrollTo(y, { duration: 0.9 });
    else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = n - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? Math.min(last, active + 1)
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? Math.max(0, active - 1)
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid-page items-center gap-y-8">
      <div className="range-intro col-span-full md:col-span-3 lg:col-span-4">
      {intro}
      {/* Tabs */}
      <div
        ref={list}
        role="tablist"
        aria-label="The range"
        aria-orientation="vertical"
        onKeyDown={onKey}
        className="range-tabs mt-8 grid grid-cols-4 gap-px overflow-hidden rounded-card bg-hairline compact:hidden md:mt-10 md:grid-cols-1"
      >
        {products.map((q, i) => {
          const on = i === active;
          return (
            <button
              key={q.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`range-tab-${q.slug}`}
              aria-selected={on}
              aria-controls="range-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              className="focus-inset group relative isolate flex items-center gap-3 bg-ground px-3 py-3 text-left md:gap-4 md:px-5 md:py-4"
            >
              {/* The selected ground slides between tabs (docs/reference/interaction, 6: Motion's shared
                  layout underline). Hover shows a quieter wash in place. */}
              {on ? (
                <motion.span
                  layoutId="range-tab-ground"
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-surface"
                  transition={reduce ? { duration: 0 } : tr("m", "settle")}
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-surface opacity-0 transition-opacity duration-300 ease-ui group-hover:opacity-60"
                />
              )}
              {/* Progress through this product's quarter of the scroll (gold light). */}
              <span
                aria-hidden="true"
                className="range-tick absolute inset-y-0 left-0 w-[2px] origin-top"
                style={{ scale: on ? "1 var(--tp, 1)" : i < active ? "1 1" : "1 0" }}
                data-past={i < active ? "" : undefined}
              />
              <span
                className="size-3 shrink-0 rounded-full"
                style={{ background: `var(--lid-${q.slug})`, boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--ink) 18%, transparent)" }}
                aria-hidden="true"
              />
              <span className="min-w-0">
                <span className={cn("type-figure block text-[24px] leading-none md:text-[30px]", on ? "text-ink" : "text-ink-2")}>
                  {q.code}
                </span>
                <span className="range-tab-desc type-label mt-1.5 hidden truncate text-ink-2 md:block">{q.descriptor}</span>
              </span>
            </button>
          );
        })}
      </div>
      </div>

      {/* Stage */}
      <div
        role="tabpanel"
        id="range-panel"
        aria-labelledby={`range-tab-${p.slug}`}
        className="range-stage relative col-span-full compact:hidden md:col-span-5 lg:col-span-8"
      >
        {/* The disc is capped by the stage's width too, so the plinth always stands clear of the spec
            card beside it: card 48 % of the stage on tablets, min(340 px, 40 %) from 1100 px, 24 to 32 px apart. */}
        <div className="relative mx-auto aspect-square w-full max-w-[min(46svh,420px)] md:ml-0 md:max-w-[min(70svh,640px,calc(71%-33px))] lg:ml-[4%] lg:max-w-[min(70svh,640px,calc(76.7%-44px))]">
          {/* The pigment discs: one per product, crossfaded. */}
          {products.map((q, i) => (
            <div
              key={q.slug}
              aria-hidden="true"
              className="range-disc absolute inset-0 rounded-full transition-opacity duration-450 ease-ui"
              style={{ ["--r" as string]: RAMP[q.slug], opacity: i === active ? 1 : 0 } as React.CSSProperties}
              data-ramp={RAMP[q.slug]}
            />
          ))}
          {/* Plinth */}
          <div aria-hidden="true" className="range-plinth absolute bottom-[14%] left-1/2 w-[46%] -translate-x-1/2" data-ramp={ramp}>
            <span className="range-plinth-side" />
            <span className="range-plinth-top" />
          </div>
          {/* Tub */}
          <div className="absolute inset-x-0 bottom-[25%] flex justify-center">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={p.slug}
                src={`/media/range/v3/${p.slug}.webp`}
                alt={p.image.alt}
                width={TUB[p.slug].w}
                height={TUB[p.slug].h}
                className="h-auto w-[40%] drop-shadow-[0_24px_28px_color-mix(in_oklab,var(--shadow-tint)_35%,transparent)]"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0, transition: reduce ? reducedFade : tr("l", "join") }}
                exit={reduce ? { opacity: 0, transition: reducedFade } : { opacity: 0, y: -12, transition: { duration: duration.s, ease: ease.exit } }}
              />
            </AnimatePresence>
          </div>
          {/* Big code, quiet, behind the tub's shoulder */}
          <span
            aria-hidden="true"
            className="type-figure pointer-events-none absolute top-[6%] left-[4%] text-[clamp(56px,7vw,120px)] leading-none text-ink/80 mix-blend-multiply dark:mix-blend-normal"
          >
            {p.code}
          </span>
        </div>

        {/* Spec card */}
        <div className="float-card mx-auto mt-6 w-full max-w-[420px] md:absolute md:top-1/2 md:right-0 md:mt-0 md:w-[48%] md:-translate-y-1/2 lg:w-[min(340px,40%)] xl:top-auto xl:bottom-[6%] xl:translate-y-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: reduce ? reducedFade : tr("s", "ui") }}
              exit={{ opacity: 0, transition: { duration: duration.xs, ease: ease.exit } }}
            >
              <p className="type-label text-ink-2">
                {p.code} · {p.lid.name}
              </p>
              <h3 className="mt-2 font-display text-[26px] leading-[1.1] font-light tracking-[-0.01em] text-ink">{p.name}</h3>
              <p className="type-small mt-3 text-ink-2">{p.reason}</p>
              <dl className="mt-5 grid grid-cols-2 gap-3">
                <div className="float-card-row px-3 py-2.5">
                  <dt className="type-label text-ink-2">Bond forms</dt>
                  <dd className="type-figure mt-1 text-[24px] text-ink">
                    {p.bondHours.min}–{p.bondHours.max} h
                  </dd>
                </div>
                <div className="float-card-row px-3 py-2.5">
                  <dt className="type-label text-ink-2">Full strength</dt>
                  <dd className="type-figure mt-1 text-[24px] text-ink">{p.fullStrengthHours} h</dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.chips.slice(0, 2).map((c) => (
                  <Chip key={c}>{c}</Chip>
                ))}
                <Chip>{p.sizeRange}</Chip>
              </div>
              <div className="mt-5 flex items-center gap-6">
                <TextLink href={p.pageHref} arrow>
                  View {p.code}
                </TextLink>
                <TextLink href={dealerCta.href}>Enquire</TextLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
