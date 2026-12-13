import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type LabelProps<T extends ElementType> = {
  as?: T;
  /**
   * eyebrow: gold text on paper (--eyebrow), band gold on green and dark grounds. Never inside the product module.
   * muted: --ink-2 (the default; use inside the product module).
   * ink: --ink.
   */
  tone?: "eyebrow" | "muted" | "ink";
} & ComponentPropsWithoutRef<T>;

const tones = { eyebrow: "text-eyebrow", muted: "text-ink-2", ink: "text-ink" } as const;

/** Mono label: Geist Mono 500, 12 px, uppercase, +0.08em. Section indices, eyebrows, specs. */
export function Label<T extends ElementType = "span">({ as, tone = "muted", className, ...rest }: LabelProps<T>) {
  const Tag = (as ?? "span") as ElementType;
  return <Tag className={cn("type-label", tones[tone], className)} {...rest} />;
}

/** A Label in the eyebrow tone. */
export function Eyebrow<T extends ElementType = "p">({ as, className, ...rest }: Omit<LabelProps<T>, "tone">) {
  const Tag = (as ?? "p") as ElementType;
  return <Tag className={cn("type-label", tones.eyebrow, className)} {...rest} />;
}
