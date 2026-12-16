import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  /** No resting hairline: for nav links where the underline only draws on hover. */
  bare?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "children">;

/**
 * Text link (direction 2.8): the underline draws left to right on hover (scaleX, 0.3 s ease.settle)
 * and leaves to the right. A resting hairline keeps it recognisable as a link. Pure CSS (.tlink).
 */
export function TextLink({ href, children, bare, className, ...rest }: TextLinkProps) {
  const cls = cn("tlink", className);
  const inner = <span>{children}</span>;
  const data = bare ? { "data-bare": "" } : {};
  return href.startsWith("/") ? (
    <Link href={href} className={cls} {...data} {...rest}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls} {...data} {...rest}>
      {inner}
    </a>
  );
}
