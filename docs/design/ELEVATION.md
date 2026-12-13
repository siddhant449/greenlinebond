# Elevation pass: from correct to remarkable

The project lead reviewed the built page at 1840 px wide and said: the side padding was unnecessary (fixed: full-width container, equal 16–32 px margins), the sections other than the hero are "too generic and basic", and of the product range: "This section can be so beautifully designed." The current state is captured in docs/design/review-v1-sheet.jpg (open it).

## Diagnosis (what makes it generic)

1. Scale: almost everything is set at h2 or smaller in wide empty paper fields. No section has a type or image moment at the scale of the award references (Sweet Tape sets single words at ~20vw; Becane and Bucks put giant product codes and products edge to edge; Lando and Kōzōwood fill the screen with one statement). The hero has drama; nothing after it does.
2. Imagery: no material or product imagery at size. Tubs are 420 px renders shown small; story "swatches" are grey squares; benefits and numbers are text only; how-to-use is a grey box. The award winners carry 40–70% of each screen with image, object or colour field.
3. Sameness: every section is label row + h2 + small body + hairlines on paper. Rhythm never changes: no full-bleed colour fields, no split screens, no horizontal moments, no overlapping layers.
4. Empty space without purpose: large paper areas that hold nothing (statement, story, range intro, selector top, news top, market).
5. Products lack presence: the product module should be the most beautiful part of the page; now it is the weakest.

## Rules for the pass

- Stay inside the decided system (palette, type, motion spec, quality bar in CLAUDE.md). Elevation means scale, composition, imagery, layering and rhythm, not new colours, new fonts or new motion vocabulary. Never cartoony, never over-lit; gold only as light.
- Rely on references, not invention: for every section, open the reference shots and filmstrips direction.md cites, plus the strongest award shots (docs/reference/awwwards/shots/, docs/reference/motion/shots/, docs/reference/sections/), and copy their composition precisely: grid, scale ratios, image-to-text ratio, how type and object overlap, how the section enters. Name in your reply what you took from where.
- Every section needs one "moment": a composition someone would screenshot. Use full width (the container is now edge to edge with slim margins); use full-bleed where the reference does.
- Mix grounds and density: not every section on paper. Use the stage (dark), the green band, lid-colour fields inside the product module, and full-bleed imagery to make the scroll alternate, as 17 of 21 award winners do.
- Use the new imagery as it lands:
  - public/media/products/: studio 3D renders of all four tubs (2400 px transparent stills, front, top, group shot, short loops), being made now.
  - public/media/macro/: macro material stills from the 3D scene (ply edge, glue bead, squeeze-out, veneer faces, the joint, the five how-to steps), being made now.
  Until a file exists, lay out with the current asset at the intended size and a TODO; check the folder again before you finish.
- Phones: the moment must survive at 390 px (often as a different composition, not a shrunk one).
- Verify as in docs/design/SECTION-BRIEF.md (lint, tsc, console.mjs, captures at 1840 and 390 in both themes, and compare your captures side by side with the reference shots you copied). Do not run npm run build.

## Correction (lead, 2026-12-12): prefdigihub = background gradients ONLY

"I never told you to exactly copy pref digi hub, just take background. The older hero 3D section was good."
- From prefdigihub take only the background gradient treatments (deep base + large soft glows, faint dot grid, soft directional light): utilities `bg-grad-*`, `dot-grid`, `grad-drift`.
- Do NOT clone its look: no hero card, no pill-nav copy, no illustrative UI float cards in its style, no case-study panel, no process-section or footer copy. Inset rounded panels and FloatCard are opt-in tools, not defaults; full-bleed stays the default.
- The hero stays the earlier full-bleed 3D seam stage (restored).
- Layout and component sources are the Awwwards layout library (docs/reference/awwwards-layouts/), fancycomponents.dev and ThreeUI (docs/reference/components-v2/README.md).
- Still valid from the second review: raise contrast and vibrancy (colour v2), real assets and liveliness in sections, a real dark theme.

The section below is kept for history; where it conflicts with this correction, this correction wins.

## System v2 (lead's second review, after seeing the built How-to section)

The lead said: the sections lack assets and liveliness; colour contrast is dull overall; in dark mode the hero does not change; layouts are weak. They named one reference to follow for layout, component sizing and background gradients: https://prefdigihub-v2.vercel.app/ (captured in docs/reference/prefdigihub/: shots/hero-light.jpg, band-gradient.jpg, sheet-light.jpg, sheet-dark.jpg, f*.jpg frames; recording raw/motion/pdh.mp4 and pdh-motion.json). Open those before designing. What to take from it (measured at 1840 px wide):

1. Panels: coloured sections are inset rounded panels, 16 px from the viewport edges, radius ~28 px (the hero card, dark bands, case-study cards). Paper sections stay full-bleed. Content inside sits on a wider margin: ~116 px at 1840 (about 6vw), equal left and right. Shared utilities for this come from the foundation v2 agent: `panel` (inset + radius + overflow clip) and `--margin` revised to ~6vw (16 px on phones).
2. Gradient grounds instead of flat fills: a deep brand colour with large soft radial glows of a lighter tint (their navy #0b1f4a with blurred lighter-blue clouds), a faint dot-grid texture on dark bands, and a soft directional light from the top right. For us: deep green (#0d3320 → #1f5233) with emerald glows (#2e7a4d / #3f9a63) and a hint of warm gold light, provided as tokens/utilities `bg-grad-green`, `bg-grad-stage`, `dot-grid`.
3. A bright highlight colour on dark: the second line of their hero headline is light cyan on navy. For us: a light mint (`--highlight`, around #bfe8cc) for highlighted phrases on green/dark, alongside the gold-light gradient. Contrast must be high; nothing grey-on-grey.
4. Liveliness through illustrative UI cards: white (light) / elevated (dark) rounded cards (radius ~20 px, soft shadow) floating over the gradient panels, showing live-looking product facts (their "Your logistics company · 128 enquiries · +38%" card with a list of incoming queries). For us: a bond-timer card (G9 · bond forms 2–3 h, a progress line ticking), a dealer-enquiry card, a "you are bonding: laminate → G9" card, spec cards. Label them honestly ("Illustrative"), no invented testimonials or numbers. Primitive `FloatCard` from the foundation v2 agent.
5. Sizing: their hero headline is ~96 px on 1840, section headlines ~60 px, body 18–20 px, pill buttons 52 px tall. List rows (numbered services) are full-width with a hairline, number, title with italic second word, description, and a round + button. Our serif can be scaled up to match these sizes.
6. Dark mode is a real theme change: page grounds go to a deep night tone, panels get brighter gradients so they pop, cards become elevated dark. The hero must visibly change between themes (light: a brighter emerald studio panel; dark: a deep night-green stage), and the WebGL ground and light follow the theme.
7. Rounded corners are now allowed (this overrides the old "no rounded cards" rule in CLAUDE.md): panels ~28 px, cards ~20 px, media inside cards ~16 px, buttons and chips pill.
