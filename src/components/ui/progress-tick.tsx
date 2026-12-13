import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type ProgressTickProps = {
  /**
   * 0..1. Omit to read the inherited CSS variable `--tick` (a parent can scrub it without React:
   * `el.style.setProperty("--tick", String(p))`), or pass `running` for an idle loop.
   */
  value?: number;
  /** Fills over 6 s and starts again (CSS idle loop; holds at --tick or 66% under reduced motion). */
  running?: boolean;
  /** Small marks along the track (e.g. 4 for quarters). */
  marks?: number;
  /** Accessible label; when set, the track is exposed as a progressbar. */
  label?: string;
  className?: string;
};

/**
 * A 2 px progress line with a fill of gold light (gold travels as light: progress ticks are one of
 * its places). Live-looking states on FloatCards: a bond setting, a delivery on its way.
 */
export function ProgressTick({ value, running, marks = 0, label, className }: ProgressTickProps) {
  const style = value !== undefined ? ({ "--tick": Math.max(0, Math.min(1, value)) } as CSSProperties) : undefined;
  const a11y = label
    ? {
        role: "progressbar" as const,
        "aria-label": label,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        ...(value !== undefined ? { "aria-valuenow": Math.round(value * 100) } : {}),
      }
    : { "aria-hidden": true as const };
  return (
    <span className={cn("progress-tick", className)} data-running={running || undefined} style={style} {...a11y}>
      {marks > 0 && (
        <span className="progress-tick-marks">
          {Array.from({ length: marks + 1 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      )}
      <span className="progress-tick-fill" />
    </span>
  );
}
