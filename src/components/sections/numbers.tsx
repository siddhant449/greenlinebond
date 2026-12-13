import { Fragment } from "react";
import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { Counter } from "@/components/ui/counter";
import { LineReveal } from "@/components/ui/line-reveal";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";
import { dealerCta, sectionIds } from "@/data/site";
import { RouteCamera } from "./market/route-camera";

/**
 * 7. Numbers and market, merged (copy deck 10 and 13) on the viridian chapter: the brand green as a
 * field, brass as the showcase. One screen: the dotted map of western India on the left as a camera
 * move along real roads out of Ahmedabad (Codrops ScrollMap pattern, see route-camera.tsx), the four
 * figures on the right, then where it is sold and the dealer line. The canvas's light leans toward a
 * fine pointer (Chapter `lean`).
 *
 * [CONFIRM: two states or four] The market sentence is the copy deck's two-state version (see
 * market/states.ts).
 */
export function Numbers() {
  return (
    <Chapter id={sectionIds.numbers} chapter="viridian" labelledBy="numbers-title" lean>
      <span id={sectionIds.market} className="absolute top-0" aria-hidden="true" />
      <ChapterHead index="07" name="Numbers and market" context="Rakhial, Ahmedabad" />
      <div className="mt-6 grid-page items-center gap-y-10">
        <div className="relative col-span-full md:col-span-4 lg:col-span-5">
          <RouteCamera className="mx-auto w-full max-w-[min(58svh,520px)]" />
        </div>

        <div className="col-span-full md:col-span-4 lg:col-span-6 lg:col-start-7">
          <LineReveal
            as="h2"
            id="numbers-title"
            className="font-display text-[clamp(36px,4.2vw,76px)] leading-[1] font-light tracking-[-0.03em]"
            lines={[
              <Fragment key="l1">
                Measured, <em className="text-highlight">not described.</em>
              </Fragment>,
            ]}
          />
          <Reveal delay={0.12}>
            <p className="type-small mt-5 max-w-[46ch] text-ink-2">
              What we can show you: a plant, its capacity, and a clock on every bond.
            </p>
          </Reveal>
          <dl className="mt-8 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-8 border-t border-hairline pt-8">
            <div className="flex flex-col-reverse gap-2">
              <dt className="type-small text-ink-2">Production capacity, every day.</dt>
              <dd className="type-figure text-[clamp(40px,4.4vw,80px)] leading-none font-light">
                <Counter value={51} /> <span className="text-[max(24px,0.45em)]">tons</span>
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-2">
              <dt className="type-small text-ink-2">The plant it comes from.</dt>
              <dd className="type-figure text-[clamp(40px,4.4vw,80px)] leading-none font-light">
                <Counter value={7000} /> <span className="text-[max(24px,0.45em)]">sq ft</span>
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-2">
              <dt className="type-small text-ink-2">For G9 to form its bond. The shortest published bond time in the range.</dt>
              <dd className="type-figure text-[clamp(40px,4.4vw,80px)] leading-none font-light text-highlight">
                2–3 <span className="text-[max(24px,0.45em)]">hours</span>
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-2">
              <dt className="type-small text-ink-2">To full strength, for G3, G6, G9 and G11 alike.</dt>
              <dd className="type-figure text-[clamp(40px,4.4vw,80px)] leading-none font-light">
                <Counter value={24} /> <span className="text-[max(24px,0.45em)]">hours</span>
              </dd>
            </div>
          </dl>
          <Reveal delay={0.2} className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-hairline pt-6">
            <p className="type-small max-w-[40ch] text-ink">Your town is not on the map yet. Stock Greenline Bond and put it there.</p>
            <TextLink href={dealerCta.href} arrow>
              {dealerCta.label}
            </TextLink>
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}
