"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { ThemeMetaSync } from "@/components/ui/theme-toggle";
import { SmoothScroll } from "./smooth-scroll";

/**
 * App-wide providers. The wrappers here never change type, so the page tree is never remounted.
 * - next-themes: `data-theme` on <html>, set before first paint; light and dark are both first-class.
 *   Transitions are handled by the theme toggle (circle wipe / cross-fade / instant), not here.
 * - MotionConfig reducedMotion="user": Motion drops transform animations under reduced motion.
 *   Components that change their tree for reduced motion use usePrefersReducedMotion (hydration-safe).
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="system"
      enableSystem
      storageKey="greenline-theme"
      themes={["light", "dark"]}
    >
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <ThemeMetaSync />
        {children}
      </MotionConfig>
    </ThemeProvider>
  );
}
