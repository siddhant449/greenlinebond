/**
 * The hero's storyboard steps (seam-stage/scene.ts), shared by the server copy (hero.tsx: the rail and
 * the compact step caption) and the client leaf (hero-stage.tsx: the callouts and data-step).
 * A plain module, not "use client": a server component cannot read values exported from a client file.
 */

/** The rail's steps and their windows of the pin's progress: each bar fills from --hp across [a, b]. */
export const RAIL = [
  { name: "Spread", a: 0, b: 0.24 },
  { name: "Join", a: 0.24, b: 0.5 },
  { name: "Press", a: 0.5, b: 0.84 },
  { name: "Bond", a: 0.84, b: 0.98 },
] as const;

/** The scrub has started: the compact step caption takes the CTAs' place. */
export const MOVING_AT = 0.05;

/**
 * One callout per step of the storyboard (scene.ts): a world point (units: board width 2, thickness
 * 0.18, the boards centred on x = -1) and the progress window it shows in. Lines from the copy deck: the
 * how-to steps and their note (section 11) and the G9 chips (section 7, so it points at the G9 pack);
 * never "set", "cure" or "dry". `below`: the label hangs under its point.
 * Compact screens show the same lines as the step caption under the title, one per rail step.
 */
export const CALLOUTS = [
  { step: "01", text: "Spread it evenly", at: [-1.2, 0.18, 1.0], from: 0, to: 0.22, below: true },
  { step: "02", text: "Join 5 to 10 minutes after spreading", at: [-0.6, 0.1, 1.3], from: 0.26, to: 0.5, below: true },
  { step: "03", text: "Press firmly", at: [-1.2, 0.18, 1.3], from: 0.52, to: 0.84, below: true },
  { step: "04", text: "G9: waterproof, cross-linking", at: [-1.01, 1.02, -0.51], from: 0.86, to: 1.01, below: false },
] as const;

/** The rail step a progress value is in (0 Spread … 3 Bond): the step whose window has started. */
export function railStep(v: number) {
  let step = 0;
  RAIL.forEach((s, i) => {
    if (i > 0 && v >= s.a) step = i;
  });
  return step;
}
