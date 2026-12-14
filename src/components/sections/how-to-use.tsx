import { Chapter } from "@/components/ui/chapter";
import { ChapterHead } from "@/components/ui/chapter-head";
import { bondTimes, howSteps, pressingNote } from "@/data/how-to-use";
import { sectionIds } from "@/data/site";
import { cn } from "@/lib/cn";
import { StepDeck } from "./how-to-use/step-deck";
import { StepPanels, type PanelStep } from "./how-to-use/step-panels";
import { TimesReveal } from "./how-to-use/times-reveal";
import styles from "./how-to-use/how-to-use.module.css";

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
 * times for the four adhesives (G9 the shortest, lit) and the pressing note. The panels take whatever
 * height the screen leaves (so the chapter is one screen with no void under it), and below 1440 px
 * the five figures run as one five-column row with the note under it, so the row never wraps.
 *
 * Compact (phones, upright tablets; docs/design/mobile.md 9): no panels to hover. The headline as
 * plain words, then the steps as photo cards that stick and stack (step-deck.tsx, pure CSS), then
 * the bond times as a two-by-two grid of figures (full strength across the foot) and the note. The
 * two layouts are both in the server HTML and switched by CSS, so neither flashes.
 */
export function HowToUse() {
  const steps: PanelStep[] = howSteps.map((s, i) => ({ ...s, ...photos[i] }));
  return (
    <Chapter id={sectionIds.howToUse} chapter="sage" labelledBy="how-title" className="compact:[--chapter-pad:clamp(48px,6svh,72px)]">
      <ChapterHead index="09" name="How to use" context="Five steps" />
      <div className={cn("mt-6 compact:hidden", styles.fill)}>
        <StepPanels steps={steps} titleId="how-title" listClassName={styles.panels} />
      </div>
      {/* The same headline as plain words. Only one of the two h2s is ever displayed; the section's
          name comes from the panels' one by id, which aria-labelledby reads even while it is hidden. */}
      <div className="mt-6 roomy:hidden">
        <h2 className="font-display text-[clamp(36px,7.4vw,64px)] leading-[1.02] font-light tracking-[-0.03em] text-ink">
          {steps.map((s) => s.verb).join(" ")}
        </h2>
        <div className="mt-8 md:mt-10">
          <StepDeck steps={steps} />
        </div>
      </div>
      <TimesReveal className={cn("mt-6 grid-page items-end gap-y-4 compact:mt-10 compact:block", styles.times)}>
        <dl
          className={cn(
            "col-span-full flex flex-wrap gap-x-8 gap-y-3 md:col-span-5 lg:col-span-8",
            styles.figures,
            "compact:grid compact:grid-cols-2 compact:gap-0 compact:border-t compact:border-hairline",
          )}
        >
          {bondTimes.map((b, i) => (
            <div
              key={b.code}
              className={cn(
                "flex flex-col-reverse",
                "compact:gap-1 compact:border-b compact:border-hairline compact:py-4",
                i % 2 === 0 ? "compact:border-r compact:pr-4" : "compact:pl-4",
              )}
            >
              <dt className="type-label text-ink-2">Bond forms · {b.code}</dt>
              <dd
                className={cn(
                  "type-figure text-[24px] leading-[1.15] compact:text-[clamp(32px,6vw,48px)] compact:leading-none",
                  b.shortest ? "text-highlight" : "text-ink",
                )}
              >
                {b.bond} h
              </dd>
            </div>
          ))}
          <div className="flex flex-col-reverse compact:col-span-2 compact:flex-row compact:items-baseline compact:justify-between compact:border-b compact:border-hairline compact:py-4">
            <dt className="type-label text-ink-2">Full strength · all four</dt>
            <dd className="type-figure text-[24px] leading-[1.15] text-ink compact:text-[clamp(32px,6vw,48px)] compact:leading-none">24 h</dd>
          </div>
        </dl>
        <p className={cn("type-small col-span-full text-ink-2 md:col-span-3 lg:col-span-4 compact:mt-5 compact:max-w-[52ch]", styles.note)}>
          {pressingNote}
        </p>
      </TimesReveal>
    </Chapter>
  );
}
