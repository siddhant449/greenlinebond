import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * An 8 px status dot with one soft ping (a CSS idle loop, 2.4 s; still under reduced motion).
 * Default colour is a live emerald; pass `color` for another state. Decorative: pair it with text.
 */
export function LiveDot({ color, className }: { color?: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("live-dot", className)}
      style={color ? ({ "--live-dot": color } as CSSProperties) : undefined}
    />
  );
}
