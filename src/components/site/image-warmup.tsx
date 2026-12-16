"use client";

import { useEffect } from "react";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Fetches the page's lazy photos ahead of the reader, after the page has loaded. Native lazy loading
 * starts a photo only when it nears the screen (Safari on iPhone very late), so on a phone connection a
 * fast scroll met empty boxes. Once the load event has fired and the main thread is idle, the lazy
 * images that are laid out (not in the other layout's hidden markup) are switched to eager in page
 * order, two at a time, so they are in the cache before they are reached. The hero's stage goes first:
 * the queue starts when it is ready ("glb-stage", HeroStage), or after 6 s, or at the first scroll past
 * the hero. Skipped on Save-Data and 2G.
 */
export function ImageWarmup() {
  useEffect(() => {
    const net = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    if (net?.saveData || /(^|-)2g$/.test(net?.effectiveType ?? "")) return;

    let cancelled = false;
    let idle = 0;
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idleCb = (fn: () => void) =>
      hasIdle ? window.requestIdleCallback(fn, { timeout: 2500 }) : globalThis.setTimeout(fn, 1200);

    const loadOne = (img: HTMLImageElement) =>
      new Promise<void>((resolve) => {
        if (img.complete && img.naturalWidth > 0) return resolve();
        const done = () => resolve();
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
        img.loading = "eager";
        // Safety net: never hold the queue on one stalled request.
        window.setTimeout(done, 8000);
      });

    const run = async () => {
      const queue = [...document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')].filter(
        (img) => !(img.complete && img.naturalWidth > 0) && img.getClientRects().length > 0,
      );
      while (queue.length && !cancelled) {
        await Promise.all(queue.splice(0, 2).map(loadOne));
      }
    };

    const start = () => {
      idle = idleCb(() => void run()) as number;
    };
    let begun = false;
    const begin = () => {
      if (begun || cancelled) return;
      begun = true;
      if (document.readyState === "complete") start();
      else window.addEventListener("load", start, { once: true });
    };
    const onScroll = () => {
      if (window.scrollY > window.innerHeight) begin();
    };
    const stage = performance.getEntriesByName("seam-ready").length > 0 || document.documentElement.dataset.seam !== "live";
    if (stage) begin();
    window.addEventListener("glb-stage", begin, { once: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    const latest = window.setTimeout(begin, 6000);

    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
      window.removeEventListener("glb-stage", begin);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(latest);
      if (hasIdle) window.cancelIdleCallback(idle);
      else globalThis.clearTimeout(idle);
    };
  }, []);
  return null;
}
