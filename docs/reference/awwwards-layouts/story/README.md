# Story lane: layouts for the narrative middle of the page

Lane brief: `docs/reference/awwwards-layouts/BRIEF.md`. Our sections in this lane (direction.md section 4): **2 Statement, 3 Story, 6 Benefits, 7 Numbers, 8 Film, 9 How to use.**

Every pattern below is a section from a recent Awwwards Site of the Day, captured at **1840 x 1000** (the width System v2 is specified at) with `scripts/research/capture.mjs`, cropped into `shots/`, and measured from the live DOM with a playwright-core script that reads computed styles (font, size, line height, tracking, colour, grid tracks, gaps, radii, transforms, sticky offsets). Measurements sit beside each crop as `shots/<crop>.json` (pixel values at 1840 px; divide by 18.4 for vw). Where the DOM could not be read (site returned 502, or was too slow), values were measured from the 1840 px frame pixels and are marked *(px)*. Colours marked *(px)* were sampled from the frame.

Raw frames: `raw/<site>/` (sheet in `raw/<site>/<site>-sheet.jpg`). Four sites were captured by the closing lane at the same size and are reused from `../closing/raw/` (Enerblock, Caeli Energie, Jonite, Breakthrough Energy). Motion recordings: `raw/<site>/motion/` (`<site>.mp4`, `-scroll-NN.jpg` filmstrips, `-motion.json`).

Our system to swap in (CLAUDE.md, ELEVATION.md System v2): margin 116 px at 1840 (`--margin` ~6vw), coloured sections as inset panels (16 px inset, radius 28), cards radius 20, media radius 16; `type-statement` 60, `type-h2` 72, `type-figure` 80, `type-h3` 32, `type-lede` 21, `type-body` 18, `type-label` 14 mono; Newsreader display (serif, italic = second voice), Geist text, Geist Mono labels; paper `#F8F7F2`, ink `#0F1410`, read green `#1A6B3E`, band gradient `#0D3320 → #1F5233`, mint highlight `#BFE8CC`, gold only as light. Motion: five signature moves only; only the hero and the statement pin.

## 0. Sites in this lane

| Site | Live URL | Awwwards | Award | Score (dev) | Sector | Used for |
|---|---|---|---|---|---|---|
| ICOMAT | https://www.icomat.co.uk/ | /sites/icomat | Site of the Day, 9 Apr 2026; Developer Award | 7.56 (7.60) | Composite parts manufacturer | Statement, Benefits, How to use, Film |
| Relats | https://toptier.relats.com/ | /sites/relats | Site of the Day, 21 Oct 2025; Developer Award | 7.46 (7.50) | Industrial textile / insulation manufacturer | Numbers, Benefits |
| Hut 8 | https://www.hut8.com/ | /sites/hut-8 | Site of the Day, 28 Oct 2025; Developer Award | 7.63 (7.47) | Energy infrastructure, B2B | Statement, How to use, Numbers |
| Enerblock | https://enerblock.net/en/ | /sites/enerblock | Site of the Day, 16 May 2026; Developer Award | 7.29 (7.46) | Industrialised building components | Story, How to use, Film |
| Caeli Energie | https://www.caeli-energie.com/ | /sites/caeli-energie | Site of the Day, 21 Sep 2025; Developer Award | 7.21 (7.00) | Cooling-module maker (deep green + cream) | Statement, Benefits |
| Jonite | https://www.jonite.com/ | /sites/jonite | Site of the Day, 11 Oct 2025; Developer Award | 7.19 (7.52) | Engineered-stone manufacturer | Story, Benefits |
| Nfinite | https://www.nfinitenano.com/ | /sites/nfinite | Site of the Day, 7 Feb 2026; Developer Award | 7.21 (7.26) | Barrier-coating (materials) maker | Statement, Numbers, Film, Benefits |
| Telkom-OT | https://www.telkom-ot.si/en/home | /sites/telkom-ot | Site of the Day, 16 Nov 2025; Developer Award | 7.17 (7.31) | Toolmaker (die-casting moulds) | Numbers, How to use |
| Polpharma Biologics (reused) | https://www.polpharmabiologics.com/ | /sites/polpharma-biologics | Site of the Day, 25 Nov 2026; Developer Award | 7.36 (7.48) | Manufacturer, deep green | Benefits (tabs), Numbers |
| Terminal Industries (reused) | https://terminal-industries.com | /sites/terminal-industries | Site of the Month, Sep 2025; Developer Award | 7.68 (7.89) | Industrial B2B | How to use |

<!-- SITES-MORE -->

---

## 1. Statement patterns

### S1. Word-scrub manifesto with a grey lead-in (ICOMAT)
- **Site**: ICOMAT, Site of the Day 9 Apr 2026, https://www.icomat.co.uk/
- **Crop**: `shots/icomat-statement-inkin.jpg` (+ `.json`)
- **What**: one long paragraph set full width at display size on near-black. It opens with a short grey label clause ("How we operate.") and the rest inks in word by word as you scroll, so the reader's position is the ink front.
- **Measured** (1840): section `#080808`, padding 0 21.75 px (the text runs edge to edge, 22 → 1770 px, 96% of the width); LayGrotesk 52.2 px / 51.15 px (line height 0.98), tracking -0.52 px (-0.01 em), colour `#CFD9E0` (a cool off-white, not pure white). Lead-in clause `rgba(248,248,248,0.44)`. Ghost words at opacity 0.20; the ink front is soft over about six words (measured opacities in one frame: 1, 0.9998, 0.9988, 0.9955, 0.9866, 0.9658, 0.9219, 0.8358, 0.676, 0.39, 0.2). Four lines, ~17 words per line. Flex column gap 29.4 px to the media row under it: two square media 887 x 887 (radius 10.9) whose images are scaled 1.3 and drift on scroll.
- **Motion**: scrubbed per word (opacity only, no movement), tied to scroll progress through the block; the media below parallax (image scale 1.3, translate on scroll). See `raw/icomat/motion/`.
- **Phone**: same paragraph at ~28 px, same ink scrub.
- **Use for Greenline**: Statement (2). Copy exactly: one paragraph, grey lead-in clause, word-level ink scrub with a soft front of ~6 words, opacity 0.20 → 1. Swap: Newsreader at `type-statement` (60) instead of 52 px grotesk, line height 1.05; our margins (116) not 22, columns 2–11; lead-in = the deck's first clause or the label "Why a line" in `--ink-2`; the italic phrase "the thin line of adhesive" inks last-but-one in `--brand-text` (our spec). Ink-in is one of our five moves, so this is a direct fit. Keep 0.20 as the ghost value on dark (we specify 18% light / 22% dark).

### S2. Pinned mission on deep green, statements swap (Caeli Energie)
- **Site**: Caeli Energie, Site of the Day 21 Sep 2025, https://www.caeli-energie.com/
- **Crop**: `shots/caeli-mission-statement.jpg` (+ `.json`). A cookie card covers the lower-left corner of the frame (not part of the design).
- **What**: a full-viewport pinned green panel with a small centred eyebrow ("NOTRE MISSION") and one huge centred statement; scrolling swaps the statement ("Fabriquer localement" → "Des solutions de rafraîchissement durables"), letters fading in left to right, with two faint concentric arcs drawn behind.
- **Measured**: panel `#002E1D`, 100vh, pinned; eyebrow Altform 400 15.3 px uppercase, tracking +2 px, `#F9F7E7`; statement Altform 900 108.6 / 108.6 px uppercase, tracking -2 px, `#F9F7E7`, centred, 3 lines max, ~1100 px wide; characters are separate spans with opacity 0 → 1 (left to right). The second statement shows a horizontal cream → sage gradient in the ink as it resolves. Two 1567 x 837 SVG arcs, 1 px, ~10% cream.
- **Motion**: pinned for the length of the mission list; each statement character-fades in (char stagger), the previous fades out; the panel itself shifts 16 px as it enters.
- **Phone**: same panel, statement at ~44 px.
- **Use for Greenline**: Statement (2) if we want the statement on green rather than paper; also the model for any "one sentence per screen" moment. Copy: the green panel, centred eyebrow, centred statement, thin arcs (for us: a single 1 px `--accent` line drawn once, our "line"). Swap: Caeli's 900 caps → Newsreader 300 sentence case at `type-statement`, ink `--band-ink`, highlight phrase in `--highlight` mint; the panel becomes our `SectionShell ground="band"` inset panel (16 px inset, radius 28) on `bg-grad-green`. Use word ink-in (our move) rather than per-character fades. Only the statement may pin, so this is allowed here and nowhere else.

### S3. Two-tone statement over film (Nfinite)
- **Site**: Nfinite, Site of the Day 7 Feb 2026, https://www.nfinitenano.com/
- **Crop**: `shots/nfinite-statement-over-film.jpg` (+ `.json`); companion `shots/nfinite-layers-statement.jpg` (117 px two-line offset statement over a particle field).
- **What**: a centred three-line statement over a full-bleed industrial film (paper on rollers); the first clause is full white, the second clause is the same size at 60% so the sentence reads as claim + consequence.
- **Measured**: text block 1505 px wide, x 167 (≈ 9% margin), 70.1 / 84.2 px (line height 1.2), tracking -2.1 px (-0.03 em), `#FFFAF6`; second clause in `<strong>` weight 500 at opacity 0.6. A 500 px linear gradient (transparent → 40% ink) under the text keeps contrast on the film. Layers statement: 116.9 / 133.2 px, line 1 at x 15, line 2 indented 66 px at 80% opacity.
- **Motion**: text fades up on entry; the film plays muted on loop.
- **Phone**: centred, ~30 px.
- **Use for Greenline**: Statement (2) alternative if we have plant footage; and the Film (8) title card. Copy the two-tone clause split (100% / 60%) and the bottom-up gradient scrim. Swap: Newsreader 300, the italic phrase as the second voice instead of a weight change; stage ground under the film.

### S4. Narrow centred manifesto on black with a progress-underline link (Hut 8)
- **Site**: Hut 8, Site of the Day 28 Oct 2025, https://www.hut8.com/
- **Crop**: `shots/hut8-statement-narrow.jpg`
- **What**: a five-line statement in a light grotesk, set in a centred column on black with lots of air, followed by a small "Learn More / Our Platform →" link whose underline carries a lime segment.
- **Measured** *(px)*: ground `#080808`; text column x 322 → 1390 (1068 px, columns 3–9 of 12), ~62 px font, line pitch 66 px (1.06), weight light, white; link label 13 px grey, link 17 px white bold, underline 1 px grey 243 px long with a 49 px lime segment `#BCF01F` at its right end.
- **Motion**: lines rise in (mask) on entry; the lime underline segment slides on hover.
- **Use for Greenline**: Statement (2) on dark/night theme, and the "Our story" link under Story (3). Copy: the narrow centred column (columns 3–9), line height 1.06, and the underline with a short accent segment (for us: a gold-light segment, gold only as light). Swap: Newsreader 300 at 60 px.

### S5. Wipe-bar headline beside a blueprint drawing (Enerblock)
- **Site**: Enerblock, Site of the Day 16 May 2026, https://enerblock.net/en/
- **Crop**: `shots/enerblock-statement-axonometric.jpg` (+ `.json`)
- **What**: half-and-half on black: left, a three-line statement in the accent colour with a small grey paragraph at the bottom; right, a sticky canvas that draws the product as a red line axonometric, captioned by a technical title block ("STANDARD FLOOR PLAN AND AXONOMETRICS / DRAWING NO. 158.01.00 / SCALE 1/100").
- **Measured**: 12-col grid, columns 125.66 px, gutter 25.56, margin 26; headline Neue Corp 500 66.4 / 61.5 px (line height 0.93), tracking -0.66 px, `#FF5949`, 786 px wide; each line has a solid bar of the same size in the accent colour that translates off to the right (`matrix(... 793.7, 0)`) to reveal the line; paragraph 23 / 28.75 px `#9F9D A0`, 403 px wide, bottom-aligned; right half `#0B0B10`, 2500 px tall with the canvas sticky (top 0); the title block is a 493 x 128 bordered table, 1 px accent at 60%, mono-ish 600 16 px uppercase rows of 43 px.
- **Motion**: line-by-line bar wipe (bar slides off right), the drawing scrubs from plan to axonometric as you scroll past.
- **Use for Greenline**: Statement or Story when we want a technical drawing: our joint drawn as a line section (board / bead / board) with a title block "SECTION A–A · G9 BOND LINE · SCALE 1:1". Copy: half-split, sticky drawing, title block, paragraph bottom-left. Swap the red for `--accent` line on stage ground; replace the bar wipe with our mask rise.

---

## 2. Story patterns (about / origin with imagery)

### ST1. Split story: full-height photo left, headline and two cards right (Enerblock)
- **Site**: Enerblock, https://enerblock.net/en/
- **Crop**: `shots/enerblock-story-split.jpg` (+ `.json`); the film above it: `shots/enerblock-film-typed-caption.jpg`
- **What**: the page's about block. Left half: one tall photograph (crew fixing a panel) on a visible grid with coordinate labels ("X: 908 / Y: 1036"). Right half: a three-line headline at the top, a short two-line lede in the middle, and two equal bordered cards at the bottom ("APPROACH ■" / "COMPANY ■", a paragraph each and a "Learn more →" split button).
- **Measured**: 12-col grid (125.66 / 25.56 / 26 margin), section 1036 px tall; image column x 26 → 848 (822 px, columns 1–6), image scaled 1.19 with parallax; right column x 933 → 1815; headline Neue Corp 500 66.4 / 61.5 px `#0C0B11` (three lines, each wiped in by a black bar); lede 30.7 / 36.8 px at y 664; cards 427 px wide each, 1 px `#0C0B11` borders top and left, card title 600 23 px uppercase with an 8 px square marker, body 23 / 28.75 px, button 307 x 51 bordered with a separate 50 px arrow cell. Ground `#F0EFEB`.
- **Motion**: headline lines bar-wipe in, image scales 1.19 → 1 as it scrolls, coordinate labels count.
- **Phone**: stacked: image, headline, lede, cards one per row.
- **Use for Greenline**: Story (3), the strongest direct template. Left: our commissioned macro of a glue line in ply (or the plant). Right: "The part *between* the parts." (h2 72), the 46-word body as the lede, and three cards instead of two: `01 Handcraft`, `02 Plywood, veneer, laminate`, `03 Adhesive` (our spec's three phrases), each with a mono index and one line. Swap Neue Corp for Newsreader, black borders for `--hairline`, the square marker for a 6 px `--accent` dot, radius 0 (paper section).

### ST2. Bottom-aligned photo row over a giant headline (Jonite)
- **Site**: Jonite, Site of the Day 11 Oct 2025, https://www.jonite.com/
- **Crop**: `shots/jonite-made-to-matter.jpg` (+ `.json`)
- **What**: four product/material photographs of different heights and widths sitting on a common baseline, then one giant two-word-gap headline ("Made  to  matter") with a four-line lede at the right edge.
- **Measured**: 12-col grid (120.1 / 30.67 gutter / 30.67 margin); photos 494 x 654, 232 x 323, 568 x 705, 319 x 506, all bottom-aligned at the same y, images scaled 1.2 inside (parallax); headline PP Neue Montreal 400 191.7 / 230 px `#0E0E0E`, words split into spans with wide word gaps (~80 px); lede 25.6 / 33.2 px, 319 px wide, in columns 10–12, top-aligned with the headline's x-height; ground `#E6E7E9` *(px)*.
- **Motion**: photos parallax at different rates; headline words rise.
- **Use for Greenline**: Story (3) header, or the bridge from Statement to Story: a row of four material close-ups (raw veneer, laminate edge, ply core, a bead of G9) bottom-aligned, over "The part *between* the parts." at display size. Swap to Newsreader 300 at `type-display` (112), keep the bottom alignment and the uneven widths; media radius 16 in v2.

### ST3. Others vs us table under a business-model statement (ICOMAT)
- **Site**: ICOMAT, https://www.icomat.co.uk/
- **Crop**: `shots/icomat-compare-table.jpg` (+ `.json`)
- **What**: "We don't sell machines. We unlock a new way to build." headline top-left, two text columns (what we do / what it means for clients, each point a bold title plus a 50% grey sentence), then a two-column comparison: "OTHERS" header pill in dark grey vs "THE ICOMAT WAY" in white, three rows each.
- **Measured**: ground `#080808`, padding-top 206.6 px, margin 21.75; h2 52.2 / 51.15 px; body 19.6 / 20.2 px `#CFD9E0`, secondary at opacity 0.5; columns start at x 628 and x 1234 (606 px pitch, i.e. a 3-column 584 + 22 grid with the headline in column 1); header pills 584 x 52, radius 10, padding 19.6 / 21.7, Akkurat Mono 13 px uppercase +0.26 px; "Others" pill `rgba(241,241,241,0.11)` text at 50%; "ICOMAT way" pill `#F8F8F8` text `#080808`; rows 64 px pitch with 1 px hairline, other-side text at 50%.
- **Use for Greenline**: Benefits (6) or Story (3): "Other adhesives / Greenline" with three rows: "Ordinary white glue softens when wet / Holds when wet (G6, G9)", "Clamp overnight / Bond forms in 2–3 h (G9)", "Termites / Termites leave it alone" (copy only from the deck; the left column must not name rivals). Copy the pill headers and 64 px rows exactly; swap to our type and the band panel.

<!-- STORY-MORE -->

---

## 3. Benefits patterns (feature grids, tabbed panels)

### B1. Two rounded panels: rolling word tabs + photo with a glass caption (Relats)
- **Site**: Relats, Site of the Day 21 Oct 2025, https://toptier.relats.com/
- **Crop**: `shots/relats-industries-tabs.jpg`
- **What**: on a dark ground, a light left panel lists the topics as a vertical rolling word wheel (previous and next in grey, active in black, centred) with a mono tab row along its foot; the right panel is a large photo for the active topic with a frosted dark caption card (icon + one sentence) in its lower right.
- **Measured** *(px; the live site returned 502 to the measuring script)*: ground `#1D1D1D`; panels top 136, height 800; left panel x 51 → 770 (719 px, 39%), `#E9E4DE`, radius ~24; right panel x 796 → 1789 (993 px, 54%), radius ~24; gap 26; mono label "OTHER INDUSTRIES" 14 px `#9C9791` centred 65 px from the top; word wheel 40 px, active `#1D1D1D`, neighbours ~35% (`#C4BFB9`), 64 px pitch; tab row 13 px mono uppercase, 25 px gaps, 44 px from the panel foot, active in black; caption card 464 x 241, radius ~20, frosted `rgba(45,45,43,0.8)` with blur, icon 24 px, sentence 22 / 33 px white.
- **Motion**: the word wheel rolls vertically to the next topic as you scroll (or on tab click), the photo cross-fades, the caption card swaps.
- **Phone**: panels stack (word wheel above, photo below).
- **Use for Greenline**: Benefits (6), first choice. Three topics: "Holds when wet.", "Full strength in 24.", "Termites leave it alone." Left panel: the three headlines as the word wheel (Newsreader 400 32–48 px, inactive in `--band-ink-2`), mono tabs "WATER · TIME · TERMITES"; right panel: commissioned macro (water bead on veneer / clamp and clock / termite-free edge) with a FloatCard-style caption: the panel sentence plus "G6 · G9" as text. Put both panels on the band (green gradient, 16 px inset, radius 28) with the left panel in `--card` (white in light) so it reads as a card on green. The scrubbed roll becomes a played-once cross-fade on tab change plus our hover-dims-others rule.

### B2. 3 x 2 card grid with a dark lead card and dotted icons (ICOMAT)
- **Site**: ICOMAT, https://www.icomat.co.uk/
- **Crop**: `shots/icomat-benefits-grid.jpg` (+ `.json`)
- **What**: a centred two-line statement ("Unlocking radically more efficient structures.") then a 3 x 2 grid of flat grey cards; the first card is black and carries the section title ("A new way to Build / What sets ICOMAT apart / Learn more →"); the other five each have a dotted line icon top-left and a bold title + grey sentence bottom-left.
- **Measured**: ground `#F8F8F8`; statement 80.5 / 77.2 px, tracking -1.2 px, `#080808`, centred, the last word at a lighter ink; section padding 326 px top and bottom (too much for us; use 128); cards 584 x 247 (ratio 2.36), radius 10.9, gap 21.75, padding 27.2 / 23.9 / 20.7; card `#F1F1F1`, lead card `#080808`; title 19.6 / 20.2 px `#282728`, sentence `rgba(8,8,8,0.41)` with 87 px right padding; icons 54 px dotted outline SVG; below the grid two 887 px-wide media cards with a frosted pill label ("MANIFESTO", "INDUSTRIES").
- **Motion**: cards rise with stagger; the icons draw their dots.
- **Use for Greenline**: Benefits (6) alternative, or the paper version of B1. With our three benefits plus three particulars (bond time, pack sizes, waterproof grade) it fills 3 x 2; the lead card becomes the band-green card with "Water, deadlines, *termites*." Swap: radius 20, card fill `--surface`, icons as thin-line drawings in `--brand-text`, titles Newsreader 400 32 px.

### B3. Icon property strip with mono labels and vertical hairlines (Jonite)
- **Site**: Jonite, https://www.jonite.com/
- **Crop**: `shots/jonite-property-icons.jpg` (+ `.json`)
- **What**: "● WHY JONITE?" label, a 41 px statement and a grey paragraph, then a full-bleed row of tall cells, each with one solid pictogram and a mono caps label (SLIP RESISTANT / HEAT RESISTANT / RUST RESISTANT / CORROSION PROOF / FIRE-RATED …), divided by 1 px vertical hairlines; the row drifts sideways as a slow marquee.
- **Measured**: label Silka Mono 15.3 px uppercase with a 12 px dot; statement PP Neue Montreal 40.9 / 49.1 px, 874 px wide; paragraph 20.4 / 30.7 px at 60% ink, 679 px wide; cells 383 x 414 (4.8 per 1840 viewport), 1 px `rgba(13,13,13,0.2)` dividers; pictograms 82 x 82 solid black; label Silka Mono 15.3 px uppercase, 23 px under the icon.
- **Use for Greenline**: Benefits (6) on paper, or a "particulars" strip under B1: WATERPROOF · BOND IN 2–3 H · ANTI-TERMITE · 800 G–60 KG · LOW VOC (only claims the deck confirms). Copy the tall cells, hairlines and mono labels; make it static (no marquee) with our rule draw on the dividers. Pictograms drawn in one weight in `--ink`.

### B4. X-ray product with an icon list where the active item stays lit (Relats)
- **Site**: Relats, https://toptier.relats.com/
- **Crop**: `shots/relats-xray-benefit-list.jpg`
- **What**: a translucent x-ray render of a truck engine fills the right; one sleeve is drawn in solid orange through it; on the left a mono label ("TOP TIER SOLUTIONS FOR:") over eight list items, each an icon tile plus a 44 px title; items below the active one fade out progressively.
- **Measured** *(px)*: ground gradient `#C2C1BF` → `#B6B1AE`; label 14 px mono white at y 160; icon tiles 76 x 76, radius ~12, frosted white 15%; titles ~44 px white, 89 px pitch; fade: items 6–8 at ~30%, 18%, 10%.
- **Use for Greenline**: Benefits (6) or How to use (9) if the WebGL stage can render a carcass in x-ray with the glue line lit (the hero's boards reused): list "Edge banding / Laminate on ply / Veneer on MDF / Joinery" with the line lit in the matching place. Our v2 lighting rule (restrained, one key) suits an x-ray. Swap the orange to the gold-light line (gold only as light).

### B5. Orbit carousel: one benefit at a time inside two dotted ellipses (Nfinite)
- **Site**: Nfinite, https://www.nfinitenano.com/
- **Crop**: `shots/nfinite-orbit-benefits.jpg`
- **What**: two thin dotted ellipses (one wide, one circle) with small arrowheads travelling on them; in the centre a single benefit (icon, 2-line title, 4-line sentence); scrolling advances to the next benefit as the arrows travel.
- **Measured** *(px)*: ground `#FFFAF7`; wide ellipse 1652 x 612, circle 612 x 612, 1 px dotted `#111`; arrowheads 14 px; icon 34 px; title ~26 px centred; sentence 16 / 23 px grey, 380 px wide.
- **Use for Greenline**: a quieter Benefits variant (three benefits = three stops), or Story's "where all the others meet" idea (the line as an orbit). Lower priority: the motion is invented (not one of our five moves).

<!-- BENEFITS-MORE -->

---

## 4. Numbers patterns

### N1. One giant figure counting up over an aerial film (Relats)
- **Site**: Relats, https://toptier.relats.com/
- **Crops**: `shots/relats-numbers-count-start.jpg` (start: "1,000,000", small, lower left) → `shots/relats-numbers-over-film.jpg` (end: "150,000,000", centred)
- **What**: full-bleed aerial film of a road through forest; a three-line lock-up "Relats produces / 150,000,000 / meters of sleeving per year" centred over it. As you scroll the figure counts up and grows from the lower left to the centre.
- **Measured** *(px)*: frame 1840 x 1000 full bleed; line 1 ~44 px white at y 365; figure ~220 px font (cap height 160 px), tight tracking, 1120 px wide (61% of the viewport), white; unit line ~44 px; no scrim (the film is mid-dark); header pill floats over it.
- **Motion**: scrubbed count (1,000,000 → 150,000,000) with scale ~0.55 → 1 and a move to centre over about one viewport of scroll.
- **Use for Greenline**: Numbers (7) and Film (8) together: "51 tons a day" over the plant film or an aerial of the plant, the figure counting 0 → 51 with NumberFlow (played once, 1.2 s `ease.settle`; we do not scrub counters). Swap: Newsreader 300 lining figures at ~200 px (above `type-figure`, as a one-off display figure), label lines Geist 21 px, stage ground, a 40% bottom scrim (from S3) for contrast.

### N2. Bento of figures and photos (Telkom-OT)
- **Site**: Telkom-OT, Site of the Day 16 Nov 2025, https://www.telkom-ot.si/en/home
- **Crop**: `shots/telkom-numbers-bento.jpg`
- **What**: an intro block (paragraph + "LEARN MORE" button) on the left third; on the right a 2 x 3 bento where figure tiles and photo tiles alternate: "32 / Experienced team of professionals" on the accent tile, a machining photo, "Focused on development since / 2006", a workshop photo, "State-of-the-art equipment…" text tile, a dark tile with a sentence.
- **Measured** *(px)*: grid x 773 → 1799, two columns 440 / 586 px, rows 430 / 272 / 272 px, no gaps (tiles butt with 1 px hairlines); accent tile `#FF5A47`; dark tile `#1E1E1E`; paper `#D9D9D9`; figures in a mono display face ~170 px (cap 125), sentences 32 / 38 px; intro paragraph 19 px.
- **Use for Greenline**: Numbers (7), first choice for a paper section that still has assets: four figures (51 tons / 7,000 sq ft / 2–3 hours / 24 hours) alternating with plant photos. Swap: the accent tile becomes the band green (`bg-grad-green`, `--band-ink`), the dark tile stage; figures in Newsreader 300 lining at `type-figure` 80 (or 120 in the big tile), units in Geist at lede size; v2 radius 20 on the bento as one rounded block, hairlines between tiles.

### N3. Ruler counter: a scrubbed figure with a tick scale (Hut 8)
- **Site**: Hut 8, https://www.hut8.com/
- **Crops**: `shots/hut8-capacity-counter.jpg`, context `shots/hut8-impact-terrain-stats.jpg` ("Our Impact" over a dotted terrain with labelled pins)
- **What**: over a dotted 3D terrain with site pins labelled "205 MW / Vega", a bottom HUD: "As of May 6, 2026 / Capacity Under Mgmt." at the left, "MW 585" at the right, and a full-width ruler of ticks along the foot with a lime progress line and a pointer; the figure counts as the progress line advances.
- **Measured** *(px)*: label 13 px grey + 22 px black; figure ~48 px, unit 22 px; ruler y 940 → 966, x 24 → 1790, minor ticks every ~9 px, major every ~92 px, 1 px `#333`; progress line 1 px lime `#BCF01F`; pins 2–3 px black bars with 13 / 11 px labels.
- **Use for Greenline**: Numbers (7) detail: our bond-time figure as a ruler: "0 h … 24 h" ticks with marks at 2–3 h (G9 bond forms) and 24 h (full strength), the figure counting to the mark. This is also the honest visual for the How-to bond-time table. Swap lime for gold-light (thin line = light, allowed).

### N4. Stats column beside a 3D layer stack (Nfinite)
- **Site**: Nfinite, https://www.nfinitenano.com/
- **Crop**: `shots/nfinite-stats-beside-3d-layers.jpg` (+ `.json`)
- **What**: dark section; left column: legend chips ("● Metal precursor gas", "● Reactant gas"), a paragraph, then three figure/caption pairs (">1000x / Thinner than a human hair", "Open Air / …", "High speed roll-to-roll / …"); right half: two particle sheets stacked in 3D (the coating layers) in the two legend colours.
- **Measured**: ground `#10131A` *(px)*; column x 167, 517 px wide; chips 35 px tall, radius 4.7, 1 px border at 20%, 7 px dots `#8AB4FC` / `#CDFAAC`, label 12.9 px; paragraph 15.2 / 22.8 px at 80%; figures 32.7 px, tracking -0.98 px, white; captions 15.2 px at 80%; pairs on a 126 px pitch.
- **Use for Greenline**: Numbers (7) or Benefits (6) when the hero's WebGL boards can be reused: board / glue line / board as layers, legend chips "● Board ● G9 bond line", figures "2–3 h / bond forms", "24 h / full strength", "800 g–60 kg / pack sizes". Directly reuses the hero stage, so it costs little.

<!-- NUMBERS-MORE -->

---

## 5. Film patterns

### F1. Film that grows from a corner thumbnail to an inset frame (ICOMAT)
- **Site**: ICOMAT, https://www.icomat.co.uk/
- **Crop**: `shots/icomat-film-grow.jpg` (+ `.json`). The poster did not load in headless Chrome, so the frame shows black; the thumbnail state shows the poster.
- **What**: after the testimonials, a small film card (454 x 276, poster of a man holding a carbon sheet, play disc) sits bottom-right; scrolling grows it into a 1692 px-wide inset frame while the page behind fades to black; a small pill label "▶ ENGINEER WITHOUT LIMITS (2:35)" sits at the frame's top.
- **Measured**: thumbnail x 1364 → 1818, y 698 → 974, radius ~10; grown frame x 74 → 1766 (inset 74 px each side), radius 0 at full size; a fixed full-screen `#080808` layer goes opacity 0 → 1 as it grows; label pill Akkurat Mono 13 px uppercase, `rgba(255,255,255,0.11)` fill, radius 8, padding 14, scales 0.8 → 1, duration in parentheses at 70%.
- **Motion**: scrubbed scale/position of the film card from thumbnail to full; label fades and scales in at the end.
- **Use for Greenline**: Film (8), first choice. Our spec already wants the poster to grow into the dialog; this version does it on scroll instead of click. Copy: the corner thumbnail with the play disc, the grow to an inset frame (our panel inset 16 / radius 28 instead of 74 / 0), the mono pill "CORPORATE FILM · 03:12". Note: scrubbed scale is allowed (not a pin) if it runs over the section's own scroll; otherwise keep our click-to-grow dialog and use this only for the poster's entrance.

### F2. Full-bleed plant film with a centred statement (Nfinite)
- **Site**: Nfinite, https://www.nfinitenano.com/
- **Crop**: `shots/nfinite-plant-film.jpg`; same build as S3.
- **What**: a muted, blurred film of the paper plant fills the screen; centred four-line line "Our High Barrier Paper Manufacturing Plant, scaling sustainable packaging in North America".
- **Measured**: as S3 (70 / 84 px, -0.03 em, two-tone), full-bleed video, bottom scrim.
- **Use for Greenline**: Film (8): "51 tons a day looks like this." centred over the loop, "Play film" pill under it. Swap: stage ground panel (inset 16, radius 28) rather than full bleed.

### F3. Full-bleed factory film with a typed caption (Enerblock)
- **Site**: Enerblock, https://enerblock.net/en/
- **Crop**: `shots/enerblock-film-typed-caption.jpg` (+ `.json`)
- **What**: a 1840 x 823 factory film directly under the hero, with one uppercase caption typed out character by character at the left ("THE INDUSTRIALIZED AND DIGITAL SYSTEM…") ending in a block cursor.
- **Measured**: video 1840 x 1200 `object-fit: cover`, shown 823 px tall; caption Neue Corp 600 23 px uppercase, tracking 0.23 px, white, x 26, vertically centred; each character is its own element.
- **Use for Greenline**: Film (8) or the transition from hero to statement: plant film with a mono caption "51 TONS A DAY · PLANT, [CITY]". Typing is not one of our moves; use a mask rise on the caption instead.

<!-- FILM-MORE -->

---

## 6. How-to-use patterns (process, steps, media per step)

### H1. Layered process: one 3D scene, a step label that swaps (Hut 8)
- **Site**: Hut 8, https://www.hut8.com/
- **Crops**: `shots/hut8-layered-process-step1.jpg` (step 1 "Power"), `shots/hut8-layered-process.jpg` (step 2 "Digital Infrastructure")
- **What**: a white isometric world (power plant → data halls → compute) that the camera travels across as you scroll; at the left, vertically centred, an icon tile + divider + step name; bottom-left a small "Layer 2.0" index and a three-line description; data callouts ("205 MW / Total Capacity") float on the models.
- **Measured** *(px)*: ground white with a dot grid (`#DDD` 2 px dots, 28 px pitch); step label ~44 px black at x 108, y 500 (vertically centred); icon tile 42 x 42, radius 6, `#C8C9BE`; 1 px vertical divider between tile and label; index 15 px bold at x 110, y 869; description 16 / 19 px grey, ~300 px wide; callout 12 px bold with a 32 px round icon.
- **Motion**: camera dolly between scenes scrubbed by scroll; the step label cross-fades; the green line along the cables draws as you travel.
- **Use for Greenline**: How to use (9), first choice if the WebGL agent can extend the hero stage: Clean → Spread → Join → Press → Tape as five camera stops on the same boards, a step label at the left ("03 Join"), the index "Step 3 of 5" and the sentence bottom-left, a callout on the model ("Open time 10–15 min" only if the deck has it). Copy the layout exactly; swap the scene to our boards and the lime to `--accent`. Note: needs the section to be sticky for its length; that is sticky media (allowed), not a pin of the page, but confirm with the lead.

### H2. Sticky stacking numbered rows (Enerblock)
- **Site**: Enerblock, https://enerblock.net/en/
- **Crop**: `shots/enerblock-numbered-rows.jpg` (+ `.json`)
- **What**: each product/step is a full-width row (index "01 /" at the left, a portrait photo in columns 4–6, a small caps label + 51 px title + paragraph + button in columns 7–12). Rows are sticky and each sticks 74 px lower than the one before, so as you scroll the previous rows collapse into a stack of index tabs at the top.
- **Measured**: row 1840 x 554, `#F0EFEB`, 1 px top border `#9F9DA0`, `position: sticky; top: 80px` for row 1, `154.1px` for row 2 (+74 px per row); 12-col grid (125.66 / 25.56 / 26); index 600 23 px; image 402 x 502 at x 506; label 600 23 px uppercase; title 500 51.1 / 51.1 px, tracking -0.51 px, 662 px wide; paragraph 23 / 28.75 px; button 307 x 51, bordered, with a 50 px accent arrow cell `#FF5949`.
- **Motion**: no animation beyond sticky stacking; images scale slightly.
- **Use for Greenline**: How to use (9), first choice for a no-WebGL build: five rows Clean / Spread / Join / Press / Tape, each with its top-down step photo and sentence; the stacked tabs at the top double as the "Clean. Spread. Join. Press. Tape." headline we specify (the active verb in `--ink`, the stacked ones in `--ink-2`). It needs only `position: sticky`, so it obeys the no-pin rule. Swap: Newsreader for titles (h3 32 → 48), Geist Mono index, `--hairline` borders, rows on paper, the bond-time table after the fifth row.

### H3. Horizontal production line with dotted indices (ICOMAT)
- **Site**: ICOMAT, https://www.icomat.co.uk/
- **Crop**: `shots/icomat-process-horizontal.jpg` (+ `.json`)
- **What**: "End-to-end production" centred at the top; under it a horizontal track of seven 3:2 photo cards, each with a dotted-font index ("03"), a dot + dashed rule over the card, and a mono caption under it ("TOOLING PRODUCTION (METALLIC, COMPOSITE)"); vertical scroll moves the track sideways.
- **Measured**: block 1300 px tall, `position: sticky; top: -300px`; title 80.5 / 77.2 px, tracking -1.2 px, second word inking in (opacity 0.68 in the frame); cards 584 x 390 (3:2), radius 10.9, gap 22, image scaled 1.2; index Doto (dot-matrix variable font) 463 weight 32.6 px at `rgba(207,217,224,0.27)`; 5 px dot + 2 px dashed rule 571 px; caption Akkurat Mono 13 px uppercase +0.26 px.
- **Motion**: track translateX scrubbed by vertical scroll (horizontal scroll section); title words ink in.
- **Use for Greenline**: How to use (9) alternative, or a "From our plant" strip. The sideways track is a pin in effect (it holds the page while the track moves), which our rules reserve for the hero and statement, so use it only with the lead's say-so; otherwise copy the card anatomy (index + dot rule + 3:2 photo + mono caption) into a normal five-column row or H2.

### H4. Accordion list where the open row shows a photo (Telkom-OT)
- **Site**: Telkom-OT, https://www.telkom-ot.si/en/home
- **Crops**: `shots/telkom-machine-accordion.jpg` (list), `shots/telkom-machine-accordion-open.jpg` (open row)
- **What**: "Machine park" title over full-width rows (Turning, CNC Milling, Erosion EDM, …), each 64 px tall with a "+" at the right; the active row fills with the accent; when open, the row expands into a grey text half (mono machine list) and a photo half with prev / next arrows.
- **Measured** *(px)*: list inset 40 px; rows 113 px tall when closed at desktop, title ~40 px; active row `#FF5A47`; open panel 1758 x 636: text half 899 px `#D9D9D9`, mono 20 px uppercase list; photo half 859 x 572 plus a 64 px arrow bar.
- **Use for Greenline**: How to use (9) on phones (each step a row that opens to its photo), and an option for the bond-time table: one row per product (G3, G6, G9, G11) that opens to its timings. Swap the accent fill to `--surface` with an `--accent` left rule (our green is ground, not a fill for rows).

### H5. Sticky notched media while text inks in (Terminal Industries, reused)
- **Site**: Terminal Industries, Site of the Month Sep 2025, https://terminal-industries.com (captured at 1440 in the earlier pass)
- **Crop**: `shots/terminal-feature-inkin-notched-media.jpg` (copied from `../../awwwards/shots/`)
- **What**: a sticky dark media panel at the right with a notch cut into its left edge; on the left, a step title and a paragraph that inks in as you scroll; a small step index ("02") sits beside the text.
- **Measured** (1440 capture, scaled to 1840 ×1.28): media panel 695 → 888 px wide, radius ~12, notch 30 px deep; text column 420 → 540 px, 30 px font, ink-in from 20% grey.
- **Use for Greenline**: How to use (9): our specified layout (sticky photo left, five step rows right). It is already the direction; H2 is the stronger, more original take.

<!-- HOWTO-MORE -->

---

## 7. Ranked recommendations per Greenline section

<!-- RANKED -->

## 8. Not captured, or captured with gaps

<!-- GAPS -->
