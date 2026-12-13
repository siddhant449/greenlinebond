import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const base =
  "inline-flex h-8 items-center gap-2 whitespace-nowrap rounded-full px-3.5 font-mono text-[0.8125rem] leading-none tabular-nums";

/** A static chip (specs: "Bond in 2–3 h", "1 to 60 kg"). No hover. */
export function Chip({ className, ...rest }: ComponentPropsWithoutRef<"span">) {
  return <span className={cn(base, "text-ink shadow-[inset_0_0_0_1px_var(--hairline)]", className)} {...rest} />;
}

/**
 * A filter chip: a toggle button that fills with --ink when selected (0.3 s ease.ui).
 * Pass `pressed` for toggle semantics, or use role="radio" + aria-checked inside a radiogroup.
 */
export function FilterChip({
  pressed,
  className,
  ...rest
}: ComponentPropsWithoutRef<"button"> & { pressed?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      data-selected={pressed || undefined}
      className={cn(
        base,
        "cursor-pointer text-ink shadow-[inset_0_0_0_1px_var(--control)] transition-[background-color,color,box-shadow] duration-300 ease-ui",
        "hover:shadow-[inset_0_0_0_1px_var(--ink)]",
        "data-selected:bg-ink data-selected:text-ground data-selected:shadow-[inset_0_0_0_1px_var(--ink)]",
        className,
      )}
      {...rest}
    />
  );
}
