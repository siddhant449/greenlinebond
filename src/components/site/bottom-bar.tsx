"use client";

import { contact, sectionIds } from "@/data/site";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useInViewById, usePastHero, useScrollIntent } from "./use-past-hero";

/**
 * Phones only (< 768 px), after the hero: Call and WhatsApp as a pair of floating pills, inset from
 * the screen edges and the safe area (direction 2.5; Floema keeps one small floating button). It
 * stays out of the way while the reader scrolls down and returns when they scroll up or rest
 * (translate, 0.45 s ease.settle in, ease.exit out; globals.css .bottom-bar), and it hides while the
 * closing section and footer are in view. Reduced motion: no direction hiding, a 0.2 s fade.
 */
export function BottomBar() {
  const past = usePastHero(0);
  const overFooter = useInViewById(sectionIds.contact);
  const { dir, idle } = useScrollIntent();
  const reduce = usePrefersReducedMotion();
  const shown = past && !overFooter && (reduce || idle || dir !== "down");
  return (
    <div
      id="bottom-bar"
      aria-hidden={!shown || undefined}
      inert={!shown || undefined}
      data-hidden={!shown || undefined}
      className="bottom-bar md:hidden"
    >
      <a href={contact.phoneHref} className="bar-pill bar-pill-call">
        Call
      </a>
      {/* [CONFIRM: WhatsApp number] see src/data/site.ts */}
      <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="bar-pill bar-pill-wa">
        WhatsApp
      </a>
    </div>
  );
}
