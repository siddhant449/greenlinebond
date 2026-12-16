"use client";

import { useEffect, useRef } from "react";
import { contact, sectionIds } from "@/data/site";
import { useInViewById, usePastHero, useScrollIntent } from "./use-past-hero";

/**
 * Phones only (< 768 px), after the hero: Call and WhatsApp as a pair of floating pills, inset from
 * the screen edges and the safe area (direction 2.5; Floema keeps one small floating button).
 *
 * They never cover what is being read: hidden while the reader scrolls down (and while the page
 * rests after that), they come back only when the reader scrolls up, as the header does
 * (translate, 0.45 s ease.settle in, ease.exit out; globals.css .bottom-bar; reduced motion: a
 * 0.2 s fade). They stay hidden over the closing section and the footer, which carry their own Call
 * and WhatsApp links. Behind them a short fade of the ground they float over (--bar-ground, read
 * from the chapter under the bar), so they never sit directly on text; each pill
 * has a hairline ring and a soft shadow, and WhatsApp takes the chapter's own primary colour, so
 * both hold on green and night grounds alike.
 */
/** The tokens read from the chapter under the bar, written as --bar-<token> (globals.css .bottom-bar). */
const TOKENS = ["ground", "cta", "cta-ink", "ink"] as const;

export function BottomBar() {
  const ref = useRef<HTMLDivElement>(null);
  const past = usePastHero(0);
  const overFooter = useInViewById(sectionIds.contact);
  const { dir } = useScrollIntent();
  const shown = past && !overFooter && dir === "up";

  // The chapter (or page) under the pills: its --ground for the fade behind them, its --cta and
  // --cta-ink for the WhatsApp pill (its own primary colour, so the pill never melts into a green
  // canvas) and its --ink for the hairline ring. Only while the pills are shown, five times a second at
  // most: asking what is under a point makes the browser lay the page out there and then.
  useEffect(() => {
    const bar = ref.current;
    if (!bar || !shown || !window.matchMedia("(max-width: 767px)").matches) return;
    let timer = 0;
    let last = "";
    const read = () => {
      timer = 0;
      const y = window.innerHeight - 36;
      const hit = document
        .elementsFromPoint(window.innerWidth / 2, y)
        .find((el) => !bar.contains(el) && el !== document.documentElement);
      const scope = hit?.closest<HTMLElement>("[data-chapter], [data-ground]") ?? document.documentElement;
      const cs = getComputedStyle(scope);
      const values = TOKENS.map((t) => cs.getPropertyValue(`--${t}`).trim());
      const key = values.join("|");
      if (values[0] && key !== last) {
        last = key;
        TOKENS.forEach((t, i) => bar.style.setProperty(`--bar-${t}`, values[i]));
      }
    };
    const onScroll = () => {
      if (!timer) timer = window.setTimeout(read, 200);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(timer);
    };
  }, [shown]);

  return (
    <div
      ref={ref}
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
