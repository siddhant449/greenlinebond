# Colour proposal: category and brand equity lens

Specimen: `category.html` (both themes side by side, real fonts). Captures: `docs/reference/colour/raw/category/category-full.jpg`, `category-f01.jpg`, `category-f02.jpg`.

## 1. The lens and the evidence

The question this lens asks: what colours does Greenline Bond already own, on its logo and on its tubs? Which of those does nobody else in the Indian adhesive trade hold? And which colours would make it look like a rival? Award and trend data are used only to tune lightness and chroma, not to pick hues.

### 1.1 What the category already owns (docs/reference/competitors/README.md, section 2)

| Finding | Count / source | Consequence |
|---|---|---|
| Blue is the category default | 9 of 20 adhesive sites are blue-led. So are 5 of the 9 Indian sites (Fevicol ≈ `#24407F`, Pidilite `#03438E`, Euro `#1D3C6A`, Bondtite `#2854A1`, Araldite `#007CBC`) | No blue in the page palette. G6's blue lid stays inside the product module. |
| Red is held by Jivanjor (`#ED1C24`) in India, and by Loctite and Jowat globally | Jivanjor, Loctite, Jowat, Mahacol N3, Wood Fix | No red anywhere. Error states use the ink colour plus an icon rather than a red brand colour. |
| Yellow is held by Titebond, Sika and UHU, and is Pidilite and Fevicol's second colour | 5 sites | The gold accent has to stay a dull, brown-leaning ochre. It must never be pushed towards yellow. |
| Orange is held by Gorilla `#EC7018`, Nikhil `#F28427` and Fevicol's sun | 3 | G3's orange lid stays inside the product module. |
| Gold is no brand's own colour, but it is the shared code for a "premium variant" | Bondtite `#DFB665`, Euro ≈ `#C7B14A`, Jivanjor FastX | Gold alone would not set Greenline apart. It is kept as the one accent and is never a CTA or a field. |
| **Green is unowned** | **0 of 20** adhesive sites use green as the primary colour. It appears only on variants (Jivanjor Aquabond `#0E7A4A`, Bostik gecko `#A2BD30`, H.B. Fuller `#79BB30`). All of these are mid or bright greens. | Deep green is the one hue Greenline can own, and the brand name says it. |
| No adhesive site is dark-first, and warm near-blacks have precedent (Arclin `#2C0B02`, Dinesen `#2F272A`) | 0 of 20 dark | The dark theme is new ground in the category. Greenline's charcoal `#2B2A29` is already in this family. |
| Warm paper grounds mark the better sites (Bondtite `#F8F7F3`, Wood Fix `#FAF7F4`, Gorilla `#F1ECE3`) | The 3 best-scoring adhesive sites; 5 of the 9 material brands | Paper alone no longer sets a site apart. Paper with deep green is unclaimed. |

### 1.2 What Greenline already owns (docs/live-audit/README.md, product photos)

- Logo: green block `#1F5233`, gold block `#AB883A`, charcoal TM `#2B2A29`, white letters.
- **Every tub carries the logo as its label band**: a green "GREENLINE" band over a "BOND" band (`assets/2024_08_Geenline-bond-G9-Product.jpg`; all six tubs in `competitors/shots/greenlinebond-current-hero.jpg`). The lid colour changes from product to product. The green and gold do not. So on a dealer's shelf the constant is green and gold. Blue, orange and black are each one product's signal.
- The current site already uses `#1F5233`, `#AB883A` and a cream `#FFF8EB`. Its green band under the hero is the most recognisable thing on the page. The trade has seen this green for two years, on the site and on the packs.

Conclusion: the palette should be the logo's green, the logo's charcoal and a paper ground, with the logo's gold kept small. That is the most ownable choice because no rival holds deep green. It is also the most recognisable, because a carpenter already sees it on every tub.

### 1.3 Award and trend evidence, used to tune values

- Deep green as a ground or ink colour appears on 4 of 21 Awwwards winners (Polpharma `#005453`, Terminal `#052424`, Ironhill `#344128`, Sweet Tape `#0D470C`). Green is the most common dominant hue (7 of 21). Ironhill pairs dark green, cream `#F4EDDD` and one yellow accent, the nearest match to the logo (`awwwards/shots/ironhill-product-slide.jpg`). Deep green on paper is therefore current, and it is not a heritage throwback.
- Surfaces are almost never pure (trends 2.2): 1 of 14 light grounds is pure white and 1 of 20 dark grounds is pure black. Warm off-whites cluster at L≈95–97 with a slight yellow cast (`#f2efe8`, `#f5f3ef`, `#f9f8f3`). Tinted near-blacks (green, teal) are 5 of 20 dark grounds. This sets the ground values: paper at L 96, and a green-tinted near-black at L 20.
- One accent or none is the norm: 10 of the 20 sites scrolled use one accent and 7 use none. This caps the palette at a single accent, gold.
- Green on a warm neutral with sand or gold appears on 2 of the 5 green-led sites in the trend set (Dappled `#e6c890`, Vendredi). Green with a muted gold is a live pairing.
- I did not borrow the lime or acid accent (4 of 21 winners, 4 of 35 trend sites). It is the trend's green, not Greenline's. It would tie the page to a 2026 fashion and would sit near Bostik and H.B. Fuller's bright greens.

## 2. The palette

oklch values below are computed from the hex values. Every value pair is measured in section 4.

### Light theme

| Role | Hex | oklch | Note |
|---|---|---|---|
| Ground | `#F5F2E9` | oklch(96.1% 0.012 91.5) | Warm paper with a faint gold cast, cooler and less yellow than the current `#FFF8EB` |
| Raised surface | `#FCFAF4` | oklch(98.5% 0.008 91.5) | Cards and menus; lighter than the ground |
| Ink (primary text) | `#2B2A29` | oklch(28.6% 0.002 67.7) | **The logo's charcoal, unchanged** |
| Secondary text | `#5E5B54` | oklch(47.2% 0.012 87.5) | |
| Hairline | `#DCD6C8` | oklch(87.7% 0.020 87.5) | Decorative rules only |
| Control border | `#857F70` | oklch(59.7% 0.023 88.8) | Outline buttons, chips and inputs (3:1) |
| Brand primary | `#1F5233` | oklch(39.5% 0.076 154.1) | **The logo's green, unchanged.** Links, italic headline phrase, key figure |
| Accent (the one) | `#A07E34` | oklch(61.1% 0.101 84.0) | The logo's gold darkened by 3.4 points of L so that it reaches 3:1 for rules, dots and large figures |
| Accent text | `#7D6224` | oklch(51.1% 0.086 85.0) | Gold for small mono labels (4.5:1) |
| CTA fill / text | `#1F5233` / `#F5F2E9` | | Hover `#173F27`, oklch(33.1% 0.062 154.6) |
| Focus ring | `#1F5233` | | 2px outline, 3px offset. On the green band it is `#D4B46A` |
| Section inversion | `#1F5233` | | The logo's green block as a full band. Ink `#F5F2E9`, secondary `#C5CEC2` oklch(84.1% 0.019 137.8), label gold `#D4B46A` oklch(78.2% 0.100 86.7), button paper on green |

### Dark theme

This theme is tuned separately, not inverted. The ground takes the brand's green hue at very low chroma, so the page reads as "Greenline at night" and not as a generic black. Interactive green is lifted for the dark ground. The green inversion band keeps the exact logo green, which is lighter than the ground here, so it reads as a raised panel.

| Role | Hex | oklch | Note |
|---|---|---|---|
| Ground | `#141613` | oklch(19.7% 0.007 135.0) | Green-tinted near-black (trends: 5 of 20 tinted) |
| Raised surface | `#1D201C` | oklch(23.9% 0.009 137.8) | |
| Ink | `#EEEADF` | oklch(93.7% 0.015 90.2) | Paper, a little dimmer than the light ground to cut glare |
| Secondary text | `#A9A598` | oklch(72.2% 0.019 92.7) | |
| Hairline | `#30342E` | oklch(31.9% 0.012 135.0) | Decorative |
| Control border | `#6E7268` | oklch(54.6% 0.016 124.8) | 3:1 on both ground and raised |
| Brand primary (fields) | `#1F5233` | oklch(39.5% 0.076 154.1) | Logo, inversion band and large panels only. It is 2.0:1 on the ground, so it is never used for text or thin UI |
| Brand text / interactive green | `#7DB58E` | oklch(72.3% 0.082 153.6) | The logo hue (154) lifted to L 72 |
| Accent | `#C9A24E` | oklch(73.1% 0.112 84.4) | The logo gold lifted. Safe for small text here (7.6:1) |
| CTA fill / text | `#7DB58E` / `#141613` | | Hover `#94C4A2` |
| Focus ring | `#D4B46A` | oklch(78.2% 0.100 86.7) | Gold, so it can be told apart from the green CTA it surrounds |
| Section inversion | `#1F5233` | | Ink `#EEEADF`, secondary `#C5CEC2`, label `#D4B46A`, button `#EEEADF` with green text |

Weight note (type README 7.4): in the dark theme the display serif goes up one step (hero 300 → 320, statement 300 → 350, figures 300 → 330). The specimen does this.

### Logo recolour

The logo's green and gold stay exactly as drawn in both themes. Only the white and the TM change.

| Class | Original | Light | Dark |
|---|---|---|---|
| `.fil0` green block | `#1F5233` | `#1F5233` | `#1F5233` |
| `.fil2`, `.fil3` gold block, "LINE" | `#AB883A` | `#AB883A` | `#AB883A` |
| `.fil1`, `.fil4` white letters | `#FEFEFE` | `#FCFAF4` (raised paper, so the white matches the page) | `#EEEADF` (ink) |
| `.fil5` TM | `#2B2A29` | `#2B2A29` | `#EEEADF` (charcoal would disappear on the dark ground) |

On the dark ground the green block's edge is 2.0:1 against the ground. The gold block and the white lettering carry the mark, and logos are exempt from 1.4.11. It reads clearly in the capture.

## 3. Product colours on this palette

The lid hex values are packaging, so they are used as they are for the lid disc. Text set in a product colour, and the outline of a lid disc that would otherwise fall under 3:1, get adjusted shades.

| | Lid (unchanged) | Light: card tint | Light: rim on disc | Light: code text | Dark: card tint | Dark: rim | Dark: code text |
|---|---|---|---|---|---|---|---|
| G3 | `#E88D28` | `#F9EBD7` oklch(94.6% 0.031 77.0) | `#B26A1A` (lid alone is 2.16:1 on its tint) | `#9C520B` oklch(51.8% 0.123 55.9) | `#3D311E` oklch(32.1% 0.035 78.5) | none needed (4.99) | `#E88D28` |
| G6 | `#327DC8` | `#E0E9EE` oklch(92.9% 0.012 231.7) | none needed (3.48) | `#2A69AC` oklch(51.4% 0.124 252.6) | `#202F38` oklch(29.6% 0.026 235.1) | `#6FA3DB` | `#6FA3DB` oklch(70.1% 0.100 251.1) |
| G9 | `#0E0E0E` | `#EBE9E4` oklch(93.4% 0.007 88.6) | none needed | `#0E0E0E` | raised `#1D201C` | `#6E7268` (the lid is 1.17:1 on the card without it) | `#EEEADF` |
| G11 | `#AB883A` | `#F1EADA` oklch(93.8% 0.023 87.2) | `#7D6224` (lid alone 2.77:1) | `#7D6224` | `#343121` oklch(31.1% 0.027 98.8) | none needed (3.93) | `#C9A24E` |

Why the tints were remade: the live site's tints (`#FFF2E4`, `#E1F8FF`, `#EBEBEB`, `#F9EFD9`) were mixed against pure white. Mixed against the paper (14% lid into `#FCFAF4`, and 16% into `#1D201C` for dark), they sit on the new ground instead of floating as cold patches. G6's tint in particular loses the cyan cast of `#E1F8FF`. Product colours appear only as the lid disc, a card tint and the product code. They are never used for section grounds, buttons or headlines (competitors README, conclusion 3).

## 4. Contrast table (WCAG 2.x relative luminance, computed)

Light theme

| Foreground | Background | Ratio | Use | Passes |
|---|---|---|---|---|
| `#2B2A29` ink | `#F5F2E9` ground | 12.80 | body, headline | AA body |
| `#2B2A29` ink | `#FCFAF4` raised | 13.72 | card text | AA body |
| `#2B2A29` ink | `#EBE9E4` G9 tint | 11.81 | G9 card | AA body |
| `#5E5B54` secondary | `#F5F2E9` | 6.05 | lede, captions | AA body |
| `#5E5B54` secondary | `#FCFAF4` | 6.49 | card body | AA body |
| `#5E5B54` secondary | `#EBE9E4` | 5.58 | G9 card body | AA body |
| `#1F5233` green | `#F5F2E9` | 8.11 | italic phrase, link, figure | AA body |
| `#1F5233` green | `#FCFAF4` | 8.70 | link on card | AA body |
| `#1F5233` green | `#EBE9E4` | 7.48 | link on G9 card | AA body |
| `#7D6224` gold text | `#F5F2E9` | 5.15 | mono label | AA body |
| `#7D6224` gold text | `#EBE9E4` | 4.75 | label on G9 card | AA body |
| `#A07E34` accent | `#F5F2E9` | 3.39 | dots, rules, large figures | AA large / UI |
| `#F5F2E9` CTA text | `#1F5233` CTA | 8.11 | button | AA body |
| `#1F5233` CTA / ring | `#F5F2E9` ground | 8.11 | button edge, focus ring | UI 3:1 |
| `#857F70` control border | `#F5F2E9` / `#FCFAF4` / `#EBE9E4` | 3.56 / 3.82 / 3.29 | outline button, chips | UI 3:1 |
| `#F5F2E9` | `#1F5233` band | 8.11 | band headline | AA body |
| `#C5CEC2` | `#1F5233` | 5.61 | band body | AA body |
| `#D4B46A` | `#1F5233` | 4.56 | band label, focus ring on band | AA body, UI |
| `#1F5233` | `#F5F2E9` button on band | 8.11 | band button | AA body |
| `#9C520B` G3 code | `#F9EBD7` | 4.94 | product code | AA body |
| `#2A69AC` G6 code | `#E0E9EE` | 4.59 | product code | AA body |
| `#0E0E0E` G9 code | `#EBE9E4` | 15.91 | product code | AA body |
| `#7D6224` G11 code | `#F1EADA` | 4.81 | product code | AA body |
| `#B26A1A` G3 rim | `#F9EBD7` | 3.60 | lid disc edge | UI 3:1 |
| `#327DC8` G6 lid | `#E0E9EE` | 3.48 | lid disc | UI 3:1 |
| `#AB883A` logo gold | `#F5F2E9` | 2.97 | logo only, never text or UI | logo exempt |
| `#DCD6C8` hairline | `#F5F2E9` | 1.29 | decorative rule only | not required |

Dark theme

| Foreground | Background | Ratio | Use | Passes |
|---|---|---|---|---|
| `#EEEADF` ink | `#141613` ground | 15.14 | body, headline | AA body |
| `#EEEADF` ink | `#1D201C` raised | 13.70 | card text | AA body |
| `#A9A598` secondary | `#141613` | 7.39 | lede | AA body |
| `#A9A598` secondary | `#1D201C` | 6.68 | card body | AA body |
| `#7DB58E` green text | `#141613` | 7.69 | italic phrase, figure | AA body |
| `#7DB58E` green text | `#1D201C` | 6.96 | link on card | AA body |
| `#C9A24E` gold | `#141613` / `#1D201C` | 7.59 / 6.87 | labels | AA body |
| `#141613` CTA text | `#7DB58E` CTA | 7.69 | button | AA body |
| `#7DB58E` CTA edge | `#141613` | 7.69 | button edge | UI 3:1 |
| `#D4B46A` focus ring | `#141613` / `#1D201C` | 9.13 / 8.26 | focus | UI 3:1 |
| `#6E7268` control border | `#141613` / `#1D201C` | 3.70 / 3.35 | outline button, chips | UI 3:1 |
| `#EEEADF` | `#1F5233` band | 7.55 | band headline, band button fill | AA body |
| `#C5CEC2` | `#1F5233` | 5.61 | band body | AA body |
| `#D4B46A` | `#1F5233` | 4.56 | band label, ring on band | AA body, UI |
| `#1F5233` | `#EEEADF` band button | 7.55 | band button text | AA body |
| `#1F5233` band | `#141613` ground | 2.00 | large field only, never text or UI | decorative |
| `#E88D28` G3 lid and code | `#3D311E` | 4.99 | lid, code | AA body |
| `#6FA3DB` G6 code / rim | `#202F38` | 5.20 | code, lid rim | AA body |
| `#6E7268` G9 rim | `#1D201C` / lid `#0E0E0E` | 3.35 / 3.93 | lid edge | UI 3:1 |
| `#EEEADF` G9 code | `#1D201C` | 13.70 | product code | AA body |
| `#C9A24E` G11 code | `#343121` | 5.45 | product code | AA body |
| `#AB883A` G11 lid | `#343121` | 3.93 | lid disc | UI 3:1 |
| `#30342E` hairline | `#141613` | 1.44 | decorative rule only | not required |

## 5. Specimen

`docs/reference/colour/proposals/category.html` was captured with `node scripts/research/capture.mjs "file://…/category.html" --out docs/reference/colour/raw/category --name category --frames 2 --full`. Fonts loaded: Newsreader display build, Geist and Geist Mono (confirmed in `category-meta.json`). What I checked in the capture:

- Both logos read. The dark-theme TM is now visible.
- The italic green phrase holds at 68px in both themes. In the dark theme, `#7DB58E` reads as the brand green and not as mint, because the ground is green-tinted.
- On the dark side, the green band reads as a raised panel rather than a muddy hole. Two changes after the first capture: the chip border was darkened (`#8F8878` → `#857F70`) because it was 2.90:1 on the G9 tint, and the G3 code text was darkened (`#A8590E` → `#9C520B`) to clear 4.5:1 on its tint.

## 6. Risks

1. **Heritage or "eco" reading.** Deep green on cream with gold can read as whisky, tea, a bank or an organic brand (Ironhill is a whisky). The palette does not guard against this; the type and the imagery have to. Use the sharp Newsreader, Geist Mono spec labels, macro shots of glue and wood grain, and no leaf motifs beyond the logo's own G.
2. **Low colour energy for a trade audience.** Indian trade packaging is loud (Fevicol, Jivanjor). One deep green and a dull gold may feel quiet on a dealer's phone in sunlight. Mitigation: the lid colours give each product module its punch, and the green band does the shouting at full width. If testing shows the page is too quiet, raise the CTA green's chroma, not the number of hues.
3. **Gold reads as G11.** The accent gold and G11's lid are the same family (logo gold `#AB883A` is literally G11's lid). Inside the product section a gold label could be read as "G11". Rule: no gold accents inside the product module. Use labels in the secondary colour there.
4. **Dark-theme green split.** The dark theme uses two greens: the deep logo green for fields and `#7DB58E` for interaction. If anyone uses `#1F5233` for text or thin lines on the dark ground, it falls to 2.0:1. Tokens must keep `brand-field` and `brand-text` separate.
5. **Muddy dark mode.** A green-tinted near-black with a deep green band and olive-ish product tints (`#343121`, `#3D311E`) can turn swampy if photography is also dark and warm. Keep the ground's chroma at or under 0.008. Give dark sections real highlights: ink at 15:1, and lit macro photography.
6. **Category confusion: low.** No adhesive site in the sample is green-led, so the main risk is not looking like a rival. The exception is Jivanjor's Supremo card (`#102F34`, a dark teal) and Aquabond card (`#0E7A4A`). Both are product-card colours, both are teal or mid green, and neither is the 154° forest green used here.
7. **Blue and orange lids next to green.** G6 blue and G3 orange are each at least 90° of hue from the brand green, so they will not muddy it. But a four-lid row on the green band would look like a flag. Show the lid row on paper or raised surfaces only, never on the inversion band.
