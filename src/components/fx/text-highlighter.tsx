"use client";

// Source: fancycomponents.dev "text-highlighter" (github.com/danielpetho/fancy), MIT licence, copyright (c) Daniel Petho.
// Adapted for Greenline Bond (our tokens, easings and reduced-motion rules).

import { useInView } from "motion/react";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { duration, inViewOnce } from "@/lib/motion";
import { useMounted } from "@/lib/use-mounted";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Source: fancycomponents.dev "text-highlighter" (github.com/danielpetho/fancy), MIT licence,
 * copyright (c) Daniel Petho. Adapted for Greenline Bond: a highlighter band sweeps left to right behind a
 * phrase once, when it crosses 82% of the viewport (0.7 s ease.settle, not a spring). The band is the
 * lower 62% of the line in mint (light: 80% mint behind the read green; dark and on green: 22%), and
 * box-decoration-break: clone carries it across line breaks.
 * Server, no JS and before hydration: drawn. Reduced motion: drawn (no sweep).
 */
export function Highlighter({
  children,
  delay = 0,
  className,
  as: Tag = "span",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "span" | "em";
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOnce);
  const mounted = useMounted();
  const reduce = usePrefersReducedMotion();
  const drawn = !mounted || reduce || inView;
  const style: CSSProperties = {
    backgroundImage: "linear-gradient(var(--hl), var(--hl))",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "0% 92%",
    backgroundSize: `${drawn ? 100 : 0}% 0.62em`,
    boxDecorationBreak: "clone",
    WebkitBoxDecorationBreak: "clone",
    paddingInline: "0.06em",
    marginInline: "-0.06em",
    transition: mounted && !reduce ? `background-size ${duration.l}s var(--ease-settle) ${delay}s` : undefined,
  };
  return (
    <Tag ref={ref as never} className={cn(highlightTone, className)} style={style}>
      {children}
    </Tag>
  );
}

/** The highlighter colour as a CSS variable, theme- and ground-aware without reading the theme in render. */
export const highlightTone =
  "[--hl:color-mix(in_oklab,var(--mint)_80%,transparent)] [[data-theme=dark]_&]:[--hl:color-mix(in_oklab,var(--mint)_22%,transparent)] [.ground-band_&]:[--hl:color-mix(in_oklab,var(--mint)_22%,transparent)] [.ground-stage_&]:[--hl:color-mix(in_oklab,var(--mint)_22%,transparent)]";
