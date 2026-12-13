/** Free-licence stock photos (Unsplash License), credits in public/media/stock/CREDITS.md. Files: /media/stock/<name>-1000.webp and -2000.webp. */
export const stock = {
  "story-carpenter": { w: 2400, h: 3600, by: "Ankit Manoharan" },
  "story-workshop": { w: 2400, h: 1569, by: "Zoshua Colah" },
  "craft-panel": { w: 2400, h: 1600, by: "atelierbyvineeth" },
  "howto-mark": { w: 2400, h: 1600, by: "Craft Kitties" },
  "howto-join": { w: 2400, h: 1603, by: "Samuel Cruz" },
  "howto-clean": { w: 2400, h: 3200, by: "Paulina Herpel" },
  "bent-ply": { w: 2400, h: 2713, by: "Kevin Alt" },
  "howto-press": { w: 2400, h: 3600, by: "Danielle-Claude Bélanger" },
  "howto-spread": { w: 2400, h: 3600, by: "Doug Bagg" },
  "howto-tape": { w: 2400, h: 3600, by: "Klára Vernarcová" },
  "veneer-curve": { w: 2400, h: 3677, by: "Tim Meyer" },
  "ply-stack": { w: 2400, h: 1600, by: "LUCIA LU" },
  "veneer-light": { w: 2400, h: 3600, by: "Aleksandrs Zeltisevs" },
  "charcoal-panel": { w: 2400, h: 3600, by: "Almira Silla" },
  "walnut-kitchen": { w: 2400, h: 1600, by: "Clay Banks" },
  "dark-kitchen": { w: 2400, h: 1600, by: "Irena Oze" },
  "marine-hull": { w: 2400, h: 1800, by: "Bruno FM" },
  "timber-store": { w: 2400, h: 1594, by: "Christina Maiia" },
  "lumber-shelves": { w: 2400, h: 1600, by: "PJ Wallace" },
  "dovetail-light": { w: 2400, h: 1609, by: "Barney Goodman" },
  "workshop-window": { w: 2400, h: 1600, by: "Ries Bosch" },
  "type-blocks": { w: 2400, h: 3600, by: "Egor Myznik" },
} as const;

export type StockName = keyof typeof stock;
