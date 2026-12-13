/**
 * How to use (copy deck 12; facts from docs/live-audit/README.md, the same five steps on every product page).
 * Bond times come from src/data/products.ts.
 */
import { bondTimeSentence, products, type ProductCode } from "./products";

export type HowStep = {
  verb: string;
  sentence: string;
  /** The one fact the sticky panel shows for this step. */
  fact: string;
};

export const howSteps: readonly HowStep[] = [
  {
    verb: "Clean.",
    sentence: "Clear dust and grease from the surface: wood, particle board or MDF.",
    fact: "Wood, particle board or MDF",
  },
  {
    verb: "Spread.",
    sentence: "Stir the adhesive, then spread it evenly on both surfaces with a brush, roller or spreader.",
    fact: "Both surfaces, evenly",
  },
  {
    verb: "Join.",
    sentence: "Wait 5 to 10 minutes, then bring the two coated surfaces together.",
    fact: "After 5 to 10 minutes",
  },
  {
    verb: "Press.",
    sentence: "Press the sheet down with a wet cloth, squeezed out, to seat the bond and push out air bubbles.",
    fact: "A wet cloth, squeezed out",
  },
  {
    verb: "Tape.",
    sentence:
      "Run masking tape around all the edges, then leave it. The bond forms in the time below and reaches full strength in 24 hours.",
    fact: "Full strength in 24 hours",
  },
] as const;

export const pressingNote =
  "Press firmly. Too little pressing leaves air bubbles, and no guarantee is given against air bubbles.";

export type BondTime = {
  code: ProductCode;
  name: string;
  /** "6–8" (hours) */
  bond: string;
  bondSpoken: string;
  full: string;
  shortest: boolean;
};

const shortestMin = Math.min(...products.map((p) => p.bondHours.min));

/** Bond times for the table, derived from the shared product data. */
export const bondTimes: readonly BondTime[] = products.map((p) => ({
  code: p.code,
  name: p.name,
  bond: `${p.bondHours.min}–${p.bondHours.max}`,
  bondSpoken: bondTimeSentence(p),
  full: String(p.fullStrengthHours),
  shortest: p.bondHours.min === shortestMin,
}));
