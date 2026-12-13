import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { LineReveal } from "@/components/ui/line-reveal";
import { Reveal } from "@/components/ui/reveal";
import { sectionIds } from "@/data/site";
import { RangeShowcase } from "./range/range-showcase";

/**
 * 4. The range (copy deck 6 and 7) on the bone chapter, one pinned screen. The track around the
 * chapter is taller than the screen (CSS .range-track, md+ with motion allowed) and the chapter is
 * sticky inside it: scrolling steps G3 → G6 → G9 → G11, clicking a tab scrolls to its step
 * (range-showcase.tsx). Left: headline, the lid line and the four tabs. Right: each tub on a plinth
 * inside a disc of its own pigment (G3 clay, G6 indigo, G9 neutral, G11 ochre), with its spec card.
 */
export function Range() {
  return (
    <div className="range-track" data-range-track>
      <Chapter id={sectionIds.range} chapter="bone" labelledBy="range-title" lit={false} className="range-sticky">
        <ChapterHead index="04" name="Products" context="G3, G6, G9 and G11 · full strength in 24 h" />
        <div className="mt-6 md:mt-8">
          <RangeShowcase
            intro={
              <>
                <LineReveal
                  as="h2"
                  id="range-title"
                  className="font-display text-[clamp(34px,3.7vw,68px)] leading-[1] font-light tracking-[-0.03em]"
                  lines={["A range you can", "keep in your head."]}
                />
                <Reveal delay={0.15}>
                  <p className="type-small mt-5 max-w-[40ch] text-ink-2">
                    Orange lid for furniture work. Blue for marine plywood. Black for marine plywood, veneer and
                    laminate. Gold for acrylic, PVC and charcoal panels.
                  </p>
                </Reveal>
              </>
            }
          />
        </div>
      </Chapter>
    </div>
  );
}
