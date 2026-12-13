import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type ContainerProps<T extends ElementType> = {
  as?: T;
  /** Adds the 4 / 8 / 12-column grid with the gutter (grid-page). */
  grid?: boolean;
} & ComponentPropsWithoutRef<T>;

/** The content column: max 1440 px with the outer margin. Full-bleed sections put it inside their ground. */
export function Container<T extends ElementType = "div">({ as, grid, className, ...rest }: ContainerProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  return <Tag className={cn("container-page", grid && "grid-page", className)} {...rest} />;
}
