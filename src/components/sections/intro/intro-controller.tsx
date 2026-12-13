"use client";

import { useEffect } from "react";
import { endIntro, openIntro } from "./intro-state";

/** When the paper starts to split, and when the intro is over (ms from its first frame). */
const SPLIT_MS = 1100;
const END_MS = 1600;

/**
 * The intro itself is pure CSS and runs from the first paint (intro.module.css), so it never waits
 * for hydration and ends by itself; skipping on any input is handled by the boot script from the
 * first frame. This leaf only tells the hero when the seam opens (the stage's key light comes up
 * under it) and marks the end. It reads the CSS animation's own clock, so a late hydration stays
 * in step.
 */
export function IntroController({ targetId }: { targetId: string }) {
  useEffect(() => {
    const c = document.documentElement.classList;
    if (!c.contains("intro") || c.contains("intro-done")) return;
    const clock = document.getElementById(targetId)?.getAnimations?.()[0]?.currentTime;
    const t = typeof clock === "number" ? clock : performance.now();
    const split = window.setTimeout(openIntro, Math.max(0, SPLIT_MS - t));
    const end = window.setTimeout(endIntro, Math.max(0, END_MS - t));
    return () => {
      window.clearTimeout(split);
      window.clearTimeout(end);
    };
  }, [targetId]);

  return null;
}
