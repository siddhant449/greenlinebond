import { Fragment } from "react";
import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { Counter } from "@/components/ui/counter";
import { LineReveal } from "@/components/ui/line-reveal";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { dealerCta, sectionIds } from "@/data/site";
import { cn } from "@/lib/cn";
import { AfterFigures } from "./market/after-figures";
import styles from "./market/numbers.module.css";
import { RouteMap } from "./market/route-map";

const figures = [
  { label: "Production capacity, every day.", value: <><Counter value={51} /> <span className="text-[max(24px,0.45em)]">tons</span></> },
  { label: "The plant it comes from.", value: <><Counter value={7000} /> <span className="text-[max(24px,0.45em)]">sq ft</span></> },
  {
    label: "For G9 to form its bond. The shortest published bond time in the range.",
    value: <>2–3 <span className="text-[max(24px,0.45em)]">hours</span></>,
    lit: true,
  },
  { label: "To full strength, for G3, G6, G9 and G11 alike.", value: <><Counter value={24} /> <span className="text-[max(24px,0.45em)]">hours</span></> },
];

/**
 * 7. Numbers and market, merged (copy deck 10 and 13) on the viridian chapter: the brand green as a
 * field, brass as the showcase. One screen: the dotted map of western India on the left, still, with
 * dots flowing along real roads out of Ahmedabad to the states served (see route-map.tsx), the four
 * figures on the right, then where it is sold and the dealer line. The canvas's light leans toward a
 * fine pointer (Chapter `lean`); on touch it slides with the section's scroll instead (lean-light.tsx).
 *
 * Compact (phones, upright tablets; docs/design/mobile.md 7): one column in reading order. The
 * headline and its line first, then the map across the canvas, then the figures as a two-by-two
 * grid between hairlines, then the dealer line. The text column dissolves (`display: contents`) so
 * its parts take their places around the map; the desktop grid is untouched.
 *
 * [CONFIRM: two states or four] The market sentence is the copy deck's two-state version (see
 * market/states.ts).
 */
export function Numbers() {
  return (
    <Chapter
      id={sectionIds.numbers}
      chapter="viridian"
      labelledBy="numbers-title"
      lean
      className={cn(styles.chapter, "compact:[--chapter-pad:clamp(48px,7svh,80px)]")}
    >
      <span id={sectionIds.market} className="absolute top-0" aria-hidden="true" />
      <ChapterHead index="07" name="Numbers and market" context="Rakhial, Ahmedabad" />
      <div className="mt-6 grid-page items-center gap-y-10 compact:flex compact:flex-col compact:items-stretch compact:gap-y-0">
        <div className="relative col-span-full md:col-span-4 lg:col-span-5 compact:order-3 compact:mt-8">
          <RouteMap className="mx-auto w-full max-w-[min(58svh,520px)] compact:max-w-[min(100%,40svh)]" />
        </div>

        <div className="col-span-full md:col-span-4 lg:col-span-6 lg:col-start-7 compact:contents">
          <LineReveal
            as="h2"
            id="numbers-title"
            className="font-display text-[clamp(36px,4.2vw,76px)] leading-[1] font-light tracking-[-0.03em] compact:order-1 compact:text-[clamp(38px,7.4vw,60px)]"
            lines={[
              <Fragment key="l1">
                Measured, <em className="text-highlight max-md:block">not described.</em>
              </Fragment>,
            ]}
          />
          <Reveal delay={0.12} className="compact:order-2">
            <p className="type-small mt-5 max-w-[46ch] text-ink-2 compact:mt-4 compact:text-pretty">
              What we can show you: a plant, its capacity, and a clock on every bond.
            </p>
          </Reveal>
          {/* The figures share row tracks (each cell a two-row subgrid: figure, then label), so the four
              figures stand on two common baselines whatever their labels' lengths; each figure is one
              fixed 1em line box. */}
          <dl data-figures className="mt-8 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-8 border-t border-hairline pt-8 compact:order-4 compact:gap-0 compact:pt-0">
            {figures.map((f, i) => (
              <div
                key={f.label}
                className={cn(
                  "row-span-2 grid grid-rows-subgrid gap-y-3",
                  // Compact: four cells between hairlines, a rule down the middle (CoMinVi's figures).
                  "compact:gap-y-2 compact:py-4",
                  i % 2 === 0 ? "compact:border-r compact:border-hairline compact:pr-4" : "compact:pl-4",
                  i > 1 && "compact:border-t compact:border-hairline",
                )}
              >
                <dt className="row-start-2 type-small text-ink-2">{f.label}</dt>
                <dd
                  className={cn(
                    "row-start-1 h-[1em] self-end type-figure text-[clamp(40px,min(4.4vw,8vh),80px)] leading-none font-light whitespace-nowrap compact:text-[clamp(36px,6.4vw,56px)]",
                    f.lit && "text-highlight",
                  )}
                >
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
          <AfterFigures
            watch={`#${sectionIds.numbers} [data-figures]`}
            className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-hairline pt-6 compact:order-5 compact:mt-0 compact:pt-5"
          >
            <p className="type-small max-w-[40ch] text-ink">Your town is not on the map yet. Stock Greenline Bond and put it there.</p>
            <TextLink href={dealerCta.href} arrow>
              {dealerCta.label}
            </TextLink>
          </AfterFigures>
        </div>
      </div>
    </Chapter>
  );
}
