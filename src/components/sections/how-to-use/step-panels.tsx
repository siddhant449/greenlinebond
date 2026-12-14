"use client";

import { Fragment, useState } from "react";
import { StockImage } from "@/components/ui/stock-image";
import type { StockName } from "@/data/stock";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/lib/use-media-query";

export type PanelStep = { verb: string; sentence: string; fact: string; photo: StockName; focus?: string };

/**
 * How to use as expanding panels (the flex-grow accordion gallery): five photo panels in a row, one
 * open. The headline is the five verbs (copy deck 12), and each verb is wired to its panel: hovering
 * (pointer devices), tapping or focusing either opens that step, and the open step's verb lights in the
 * headline. The open panel grows (0.7 s ease.join, the close move's timing), its photo eases 1 → 1.03,
 * and its sentence and fact fade in after it. Phones: the same panels stacked, the open one tall.
 * Every sentence stays in the DOM, so screen readers get all five steps in order.
 * Reduced motion: the global rule drops the transitions to instant changes.
 */
export function StepPanels({
  steps,
  titleId,
  listClassName,
}: {
  steps: readonly PanelStep[];
  titleId: string;
  /** Extra classes on the panel row (how-to-use.module.css: it fills the height the chapter leaves). */
  listClassName?: string;
}) {
  const [active, setActive] = useState(0);
  const hover = useMediaQuery("(hover: hover) and (pointer: fine)");
  // Only real pointer travel opens a panel: with smooth scroll, panels slide under a still pointer
  // (docs/reference/interaction, 2, scroll guard).
  const enter = (i: number) =>
    hover
      ? (e: React.PointerEvent) => {
          if ((e.movementX || e.movementY) && i !== active) setActive(i);
        }
      : undefined;

  return (
    <>
      <h2
        id={titleId}
        className="font-display text-[clamp(34px,4.4vw,84px)] leading-[1.02] font-light tracking-[-0.03em]"
      >
        {steps.map((s, i) => (
          <Fragment key={s.verb}>
            {/* Out of the tab order: the panel buttons below are the keyboard path to the same five
                steps (each opens on focus), so Tab meets each step once, not twice. */}
            <button
              type="button"
              tabIndex={-1}
              aria-controls={`how-step-${i}`}
              aria-expanded={i === active}
              onClick={() => setActive(i)}
              onPointerMove={enter(i)}
              className={cn(
                "rounded-[4px] transition-colors duration-300 ease-ui",
                // 50 %: the quiet verbs are still heading text (3.7:1 on sage; 40 % read 2.7:1).
                i === active ? "text-highlight" : "text-ink/50 hover:text-ink",
              )}
            >
              {s.verb}
            </button>{" "}
          </Fragment>
        ))}
      </h2>

      <ol className={cn("how-panels mt-8 md:mt-10", listClassName)} aria-label="Five steps">
        {steps.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.verb} className="how-panel" data-on={on ? "" : undefined} onPointerMove={enter(i)}>
              <StockImage
                name={s.photo}
                alt=""
                sizes="(min-width: 768px) 55vw, 100vw"
                focus={s.focus}
                className="how-panel-img absolute inset-0 size-full"
              />
              <span className="how-panel-shade" aria-hidden="true" />
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`how-step-${i}`}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="how-panel-head"
              >
                <span className="type-label">{String(i + 1).padStart(2, "0")}</span>
                <span className="how-panel-verb">{s.verb}</span>
              </button>
              <div id={`how-step-${i}`} className="how-panel-body">
                <p className="type-small max-w-[44ch]">{s.sentence}</p>
                <p className="type-label mt-3 inline-block rounded-full border border-current/30 px-3 py-1.5">{s.fact}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
