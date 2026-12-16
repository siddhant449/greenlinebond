import localFont from "next/font/local";
import { Geist, Geist_Mono, Noto_Serif_Devanagari } from "next/font/google";

// Type system A (docs/reference/type/README.md section 7). The next/font variables carry
// family names only; globals.css maps them to the role tokens --font-display, --font-sans,
// --font-mono and --font-deva, so the role names never reference themselves.

/** Newsreader, display cut: optical size pinned at 72, weight axis 300–450 (all the type system uses; the full axis was a third heavier), roman + italic. */
export const fontDisplay = localFont({
  src: [
    { path: "./fonts/NewsreaderDisplay-wght.woff2", weight: "300 450", style: "normal" },
    { path: "./fonts/NewsreaderDisplay-Italic-wght.woff2", weight: "300 450", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  fallback: ["Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

/** Devanagari display line only (closing CTA). Not preloaded: it is far below the fold. */
export const fontDeva = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["300"],
  variable: "--font-noto-deva",
  display: "swap",
  preload: false,
});

export const fontVariables = [fontDisplay.variable, fontSans.variable, fontMono.variable, fontDeva.variable].join(" ");
