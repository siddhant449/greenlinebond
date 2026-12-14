/**
 * The hero's storyboard steps (seam-stage/scene.ts), shared by the server copy (hero.tsx: the rail and
 * the compact step caption) and the client leaf (hero-stage.tsx: the callouts and data-step).
 * A plain module, not "use client": a server component cannot read values exported from a client file.
 */

/** The rail's steps and their windows of the pin's progress: each bar fills from --hp across [a, b]. */
export const RAIL = [
  { name: "Board", a: -0.01, b: 0 },
  { name: "Spread", a: 0.06, b: 0.4 },
  { name: "Join", a: 0.4, b: 0.62 },
  { name: "Bond", a: 0.62, b: 0.95 },
] as const;

/**
 * One callout per step of the storyboard (scene.ts): a world point on the boards (units: board width
 * 2, thickness 0.18, the joint at x = 0) and the progress window it shows in. Lines from the copy deck:
 * the G9 chips (section 7) and the how-to steps (section 11); never "set", "cure" or "dry".
 * Compact screens show the same lines as the step caption under the title, one per rail step.
 */
export const CALLOUTS = [
  { step: "01", text: "Marine ply · veneer · laminate", at: [-0.55, 0.18, -0.75], from: 0, to: 0.06 },
  { step: "02", text: "Spread evenly on both surfaces", at: [0, 0.2, 0.35], from: 0.06, to: 0.42 },
  { step: "03", text: "Join 5 to 10 minutes after spreading", at: [0, 0.18, -0.55], from: 0.42, to: 0.86 },
  { step: "04", text: "Waterproof, cross-linking", at: [0.75, 0.18, -0.35], from: 0.86, to: 1.01 },
] as const;

/** The rail step a progress value is in (0 Board … 3 Bond): the step whose window has started. */
export function railStep(v: number) {
  let step = 0;
  RAIL.forEach((s, i) => {
    if (i > 0 && v >= s.a) step = i;
  });
  return step;
}
