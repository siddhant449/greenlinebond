import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** The quiet label row that opens a chapter: index and name left, context right. */
export function ChapterHead({ index, name, context, className }: { index: string; name: string; context?: ReactNode; className?: string }) {
  return (
    <div className={cn("type-label flex items-baseline justify-between gap-6 text-ink-2", className)}>
      {/* Flex items, not adjacent inline text: read as "02, Statement", not "02Statement". */}
      <span className="inline-flex gap-3">
        <span className="text-eyebrow">{index}</span>
        <span>{name}</span>
      </span>
      {context ? <span className="hidden text-right sm:block">{context}</span> : null}
    </div>
  );
}
