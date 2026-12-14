"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { inViewOnce } from "@/lib/motion";

/**
 * The dealer line under the figures (numbers.tsx). It plays once, like any Reveal, but its cue is
 * the figures' list crossing 82 % of the screen, not its own top: the section is one screen tall, so
 * on a short laptop screen the line itself sits below 82 % with the section parked in view and would
 * otherwise wait for scroll that never comes. Reduced motion and no-JS as Reveal.
 */
export function AfterFigures({ watch, className, children }: { watch: string; className?: string; children: ReactNode }) {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const el = document.querySelector(watch);
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setPlay(true);
        io.disconnect();
      },
      { rootMargin: inViewOnce.margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [watch]);
  return (
    <Reveal play={play} delay={0.2} className={className}>
      {children}
    </Reveal>
  );
}
