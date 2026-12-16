"use client";

import { useLenis } from "lenis/react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Chip } from "@/components/ui/chip";
import { TextLink } from "@/components/ui/text-link";
import { products, type ProductSlug } from "@/data/products";
import { dealerCta } from "@/data/site";
import { cn } from "@/lib/cn";
import { duration, ease, moves, reducedFade, scrubSpring, stagger, tr } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import styles from "./range.module.css";

/** Each product is lit by its own pigment ramp (palette COMPOSITION, "range"): the lid's colour, painted. */
export const RAMP: Record<ProductSlug, string> = { g3: "clay", g6: "indigo", g9: "neutral", g11: "gold" };
/** The cut-out WebPs' own pixel sizes: a tub is never drawn wider than this, so its label stays sharp. */
export const TUB: Record<ProductSlug, { w: number; h: number }> = {
  g3: { w: 680, h: 772 },
  g6: { w: 680, h: 772 },
  g9: { w: 310, h: 327 },
  g11: { w: 317, h: 334 },
};

/** The giant code's scrubbed drift within its step, in px either side of rest. */
const PARALLAX = 24;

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
 *
 * The swap (Ironhill's product slide, Seasats' feature switcher): every part changes on the one
 * threshold where the step changes, and every product's parts are always mounted (no late image).
 * - The pigment (disc and plinth) crossfades, 0.3 s ease.ui: the new layer fades in over the old,
 *   which holds until it is covered, so nothing goes see-through.
 * - The tub sinks behind the plinth's top edge (0.3 s ease.exit, the well's mask in range.module.css),
 *   and the next rises out of it (0.7 s ease.join) from 0.2 s, when the old one is all but gone; the
 *   join's slow start keeps the two from ever standing together.
 * - The giant code mask-rises (0.7 s ease.arrive): the new one from below when scrolling down, the old
 *   one out of the top; the other way when scrolling up. Within its step it drifts ±24 px with the
 *   scroll (scrubSpring).
 * - The card stays in place; the old content fades out where it is (0.2 s ease.exit, so it is never
 *   seen cut by the card's edge), and the new slides in from the scroll direction (32 px, 0.45 s
 *   ease.settle) and fades in after an item step (0.3 s). The card's height eases to the new
 *   content's (0.45 s ease.settle; range.module.css .cardBody), so no product leaves an empty band
 *   between its description and its figures.
 * ARIA tabs pattern (arrow keys, Home, End). Reduced motion: 0.2 s fades only, no drift.
 */
export function RangeShowcase({ intro }: { intro?: ReactNode }) {
  // The active product and the way the reader went to reach it (1 down the range, -1 back up): the new
  // card content slides in from that side.
  const [{ active, dir }, setStep] = useState({ active: 0, dir: 1 });
  const setActive = useCallback(
    (i: number) => setStep((s) => (s.active === i ? s : { active: i, dir: i > s.active ? 1 : -1 })),
    [],
  );
  const cardBody = useRef<HTMLDivElement>(null);
  const contents = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = usePrefersReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLElement | null>(null);
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const n = products.length;
  const p = products[active];
  // The scroll position in products (0 at G3's start, n at the end of the track), sprung for the drift.
  const pos = useMotionValue(0.5);
  const drift = useSpring(pos, scrubSpring);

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
    pos.set(m.p * n);
    setActive(i);
  }, [measure, n, pos, setActive]);
  // Only within a screen of the viewport: measuring here on every frame of the whole page forced a
  // layout each time. Crossing the edge either way reads it once more, so a jump past it lands right.
  const near = useRef(false);
  useMotionValueEvent(scrollY, "change", () => {
    if (near.current) follow();
  });
  useEffect(() => {
    // Read the pin once after mount (a reload mid-section); the state update is the scroll position's.
    const id = requestAnimationFrame(follow);
    const el = list.current?.closest<HTMLElement>("[data-range-track]");
    const io = new IntersectionObserver(
      ([e]) => {
        near.current = e.isIntersecting;
        follow();
      },
      { rootMargin: "100% 0px" },
    );
    if (el) io.observe(el);
    window.addEventListener("resize", follow);
    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
      window.removeEventListener("resize", follow);
    };
  }, [follow]);

  // The card is as tall as the active product's content: only that one is in flow (the others lie
  // over it, out of flow), and the body's height is set to it, so the change eases (CSS transition).
  useLayoutEffect(() => {
    const el = contents.current[active];
    const body = cardBody.current;
    if (!el || !body) return;
    const fit = () => {
      body.style.height = `${el.offsetHeight}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);

  const select = (i: number) => {
    setActive(i);
    const m = measure();
    if (!m) {
      // Unpinned: no scroll to follow, so each code rests at the middle of its drift.
      pos.set(i + 0.5);
      return;
    }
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
        className={cn(styles.tabs, "range-tabs mt-8 grid grid-cols-4 gap-px overflow-hidden rounded-card bg-hairline compact:hidden md:mt-10 md:grid-cols-1")}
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
                <span className={cn(styles.tabCode, "type-figure block text-[24px] leading-none md:text-[30px]", on ? "text-ink" : "text-ink-2")}>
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
        <div
          className={cn(
            styles.disc,
            "relative mx-auto aspect-square w-full max-w-[min(46svh,420px)] md:ml-0 md:max-w-[min(70svh,640px,calc(71%-33px))] lg:ml-[4%] lg:max-w-[min(70svh,640px,calc(76.7%-44px))]",
          )}
        >
          {/* The pigment, one layer per product (disc and plinth): the active layer fades in on top
              while the one it replaces holds beneath until covered (range.module.css .pigment). */}
          {products.map((q, i) => (
            <div key={q.slug} aria-hidden="true" className={cn(styles.pigment, "absolute inset-0")} data-on={i === active ? "" : undefined} data-ramp={RAMP[q.slug]}>
              <div className="range-disc absolute inset-0 rounded-full" />
              <div className="range-plinth absolute bottom-[14%] left-1/2 w-[46%] -translate-x-1/2">
                <span className="range-plinth-side" />
                <span className="range-plinth-top" />
              </div>
            </div>
          ))}
          {/* The well: everything above the plinth's top face. A tub that sinks below it is hidden. */}
          <div className={cn(styles.well, "absolute inset-0")}>
            <div className="absolute inset-x-0 bottom-[25%]">
              {products.map((q, i) => {
                const on = i === active;
                return (
                  <motion.img
                    key={q.slug}
                    src={`/media/range/v3/${q.slug}.webp`}
                    alt={on ? q.image.alt : ""}
                    aria-hidden={on ? undefined : true}
                    width={TUB[q.slug].w}
                    height={TUB[q.slug].h}
                    // Four screens down: it must not compete with the hero (ImageWarmup fetches it early).
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-x-0 bottom-0 mx-auto h-auto w-[40%] drop-shadow-[0_24px_28px_color-mix(in_oklab,var(--shadow-tint)_35%,transparent)]"
                    style={{ maxWidth: TUB[q.slug].w }}
                    initial={false}
                    animate={reduce ? { opacity: on ? 1 : 0, y: "0%" } : { opacity: 1, y: on ? "0%" : "110%" }}
                    transition={
                      reduce
                        ? reducedFade
                        : on
                          ? { y: tr("l", "join", duration.xs) }
                          : { y: { duration: duration.s, ease: ease.exit } }
                    }
                  />
                );
              })}
            </div>
          </div>
          {/* The giant code, quiet, behind the tub's shoulder. */}
          {products.map((q, i) => (
            <StageCode key={q.slug} code={q.code} i={i} active={active} drift={drift} reduce={reduce} />
          ))}
        </div>

        {/* Spec card */}
        <div
          className={cn(
            styles.card,
            "float-card mx-auto mt-6 w-full max-w-[420px] md:absolute md:top-1/2 md:right-0 md:mt-0 md:w-[48%] md:-translate-y-1/2 lg:w-[min(340px,40%)] xl:top-auto xl:bottom-[6%] xl:translate-y-0",
          )}
        >
          <div ref={cardBody} className={cn(styles.cardBody, "relative")}>
            {products.map((q, i) => {
              const on = i === active;
              return (
                <motion.div
                  key={q.slug}
                  ref={(el) => {
                    contents.current[i] = el;
                  }}
                  inert={!on}
                  aria-hidden={on ? undefined : true}
                  className={cn("flex flex-col", on ? "relative" : "absolute inset-x-0 top-0")}
                  initial={false}
                  animate={
                    reduce
                      ? { opacity: on ? 1 : 0, y: 0 }
                      : on
                        ? { opacity: 1, y: [dir * moves.close.distance, 0] }
                        : { opacity: 0, y: 0 }
                  }
                  transition={
                    reduce
                      ? reducedFade
                      : on
                        ? { y: tr("m", "settle"), opacity: tr("s", "ui", stagger.item) }
                        : { y: { duration: duration.xs, ease: ease.exit }, opacity: { duration: duration.xs, ease: ease.exit } }
                  }
                >
                  <p className="type-label text-ink-2">
                    {q.code} · {q.lid.name}
                  </p>
                  <h3 className="mt-2 font-display text-[26px] leading-[1.1] font-light tracking-[-0.01em] text-ink">{q.name}</h3>
                  <p className={cn(styles.reason, "type-small mt-3 text-ink-2")}>{q.reason}</p>
                  {/* The particulars follow the description: the card is as tall as the active product's content. */}
                  <div className="mt-auto pt-5">
                    <dl className={cn(styles.figures, "grid grid-cols-2 gap-3")}>
                      <div className="float-card-row px-3 py-2.5">
                        <dt className="type-label text-ink-2">Bond forms</dt>
                        <dd className="type-figure mt-1 text-[24px] text-ink">
                          {q.bondHours.min}–{q.bondHours.max} h
                        </dd>
                      </div>
                      <div className="float-card-row px-3 py-2.5">
                        <dt className="type-label text-ink-2">Full strength</dt>
                        <dd className="type-figure mt-1 text-[24px] text-ink">{q.fullStrengthHours} h</dd>
                      </div>
                    </dl>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {q.chips.slice(0, 2).map((c) => (
                        <Chip key={c}>{c}</Chip>
                      ))}
                      <Chip>{q.sizeRange}</Chip>
                    </div>
                    <div className={cn(styles.links, "mt-5 flex items-center gap-6")}>
                      <TextLink href={q.pageHref} arrow>
                        View {q.code}
                      </TextLink>
                      <TextLink href={dealerCta.href}>Enquire</TextLink>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * One product's giant code: an outer layer that drifts with the scroll through the code's own step
 * (+24 px at its start to −24 px at its end, sprung), and inside its mask the code itself, which
 * rises in from below when its step arrives (from above when scrolling back up) and out the other
 * side when it leaves (LineReveal's mask rise, 0.7 s ease.arrive). The blend sits on the outer layer:
 * a transformed element is its own group, so the multiply must be applied where it meets the disc.
 */
function StageCode({ code, i, active, drift, reduce }: { code: string; i: number; active: number; drift: MotionValue<number>; reduce: boolean }) {
  const y = useTransform(drift, (v) => Math.max(-1, Math.min(1, (v - i - 0.5) * 2)) * -PARALLAX);
  const on = i === active;
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute top-[6%] left-[4%] block mix-blend-multiply dark:mix-blend-normal"
      style={reduce ? undefined : { y }}
    >
      <span className="block overflow-clip py-[0.12em] pr-[0.08em] -my-[0.12em] -mr-[0.08em]">
        <motion.span
          className={cn(styles.code, "type-figure block text-[clamp(56px,7vw,120px)] leading-none text-ink/80")}
          initial={false}
          animate={reduce ? { opacity: on ? 1 : 0, y: "0%" } : { opacity: 1, y: on ? "0%" : i < active ? "-110%" : "110%" }}
          transition={reduce ? reducedFade : moves.maskRise.transition}
        >
          {code}
        </motion.span>
      </span>
    </motion.span>
  );
}
