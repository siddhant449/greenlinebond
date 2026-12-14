import { Fragment } from "react";
import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { Chip } from "@/components/ui/chip";
import { LineReveal } from "@/components/ui/line-reveal";
import { Reveal } from "@/components/ui/reveal";
import { sectionIds } from "@/data/site";
import { LineArt, type ArtName } from "./benefits/line-art";
import styles from "./benefits/benefits.module.css";

/** Copy deck 9, recommended lines. Each names the products it is true of. */
const BENEFITS: { art: ArtName; title: string; text: string; products: string[] }[] = [
  {
    art: "wet",
    title: "Holds when wet.",
    text: "G6 and G9 are waterproof adhesives made for marine plywood, and G9 adds cross-linking for veneer and laminate.",
    products: ["G6", "G9"],
  },
  {
    art: "clock",
    title: "Full strength in 24.",
    text: "Join the surfaces 5 to 10 minutes after spreading; the bond forms in as little as 2 to 3 hours with G9, and G3, G6, G9 and G11 all reach full strength in 24 hours.",
    products: ["G3", "G6", "G9", "G11"],
  },
  {
    art: "grain",
    title: "Termites leave it alone.",
    text: "G3 and G11 are anti-termite adhesives, and G3 is made for a long working life in furniture.",
    products: ["G3", "G11"],
  },
];

/**
 * 6. The three benefits (copy deck 9) on the ochre chapter: warm light, its complement (indigo) as
 * the showcase. One screen, three columns, each with a line drawing that draws itself on view and
 * redraws when a fine pointer moves into its column (line-art.tsx)
 * (a laminated joint shedding water, the bond clock, intact end grain), the headline and the
 * particulars.
 *
 * Compact (phones, upright tablets; docs/design/mobile.md 6, CoMinVi's service rows): three rows,
 * the drawing small on the left (72 px, 112 px on an upright tablet), the title, text and chips on
 * the right, a hairline between. On touch screens the hover redraw has an alternate: each drawing
 * draws scrubbed with the scroll as its row crosses the lower two thirds of the screen, and stays
 * drawn (line-art.tsx).
 */
export function Benefits() {
  return (
    <Chapter id={sectionIds.benefits} chapter="ochre" labelledBy="benefits-title" className={styles.chapter}>
      <ChapterHead index="06" name="Why Greenline Bond" />
      <LineReveal
        as="h2"
        id="benefits-title"
        className="mt-6 font-display text-[clamp(36px,4.6vw,84px)] leading-[1] font-light tracking-[-0.03em] md:compact:text-[60px]"
        lines={[
          <Fragment key="l1">
            Water, deadlines, <em className="text-highlight">termites.</em>
          </Fragment>,
        ]}
      />
      <ol className="mt-10 grid gap-x-[var(--gutter)] gap-y-12 compact:mt-8 compact:gap-y-0 md:mt-14 md:grid-cols-3 md:compact:mt-12 md:compact:grid-cols-1">
        {BENEFITS.map((b, i) => (
          <li
            key={b.art}
            data-art-column
            className="flex flex-col border-t border-hairline pt-6 compact:grid compact:grid-cols-[72px_minmax(0,1fr)] compact:items-start compact:gap-x-5 compact:py-5 md:compact:grid-cols-[112px_minmax(0,1fr)] md:compact:gap-x-10 md:compact:py-8"
          >
            <LineArt name={b.art} delay={i * 0.12} className="size-[clamp(104px,15vh,150px)] compact:size-18 md:compact:size-28" />
            <Reveal index={i} count={3} delay={0.2} className="mt-6 compact:mt-0">
              <h3 className="font-display text-[clamp(24px,2.2vw,36px)] leading-[1.1] font-light tracking-[-0.015em] md:compact:text-[34px]">
                {b.title}
              </h3>
              <p className="type-small mt-3 max-w-[40ch] text-ink-2 compact:mt-2 md:compact:mt-3 md:compact:max-w-[54ch] md:compact:text-[17px]">{b.text}</p>
              <div className="mt-4 flex flex-wrap gap-2 compact:mt-3 md:compact:mt-4">
                {b.products.map((p) => (
                  <Chip key={p}>{p}</Chip>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
