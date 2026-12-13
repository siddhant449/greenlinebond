"use client";

import { useState } from "react";
import { FilterChip } from "@/components/ui/chip";
import { Label } from "@/components/ui/label";
import { LineReveal } from "@/components/ui/line-reveal";
import { Reveal } from "@/components/ui/reveal";
import { RuleDraw } from "@/components/ui/rule-draw";
import { SectionRule } from "@/components/ui/section-rule";

const materials = ["Laminate", "Veneer", "Marine plywood", "Acrylic"];

export function FilterChipDemo() {
  const [selected, setSelected] = useState("Laminate");
  return (
    <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter chips">
      {materials.map((m) => (
        <FilterChip key={m} pressed={selected === m} onClick={() => setSelected(m)}>
          {m}
        </FilterChip>
      ))}
    </div>
  );
}

/** Replays the played-once moves by remounting them. */
export function MotionDemos() {
  const [run, setRun] = useState(0);
  return (
    <div className="mt-10">
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="type-label cursor-pointer rounded-full px-4 py-2 text-ink shadow-[inset_0_0_0_1px_var(--ink)]"
      >
        Replay
      </button>
      <div key={run} className="mt-8 grid gap-12 lg:grid-cols-2">
        <div>
          <Label className="mb-4 block">1 · Mask rise (0.7 s ease.arrive, line 0.08)</Label>
          <LineReveal
            as="p"
            className="type-h2"
            lines={[
              "First the board.",
              <em key="em" className="text-brand-text">
                Now the bond.
              </em>,
            ]}
          />
        </div>
        <div>
          <Label className="mb-4 block">2 · Rule draw, then label (0.7 s ease.settle)</Label>
          <SectionRule index="03" name="Story" context="Est. Ahmedabad" />
          <RuleDraw className="mt-10" tone="accent" delay={0.2} />
        </div>
        <div>
          <Label className="mb-4 block">Reveal · items (16 px, ease.settle, item 0.12)</Label>
          <ul className="grid grid-cols-3 gap-4">
            {["Holds when wet.", "Full strength in 24.", "Termites leave it alone."].map((t, i) => (
              <Reveal as="li" key={t} index={i} count={3} y={24} className="border-t border-hairline pt-4">
                <span className="font-display text-[1.5rem] leading-tight">{t}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
