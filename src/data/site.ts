/** Site-wide navigation and contact data (copy deck sections 2, 15, 16). */

export const nav = [
  { label: "Products", href: "#products" },
  { label: "Which adhesive", href: "#which-adhesive" },
  { label: "Story", href: "#story" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
] as const;

/** Menu sheet product list (Chesapeake numbering). */
export const menuProducts = [
  { code: "G3", name: "Synthetic Wood Adhesive", href: "#products" },
  { code: "G6", name: "Waterproof Adhesive", href: "#products" },
  { code: "G9", name: "Advanced Waterproof Adhesive", href: "#products" },
  { code: "G11", name: "Acrylic, PVC and Charcoal", href: "#products" },
] as const;

export const dealerCta = { label: "Become a dealer", href: "#contact" } as const;

export const contact = {
  phoneDisplay: "+91 95125 33333",
  phoneHref: "tel:+919512533333",
  /**
   * [CONFIRM: WhatsApp number] The copy deck asks whether it is the same as the phone line.
   * Placeholder until the business confirms; do not launch with this unconfirmed.
   */
  whatsappHref: "https://wa.me/919512533333",
  email: "info@greenlinedecor.com",
} as const;

/** Section ids on the home page, in order (direction.md section 4). */
export const sectionIds = {
  hero: "hero",
  statement: "statement",
  story: "story",
  range: "products",
  selector: "which-adhesive",
  benefits: "benefits",
  numbers: "numbers",
  film: "film",
  howToUse: "how-to-use",
  market: "market",
  news: "news",
  contact: "contact",
} as const;
