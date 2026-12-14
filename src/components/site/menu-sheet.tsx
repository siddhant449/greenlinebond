"use client";

import { useLenis } from "lenis/react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ThemeLine } from "@/components/ui/theme-toggle";
import { dealerCta, menuProducts, nav } from "@/data/site";
import { duration, ease, reducedFade, stagger, staggerDelay, tr } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Props = {
  onClose: () => void;
};

const SHUT = "inset(0% 0% 100% 0%)";
const OPEN = "inset(0% 0% 0% 0%)";

/** Lid colour per product code (the product module's own tokens; the dot is the product, not a page colour). */
const lid = (code: string) => `var(--lid-${code.toLowerCase()})`;
const rim = (code: string) => `inset 0 0 0 1px var(--rim-${code.toLowerCase()})`;

/**
 * The menu sheet (direction 2.5; Lightweight's full-height sheet, docs/reference/motion/awwwards.md
 * "Mobile"): a straight top-down wipe on --ground (clip-path, 0.7 s ease.settle), then every row
 * rises from its own mask in reading order at the line stagger (capped so the last starts by 0.6 s):
 * the five links in display at h2 size, the four products (lid dot, code in the display face, name),
 * then the dealer button and Light / Dark right under the lists. Closing wipes it back up (0.45 s
 * ease.exit). Reduced motion: 0.2 s fades. Rows are at least 48 px tall; focus rings are drawn inside
 * the rows so the masks cannot clip them.
 */
export function MenuSheet({ onClose }: Props) {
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

  // One sequence: five links, four products, then the actions. The wipe uncovers the top rows first.
  const count = nav.length + menuProducts.length + 1;
  const rise = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: reducedFade }
      : {
          initial: { y: "110%" },
          animate: { y: "0%" },
          transition: { duration: duration.l, ease: ease.arrive, delay: staggerDelay(i, count, stagger.line, 0.12) },
        };

  return (
    <motion.div
      id="menu-sheet"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="ground-paper fixed inset-0 z-[-1] flex flex-col overflow-y-auto pt-[var(--header-h)] lg:hidden"
      data-lenis-prevent
      initial={reduce ? { opacity: 0 } : { clipPath: SHUT }}
      animate={reduce ? { opacity: 1 } : { clipPath: OPEN }}
      exit={reduce ? { opacity: 0, transition: reducedFade } : { clipPath: SHUT, transition: tr("m", "exit") }}
      transition={reduce ? reducedFade : tr("l", "settle")}
    >
      <div className="container-page pt-2 pb-[calc(32px+env(safe-area-inset-bottom))] md:pt-6">
        <nav aria-label="Menu">
          <ul>
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-clip border-b border-hairline last:border-b-0">
                <motion.a
                  ref={i === 0 ? firstLink : undefined}
                  href={item.href}
                  onClick={go(item.href)}
                  className="type-h2 focus-inset flex min-h-14 items-center py-2 text-ink"
                  {...rise(i)}
                >
                  {item.label}
                </motion.a>
              </li>
            ))}
          </ul>
        </nav>

        <ol aria-label="Products" className="mt-8 grid border-t border-hairline md:grid-cols-2 md:gap-x-(--gutter)">
          {menuProducts.map((p, i) => (
            <li key={p.code} className="overflow-clip border-b border-hairline">
              <motion.a
                href={p.href}
                onClick={go(p.href)}
                className="focus-inset group flex min-h-14 items-center gap-4 py-2"
                {...rise(nav.length + i)}
              >
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: lid(p.code), boxShadow: rim(p.code) }}
                />
                <span className="w-14 shrink-0 font-display text-[1.75rem] leading-none font-light tracking-[-0.02em] text-ink">
                  {p.code}
                </span>
                <span className="type-small text-ink-2 transition-colors duration-300 ease-ui group-hover:text-ink">{p.name}</span>
              </motion.a>
            </li>
          ))}
        </ol>

        <motion.div
          className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={
            reduce
              ? reducedFade
              : { duration: duration.l, ease: ease.settle, delay: staggerDelay(count - 1, count, stagger.line, 0.12) }
          }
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
