import type { SeamPhase, SeamQuality, SeamTheme } from "./scene";

export type { SeamPhase, SeamQuality, SeamTheme };

/** Anything MotionValue-shaped: Motion's `useScroll().scrollYProgress` or a `useSpring` of it. */
export type ProgressSource = {
  get(): number;
  on(event: "change", cb: (v: number) => void): () => void;
};

export type SeamStageProps = {
  /** Scroll progress through the pin, 0..1: a number or a MotionValue. */
  progress?: number | ProgressSource;
  /**
   * Catch-up time constant in seconds applied to `progress` inside the stage
   * (v2 used 0.24 s on raw scroll). Pass 0 when `progress` is already springed.
   */
  smoothing?: number;
  /** "high" for laptops (shadow map, 2.6 MP budget); "low" for capable phones. */
  quality?: SeamQuality;
  /**
   * The page theme. "dark" (default): the deep night-green stage. "light": the brighter emerald
   * studio (lighter ground and fog, a touch more exposure). Changes re-render one frame; no rebuild.
   */
  theme?: SeamTheme;
  /** Render the set state once: no light-up, no scrub, no loop. */
  reducedMotion?: boolean;
  /**
   * False where the page shows the stage's first frame as a picture under the canvas (the hero): the
   * stage starts fully lit and takes over from the picture unseen. Default true: the key light comes up.
   */
  lightUp?: boolean;
  /** When this turns true the key light comes up (1.6 s, ease.arrive). Default true. */
  lit?: boolean;
  /** Called once textures are decoded, shaders compiled and a warm-up frame drawn. */
  onReady?: () => void;
  /** Called when the story phase changes (copy can follow without re-rendering React). */
  onPhase?: (phase: SeamPhase) => void;
  /**
   * Called after every rendered frame with the eased progress and a projector (world point → 0..1 of
   * the canvas), so HTML callouts can follow the boards without re-rendering React.
   */
  onFrame?: (p: number, project: (x: number, y: number, z: number) => { x: number; y: number }) => void;
  /** Called if WebGL is unavailable or setup fails: show the AVIF still instead. */
  onError?: (error: unknown) => void;
  /** Base URL of the veneer textures. */
  textureBase?: string;
  maxDpr?: number;
  pixelBudget?: number;
  className?: string;
  /** Exposes `window.__seam` (fps, draw calls, `render(p)` for captures). */
  debug?: boolean;
};
