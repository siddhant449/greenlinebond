"use client";

import { frame } from "motion/react";
import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/use-media-query";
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
 * (frame.read, frame.render), no React state. Touch, keyboard and reduced motion: the light stays
 * where it is painted.
 */
export function LeanLight() {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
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

  return <span ref={ref} aria-hidden="true" className="lean-light" />;
}
