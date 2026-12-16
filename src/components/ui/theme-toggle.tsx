"use client";

import { useTheme } from "next-themes";
import { useCallback, useEffect } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/cn";
import { cssEase, duration } from "@/lib/motion";
import { useMounted } from "@/lib/use-mounted";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type ThemeName = "light" | "dark";
const themeColor: Record<ThemeName, string> = { light: "#F8F7F2", dark: "#0A1510" };

/**
 * Switch the theme with the transition in direction 2.6:
 * - View Transitions: the new theme grows as a circle from `origin` (0.7 s ease.join).
 * - No View Transitions: a 0.3 s cross-fade of colours (html.theme-fade).
 * - Reduced motion: instant (html.theme-instant).
 */
export function useThemeSwitch() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const reduce = usePrefersReducedMotion();
  const theme = mounted ? (resolvedTheme as ThemeName | undefined) : undefined;

  const switchTo = useCallback(
    (next: ThemeName, origin?: { x: number; y: number }) => {
      const root = document.documentElement;
      if (root.getAttribute("data-theme") === next) return;
      const apply = () => {
        // Set the attribute now (the snapshot needs it); next-themes stores the choice. Switching back
        // to the theme the system already uses stores "system", so the page follows the OS again.
        root.setAttribute("data-theme", next);
        root.style.colorScheme = next;
        setTheme(next === systemTheme ? "system" : next);
      };

      if (reduce) {
        root.classList.add("theme-instant");
        apply();
        requestAnimationFrame(() => root.classList.remove("theme-instant"));
        return;
      }

      if (typeof document.startViewTransition !== "function") {
        root.classList.add("theme-fade");
        apply();
        window.setTimeout(() => root.classList.remove("theme-fade"), duration.s * 1000 + 80);
        return;
      }

      const x = origin?.x ?? window.innerWidth - 40;
      const y = origin?.y ?? 36;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      root.classList.add("theme-instant");
      const transition = document.startViewTransition(() => {
        flushSync(apply);
      });
      transition.ready
        .then(() => {
          root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: duration.l * 1000, easing: cssEase("join"), pseudoElement: "::view-transition-new(root)" },
          );
        })
        .catch(() => {});
      transition.finished.finally(() => root.classList.remove("theme-instant"));
    },
    [reduce, setTheme, systemTheme],
  );

  return { theme, switchTo };
}

/** Keeps <meta name="theme-color"> on the chosen theme, not only the OS preference. */
export function ThemeMetaSync() {
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    if (resolvedTheme !== "light" && resolvedTheme !== "dark") return;
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", themeColor[resolvedTheme]));
  }, [resolvedTheme]);
  return null;
}

/**
 * The header toggle (direction 2.6): a disc split into two halves, --ink on the left and --ground on
 * the right, a joint of two halves. On hover the halves part by a hair and a line of gold light shows
 * in the seam; the tooltip names the theme it switches to.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, switchTo } = useThemeSwitch();
  const next: ThemeName = theme === "dark" ? "light" : "dark";
  const label = theme ? `Switch to ${next} theme` : "Switch theme";

  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        switchTo(next, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className={cn(
        "group relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full lg:size-10",
        className,
      )}
    >
      {/* A 40 px disc in a 44 px target on phones and tablets (beside the Menu chip); 32 px in the
          desktop header. */}
      <span aria-hidden className="relative block size-10 lg:size-8">
        <span className="absolute inset-y-0 left-0 w-1/2 rounded-l-full bg-ink transition-transform duration-450 ease-settle [@media(hover:hover)]:group-hover:-translate-x-[1.5px]" />
        <span className="absolute inset-y-0 right-0 w-1/2 rounded-r-full bg-ground shadow-[inset_0_0_0_1px_var(--ink)] transition-transform duration-450 ease-settle [@media(hover:hover)]:group-hover:translate-x-[1.5px]" />
        <span className="absolute inset-y-[3px] left-1/2 w-px -translate-x-1/2 bg-[image:var(--gold-light)] opacity-0 transition-opacity duration-300 ease-ui [@media(hover:hover)]:group-hover:opacity-100" />
      </span>
      <span
        aria-hidden
        className="type-label pointer-events-none absolute top-full left-1/2 mt-1.5 -translate-x-1/2 rounded-full bg-elevated px-2 py-1 text-ink opacity-0 shadow-[inset_0_0_0_1px_var(--hairline)] transition-opacity duration-300 ease-ui [@media(hover:hover)]:group-hover:opacity-100"
      >
        {theme ? next : ""}
      </span>
    </button>
  );
}

/** The menu sheet's last line: "Light / Dark" in mono, the active theme in --ink. Each a 48 px target. */
export function ThemeLine({ className }: { className?: string }) {
  const { theme, switchTo } = useThemeSwitch();
  const item = (name: ThemeName, text: string) => (
    <button
      type="button"
      aria-pressed={theme ? theme === name : undefined}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        switchTo(name, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className={cn(
        "inline-flex min-h-12 min-w-12 cursor-pointer items-center justify-center px-1 transition-colors duration-300 ease-ui",
        theme === name ? "text-ink" : "text-ink-2 opacity-60 hover:opacity-100",
      )}
    >
      {text}
    </button>
  );
  return (
    <div className={cn("type-label flex items-center gap-2", className)} role="group" aria-label="Theme">
      {item("light", "Light")}
      <span aria-hidden className="text-ink-2">
        /
      </span>
      {item("dark", "Dark")}
    </div>
  );
}
