# Palette brief (shared by the three proposal agents)

The project lead's instruction: the colour palette must be decided by research, not by one person's (or one model's) taste. So three proposals are made independently from the same evidence, each starting from a different lens, and a fourth step reconciles them. Agree where the evidence agrees; disagree only where the evidence is genuinely split, and say so.

## Evidence to read (all in this project)

- docs/reference/BRIEF.md: the brand and the goal.
- docs/live-audit/README.md: the logo (green #1F5233, gold #AB883A, charcoal #2B2A29, white), product lid colours (G3 orange #E88D28, G6 blue #327DC8, G9 black #0E0E0E, G11 gold #AB883A) and their tints.
- docs/reference/competitors/README.md: the colour ownership map of the adhesive category (who owns blue, red, yellow, orange; green is unowned; warm paper grounds; warm near-black darks).
- docs/reference/awwwards/README.md: palettes of 21 recent winners (dominant hue counts; deep green on 4, lime accents on 4; light vs dark grounds; no site offers two themes). Each winner's hex palette is in its table and raw/<site>/*-meta.json.
- docs/reference/trends/README.md: counted late-2026 colour findings (surfaces almost never pure white or black; common off-whites and near-blacks; one accent or none; green is live).
- docs/reference/type/README.md: the chosen type system (Newsreader light display serif, Geist, Geist Mono). Light serifs need enough contrast; note its guard about weight on dark.
- Screenshots in each folder's shots/ directory. Look at the ones that bear on colour.

## Fixed constraints

- The logo itself stays; its colours may be tweaked to fit the new palette (the SVG uses six CSS classes, so recolouring is easy). Say what you would recolour it to in each theme.
- Two themes: light and dark, both first-class, each with its own tuned values (not a mechanical inversion).
- Product colour-coding (orange, blue, black, gold lids) is real packaging and must stay recognisable in the product section, but it does not have to be the page palette.
- WCAG 2.2 AA: body text 4.5:1, large text and UI components 3:1, focus indicators visible in both themes. Compute the ratios; do not estimate them.
- Express values as hex and oklch.

## What each proposal must contain (write to docs/reference/colour/proposals/<lens>.md)

1. The lens and the evidence it leans on, with counts and citations.
2. The palette: for each theme, ground, raised surface, ink (primary text), secondary text, hairline/border, brand primary, accent (at most one, or none if the evidence says none), CTA fill and CTA text, focus ring, plus any section-inversion colour. Give a role, hex and oklch for each.
3. The product colours as they appear on this palette in each theme (adjusted if needed for contrast or harmony, and say why).
4. A contrast table for every text/background pair actually used.
5. A rendered swatch-and-specimen page: write a standalone HTML file at docs/reference/colour/proposals/<lens>.html that shows both themes side by side using the real fonts if available (docs/reference/type/specimens/ has OFL fonts and examples of loading them), with the hero headline "First the board. Now the bond.", a product card for G9, a numbers row, a button, a label, body text, and the recoloured logo (inline the SVG from docs/live-audit/assets/2024_08_Greenline-Bond_logo.svg with its class fills changed). Capture it with `node scripts/research/capture.mjs "file://<absolute path>" --out docs/reference/colour/raw/<lens> --frames 2 --full` and look at it. Fix anything that looks wrong before you finish.
6. Risks: where the palette could fail (category confusion, low contrast, muddy dark mode, product colours clashing).

Do not read the other proposals before finishing yours.
