import type { SeamQuality } from "./types";

const VENEERS = ["birch", "walnut"].flatMap((n) => ["albedo", "normal", "rough"].map((k) => `${n}-${k}`));
const FIGURE = ["back", "front", "film"];
const PACKS = ["g3", "g9", "g6", "g11", "g15", "nailfree"];

/** The folders the stage reads: the low tier (phones) has its own half-size copies (scripts/seam/phone-textures.mjs). */
export function assetBases(textureBase: string, small: boolean) {
  const m = small ? "/m" : "";
  return {
    tex: textureBase + m,
    figure: textureBase.replace(/\/tex$/, "/figure") + m,
    packs: textureBase.replace(/\/tex$/, "/packs") + m,
  };
}

/**
 * Asks for the stage's textures now, beside the three.js chunk rather than after it (the scene used to
 * ask for them only once it was running, a whole round of downloads later). The scene's loaders pick
 * the same responses up.
 */
export function preloadStageAssets(quality: SeamQuality, textureBase = "/media/seam/tex") {
  const b = assetBases(textureBase, quality === "low");
  const urls = [
    ...VENEERS.map((f) => `${b.tex}/${f}.webp`),
    ...FIGURE.map((f) => `${b.figure}/${f}.webp`),
    ...PACKS.map((f) => `${b.packs}/${f}.webp`),
  ];
  for (const href of urls) {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "fetch";
    link.crossOrigin = "anonymous";
    link.href = href;
    document.head.append(link);
  }
}
