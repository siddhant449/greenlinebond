import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { Reveal } from "@/components/ui/reveal";
import { bondTimes, howSteps, pressingNote } from "@/data/how-to-use";
import { sectionIds } from "@/data/site";
import { cn } from "@/lib/cn";
import { StepPanels, type PanelStep } from "./how-to-use/step-panels";

/** One photograph per step, none used anywhere else on the page (Unsplash, public/media/stock/CREDITS.md). */
const photos: Pick<PanelStep, "photo" | "focus">[] = [
  { photo: "howto-clean", focus: "50% 40%" },
  { photo: "howto-spread", focus: "45% 45%" },
  { photo: "howto-join", focus: "55% 45%" },
  { photo: "howto-press", focus: "50% 35%" },
  { photo: "howto-tape", focus: "50% 55%" },
];

/**
 * 9. How to use (copy deck 12) on the sage chapter, one screen. The headline is the five verbs and
 * each verb opens its own photo panel (step-panels.tsx: the expanding-panel gallery); beneath, the bond
 * times for the four adhesives (G9 the shortest, lit) and the pressing note.
 */
export function HowToUse() {
  const steps: PanelStep[] = howSteps.map((s, i) => ({ ...s, ...photos[i] }));
  return (
    <Chapter id={sectionIds.howToUse} chapter="sage" labelledBy="how-title">
      <ChapterHead index="09" name="How to use" context="Five steps" />
      <div className="mt-6">
        <StepPanels steps={steps} titleId="how-title" />
      </div>
      <Reveal className="mt-6 grid-page items-end gap-y-4">
        <dl className="col-span-full flex flex-wrap gap-x-8 gap-y-3 md:col-span-5 lg:col-span-8">
          {bondTimes.map((b) => (
            <div key={b.code} className="flex flex-col-reverse">
              <dt className="type-label text-ink-2">Bond forms · {b.code}</dt>
              <dd className={cn("type-figure text-[24px] leading-[1.15]", b.shortest ? "text-highlight" : "text-ink")}>
                {b.bond} h
              </dd>
            </div>
          ))}
          <div className="flex flex-col-reverse">
            <dt className="type-label text-ink-2">Full strength · all four</dt>
            <dd className="type-figure text-[24px] leading-[1.15] text-ink">24 h</dd>
          </div>
        </dl>
        <p className="type-small col-span-full text-ink-2 md:col-span-3 lg:col-span-4">{pressingNote}</p>
      </Reveal>
    </Chapter>
  );
}
