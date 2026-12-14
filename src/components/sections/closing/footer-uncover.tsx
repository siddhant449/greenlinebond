"use client";

import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { duration, ease, reducedFade, scrubSpring, stagger, staggerStep } from "@/lib/motion";
import { useTouch } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Share of the footer that must be uncovered before the wordmark rises (direction 4.12). */
const RISE_AT = 0.6;
/** Touch: the uncovered share over which the light sweeps across the wordmark, after the rise. */
const SWEEP: [number, number] = [0.7, 1];
/** Touch, footer in normal flow (phones): the wordmark's own travel into view (its top at the screen's
 * foot → its foot there, about 140 px on a phone, where it is set in two lines for the purpose). */
const SWEEP_FLOW: [number, number] = [0.55, 1];
/** How dark the footer sits while it is still under the sheet: a shade, not a glow. */
const SHADE = 0.32;

/**
 * The footer, uncovered from beneath (direction 4.12; Inversa, Watts, Vooma): it is
 * `position: sticky; bottom: 0` under the CTA sheet, so the sheet scrolls away over it. While it is
 * still covered it sits in shade, lifting as it is revealed (scrubbed). At 60% revealed the wordmark
 * rises from its mask, then one gold glint passes across it.
 *
 * The uncover only runs when the footer fits the viewport and motion is allowed; otherwise (phones,
 * short windows, reduced motion, no JavaScript) the footer is in normal flow and the wordmark plays
 * when it enters view.
 */
export function FooterUncover({ children, className }: { children: ReactNode; className?: string }) {
  const sentinel = useRef<HTMLDivElement>(null);
  const footer = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const [fits, setFits] = useState(false);
  const size = useRef({ footer: 1, view: 1 });
  const uncover = fits && !reduce;

  useEffect(() => {
    const el = footer.current;
    if (!el) return;
    const measure = () => {
      size.current = { footer: Math.max(1, el.offsetHeight), view: Math.max(1, window.innerHeight) };
      setFits(el.offsetHeight <= window.innerHeight);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Where the footer's top would be in flow, against the viewport: 0 when it is at the bottom edge,
  // 1 when it is at the top. Revealed share = that × viewport height / footer height.
  const { scrollYProgress } = useScroll({ target: sentinel, offset: ["start end", "start start"] });
  const revealed = useTransform(scrollYProgress, (v) =>
    Math.min(1, Math.max(0, (v * size.current.view) / size.current.footer)),
  );
  const shade = useSpring(
    useTransform(revealed, (r) => SHADE * (1 - r)),
    scrubSpring,
  );

  const [risen, setRisen] = useState(false);
  useMotionValueEvent(revealed, "change", (r) => {
    if (!risen && r >= RISE_AT) setRisen(true);
  });

  // Keyboard focus landing in the footer while the sheet still covers it: the sticky footer is
  // already "on screen" to the browser, so native focus scrolling does nothing and the link stays
  // hidden. Scroll to the end (the footer is the last thing on the page) to uncover it. Pointer
  // focus is left alone: moving a link under a press would swallow the click.
  const lenis = useLenis();
  const onFocus = (e: FocusEvent<HTMLElement>) => {
    if (!uncover || !(e.target instanceof HTMLElement) || !e.target.matches(":focus-visible")) return;
    const end = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= end - 2) return;
    if (lenis) lenis.scrollTo("bottom");
    else window.scrollTo({ top: end });
  };

  return (
    <>
      <div ref={sentinel} aria-hidden className="h-0" />
      {/* Inside <main> (the uncover needs the CTA as a sibling), so the landmark is named explicitly. */}
      <footer
        ref={footer}
        role="contentinfo"
        onFocus={onFocus}
        data-uncover={uncover ? "on" : undefined}
        className={cn("relative z-0 data-[uncover=on]:sticky data-[uncover=on]:bottom-0", className)}
      >
        {children}
        <Wordmark play={risen} uncover={uncover} revealed={revealed} />
        {uncover && (
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-film" style={{ opacity: shade }} />
        )}
      </footer>
    </>
  );
}

const WORDS = [
  { text: "Greenline", italic: false, start: 0 },
  { text: "Bond", italic: true, start: 9 },
] as const;
const CHAR_COUNT = 13;

/**
 * "Greenline Bond" across the full width, cut by the bottom edge by 12% (direction 4.12); on a phone
 * in two lines, each across the width, so it holds the foot of a narrow screen. Letters
 * rise from the mask (0.7 s ease.arrive, char stagger 0.03), then a gold glint passes once
 * (1.2 s ease.settle): gold as light over --band-ink letters, never a resting gold fill.
 * The accessible name is the plain text; the split letters are hidden from assistive tech.
 *
 * Touch (docs/design/mobile.md 11): there is no pointer for the spotlight, so the glint is the light,
 * and instead of playing on its own it sweeps once across the letters scrubbed by the scroll: by the
 * uncovered share while the footer is uncovered from beneath, or by the wordmark's own way into view
 * when the footer is in normal flow (taller than the screen). Reduced motion: no glint at all.
 */
function Wordmark({ play, uncover, revealed }: { play: boolean; uncover: boolean; revealed: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const touch = useTouch();
  const sweep = touch && !reduce;
  const inView = useInView(ref, { once: true, amount: 0.6 });
  // While the footer is uncovered from beneath, the wordmark is "in view" behind the sheet long
  // before it can be seen, so only the reveal share starts it; in normal flow, entering view does.
  const go = uncover ? play : play || inView;
  const step = staggerStep(CHAR_COUNT, stagger.char);
  const riseEnd = duration.l + step * (CHAR_COUNT - 1);

  // The pointer light: gold where the pointer is (a radial mask on a gold copy of the letters),
  // trailing the pointer through scrubSpring; it fades in on enter and out on leave (0.3 s ease.ui).
  const box = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, scrubSpring);
  const smy = useSpring(my, scrubSpring);
  // The light is a fixed soft disc (globals.css .wm-spot) whose mask only moves: a composite, not a
  // repaint. A per-frame radial-gradient mask over background-clip:text letters made Chrome repaint
  // the huge layer tile by tile, and the tiles landed out of step (blocky gold).
  const sx = useMotionTemplate`${smx}px`;
  const sy = useMotionTemplate`${smy}px`;
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // A mouse only: a finger dragging over the letters would leave the light lit where it lifted.
    if (e.pointerType !== "mouse") return;
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (!lit || reduce) {
      smx.jump(x);
      smy.jump(y);
    }
    mx.set(x);
    my.set(y);
    if (!lit) setLit(true);
  };

  // Mask position of the glint band: 100% = off the left edge, 0% = off the right edge.
  const pos = useMotionValue(100);
  const maskPosition = useMotionTemplate`${pos}% 0%`;
  useEffect(() => {
    if (!go || reduce || sweep) return;
    const controls = animate(pos, 0, { duration: duration.xl, ease: ease.settle, delay: riseEnd });
    return () => controls.stop();
  }, [go, reduce, sweep, pos, riseEnd]);

  // Touch: the same band, its position scrubbed (linear progress, then scrubSpring).
  const { scrollYProgress: travel } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const sweepTarget = useMotionValue(100);
  const swept = useSpring(sweepTarget, scrubSpring);
  const sweepFrom = (v: number, [a, b]: [number, number]) => 100 * (1 - Math.min(1, Math.max(0, (v - a) / (b - a))));
  useMotionValueEvent(revealed, "change", (r) => {
    if (sweep && uncover) sweepTarget.set(sweepFrom(r, SWEEP));
  });
  useMotionValueEvent(travel, "change", (t) => {
    if (sweep && !uncover) sweepTarget.set(sweepFrom(t, SWEEP_FLOW));
  });
  useMotionValueEvent(swept, "change", (v) => {
    if (sweep) pos.set(v);
  });

  const letters = (glint: boolean) =>
    WORDS.map((w, wi) => (
      <span
        key={w.text}
        className={cn(
          "inline-block whitespace-nowrap",
          w.italic && "italic",
          wi > 0 && "ml-[0.18em]",
          // Phones: one word a line, Bond set to the right edge (the closing headline's lockup).
          "max-md:block",
          wi > 0 && "max-md:ml-0 max-md:text-right",
        )}
      >
        {Array.from(w.text).map((ch, ci) => {
          const i = w.start + ci;
          if (glint) {
            return (
              <span key={i} className="inline-block">
                {ch}
              </span>
            );
          }
          return (
            <motion.span
              key={i}
              data-reveal
              className="inline-block will-change-transform"
              initial="hidden"
              animate={go ? "shown" : "hidden"}
              // Reduced motion still pins y: the hydration render (reduce reads false) already set 110%.
              variants={
                reduce
                  ? { hidden: { opacity: 0, y: "0%" }, shown: { opacity: 1, y: "0%" } }
                  : { hidden: { y: "110%" }, shown: { y: "0%" } }
              }
              transition={reduce ? reducedFade : { duration: duration.l, ease: ease.arrive, delay: i * step }}
            >
              {ch}
            </motion.span>
          );
        })}
      </span>
    ));


  return (
    <div ref={ref} className="container-page relative mt-12 md:mt-16">
      <p className="sr-only">Greenline Bond</p>
      {/* The cut: the clip box ends 12% of the letter height above the baseline. */}
      <div
        ref={box}
        aria-hidden
        onPointerMove={onMove}
        onPointerLeave={() => setLit(false)}
        className="relative overflow-x-visible overflow-y-clip @container"
      >
        <div className="relative mb-[var(--wm-cut)] font-display text-[length:var(--wm-size)] leading-none font-light tracking-[-0.04em] whitespace-nowrap text-ink [--wm-cut:-0.29em] [--wm-size:calc(100cqw/6.08)] max-md:[--wm-size:calc(100cqw/3.86)]">
          <span className="block">{letters(false)}</span>
          {!reduce && (
            <motion.span
              className="wm-gold pointer-events-none absolute inset-0 block select-none"
              style={{
                maskImage: "linear-gradient(100deg, transparent 42%, #000 50%, transparent 58%)",
                WebkitMaskImage: "linear-gradient(100deg, transparent 42%, #000 50%, transparent 58%)",
                maskSize: "300% 100%",
                WebkitMaskSize: "300% 100%",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition,
                WebkitMaskPosition: maskPosition,
              }}
            >
              {letters(true)}
            </motion.span>
          )}
          <motion.span
            className="wm-gold wm-spot pointer-events-none absolute inset-0 block select-none"
            data-lit={lit ? "" : undefined}
            style={{ ["--sx" as string]: sx, ["--sy" as string]: sy }}
          >
            {letters(true)}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
