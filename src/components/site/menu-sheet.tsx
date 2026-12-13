"use client";

import { useLenis } from "lenis/react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ThemeLine } from "@/components/ui/theme-toggle";
import { dealerCta, menuProducts, nav } from "@/data/site";
import { duration, ease, reducedFade, stagger } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Props = {
  /** clip-path the sheet grows from and shrinks back into: chipInset(chip), measured on click. */
  from: string;
  onClose: () => void;
};

/** clip-path inset() that matches the chip's rectangle, so the sheet grows out of it. */
export function chipInset(chip: HTMLElement | null) {
  if (!chip) return "inset(0px 0px 100% 100% round 999px)";
  const r = chip.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  return `inset(${r.top}px ${vw - r.right}px ${vh - r.bottom}px ${r.left}px round 999px)`;
}
const FULL = "inset(0px 0px 0px 0px round 0px)";

/**
 * The menu sheet (direction 2.5): grows from the Menu chip to full height on --ground (0.7 s
 * ease.join); links in display 300 at h2 size rise from masks at a 0.08 s line stagger; the products
 * are numbered in mono; the last line is "Light / Dark". Closing shrinks it back into the chip
 * (0.45 s ease.exit). Reduced motion: 0.2 s fades.
 */
export function MenuSheet({ from, onClose }: Props) {
  const reduce = usePrefersReducedMotion();
  const lenis = useLenis();
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => firstLink.current?.focus({ preventScroll: true }), reduce ? 0 : 250);
    return () => window.clearTimeout(t);
  }, [reduce]);

  const go = (href: string) => (e: React.MouseEvent) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    onClose();
    // After the sheet starts closing and the page scroll is released.
    window.setTimeout(() => {
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      if (lenis) lenis.scrollTo(target); // scroll-padding-top supplies the header offset
      else target.scrollIntoView();
      // Focus travels with the jump (as a native in-page link does), so the next Tab continues
      // from the chosen section instead of from the Menu chip at the top of the page.
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }, 60);
  };

  const linkDelay = (i: number) => (reduce ? 0 : 0.22 + i * stagger.line);

  return (
    <motion.div
      id="menu-sheet"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="ground-paper fixed inset-0 z-[-1] flex flex-col overflow-y-auto pt-[var(--header-h)] lg:hidden"
      data-lenis-prevent
      initial={reduce ? { opacity: 0, clipPath: FULL } : { clipPath: from }}
      animate={reduce ? { opacity: 1, clipPath: FULL } : { clipPath: FULL }}
      exit={
        reduce
          ? { opacity: 0, transition: reducedFade }
          : { clipPath: from, transition: { duration: duration.m, ease: ease.exit } }
      }
      transition={reduce ? reducedFade : { duration: duration.l, ease: ease.join }}
    >
      <div className="container-page flex flex-1 flex-col pt-6 pb-8">
        <nav aria-label="Menu">
          <ul>
            {nav.map((item, i) => (
              <li key={item.href} className="border-b border-hairline last:border-b-0">
                <span className="block overflow-clip py-[0.12em] -my-[0.12em]">
                  <motion.a
                    ref={i === 0 ? firstLink : undefined}
                    href={item.href}
                    onClick={go(item.href)}
                    className="type-h2 block py-2 text-ink"
                    initial={reduce ? { opacity: 0 } : { y: "110%" }}
                    animate={reduce ? { opacity: 1 } : { y: "0%" }}
                    transition={
                      reduce ? reducedFade : { duration: duration.l, ease: ease.arrive, delay: linkDelay(i) }
                    }
                  >
                    {item.label}
                  </motion.a>
                </span>
              </li>
            ))}
          </ul>
        </nav>

        <motion.ol
          aria-label="Products"
          className="type-label mt-8 space-y-1 text-ink-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduce ? reducedFade : { duration: duration.s, ease: ease.settle, delay: linkDelay(nav.length) }}
        >
          {menuProducts.map((p, i) => (
            <li key={p.code}>
              <a href={p.href} onClick={go(p.href)} className="inline-flex gap-3 py-1 hover:text-ink">
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  {p.code} {p.name}
                </span>
              </a>
            </li>
          ))}
        </motion.ol>

        <motion.div
          className="mt-auto flex flex-col gap-6 pt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduce ? reducedFade : { duration: duration.s, ease: ease.settle, delay: linkDelay(nav.length + 1) }}
        >
          <Button href={dealerCta.href} onClick={go(dealerCta.href)} arrow className="w-full md:hidden">
            {dealerCta.label}
          </Button>
          <ThemeLine />
        </motion.div>
      </div>
    </motion.div>
  );
}
