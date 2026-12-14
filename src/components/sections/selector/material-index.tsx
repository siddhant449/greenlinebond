"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { Arrow } from "@/components/ui/arrow";
import { StockImage } from "@/components/ui/stock-image";
import { TextLink } from "@/components/ui/text-link";
import { bondTimeSentence, materials, productByCode } from "@/data/products";
import type { StockName } from "@/data/stock";
import { cn } from "@/lib/cn";
import { duration, ease, moves, reducedFade, tr } from "@/lib/motion";
import { useCompact } from "@/lib/use-media-query";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import styles from "./selector.module.css";
import { WordRow } from "./word-row";

/** The photograph behind each material: where that material ends up. */
const PHOTO: Record<string, { name: StockName; focus?: string; alt: string }> = {
  furniture: { name: "walnut-kitchen", focus: "50% 60%", alt: "A kitchen with walnut cabinetry and wooden stools" },
  "marine-ply": { name: "marine-hull", focus: "50% 40%", alt: "A wooden boat hull on stands in a boatyard" },
  "marine-ply-fast": { name: "ply-stack", focus: "50% 50%", alt: "The edge of a stack of plywood sheets" },
  veneer: { name: "veneer-light", focus: "50% 40%", alt: "A figured wood veneer panel in slatted light" },
  laminate: { name: "craft-panel", focus: "50% 45%", alt: "A craftsman fitting a laminated panel outside a workshop" },
  acrylic: { name: "dark-kitchen", focus: "70% 50%", alt: "A kitchen with high-gloss cabinet fronts" },
  pvc: { name: "dark-kitchen", focus: "20% 55%", alt: "Kitchen cabinet fronts and a speckled worktop" },
  charcoal: { name: "charcoal-panel", focus: "50% 50%", alt: "A dark slatted ceiling of panels in a geometric pattern" },
};

/**
 * The selector (copy deck 8) as a Hut 8-style typographic index: the materials in display type down
 * the left, one chosen at a time (hover, focus or click; arrow keys move). The rows not chosen stand
 * back at 45 % ink (4.3:1 on the Prussian ground, large text); the chosen row is in full ink, the
 * house arrow slides in ahead of it (0.45 s ease.settle) and its code, shown on every row in mono at
 * the right (so the two marine plywood rows read apart), becomes a chip that seats (ease.seat, the
 * screen's one overshoot). The answer stands at the right: the material's photograph (crossfade,
 * 0.45 s), "Laminate. Use G9." with the code in the chapter's showcase colour, why, the bond time and
 * the sizes. Radio-group semantics.
 *
 * Compact (phones, upright tablets; docs/design/mobile.md 5): answer first. The photograph runs the
 * full width (46 svh) with the answer over its foot on a scrim (selector.module.css), the italic in
 * mint as on every dark ground; under it the materials are a row of
 * words that snaps to the centre (word-row.tsx), and the centred word is the choice. A change
 * crossfades the photo and the answer (0.45 s ease.ui) and the answer's line rises from its mask
 * (0.7 s ease.arrive). Both layouts are in the server HTML; CSS shows one.
 */
export function MaterialIndex() {
  // The selection, the direction of travel (+1 down the list, −1 up) for the photo wipe, and whether
  // it has changed since the server render (the chip seats only on a change, never on first paint).
  const [sel, setSel] = useState({ i: 4, dir: 1, moved: false });
  const active = sel.i;
  const dir = sel.dir;
  const setActive = useCallback(
    (i: number) => setSel((s) => (s.i === i ? s : { i, dir: i > s.i ? 1 : -1, moved: true })),
    [],
  );
  const reduce = usePrefersReducedMotion();
  const compact = useCompact();
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const m = materials[active];
  const p = productByCode[m.use];
  const photo = PHOTO[m.id];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = materials.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? Math.min(last, active + 1)
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? Math.max(0, active - 1)
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    rows.current[next]?.focus();
  };

  return (
    <div className="grid-page items-stretch gap-y-8 compact:flex compact:flex-col compact:gap-y-0">
      <div
        role="radiogroup"
        aria-label="You are bonding"
        onKeyDown={onKey}
        className="col-span-full flex flex-col compact:hidden md:col-span-4 lg:col-span-7"
      >
        {materials.map((row, i) => {
          const on = i === active;
          return (
            <button
              key={row.id}
              ref={(el) => {
                rows.current[i] = el;
              }}
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              // Only real pointer travel selects: with smooth scroll, rows slide under a still
              // pointer and would otherwise flip the selection (docs/reference/interaction, 2).
              onPointerMove={(e) => {
                if (e.pointerType === "mouse" && (e.movementX || e.movementY) && !on) setActive(i);
              }}
              onFocus={() => setActive(i)}
              className="group flex items-center justify-between gap-6 border-b border-hairline py-[clamp(6px,0.9vh,12px)] text-left first:border-t md:py-[clamp(4px,0.6vh,12px)]"
            >
              <span className="relative flex min-w-0 items-center">
                {/* The chosen row: the house arrow slides in ahead of the label, which steps aside for it. */}
                <span aria-hidden="true" className={cn(styles.arrow, "absolute top-1/2 left-0 text-ink")} data-on={on ? "" : undefined}>
                  <Arrow className="size-[clamp(18px,min(1.7vw,2.6vh),30px)]" />
                </span>
                <span
                  className={cn(
                    styles.label,
                    // Bounded by the height too (layout pass): eight rows must fit one laptop screen.
                    "font-display text-[clamp(24px,min(2.7vw,4.2vh),48px)] leading-[1.08] font-light tracking-[-0.02em]",
                    on ? "text-ink" : "text-ink/45 group-hover:text-ink/70",
                  )}
                  data-on={on ? "" : undefined}
                >
                  {row.label}
                </span>
              </span>
              {/* Every row names its adhesive on the right (so the two marine plywood rows read apart);
                  the chosen row's code is a chip that seats (the screen's one ease.seat). */}
              <span className="flex h-7 w-14 shrink-0 items-center justify-end">
                {on ? (
                  <motion.span
                    key={row.id}
                    className="inline-flex h-7 items-center rounded-full bg-ink px-3 font-mono text-[0.8125rem] leading-none text-ground tabular-nums"
                    initial={sel.moved ? (reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6 }) : false}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={reduce ? reducedFade : { duration: duration.m, ease: ease.seat }}
                  >
                    {row.use}
                  </motion.span>
                ) : (
                  <span className="font-mono text-[0.8125rem] leading-none text-ink/45 tabular-nums transition-colors duration-300 ease-ui group-hover:text-ink/70">
                    {row.use}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative col-span-full flex flex-col md:col-span-4 lg:col-span-5" aria-live="polite">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-media md:aspect-auto md:min-h-[26svh] md:flex-1 compact:aspect-auto compact:h-[46svh] compact:min-h-[300px] compact:flex-none md:compact:h-[44svh]">
          {/* Directional wipe (docs/reference/interaction, 2: Osmo directional list hover, Codrops menu
              image hover): the new photo opens over the old one from the side of travel while its image
              drifts 6 % into place; the old one stays beneath until covered, so no frame is blank. */}
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={photo.name + photo.focus}
              custom={dir}
              className="absolute inset-0 overflow-hidden"
              variants={{
                from: (d: number) =>
                  reduce || compact
                    ? { opacity: 0, zIndex: 1 }
                    : { opacity: 1, clipPath: d > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)", zIndex: 1 },
                on: {
                  opacity: 1,
                  clipPath: "inset(0% 0% 0% 0%)",
                  zIndex: 1,
                  transition: reduce ? reducedFade : compact ? tr("m", "ui") : tr("m", "settle"),
                },
                out: { zIndex: 0, opacity: 0, transition: { opacity: { delay: duration.m, duration: 0 } } },
              }}
              initial="from"
              animate="on"
              exit="out"
            >
              <motion.div
                className="absolute inset-0"
                initial={reduce || compact ? false : { y: `${dir * 6}%`, scale: 1.06 }}
                animate={{ y: "0%", scale: 1.06, transition: tr("m", "settle") }}
              >
                <StockImage name={photo.name} alt={photo.alt} focus={photo.focus} sizes="(min-width: 1100px) 36vw, 90vw" className="size-full" />
              </motion.div>
            </motion.div>
          </AnimatePresence>
          {/* Compact: the answer over the photograph's foot. */}
          <div aria-hidden="true" className={cn(styles.scrim, "pointer-events-none absolute inset-0 z-[2] roomy:hidden")} />
          <div className="absolute inset-x-0 bottom-0 z-[3] roomy:hidden">
            <AnimatePresence initial={false}>
              <motion.div
                key={m.id}
                className="absolute inset-x-0 bottom-0 px-4 pt-4 pb-4 md:px-7 md:pb-7"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: reduce ? reducedFade : tr("m", "ui") }}
                exit={{ opacity: 0, transition: { duration: duration.xs, ease: ease.exit } }}
              >
                <p className="overflow-clip pb-[0.08em] font-display text-[30px] leading-[1.05] font-light tracking-[-0.02em] text-ink md:text-[48px]">
                  <motion.span
                    className="block"
                    initial={reduce ? false : { y: moves.maskRise.from }}
                    animate={{ y: "0%", transition: moves.maskRise.transition }}
                  >
                    {m.result} <em className="text-mint">Use {m.use}.</em>
                  </motion.span>
                </p>
                <p className="type-small mt-2 max-w-[46ch] text-ink/90 md:mt-3 md:text-[17px]">
                  {m.why} Bond in {bondTimeSentence(p)}.
                </p>
                <div className="mt-3 md:mt-4">
                  <TextLink href={p.pageHref} arrow>
                    View {p.code}
                  </TextLink>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="mt-6 compact:hidden">
          <p className="font-display text-[clamp(28px,2.6vw,46px)] leading-[1.05] font-light tracking-[-0.02em]">
            {m.result} <em className="text-highlight">Use {m.use}.</em>
          </p>
          <p className="type-small mt-3 max-w-[46ch] text-ink-2">
            {m.why} Bond in {bondTimeSentence(p)}. {p.sizeRange.replace(" to ", "–")} packs.
          </p>
          <div className="mt-4">
            <TextLink href={p.pageHref} arrow>
              View {p.code}, {p.name}
            </TextLink>
          </div>
        </div>
      </div>

      <WordRow active={active} onChange={setActive} className="mt-6 roomy:hidden md:mt-8" />
    </div>
  );
}
