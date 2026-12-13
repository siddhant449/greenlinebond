"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { cancelFrame, frame } from "motion/react";
import { useEffect } from "react";
import { lenisOptions } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * The single Lenis instance for the app, mounted as a childless sibling of the page tree,
 * never as a wrapper: the reduced-motion preference flips after hydration (and can change
 * mid-session), and wrapping the page conditionally would remount the whole tree. A childless
 * root `ReactLenis` still creates the root instance, and `useLenis()` reads it from the root store.
 *
 * Lenis smooths the native window scroll, so Motion's `useScroll` reads it directly. Lenis's
 * own RAF is off (`autoRaf: false`); it is stepped from Motion's frame loop so scroll and
 * every scroll-linked Motion value update in the same frame.
 *
 * Reduced motion: no Lenis at all (native scroll).
 */
export function SmoothScroll() {
  const reduceMotion = usePrefersReducedMotion();

  // Hydrated: switch off the CSS reveal failsafe (globals.css) so it never fights Motion.
  useEffect(() => {
    document.documentElement.classList.add("js-ready");
  }, []);

  if (reduceMotion) return null;
  return (
    <>
      <ReactLenis root options={lenisOptions} />
      <LenisFrameDriver />
    </>
  );
}

function LenisFrameDriver() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    const step = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(step, true);
    return () => cancelFrame(step);
  }, [lenis]);
  return null;
}
