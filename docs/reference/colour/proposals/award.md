# Colour proposal: award lens

Lens: **what award juries reward on physical-product and material brands.** I started from the 21 captured Awwwards winners (`docs/reference/awwwards/README.md`, their `raw/<site>/<site>-meta.json` colour data and the `shots/` sheets) and worked out the shape their palettes share: how many ground colours, which one dominates, how light and dark sections alternate, and how much and how saturated the accent is. Then I fitted Greenline Bond into that shape. I used the competitor map only to check for collisions.

Specimen: `award.html` (both themes side by side, real fonts, recoloured logo). Capture: `docs/reference/colour/raw/award/award-full.jpg`, `award-f01.jpg`, `award-f02.jpg`.

---

## 1. Evidence

### Method

Each winner's `meta.json` lists the opaque background colours on the page with the area each covers (`backgroundsByArea`), and the text colours with their amounts (`textColors`). I converted every colour to oklch and sorted it into one of five families:

| Family | Rule |
|---|---|
| light neutral | L ≥ 0.85, C < 0.12 |
| deep colour | L ≤ 0.45, C ≥ 0.03 (deep green, teal, burgundy, navy) |
| dark neutral | L ≤ 0.35, C < 0.03 |
| mid tone | everything in between (tan, grey panels) |
| accent | C ≥ 0.12 (lime, orange, coral, yellow) |

I then counted the families covering at least 2 % of the background area. Santioni and Forge are left out because the capture never got past their gates, which leaves 21 sites. One caveat: the area figures count element backgrounds, so a page that sets its colour only on `<body>` gets under-counted. Wolverine is the clear case: its body is white, but the measurement reads it as 93 % dark. The README's own count of light and dark grounds, which was made by looking at the frames, is used alongside.

### What the winners share

**E1. Two or three ground families per page, never more than one accent.** 17 of 21 winners use 2 or 3 ground families (8 use two, 9 use three). One uses a single family (Shopify Editions, all putty), one uses four (Bucks Sauce, whose four product tiles add the accents), and one uses five (Terminal). The usual combination is **light neutral + one deep or dark ground**, with or without an accent: Ironhill (`#F4EDDD` + `#344128`), CoffeeTech (`#E5E2DD` + `#0D0E13`), CoMinVi, Lando, Wolverine, Polpharma, Seasats, Delta, Floema. Seen in `shots/ironhill-sheet.jpg`, `shots/polpharma-sheet.jpg`, `shots/coffee-tech-sheet.jpg`.

**E2. A light ground carries the reading, and it is not white.** 15 of 21 sites are light-led (README section 3). Among physical-product and material brands (16 sites, leaving out the person, property and software sites), 12 are light-led, 2 dark-led (Bucks Sauce, Delta) and 2 led by a saturated or mid-tone colour (Sweet Tape, Kōzōwood). The light grounds are warm or tinted: Ironhill `#F4EDDD`, Lando `#F4F4ED`, Shopify `#F7F7EE`, ERA `#F3F3EC`, Floema `#F2EFEA`, Agrumea `#FDF3EB`, CoffeeTech `#E5E2DD`. Three of these (Lando, Shopify, ERA) share almost the same value, oklch L 0.96–0.97, C ≈ 0.01, hue 107: a cream tipped toward green. The trends lane agrees: 1 of 14 light surfaces is pure white (`trends/README.md` 2.2).

**E3. Light and dark sections alternate.** 17 of 21 alternate light and dark (or light and deep-colour) sections within one theme (README section 3). Where the deep ground is a brand colour and not black, it covers a large share of the page: Ironhill deep green 51 % of measured area, Polpharma teal 42 %, ERA plum 38 %, Agrumea burgundy 32 %, Floema deep green 14 %, Terminal deep teal 14 %.

**E4. Deep green is the most common deep colour among the winners.** Deep green or green-teal appears as a section ground on 7 of 21 (Ironhill `#344128`, Sweet Tape `#034102`, Polpharma `#005453`, Terminal `#052424`, Floema `#042D2B`, Delta `#142115`, Seasats `#2B3922`), and green is the dominant hue on 7 of 21 (README "Dominant hue"). Three winners also use their deep brand colour as the **text ink** on the light ground instead of black: Ironhill (62 % of text is `#344128`), Polpharma (59 % is `#005453`) and Terminal (42 % is `#052424`). Seen in `shots/ironhill-statement-inkin.jpg` and `shots/polpharma-pillars-tabs.jpg`.

**E5. Deep green is paired with a yellow-to-lime accent, and that accent is very saturated.** Five winners pair a deep green or olive with one accent between hue 88 and 130:

| Site | Deep ground | Accent | Accent oklch |
|---|---|---|---|
| Sweet Tape (adhesive tape) | `#034102` | `#B6FE00` | L 0.92, C 0.238, h 128 |
| Terminal Industries | `#052424` | `#ABFF02` | L 0.91, C 0.244, h 130 |
| Lando Norris (Site of the Year) | `#282C20` olive | `#D2FF00` | L 0.94, C 0.226, h 122 |
| Ironhill | `#344128` | `#FEC820` | L 0.86, C 0.170, h 88 |
| Floema | `#042D2B` | `#E9E778` | L 0.91, C 0.134, h 108 |

The median accent chroma is 0.226. No winner uses a dusty accent: every accent in the set has C ≥ 0.13. Seen in `shots/terminal-hero-header.jpg`, `shots/terminal-cta-form.jpg`, `shots/lando-mixed-type-statement.jpg`, `shots/sweet-tape-sheet.jpg`, `shots/ironhill-product-slide.jpg`.

**E6. The accent is used in small amounts unless it *is* the brand ground.** Where the accent is a spot colour, it covers at most 5.4 % of the background (Terminal's lime buttons and markers) and at most 4.5 % of the text (Floema 4.5, Sweet Tape 3.0, Agrumea 2.7, Ironhill 2.6, Lando 1.2, SSTR 0.1, CoMinVi under 0.1). It sits on buttons, one word in a headline, markers and figures. The four sites where the accent covers a large area (Sweet Tape, /zeroz, Floema, Agrumea) are consumer brands. That is the wrong register for a trade adhesive.

**E7. The primary button is in the accent colour.** Terminal (lime "Explore product"), Lando (lime "Store"), SSTR (orange bar), Polpharma (coral "Contact") and CoffeeTech (terracotta) all use the accent for the primary action. Ironhill uses its deep green. `shots/terminal-hero-header.jpg`, `shots/polpharma-hero-nav.jpg`, `shots/sstr-product-benefits.jpg`.

**E8. Dark grounds are tinted, and panels are one step off the ground.** Of the large dark grounds, 5 of 7 are tinted (Bucks `#100B06`, Delta `#2B1B14`, Son Daven `#2C2824`, Hubtown `#020A18`, Lando's olive `#282C20`). Only Wolverine and Lightweight use pure black. On light pages, cards and panels sit one step **darker** than the ground (Shopify `#DCDCD0`, Floema `#EBE7DF`, CoMinVi `#EBF0ED`, SSTR `#C3C4C8`, CoffeeTech `#DCD8D3`, Seasats `#D9D9D9`: 6 sites), not on white.

**E9. No winner offers two themes** (0 of 21). The dark theme has no award precedent of its own. It is built from the dark-led winners (Bucks, Delta, Lando's dark sections) and from the trends lane's "deep green as the dark surface" (Vendredi `#001713`, Harish Reddy Gudi `#080a08`).

### What the structure says for Greenline Bond

| Award structure | Greenline fit |
|---|---|
| Warm light ground, hue tipped toward green (E2) | Paper `#F3F1E8` |
| Deep brand colour as the second ground and as the ink (E3, E4) | The logo green `#1F5233` for sections, near-black green `#122519` for text |
| One saturated accent, h 88–130, C ≥ 0.17, under 5 % of the page (E5, E6) | Lime `#C4F53E`, h 124, C 0.205 |
| The accent on the primary button (E7) | Lime lettering on a green button (light theme); green lettering on a lime button (dark theme) |
| A tinted near-black in place of black (E8) | Green-black `#0E1410` |

**Why lime and not the brand gold.** The brand gold `#AB883A` has chroma 0.105, below every accent in the winner set, so it reads as tan, the way Kōzōwood and Son Daven use tan as a mid-tone ground with no accent. Raising the gold to accent strength (about `#FEC820`, the Ironhill value) creates two collisions:

- It lands on the category's yellow: Titebond `#FFD51E`, Sika `#FCC500`, and Pidilite and Fevicol's second colour (`competitors/README.md` section 2).
- It blurs the product coding, because the G11 lid is gold and the G3 lid is orange.

Lime has neither problem. No Indian adhesive uses it, and it matches no lid. It is also the brand's own fourth colour, bright green `#2DB742` (h 145), moved 21° toward yellow into the band where 3 of the 5 green winners place their accent. Gold stays where it already is: in the logo.

---

## 2. The palette

Ratios to aim for, from E2, E3 and E6:

| Theme | Share of the page |
|---|---|
| Light | ground 60–75 %, green sections 20–35 %, lime 3 % or less of area (5 % at most) |
| Dark | ground 65–80 %, green sections 15–30 %, the same lime limit |

Both themes alternate. In the light theme, paper alternates with green sections. In the dark theme, green-black alternates with deep green sections. The dark theme never flashes back to paper.

### Light theme

| Role | Hex | oklch | Notes |
|---|---|---|---|
| Ground | `#F3F1E8` | oklch(95.7% 0.012 96) | Warm paper, in the Lando/Shopify/ERA family (E2). |
| Raised surface (panel, card) | `#E8E7D9` | oklch(92.5% 0.019 103) | One step darker than the ground, the winner pattern (E8). |
| Ink (primary text) | `#122519` | oklch(24.4% 0.034 155) | Green-black: the brand colour as ink (E4). |
| Secondary text | `#515F53` | oklch(47.0% 0.026 149) | |
| Hairline / border | `#CBCCBD` | oklch(84.0% 0.020 110) | Decorative rules only. |
| Control border (inputs, toggles) | `#737E73` | oklch(58.1% 0.021 145) | 3.74:1, for UI components that need 3:1. |
| Brand primary | `#1F5233` | oklch(39.5% 0.076 154) | The logo green, unchanged. Italic headline phrase, links, section ground. |
| Accent | `#C4F53E` | oklch(90.5% 0.205 124) | Lime. Never used as text on paper (1.13:1). Allowed only as a fill with ink on it, as text on green, or as a marker. |
| CTA fill / CTA text | `#1F5233` / `#C4F53E` | | 7.12:1. Inside green sections it flips to a lime fill with `#122519` text (12.63:1). |
| Focus ring | `#1F5233`, 2 px, offset 3 px | | 8.02:1 on paper. Inside green sections: `#C4F53E` (7.12:1 on green). |
| Section inversion ground | `#1F5233` | oklch(39.5% 0.076 154) | Text on it `#F3F1E8` (8.02:1). Secondary `#C1D0B9` oklch(84.0% 0.035 135) (5.62:1). Figures and italic words in lime. |

### Dark theme

| Role | Hex | oklch | Notes |
|---|---|---|---|
| Ground | `#0E1410` | oklch(18.3% 0.012 156) | Green-black, tinted (E8, E9). |
| Raised surface | `#18211B` | oklch(23.7% 0.017 156) | |
| Ink | `#ECEADE` | oklch(93.5% 0.016 99) | Paper, slightly dimmed so it does not glare. |
| Secondary text | `#A2A79A` | oklch(72.1% 0.019 124) | |
| Hairline / border | `#303A31` | oklch(33.6% 0.021 148) | Decorative. |
| Control border | `#636C61` | oklch(52.0% 0.020 140) | 3.42:1. |
| Brand primary | `#1F5233` (logo) / `#123923` (sections) | oklch(39.5% 0.076 154) / oklch(31.0% 0.060 156) | On a dark ground, green is a surface, not a text colour. The logo keeps `#1F5233`. Sections use a deeper green so the band does not look muddy (1.45:1 against the ground: visible but quiet, like Delta's `#142115` band). |
| Accent | `#C0F03F` | oklch(89.1% 0.200 124) | 0.015 darker and 0.005 lower in chroma than the light-theme lime, to reduce glare on black. Allowed as text here (14.01:1). |
| CTA fill / CTA text | `#C0F03F` / `#0E1410` | | 14.01:1. |
| Focus ring | `#C0F03F`, 2 px, offset 3 px | | 14.01:1 on the ground, 9.65:1 on green sections. |
| Section inversion ground | `#123923` | oklch(31.0% 0.060 156) | Text `#ECEADE` (10.63:1). Secondary `#B7C2AE` oklch(80.0% 0.030 131) (6.94:1). Lime (9.65:1). |

Type note (`type/README.md` 7.4): the hero stays at weight 300 on `#0E1410`. The statement size and smaller go one step heavier in dark (350/450). The specimen sets the statement at 350 in dark.

### Logo recolouring (six classes)

| Class | What it is | Light | Dark |
|---|---|---|---|
| `.fil0` | Green block, BOND shadow | `#1F5233` (unchanged) | `#1F5233` |
| `.fil1`, `.fil4` | White letters | `#FEFEFE` (unchanged) | `#ECEADE` (the dark ink, so it does not glow) |
| `.fil2`, `.fil3` | Gold leaf, LINE outline, BOND block | `#AB883A` (unchanged) | `#B99648`, oklch(69.0% 0.105 85): +0.045 L, so the gold holds its warmth on near-black |
| `.fil5` | TM | `#122519` (ink) | `#ECEADE` |

The logo is the only place gold appears on the page. The lime never goes into the logo.

---

## 3. Product colours on this palette

The lid colours are packaging and stay exact in every product image and swatch: G3 `#E88D28`, G6 `#327DC8`, G9 `#0E0E0E`, G11 `#AB883A`. What changes per theme is the **stage** each tub stands on. Text never sits directly on a lid colour; each swatch dot is always next to the product name. Colour is never the only carrier of the information (WCAG 1.4.1), and chips carry a 1 px ink ring.

| | Lid | Light stage (tint) | Dark stage (tint) | Why |
|---|---|---|---|---|
| G3 | `#E88D28` | `#F9DDC5` oklch(91.4% 0.045 63) | `#382614` oklch(28.6% 0.040 65) | The live site's tints (`#FFF2E4` etc., L ≈ 0.97) disappear on paper. All four light tints are moved to the panel's lightness (L 0.915), so the four cards read as one set. |
| G6 | `#327DC8` | `#D2E5FA` oklch(91.4% 0.035 251) | `#1E2B39` oklch(28.4% 0.031 251) | Blue is Fevicol's colour, so it is kept to the card and never used as a section or a button. |
| G9 | `#0E0E0E` | `#E1E4E1` oklch(91.6% 0.005 146) | `#616462` oklch(50.0% 0.005 157), a graphite stage | A black lid on a green-black ground is 1.04:1 and vanishes. The graphite stage gives 3.22:1, the way Lightweight shows a black wheel on a lit grey stage. All text on this card is ink `#ECEADE` (4.96:1). The secondary colour fails here (2.43:1) and is not used. |
| G11 | `#AB883A` | `#F1E1C2` oklch(91.5% 0.044 84) | `#332811` oklch(28.3% 0.040 84) | |

On the light stages G3 and G11 contrast only 1.96 and 2.58 with their tints. That is acceptable because the tub's white body sits between the lid and the stage, and the name label carries the identity. The lime accent never appears inside a product card, so it cannot be mistaken for a fifth lid.

---

## 4. Contrast table (every text/background pair used in the specimen)

All values are WCAG 2.x ratios computed from the hex values (relative luminance, sRGB), not estimated.

| Foreground | Background | Ratio | Use | Requirement | Pass |
|---|---|---|---|---|---|
| `#122519` ink | `#F3F1E8` ground | 14.23 | body, headings | 4.5 | yes |
| `#122519` | `#E8E7D9` panel | 12.93 | card text, chips | 4.5 | yes |
| `#515F53` secondary | `#F3F1E8` | 5.96 | body copy, labels | 4.5 | yes |
| `#515F53` | `#E8E7D9` | 5.42 | card description | 4.5 | yes |
| `#1F5233` brand | `#F3F1E8` | 8.02 | italic headline phrase, links | 4.5 | yes |
| `#C4F53E` lime | `#1F5233` | 7.12 | CTA label, lime figures and words in green sections | 4.5 | yes |
| `#F3F1E8` | `#1F5233` | 8.02 | text in green sections | 4.5 | yes |
| `#C1D0B9` | `#1F5233` | 5.62 | secondary and labels in green sections | 4.5 | yes |
| `#122519` | `#C4F53E` | 12.63 | label on a lime button | 4.5 | yes |
| `#122519` | `#F9DDC5` / `#D2E5FA` / `#E1E4E1` / `#F1E1C2` | 12.40 / 12.52 / 12.56 / 12.49 | product row text, hex | 4.5 | yes |
| `#515F53` | `#E1E4E1` | 5.27 | G9 stage tag | 4.5 | yes |
| `#737E73` control | `#F3F1E8` | 3.74 | input border | 3 | yes |
| `#1F5233` focus | `#F3F1E8` | 8.02 | focus ring | 3 | yes |
| `#C4F53E` focus | `#1F5233` | 7.12 | focus ring in green sections | 3 | yes |
| `#C4F53E` lime | `#F3F1E8` | 1.13 | **not used as text or as a boundary** | n/a | (fail by design) |
| `#ECEADE` ink | `#0E1410` ground | 15.44 | body, headings | 4.5 | yes |
| `#ECEADE` | `#18211B` panel | 13.67 | card text, chips | 4.5 | yes |
| `#A2A79A` secondary | `#0E1410` | 7.57 | body copy, labels | 4.5 | yes |
| `#A2A79A` | `#18211B` | 6.71 | card description | 4.5 | yes |
| `#C0F03F` lime | `#0E1410` | 14.01 | italic headline phrase, focus ring | 4.5 | yes |
| `#0E1410` | `#C0F03F` | 14.01 | CTA label | 4.5 | yes |
| `#122519` | `#C0F03F` | 12.10 | button label in green sections | 4.5 | yes |
| `#ECEADE` | `#123923` section | 10.63 | text in green sections | 4.5 | yes |
| `#B7C2AE` | `#123923` | 6.94 | secondary in green sections | 4.5 | yes |
| `#C0F03F` | `#123923` | 9.65 | figures, italic words, focus ring | 4.5 | yes |
| `#ECEADE` | `#382614` / `#1E2B39` / `#332811` | 11.95 / 11.91 / 11.97 | product rows G3, G6, G11 | 4.5 | yes |
| `#ECEADE` | `#616462` G9 graphite | 4.96 | G9 stage tag, G9 row | 4.5 | yes |
| `#636C61` control | `#0E1410` | 3.42 | input border | 3 | yes |
| `#0E0E0E` G9 lid | `#616462` | 3.22 | the lid as a graphic | 3 | yes |
| `#0E0E0E` G9 lid | `#8C918B` ring | 6.01 | 1 px ring on the dark-theme lid swatch | 3 | yes |

Lid colours against the grounds, for reference: G3 2.24 on paper, 7.34 on green-black. G6 3.79 / 4.35. G9 17.06 / 1.04 (solved by the graphite stage). G11 2.94 / 5.61.

---

## 5. Specimen

`docs/reference/colour/proposals/award.html` loads Newsreader Display (from `type/build/`), Geist and Geist Mono (from `type/specimens/fonts/`) and the G9 cut-out from `live-audit/assets/`. Each theme column shows:

- the header with the recoloured logo and the CTA
- a mono label, then the hero "First the board. *Now the bond.*" with the italic phrase in brand green (light) or lime (dark)
- a lede and body text
- the primary button in its focus state and a ghost button
- a green section with a statement and a numbers row (51 t, 7,000, 4, 24 h)
- the G9 product card
- all four lids on their theme stages
- the swatches with hex and oklch

Captured with `scripts/research/capture.mjs`: `raw/award/award-full.jpg`. Fixed after the first capture: the stage tag collided with the tub, and the numbers row was too tight at 52 px, so it now uses 46 px.

---

## 6. Risks

1. **Lime reads as borrowed.** Sweet Tape, an adhesive-tape maker, won Site of the Day with almost this pair (`#B6FE00` on `#0D470C`). Terminal and Lando use the same lime. A juror may see it as following a trend and not as owning a colour. Mitigations: the lime here is less saturated (C 0.205 against 0.238–0.244) and less green (h 124). It is held to 3 % or less of the page, where Sweet Tape covers 29 % of its area in lime. The brand meaning rests on the deep green, which no adhesive competitor owns. If the lead finds the lime too current, the fallback that keeps the same structure is a **brass yellow near h 95, C 0.15** (Ironhill's pattern). It costs the two collisions listed in section 1 (the category's yellow, and G11 gold and G3 orange).
2. **Too many colours in the product section.** The page has green, lime and logo gold, and the product cards add orange, blue, black and gold. Award winners show 2–3 ground families plus one accent (E1). The rule that keeps this in hand: lids appear only inside product cards and stages, never as section grounds or buttons, and lime never enters a product card.
3. **Lime on paper fails as text (1.13:1).** One careless `color: var(--accent)` on the light ground breaks AA. Two tokens prevent this: `--accent` is only for fills, and `--accent-text` resolves to brand green in light and lime in dark. This is exactly what the specimen's headline italic does.
4. **Muddy dark mode.** The G3 and G11 dark stages (`#382614`, `#332811`) are brown, and next to the green-black they can look dull. The G9 graphite stage is a mid-grey card on a dark page and draws attention to itself. If either bothers the lead, the alternative is to show all four tubs on one shared stage (`#18211B`) with a lit rim, as Lightweight does. That needs product renders with rim light, not the current flat cut-outs.
5. **Green-on-green CTA in the light theme.** The primary button is the same green as the section ground. Inside green sections it must flip to a lime fill (the specimen does this), or it disappears.
6. **No award precedent for two themes (E9).** The dark theme's values come from the dark-led winners and the trends lane, not from a winner that ships both themes.
7. **Light-weight serif on near-black.** Newsreader 300 at the statement size thins out on `#0E1410`. Keep the type README's step-up (350/450 in dark), as the specimen does.
