"use client";

import { animate, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { type MouseEvent, type PointerEvent, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { duration, ease, followSpring, moves, reducedFade, scrubSpring } from "@/lib/motion";
import { useMounted } from "@/lib/use-mounted";
import { useCompact, useMediaQuery } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import styles from "./film.module.css";

type FilmPlayerProps = {
  youtubeId: string;
  title: string;
  /** "03:19" */
  length: string;
  /** For screen readers: "3 minutes 19 seconds" */
  lengthSpoken: string;
  poster: { src: string; width: number; height: number; alt: string };
  /** The section headline (display-xl). Framed: set inside the frame along its top; otherwise its second line overlaps the poster's top edge. */
  heading: ReactNode;
  /** One line about the film, set on the picture's foot. */
  lede: string;
  /** v3: the poster is a rounded frame inside a chapter canvas (no page container; as tall as the screen leaves, one screen). */
  framed?: boolean;
};

/**
 * The film poster and its dialog (direction 4.8). A click-to-load facade: only the poster and this
 * leaf ship with the page; the youtube-nocookie iframe is created when the dialog opens and removed
 * when it closes, so no YouTube script or cookie loads until someone presses play.
 *
 * Poster: full bleed at the height of the screen; scrubbed, it opens from an inset frame to the
 * edges while the picture settles 1.08 → 1 (Dinesen's film frame, scaled up as you scroll in). Fine pointers get the 88 px "PLAY" disc (Vendredi): it rests at
 * the centre and follows the pointer over the poster (followSpring, motion.ts). Coarse pointers get a pill.
 * Dialog: native <dialog> (top layer, focus trap, Esc). The frame grows from the poster's rectangle
 * (0.7 s ease.join); closing fades out (0.45 s ease.exit). Reduced motion: 0.2 s opacity fades only.
 *
 * Compact (phones, upright tablets; docs/design/mobile.md 8): the poster runs across the whole canvas
 * (4:5 on a phone, 16:10 on an upright tablet), the headline sits over its foot instead of above it,
 * the running time moves to its top edge, and the disc rests at the centre (it follows only a fine
 * pointer). The whole poster is the play control, so a tap anywhere plays.
 */
export function FilmPlayer({ youtubeId, title, length, lengthSpoken, poster, heading, lede, framed }: FilmPlayerProps) {
  const reduce = usePrefersReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const lenis = useLenis();

  const mounted = useMounted();
  const scrub = mounted && !reduce;
  const compact = useCompact();
  const stageRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLAnchorElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const [open, setOpen] = useState(false);

  // Scrubbed (the object is scrubbed): as the poster's top travels from the bottom of the screen to
  // the top, the frame opens from an inset rectangle to full bleed (move 5, image reveal, tied to
  // scroll) and the picture inside settles from 1.08 to 1. Server HTML, no JS and reduced motion: full bleed.
  // Compact: the poster is most of the screen, so it is fully open by the time its top reaches 40%.
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start end", compact ? "start 0.4" : "start 0.15"] });
  const p = useSpring(scrollYProgress, scrubSpring);
  const side = compact ? 4 : 7;
  const clipValue = useTransform(p, (v) => {
    const k = 1 - Math.min(1, Math.max(0, v));
    return `inset(${(14 * k).toFixed(2)}% ${(side * k).toFixed(2)}% ${(4 * k).toFixed(2)}% ${(side * k).toFixed(2)}%)`;
  });
  const clip = scrub ? clipValue : null;
  const scale = useTransform(p, [0, 1], [moves.imageReveal.scaleFrom, 1], { clamp: true });

  // Framed, wider screens: the headline is set inside the frame, so while the frame is still inset it
  // rides the frame's top-left corner (offset by the same inset, in px of the stage), keeping its
  // padding to the picture's edge the whole way: no edge ever crosses the type.
  const stageSize = useRef({ w: 0, h: 0 });
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      stageSize.current = { w: el.offsetWidth, h: el.offsetHeight };
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const inset = (v: number) => 1 - Math.min(1, Math.max(0, v));
  const headX = useTransform(p, (v) => (inset(v) * side * stageSize.current.w) / 100);
  const headY = useTransform(p, (v) => (inset(v) * 14 * stageSize.current.h) / 100);
  const ride = scrub && framed && !compact;

  // The PLAY disc: rests at the centre, follows the pointer while it is over the poster.
  const [hovering, setHovering] = useState(false);
  const discX = useMotionValue(0);
  const discY = useMotionValue(0);
  const springX = useSpring(discX, followSpring);
  const springY = useSpring(discY, followSpring);

  const onPointerMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    discX.set(e.clientX - r.left - r.width / 2);
    discY.set(e.clientY - r.top - r.height / 2);
  };
  const onPointerLeave = () => {
    setHovering(false);
    discX.set(0);
    discY.set(0);
  };

  const openFilm = (e: MouseEvent<HTMLAnchorElement>) => {
    // Modified clicks (new tab) keep the plain link to YouTube; so does a page without JS.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    closing.current = false;
    dialog.showModal();
    lenis?.stop();
    setOpen(true);
  };

  const finishClose = useCallback(() => {
    const dialog = dialogRef.current;
    setOpen(false);
    lenis?.start();
    if (dialog?.open) dialog.close();
    closing.current = false;
    posterRef.current?.focus({ preventScroll: true });
  }, [lenis]);

  const closeFilm = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || closing.current) return;
    closing.current = true;
    const t = reduce ? reducedFade : { duration: duration.m, ease: ease.exit };
    animate(dialog, { opacity: 0 }, t).then(finishClose);
  }, [reduce, finishClose]);

  // Grow the frame from the poster's rectangle once the dialog is open.
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const frame = frameRef.current;
    const from = posterRef.current?.getBoundingClientRect();
    if (!dialog || !frame || !from) return;
    if (reduce) {
      animate(dialog, { opacity: [0, 1] }, reducedFade);
      return;
    }
    const to = frame.getBoundingClientRect();
    const sx = from.width / to.width;
    const sy = from.height / to.height;
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const t = { duration: duration.l, ease: ease.join };
    animate(dialog, { opacity: [0, 1] }, { duration: duration.m, ease: ease.ui });
    animate(frame, { x: [dx, 0], y: [dy, 0], scaleX: [sx, 1], scaleY: [sy, 1] }, t);
  }, [open, reduce]);

  // Esc (the dialog's cancel event) closes with the exit fade instead of snapping shut.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      closeFilm();
    };
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [closeFilm]);

  // If the component unmounts with the film open, give the page its scroll back.
  useEffect(() => () => lenis?.start(), [lenis]);

  const embed = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;

  return (
    <>
      {/* One grid cell holds the poster and, over it, the headline: framed, along the picture's top
          (inside the frame, on its falloff); compact, over its foot. */}
      <div
        className={cn(
          "relative compact:mt-6 compact:grid compact:grid-cols-1",
          framed ? "grid grid-cols-1" : "mt-6 md:mt-10",
        )}
      >
        {/* Not framed: the headline sits above the picture and the poster is pulled up under its second line. */}
        <motion.div
          className={cn(
            "pointer-events-none relative z-20 [&_em]:pr-[0.04em]",
            framed && "col-start-1 row-start-1 self-start px-5 pt-5 md:px-8 md:pt-7",
            "compact:col-start-1 compact:row-start-1 compact:self-end compact:px-0 compact:pt-0 compact:pb-6 compact:md:pb-9",
            !framed && "container-page",
          )}
          style={ride ? { x: headX, y: headY } : undefined}
        >
          {heading}
        </motion.div>

        <motion.div
          ref={stageRef}
          className={cn(
            "relative z-10",
            framed ? "col-start-1 row-start-1 overflow-hidden rounded-media" : "-mt-[calc(var(--text-display-xl)*0.96)]",
            // Compact: across the canvas, edge to edge (out through the canvas padding), square.
            "compact:col-start-1 compact:row-start-1 compact:mx-[calc(var(--margin)*-1)] compact:mt-0 compact:rounded-none",
          )}
          style={clip ? { clipPath: clip } : undefined}
        >
          <a
            ref={posterRef}
            href={`https://www.youtube.com/watch?v=${youtubeId}`}
            onClick={openFilm}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            aria-haspopup="dialog"
            aria-label={`Play film: ${title}, ${lengthSpoken}`}
            className={cn(
              "focus-on-media group relative block w-full overflow-hidden bg-surface",
              framed && "rounded-media",
              framed
                ? cn("aspect-[4/5] md:aspect-auto", styles.poster)
                : "aspect-[4/5] md:aspect-auto md:h-[min(100svh,56.25vw)] md:min-h-[32rem]",
              "compact:rounded-none compact:md:aspect-[16/10] compact:md:h-auto compact:md:min-h-0",
              finePointer && "cursor-none",
            )}
          >
            {/* The picture settles 1.08 → 1 as the frame opens (scrubbed; the frame itself never scales).
                Served as encoded (unoptimized): the frame is small, and a second lossy pass only softens it. */}
            <motion.div className="absolute inset-0" style={scrub ? { scale } : undefined}>
              <Image
                src={poster.src}
                alt={poster.alt}
                width={poster.width}
                height={poster.height}
                sizes="100vw"
                unoptimized
                className={cn("h-full w-full object-cover object-center", framed && styles.picture)}
              />
            </motion.div>
            {/* Low-key falloff: film colour at the top (under the headline) and the foot (the caption row). */}
            <span
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--film)_72%,transparent)_0%,transparent_34%,transparent_58%,color-mix(in_oklab,var(--film)_82%,transparent)_100%)]"
            />
            {/* Framed, wider screens: the headline is set on the picture's top left, so the light falls off
                there too (compact sets it over the foot instead, on the falloff above). */}
            {framed ? <span aria-hidden className={styles.scrim} /> : null}

            {/* Fine pointers: the PLAY disc (Vendredi), following. Compact: the disc, resting at the
                centre. Coarse pointers on wider screens and no-JS: the pill. */}
            {finePointer || compact ? (
              <motion.span
                aria-hidden
                className="film-play pointer-events-none absolute left-1/2 top-1/2 -ml-11 -mt-11 flex size-22 items-center justify-center rounded-full bg-elevated text-[var(--card-ink)]"
                style={finePointer ? { x: springX, y: springY } : undefined}
                animate={{ scale: hovering || !finePointer ? 1 : 0.86 }}
                transition={{ duration: duration.m, ease: ease.settle }}
              >
                <span className="type-label">Play</span>
                <FilmBadge length={length} />
              </motion.span>
            ) : (
              <span
                aria-hidden
                className="film-play btn btn-primary absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <PlayGlyph />
                <span>Play film</span>
              </span>
            )}

            {/* Caption row on the picture: the line under the headline, the running time. Compact: the
                running time along the top edge (the headline has the foot), the line under the picture. */}
            <span
              className={cn(
                "absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 pb-5 md:pb-8",
                framed ? "px-5 md:px-8" : "container-page",
                "compact:top-0 compact:bottom-auto compact:px-(--margin) compact:pt-5 compact:pb-0 compact:md:pt-7",
              )}
            >
              <span aria-hidden className="type-lede hidden max-w-[30ch] text-ink md:block compact:hidden">{lede}</span>
              <span className="type-label flex flex-col gap-1 text-ink-2 md:items-end md:text-right compact:w-full compact:flex-row compact:items-baseline compact:justify-between compact:text-left">
                <span className="whitespace-nowrap text-ink">
                  <span className="hidden sm:inline">Corporate </span>film <span aria-hidden>·</span>{" "}
                  <span className="tabular-nums">{length}</span>
                </span>
                <span>Plays from YouTube</span>
              </span>
            </span>
          </a>
        </motion.div>

        {/* Phones: the line sits under the picture (on wider screens it is on the picture, and this stays for screen readers). */}
        <div className={cn("mt-6 md:sr-only compact:not-sr-only", !framed && "container-page")}>
          <p className="type-lede max-w-[34ch] text-ink-2 compact:md:max-w-none">{lede}</p>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeFilm();
        }}
        className={cn(
          "ground-film fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none p-0 opacity-0",
          "backdrop:bg-transparent open:flex open:flex-col",
        )}
        data-lenis-prevent
      >
        <div className="container-page flex items-center justify-between gap-6 py-4 md:py-6">
          <p className="type-label min-w-0 truncate text-ink-2">
            {title} <span aria-hidden>·</span> <span className="tabular-nums">{length}</span>
          </p>
          <button type="button" onClick={closeFilm} className="btn btn-secondary" data-size="sm">
            <span>Close</span>
          </button>
        </div>
        <div
          className="flex flex-1 items-center justify-center px-0 pb-6 md:px-[clamp(20px,4vw,64px)] md:pb-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeFilm();
          }}
        >
          <div
            ref={frameRef}
            className="relative aspect-video w-full origin-center bg-film md:w-[min(100%,calc((100dvh-9rem)*16/9))]"
          >
            {open && (
              <iframe
                src={embed}
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

function PlayGlyph() {
  return (
    <svg aria-hidden viewBox="0 0 12 12" width="12" height="12" fill="currentColor" className="shrink-0">
      <path d="M2.5 1.5v9l8-4.5z" />
    </svg>
  );
}

/**
 * A ring of mono text round the PLAY disc, turning slowly (fancycomponents.dev text-along-path, MIT,
 * on a closed circle; the turn is a CSS idle loop at the drift tempo, 48 s, still under reduced motion). Vendredi's reel disc.
 */
function FilmBadge({ length }: { length: string }) {
  const text = `Play film · ${length} · Greenline Bond plant · `;
  return (
    <svg
      aria-hidden
      viewBox="0 0 160 160"
      className="pointer-events-none absolute -inset-9 size-[calc(100%+4.5rem)] animate-spin text-ink [animation-duration:48s] motion-reduce:animate-none"
    >
      <defs>
        <path id="film-badge-ring" d="M80,80 m-66,0 a66,66 0 1,1 132,0 a66,66 0 1,1 -132,0" />
      </defs>
      <text className="fill-current font-mono text-[12px] font-medium uppercase compact:text-[13px]">
        <textPath href="#film-badge-ring" startOffset="0" textLength={412} lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
    </svg>
  );
}
