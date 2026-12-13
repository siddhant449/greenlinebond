import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Arrow } from "./arrow";

type Common = {
  /** primary: --cta fill (green in light, moss in dark, paper on the band). secondary: 1 px --ink outline. */
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  /** Show the house arrow, which moves 4 px right on hover. */
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, keyof Common | "href">;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, keyof Common>;

/**
 * Pill button (direction 2.8). On hover a fill wipe rises from the bottom in --cta-hover
 * (secondary: --ink, label turns --ground) over 0.45 s ease.settle, and on the primary a thin line
 * of gold light rides the wipe's leading edge and fades as it lands. Pure CSS (globals.css .btn),
 * so it works in Server Components. Gold is never the fill.
 */
export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", arrow, children, className, ...rest } = props;
  const cls = cn("btn", variant === "primary" ? "btn-primary" : "btn-secondary", className);
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Arrow className="btn-arrow" />}
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...a } = rest as AsLink;
    // Routes go through next/link; hashes, tel:, mailto: and external URLs stay plain anchors.
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={cls} data-size={size} {...a}>
          {inner}
        </Link>
      );
    }
    return (
      <a href={href} className={cls} data-size={size} {...a}>
        {inner}
      </a>
    );
  }
  const b = rest as Omit<AsButton, keyof Common>;
  return (
    <button type="button" className={cls} data-size={size} {...b}>
      {inner}
    </button>
  );
}
