# Colour for the home page: the reconciled palette

Written 11 December 2026. This reconciles three independent proposals (`proposals/category.md`, `proposals/award.md`, `proposals/trend.md`, all written to `BRIEF.md`) and adds one more evidence step the project lead asked for: what Greenline Bond actually sells. The base palette is settled. **The accent is not: four options are rendered side by side, a recommendation is given, and the final accent choice is the project lead's.**

Every contrast ratio below was computed with the WCAG 2.x relative-luminance formula, and every oklch value was converted from sRGB by script. Product colours were sampled by script (median of a box, boxes checked on overlays), not by eye.

Files:

| What | Where |
|---|---|
| Comparison page (one page, four accent options, light and dark each, sampled product swatches at the top) | `compare.html`. Add `?only=gold` / `lime` / `celery` / `none` to show one option |
| Renders | `shots/compare.jpg` (all four), `shots/compare-gold.jpg`, `shots/compare-lime.jpg`, `shots/compare-celery.jpg`, `shots/compare-none.jpg` |
| Raw captures (`capture.mjs --full`) | `raw/compare/` |
| The three proposals and their renders | `proposals/*.md`, `proposals/*.html`, `raw/{category,award,trend}/*-full.jpg` |

---

## 0. Final decision (project lead, 2026-12-11)

**Green and gold, with gold as light.** The project lead chose gold over the recommended celery, asked that the gold and green be highlighted, and confirmed WebGL is in scope. This supersedes the "Accent (open)" line below.

How gold is used, so the choice keeps its brand equity without the two risks found in section 7 (gold at band or button size reads as the G11 lid; flat gold is the category's "premium" code):

- **Green holds, gold travels.** Deep green `#1F5233` is the still ground (bands, the hero stage in dark, the closing CTA). Gold is what moves or shines on it: the highlight at the seam of a bonded joint, glints and specular light in the WebGL stage, a bead of adhesive drawn along a line, fill wipes on hover, progress ticks, the marker dot, eyebrow labels outside the product module. This pattern comes from the motion study (heroes-materials.md, addendum): Arclin lights the joint where two pieces meet; Q Industrial's only animation is a highlight travelling along the object's edges; OneTech's gold is the colour of the thing that moves.
- **Gold as light, not paint.** On green and dark grounds gold appears as gradients and glows (`#AB883A` to a lifted `#D4B46A`, see the tokens below), not as large flat gold fills. Flat gold stays at mark size.
- **Never a CTA fill, never inside the product module.** Buttons stay green (light) and moss `#7DB58E` (dark), with a gold highlight allowed on hover. No gold in product cards, the lid row or product labels, so G11's gold keeps its meaning.
- **Tokens:** option A's values in section 10 (`--accent #A07E34` / `--accent-text #7D6224` light, `#C9A24E` dark, band label `#D4B46A`), plus a light gradient for use on green and dark: `--gold-light: linear-gradient(100deg, #8C6E2C, #D4B46A 45%, #F1DFA4 55%, #AB883A)`. Contrast for every gold text pair is already in section 9.
- **WebGL:** one stage per page carries the shader work (the bond, the joint, the light at the seam), with a video or still fallback for phones and reduced motion. Its lighting is gold key light on green and wood.

## 1. Decision in brief

- **Base palette (settled):** warm paper ground `#F5F2E9`, one step darker surface `#EAE6DB`, green-black ink `#1A1E19`, logo green `#1F5233` for brand, CTA and the inverted band. Dark theme on a green-tinted near-black `#141613` with paper ink `#EEEADF`, a lifted green `#7DB58E` for text, links and the CTA, and the same `#1F5233` band.
- **Accent (open):** A gold, B lime, C celery, D none. **Recommendation: C celery** (`#C8D97A` light, `#D3E08F` dark), confined to the green band and the dark theme's primary action. **Runner-up: D no accent.** Gold and lime are not recommended: gold is a near-match for the G11 lid and for the gold that Euro and Bondtite already use; lime matches an award-winning adhesive-tape brand within ΔE 3.7 and is the accent most likely to date.
- **What we sell changed two things.** It confirmed the paper ground: the brand's own photo of spread glue samples at `#F4F0ED`, ΔE 0.9 from the ground. And it corrected one premise of the category proposal: gold is not a large band on every tub. The BOND band takes the lid colour on each product, so a big gold band means G11.

---

## 2. Where the proposals agreed, and how each split was settled

Agreed by all three, taken as they stand: brand green is the logo's `#1F5233`, unchanged. Grounds are warm off-white paper. The dark ground is a green-tinted near-black. Ink in the dark theme is light paper, and a separate lighter green carries text and links there (`#1F5233` is 2.00:1 on the dark ground). Lid colours stay exact, for product swatches only. Deep green is the inverted section band. One accent at most.

Small numeric splits, one line each (C = category, A = award, T = trend):

| Role | C / A / T | Pick | Why |
|---|---|---|---|
| Light ground | `#F5F2E9` / `#F3F1E8` / `#F3EFE6` | **`#F5F2E9`** | The three are within ΔE 0.9 of the sampled wet glue (section 3). This one is the lightest, so it gives the best contrast to green (8.11 against 8.02 and 7.91), and it sits in the trend set's warm off-white cluster (`#f2efe8`, `#f5f3ef`). |
| Light raised surface | `#FCFAF4` lighter / `#E8E7D9` darker / `#FBF9F4` lighter | **`#EAE6DB` darker**, plus `#FCFAF4` as "elevated" for menus and inputs | Only the award lens counted this: 6 winners set panels one step darker than the ground (award E8). A lighter card on paper is 1.07:1 and needs a border to show; a darker one shows by itself. The white tub (rendered `#E0E0E0`) still separates from it through its highlights. |
| Light ink | `#2B2A29` charcoal / `#122519` / `#1A1E19` | **`#1A1E19`** | Highest contrast (15.08 on the ground). It is also the furthest from the brand green (1.86:1, against 1.77 for `#122519` and 1.58 for the charcoal), so the green italic phrase reads as a second voice. Charcoal survives only where the logo's TM uses it. |
| Light secondary | `#5E5B54` / `#515F53` / `#585C52` | **`#585C52`** | Middle value. Its hue sits between the ink and the ground, and it is the only one of the three that clears 4.5 on every surface and product tint (lowest 5.49). |
| Light hairline | `#DCD6C8` / `#CBCCBD` / `#D8D1C2` | **`#D8D1C2`** | Decorative only (1.36:1). The middle one stays visible on the darker surface (1.22). |
| Light control border | `#857F70` / `#737E73` / `#857F70` | **`#7F7A6C`** | `#857F70` falls to 3.20 on the new darker surface. One step darker gives 3.43 on the surface and ≥ 3.48 on every product tint. |
| Dark ground | `#141613` / `#0E1410` / `#10140F` | **`#141613`** | The type system's dark-weight guard was checked on `#151513` (type README 7.4). This is the only candidate within one step of that, so the guard holds without a new test. Ink on it is 15.14. |
| Dark surface | `#1D201C` / `#18211B` / `#181D17` | **`#1D201C`** | Pairs with the chosen ground (a 1.2:1 step); secondary text 6.68 on it. |
| Dark ink | `#EEEADF` / `#ECEADE` / `#ECE7DA` | **`#EEEADF`** | Highest of three near-identical values: 15.14 on the ground, 7.55 on the band. |
| Dark secondary | `#A9A598` / `#A2A79A` / `#A3A595` | **`#A9A598`** | Same hue as the ink; ≥ 5.14 on every dark tint. |
| Dark brand text | `#7DB58E` / none (lime) / `#7DAE86` | **`#7DB58E`** | Exactly the logo hue (154) lifted to L 72; 7.69 against 7.17. |
| Dark band | `#1F5233` / `#123923` / `#173726` | **`#1F5233`** | One green value in both themes. At 2.00:1 against the ground the band reads as a raised panel with no outline. Both of the deeper bands came with a note from their own proposal that they need an edge (1.43 to 1.45:1). |
| Band secondary | `#C5CEC2` / `#C1D0B9` / `#B9C3AE` | **`#C5CEC2`** | 5.61 on the band, against 4.96 for `#B9C3AE`. The award value is equal but greener. |
| Dark CTA | lifted green / lime / celery | **lifted green `#7DB58E` in the base**; options B and C override it | Kept accent-free, so the base works with no accent at all. |
| Focus ring, dark | gold / lime / celery | **ink `#EEEADF`** | Works whatever the accent decision is: 15.14 on the ground, 13.70 on the surface, 7.55 on the band. |

---

## 3. What we sell

The lead asked that the palette be checked against the product, the materials it bonds and the places it is sold. Samples come from the brand's own images in `docs/live-audit/assets/`, taken as the median of a box. Every box was drawn on an overlay and checked. The swatches are shown at the top of `compare.html` and in `shots/compare.jpg`.

### 3.1 The product

| Sample | Source image | Hex | oklch |
|---|---|---|---|
| Glue, wet, as spread with a notched spreader | `2026_05_GLB-Web-Banner-Design-2.jpg` | `#F4F0ED` | oklch(95.7% 0.006 59.7) |
| Tub white (render, 90th percentile of body) | `2024_08_Geenline-bond-G*-Product.jpg`, same on all four | `#E0E0E0` | oklch(90.7% 0.000 0) |
| Label green as printed (GREENLINE band) | G9 / G3, G6, G11 product shots | `#21482D` / `#23472B` | oklch(36.5% 0.065 152) / oklch(36.2% 0.064 150) |
| Banner green strip (screen) | Banner 2 | `#215234` | oklch(39.6% 0.074 154), the same as the logo `#1F5233` |
| Label gold as printed (leaf G and "LINE", hue-filtered) | all four product shots, within 3 points of each other | `#887635` | oklch(56.9% 0.088 94.0) |
| **BOND band**: G3 / G6 / G9 / G11 | product shots | `#A86808` / `#2D83B0` / `#0F1110` / `#7D6525` | h 68 orange / h 236 blue / L 17.5 black / h 88 gold |
| Lid as rendered: G3 / G6 / G9 / G11 | product shots | `#D87F25` / `#0F4990` / `#1F1F1F` / `#A0802B` | render shading. The audited lid hexes (`#E88D28`, `#327DC8`, `#0E0E0E`, `#AB883A`) stay the swatch values |
| Wood turntable under every product shot | product shots | `#C47E39` | oklch(65.4% 0.121 62.3) |

What the samples show:

1. **The glue is the ground.** Wet glue (`#F4F0ED`) is ΔE 0.9 (oklab ×100) from the paper ground `#F5F2E9`, and under 1 from all three proposals' grounds. A milky PVA dries clear or near-clear, so the colour of the adhesive *is* a warm off-white. The paper ground can be named and defended as "glue white", not just as a trend.
2. **The tub is a neutral white object** (chroma 0). On a warm paper ground it reads as a cooler, separate object (1.18:1 against the ground, separated by temperature and by its highlights). On pure white it would disappear. This is one more reason not to use a white ground.
3. **Green is the constant on every pack.** The GREENLINE band is green on all four tubs. Printed, it is about 3 L points darker than the screen green (`#23472B` against `#1F5233`), which is normal print gain. The brand's own banners use `#215234` on screen, so `#1F5233` stays.
4. **Gold is on every tub, but small.** It appears only as the leaf G and the outlined "LINE", printed `#887635` (greener and darker than the logo's `#AB883A`). **The large BOND band is not gold. It takes each product's lid colour:** orange on G3, blue on G6, black on G9, gold on G11. This corrects the category proposal's premise ("the green and gold do not [change]"). At the size of a band or a button, gold on this brand already means G11.
5. **The G9 pack is black on black.** The G9 BOND band (`#0F1110`) and lid are 1.04:1 against the dark ground. The dark theme's G9 stage rule (section 6) comes straight from the pack.
6. **Every product shot stands on wood.** The turntable (`#C47E39`, h 62) is the same hue as the G3 lid (h 62 to 63).

### 3.2 The materials it bonds

| Material | Sampled from the brand's images | Hex | oklch |
|---|---|---|---|
| Light veneer / board offcut | Banner 6, board on the stool | `#9E6C33` | oklch(57.2% 0.097 67) |
| Ply blocks | Banner 6, on the table | `#A47753` | oklch(60.6% 0.076 59) |
| Walnut-type tabletop (the glued surface) | Banner 2 | `#8A644F` | oklch(53.7% 0.059 50) |
| Dark veneer panel | Banner 3 shelf | `#1F150D` | oklch(20.6% 0.022 60) |
| Cabinet face | `2024_08_Our-Story-bg.jpg` | `#C09F64` | oklch(71.9% 0.086 81) |
| Greige oak laminate (sideboard) | `2024_08_Geenline-bond-about-us.jpg` | `#BAADA7` | oklch(75.7% 0.017 47) |
| Light counter / laminate top | Banner 3 | `#DCD0C5` | oklch(86.4% 0.020 65) |

Not in the brand's images, so not sampled: **marine ply face, acrylic sheet, PVC board, charcoal panels.** The G11 label names acrylic, PVC and charcoal as its substrates, but no asset shows them. Trade descriptions, *not verified for this project*: marine ply faces are hardwood veneers in the same brown range as the samples above; acrylic and PVC sheets are usually flat solid colours or wood prints; charcoal panels are matte dark grey or black fluted wall panels. The trend proposal cites EGGER's Decorative Collection 26+ ("wood reproductions are reserved", plain "uni" colours as "gentle collaborators", https://www.egger.com/en/furniture-interior-design/decorative-collection/), which fits the samples: warm wood browns at h 50–80, greige, and flat neutral solids.

**What this means:** every wood and veneer sample falls at hue 50–81. That is the hue band of the G3 orange lid (h 62) and of the G11 gold lid (h 85). **A wood or veneer accent would therefore collide with two of the four product codes.** It was tested as a possible fourth option and rejected. Wood should reach the page through photography, which is how the brand already shows it.

### 3.3 Where it is sold and used

- **Dealers' shelves** (Banner 6, and `competitors/shots/mahacol-range.jpg`, `euro7000-hero.jpg`): rows of white tubs with coloured lids. Fevicol, Euro, Mahacol, Jivanjor and Greenline all pack this way (competitors README §2, point 4). On the shelf, the coloured lids are the category's shared language. What tells Greenline apart is the **green label band**, because no rival is green-led (0 of 20 sites).
- **Carpenters' workshops and furniture factories** (Banners 2, 3, 6): warm wood and brown-black, white glue, white polo shirts. The brand's own dealer banner grades the whole shop green (`#35573E` wall, `#304A34` shelves). The brand already pictures its world in green.
- **Belonging versus standing out:** the page belongs to this world through paper (glue), wood (photography), white tubs and lid codes. It stands out through deep green, which nobody else in the category uses. A saturated accent is not needed to stand out on a shelf, because the lids already supply four saturated colours.

### 3.4 What the product evidence does to the palette

| Role | From the product? | Effect |
|---|---|---|
| Ground | **Yes: glue white.** Wet glue `#F4F0ED` ≈ `#F5F2E9` | Confirms the paper ground and gives it a reason |
| Surface | Partly: ply and laminate tops are warm greige (`#DCD0C5`) | One step darker, warm, low chroma (`#EAE6DB`) |
| Brand | **Yes: the label band** | `#1F5233` unchanged; the printed label is the same hue (150–154) |
| Dark ground | No. Workshop darks are warm brown-black (h 60), but the brand grades its own scenes green | Green-tinted near-black kept; warmth comes back through wood photography |
| Accent | Tested: label gold, wood tone, none | Wood rejected (collides with G3 and G11). Label gold is option A's family. **"None" added as option D** |
| G9 in dark | **Yes: black lid and black band** | G9 stage rule (section 6) |

Fit of each accent against the product: **gold** fits the leaf and LINE size on the tub, but at button or band size it fights G11 (ΔE 3.4 from the G11 lid). **Lime** is foreign to the product and to every material sampled. It would be a fifth saturated hue beside the orange and blue lids. **Celery** (h 117) sits between the label gold (h 94) and the leaf green (h 154), so it is related to the pack without copying a lid (ΔE 21.7 from G11). It is still not on the product. **None** lets the lids and the wood carry all the colour, which is what the product photography already does.

---

## 4. The base palette (design tokens)

Selector convention: light is `:root`, dark is **`[data-theme="dark"]`** on `<html>`. Set the attribute before first paint, from the saved choice or `prefers-color-scheme`. `compare.html` scopes the same tokens per panel with `[data-theme]` and `[data-accent]`.

### Light (`:root`)

| Role | Token | Hex | oklch | Contrast against its pairs |
|---|---|---|---|---|
| Ground | `--color-ground` | `#F5F2E9` | oklch(96.1% 0.012 91.5) | ink 15.08, secondary 6.12, brand 8.11 |
| Surface (cards, product card, panels) | `--color-surface` | `#EAE6DB` | oklch(92.5% 0.015 90.2) | ink 13.54, secondary 5.49, brand 7.28, control 3.43 |
| Elevated (menus, inputs, popovers) | `--color-elevated` | `#FCFAF4` | oklch(98.5% 0.008 91.5) | ink 16.18, secondary 6.56, control 4.10 |
| Ink | `--color-ink` | `#1A1E19` | oklch(22.9% 0.011 139.4) | see above; 1.86 against brand green, so it reads apart from the italic |
| Secondary text | `--color-ink-2` | `#585C52` | oklch(46.8% 0.017 124.9) | 6.12 / 5.49 / 6.56; ≥ 5.56 on product tints |
| Hairline (decorative) | `--color-hairline` | `#D8D1C2` | oklch(86.2% 0.022 85.9) | 1.36, not relied on |
| Control border (3:1 UI) | `--color-control` | `#7F7A6C` | oklch(58.0% 0.022 90.6) | 3.83 ground, 3.43 surface, ≥ 3.48 tints |
| Brand (logo green, links, hero italic) | `--color-brand`, `--color-brand-text` | `#1F5233` | oklch(39.5% 0.076 154.1) | 8.11 ground, 7.28 surface |
| Brand hover | `--color-brand-hover` | `#173F27` | oklch(33.1% 0.062 154.6) | paper on it 10.56 |
| CTA fill / label | `--color-cta` / `--color-cta-ink` | `#1F5233` / `#F5F2E9` | | 8.11 |
| Inverted band | `--color-band` | `#1F5233` | oklch(39.5% 0.076 154.1) | band ink 8.11, band secondary 5.61 |
| Band ink / band secondary | `--color-band-ink` / `--color-band-ink-2` | `#F5F2E9` / `#C5CEC2` | oklch(84.1% 0.019 137.8) for the secondary | 8.11 / 5.61 |
| Band CTA (no accent) | | fill `#F5F2E9`, label `#1F5233` | | 8.11 |
| Focus ring | `--color-focus` | `#1F5233` | | 8.11 on ground, 7.28 on surface |
| Focus ring on band | `--color-focus-on-band` | `#F5F2E9` | | 8.11 |

### Dark (`[data-theme="dark"]`)

| Role | Token | Hex | oklch | Contrast against its pairs |
|---|---|---|---|---|
| Ground | `--color-ground` | `#141613` | oklch(19.7% 0.007 135.0) | ink 15.14, secondary 7.39, brand text 7.69 |
| Surface | `--color-surface` | `#1D201C` | oklch(23.9% 0.009 137.8) | ink 13.70, secondary 6.68, brand text 6.96, control 3.35 |
| Elevated (menus) | `--color-elevated` | `#262A25` | oklch(27.9% 0.011 139.4) | ink 12.13, secondary 5.92 |
| Ink | `--color-ink` | `#EEEADF` | oklch(93.7% 0.015 90.2) | |
| Secondary text | `--color-ink-2` | `#A9A598` | oklch(72.2% 0.019 92.7) | 7.39 / 6.68 / 5.92; ≥ 5.14 on dark tints |
| Hairline | `--color-hairline` | `#30342E` | oklch(31.9% 0.012 135.0) | 1.44, decorative |
| Control border | `--color-control` | `#6E7268` | oklch(54.6% 0.016 124.8) | 3.70 ground, 3.35 surface, 3.93 against the G9 lid |
| Brand field (logo, band; never text) | `--color-brand` | `#1F5233` | oklch(39.5% 0.076 154.1) | 2.00 against ground: fields only |
| Brand text (links, hero italic) | `--color-brand-text` | `#7DB58E` | oklch(72.3% 0.082 153.6) | 7.69 ground, 6.96 surface |
| Brand hover | `--color-brand-hover` | `#94C4A2` | oklch(77.7% 0.070 153.7) | ground on it 9.25 |
| CTA fill / label (no accent) | `--color-cta` / `--color-cta-ink` | `#7DB58E` / `#141613` | | 7.69 |
| Inverted band | `--color-band` | `#1F5233` | | band ink 7.55, band secondary 5.61 |
| Band ink / band secondary | | `#EEEADF` / `#C5CEC2` | | 7.55 / 5.61 |
| Band CTA (no accent) | | fill `#EEEADF`, label `#1F5233` | | 7.55 |
| Focus ring (also on band) | `--color-focus` | `#EEEADF` | | 15.14 ground, 13.70 surface, 7.55 band |
| G9 stage | `--stage-g9` | `#646763` | oklch(51.0% 0.007 137.8) | G9 lid 3.37, ink on it 4.77 |

Type note (type README 7.4): in the dark theme the statement size and smaller go one step heavier (300 → 350), and the numbers and product codes go to about 330. The hero stays at 300. `compare.html` does this.

---

## 5. The logo, recoloured per theme (six SVG classes)

| Class | What it is | Original | Light | Dark |
|---|---|---|---|---|
| `.fil0` | green block, BOND shadow | `#1F5233` | `#1F5233` | `#1F5233` (unchanged; the gold block and the letters carry the mark on dark, and logos are exempt from 1.4.11) |
| `.fil2`, `.fil3` | gold leaf, LINE outline, BOND block | `#AB883A` | `#AB883A` | `#B8954A`, oklch(68.7% 0.103 84.4). Two proposals lifted it independently (+0.04 L) so it holds its warmth on near-black (6.44 against the ground) |
| `.fil1`, `.fil4` | white letters | `#FEFEFE` | `#FCFAF4` (the elevated paper) | `#EEEADF` (ink, so it does not glow) |
| `.fil5` | TM | `#2B2A29` | `#1A1E19` (ink) | `#EEEADF` |

The logo is the only place the logo gold is guaranteed to appear on the page, whichever accent is chosen. The accent never enters the logo.

---

## 6. Product colour rules

- **Lid swatches use the audited lid hex in both themes:** G3 `#E88D28`, G6 `#327DC8`, G9 `#0E0E0E`, G11 `#AB883A`. They are always next to the product name, so colour never carries the meaning alone (1.4.1).
- **Lid colours never become page colours.** No section grounds, buttons, headlines, links or accents. Blue is Fevicol's and orange is Gorilla's (competitors README §2). The section 3 sampling adds a further reason: the product's own BOND band already uses the lid colour as the product code.
- **No accent inside the product module, under any option.** No accent in product cards, the lid row or product labels. The eyebrow in the product card is secondary text. The gold option makes this rule essential, because gold label text (`#7D6224`) is the same value as the G11 code text.
- **Never put the lid row on the green band.** Four lids on green read as a flag (category risk 7).

| | Light tint | Code text (light) | Rim (light) | Dark tint | Code text (dark) | Rim (dark) |
|---|---|---|---|---|---|---|
| G3 | `#F9EBD7` | `#9C520B` (4.94) | `#B26A1A` (3.60; the lid alone is 2.16) | `#3D311E` | `#E88D28` (4.99) | none needed (4.99) |
| G6 | `#E0E9EE` | `#2A69AC` (4.59) | none needed (3.48) | `#202F38` | `#6FA3DB` (5.20) | none needed (3.21) |
| G9 | `#EBE9E4` | `#0E0E0E` (15.91) | none | `#1D201C` (surface) | `#EEEADF` (13.70) | **`#6E7268`** (3.93 against the lid) |
| G11 | `#F1EADA` | `#7D6224` (4.81) | `#7D6224` (4.81; the lid alone is 2.77) | `#343121` | `#C9A24E` (5.45) | none needed (3.93) |

The tints are the category proposal's: 14% lid mixed into `#FCFAF4` for light, and 16% into `#1D201C` for dark. They sit on the paper and do not float as cold patches the way the live site's `#E1F8FF` does. Swatch captions in secondary text pass on every tint (≥ 5.56 light, ≥ 5.14 dark).

**Dark-mode G9 stage rule.** The G9 lid and its BOND band are black (`#0E0E0E` and `#0F1110`). They are 1.17:1 on the dark surface and 1.04:1 on the ground, so they disappear. In the dark theme:

1. Any G9 product image stands on the **G9 stage `#646763`**: a lit graphite area behind the tub (3.37:1 for the lid). Only ink-coloured text may sit on it (4.77). Secondary text fails there and is not used.
2. Every G9 swatch dot gets a 1.5px **`#6E7268` rim** (3.93 against the lid, 3.70 against the ground).
3. When rim-lit product renders exist, they can replace the graphite stage, provided the lid edge still reaches 3:1 against what is behind it.

The other three tubs need no stage. Their lids clear 3:1 on the dark tints. In light mode the white tub stands on the surface or on its photographed wood turntable.

---

## 7. The accent: four options

The same page, the same base and the same slots, rendered for each option: `shots/compare.jpg` (all four), and `shots/compare-{gold,lime,celery,none}.jpg`.

| Slot | A Gold | B Lime | C Celery | D None |
|---|---|---|---|---|
| Value, light / dark | `#A07E34` marks, `#7D6224` text / `#C9A24E`; band label `#D4B46A` | `#C4F53E` / `#C0F03F` | `#C8D97A` / `#D3E08F` | none |
| oklch, light / dark | (61.1% 0.101 84.0) / (73.1% 0.112 84.4) | (90.5% 0.205 123.9) / (89.1% 0.200 124.0) | (85.2% 0.122 117.4) / (87.8% 0.105 116.0) | none |
| Where it goes | marker dot, eyebrow text, band label. CTAs stay green | light: CTA label on the green button, band italic, band CTA fill, band focus ring. Dark: hero italic, primary CTA, marker, band | light: band italic, band CTA, band focus ring. Dark: hero italic, primary CTA, marker, band | brand green and paper fill every slot |
| Source | category proposal | award proposal | trend proposal | product evidence (section 3) |

### 7.1 Evidence, option by option

| Test | A Gold | B Lime | C Celery | D None |
|---|---|---|---|---|
| **Category collision** (competitors README §2) | Gold is the shared "premium variant" code: Bondtite `#DFB665` (ΔE 6.5 from the dark gold), Euro ≈ `#C7B14A` (ΔE 4.1), Jivanjor FastX. Euro is the Ahmedabad neighbour that owns navy, gold and a celebrity face, and that is the brand to stay furthest from. A bright gold becomes the yellow of Titebond, Sika, UHU and Pidilite | No Indian adhesive uses it. Bostik's gecko is ΔE 15.8 away and H.B. Fuller ΔE 18.8. But **Sweet Tape** (`#B6FE00`, an adhesive-tape maker, Site of the Day 17 Nov 2026) is ΔE 3.7 away, on a deep green ground: the same pair | No Indian adhesive uses it. Bostik's gecko `#A2BD30` is ΔE 10.7 away (a global brand, and its secondary colour). Euro gold is ΔE 10.2 away | none |
| **Lid confusion** | **ΔE 3.4 from the G11 lid** (`#A07E34` against `#AB883A`). The gold code text is identical to the G11 code text. The pack itself shows large gold = G11 | ΔE 29.5 from G11; matches no lid | ΔE 21.7 from G11; matches no lid | none |
| **Award structure** (award E5 to E7) | C 0.10–0.11: below every winner accent (all are ≥ 0.13, median 0.226). Never on the CTA, so E7 is not met. Ironhill's yellow `#FEC820` is the award-strength version, and that is exactly the category's yellow | Full fit: C 0.20, h 124, in the h 88–130 band where 5 deep-green winners put their accent, on the primary button (5 winners), held to ≤ 3% of the page | C 0.105–0.122: just under the winners' lowest accent (Floema `#E9E778`, C 0.134, h 108, the nearest winner and a celery-like one). On the dark CTA and the band CTA, so E7 is met | No accent. Every green-paired winner has one; 7 of 20 trend sites use none |
| **Trend durability** (trends README; trend proposal §1b) | Not in the 2027 forecasts. Its risk is the category's "premium" reading, not dating | Acid lime is the 2025–26 signature: 4 of 35 newest trend sites, 4 of 21 winners. **Most likely to date first** (trend risk 1) | **Sherwin-Williams' 2027 colour is Celery (SW 6421).** 4 of 5 major paint brands chose a green for 2027. The forecasts move away from acid lime toward softer yellow-greens | Cannot date |
| **Brand equity** | **Strongest.** It is the logo gold and it is printed on every tub (leaf and LINE, `#887635`) | None | None, though its hue sits between the pack's gold and green | Keeps all equity in the logo green, which is the pack's constant |
| **Product and material fit** (section 3) | Fits at mark size; fights G11 at band or button size | Foreign to the product and its materials; a fifth saturated hue beside the lids | Neutral; quiet next to wood | Lets the lids and the wood carry the colour |
| **Contrast** (computed) | Light: needs two tones, 3.39 for marks and 5.15 for text (4.62 on the surface); band label 4.56. Dark 7.59 / 6.87 | **1.14 on paper: fill-only in light.** 7.12 on green, 13.25 ink on lime, 13.67 dark | **1.37 on paper: fill-only in light.** 5.91 on green, 10.99 ink on celery, 12.85 dark | n/a |

### 7.2 Recommendation

**Recommended: C, celery.** It is the only option that passes every product and category test: no lid confusion, no Indian holder, no premium-gold code and no near-twin among adhesive brands. It has the best two-year outlook on the evidence (the 2027 forecasts). Its contrast holds where it is allowed to go (5.91 on green, 12.85 on dark). It meets the award pattern of an accent on the primary action (in dark and in the band). Its one weakness is that its chroma (0.105–0.122) is just below the winners' lowest accent (0.134). That is a deliberate trade against lime's dating risk, and the render shows it still reads as the brightest thing on the dark page (`shots/compare-celery.jpg`).

**Runner-up: D, no accent.** The product evidence makes this a real option. The lids and the wood already bring colour, 7 of 20 trend sites use no accent, and it cannot date or collide. In the render it reads calm and premium, but the light theme is very close to "green and paper only". There is no award precedent, and the category proposal's risk of "low colour energy" on a dealer's phone is highest here. If C is chosen and later feels like too much, dropping to D means removing four token overrides and nothing else.

**Not recommended:**

- **A, gold.** The brand-equity case is real, but at accent strength gold is ΔE 3.4 from the G11 lid and sits inside the premium-gold code that Euro and Bondtite already use. Keep gold in the logo, where it is on every tub.
- **B, lime.** It is the strongest award fit, but it is a near-twin of Sweet Tape's adhesive-brand palette (ΔE 3.7), it is the accent most likely to date, and nothing on the product or in its materials relates to it.

**The final accent choice is the project lead's.** The base palette does not depend on it. Each option is one block of token overrides (section 10).

---

## 8. Usage rules

### Proportions (award E2, E3, E6; trends 2.2)

| | Light | Dark |
|---|---|---|
| Ground + surface | 65–75% | 65–80% |
| Green band(s) | 15–30%, in one to three sections | 15–30% |
| Text and UI | the rest | the rest |
| Accent (options A to C) | **≤ 3% of the page area**, 5% at most | ≤ 3% |
| Lid colours | only inside the product module | only inside the product module |

### Where the accent may and may not appear

May (C celery, B lime): the band italic phrase, the band CTA fill (with ink or dark-ground text), the focus ring on the band, and in the dark theme the hero italic, the primary CTA and the marker dot. One accented thing per screen at most, plus the CTA.

May (A gold): the marker dot, eyebrow labels outside the product module, and the band label `#D4B46A`.

May not (every option):

- As text, rules or outlines on the light paper (lime 1.14, celery 1.37). In light, accents are fills with ink on them, or colour on the green band.
- Inside the product module (cards, lid row, product labels, spec tables).
- As a section ground or a large field. The accent is a spot colour.
- In the logo, or in error, success or status colours. Status uses ink plus an icon; red is Jivanjor's and Loctite's.
- Gold (option A) never on a CTA fill. Lime and celery never on the light hero CTA fill. The light hero CTA is always green.

### Focus rings

2px solid outline, 3px offset, in both themes, on every interactive element.

| Context | Light | Dark |
|---|---|---|
| Ground, surface, elevated | `#1F5233` (8.11 / 7.28 / 8.70) | `#EEEADF` (15.14 / 13.70 / 12.13) |
| On the green band | `#F5F2E9` (8.11), or the accent in B and C (lime 7.12, celery 5.91) | `#EEEADF` (7.55), or the accent in B and C (6.82, 6.41) |

The ring sits on the ground because of the offset, so it never depends on the button colour it surrounds.

### Dark-mode green split

Two greens in the dark theme: `--color-brand` `#1F5233` for fields only (logo, band, large panels; 2.00 against the ground) and `--color-brand-text` `#7DB58E` for anything that must be read. Never use `--color-brand` for text or thin lines in dark.

---

## 9. Contrast tables (every pair used)

Light

| Foreground | Background | Ratio | Use | Needs |
|---|---|---|---|---|
| `#1A1E19` | `#F5F2E9` / `#EAE6DB` / `#FCFAF4` | 15.08 / 13.54 / 16.18 | body, headings, cards, menus | 4.5 |
| `#585C52` | `#F5F2E9` / `#EAE6DB` / `#FCFAF4` | 6.12 / 5.49 / 6.56 | lede, card body | 4.5 |
| `#1F5233` | `#F5F2E9` / `#EAE6DB` | 8.11 / 7.28 | hero italic, links, focus ring | 4.5 |
| `#F5F2E9` | `#1F5233` / `#173F27` | 8.11 / 10.56 | CTA label, hover | 4.5 |
| `#7F7A6C` | `#F5F2E9` / `#EAE6DB` / `#FCFAF4` | 3.83 / 3.43 / 4.10 | outline button, chips, inputs | 3 |
| `#F5F2E9` | `#1F5233` | 8.11 | band headline, band focus ring | 4.5 |
| `#C5CEC2` | `#1F5233` | 5.61 | band body, band label | 4.5 |
| `#1F5233` | `#F5F2E9` | 8.11 | band CTA label on a paper fill | 4.5 |
| `#D8D1C2` | `#F5F2E9` | 1.36 | decorative rule | none |
| `#AB883A` | `#F5F2E9` | 2.97 | logo gold (logos exempt) | none |

Dark

| Foreground | Background | Ratio | Use | Needs |
|---|---|---|---|---|
| `#EEEADF` | `#141613` / `#1D201C` / `#262A25` | 15.14 / 13.70 / 12.13 | body, cards, menus, focus ring | 4.5 |
| `#A9A598` | `#141613` / `#1D201C` / `#262A25` | 7.39 / 6.68 / 5.92 | lede, card body | 4.5 |
| `#7DB58E` | `#141613` / `#1D201C` | 7.69 / 6.96 | hero italic, links | 4.5 |
| `#141613` | `#7DB58E` / `#94C4A2` | 7.69 / 9.25 | CTA label, hover | 4.5 |
| `#6E7268` | `#141613` / `#1D201C` | 3.70 / 3.35 | outline button, chips | 3 |
| `#EEEADF` | `#1F5233` | 7.55 | band headline, band CTA fill, band ring | 4.5 |
| `#C5CEC2` | `#1F5233` | 5.61 | band body, label | 4.5 |
| `#1F5233` | `#EEEADF` | 7.55 | band CTA label | 4.5 |
| `#1F5233` | `#141613` | 2.00 | band and logo field only, no text | none |
| `#0E0E0E` | `#646763` | 3.37 | G9 lid on the G9 stage | 3 |
| `#EEEADF` | `#646763` | 4.77 | text on the G9 stage | 4.5 |
| `#0E0E0E` | `#1D201C` | **1.17, fails** | G9 lid with no stage: the reason for the stage rule | 3 |
| `#6E7268` | `#0E0E0E` | 3.93 | G9 swatch rim against the lid | 3 |
| `#30342E` | `#141613` | 1.44 | decorative rule | none |
| `#B8954A` | `#141613` | 6.44 | logo gold, dark | none |

Product: see the table in section 6. Every code text is ≥ 4.59 and every lid or rim is ≥ 3.21.

Accents

| Foreground | Background | Ratio | Use | Needs |
|---|---|---|---|---|
| `#A07E34` | `#F5F2E9` | 3.39 | gold marks (dots, rules) | 3 |
| `#7D6224` | `#F5F2E9` / `#EAE6DB` | 5.15 / 4.62 | gold label text | 4.5 |
| `#D4B46A` | `#1F5233` | 4.56 | gold band label | 4.5 |
| `#C9A24E` | `#141613` / `#1D201C` | 7.59 / 6.87 | gold, dark | 4.5 |
| `#C4F53E` | `#F5F2E9` | **1.14, banned** | lime on paper | — |
| `#C4F53E` | `#1F5233` / `#173F27` | 7.12 / 9.27 | lime CTA label (and on hover), band italic, band ring | 4.5 |
| `#1A1E19` | `#C4F53E` | 13.25 | label on the lime band CTA | 4.5 |
| `#C0F03F` | `#141613` | 13.67 | lime italic, primary CTA (both ways) | 4.5 |
| `#C0F03F` | `#1F5233` | 6.82 | lime on the band, dark | 4.5 |
| `#141613` | `#D2F86E` | 15.07 | lime CTA hover, dark | 4.5 |
| `#C8D97A` | `#F5F2E9` | **1.37, banned** | celery on paper | — |
| `#C8D97A` | `#1F5233` | 5.91 | celery band italic, band ring | 4.5 |
| `#1A1E19` | `#C8D97A` | 10.99 | label on the celery band CTA | 4.5 |
| `#D3E08F` | `#141613` | 12.85 | celery italic, primary CTA (both ways) | 4.5 |
| `#D3E08F` | `#1F5233` | 6.41 | celery on the band, dark | 4.5 |
| `#141613` | `#E0EAAE` | 14.34 | celery CTA hover, dark | 4.5 |

---

## 10. CSS custom properties, ready to paste

Paste the base block, then **one** of the four option blocks. Light is `:root`; dark is `[data-theme="dark"]` on `<html>`. Components read only the slot tokens (`--marker`, `--eyebrow`, `--hero-em`, `--band-*`, `--color-cta*`, `--color-focus-on-band`), so changing the accent decision touches nothing outside these blocks. The values match `compare.html`.

```css
/* ============ Base palette (both themes) ============ */
:root {
  --color-ground: #F5F2E9;        /* oklch(96.1% 0.012 91.5)  paper = glue white */
  --color-surface: #EAE6DB;       /* oklch(92.5% 0.015 90.2)  cards, product card */
  --color-elevated: #FCFAF4;      /* oklch(98.5% 0.008 91.5)  menus, inputs */
  --color-ink: #1A1E19;           /* oklch(22.9% 0.011 139.4) */
  --color-ink-2: #585C52;         /* oklch(46.8% 0.017 124.9) */
  --color-hairline: #D8D1C2;      /* decorative only */
  --color-control: #7F7A6C;       /* 3:1 UI borders */
  --color-brand: #1F5233;         /* oklch(39.5% 0.076 154.1) logo green */
  --color-brand-text: #1F5233;
  --color-brand-hover: #173F27;
  --color-band: #1F5233;
  --color-band-ink: #F5F2E9;
  --color-band-ink-2: #C5CEC2;
  --color-cta: #1F5233;
  --color-cta-ink: #F5F2E9;
  --color-cta-hover: #173F27;
  --color-focus: #1F5233;
  --color-focus-on-band: #F5F2E9;

  --logo-green: #1F5233; --logo-gold: #AB883A; --logo-letters: #FCFAF4; --logo-tm: #1A1E19;

  --lid-g3: #E88D28; --lid-g6: #327DC8; --lid-g9: #0E0E0E; --lid-g11: #AB883A;
  --tint-g3: #F9EBD7; --tint-g6: #E0E9EE; --tint-g9: #EBE9E4; --tint-g11: #F1EADA;
  --text-g3: #9C520B; --text-g6: #2A69AC; --text-g9: #0E0E0E; --text-g11: #7D6224;
  --rim-g3: #B26A1A; --rim-g6: transparent; --rim-g9: transparent; --rim-g11: #7D6224;
  --stage-g9: var(--color-surface);

  /* accent slots: defaults = no accent (option D) */
  --marker: var(--color-brand);
  --eyebrow: var(--color-ink-2);
  --hero-em: var(--color-brand-text);
  --band-label: var(--color-band-ink-2);
  --band-em: var(--color-band-ink);
  --band-cta: var(--color-band-ink);
  --band-cta-ink: var(--color-brand);
}

[data-theme="dark"] {
  --color-ground: #141613;        /* oklch(19.7% 0.007 135.0) */
  --color-surface: #1D201C;       /* oklch(23.9% 0.009 137.8) */
  --color-elevated: #262A25;      /* oklch(27.9% 0.011 139.4) */
  --color-ink: #EEEADF;           /* oklch(93.7% 0.015 90.2) */
  --color-ink-2: #A9A598;         /* oklch(72.2% 0.019 92.7) */
  --color-hairline: #30342E;
  --color-control: #6E7268;
  --color-brand: #1F5233;         /* fields only: never text in dark */
  --color-brand-text: #7DB58E;    /* oklch(72.3% 0.082 153.6) */
  --color-brand-hover: #94C4A2;
  --color-band: #1F5233;
  --color-band-ink: #EEEADF;
  --color-band-ink-2: #C5CEC2;
  --color-cta: #7DB58E;
  --color-cta-ink: #141613;
  --color-cta-hover: #94C4A2;
  --color-focus: #EEEADF;
  --color-focus-on-band: #EEEADF;

  --logo-green: #1F5233; --logo-gold: #B8954A; --logo-letters: #EEEADF; --logo-tm: #EEEADF;

  --tint-g3: #3D311E; --tint-g6: #202F38; --tint-g9: #1D201C; --tint-g11: #343121;
  --text-g3: #E88D28; --text-g6: #6FA3DB; --text-g9: #EEEADF; --text-g11: #C9A24E;
  --rim-g3: transparent; --rim-g6: transparent; --rim-g9: #6E7268; --rim-g11: transparent;
  --stage-g9: #646763;            /* G9 stage rule: lid 3.37:1 */

  --marker: var(--color-brand-text);
  --eyebrow: var(--color-ink-2);
  --hero-em: var(--color-brand-text);
  --band-label: var(--color-band-ink-2);
  --band-em: var(--color-band-ink);
  --band-cta: var(--color-band-ink);
  --band-cta-ink: var(--color-brand);
}

/* ============ Option A: gold (paste one option block only) ============ */
:root {
  --accent: #A07E34;              /* oklch(61.1% 0.101 84.0) marks, 3.39 */
  --accent-text: #7D6224;         /* oklch(51.1% 0.086 85.0) labels, 5.15 */
  --marker: var(--accent);
  --eyebrow: var(--accent-text);  /* never inside the product module */
  --band-label: #D4B46A;          /* 4.56 on the band */
}
[data-theme="dark"] {
  --accent: #C9A24E;              /* oklch(73.1% 0.112 84.4) 7.59 */
  --accent-text: #C9A24E;
  --marker: var(--accent);
  --eyebrow: var(--accent-text);
  --band-label: #D4B46A;
}

/* ============ Option B: lime ============ */
:root {
  --accent: #C4F53E;              /* oklch(90.5% 0.205 123.9) never on paper (1.14) */
  --color-cta-ink: var(--accent); /* lime label on the green CTA, 7.12 */
  --band-em: var(--accent);
  --band-cta: var(--accent);
  --band-cta-ink: var(--color-ink);       /* 13.25 */
  --color-focus-on-band: var(--accent);
}
[data-theme="dark"] {
  --accent: #C0F03F;              /* oklch(89.1% 0.200 124.0) */
  --marker: var(--accent);
  --hero-em: var(--accent);       /* 13.67 */
  --color-cta: var(--accent);
  --color-cta-ink: var(--color-ground);
  --color-cta-hover: #D2F86E;
  --band-em: var(--accent);
  --band-cta: var(--accent);
  --band-cta-ink: var(--color-ground);
  --color-focus-on-band: var(--accent);
}

/* ============ Option C: celery (recommended) ============ */
:root {
  --accent: #C8D97A;              /* oklch(85.2% 0.122 117.4) never on paper (1.37) */
  --band-em: var(--accent);       /* 5.91 on the band */
  --band-cta: var(--accent);
  --band-cta-ink: var(--color-ink);       /* 10.99 */
  --color-focus-on-band: var(--accent);
}
[data-theme="dark"] {
  --accent: #D3E08F;              /* oklch(87.8% 0.105 116.0) */
  --marker: var(--accent);
  --hero-em: var(--accent);       /* 12.85 */
  --color-cta: var(--accent);
  --color-cta-ink: var(--color-ground);
  --color-cta-hover: #E0EAAE;
  --band-em: var(--accent);
  --band-cta: var(--accent);
  --band-cta-ink: var(--color-ground);
  --color-focus-on-band: var(--accent);
}

/* ============ Option D: no accent ============ */
/* Nothing to add: the base block's slot defaults are option D. */
```

Order matters: the option blocks use the same selectors as the base, so they must come after it in the file. For Tailwind 4, put these blocks in `globals.css` as written. To get utilities, register them in `@theme inline` under names that point at these variables (for example `--color-paper: var(--color-ground);`). Do not re-declare a variable as itself, because a custom property cannot reference itself. The type README handles its font variables the same way.

---

## 11. Limits

- Product samples come from rendered and photographed marketing images (JPEG and PNG), so lighting, grading and compression shift them. Banner 6 is graded green as a whole. Treat the samples as relationships (hue families, which band is which colour), not as print specifications. The audited lid hexes stay the swatch values.
- Marine ply, acrylic, PVC and charcoal panels are not shown in any brand image and were not sampled. The descriptions in 3.2 are unverified.
- ΔE is Euclidean distance in oklab ×100. About 2 is a just-noticeable difference for adjacent swatches; under 5 reads as "the same colour" at a glance.
- The comparison page renders the G9 tub from `2024_09_G9-Product.png` (a flat cut-out on the wood turntable). Rim-lit renders could change the dark-stage solution (section 6, rule 3).
- No palette was tested with users. Dealer-phone visibility in sunlight (category risk 2) is untested for every option.

---

## 12. v2: dull to vivid (System v2, project lead's second review, 2026-12-11)

The lead found the built page's colour "dull overall" and the dark theme indistinct (the hero did not change). v2 raises contrast and saturation in both themes and adds gradient grounds whose construction is taken from the reference prefdigihub-v2 (docs/reference/prefdigihub/; the lead's correction: that site is a source of background gradients only, nothing else of its look is copied). The decided identity holds: **deep logo green `#1F5233` holds every field (logo, band, light-theme CTA), gold travels as light** (eyebrows, the hero line, progress ticks, the top-right warm light in the gradients at 6–10 % alpha, never a fill). Tokens live in `src/app/globals.css`; this section lists what changed and the contrast of every text pair that changed.

### 12.1 Token changes

| Token | Light v1 → v2 | Dark v1 → v2 | Why |
|---|---|---|---|
| `--ground` | `#F5F2E9` → `#F8F7F2` | `#141613` → `#0A1510` | cleaner, brighter paper; dark is a night green, not grey |
| `--surface` | `#EAE6DB` → `#EFEDE5` | `#1D201C` → `#0F1D16` | |
| `--elevated` | `#FCFAF4` → `#FFFFFF` | `#262A25` → `#15271D` | white cards; dark cards tinted green |
| `--ink` | `#1A1E19` → `#0F1410` | `#EEEADF` → `#EEF2EA` | near-black; cooler, cleaner light ink |
| `--ink-2` | `#585C52` → `#474C45` | `#A9A598` → `#A6B5A9` | more contrast; dark ink-2 tinted green |
| `--hairline` | `#D8D1C2` → `#E3DFD3` | `#30342E` → `#22352A` | decorative |
| `--control` | `#7F7A6C` → `#7A7568` | `#6E7268` → `#5E7566` | 3:1 UI borders |
| `--brand-text` | `#1F5233` → `#1A6B3E` | `#7DB58E` → `#8FD4A6` | more saturated emerald in light, brighter moss in dark |
| `--cta` / `--cta-hover` | `#1F5233` / `#173F27` → `#1F5233` / `#15402A` | `#7DB58E` / `#94C4A2` → `#8FD4A6` / `#ABE3BD` | logo green holds in light |
| `--accent`, `--accent-text` (dark) | — | `#C9A24E` → `#D4AD5A` | a brighter gold light on night green |
| `--band-ink` / `--band-ink-2` | `#F5F2E9` / `#C5CEC2` → `#F6F8F2` / `#D3E3D6` | same | brighter on the gradient band |
| `--stage` | `#0E120F` (unchanged: the hero's 3D stage stays as built) | same | the night-green v2 ground for dark panels is `--grad-stage-base` `#08120C` |
| `--film` | `#141613` → `#0B130E` | same | night green, both themes |
| **new** `--highlight` | `= --brand-text` on paper; `#BFE8CC` mint inside band / stage / film scopes and FloatCards keep the read green | `#BFE8CC` | the bright phrase colour (reference: light cyan line on navy) |
| **new** `--mint` | `#BFE8CC` | `#BFE8CC` | the raw mint |
| **new** `--gold-tick` | `linear-gradient(90deg, #8C6E2C, #B8933F 70%, #D4B46A)` | `= --gold-light` | gold light that still reads on a white card |
| **new** `--card-bg`, `--card-ink`, `--card-ink-2`, `--card-line`, `--card-fill`, `--card-shadow` | `#FFF`, `#0F1410`, `#474C45`, `#E6E3DA`, `#F4F3EE`, 3-layer soft shadow | `#15271D`, `#EEF2EA`, `#A6B5A9`, `#25392D`, `#1B2F23`, ring + deep shadow | FloatCard scope |
| **new** gradients | `--grad-green`, `--grad-stage`, `--grad-studio`, `--grad-paper` (+ `*-base` colours), `--grad-drift-a/b`, `--dot` | dark values: band and stage brighter so panels pop off the night ground | see 12.2 |

Buttons: green on paper (light), moss `#8FD4A6` in dark and on stage / film, paper `#F6F8F2` with a `#1F5233` label on the band. Gold is still never a fill.

### 12.2 Gradient grounds

Built like the reference's backgrounds: a deep base (a 160° linear from the deepest to the base green), two or three large soft radial glows of lighter tints (`#2E7A4D`, `#3F9A63`), and a faint warm light from the top right (`#F1DFA4` at 6–14 % alpha). Utilities: `bg-grad-green` (band), `bg-grad-stage` (night stage, dark panels; both themes), `bg-grad-studio` (an emerald studio ground, available for light-theme dark-ink-free panels; the hero does not use it), `bg-grad-paper` (warm light top right and a breath of mint bottom left on paper), `dot-grid` (28 px dots of mint at 13 %, fading down), `grad-drift` (two glows drift over 48 s, CSS, off under reduced motion). Glow alphas are capped so that the brightest point of each gradient, including the drift glow at its centre, still passes AA for body text (12.3).

### 12.3 Contrast (WCAG 2.x), every pair that changed

"Brightest" is the lightest point of the gradient (glow centres composited, drift included); text set on the base is far higher.

Light theme

| Foreground | Background | Ratio | Use | Needs |
|---|---|---|---|---|
| `#0F1410` | `#F8F7F2` / `#EFEDE5` / `#FFFFFF` | 17.36 / 15.88 / 18.62 | ink on ground, surface, card | 4.5 |
| `#474C45` | `#F8F7F2` / `#EFEDE5` / `#FFFFFF` / `#F4F3EE` | 8.20 / 7.50 / 8.80 / 7.92 | ink-2; on card row fill | 4.5 |
| `#1A6B3E` | `#F8F7F2` / `#EFEDE5` / `#FFFFFF` | 6.09 / 5.57 / 6.53 | brand-text, highlight on paper, links, card green | 4.5 |
| `#F8F7F2` | `#1F5233` / `#15402A` | 8.46 / 10.88 | CTA label, hover | 4.5 |
| `#7A7568` | `#F8F7F2` / `#EFEDE5` | 4.28 / 3.92 | control borders | 3 |
| `#7D6224` | `#F8F7F2` / `#EFEDE5` / `#FFFFFF` | 5.37 / 4.92 / 5.76 | gold label text | 4.5 |
| `#A07E34` | `#F8F7F2` | 3.54 | gold marks | 3 |
| `#0F1410` / `#474C45` | `#F6F0DC` | 16.33 / 7.71 | ink, ink-2 on bg-grad-paper's warm peak | 4.5 |

Green and stage panels (both themes)

| Foreground | Background | Ratio | Use | Needs |
|---|---|---|---|---|
| `#F6F8F2` | `#123F27` base / `#316D45` brightest (light) / `#346E47` brightest (dark) | 11.11 / 5.77 / 5.66 | band ink on bg-grad-green | 4.5 |
| `#D3E3D6` | `#123F27` / `#316D45` / `#346E47` | 8.91 / 4.62 / 4.54 | band ink-2 | 4.5 |
| `#BFE8CC` | `#123F27` / `#316D45` / `#346E47` | 8.85 / 4.59 / 4.51 | highlight (mint) on the band | 4.5 |
| `#D4B46A` | `#123F27` / `#1F5233` | 5.97 / 4.56 | band label (gold) | 4.5 |
| `#1F5233` | `#F6F8F2` | 8.49 | band CTA label on the paper pill | 4.5 |
| `#0A1510` | `#8FD4A6` / `#ABE3BD` | 10.76 / 12.82 | moss CTA label on stage / film, hover | 4.5 |
| `#EEF2EA` | `#08120C` / `#1D492E` brightest | 16.81 / 9.06 | stage ink on bg-grad-stage | 4.5 |
| `#A6B5A9` | `#08120C` / `#1D492E` | 8.90 / 4.79 | stage ink-2 | 4.5 |
| `#BFE8CC` | `#1D492E` | 7.64 | highlight on the stage, brightest | 4.5 |
| `#EEF2EA` | `#134429` base / `#184E2F` left third | 9.82 / 8.54 | ink on bg-grad-studio | 4.5 |
| `#A6B5A9` | `#184E2F` | 4.52 | ink-2 on bg-grad-studio's left third (keep text there) | 4.5 |
| `#EEF2EA` | `#408456` | 3.98 | bg-grad-studio brightest (top right): large text only, or none | 3 |
| `#EEF2EA` / `#A6B5A9` | `#0E120F` | 16.66 / 8.82 | hero copy on the unchanged stage ground | 4.5 |

Dark theme

| Foreground | Background | Ratio | Use | Needs |
|---|---|---|---|---|
| `#EEF2EA` | `#0A1510` / `#0F1D16` / `#15271D` | 16.43 / 15.34 / 13.83 | ink on ground, surface, card | 4.5 |
| `#A6B5A9` | `#0A1510` / `#0F1D16` / `#15271D` / `#1B2F23` | 8.69 / 8.12 / 7.32 / 6.64 | ink-2; on card row fill | 4.5 |
| `#8FD4A6` | `#0A1510` / `#0F1D16` / `#15271D` | 10.76 / 10.05 / 9.06 | brand-text, links | 4.5 |
| `#BFE8CC` | `#0A1510` | 13.86 | highlight | 4.5 |
| `#0A1510` | `#8FD4A6` / `#ABE3BD` | 10.76 / 12.82 | CTA label, hover | 4.5 |
| `#5E7566` | `#0A1510` / `#0F1D16` | 3.74 / 3.49 | control borders | 3 |
| `#D4AD5A` | `#0A1510` / `#0F1D16` / `#15271D` | 8.80 / 8.22 / 7.41 | gold label text | 4.5 |
| `#EEF2EA` / `#A6B5A9` | `#16301F` | 12.54 / 6.64 | ink, ink-2 on bg-grad-paper's peak | 4.5 |

Unchanged: product module tokens (lids, tints, codes, rims, `--stage-g9`), section 6 still applies. The WebGL hero's ground follows the theme (light: ground `#2A7047`, fog `#1F6A40`, exposure 0.90; dark: unchanged, ground `#0E2A1A`, fog `#08180F`, exposure 0.80), see `src/components/hero/seam-stage/scene.ts`; the hero's layout, type and CSS ground are as built.
