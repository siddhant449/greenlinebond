# Components v2: copy list from fancycomponents.dev and threeui.com

The lead asked (2026-12-11): "take heavy reference, copy designs from threeui.com and fancycomponents.dev", and to open them in the browser. Both sites were browsed in the Playwright browser; every demo below was captured there.

## Licences: what we may copy

| Source | Licence | What we may do |
|---|---|---|
| fancycomponents.dev (github.com/danielpetho/fancy) | MIT | Copy the code. Source for all 40 components: `fancy/md/<slug>.md` (Manual install section). |
| threeui.com **Community** items (github.com/MengTo/threeui, 50 parents / 164 variants) | MIT (assets MIT; fonts OFL) | Copy the code. Source: `threeui/src/shaders/<name>/` (copied from the public repo; licence files in `threeui/src/`). Keep the MIT notice in a comment at the top of any file we copy. |
| threeui.com **Pro** items (marked PRO on the site) | Paid licence; the terms forbid scraping Pro source | Visual reference only: copy the look, layout and motion by rebuilding it ourselves from the screenshots. Never fetch or paste Pro source. Buying Pro would allow copying its code. |

## How to adapt anything copied (house rules still win)

- Colours from our tokens (`--grad-green`, `--grad-stage`, `--highlight`, `--gold-light`, lid colours only in the product module). Their oranges, blues and neon greens become our deep green, mint and gold-as-light.
- Fonts: ours (Newsreader display, Geist, Geist Mono). Their demo fonts are not shipped.
- Motion: replace spring configs that overshoot with our easings and durations (`src/lib/motion.ts`). Keep `ease.seat` as the only overshoot. Every piece needs `usePrefersReducedMotion()` handling and must end visible.
- Copied components go to `src/components/fx/<name>.tsx` (fancy) or `src/components/fx/three/<name>.tsx` (ThreeUI), client leaves only, with a top comment naming the source and licence.
- Professional, not playful: skip physics toys, pixel trails, gooey and scramble effects on brand copy.

## fancycomponents.dev: picks for Greenline (shots: `fancy/<slug>-a.jpg` before, `-b.jpg` after hover/scroll; sheet `fancy/_sheet-01.jpg`)

| Component | Use for | How |
|---|---|---|
| `text-highlighter` | Statement, Story | A highlight sweeps behind two or three key phrases as they enter (gold-light on paper, mint on green). The best match for "liveliness without noise". |
| `media-between-text` | Statement / Film intro | A macro image (glue bead, ply edge) opens between two words of the headline, e.g. "Wood, [image] bonded." |
| `stacking-cards` | How to use (five steps) or Benefits | Rounded step cards stack on scroll, each with its macro frame and a number; replaces the empty step panel the lead flagged. |
| `parallax-floating` | Story or Closing | Macro and product images float at depths around a centred headline; mouse parallax on desktop, still on touch and reduced motion. |
| `animated-gradient-svg` | Band, stage and lid-colour panels | Blurred SVG circles drifting slowly: the moving version of `bg-grad-green`; lid-colour version for each product field. |
| `basic-number-ticker` | Numbers | Figures count up once in view (our `Counter` may already do this; align the feel). |
| `text-rotate` | Selector, Hero sub-line | "Bonds [plywood · laminate · veneer · MDF]" cycling in a pill. |
| `vertical-cut-reveal` | Headlines | Compare with our `LineReveal`; use its per-character cut for the display hero line only. |
| `letter-swap` / `letter-3d-swap` | Buttons, nav links | Label rolls on hover. |
| `underline-animation` / `underline-to-background` | Footer links, news titles, text links | Underline draws in, or grows into a background on hover. |
| `float` | Tubs, float cards | Gentle idle float (≤ 6 px, slow), off under reduced motion. |
| `box-carousel` | Range (optional) | 3D cube carousel of the four tubs; only if it beats the field layout. |
| `simple-marquee` / `marquee-along-svg-path` | Market (cities, dealers, materials) | A slow marquee of city names; the SVG-path version along a curved rule. |
| `sticky-footer` | Footer | Footer revealed from beneath the closing panel. |
| `circling-elements` / `text-along-path` | Small badge | A circular "Since 20xx · Made in India" badge. |
| `css-box` | Optional | CSS-only 3D box: a carton of tubs for the dealer CTA. |
| skip | | gravity, cursor-attractor, pixel-trail, gooey, pixelate, screensaver, drag-elements, scramble, typewriter, variable-font toys (our display face is not variable). |

## threeui.com Community (MIT): picks for Greenline (shots: `threeui/crops/<category>--<slug>.jpg`, sheet `threeui/_sheet-01.jpg`; source `threeui/src/shaders/`)

| Component | Source file | Use for | How |
|---|---|---|---|
| Emerald Horizon | `emerald-horizon/EmeraldHorizonBackground.tsx` + `emeraldHorizonShaders.ts` | Dark grounds: closing CTA panel, film, the dark-theme page bottom | Deep green glow rising from a slowly moving horizon. Recolour from neon green/cyan to `--grad-stage` greens with a faint gold rim; lower intensity so it reads as light, not glow. One instance per page. |
| Flow Field / Halftone Flow | `neuform-isolated/NeuformBatchEffects.tsx` (FlowField), `NeuformCraftEffects.tsx` (HalftoneFlow) | Story or Film background | Flowing hair-lines that read as wood grain; recolour to green on green (band) or ink on paper at low opacity. |
| Topo Field | `neuform-isolated/NeuformBatchEffects.tsx` (TopoField) | Material selector ground | Elevation bands = growth rings of timber; subtle, behind the material chips. |
| Liquid Form | `liquid-form/` | Materials / "how it bonds" moment | A slow liquid blob; recoloured cream-white with soft speculars it reads as a glue bead. Use once, small. |
| Performance Gauges | `NeuformIsolatedEffects.tsx` (PerformanceGauges) | Range spec card / Selector result | A dial for bond strength or water resistance per product (real values only). Recolour from orange to the product's lid colour inside the product module. |
| Engraved Certificate | `NeuformCraftEffects.tsx` (EngravedCertificate) | Trust / numbers | Guilloché certificate card for real certifications (ISI / BIS / test standards) once confirmed: `[CONFIRM]` until then, so build it hidden. |
| Gallery Heading | `NeuformIsolatedEffects.tsx` (GalleryHeading) | Range intro or Story | A slow orbit of image tiles through a headline; use wood veneer swatches (`public/media/macro/veneer-*`). |
| Gallery (curved strips) | `gallery/` | News or Story | Curved image strips drifting in 3D on paper. |
| Bestsellers Book Showcase / Complete Shelf | `landing-pages/LandingPages.tsx` | Range | Products standing on a shelf like books, one pulled forward on hover: the four tubs on a timber shelf, using the product renders. |
| Spinning Border / Sliding Text / Liquid Metal buttons | `NeuformIsolatedEffects.tsx`, `liquid-metal-button/` | Primary CTA "Become a dealer", Film play button | Gold-as-light border sweep on hover; liquid-metal ring for the film's play button (gold tint). |
| Diagnostics Panel | `NeuformBatchEffects.tsx` | Selector result | Spec readout panel: material, recommended grade, bond time, pack sizes. |

## threeui.com Pro: visual reference only (never copy source)

Shots `threeui/pro-*.jpg` (wood, hardware, workshop and product landing pages: Tracewood, AURAL luxury hardware, Workshop Codex, Lintel House, Kerf K1, Rondel One, Polaroid Now+, Forma, Plumb, Complete Shelf). Rebuild a look only from what is visible; note which shot you followed in your report.
