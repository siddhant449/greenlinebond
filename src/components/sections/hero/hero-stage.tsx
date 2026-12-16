"use client";

import { useMotionValue, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import SeamStage, { preloadSeamStage, type SeamQuality } from "@/components/hero/seam-stage";
import { stageSpring } from "@/lib/motion";
import { useCompact } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useMounted } from "@/lib/use-mounted";
import { useIntroOpen } from "../intro/intro-state";
import styles from "./hero.module.css";
import { CALLOUTS, MOVING_AT, railStep } from "./steps";

type Mode = "live" | "loop" | "still";

/** "Now the bond." inks once when the last pack is down on the joint; the set state lights the G9 proof. */
const BOND_AT = 0.84;
const SET_AT = 0.9;
/** The man at the bench has the opening (scene.ts: the light leaves him over 0.1–0.24); the campaign mark goes with him. */
const BENCH_TO = 0.12;

const PHONE_TIER = "(max-width: 767px), (pointer: coarse) and (max-width: 1099px)";

/** Phones must hold a fine frame rate before they get the canvas (direction 4.1): median frame ≤ 34 ms. */
function framesAreFine(samples = 16): Promise<boolean> {
  return new Promise((resolve) => {
    const times: number[] = [];
    let last = 0;
    const tick = (now: number) => {
      if (last) times.push(now - last);
      last = now;
      if (times.length < samples) requestAnimationFrame(tick);
      else {
        times.sort((a, b) => a - b);
        resolve(times[Math.floor(times.length / 2)] <= 34);
      }
    };
    requestAnimationFrame(tick);
  });
}

function fallbackMode(): Mode {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const phone = window.matchMedia("(max-width: 767px)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return phone && !reduce && !c?.saveData && c?.effectiveType === "4g" ? "loop" : "still";
}

/**
 * The hero's client leaf: the pin track, the stage (WebGL, loop or still) and the scroll thresholds.
 * The copy is server HTML passed as children. The first paint is decided by html[data-seam] (boot
 * script) and CSS alone; this leaf can only downgrade "live" (phone frame rate, onError).
 * Thresholds are written as data attributes on the track, so the copy follows the stage without
 * React re-renders: data-bond (once), data-set, data-step and data-moving (scrubbed),
 * data-ready.
 * The WebGL ground and exposure follow the page theme (SeamStage `theme`; dark is the original stage).
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode | null>(null);
  const [quality, setQuality] = useState<SeamQuality>("high");
  const introOpen = useIntroOpen();
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const theme = mounted && resolvedTheme === "light" ? "light" : "dark";

  // Pinned: the track is taller than the screen and the stage stays one screen (sticky). Scroll draws
  // his scraper across, brings the second board down on that adhesive, lands the range on top, inks
  // "Now the bond." and runs the glint, scrubbed through stageSpring. Reduced motion
  // and the still / loop modes take the set state at once and the track drops to one screen (CSS).
  const progress = useMotionValue(0);
  const reduced = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  // The track's place and length are read when the layout changes, not on every scroll (a read there
  // forces a layout per frame). A one-screen track (before the pin) reads 0, so the spring never sweeps
  // down from 1 through the bond threshold.
  const raw = useMotionValue(0);
  const scrub = useSpring(raw, stageSpring);
  const pin = useRef({ top: 0, span: 0 });
  const scrubbed = mode === "live" && !reduced;
  const follow = useCallback(
    (y: number) => {
      const { top, span } = pin.current;
      raw.set(span > 1 ? Math.min(1, Math.max(0, (y - top) / span)) : 0);
    },
    [raw],
  );
  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const y = window.scrollY;
    pin.current = { top: r.top + y, span: r.height - window.innerHeight };
    follow(y);
  }, [follow]);
  useEffect(() => {
    if (mode === null) return;
    if (!scrubbed) {
      progress.set(1);
      return;
    }
    measure();
    scrub.jump(raw.get());
    progress.set(raw.get());
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => {
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, [mode, scrubbed, measure, scrub, raw, progress]);
  useMotionValueEvent(scrub, "change", (v) => {
    if (scrubbed) progress.set(v);
  });
  useMotionValueEvent(scrollY, "change", follow);

  const downgrade = useCallback(() => {
    const next = fallbackMode();
    document.documentElement.dataset.seam = next;
    setMode(next);
    window.dispatchEvent(new Event("glb-stage"));
  }, []);

  useEffect(() => {
    const initial = (document.documentElement.dataset.seam as Mode | undefined) ?? "still";
    if (initial !== "live") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from <html> after hydration
      setMode(initial);
      return;
    }
    const phone = window.matchMedia(PHONE_TIER).matches;
    preloadSeamStage(phone ? "low" : "high");
    setQuality(phone ? "low" : "high");
    if (!phone) {
      setMode("live");
      return;
    }
    let cancelled = false;
    framesAreFine().then((fine) => {
      if (cancelled) return;
      if (fine) setMode("live");
      else downgrade();
    });
    return () => {
      cancelled = true;
    };
  }, [downgrade]);

  // data-step (the rail step, 0 Spread … 3 Bond) and data-moving (the scrub has started) drive
  // the compact step caption: the CTAs give way to it, and its line swaps per step (hero.module.css).
  // --hp goes on the two rails that fill from it, not on the track, so a scrolled frame restyles eight
  // bars and not the whole hero.
  const stepRef = useRef(-1);
  const railsRef = useRef<HTMLElement[] | null>(null);
  const apply = useCallback((v: number) => {
    const t = trackRef.current;
    if (!t) return;
    railsRef.current ??= [...t.querySelectorAll<HTMLElement>("[data-hp]")];
    const hp = v.toFixed(3);
    for (const el of railsRef.current) el.style.setProperty("--hp", hp);
    if (v >= BOND_AT && t.dataset.bond === undefined) t.dataset.bond = "";
    t.toggleAttribute("data-set", v >= SET_AT);
    t.toggleAttribute("data-bench", v < BENCH_TO);
    t.toggleAttribute("data-closed", v >= BOND_AT);
    t.toggleAttribute("data-moving", v >= MOVING_AT);
    const step = railStep(v);
    if (step !== stepRef.current) {
      stepRef.current = step;
      t.dataset.step = String(step);
    }
  }, []);
  useMotionValueEvent(progress, "change", apply);
  useEffect(() => apply(progress.get()), [apply, progress]);

  // Callouts (the three.js css2d_label pattern): HTML labels pinned to points on the boards, placed
  // from the stage's projection after every frame; one shows per step of the storyboard.
  // Compact screens have the step caption instead: no callouts, and nothing to place per frame.
  const compact = useCompact();
  const calloutRefs = useRef<(HTMLDivElement | null)[]>([]);
  // The canvas's box and the labels' widths, read once per layout.
  const boxRef = useRef<{ w: number; h: number; ox: number; oy: number; room: number; widths: number[] } | null>(null);
  useEffect(() => {
    const media = trackRef.current?.querySelector("[data-media]");
    if (!media || compact) return;
    const forget = () => {
      boxRef.current = null;
    };
    const ro = new ResizeObserver(forget);
    ro.observe(media);
    void document.fonts?.ready.then(forget);
    return () => ro.disconnect();
  }, [compact]);
  const onFrame = useCallback((p: number, project: (x: number, y: number, z: number) => { x: number; y: number }) => {
    // The projection is in the canvas's box (.media): the whole sticky screen on wide screens, the
    // lower part of it where the copy stacks above (portrait windows), so place from its offset.
    let box = boxRef.current;
    if (!box) {
      const media = trackRef.current?.querySelector<HTMLElement>("[data-media]");
      if (!media) return;
      const w = media.clientWidth;
      box = boxRef.current = {
        w,
        h: media.clientHeight,
        ox: media.offsetLeft,
        oy: media.offsetTop,
        room: (media.parentElement?.clientWidth ?? w) - 12,
        widths: calloutRefs.current.map((el) => (el?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0),
      };
    }
    const { w, h, ox, oy, room, widths } = box;
    CALLOUTS.forEach((c, i) => {
      const el = calloutRefs.current[i];
      if (!el) return;
      const on = p >= c.from && p < c.to;
      const was = el.hasAttribute("data-on");
      if (on !== was) el.toggleAttribute("data-on", on);
      // Placed while it shows, and on the frame it goes (it fades where it stood).
      if (!on && !was) return;
      const s = project(c.at[0], c.at[1], c.at[2]);
      const x = ox + s.x * w;
      el.style.setProperty("--x", `${x.toFixed(1)}px`);
      el.style.setProperty("--y", `${(oy + s.y * h).toFixed(1)}px`);
      // Hang the label left of its leader near the right edge, or wherever it would run off the screen.
      el.toggleAttribute("data-flip", s.x > 0.66 || x + 10 + (widths[i] ?? 0) > room);
    });
  }, []);

  const onReady = useCallback(() => {
    trackRef.current?.setAttribute("data-ready", "");
    performance.mark("seam-ready");
    window.dispatchEvent(new Event("glb-stage"));
  }, []);

  return (
    <div ref={trackRef} className={styles.track} data-hero-track="" data-scrub={scrubbed ? "" : undefined}>
      <div className={styles.sticky}>
        <div className={styles.media} data-media="" aria-hidden="true">
          <div className={styles.poster} />
          {/* The stage's first frame as a picture, placed by first-frame.tsx; the canvas fades in over it. */}
          <div className={styles.first} />
          <picture className={styles.still}>
            <source
              media="(max-width: 767px), (max-aspect-ratio: 1/1)"
              srcSet="/media/seam/seam-set-portrait-800.avif"
              type="image/avif" />
            {/* Pre-encoded AVIF with art direction; next/image would re-encode it. */}
            <img
              src="/media/seam/seam-set-1600.avif"
              srcSet="/media/seam/seam-set-800.avif 800w, /media/seam/seam-set-1600.avif 1600w"
              sizes="100vw"
              alt=""
              width={1600}
              height={1000}
              // Hidden while the stage is live, and a hidden lazy picture is never fetched.
              loading="lazy"
              decoding="async"
            />
          </picture>
          {mode === "loop" && (
            <video
              className={styles.loop}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/media/seam/seam-close-poster.jpg"
            >
              <source src="/media/seam/seam-close.webm" type="video/webm" />
              <source src="/media/seam/seam-close.mp4" type="video/mp4" />
            </video>
          )}
          {mode === "live" && (
            <SeamStage
              progress={progress}
              smoothing={0}
              quality={quality}
              theme={theme}
              lit={introOpen}
              lightUp={false}
              onFrame={compact ? undefined : onFrame}
              onReady={onReady}
              onError={downgrade}
            />
          )}
          <div className={styles.light} />
          <div className={styles.scrim} />
          <div className={styles.grain} />
        </div>
        {mode === "live" &&
          !compact &&
          CALLOUTS.map((c, i) => (
            <div
              key={c.step}
              ref={(el) => {
                calloutRefs.current[i] = el;
              }}
              aria-hidden="true"
              className={styles.callout}
              data-below={c.below ? "" : undefined}
            >
              <span className={styles.calloutText}>
                <span className="text-band-label">{c.step}</span> {c.text}
              </span>
            </div>
          ))}
        {children}
      </div>
    </div>
  );
}
