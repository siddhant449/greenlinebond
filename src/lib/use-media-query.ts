"use client";

import { useCallback, useSyncExternalStore } from "react";

// One MediaQueryList per query string, shared by every subscriber.
const lists = new Map<string, MediaQueryList>();
const listFor = (query: string) => {
  let list = lists.get(query);
  if (!list) {
    list = window.matchMedia(query);
    lists.set(query, list);
  }
  return list;
};

/**
 * Phones, and tablets held upright: the compact designs (docs/design/mobile.md). Mirrors the
 * `compact:` Tailwind variant in globals.css; `roomy:` is its inverse.
 */
export const COMPACT_QUERY = "(max-width: 767px), (max-width: 1099px) and (max-aspect-ratio: 1/1)";
/** No hover and a coarse pointer: touch screens get the scroll-driven alternates. Mirrors `touch:`. */
export const TOUCH_QUERY = "(hover: none) and (pointer: coarse)";

/** Compact layout in force (false on the server and during hydration). */
export const useCompact = () => useMediaQuery(COMPACT_QUERY);
/** Touch screen (false on the server and during hydration). */
export const useTouch = () => useMediaQuery(TOUCH_QUERY);

/**
 * Whether a media query matches. Hydration-safe: it reports `false` on the server and during
 * hydration (so the first client render matches the server HTML), then the real value on the
 * next render, and it updates when the query's result changes.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = listFor(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => listFor(query).matches,
    () => false,
  );
}
