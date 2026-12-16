# Design direction: Greenline Bond home page

Art direction for the home page redesign. The section agents build from this file, the board (`docs/design/board/index.html`, served at `/research/direction/index.html`), the copy deck (`docs/design/copy-deck.md`) and the research it cites. Where this file and a research file disagree, this file wins; where this file and the lead's colour decision (`docs/reference/colour/README.md`, section 0) disagree, section 0 wins.

Sources read for this direction: `docs/reference/BRIEF.md`, `docs/live-audit/README.md`, `docs/design/copy-deck.md`, the READMEs for competitors, awwwards, components, trends, type, colour and webgl, `docs/reference/sections/hero-nav-preloader.md` and `footer-cta.md`, `docs/reference/motion/heroes-materials.md` (with addendum) and `docs/reference/motion/trends-footers.md`. `docs/reference/motion/awwwards.md` arrived after the first draft and has been folded in (motion spec, header, preloader, hero on phones, range, statement, CTA and footer). All three motion studies are now merged in 2.7.

---

## 1. Concept: The seam

Everything on this page is about the moment two things meet and hold. Greenline Bond comes from a group that knew the board before it made the bond, so the page is built the way a joint is: surfaces first, then the thin line between them that does the work. Paper (the warm ground, the colour of wet glue) and green (the still, held colour of the brand) are the two surfaces; gold never sits as a fill, it is the light that appears at the joint when two parts close. The type has two voices that meet, the Newsreader roman and its italic, English and Devanagari; the motion has one gesture, parts arriving separately, closing on a firm in-out curve and settling without bounce; and one WebGL stage, straight after load, shows the joint literally: a board, a bead along the ply edge, a second board closing, light running along the seam. Nothing wobbles, nothing glows for decoration, nothing is cartoon-bright. The page should feel like a well-made cabinet door closing: weight, precision, a quiet click.

The research thread this comes from: "things coming together and holding" (BRIEF, webgl concept A, the copy deck's "The part between the parts" and "A joint takes two sides").

---

## 2. Global system

### 2.1 Grid and spacing

- 12 columns. Content max width 1440 px; full-bleed sections ignore it.
- Outer margin `clamp(20px, 4vw, 64px)`. Gutter `clamp(16px, 1.6vw, 24px)`.
- Phones (< 768 px): 4 columns, margin 20 px, gutter 16 px. Tablet (768–1099): 8 columns.
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192. Tokens `--space-1` … `--space-11`.
- Section padding (block): `clamp(96px, 12vw, 192px)`. Between a section label and its headline: 24. Headline to body: 32–48.
- Hairlines are 1 px `--hairline`; every section opens with a hairline across the content width and a mono label row above it: index left (`03`), name (`STORY`), right-aligned context (`EST. AHMEDABAD`). This is the "rule and label" device from Chesapeake, Inversa and Kōzōwood, and it is the page's quiet green line.
- Radius: 0 on media and sections, 2 px on inputs, full pill (999 px) on buttons and chips. No rounded cards.

### 2.2 Type roles and scale (decided: type README)

| Role | Face | Size | Tracking / leading |
|---|---|---|---|
| display-xl (footer wordmark, intro word) | Newsreader Display 300 | `clamp(3rem, 1.2rem + 7.6vw, 9rem)` | −0.04em / 0.92 |
| display (hero) | Newsreader Display 300 | `clamp(2.75rem, 1.2rem + 6.2vw, 7rem)` | −0.035em / 0.98 |
| h2 (section headlines) | Newsreader Display 300 | `clamp(2rem, 1.2rem + 3.2vw, 4rem)` | −0.03em / 1.02 |
| statement | Newsreader Display 300 | `clamp(1.75rem, 1rem + 2.6vw, 3.25rem)` | −0.02em / 1.12 |
| figure (numbers) | Newsreader Display 300, lining + tabular | `clamp(2.25rem, 1.2rem + 3.6vw, 4.5rem)` | −0.03em / 1 |
| h3 | Geist 500 | 22 → 28 | −0.01em / 1.2 |
| lede | Geist 400 | 17 → 21 | 0 / 1.45 |
| body | Geist 400 | 16 | 0 / 1.55 |
| small | Geist 400 | 14 | 0 / 1.5 |
| label | Geist Mono 500 uppercase | 12 | +0.08em |
| deva | Noto Serif Devanagari 300 | `clamp(2.3rem, 0.9rem + 5.15vw, 5.75rem)` | 0 / 1.25 |

Rules: italic is the second voice, at most one italic phrase per headline ("First the board. *Now the bond.*"). The display face is never set below 24 px; below 36 px it is set at 400. In dark mode, statement size and smaller go one weight step heavier. Figures use `font-variant-numeric: lining-nums tabular-nums`. Arrows are an SVG (1.5 px stroke), never the `→` glyph. Measure 60–70 characters for body.

Font files: `docs/reference/type/build/NewsreaderDisplay-wght.woff2`, `NewsreaderDisplay-Italic-wght.woff2`; Geist, Geist Mono and Noto Serif Devanagari from `docs/reference/type/specimens/fonts/` (move into `src/app/fonts/` and load with `next/font/local`).

### 2.3 Colour roles per theme (decided: colour README section 0)

"Green holds, gold travels as light."

| Token | Light | Dark |
|---|---|---|
| `--ground` | #F5F2E9 | #141613 |
| `--surface` | #EAE6DB | #1D201C |
| `--elevated` | #FCFAF4 | #262A25 |
| `--ink` | #1A1E19 | #EEEADF |
| `--ink-2` | #585C52 | #A9A598 |
| `--hairline` | #D8D1C2 | #30342E |
| `--control` | #7F7A6C | #6E7268 |
| `--brand` (fields, CTA fill) | #1F5233 | #1F5233 (fields only, never text) |
| `--brand-text` | #1F5233 | #7DB58E |
| `--cta` / label | #1F5233 / #F5F2E9 | #7DB58E / #141613 |
| `--cta-hover` | #173F27 | #94C4A2 |
| `--band` / `--band-ink` / `--band-ink-2` | #1F5233 / #F5F2E9 / #C5CEC2 | same |
| `--accent` (marks, rules, small type) | #A07E34 (text #7D6224) | #C9A24E |
| `--band-label` (labels on green) | #D4B46A | #D4B46A |
| `--gold-light` | `linear-gradient(100deg, #8C6E2C, #D4B46A 45%, #F1DFA4 55%, #AB883A)` | same |
| `--stage` (hero WebGL ground) | #0E120F → #1F5233 key falloff | same |

Product tints (product module only): light G3 #F9EBD7, G6 #E0E9EE, G9 #EBE9E4, G11 #F1EADA; dark G3 #3D311E, G6 #202F38, G9 #1D201C (stage #646763), G11 #343121. Lid colours (G3 #E88D28, G6 #327DC8, G9 #0E0E0E, G11 #AB883A) appear only inside the product module and the selector result, never on the green band.

Rules: ground 65–75% of the page, green band 15–30% over one to three sections, accent ≤ 3%. Gold is never a CTA fill, never a large flat area, never inside the product module. Focus ring 2 px `--brand-text` with 3 px offset. Theme is `[data-theme="dark"]` on `<html>`, set before first paint (next-themes, `attribute="data-theme"`, `disableTransitionOnChange` off only for the wipe).

### 2.4 Section rhythm

| # | Section | Light | Dark |
|---|---|---|---|
| 0 | Intro | ground (paper) | ground |
| 1 | Hero + seam stage | **stage** (dark studio, green key) | stage |
| 2 | Brand statement | ground | ground |
| 3 | Story | ground | ground |
| 4 | Range + product blocks | surface, cards in lid tints | surface, dark tints |
| 5 | Selector | ground | ground |
| 6 | Benefits | **green band** | green band |
| 7 | Numbers | ground | ground |
| 8 | Film | **stage** (#141613 in both) | stage |
| 9 | How to use | ground | ground |
| 10 | Market | surface | surface |
| 11 | News | ground | ground |
| 12 | Closing CTA + footer | **green band**, one sheet | green band |

Three dark or green moments split the long paper run into chapters: hero (dark), benefits (green), film (dark), close (green). Green covers two sections (about 20% of the page), inside the 15–30% band. In dark mode the paper sections become #141613 and the green bands stay #1F5233, so the bands read as lifted, not sunk.

### 2.5 Header and navigation

Reference: Mesh Architects (theme switch beside the menu button), Thread (menu grows from the chip, Dark / Light as its last line), Inversa (links rise out of masks), Chesapeake (numbered product list in the menu), Hubtown (WhatsApp cell in a fixed corner).

- Height 72 desktop / 60 phone. Logo (SVG, six-class version recoloured per theme) left. Desktop links centre-right in Geist 500 15 px: Products · Which adhesive · Story · News · Contact. Then the theme toggle, then the pill button **Become a dealer**.
- Over the hero stage the header is transparent with `--band-ink`; after the hero it takes `--ground` at 92% with a backdrop blur of 12 px and a bottom hairline.
- Scroll behaviour: **fixed, never hides.** After the hero it collapses once from 72 to 56 px (logo scales to 0.85, 0.45 s `ease.join`) and stays (Bucks). This replaces the hide-on-scroll-down idea from the heroes study: none of the 11 Awwwards sites in `motion/awwwards.md` hides its header, and the dealer button should always be reachable.
- Phones: links collapse to a **Menu** chip. Tapping grows a full-height sheet from the chip (Thread), ground colour, 0.7 s `ease.join`; links in display 300 at h2 size rise from masks with a 0.08 s line stagger (Inversa); products listed as `01 G3 Synthetic Wood Adhesive` … in mono numbering (Chesapeake); last line **Light / Dark** in mono (Thread, Mesh); chip reads **Close**.
- Phones, after the hero: a fixed bottom bar, 56 px, two halves: **Call** and **WhatsApp** [CONFIRM number]. It hides while the footer is in view.

### 2.6 Theme toggle

- Placement: header, right, between the links and the button; on phones, in the menu sheet as the last line and as a 40 px disc beside the Menu chip.
- Form: a 32 px circle, left half `--ink`, right half `--ground` (a joint of two halves), with a mono label "LIGHT" / "DARK" on hover tooltip. `aria-label="Switch to dark theme"`.
- Transition: View Transitions circle wipe from the toggle's centre, 0.7 s `ease.join` (Magic UI Animated Theme Toggler, `variant="circle"`, controlled by next-themes). Fallback where View Transitions is unsupported: 0.3 s cross-fade of `background-color` and `color`. Reduced motion: instant.
- The WebGL stage reads the theme only for its letterbox colour; its lighting does not change.

### 2.7 Motion system (merged)

One spec, merged from `motion/heroes-materials.md` and `motion/trends-footers.md`. Where the two differed, the choice is noted.

**Easings** (CSS custom properties and a `src/lib/motion.ts` export):

| Name | Curve | Use |
|---|---|---|
| `ease.settle` | `cubic-bezier(0.165, 0.84, 0.44, 1)` | Default out for text: lines, words, labels, fades, hovers that move. Heroes and trends studies agree; the Awwwards study's plain ease-out (on 9 of 11) is the same family. |
| `ease.set` | `cubic-bezier(0.5, 0, 0, 1)` | Things that land and hold: image reveals, product cards laminating, panels, the poster. A slow start and a long, flat finish, like adhesive taking hold. The Awwwards study's lead family (4 sites lead, 5 use it; CoMinVi and CoffeeTech use this exact value). |
| `ease.arrive` | `cubic-bezier(0.16, 1, 0.3, 1)` | Headlines rising from masks, the footer wordmark, the intro word. Replaces trends' easeOutStrong (0.19, 1, 0.22, 1); the two are visually identical, one name is enough. |
| `ease.join` | `cubic-bezier(0.76, 0, 0.24, 1)` | Surfaces and closings: the second board, menu sheet, theme wipe, header hide, intro split. Replaces trends' easeInOut (0.77, 0, 0.175, 1). |
| `ease.ui` | `cubic-bezier(0.4, 0, 0.2, 1)` | Colour, underline and hover state changes. |
| `ease.exit` | `cubic-bezier(0.4, 0, 1, 1)` | Anything leaving: menu closing, toasts, the intro word lifting. |
| `ease.seat` | `cubic-bezier(0.34, 1.15, 0.64, 1)` | At most once per screen: the selector result chip seating, the form success tick. Never in WebGL, never on headlines. Trends' press (0.34, 1.56, 0.64, 1) is rejected as too springy. |
| scrub | linear, then `useSpring({ stiffness: 100, damping: 30 })` | All scroll-linked values. About 0.6–1 s of lag. |

**Durations**: xs 0.2 · s 0.3 · m 0.45 · l 0.7 · xl 1.2 (the Awwwards tallies: hover 0.3, text and cards 0.5–0.8, panels 1–1.2; the same scale). No played-once animation runs longer than 1.2 s. The only exception is the intro, which is 1.6 s in total, and scrubbed WebGL beats, which last as long as the scroll does.

**Staggers**: char 0.03 · word 0.05 · line 0.08 · item 0.12. A group never takes longer than 0.6 s to start its last member; cap the stagger to fit.

**Lenis** (all three studies agree; never below 0.08, the one 0.05 site drifted): `lerp: 0.1`, `smoothWheel: true`, `syncTouch: false` (native touch), `wheelMultiplier: 1`, `autoRaf: false`, driven from Motion's `frame.update`; Motion `useScroll` reads the Lenis-driven scroll. `anchors: { offset: -72 }`. No scroll snap anywhere.

**Scrubbed vs played once**:
- Scrubbed (tied to scroll): the hero seam stage (pinned 250 vh), the brand statement ink-in (sticky 180 vh), the market route line, the footer uncover. That is two pins (hero, statement) and nothing else pins. The product stack uses ordinary `position: sticky` inside its own height; it does not hijack scroll.
- Played once (trigger when the element's top crosses 82% of the viewport, `margin: "0px 0px -18% 0px"`, `once: true`): every headline, body, image, card, number, chip and rule.
- Hover and focus states: played, 0.3 s `ease.ui` (colour) or 0.45 s `ease.settle` (movement).

**The rule across all three studies**: the object or picture is scrubbed; the words that explain it play once. Pinned stories take about one viewport of scroll per step, never more than five steps, and never take over the wheel.

**Signature moves** (reuse these, invent nothing else):
1. Mask rise: lines of a headline rise 110% from an `overflow: clip` line box, 0.7 s `ease.arrive`, line stagger 0.08.
2. Rule draw: a 1 px hairline draws left to right (`scaleX` 0 → 1, origin left), 0.7 s `ease.settle`, before the label row fades in at 0.3 s. Every section opens with this.
3. Close: two parts slide toward each other the last 24–48 px and meet, 0.7 s `ease.join`. Used on the hero boards, the story's three phrases, the CTA's two halves, the theme toggle's two half-discs.
4. Ink-in: words go from 18% to 100% opacity in reading order as scroll passes (Magic UI Text Reveal).
5. Image reveal: `clip-path: inset(12% 0 12% 0)` → `inset(0)` with the image scaling 1.08 → 1, 1.2 s `ease.settle`.

**Reduced motion** (`prefers-reduced-motion: reduce`): no intro, no Lenis (native scroll), no pins, no scrub. The hero shows the set-state still (AVIF). Every reveal becomes a 0.2 s opacity fade; counters show their final values; the market route is drawn; the theme changes instantly; the footer is in normal flow. Video does not autoplay.

### 2.8 Cursor and hover vocabulary

- Native cursor everywhere (12 of 12 sites in the trends motion study; custom cursors cost usability points). No cursor follower.
- One labelled disc, 88 px, `--elevated` with `--ink` mono label, appears only on fine pointers and only over: the film poster ("PLAY"), product cards ("VIEW"), news cards ("READ"). Motion Primitives Cursor with `attachToParent`, spring stiffness 300 damping 30.
- Text links: underline draws left to right on hover (`scaleX`, 0.3 s `ease.settle`), leaves to the right.
- Buttons: pill. Primary fill `--cta`; on hover a fill wipe rises from the bottom in `--cta-hover` (0.45 s `ease.settle`) and the SVG arrow moves 4 px right. Magnetic pull (Motion Primitives Magnetic, intensity 0.2, range 80 px) on the two closing CTA buttons only, fine pointers only. Secondary: 1 px `--ink` outline, fill wipe to `--ink` with label to `--ground`.
- Cards: no lift, no scale on the card. The image inside scales 1.00 → 1.03 over 0.7 s `ease.settle`; the hairline above the card turns `--ink`; the arrow moves 4 px.
- Chips: no hover unless they are filters; filter chips fill with `--ink` on select (0.3 s `ease.ui`).

### 2.9 Imagery

What the live site has (`docs/live-audit/assets/`):
- Logo SVG (six classes, recolourable). Usable.
- Product renders 1500 × 1000 (`2024_08_Geenline-bond-G*-Product.jpg`) and cut-outs at about 420 px (`2024_09_G*-product.png`). All four are the same tub render recoloured; the cut-outs are too small for a hero-size product. Usable as placeholders at card size only.
- Size-range PNGs (about 2040 × 1000). Usable inside product detail, not on the home page.
- Banners 1920 × 800 with text baked in. Not usable whole; the man, the campaign mark and the two newer packs (G15, Nail Free Glue) were taken from them for the hero in December 2026 at the client's request.
- Six launch-event photos. Usable small, for the news card "The Greenline Bond launch, in photographs".
- Feature photos (small stock) and the dotted world map. Replace.
- Corporate film on YouTube (https://youtu.be/xnmbUKcU4qk). Usable via the film dialog; a poster frame must be pulled.

Must be commissioned (photography, one shoot day in the plant and one in a workshop):
1. The four tubs, studio, low-key, on the stage colour and on paper; 4000 px; lids sharp; one macro of each lid.
2. Material macros: ply edge, veneer, laminate, acrylic/PVC panel, a bead of adhesive on a ply edge, the squeeze-out line along a closed joint. Same raking studio light as the WebGL stage. These also become the scanned textures for the WebGL boards.
3. The plant: reactor, filling line, stacked tubs, the 51-tons scale. Documentary, available light, no staged smiles.
4. Application: a carpenter's hands doing the five how-to steps (clean, spread, join, press, tape), top-down, same framing each.
5. A poster frame for the film (or a 6 s silent loop cut from the film).

Must be rendered:
1. The hero seam stage (real-time WebGL, see section 5).
2. Product module stills or 6 s loops of each tub assembling (concept B), pre-rendered offline, AVIF/WebM.
3. The hero still for phones and reduced motion (AVIF, 60–90 KB), rendered from the WebGL scene's set state.

Photo direction: low-key, warm neutral grade, one hard key light from the upper left, real shadow, shallow but not dreamy depth of field. No stock people. No blue-white "industrial" grade. Grain is allowed (the same 3% film grain as the WebGL stage).

### 2.10 Quality bar

Every section is compared side by side with its named references before it is accepted. The test questions:
1. Would this sit beside Arclin, Q Industrial, Dinesen and Kōzōwood without looking cheaper?
2. Is there exactly one idea per screen?
3. Does every animation use a named easing and duration from 2.7, and is there no bounce outside `ease.seat`?
4. Does the 3D look photographed, not modelled: chamfered edges, real wood scans, one key light, deep shadow, no bloom halo, nothing brighter than the paper?
5. Is gold only light, and is green only ground?
6. Does it hold at 390 px, in dark mode, with reduced motion, with the keyboard?
7. Lighthouse on a mid-range phone: LCP < 2.5 s, CLS < 0.05, INP < 200 ms; WebGL chunk ≤ 160 KB gzip and lazy.

---

## 3. Preloader decision

**Decision: a short intro, first visit only, that becomes the hero. 1.6 s in total, never blocking.**

> Update, 16 Dec 2026 (the lead: the site must feel faster): the same sequence runs in 1.1 s (the paper splits at 0.7 s), and phones have no intro at all. The stage's opening frame is there from the first paint as a picture; the live stage takes over from it unseen. Timings in `intro.module.css`.

The evidence is split:
- For a loader: 17 of 21 Awwwards winners in our set have a designed preloader (awwwards README). The components research picked Originkit Masthead Reveal. The copy deck already has the line ("Bonding" → "Bonded.").
- Against: 9 of 15 sites in the heroes and materials motion study and 7 of 12 in the trends motion study have none; the long ones cost 3–8 s before anything can be read (motion studies). The hero-nav ranking put Yucca and Afterwork, which assemble the hero with no separate loader screen, at the top.
- The rule both motion studies agree on: if there is a loader, it is under 2 s, shown once, and it turns into the hero (Inversa, Aonnoy, Chesapeake).

So the intro exists because it does a job, covering the WebGL shader compile and warm-up (the spike showed a visible hitch without it), and it is the hero's first beat, not a screen in front of it:

1. 0–0.2 s: paper ground (#F5F2E9 or #141613). A 1 px hairline at 58% height starts drawing from the left (`ease.settle`).
2. 0.1–0.9 s: the word **Bonding** rises letter by letter out of the baseline mask above the line (char stagger 0.05, `ease.arrive`), display-xl, roman 300; a mono three-digit count runs at the right end of the line (Originkit Masthead Reveal, Inversa's line-and-readout).
3. 0.9–1.1 s: the count reaches 100, the line completes, and "Bonding" becomes **Bonded.**: the "ing" drops out of its mask and "ed." rises in italic, the second voice.
4. 1.1–1.6 s: the paper splits along the line. The top half lifts and the bottom half drops (`ease.join`, 0.5 s), opening a seam onto the hero stage where the first board is already settling into the key light. The line itself stays as a gold glint for 0.2 s and fades; it is the same seam the WebGL light will run along.

Rules: the hero HTML (headline, CTAs, proofs) renders underneath from the first byte, so LCP is the headline, not the loader. The intro is skipped on repeat visits (`sessionStorage`), with reduced motion, when the URL has a hash, and by any key, click or scroll. If the WebGL chunk is not ready at 1.6 s, the intro still ends and the stage shows the AVIF still until the canvas is warm, then cross-fades (0.45 s). Never a percentage loader that waits for assets.

References: Originkit Masthead Reveal (`components/shots/originkit-masthead-reveal.jpg`), Inversa (`motion/shots/tf-inversa-intro-fast.jpg`), Chesapeake (`motion/shots/hm-chesapeake-intro.jpg`, green ground and logo, a loader that becomes the site), Afterwork (`motion/shots/hm-afterwork-intro.jpg`). Also Lightweight's hairline loader that fills and then retracts from both ends before the first assembly (`motion/shots/awwwards-lightweight-intro.jpg`), and Inversa's hairline that opens into the hero image (`motion/shots/tf-inversa-intro-fast.jpg`). The Awwwards tallies set the ceiling: at most four beats about 0.35 s apart (1.5–2 s), first visit only; the sites with no or a short loader were usable at 0–2.1 s against a 6.4 s median.

---

## 4. Home page, section by section

Every section opens with the rule-and-label row (2.1, move 2). Copy references are to `docs/design/copy-deck.md` section numbers. "Install" lines are from `docs/reference/components/README.md`.

### 0. Intro
See section 3. Component: Originkit Masthead Reveal as the model (`npx originkit add masthead-reveal`, proprietary, 3 Originkit slots); **build** it by hand instead (about 80 lines with Motion), so the slot stays free. Open question: whether "Bonding / Bonded." reads at all to the Hindi-first trade; test it with two dealers.

### 1. Hero + seam stage
- **Purpose**: say the one thing no rival can say (materials first), show the joint, and give the two routes (range, dealer) within the first screen.
- **Copy** (deck 3): lock-up "Banaye Har Jod Majboot" with gloss "Make every joint strong." (label size, `--band-label`); headline "First the board. *Now the bond.*" (second sentence italic, and in `--gold-light` as text fill, the only gold text on the page); supporting sentence; CTAs **See the range** (primary) and **Become a dealer** (secondary); proofs: 51 tons a day / Bond in 2 to 3 hours with G9 / 800 g to 60 kg.
- **Layout**: full-bleed stage, 100 svh, pinned for 250 vh. Headline top-left at columns 1–7, starting at 18% of height. Supporting sentence and CTAs under it, columns 1–4. The WebGL boards occupy columns 5–12, centre-right, camera at a three-quarter view, boards cropped by the right edge (Arclin's crop of the product off the frame). Proofs as a bottom row: three cells divided by hairlines (`--band-ink` at 20%), figure in display 300 at 32 px, label in mono, the Hubtown/Q Industrial corner HUD. No scroll cue (removed at the lead's request, December 2026).
- **Motion**:
  - Load (after intro): headline line 1 "First the board." mask-rises (0.7 s `ease.arrive`); the first board settles into the key light (scene camera dolly 4%, 1.2 s `ease.settle`); supporting copy and CTAs fade up 16 px at item stagger 0.12.
  - Scroll (scrubbed, pinned 250 vh): 0–30% a bead is laid along the ply edge (bead grows along the edge, the key light rakes it); 30–65% the second board slides in and the joint closes on `ease.join` mapped to progress; at closing, "Now the bond." mask-rises in gold (played, triggered at 62%); 65–85% a thin gold line of light runs along the seam from left to right (the only bloom on the page, threshold high, intensity low); 85–100% set state: the proofs row's G9 cell highlights, "2–3 h bond forms · 24 h full strength", then the pin releases.
  - Hover: CTAs per 2.8. The canvas does not react to the pointer (no toy parallax).
- **Current storyboard (December 2026, replaces the scroll line above)**: one joint, one spread. The man from the brand's campaign spreads the adhesive on the first board with the six packs beside him (0–24 %, Spread); the second board comes down on that adhesive (24–50 %, Join); the six packs land on it one after another and the squeeze-out line fills with each (50–84 %, Press); "Now the bond." inks, the campaign mark's gold strip slides home and the glint runs the seam (84–100 %, Bond). Nothing lays a second bead. The pointer turns the packs a few degrees.
- **Dark mode**: identical (the stage is dark in both themes); only the header and the page after the hero change.
- **Phones (current, 16 Dec 2026)**: a centred full-screen poster; see `mobile.md` section 1. The line below is the earlier plan.
- **Phones (earlier plan)**: Lightweight keeps its scrubbed disassembly and reassembly on a phone (the wheel pinned in the lower half while the copy swaps above it, `motion/shots/awwwards-lightweight-m-scroll-02.jpg`), and all three Awwwards mobile recordings keep their signature coming-together move. So capable phones keep the stage: WebGL2, no `saveData`, `deviceMemory` ≥ 4 and a fine frame rate on the warm-up frames get the canvas in the lower 55% of the screen, DPR capped at 1.5, pin shortened to 160 vh, headline above it. Everything else gets the 4:5 AVIF still of the set state, or a 5 s silent loop (WebM/MP4, ≤ 600 KB) on a 4G connection. Proofs become a horizontal three-cell row under the CTAs. The phone bottom bar appears after the hero.
- **References**:
  - Arclin, https://www.arclin.com/ : serif display headline on a full-bleed coloured stage, sentence-case, product cropped by the frame. `competitors/shots/arclin-hero.jpg` → board `img/hero-arclin.jpg`.
  - Q Industrial, https://www.q-industrial.com/en-de : a single dark studio object, low-key lighting, minimal chrome, corner HUD text. `competitors/shots/q-industrial-hero.jpg` → `img/hero-q.jpg`.
  - Lightweight, https://lightweight.info/ : 3D parts that separate and close in scrubbed chapters; engineered restraint. `awwwards/shots/lightweight-3d-exploded-chapters.jpg` → `img/hero-lightweight.jpg`. Its motion study (`motion/awwwards.md` section 10) confirms the borrow: an exploded wheel assembles under scroll, comes apart again to explain its layers, and closes back into one, the object scrubbed while each heading plays once. That is exactly the hero's structure. Shots `motion/shots/awwwards-lightweight-scroll-sparse-08.jpg` → `img/hero-lw-apart.jpg`, and on mobile `motion/shots/awwwards-lightweight-m-scroll-02.jpg` → `img/hero-lw-mobile.jpg`.
  - Our spike, `/lab/webgl`: the animation the lead liked, to be relit. `webgl/shots/spike-sheet.jpg` → `img/hero-spike.jpg`; photographic target `webgl/shots/v2-photo-references.jpg` → `img/hero-ply.jpg`.
- **Components**: build (three.js, see section 5). CTA magnetic not used here. Text mask rise: Fancy Components Vertical Cut Reveal as the model, or build with `src/components/ui/split-words.tsx`.
- **Open questions**: does the business accept the lock-up in roman script above the headline, or does it want Devanagari here too? Brand's own ply/veneer samples for texture scans.

### 2. Brand statement
- **Purpose**: one sentence that places the adhesive physically in the furniture and signs it with "line".
- **Copy** (deck 4): "The surface gets the compliments, the thin line of adhesive beneath it does the work, and we learned the surface before we made the line." Italic on "the thin line of adhesive" only.
- **Layout**: paper. Sticky block 180 vh tall, sentence in statement size across columns 2–11, left-aligned, vertically centred. Under it, at the end of the scroll, a 1 px rule in `--accent` draws across columns 2–11: the green line made visible.
- **Motion**: scrubbed ink-in, word by word, 18% → 100% opacity (Magic UI Text Reveal mechanism). The italic phrase inks in last-but-one with `--brand-text` colour. The rule draws (scrubbed) over the final 15%.
- **Dark mode**: ghost words at 22% of `--ink`; text one weight heavier (Newsreader 360).
- **Phones**: no sticky; the sentence is set at 28 px and words ink in played-once per line (0.08 line stagger).
- **References**: Kōzōwood, https://kozowood.com/en : serif statement with words greying in as you scroll, warm ground (`awwwards/shots/kozowood-text-reveal.jpg` → `img/st-kozowood.jpg`). Zero, https://zero.inc/ : two-tone statement where the ghost and ink states sit together (`trends/shots/statement-zero.jpg` → `img/st-zero.jpg`). Lando Norris, https://landonorris.com/ : mixed roman/italic in one statement (`awwwards/shots/lando-mixed-type-statement.jpg` → `img/st-lando.jpg`). Sweet Tape, https://sweet-tape.com/ : a translucent strip of tape unrolls down the page over the content, scrubbed (`motion/shots/awwwards-sweet-tape-scroll-02.jpg` → `img/story-sweettape.jpg`); our version is the single accent rule drawn under the sentence, laid like a bead, not a playful strip.
- **Components**: Magic UI Text Reveal, `npx shadcn@latest add @magicui/text-reveal` (MIT; add reduced-motion branch).
- **Open questions**: none.

### 3. Story
- **Purpose**: where the adhesive comes from (handcraft → surfaces → adhesive) and where it goes ("where all the others meet").
- **Copy** (deck 5): label `03 STORY`; headline "The part *between* the parts."; the 46-word body; link **Our story**. Optional dated line [CONFIRM founding and launch years].
- **Layout**: paper. Left (columns 1–5): headline h2, body lede, link. Right (columns 7–12): three stacked phrases in statement size, each with a mono index and a small material image (commissioned macro): `01 Handcraft`, `02 Plywood, veneer, laminate`, `03 Adhesive`. A vertical hairline joins the three indices.
- **Motion**: played once. The three phrases close in from alternating sides (move 3, 32 px, 0.7 s `ease.join`, item stagger 0.12), the connecting hairline draws downward after them (0.7 s `ease.settle`). The third phrase "Adhesive" is in italic and `--brand-text`. Images use the image reveal (move 5).
- **Dark mode**: images keep their grade; hairline `--hairline`.
- **Phones**: one column; headline, body, then the three phrases.
- **References**: Santal, https://santalarch.com/ : a quiet three-step material statement with one object, labels in small caps (`trends/shots/statement-santal.jpg` → `img/story-santal.jpg`). Vendredi, https://vendredi-society.com/ : a statement in a light serif with lots of air (`trends/shots/statement-vendredi.jpg` → `img/story-vendredi.jpg`). Vooma, https://www.vooma.com/ : pieces falling into one mark as you scroll, used here only as the idea of three parts becoming one (`motion/shots/tf-vooma-scroll-01.jpg` → `img/story-vooma.jpg`).
- **Components**: build (Motion `whileInView`, `src/components/ui/reveal.tsx`).
- **Open questions**: founding year; how much the business wants to say about the surfaces business (brand names?).

### 4. Range and product blocks
- **Purpose**: the four products as a short, memorable range, by material.
- **Copy** (deck 6, 7): "A range you can keep in your head."; supporting copy (lid colours by material); four blocks: name, descriptor, chips, reason, **View G3** / **Enquire**, chip "Full strength in 24 h"; optional "Korean technology" chip [CONFIRM]; line "Also in the range: G15 Heatproof Adhesive and Nail Free Glue." [CONFIRM].
- **Layout**: surface ground. Intro row: headline columns 1–6, supporting copy columns 8–12. Then the stack: four full-width cards, each 80 svh, sticky at top 96 px, each in its lid tint, so each new card slides over the previous one (which dims to 85% and scales 0.97). Inside a card: left half the tub (render or commissioned photo) on the tint, large, with the product code G3 at display-xl in `--ink` at 8% behind it; right half: code + name (h3), descriptor (lede), chips, reason, two buttons. A thin lid-colour rule (4 px) at the card's top edge is the only place lid colour appears as a mark.
- **Motion**: the stack is sticky (not a pin). On each card's arrival: tub rises 24 px and settles (0.7 s `ease.settle`), chips stagger in (item 0.12). Hover on the tub: product disc "VIEW". If concept B renders arrive, the tub plays its 6 s assembly loop once on arrival. The cards laminate: each sheet is pressed onto the last, and the covered card fades back to 85% (Vendredi). Card arrival uses `ease.set`.
- **Dark mode**: dark tints; G9's stage #646763 behind the black tub so the black lid reads.
- **Phones**: no stacking; four cards in sequence, tub on top, copy beneath; chips wrap.
- **References**: Bucks, https://buckssauce.com/ : four products side by side each in its own colour field (`awwwards/shots/bucks-four-products.jpg` → `img/rng-bucks.jpg`). Becane, https://www.becaneparis.com/ : one product in focus with the others ghosted, label typography (`trends/shots/products-becane-focus.jpg` → `img/rng-becane.jpg`). Seasats, https://www.seasats.com/ : product with its four features as small labelled points on a pale tint (`awwwards/shots/seasats-product-features-switcher.jpg` → `img/rng-seasats.jpg`). Icebug, https://www.icebug.com/ : the restrained product row with mono metadata (`trends/shots/products-icebug-row.jpg` → `img/rng-icebug.jpg`). Vendredi Society, https://vendredi-society.com/ : sticky cards sliding over one another while the covered card fades back, read as layers being laminated (`motion/shots/tf-vendredi-scroll-04.jpg` → `img/rng-vendredi.jpg`).
- **Components**: React Bits Scroll Stack, `npx shadcn@latest add @react-bits/ScrollStack-TS-TW`, with `smoothScroll={false}`; or Skiper UI skiper16 (written against Lenis). Motion Primitives Cursor for "VIEW".
- **Open questions**: G15 and Nail Free Glue; Korean technology; whether high-resolution tub photography can be shot before launch (the 420 px cut-outs cannot carry a half-card).

### 5. Selector: which adhesive for which job
- **Purpose**: answer the trade's real question in one tap.
- **Copy** (deck 8): "Name the material. We'll name the adhesive."; the eight materials; result line "Laminate. Use G9." + why + bond time + sizes; line "G3, G6, G9 and G11 all reach full strength in 24 hours."; fallback WhatsApp line [CONFIRM number].
- **Layout**: paper. Left (columns 1–5): headline, then the material list as large tappable rows (Geist 500 22 px, hairline between rows, mono index), the selected row in `--ink` with an arrow, the rest in `--ink-2`. Right (columns 7–12): a sticky result card on `--elevated`: the tub of the answer on its lid tint, the result line in h2 ("Laminate. *Use G9.*"), why, bond time as a figure, sizes as chips, **View G9**. On phones the list becomes horizontal scrolling chips and the card sits under them.
- **Motion**: selecting a row: the card's content swaps with a direction-aware slide (Cult UI Direction Aware Tabs; 0.45 s `ease.settle`); the product chip seats with `ease.seat` (its one use on this screen). The tub cross-fades (0.3 s). No auto-cycling.
- **Dark mode**: card `--elevated` dark; tints per product.
- **Phones**: chips row (scroll-snap is allowed here, inside the row only), card below.
- **References**: CoMinVi, https://www.cominvi.com.mx/ : a list of materials on the left with one selected, the matching object large in the centre, a dial of ticks (`awwwards/shots/cominvi-selector-3d.jpg` → `img/sel-cominvi.jpg`). NO-RA, https://no-ra.art/ : category list as type with the selected word in ink and the rest in grey (`trends/shots/applications-nora-filter.jpg` → `img/sel-nora.jpg`). Plnty, https://plnty.app/ : a question on the left, the answer card on the right (`trends/shots/applications-plnty-finder.jpg` → `img/sel-plnty.jpg`).
- **Components**: Cult UI Direction Aware Tabs, `npx shadcn@latest add @cult-ui/direction-aware-tabs`; accessible as a `radiogroup`.
- **Open questions**: G15 and Nail Free rows; WhatsApp number.

### 6. Benefits
- **Purpose**: the three problems the trade has, answered with particulars.
- **Copy** (deck 9): "Water, deadlines, *termites*."; three panels: "Holds when wet." / "Full strength in 24." / "Termites leave it alone." [CONFIRM anti-termite basis] with their sentences naming the products.
- **Layout**: green band, full bleed. Headline h2 in `--band-ink` columns 1–8. Three columns under a hairline (`--band-ink` 20%), each: mono index in `--band-label`, headline h3 in Newsreader 400 at 32 px, sentence in `--band-ink-2`, and a small product row as text ("G6 · G9"), never lid colours. A material macro image (commissioned water bead on veneer) can sit at columns 9–12 beside the headline.
- **Motion**: played once. Rule draws; three columns rise 24 px at item stagger 0.12; on hover over a column the other two dim to 60% (0.3 s `ease.ui`), the Arclin tab behaviour without tabs.
- **Dark mode**: unchanged (#1F5233 in both).
- **Phones**: three stacked rows, each with its hairline.
- **References**: Arclin, https://www.arclin.com/ : serif headline over a quiet three-part list with a thin progress rule (`competitors/shots/arclin-diagonal-tabs.jpg` → `img/ben-arclin.jpg`). By Association Only, https://www.byassociationonly.com/ : serif list items in descending opacity on a dark field (`trends/shots/features-bao-list.jpg` → `img/ben-bao.jpg`). X Advertising, https://recent.design/i/m3vqhz2-x-advertising : three fine-line icons over three short columns (`trends/shots/features-x-advertising-three.jpg` → `img/ben-x.jpg`).
- **Components**: build.
- **Open questions**: anti-termite basis (else use "Anti-termite."); waterproof grade (BWP? D3?) to add a particular.

### 7. Numbers
- **Purpose**: figures that can be checked, where rivals say "trusted".
- **Copy** (deck 10): "Measured, not described."; supporting line; 51 tons / 7,000 sq ft / 2–3 hours / 24 hours with labels.
- **Layout**: paper. Headline columns 1–6, supporting line columns 8–12. Four cells in a row under a hairline, separated by vertical hairlines; figure in display 300 (figure size), unit in Geist 400 at lede size beside it ("tons"), label in small `--ink-2` underneath. The two plant figures sit over a wide plant photograph (commissioned) that runs full width under the cells at 40 vh, Lilac-style; until the photo exists, no image.
- **Motion**: played once. Figures roll to value with NumberFlow (digits roll, 1.2 s `ease.settle`, item stagger 0.12); the plant photo uses the image reveal.
- **Dark mode**: unchanged structure.
- **Phones**: 2 × 2 grid.
- **References**: Lilac, https://lilacsolutions.com/ : figures laid in cells across an aerial photo of the plant (`trends/shots/stats-lilac-aerial.jpg` → `img/num-lilac.jpg`). CoMinVi : a statement beside a figure grid with mono labels (`awwwards/shots/cominvi-statement-numbers.jpg` → `img/num-cominvi.jpg`). Sika, https://www.sika.com/ : a chemicals company presenting figures as plain cells (`competitors/shots/sika-numbers.jpg` → `img/num-sika.jpg`; take the plain cells, not the yellow).
- **Components**: NumberFlow, `npm i @number-flow/react` (MIT).
- **Open questions**: none for the four figures; a plant photo.

### 8. Film
- **Purpose**: let people see the plant.
- **Copy** (deck 11): "51 tons a day looks like this."; one line [CONFIRM film contents]; button **Play film**.
- **Layout**: stage ground (#141613 in both themes). Title h2 in `--band-ink` columns 1–7; one line under it. A 16:9 poster frame, columns 1–12, inset by the margin, with a hairline frame and a mono timecode label ("CORPORATE FILM · 03:12" [CONFIRM length]). The labelled disc "PLAY" follows the pointer over it.
- **Motion**: the poster uses the image reveal on entry, then a very slow scrubbed scale 1.08 → 1 as the section passes. Click opens the film in a dialog that grows from the poster's rectangle (0.7 s `ease.join`); YouTube embed loads only then (`youtube-nocookie`). Esc closes (0.45 s `ease.exit`).
- **Dark mode**: same.
- **Phones**: poster 4:5 crop, a visible **Play film** pill on it (no cursor disc), dialog full-screen.
- **References**: Dinesen, https://dinesen.com/en-gb : a wide wood film frame with one serif line on it (`competitors/shots/dinesen-film-frame.jpg` → `img/film-dinesen.jpg`). Vendredi : the round "Play reel" disc over the film (`trends/shots/film-vendredi-reel.jpg` → `img/film-vendredi.jpg`). Aonnoy, https://aonnoysengupta.com/ : serif + italic title beside a film on a dark ground (`trends/shots/film-aonnoy-playlist.jpg` → `img/film-aonnoy.jpg`).
- **Components**: Magic UI Hero Video Dialog + Motion Primitives Cursor (`npx shadcn@latest add @magicui/hero-video-dialog`, `npx motion-primitives@latest add cursor`).
- **Open questions**: poster frame; film length; whether the film shows the plant.

### 9. How to use
- **Purpose**: the five steps and the bond-time table, in the order a carpenter works.
- **Copy** (deck 12): "Clean. Spread. Join. Press. Tape."; the five steps; bond-time table; note on pressing; optional English / हिंदी switch [CONFIRM Hindi text].
- **Layout**: paper. The headline is the five verbs, each word a step; on desktop they sit in one line at h2 and the active verb is `--ink`, the rest `--ink-2`. Below, a sticky left column (columns 1–5) with the commissioned top-down step photo, and a right column (7–12) of five step rows, each with mono index, verb (h3), sentence. Then the bond-time table full width: four columns G3/G6/G9/G11 with figures, hairlines only, G9's cell carrying the "shortest" mark in `--accent`.
- **Motion**: as each step row crosses the middle of the viewport, its verb in the headline turns `--ink` and the photo cross-fades (0.45 s `ease.settle`); a vertical hairline beside the rows draws as you scroll (scrubbed, the one scrubbed rule outside the pins). Table rows rise at item stagger 0.12.
- **Dark mode**: unchanged.
- **Phones**: headline wraps to two lines; photo above each step; table scrolls horizontally inside its frame with the G-codes column sticky.
- **References**: Bondtite, https://www.bondtite.in/ : a direct competitor's three-step "Prepare / Apply / Press" switcher beside the product (`competitors/shots/bondtite-steps.jpg` → `img/how-bondtite.jpg`). Terminal Industries, https://terminal-industries.com : sticky media at one side while text inks in beside it (`awwwards/shots/terminal-feature-inkin-notched-media.jpg` → `img/how-terminal.jpg`).
- **Components**: build; language switch with shadcn Tabs if Hindi arrives.
- **Open questions**: Hindi step text; step photography.

### 10. Market
- **Purpose**: where to buy, and an invitation to be next.
- **Copy** (deck 13): "From Ahmedabad, outward."; the two-or-four-states sentence [CONFIRM]; map labels; "Your town is not on the map yet. Stock Greenline Bond and put it there."; **Become a dealer**.
- **Layout**: surface. Left columns 1–5: headline, sentence, invite line, link. Right columns 6–12: a dotted map of western and central India only (not the world), dots in `--control`, the four states' dots in `--ink`, Ahmedabad a 10 px `--brand-text` disc with a mono label. From Ahmedabad, dashed route lines curve out to a point in each state.
- **Motion**: scrubbed: the route lines draw from Ahmedabad outward as the section scrolls through (stroke-dashoffset), the state dots darken as each line arrives. State labels fade in at the line's end.
- **Dark mode**: dots `--control` dark, states `--ink` dark.
- **Phones**: map above copy, 1:1.
- **References**: Northeast Tomato, https://northeasttomato.com/ : a dashed route drawing between two places as the section scrolls, a line joining two points being the bond idea in one stroke (`motion/trends-footers.md`) (`motion/shots/tf-northeast-tomato-scroll-01.jpg` → `img/map-net.jpg`). ERA Residence, https://www.era-residence.com/ : a single route line with small mono place labels (`awwwards/shots/era-route-line-map.jpg` → `img/map-era.jpg`). Son Daven, https://sondaven.com/en : a muted map with one large figure dial (`awwwards/shots/son-daven-map-dial.jpg` → `img/map-sondaven.jpg`).
- **Components**: `dotted-map` (MIT, `npm i dotted-map`), limited to India, precomputed in a server component; arc layer adapted from Aceternity World Map (`npx shadcn@latest add @aceternity/world-map`).
- **Open questions**: two states or four; dealer count (optional).

### 11. News
- **Purpose**: practical notes, and proof the brand is alive.
- **Copy** (deck 14): "Workshop notes."; four retitled posts; **All notes**.
- **Layout**: paper. Headline left, **All notes** right on the label row. Four cards in a row (two on tablet, a horizontal scroll on phones): image 4:3 (launch photos for the launch post; commissioned macros for the others), mono date, title in Geist 500 20 px. Hairline above each card.
- **Motion**: played once, item stagger 0.12; image reveal; hover per 2.8, with the "READ" disc.
- **Dark mode**: unchanged.
- **Phones**: horizontal scroll row with a peek of the next card.
- **References**: Lilac : dark cards with mono date and title only (`trends/shots/news-lilac.jpg` → `img/news-lilac.jpg`). Son Daven : serif section title with a row of image cards on a warm ground (`awwwards/shots/son-daven-news.jpg` → `img/news-sondaven.jpg`). Integrated Biosciences, https://integratedbiosciences.com/ : one large and three small, with a category label (`trends/shots/news-integrated-bio.jpg` → `img/news-ibio.jpg`).
- **Components**: build.
- **Open questions**: all four posts are August 2024; one new post before launch. Post bodies need the claim edits noted in the deck.

### 12. Closing CTA and footer (one green sheet)
- **Purpose**: turn readers into dealers; sign the page.
- **Copy** (deck 15, 16): Devanagari "चलो जोड़े मजबूती से" (deva size, `--band-label`); headline "A joint takes *two sides*."; sentence; **Become a dealer** · **Call +91 95125 33333**; WhatsApp prompt [CONFIRM]; buyer line [CONFIRM routing]; enquiry form (Name · Business name · Town and state · Phone · I am a · Message · **Send enquiry**; success "Received. We will be in touch."). Footer: "Banaye Har Jod Majboot." with "Make every joint strong."; link groups; address; legal line [CONFIRM].
- **Layout**: one green band from the CTA to the bottom. CTA: Devanagari line, then the headline at display size across columns 1–9; sentence and two buttons under it. The headline is split: "A joint takes" on the left half, "two sides." on the right half, and the two halves close in (move 3). Form: columns 7–12 on `--brand` with `--band-ink` underlined inputs (no boxes), labels in mono, "I am a" as three pill radios; Send enquiry as a `--ground` pill with `--brand` label. Then the footer: four link columns under a hairline, then the wordmark **Greenline Bond** in display-xl Newsreader 300 across the full width at the very bottom, cut by the bottom edge by 12%, then a legal row in mono 12.
- **Motion**: the footer is uncovered: the content above scrolls away over it (the footer is `position: sticky; bottom: 0` under the last section; scrubbed reveal), then the wordmark rises from its mask (0.7 s `ease.arrive`, char stagger 0.03) when 60% revealed. A gold glint passes once across the wordmark (background-position on `--gold-light` text fill, 1.2 s `ease.settle`): the second and last gold text on the page. Buttons magnetic (2.8). Form success: the button becomes a tick that seats with `ease.seat`, then the success line.
- **Dark mode**: unchanged (green both).
- **Phones**: CTA stacks; buttons full-width; form full-width; link groups as two columns; wordmark sized to the width (it is the logo at 100vw). The bottom contact bar hides here.
- **References**: Northeast Tomato : a single big closing line with two pills in a coloured field (`sections/shots/cta-northeast-tomato-f10.jpg` → `img/cta-net.jpg`). Terminal Industries : the enquiry form as a dark panel beside the pitch (`awwwards/shots/terminal-cta-form.jpg` → `img/cta-terminal.jpg`). Wood Fix, https://www.woodfix.in/ : an Indian wood-adhesive brand sending the order to WhatsApp, with call and WhatsApp corner buttons (`competitors/shots/woodfix-whatsapp-order.jpg` → `img/cta-woodfix.jpg`). Vooma : the footer band order (CTA line, contact, giant wordmark, link row) (`sections/shots/footer-vooma-gallery-desktop.jpg` → `img/ft-vooma.jpg`). WaxyWeb, https://www.waxyweb.agency/ : "Whatsapp" as a display heading with the number under it (`sections/shots/footer-waxyweb-f10.jpg` → `img/ft-waxyweb.jpg`). Inversa, https://inversa.com/ : hairline cells above a full-width wordmark (`sections/shots/footer-inversa-f15.jpg` → `img/ft-inversa.jpg`). Watts, https://wattspet.com/ : the footer uncovered from beneath, wordmark rising (`motion/shots/tf-watts-scroll-04.jpg` → `img/ft-watts.jpg`). Northeast Tomato's load: product cut-outs enter from opposite edges and meet toward the headline, then leave at their own rate on scroll (`motion/shots/tf-northeast-tomato-intro-fast.jpg` → `img/cta-net-edges.jpg`), the source for the two halves of "A joint takes / two sides." closing in. Inversa's footer: uncovered from beneath, the wordmark rising as it is revealed (`motion/shots/tf-inversa-scroll-04.jpg` → `img/ft-inversa-uncover.jpg`). Sweet Tape's footer, where the product discs fall in and pile on each other (`motion/shots/awwwards-sweet-tape-scroll-07.jpg` → `img/ft-sweettape.jpg`), is **not adopted as shown**: the tubs carry the lid colours, which may not sit on the green band, and physics bounce breaks the no-bounce rule. A restrained variant is offered as an open question below.
- **Components**: Motion Primitives Magnetic (`npx motion-primitives@latest add magnetic`); form built with native inputs + a server action; wordmark built.
- **Open questions**: WhatsApp number; form routing and reply time; privacy page; legal line; buyer routing.
- **Open question for the lead**: a restrained Sweet Tape ending. Four paper-coloured discs marked G3, G6, G9 and G11 in mono (no lid colours) drop onto the top of the wordmark and settle into a stack on `ease.settle` with no bounce, played once when the footer is 80% revealed. It is the most memorable ending in the Awwwards set, and it fits the concept of things coming to rest together, but it is more playful than the rest of the page. My default is no.

---

## 5. Where WebGL is used

**Only in the hero seam stage.** Nowhere else runs a canvas. Everything else is HTML, CSS, SVG and video.

The stage is concept A from `docs/reference/webgl/README.md`, revised:
- Geometry: two boards with real chamfers (0.6 mm bevel at scale), 18 mm ply edge with visible plies (scanned from the brand's own board), one with a veneer face and one with a laminate face. The bead is a swept tube with a slight sag, satin, glue-white (#EDE6D2), not gold.
- Lighting: low-key studio. One large soft key from upper left at a raking angle, a thin rim from behind right, almost no fill; the ground falls off from #1F5233 under the key to #0E120F at the edges. Contact shadows plus one soft shadow. ACES filmic, exposure such that the brightest wood highlight sits below the paper white. Film grain 3%. No bloom except the seam light, which is a thin line, not a halo.
- Gold: only the light that runs along the seam once the boards close, and the "Now the bond." text fill. Never on the boards.
- Motion: settle on load, then scrubbed by the pin (section 4.1). `ease.join` for the closing; `ease.settle` for settles; `ease.seat` never.
- Engineering: three.js r17x vanilla (no R3F, because R3F 9 needs React < 19.4), lazy `dynamic(() => import(...), { ssr: false })`, ≤ 160 KB gzip including scene code, shaders precompiled and warmed during the intro, DPR chosen once from a 2.6 MP pixel budget, render loop paused off-screen and when the tab is hidden, canvas opaque.
- Phones: capable phones run the stage in the lower half with a 160 vh pin (see 4.1). Fallbacks: reduced motion, `saveData`, weak phones and no WebGL2 get the AVIF still (60–90 KB) or the 5 s loop.
- Concept B (tub assembling) becomes pre-rendered video in the product cards; concept C (Paper Shaders Metaballs) is the fallback hero only if the relit concept A fails the quality bar on a real GPU.

---

## 6. Build order for section agents

1. **Foundation** (one agent, first, blocks the rest): tokens (`globals.css`: colours both themes, type scale, spacing, easings), fonts via `next/font/local`, theme provider with the circle wipe, Lenis provider wired to Motion, `src/lib/motion.ts`, the rule-and-label section shell, button / link / chip primitives, header with hide-on-scroll and the phone menu sheet, phone bottom bar.
2. **WebGL stage** (one agent, in parallel from day one; longest pole): relight and remodel the spike in `src/app/lab/webgl/`, then extract to `src/components/hero/SeamStage`. Deliver the AVIF still and the 5 s loop from the same scene.
3. **Hero + intro** (after 1): HTML hero with the still, the intro, then mount the stage when 2 is accepted.
4. **Statement + Story**.
5. **Range + Selector** (share product data in `src/data/products.ts`).
6. **Benefits + Numbers**.
7. **Film + How to use**.
8. **Market + News**.
9. **Closing CTA + Footer** (form server action included).
10. **Integration and QA** (one agent): section rhythm, theme pass, reduced-motion pass, keyboard pass, 390 px pass, Lighthouse, compare each section with its references.

Agents 4–9 can run in parallel once 1 is merged.

---

## 7. Needed from the business

Facts (from the copy deck's 26-item list, in priority order):
1. WhatsApp number for the CTA, bottom bar and selector fallback.
2. States on sale: two (Gujarat, Maharashtra) or four (+ Rajasthan, Madhya Pradesh); optional dealer count.
3. G15 Heatproof Adhesive and Nail Free Glue: on sale? details and sizes.
4. Basis of the anti-termite claim; waterproof grade (BWP / D3 or similar); "Korean technology" partner or formulation; G11 waterproof vs weatherproof; G3 "synthetic" wording; certifications; safety claims.
5. Founding year of the group and launch year of Greenline Bond; depth of the surfaces business to name.
6. Film contents and length; whether it shows the plant.
7. Enquiry routing (who receives the form), reply time, buyer-to-dealer routing, a privacy page.
8. Legal name and trademark owner for the footer; keep info@greenlinedecor.com or a greenlinebond address.
9. Hindi how-to text; approval of the Devanagari tagline spelling "चलो जोड़े मजबूती से".
10. Ambassador image rights for this site (his photograph is in the hero; confirm before launch).
11. A fresh news post for launch.

Assets:
1. Photography as listed in 2.9 (tubs, material macros, plant, application steps, film poster).
2. Physical samples of the group's own ply, veneer and laminate for texture scans (for the WebGL boards and the macros).
3. Logo master files (the SVG is usable; a confirmation that its six colours are correct).
4. The film file at source quality (for a poster frame and a silent 6 s loop).
