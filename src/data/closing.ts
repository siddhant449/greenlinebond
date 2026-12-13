/** Closing CTA and footer data (copy deck sections 15 and 16, live audit contact table). */
import { sectionIds } from "./site";

export const footerTagline = { line: "Banaye Har Jod Majboot.", gloss: "Make every joint strong." } as const;

/** Four link columns (copy deck 16). "Follow" sits under Contact so the row stays at four. */
export const footerGroups = [
  {
    title: "Products",
    links: [
      { label: "G3 Synthetic Wood Adhesive", href: `#${sectionIds.range}` },
      { label: "G6 Waterproof Adhesive", href: `#${sectionIds.range}` },
      { label: "G9 Advanced Waterproof Adhesive", href: `#${sectionIds.range}` },
      { label: "G11 for Acrylic, PVC and Charcoal", href: `#${sectionIds.range}` },
    ],
  },
  {
    title: "Greenline Bond",
    links: [
      { label: "Story", href: `#${sectionIds.story}` },
      { label: "Film", href: `#${sectionIds.film}` },
      { label: "News", href: `#${sectionIds.news}` },
      { label: "Contact", href: `#${sectionIds.contact}` },
    ],
  },
  {
    title: "For the trade",
    links: [
      { label: "Become a dealer", href: "#enquiry" },
      { label: "Which adhesive", href: `#${sectionIds.selector}` },
      { label: "How to use", href: `#${sectionIds.howToUse}` },
    ],
  },
] as const;

export const address = {
  name: "Ruhi Resins and Adhesives",
  lines: ["18, Subhlaxmi Estate,", "Opposite Gopinath Estate,", "NH. Road 8, Besides Sukhram Estate,", "Rakhial, Ahmedabad"],
} as const;

/** Live site footer (docs/live-audit/README.md, contact table). */
export const social = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61559093140269" },
  { label: "Instagram", href: "https://www.instagram.com/greenlinebond/" },
] as const;

/** Copy deck 15: the pre-filled WhatsApp message. */
export const whatsappPrefill = "Hello Greenline Bond. I would like to become a dealer. My town: … My business: …";

/**
 * [CONFIRM: legal line] Copy deck 16 wants "© {year at launch} Greenline Bond. Made by Ruhi Resins and
 * Adhesives, Ahmedabad." once the business confirms the launch year, the legal name and who owns the
 * trademark. Until then only the maker's name, which is on the live site.
 */
export const legalLine = "© Ruhi Resins and Adhesives";
