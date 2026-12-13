"use client";

// Source: fancycomponents.dev "parallax-floating" (github.com/danielpetho/fancy), MIT licence, copyright (c) Daniel Petho.
// Adapted for Greenline Bond (our tokens, easings and reduced-motion rules).

import { useAnimationFrame, useInView } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Source: fancycomponents.dev "parallax-floating" (github.com/danielpetho/fancy), MIT licence,
 * copyright (c) Daniel Petho. Adapted to the Greenline motion spec: elements float at different
 * depths and drift against the pointer, each easing toward its target with a time constant (a
 * critically damped follow, frame-rate independent: no spring, no overshoot). The loop runs only while the block is on screen,
 * only for a fine pointer, and not at all under reduced motion (the elements then simply sit still).
 */

type Entry = { el: HTMLElement; depth: number; x: number; y: number };
type Ctx = { register: (id: string, el: HTMLElement, depth: number) => void; unregister: (id: string) => void };
const FloatingContext = createContext<Ctx | null>(null);

export function Floating({
  children,
  className,
  /** Pixels of travel per unit of depth at the block's edge. Negative: elements move against the pointer. */
  sensitivity = -1,
  /** Follow time constant in seconds (duration.l): frame-rate independent, no overshoot. */
  tau = 0.7,
}: {
  children: ReactNode;
  className?: string;
  sensitivity?: number;
  tau?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const entries = useRef(new Map<string, Entry>());
  const pointer = useRef({ x: 0, y: 0 });
  const reduce = usePrefersReducedMotion();
  const fine = useMediaQuery("(pointer: fine)");
  const inView = useInView(ref);
  const live = fine && !reduce && inView;

  useEffect(() => {
    if (!live) return;
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      // Clamped to the block's own edges, so travel peaks at the edge however far away the pointer is.
      const hw = r.width / 2;
      const hh = r.height / 2;
      pointer.current = {
        x: Math.max(-hw, Math.min(hw, e.clientX - (r.left + hw))),
        y: Math.max(-hh, Math.min(hh, e.clientY - (r.top + hh))),
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [live]);

  useEffect(() => {
    if (live) return;
    // Back to rest when the loop stops (reduced motion switched on, or a coarse pointer).
    entries.current.forEach((e) => {
      e.x = 0;
      e.y = 0;
      e.el.style.transform = "";
    });
  }, [live]);

  useAnimationFrame((_, delta) => {
    if (!live) return;
    const k = 1 - Math.exp(-Math.min(delta, 1000 / 30) / 1000 / tau);
    entries.current.forEach((e) => {
      const strength = (e.depth * sensitivity) / 20;
      e.x += (pointer.current.x * strength - e.x) * k;
      e.y += (pointer.current.y * strength - e.y) * k;
      e.el.style.transform = `translate3d(${e.x.toFixed(2)}px, ${e.y.toFixed(2)}px, 0)`;
    });
  });

  const register = useCallback((id: string, el: HTMLElement, depth: number) => {
    entries.current.set(id, { el, depth, x: 0, y: 0 });
  }, []);
  const unregister = useCallback((id: string) => {
    entries.current.delete(id);
  }, []);

  return (
    <FloatingContext.Provider value={{ register, unregister }}>
      <div ref={ref} className={cn("pointer-events-none absolute inset-0", className)}>
        {children}
      </div>
    </FloatingContext.Provider>
  );
}

export function FloatingElement({
  id,
  children,
  className,
  depth = 1,
}: {
  /** Stable id (no Math.random in render). */
  id: string;
  children: ReactNode;
  className?: string;
  depth?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const ctx = useContext(FloatingContext);
  useEffect(() => {
    if (!ref.current || !ctx) return;
    ctx.register(id, ref.current, depth);
    return () => ctx.unregister(id);
  }, [ctx, id, depth]);
  return (
    <div ref={ref} className={cn("absolute will-change-transform", className)}>
      {children}
    </div>
  );
}
