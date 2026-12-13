# Awwwards layout library: brief for research agents

The project lead asked: "Please research awwwards heavily for design that we can copy and also layouts." Earlier research (docs/reference/awwwards/README.md, 21 winners) chose sites; this pass builds a deep, section-level LAYOUT LIBRARY we can copy directly: for each kind of section on our page, the best award-winning compositions, captured, cropped and measured precisely enough to rebuild.

Our page and its sections: docs/design/direction.md section 4 (hero + 3D stage, statement, story, product range, material selector, benefits, numbers, film, how to use, market map, news, closing CTA + dealer form, footer). Brand: Greenline Bond wood adhesives (docs/reference/BRIEF.md). System v2 and the lead's taste: docs/design/ELEVATION.md (read the "System v2" section; the lead pointed to https://prefdigihub-v2.vercel.app/ for layout, sizing and gradient panels; captures in docs/reference/prefdigihub/). The lead's dislikes so far: generic, basic, dull contrast, lack of assets and liveliness, big empty padding, cartoony or over-lit 3D.

## How to find sites on Awwwards
- Listing pages: https://www.awwwards.com/websites/ with filters such as /websites/sites_of_the_day/, /websites/<category>/ and tag pages; ?page=N. Winner pages /sites/<slug>/ show score, palette, tags and the live URL. Use curl with `-A "Mozilla/5.0"` (a full Chrome UA gets 403) or scripts/research/capture.mjs on listing pages. Respect robots.txt: do not fetch /elements/ or colour-filter (`?` colour) URLs.
- Favour 2025–2026 Sites of the Day, Developer Award and Honorable Mentions; include older Site of the Month/Year only if the layout is still current.
- Skip sites already studied in docs/reference/awwwards/README.md unless your category needs them again; if reused, capture only the section you need.

## How to capture (no Playwright MCP / browser MCP tools)
- `node scripts/research/capture.mjs <url> --out docs/reference/awwwards-layouts/<lane>/raw/<slug> --name <slug> --size 1840x1000 --every 0.9 --max 30` (plus `--mobile` for your best picks, `--dark` where the site has a dark theme).
- For motion: `node scripts/research/motion.mjs <url> --out docs/reference/awwwards-layouts/<lane>/raw/<slug>/motion --name <slug>`.
- Three captures can run at once across all agents; a run may wait for a slot. Run one at a time; allow up to 25 minutes per command.
- Crop the exact section you are cataloguing from the full-page capture into docs/reference/awwwards-layouts/<lane>/shots/<slug>-<section>.jpg (use sharp; keep them ≤1600 px wide). Crops are what the build agents will copy, so crop tightly and keep enough of the surrounding edges to show margins and panel insets.
- Measure from the page, not by eye, where possible: a small playwright-core script (system Chrome /opt/google/chrome/chrome) can read computed sizes, grid columns, gaps, radii, font sizes, colours and gradients of the section's elements. Save measurements as JSON beside the crop.

## What to write
docs/reference/awwwards-layouts/<lane>/README.md:
- For each pattern (aim for 8–15 strong patterns per lane, from at least 12 different sites): name, site + Awwwards award/date + live URL, crop file(s), what it is in two lines, measured spec (viewport, grid/columns, margins, panel inset and radius, type sizes and weights, image-to-text ratio, colours and gradients, spacing), motion (from motion.mjs if recorded: entrance, scroll, hover, easing and duration), phone version, and "Use for Greenline": which of our sections, what exactly to copy, and what to swap (our fonts, palette, content).
- End with your top 3 recommendations per Greenline section in your lane, ranked, and a contact sheet docs/reference/awwwards-layouts/<lane>/shots/_sheet.jpg (scripts/research/sheet.mjs).
Reply with the ranked recommendations per section with crop paths, and anything that could not be captured.
