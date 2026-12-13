"use client";

import { cn } from "@/lib/cn";
import { contact, sectionIds } from "@/data/site";
import { useInViewById, usePastHero } from "./use-past-hero";

/**
 * Phones only (< 768 px), after the hero: a fixed 56 px bar, Call and WhatsApp (direction 2.5).
 * It hides while the closing section and footer are in view. Slides on transform only (0.45 s).
 */
export function BottomBar() {
  const past = usePastHero(0);
  const overFooter = useInViewById(sectionIds.contact);
  const shown = past && !overFooter;
  return (
    <div
      id="bottom-bar"
      aria-hidden={!shown || undefined}
      inert={!shown || undefined}
      className={cn(
        "ground-paper fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-hairline pb-[env(safe-area-inset-bottom)] md:hidden",
        "transition-transform duration-450",
        shown ? "translate-y-0 ease-settle" : "translate-y-full ease-exit",
      )}
    >
      <a href={contact.phoneHref} className="flex h-14 items-center justify-center gap-2 border-r border-hairline text-[0.9375rem] font-medium">
        Call
      </a>
      {/* [CONFIRM: WhatsApp number] see src/data/site.ts */}
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 items-center justify-center bg-cta text-[0.9375rem] font-medium text-cta-ink"
      >
        WhatsApp
      </a>
    </div>
  );
}
