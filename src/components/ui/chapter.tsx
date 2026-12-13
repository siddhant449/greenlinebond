import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { LeanLight } from "./lean-light";

/**
 * The v3 section frame. Every section is painted on one chapter of the generated palette
 * (src/app/palette.css, scripts/palette/build.mjs): the chapter re-maps ground, ink, cta, showcase …
 * so primitives inside need no props. Bone sits on the page itself; every other chapter hangs as an
 * inset canvas inside the page margin (rounded, lit from the top right by its glow, shaded bottom
 * left), so the page reads as a wall of paintings rather than a stack of full-bleed bands.
 *
 * One screen: `screen` makes the frame exactly one viewport tall at most screens (min 100svh minus
 * the gaps, content centred); sections are designed to fit inside it.
 */
export type ChapterName = "bone" | "ochre" | "sage" | "viridian" | "sienna" | "prussian" | "umber" | "night";

type ChapterProps = {
  id: string;
  chapter: ChapterName;
  labelledBy?: string;
  /** Inset canvas inside the page margin. Default: every chapter except bone. */
  inset?: boolean;
  /** Paint the chapter's glow and shade onto the ground. Default true. */
  lit?: boolean;
  /**
   * With `lit`: the glow leans toward a fine pointer (LeanLight, docs/reference/interaction 10).
   * Use it on one or two canvases, not every one. Default false.
   */
  lean?: boolean;
  /** One viewport tall, content centred vertically. Default true. */
  screen?: boolean;
  className?: string;
  innerClassName?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function Chapter({
  id,
  chapter,
  labelledBy,
  inset,
  lit = true,
  lean = false,
  screen = true,
  className,
  innerClassName,
  style,
  children,
}: ChapterProps) {
  const isInset = inset ?? chapter !== "bone";
  const leans = lit && lean;
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-chapter={chapter}
      data-lean={leans ? "" : undefined}
      className={cn(`chapter-${chapter}`, lit && "chapter-lit", "chapter", isInset && "chapter-inset", screen && "chapter-screen", className)}
      style={style}
    >
      {leans ? <LeanLight /> : null}
      <div className={cn("chapter-inner", innerClassName)}>{children}</div>
    </section>
  );
}
