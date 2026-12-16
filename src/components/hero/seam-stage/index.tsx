"use client";

import dynamic from "next/dynamic";
import { preloadStageAssets } from "./assets";
import type { SeamQuality, SeamStageProps } from "./types";

export type { ProgressSource, SeamPhase, SeamQuality, SeamStageProps, SeamTheme } from "./types";

/**
 * The hero seam stage (docs/design/direction.md 4.1 and 5).
 *
 * A client leaf: three.js and the scene load lazily, client only
 * (next/dynamic ssr:false must live in a Client Component,
 * node_modules/next/dist/docs/app/guides/lazy-loading.md "Skipping SSR").
 * Place it inside a positioned box; it fills it. Render the poster or the
 * AVIF still (public/media/seam/) under it: the canvas fades in over it after
 * `onReady`.
 */
const SeamStage = dynamic<SeamStageProps>(() => import("./seam-stage-canvas"), { ssr: false });

export default SeamStage;
export { SeamStage };

/** Start fetching the stage early: its code and, beside it, its textures. */
export function preloadSeamStage(quality: SeamQuality) {
  preloadStageAssets(quality);
  return import("./seam-stage-canvas");
}
