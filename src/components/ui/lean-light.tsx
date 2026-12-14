"use client";

import { frame, motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { scrubSpring } from "@/lib/motion";
import { useMediaQuery, useTouch } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** How far the light leans, as a share of the canvas, with the pointer at the canvas edge. */
const LEAN = 0.03;

const clamp1 = (v: number) => Math.max(-1, Math.min(1, v));

/**
 * The ground's own light leans toward the pointer (docs/reference/interaction 10, after the Chrome
 * guide's pointer-written custom properties). Chapter renders it with `lean`: the chapter's painted
 * glow, moved onto this layer (globals.css .lean-light), shifts toward a fine pointer by at most 3% of
 * the canvas and trails it by 1.2 s ease.settle, so it reads as the light rather than a cursor effect.
 * No light is added. pointermove only stores the position; one read and one write per frame
 * (frame.read, frame.render), no React state. Keyboard and reduced motion: the light stays where it
 * is painted.
 *
 * Touch (docs/design/mobile.md, touch alternates): there is no pointer to lean toward, so the light
 * slides with the section's scroll instead (ScrollLight): from where it is painted, the top right
 * corner, to the centre of the canvas as the section passes through the screen, scrubbed.
 */
export function LeanLight() {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const touch = useTouch();
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const layer = ref.current;
    const ground = layer?.parentElement;
    if (!layer || !ground || !fine || reduce) return;
    let px = 0;
    let py = 0;
    let inside = false;
    let queued = false;
    const rest = () => {
      layer.style.removeProperty("--lean-x");
      layer.style.removeProperty("--lean-y");
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      inside = true;
      if (queued) return;
      queued = true;
      frame.read(() => {
        const r = ground.getBoundingClientRect();
        const nx = clamp1(((px - r.left) / r.width) * 2 - 1);
        const ny = clamp1(((py - r.top) / r.height) * 2 - 1);
        frame.render(() => {
          queued = false;
          if (!inside) return;
          layer.style.setProperty("--lean-x", `${(nx * LEAN * r.width).toFixed(1)}px`);
          layer.style.setProperty("--lean-y", `${(ny * LEAN * r.height).toFixed(1)}px`);
        });
      });
    };
    const onLeave = () => {
      inside = false;
      rest();
    };
    ground.addEventListener("pointermove", onMove, { passive: true });
    ground.addEventListener("pointerleave", onLeave);
    return () => {
      inside = false;
      ground.removeEventListener("pointermove", onMove);
      ground.removeEventListener("pointerleave", onLeave);
      rest();
    };
  }, [fine, reduce]);

  // Touch: false on the server and during hydration, so the first frame is the painted light below,
  // and ScrollLight starts from the same place (progress 0 = the painted top right corner).
  if (touch && !reduce) return <ScrollLight />;
  return <span ref={ref} aria-hidden="true" className="lean-light" />;
}

/**
 * The same glow, on a layer twice the canvas in each direction (inset -50%), so it can travel half the
 * canvas without the layer's edge ever entering the canvas. Painted where .lean-light paints it (the
 * section's 70% 90% at 100% 0%, restated for a box twice the size, offset by half), then translated
 * (-25%, +25%) of the layer, which brings it to the canvas centre, as the section's scroll progress
 * runs 0 → 1 (top of the section at the bottom of the screen → its foot at the top), through
 * scrubSpring. Transform only: the gradient is painted once.
 */
function ScrollLight() {
  const box = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, scrubSpring);
  const x = useTransform(p, [0, 1], ["0%", "-25%"]);
  const y = useTransform(p, [0, 1], ["0%", "25%"]);
  return (
    <span ref={box} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[-1]">
      <motion.span
        className="absolute -inset-1/2 will-change-transform"
        style={{
          x,
          y,
          backgroundImage:
            "radial-gradient(35% 45% at 75% 25%, color-mix(in oklab, var(--glow) var(--glow-a), transparent), transparent 68%)",
        }}
      />
    </span>
  );
}
