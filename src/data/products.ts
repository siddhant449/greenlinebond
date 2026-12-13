/**
 * The four Greenline Bond adhesives with published details (docs/live-audit/README.md, "Products"),
 * worded per docs/design/copy-deck.md sections 6, 7, 8 and 12. Shared by the range (section 4),
 * the selector (section 5) and anything else that names a product.
 *
 * Colour: every product carries CSS custom-property names, never hex. Lid colours are for the
 * product module and the selector result only (colour README section 6); never on the green band.
 * Not included until the business confirms them: G15 Heatproof Adhesive, Nail Free Glue, and the
 * "Korean technology" chip.
 */
import type { CSSProperties } from "react";

export type ProductCode = "G3" | "G6" | "G9" | "G11";
export type ProductSlug = "g3" | "g6" | "g9" | "g11";

export type Product = {
  code: ProductCode;
  slug: ProductSlug;
  /** Name as on the product page, typo-free. */
  name: string;
  /** Short descriptor (copy deck 7). */
  descriptor: string;
  /** What it is for, one sentence. */
  purpose: string;
  /** Reason to choose it (copy deck 7). */
  reason: string;
  /** Spec chips in deck order; the shared "Full strength in 24 h" chip is added by the UI. */
  chips: readonly string[];
  /** Materials it bonds (audit). */
  bonds: readonly string[];
  /** Features as listed on the live page (audit), cleaned of typos. */
  features: readonly string[];
  /** Pack sizes (audit; read from the size images). */
  sizes: readonly string[];
  /** Sizes as one phrase for chips: "1 to 50 kg". */
  sizeRange: string;
  /** Bond forms within, in hours (audit). */
  bondHours: { min: number; max: number };
  /** Full strength, in hours (audit: 24 for all four). */
  fullStrengthHours: number;
  /** The lid, named for people ("Orange lid") and as tokens for the product module. */
  lid: {
    name: string;
    /** Audited lid hex (for reference only; style with the tokens). */
    hex: string;
    /** Token names, used as `var(--…)`. */
    colour: string;
    tint: string;
    code: string;
    rim: string;
    /**
     * What stands behind the tub in the dark theme. Only G9 has one: --stage-g9, #646763 graphite,
     * so the black lid reads (colour README section 6). In light, and for the others, the tub
     * stands on its tint.
     */
    stage: string;
    darkStage: boolean;
  };
  /** Cut-out tub render from the live site: about 420 px, a placeholder, use small. */
  image: { src: string; width: number; height: number; alt: string };
  /** In-page anchor on the range card. */
  anchor: string;
  /** The product's page on the live site, until the new site has product pages. */
  pageHref: string;
};

const FULL_STRENGTH = 24;

export const products: readonly Product[] = [
  {
    code: "G3",
    slug: "g3",
    name: "Synthetic Wood Adhesive",
    descriptor: "Furniture, anti-termite",
    purpose: "The synthetic wood adhesive for furniture making.",
    reason:
      "Choose G3 for everyday furniture work: it is anti-termite, made for a long working life, and comes in six sizes from 1 kg to 50 kg.",
    chips: ["Furniture", "Anti-termite", "Bond in 6–8 h", "1 to 50 kg"],
    bonds: ["Synthetic materials", "Furniture"],
    features: ["Anti-termite", "Long working life", "Made for the furniture trade", "Fast bonding"],
    sizes: ["1 kg", "2 kg", "5 kg", "10 kg", "20 kg", "50 kg"],
    sizeRange: "1 to 50 kg",
    bondHours: { min: 6, max: 8 },
    fullStrengthHours: FULL_STRENGTH,
    lid: {
      name: "Orange lid",
      hex: "#E88D28",
      colour: "--lid-g3",
      tint: "--tint-g3",
      code: "--code-g3",
      rim: "--rim-g3",
      stage: "--tint-g3",
      darkStage: false,
    },
    image: { src: "/media/range/g3.webp", width: 415, height: 423, alt: "G3 tub with an orange lid" },
    anchor: "product-g3",
    pageHref: "https://greenlinebond.com/g3/",
  },
  {
    code: "G6",
    slug: "g6",
    name: "Waterproof Adhesive",
    descriptor: "Waterproof, marine ply",
    purpose: "The waterproof adhesive for marine plywood.",
    reason:
      "Choose G6 when the board is marine plywood and the bond has to be waterproof, with high coverage from every tub.",
    chips: ["Marine ply", "Waterproof", "Bond in 4–6 h", "1 to 60 kg"],
    bonds: ["Marine plywood"],
    features: ["Waterproof", "High coverage", "Made for marine plywood"],
    sizes: ["1 kg", "2 kg", "5 kg", "10 kg", "20 kg", "50 kg", "60 kg"],
    sizeRange: "1 to 60 kg",
    bondHours: { min: 4, max: 6 },
    fullStrengthHours: FULL_STRENGTH,
    lid: {
      name: "Blue lid",
      hex: "#327DC8",
      colour: "--lid-g6",
      tint: "--tint-g6",
      code: "--code-g6",
      rim: "--rim-g6",
      stage: "--tint-g6",
      darkStage: false,
    },
    image: { src: "/media/range/g6.webp", width: 416, height: 425, alt: "G6 tub with a blue lid" },
    anchor: "product-g6",
    pageHref: "https://greenlinebond.com/g6/",
  },
  {
    code: "G9",
    slug: "g9",
    name: "Advanced Waterproof Adhesive",
    descriptor: "Waterproof, cross-linking",
    purpose: "The advanced waterproof adhesive for marine plywood, veneer and laminate.",
    reason:
      "Choose G9 when veneer or laminate is going onto the board, or when the job cannot wait: it forms its bond in 2 to 3 hours, the shortest published bond time in the range.",
    chips: ["Marine ply · veneer · laminate", "Waterproof, cross-linking", "Bond in 2–3 h", "1 to 60 kg"],
    bonds: ["Marine plywood", "Veneer", "Laminate"],
    features: ["Cross-linking", "High surface coverage", "Bonds marine ply, veneer and laminate"],
    sizes: ["1 kg", "2 kg", "5 kg", "10 kg", "20 kg", "50 kg", "60 kg"],
    sizeRange: "1 to 60 kg",
    bondHours: { min: 2, max: 3 },
    fullStrengthHours: FULL_STRENGTH,
    lid: {
      name: "Black lid",
      hex: "#0E0E0E",
      colour: "--lid-g9",
      tint: "--tint-g9",
      code: "--code-g9",
      rim: "--rim-g9",
      stage: "--stage-g9",
      darkStage: true,
    },
    image: { src: "/media/range/g9.webp", width: 422, height: 431, alt: "G9 tub with a black lid" },
    anchor: "product-g9",
    pageHref: "https://greenlinebond.com/g9/",
  },
  {
    code: "G11",
    slug: "g11",
    name: "Special Adhesive for Acrylic, PVC and Charcoal",
    descriptor: "Acrylic, PVC, charcoal",
    purpose: "The special adhesive for acrylic, PVC and charcoal panels.",
    reason:
      "Choose G11 when the panel is not wood at all: it is made for acrylic, PVC and charcoal panels, and it is anti-termite and weatherproof.",
    chips: ["Acrylic · PVC · charcoal", "Anti-termite, weatherproof", "Bond in 6–8 h", "800 g and 4.5 kg"],
    bonds: ["Acrylic", "Charcoal panels", "PVC"],
    features: ["Fast bonding", "Anti-termite", "Weatherproof"],
    sizes: ["800 g", "4.5 kg"],
    sizeRange: "800 g and 4.5 kg",
    bondHours: { min: 6, max: 8 },
    fullStrengthHours: FULL_STRENGTH,
    lid: {
      name: "Gold lid",
      hex: "#AB883A",
      colour: "--lid-g11",
      tint: "--tint-g11",
      code: "--code-g11",
      rim: "--rim-g11",
      stage: "--tint-g11",
      darkStage: false,
    },
    image: { src: "/media/range/g11.webp", width: 431, height: 440, alt: "G11 tub with a gold lid" },
    anchor: "product-g11",
    pageHref: "https://greenlinebond.com/g11/",
  },
] as const;

export const productByCode = Object.fromEntries(products.map((p) => [p.code, p])) as Record<ProductCode, Product>;

/** Shared chip on every product (copy deck 7). */
export const fullStrengthChip = "Full strength in 24 h";

/** "2 to 3 hours" (sentences) and "2–3 h" (chips, figures), per the deck's unit rules. */
export const bondTimeSentence = (p: Product) => `${p.bondHours.min} to ${p.bondHours.max} hours`;
export const bondTimeShort = (p: Product) => `${p.bondHours.min}–${p.bondHours.max} h`;

/** The product's tokens as inline custom properties for the product module (--p-lid, --p-tint …). */
export function productVars(p: Product) {
  return {
    "--p-lid": `var(${p.lid.colour})`,
    "--p-tint": `var(${p.lid.tint})`,
    "--p-code": `var(${p.lid.code})`,
    "--p-rim": `var(${p.lid.rim})`,
    "--p-stage": `var(${p.lid.stage})`,
  } as CSSProperties;
}

/** Selector rows (copy deck 8): what you are bonding, and which adhesive answers it. */
export type Material = {
  id: string;
  /** Row label. */
  label: string;
  /** First half of the result line, e.g. "Laminate." The UI adds "Use G9." */
  result: string;
  use: ProductCode;
  why: string;
};

export const materials: readonly Material[] = [
  { id: "furniture", label: "General furniture work", result: "Furniture work.", use: "G3", why: "Anti-termite, made for the furniture trade." },
  { id: "marine-ply", label: "Marine plywood", result: "Marine plywood.", use: "G6", why: "Waterproof, high coverage." },
  {
    id: "marine-ply-fast",
    label: "Marine plywood, shortest bond time",
    result: "Shortest bond time.",
    use: "G9",
    why: "Waterproof, cross-linking. The shortest published bond time in the range.",
  },
  { id: "veneer", label: "Veneer", result: "Veneer.", use: "G9", why: "Waterproof, cross-linking." },
  { id: "laminate", label: "Laminate", result: "Laminate.", use: "G9", why: "Waterproof, cross-linking." },
  { id: "acrylic", label: "Acrylic", result: "Acrylic.", use: "G11", why: "Made for acrylic; anti-termite, weatherproof." },
  { id: "pvc", label: "PVC", result: "PVC.", use: "G11", why: "Made for PVC; anti-termite, weatherproof." },
  {
    id: "charcoal",
    label: "Charcoal panels",
    result: "Charcoal panels.",
    use: "G11",
    why: "Made for charcoal panels; anti-termite, weatherproof.",
  },
] as const;

/** How to use (copy deck 12, from the audit's five steps). */
export const howToUseSteps = [
  { verb: "Clean.", text: "Clear dust and grease from the surface: wood, particle board or MDF." },
  { verb: "Spread.", text: "Stir the adhesive, then spread it evenly on both surfaces with a brush, roller or spreader." },
  { verb: "Join.", text: "Wait 5 to 10 minutes, then bring the two coated surfaces together." },
  {
    verb: "Press.",
    text: "Press the sheet down with a wet cloth, squeezed out, to seat the bond and push out air bubbles.",
  },
  {
    verb: "Tape.",
    text: "Run masking tape around all the edges, then leave it. The bond forms in the time below and reaches full strength in 24 hours.",
  },
] as const;

export const howToUseNote =
  "Press firmly. Too little pressing leaves air bubbles, and no guarantee is given against air bubbles.";
