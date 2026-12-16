"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/cn";
import { useCompact } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { dealerCta, nav } from "@/data/site";
import { MenuSheet } from "./menu-sheet";
import { useHeroMoving, usePastHero, useScrollIntent } from "./use-past-hero";

/**
 * Site header (direction 2.5). Over the hero stage it is transparent with light ink (tokens-stage),
 * frosted in the stage colour once the pin releases and the hero's copy starts to move under it;
 * after the hero it takes --ground at 92% with a 12 px blur and a bottom hairline, and collapses once
 * from 72 px (60 on phones) to 56 px, the logo scaling to 0.85 (0.45 s ease.join). Desktop
 * (≥ 1100 px): links, theme toggle, dealer pill. Below that: theme disc and a Menu chip that opens
 * the sheet; the dealer pill stays from 768 px up.
 *
 * Compact (phones, upright tablets): it slides away while the reader scrolls down and returns as
 * soon as they scroll up (translate, 0.45 s ease.settle; globals.css .site-header). It never hides
 * at the top, while the hero pin runs, while the menu is open, or while focus is inside it. Roomy
 * screens and reduced motion keep it fixed.
 */
export function Header() {
  const past = usePastHero(72);
  // Hero content moving under the header (the pin has released): frost it over the stage.
  const heroMoving = useHeroMoving();
  const frost = heroMoving && !past;
  const [open, setOpen] = useState(false);
  const chipRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const solid = past || open;
  const compact = useCompact();
  const reduce = usePrefersReducedMotion();
  const { dir, top } = useScrollIntent();
  const hidden = compact && !reduce && !open && !top && heroMoving && dir === "down";

  const close = useCallback(() => setOpen(false), []);

  // While the sheet is open: stop the page scroll, make the page inert, close on Escape.
  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main");
    const bar = document.getElementById("bottom-bar");
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    bar?.setAttribute("inert", "");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const chip = chipRef.current;
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      main?.removeAttribute("inert");
      bar?.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);
      chip?.focus({ preventScroll: true });
    };
  }, [open, lenis]);

  // Close if the viewport grows past the menu breakpoint.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 1100px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open]);

  return (
    <header
      data-solid={solid || undefined}
      data-compact={past || undefined}
      data-hidden={hidden || undefined}
      className={cn("site-header group/header fixed inset-x-0 top-0 z-50 text-ink", !solid && "tokens-stage")}
    >
      {/* The paper layer: fades in after the hero. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 border-b transition-[opacity,border-color] duration-450 ease-ui",
          solid
            ? "border-hairline bg-ground/92 opacity-100 backdrop-blur-[12px] compact:bg-ground/97 compact:backdrop-blur-none"
            : frost
              ? "border-hairline bg-stage/85 opacity-100 backdrop-blur-[12px] compact:bg-stage/95 compact:backdrop-blur-none"
              : "border-transparent opacity-0",
          open && "bg-ground",
        )}
      />
      <div
        className={cn(
          "relative container-page flex items-center gap-6 transition-[height] duration-450 ease-join",
          past && !open ? "h-[var(--header-h-compact)]" : "h-[var(--header-h)]",
        )}
      >
        <a
          href="#top"
          aria-label="Greenline Bond, back to top"
          className="relative -my-2 block shrink-0 py-2"
          onClick={(e) => {
            if (document.getElementById("top")) {
              e.preventDefault();
              setOpen(false);
              if (lenis) lenis.scrollTo(0);
              else window.scrollTo({ top: 0 });
            }
          }}
        >
          <Logo
            title=""
            className={cn(
              "h-9 w-auto origin-left transition-transform duration-450 ease-join md:h-10",
              past && !open && "scale-[0.85]",
            )}
          />
        </a>

        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <TextLink href={item.href} bare className="text-[0.9375rem] font-medium">
                  {item.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2 lg:gap-4">
          <ThemeToggle />
          <Button href={dealerCta.href} size="sm" className="hidden md:inline-flex">
            {dealerCta.label}
          </Button>
          <button
            ref={chipRef}
            type="button"
            aria-expanded={open}
            aria-controls={open ? "menu-sheet" : undefined}
            onClick={() => setOpen((o) => !o)}
            className={cn(
              "inline-flex h-11 min-w-[5.5rem] cursor-pointer items-center justify-center rounded-full px-4 text-[0.875rem] font-medium transition-colors duration-300 ease-ui lg:hidden",
              open ? "bg-ink text-ground" : "text-ink shadow-[inset_0_0_0_1px_var(--ink)]",
            )}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>{open && <MenuSheet key="menu" onClose={close} />}</AnimatePresence>
    </header>
  );
}
