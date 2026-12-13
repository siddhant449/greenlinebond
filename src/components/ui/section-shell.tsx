import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SectionRule } from "./section-rule";

export type Ground = "paper" | "surface" | "band" | "stage" | "film";

const grounds: Record<Ground, string> = {
  paper: "ground-paper",
  surface: "ground-surface",
  band: "ground-band",
  stage: "ground-stage",
  film: "ground-film",
};

/** Gradient per ground (System v2). Film carries video or imagery, so it stays flat. */
const gradients: Partial<Record<Ground, string>> = {
  paper: "bg-grad-paper",
  band: "bg-grad-green",
  stage: "bg-grad-stage",
};

export type GroundOptions = {
  /** Opt-in: an inset rounded panel (16 px from the viewport, radius 28; 8 / 20 on phones). Default off: full-bleed. */
  panel?: boolean;
  /** Gradient ground (bg-grad-green / bg-grad-stage / bg-grad-paper). Default: on for band and stage, off for paper. */
  gradient?: boolean;
  /** Faint dot grid over the ground (dark and green grounds). */
  dots?: boolean;
  /** The glows drift very slowly (48 s CSS loop, off under reduced motion). */
  drift?: boolean;
};

/**
 * The classes for a ground with the v2 options, for sections that do not use SectionShell:
 * `<section className={groundClasses("band")}>` gives ground-band + bg-grad-green, full-bleed.
 */
export function groundClasses(ground: Ground, { panel = false, gradient, dots, drift }: GroundOptions = {}) {
  const isPanel = panel;
  const hasGradient = gradient ?? (ground === "band" || ground === "stage");
  return cn(
    "relative",
    grounds[ground],
    hasGradient && gradients[ground],
    isPanel && "panel my-[var(--panel-inset)]",
    dots && "dot-grid",
    drift && "grad-drift",
  );
}

type SectionShellProps = GroundOptions & {
  id: string;
  /** Section ground (direction 2.4). Green and dark grounds remap the colour tokens inside them. */
  ground?: Ground;
  /** Label row: index ("03"), name ("Story"), right-aligned context. Omit `name` for no rule row. */
  index?: string;
  name?: string;
  context?: ReactNode;
  /** id of the section's headline, for aria-labelledby. */
  labelledBy?: string;
  /** Skip the default block padding (pinned or full-bleed sections manage their own). */
  flush?: boolean;
  /** Full-bleed: children are not put in the content column. */
  bleed?: boolean;
  className?: string;
  innerClassName?: string;
  children?: ReactNode;
};

/**
 * Every home section starts here (Server Component). It paints the ground, applies the section
 * padding clamp(96px, 12vw, 192px), and opens with the rule-and-label row.
 * Between the label row and the headline: 24 px (mt-6). Headline to body: 32–48 px.
 *
 * System v2: band and stage sit on their gradient ground by default (`gradient={false}` for flat;
 * paper can opt in to `bg-grad-paper`). Sections stay full-bleed; `panel` is an opt-in inset
 * rounded panel (inside it `--margin` is re-mapped).
 */
export function SectionShell({
  id,
  ground = "paper",
  index,
  name,
  context,
  labelledBy,
  flush,
  bleed,
  panel,
  gradient,
  dots,
  drift,
  className,
  innerClassName,
  children,
}: SectionShellProps) {
  const rule = name ? <SectionRule index={index} name={name} context={context} /> : null;
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-ground={ground}
      className={cn(groundClasses(ground, { panel, gradient, dots, drift }), !flush && "section-pad", className)}
    >
      {bleed ? (
        <>
          {rule && <div className="container-page">{rule}</div>}
          {children}
        </>
      ) : (
        <div className={cn("container-page", innerClassName)}>
          {rule}
          {children}
        </div>
      )}
    </section>
  );
}
