# Trend scan: what is current in late 2026, and references for the middle of the page

Scan date: 11 December 2026. Sources: [curated.design](https://curated.design) and [recent.design](https://recent.design), the two galleries the project lead named. Everything cited was opened and looked at. Frames cited are in `shots/`; bulk captures, clips, contact sheets and the parsed gallery data are in `raw/` (not tracked).

## 1. What was looked at

| Set | Size | How it was read |
|---|---|---|
| A. curated.design, two newest listing pages (`/` and `/sites/page/2/`) | 71 sites | Hero thumbnails on contact sheets (`shots/scan-curated-newest-01..03.jpg`, more in `raw/sheets/`) |
| B. recent.design `/websites`, newest list | 20 sites | Hero thumbnails (`shots/scan-recent-design-newest-01.jpg`) plus each item page (category, style tags, libraries) |
| C. recent.design category lists (ecommerce, product, agency, technology) | 29 more | Thumbnails, plus 5 item pages. These lists mix in old work (the item pages checked say "4y ago" to "6y ago"), so they are used as the "dated" comparison, not as trend evidence |
| D. curated.design site pages for the 35 newest sites | 35 | Each page's extracted design system: theme, colour tokens with hex, typefaces by role, sizes, tracking, radii, motion note |
| E. curated.design Styles index, three newest pages | 72 entries (30 overlap with D) | Theme label and font list per site. With the 5 extra sites from D this makes a 77-site font sample |
| F. Full-scroll study | 20 sites | recent.design scroll recordings turned into stills (8), live captures with `capture.mjs` (9), curated.design preview clips (3) |
| H. One extra live capture | 1 site | Lilac Solutions, opened to confirm the section cards cited from it. Not part of the 20 counted in set F |
| G. curated.design Sections library, free cards only | 9 types x 16 cards = 144 | features, statistics, bento, catalog, works, reviews, faq, articles, contacts |

The 20 sites in set F: Icebug, Augen, Shopify Editions Winter '26, Shopify Design, Podium, Becane Paris, X Advertising, Interfere (recordings); Vendredi Society, Zero, Loaf, By Association Only, YOIN, Aonnoy Sengupta, Sphere, Clusia, Santal (captures; Santal partial); How Studio, Plnty, Utopia Tokyo (preview clips).

Two things about the sources that change how far the numbers can be trusted:

- **recent.design's newest list is not new.** 18 of its 20 newest items say "5mo ago" and 2 say "6mo ago", so its front page shows mid-2026. Late-2026 evidence therefore leans on curated.design, whose design notes are stamped "Written Dec 11, 2026".
- **The two galleries have different tastes.** curated.design's newest 35 are mostly software, AI tools and portfolios. recent.design's newest 20 lean to showcase work: ecommerce 5, portfolio 4, agency 3. Neither has many manufacturing or building-material sites. Where the two disagree (WebGL use, light versus dark) both figures are given.

## 2. Trend findings, counted

### 2.1 Light versus dark, and theme switches

| Sample | Dark | Light | Mixed | Note |
|---|---|---|---|---|
| curated.design, newest 35 (its own theme label) | 23 | 9 | 3 | Label describes the first screen |
| curated.design Styles index, newest 77 | 37 | 33 | 7 | |
| curated.design Styles library, all 1,138 entries | 354 (31%) | 638 (56%) | 146 (13%) | Counts shown on `/styles/` |
| recent.design, newest 20 (hero thumbnail) | 8 | 11 | 0 | 2 thumbnails did not load: Avara is counted dark from its item tag, dirt is left out |
| Full-scroll set, 20 sites | 8 | 8 | 4 | "Mixed" here means dark first screen, light body, or the reverse |

- The newest sites skew dark: 66% of curated.design's newest 35, against 31% of its whole library.
- A dark first screen often does not mean a dark page. 4 of the 20 sites scrolled open dark and continue light (Vendredi Society, Sphere, Clusia) or the reverse (Podium), and at least 9 of 20 flip between light and dark blocks at least once.
- **Theme switch offered: 11 of the 55 newest sites (20%).** Confirmed in markup or on screen: Planes, Jana, AskAiRank, ToDowl, Pendictive, Aonnoy Sengupta, Santal ("Invert color"), Incolume (curated.design); Harry Atkins, X Advertising, Icebug (recent.design). Icebug and X Advertising offer light, dark and system. This is a floor: a few home pages could not be read (section 6).
- Where the switch sits: header, right of the nav (Aonnoy, Jana, Planes, AskAiRank, ToDowl), or footer (Icebug, X Advertising). Santal pins it bottom left as a text button.

### 2.2 Colour

**Backgrounds are off-white or near-black, almost never pure.** First-listed surface token of the 35 newest curated.design sites:

| Surface | Sites | Hex values seen |
|---|---|---|
| Neutral near-black | 13 | `#0a0a0a` (4 sites), `#09090b` (2), `#0f0f0f` (2), `#111111`, `#171717`, `#1f1f1f`, `#070708`, `#08090d` |
| Tinted near-black (green, teal, blue, violet) | 5 | `#001713` Vendredi, `#080a08` Harish Reddy Gudi, `#070a0a` Authier, `#080a10` Jorge Martinez, `#0e0d16` AskAiRank |
| Warm near-black | 1 | `#0e0d0c` Aonnoy (Clusia's hero is `#1c130f`) |
| Pure black | 1 | `#000000` Jana |
| Cool or neutral off-white | 7 | `#fafafa` (2), `#fafaf8`, `#f8f8f8`, `#f0f0f0`, `#e4e4e7`, `#dceef9` |
| Warm off-white | 6 | `#f2efe8` Zero, `#f5f3ef` VS Goods, `#e9e5e2` Aren, `#f9f8f3` Sphere, `#f5f7f0` Clusia, `#eef0e2` Dappled |
| Pure white | 1 | `#ffffff` UX Folio |
| Mid-tone | 1 | `#2b2536` Imogen |

So 1 of 14 light surfaces is pure white and 1 of 20 dark surfaces is pure black.

**Accent hue.** Signature accent of each of the 35, assigned by hand from the brand and accent tokens on its site page:

| Accent | Sites | Examples with hex |
|---|---|---|
| Blue or indigo | 9 | Planes `#3080ff`, Jana `#0072f5`, Krea `#155dfc`, Subframe `#0096ff`, Aren `#0f60ff`, Plnty `#0082f1`, Askpalette `#0099ff`, VS Goods `#5c8afd`, AskAiRank `#4b4fe0` |
| Red or coral | 5 | Motion Grid `#ff2c2c`, Denis Turbin `#ff4040`, ToDowl `#ff6a73`, Pendictive `#c0392b`, Santal `#8f2424` |
| Orange, amber, peach | 4 | Aonnoy `#ff5b1f`, Pryzm `#fe6e00`, Incolume `#ffbc61`, Jorge Martinez `#e9b4a2` |
| Green | 4 | Resflow `#1db954`, Joel Meshak `#1a9e46`, Clusia `#386100` with `#c4ffbf`, Harish Reddy Gudi `#83ae69` |
| Acid yellow or lime | 4 | Zero `#f6ff00`, Vendredi `#f0ff3d`, UX Folio `#dcfa37`, Sphere `#99ff4b` |
| Violet | 3 | Inflight `#8b7cff`, MotionSites `#9a5cf0`, Imogen `#642bb4` |
| Pink | 3 | Meltkit `#fdd4f0`, Bridge `#ffc8d0`, TypeSafe `#f386a1` |
| Teal or mint | 1 | Authier `#69e6cc` |
| Sand or gold | 1 | Dappled `#e6c890` |
| None (monochrome) | 1 | By Association Only |

- Blue is the most common single hue (9 of 35), and it is the software default. Green, acid lime and mint together are also 9 of 35.
- **Green used as a surface or as the signature colour on a warm neutral: 5 of 35.** Vendredi Society (deep green `#002921` and `#001713`, acid yellow `#f0ff3d`, pale blue-grey `#e6efef` and `#c0d8d7`), Sphere (green-black panels `#1f231f`, lime `#99ff4b`, off-white `#f9f8f3`), Clusia (brown-black hero `#1c130f`, greens `#386100` and `#1d9d12`, mint `#c4ffbf`, off-white `#f5f7f0`), Harish Reddy Gudi (green-black `#080a08`, sage `#83ae69`), Dappled Studios (deep teal-green `#1c2b2e` and `#0c140b`, sand `#e6c890`). This matters for a brand whose own colours are deep green and gold: two of the five pair a dark green with a sand or gold tone or an acid yellow.
- One accent or none is the norm. In the 20 sites scrolled: one accent hue on a neutral page, 10 (Aonnoy orange, Zero yellow, Augen blue `#0071e3`, YOIN bronze `#b88d5c`, Santal red, Sphere lime, Clusia green, Interfere, Plnty, Utopia Tokyo); no accent at all, with colour coming only from photography, 7 (Icebug, Podium, Becane, X Advertising, Loaf, By Association Only, How Studio); several colours, 3 (Shopify Editions, Shopify Design, Vendredi).
- recent.design's colour tags on its newest 20: Dark 6, Gradient 3, Muted 2, Earthy 2, Pastel 2, Vibrant 2, Neon 1.

### 2.3 Typefaces

Families by number of sites using them (77-site sample, curated.design Styles index):

| Family | Sites | | Family | Sites |
|---|---|---|---|---|
| Inter | 21 | | ABC Diatype | 3 |
| Geist | 10 | | Die Grotesk | 2 |
| Suisse Intl | 7 | | Helvetica Now | 2 |
| DM Sans | 4 | | Denim | 2 |
| PP Neue Montreal | 3 | | PP Editorial New | 2 |
| Roobert | 3 | | Inter Tight | 2 |

Mono families: Geist Mono 5, Suisse Intl Mono 3, IBM Plex Mono 2, Fragment Mono 2, JetBrains Mono 2, generic `monospace` 4. Serifs each appear once or twice: Cambon, Orbikular, ITC Galliard, Fraunces, IBM Plex Serif, Instrument Serif, PP Editorial New, PP Cirka, PP Eiko, Signifier, Suisse Works, Untitled Serif, Sentient, Literata, Freight Big, Adobe Garamond.

Fonts measured in live captures: Aonnoy uses General Sans 300 with Commit Mono; Icebug uses Suisse Intl with Suisse Intl Mono; Vendredi uses Roobert with Orbikular; Sphere uses CoFo Gothic with Cambon; Clusia uses Die Grotesk with Vitruv Text; By Association Only uses Sohne with ITC Galliard; Augen uses PP Neue Montreal only; Zero uses Geist, Geist Mono and Geomanist; Loaf uses Circular only; YOIN uses Outfit with Cormorant Garamond.

**Split by class.** Display face of the 35 newest curated.design sites:

| Class | Sites | Notes |
|---|---|---|
| Grotesque or neo-grotesque sans | 15 | Inter, Suisse Intl, PP Neue Montreal, Die Grotesk, Helvetica, KMR Apparat, Bricolage Grotesque |
| Geometric-leaning sans | 10 | Geist (5), Roobert, General Sans, Poppins, Geomanist, Sprig Sans |
| Serif display | 7 | Cambon, Orbikular, ITC Galliard, Fraunces, IBM Plex Serif, STK Saga, one unidentified |
| Condensed or novelty display | 3 | Bebas Neue, Roboto Flex set condensed, a pixel face |

- **Mono accent: 15 of 35 newest (43%), 29 of the 77 (38%).** Used for small labels, numbering and metadata, never for headlines.
- **A serif somewhere on the page: 25 of 77 (32%).** In the 20 scrolled, 7 use a serif (By Association Only, Sphere, Vendredi, YOIN, Clusia, Interfere, Shopify Editions), and 3 of those use it mainly as an italic accent inside a sans headline (Clusia "assurance firm", Interfere "never breaks", Shopify Editions). Aonnoy gets the same effect with the italic of its one sans.
- **Variable fonts: at least 7 of 35 load one** (Geist, Inter, Bricolage Grotesque, Roboto Flex, Fraunces, Die Grotesk, ABC Monument Grotesk Widths). Use is quiet: in-between weights (Clusia sets headings at 420 and 440, Augen at 350) more than animated axes. Only MotionSites visibly plays with width.
- **Pairings across the 77:** one sans family only 30 (39%); sans with mono 20 (26%); sans with serif 17 (22%); sans, serif and mono 7 (9%); other 3. Class tallies are approximate to about three sites, because a few families are unidentified.

### 2.4 Type scale habits

- **Hero headline size is moderate.** Largest display size per site, newest 35: up to 40px, 5 sites; 41 to 56px, 12; 57 to 72px, 12; 73 to 128px, 5; above 128px, 1 (Santal, `clamp(128px, 20vw, 300px)`). So 24 of 35 sit between 41 and 72px.
- Measured at 1440px wide: Icebug 88px, Aonnoy 78px, Sphere 72px, Zero 68px, Loaf 52px, Clusia 52px, Vendredi 51px, By Association Only 40px, Augen 27px.
- **The giant type moved out of the hero.** Sites that keep a modest hero still use one oversized moment lower down: Vendredi a 130px uppercase serif section title, Augen a 140px word behind a product render, Interfere a faded wordmark across the footer, Santal a wordmark across the footer. 9 of the 20 scrolled have type at 120px or more somewhere.
- **Tight tracking is close to universal.** 34 of 35 set display type with negative tracking, 29 of 35 at -0.03em or tighter, and -0.04em is the most common value. Small labels go the other way, +0.12em to +0.24em (Authier, Dappled, Resflow, Harish Reddy Gudi).
- **Sentence case wins.** Hero headline case across the 35: sentence case 24, title case 4, uppercase 4, no headline on the first screen 3.
- Heroes above 72px are a minority (6 of 35) but not a dated one: Santal's 300px wordmark is among the strongest sites seen.
- **Lighter weights.** Of 12 hero headlines measured, 8 are weight 300 to 400 (Aonnoy 300, Sphere 300, YOIN 300, Augen 350, Vendredi, Loaf, Clusia, By Association Only 400). Bold heroes: Zero 700, Icebug, Shopify Design, Podium.
- Line height on display type is 1.0 to 1.1 (Aonnoy 1.0, Sphere 1.0, Icebug 0.9, Zero 1.05).

### 2.5 Layout habits (20 sites scrolled)

| Habit | Sites | Which |
|---|---|---|
| Pinned or sticky storytelling | 12 | Augen, Shopify Design, Podium, Vendredi, Zero, By Association Only, Santal, How Studio, Aonnoy, Sphere, Clusia (sticky step list), Shopify Editions (sticky index). X Advertising also keeps a sticky side nav |
| Visible hairlines, grid lines or boxed sections | 11 | Icebug, Shopify Design, Podium (dashed), Becane, X Advertising, Interfere, By Association Only, Santal, Aonnoy, Sphere, Utopia Tokyo |
| Sideways movement (carousel row, drag strip, pinned strip) | 10 | Icebug, Shopify Design, Podium, Becane, Vendredi, By Association Only, Loaf, Sphere, Plnty, X Advertising |
| Oversized type, 120px or more | 9 | See 2.4 |
| Bento or tile grid | 8 | Shopify Editions, Shopify Design, X Advertising, Vendredi, Zero, By Association Only, Aonnoy, Sphere |
| Sharp corners, 0 to 2px | 9 | Icebug, Podium, Becane, Loaf, By Association Only, Santal, How Studio, YOIN, Utopia Tokyo |
| Rounded cards, 8 to 24px | 11 | The rest |

- True scroll-driven horizontal sections are rare: 3 of 20 (By Association Only's case study strip, Shopify Design's cards, Podium's photo strip). The other 7 are ordinary carousels with arrows or drag.
- **Corners split by sector.** Button radius across the newest 35: full pill 16, small radius of 4 to 14px 14, sharp 5. In the 20 scrolled, the product, fashion and studio sites are sharp (9) and the software sites are rounded (11).
- recent.design's own tags on its newest 20: Minimal 14, Large Type 14, Clean 12, Editorial 10, Typographic 9, 3D 6, Big Background Image 4, Long Scrolling 4, Interactive 4.

### 2.6 Motion habits (20 sites scrolled)

| Habit | Sites | Which |
|---|---|---|
| Text reveal on scroll (blur-in, scramble, word-by-word fill) | 8 caught mid-reveal | Augen, Shopify Design, Podium, Interfere, Santal, How Studio, Aonnoy, Sphere. Probable but not caught in a frame: Zero, By Association Only, Vendredi, Shopify Editions |
| Film or video element on the home page | 10 | Icebug, Shopify Editions, Shopify Design, Vendredi, Zero, Loaf, By Association Only, Aonnoy, Sphere, Plnty |
| Canvas or WebGL element | 9 | Shopify Editions, Shopify Design, Podium, Zero, Vendredi, Aonnoy, Sphere, Utopia Tokyo, Becane |
| Smooth scroll | 6 | Lenis: Augen, Shopify Editions, Podium, Aonnoy. Own or unnamed: Vendredi, Santal |
| Page-load sequence or preloader | 4 | Shopify Design (glitch tiles resolve into the headline), Podium (letters scramble in), Utopia Tokyo (3D loader with a percentage), Vendredi (blank first frame, loader classes in the markup) |
| Custom cursor | 3 confirmed | How Studio (disc reading "CLICK"), Vendredi (discs reading "Drag" and "Play Reel"), Plnty (labelled pointer). Probable: Santal and Utopia Tokyo (a dot) |

- The current cursor is a small labelled disc that appears only over something draggable or clickable. A site-wide trailing blob cursor appears in none of the 20.
- Hover is hard to judge from stills. Seen in recordings: Icebug swaps a product cut-out for a lifestyle photo under the pointer, and Becane blurs every figure except the one chosen. Tilt cards and magnetic buttons were not visible in any recording.
- curated.design's motion notes on its newest 35: CSS-only or nothing detected, 18; smooth scroll, 8 (Lenis named in 5); GSAP 3; Webflow Interactions 3; Motion 1; Lottie 1. Reduced-motion handling is named for 7.

### 2.7 Libraries and platforms by count

| | recent.design newest 20 (its item tags) | curated.design newest 35 (its motion note, plus markup) |
|---|---|---|
| React | 14 | not tagged |
| Tailwind CSS | 13 | not tagged |
| Three.js | 9 | 0 named |
| Next.js | 8 | 10 |
| GSAP | 7 | 3 |
| Lenis | 7 | 5 named, 8 with unnamed smooth scroll |
| Motion | 6 | 1 |
| React Router | 3 | not tagged |
| Radix UI / Base UI | 3 / 2 | not tagged |
| Theatre.js | 2 (both Shopify Editions) | 0 |
| Astro | 2 (from markup, not tagged) | 5 |
| Framer | 1 | 4 |
| Webflow | 1 | 3 |
| Nuxt | 1 | 2 |
| Lottie | 1 | 1 |

The planned build (Next.js, Tailwind, Motion, Lenis, three.js only where earned) matches the most common stack in the showcase gallery. GSAP and Motion are level there (7 and 6). Three.js is common among showcase sites (45%) and close to absent among product and software sites.

## 3. Dated versus fresh in late 2026

"Dated" here means common in the older material and rare in the newest. The examples come from set C (recent.design's category lists; the four item pages checked there give ages of 4 to 6 years), from curated.design's second listing page, and from the Sections library, whose bento cards are mostly sites from the previous cycle.

### Looks dated, avoid

| Pattern | Examples seen | Why it reads old |
|---|---|---|
| Coloured glow behind a centred headline with a floating app screenshot below | Sigma Browser, Zoah, Capture, Shotbase (older listing page); still present in Planes, Inflight, AskAiRank, ToDowl, Meltkit, Askpalette | The stock software hero of the last two years. About 6 of curated.design's newest 35 still open this way, all of them software or tools |
| Gradient-filled headline words and rainbow bars on black | MotionSites ("UNLOCK YOUR AI DESIGN SUPERPOWERS"), ToDowl, AskAiRank's rainbow top bar | Gradient-filled headline type appears on 2 of 35, and pure black as the page surface on 1 of 35 |
| Glossy 3D clay characters and blobs | Honk, Atlas's robot mascot, Berd's 3D toys, Storytale-style illustration packs | Replaced by photography, drawn line illustration and dither |
| Bento grid as the default features block, every tile a cropped UI screenshot | Metamask, Mollie, Stripe, Magic Patterns, Harvest (Sections library) | Bento survives (8 of 20) only where tiles carry different kinds of content: a number, a film, a quote |
| Glass panels and big soft shadows | Imogen's glass capsule nav, Meltkit | Hairlines and flat panels carry the structure in 11 of the 20 sites scrolled. Pill buttons themselves are not dated: still the most common button shape (16 of 35) |
| Mesh-gradient backgrounds and prism light effects | Block, Next.js Conf (its hero carries the date October 2022), 1Password "Vision of the Future" | Present only in the older category lists, absent from both newest lists |
| Enter gate before the site ("click to enter, enable audio") | Astro Dither, Belen Jones | Still made as art pieces. My judgement: wrong for trade buyers on mobile data |

### Looks fresh, borrow

| Pattern | Examples seen |
|---|---|
| Warm off-white or warm near-black page with one sharp accent | Zero (`#f2efe8` with `#f6ff00`), Aonnoy (`#0e0d0c` with `#ff5b1f`), Sphere (`#f9f8f3` with `#99ff4b`), Clusia (`#1c130f` with green) |
| Deep green as the dark surface, in place of black | Vendredi Society (`#002921`), Dappled Studios, Harish Reddy Gudi |
| Light-weight sans headline at 50 to 80px with one italic word or line | Serif italic: Clusia, Interfere, Shopify Editions Winter '26. Same-family italic: Aonnoy |
| Mono micro-labels written like annotations: `// services`, `fig. 01 · temple`, `01 / 05`, `2 services` | Aonnoy, Icebug, X Advertising, Shopify Design, Zero |
| Structure left visible: hairline boxes, dashed grid lines, crosshair corners, technical line drawings | Aonnoy, Podium, X Advertising, Santal, Becane |
| Dither, halftone and pixel texture on imagery | Zero's halftone orb, Aonnoy's pixel bust, Sphere's dot field, Longitude's halftone photo, Dappled's stipple, Pablo Miguez (at least 8 of 91 heroes) |
| Real material and nature imagery full bleed | Vendredi's moss, Loaf's flower, Shopify Editions' oil painting, Icebug's rock and water, Lilac Solutions' aerial salt lake |
| Page alternates light and dark blocks, and offers a switch with a system option | Icebug, X Advertising, Aonnoy, Santal |
| Interactive selection in place of a static grid: line-up that focuses one item, auto-advancing tabs with a progress bar, wheel picker | Becane, Aonnoy, Sphere, Zero |
| Small labelled cursor only where an action exists | How Studio, Vendredi, Plnty |

## 4. Mid-page section references

"Found via" is curated.design (CD) or recent.design (RD). Where the source was a still section card, motion was not seen and that is said. Every frame is in `shots/`.

### 4.1 Four-product showcase

| Site and URL | Found via | Layout and motion | Borrow this | Frame |
|---|---|---|---|---|
| YOIN, https://yoin-fragrance.netlify.app/ | CD site 81339, live capture | Four fragrance cards in one row on `#121212`. Each photo puts the same bottle in a different world (mist, wet leaves, embers, night sand). Below each: number, name, two lines. Cards fade up in sequence (GSAP ScrollTrigger) | One row of four, each product given its own colour world. Maps straight onto G3 orange, G6 blue, G9 black, G11 gold | `products-yoin-collection.jpg` |
| Becane Paris, https://www.becaneparis.com/ | RD item 1s74lok, recording | Eleven cut-out figures in a line on off-white. Choosing one enlarges it to the centre, the rest blur and fade back, and a small spec table and product chips appear at the left | The line-up to focus move: four tubs in a row, pick one, it comes forward with its spec rows while the others blur | `products-becane-lineup.jpg`, `products-becane-focus.jpg` |
| Icebug, https://www.icebug.com/ | RD item xa3v96i, recording and capture | Five-up product row, cut-outs on charcoal, hairline dividers between cells, mono name and price beneath, row label and Prev / Next in mono above. On hover one cell swaps to a lifestyle photo | The cell: cut-out, hairline dividers, mono caption, hover swaps tub for an in-use photo | `products-icebug-row.jpg` |
| How Studio, https://how.studio/ | CD site 24658, preview clip | A row of five project names sits across a full-bleed scene. Clicking a name swaps the whole background and its colour. A grey disc cursor reads "CLICK" | Product names as a tab row over a full-bleed scene that changes colour per product | `products-how-studio-switcher.jpg` |
| Aonnoy Sengupta, https://aonnoysengupta.com/ | CD site 223095, live capture | Boxed panel with five file-style tabs. Left: headline, paragraph, two spec rows. Right: preview. A progress line and "02 / 05" auto-advance, with a pause control | Tabbed panel with spec rows and auto-advance progress, as the compact or mobile form of the showcase | `products-aonnoy-tabs.jpg` |
| Zero, https://zero.inc/ | CD site 281835, live capture | Four-item accordion at left (Prospect, Close, Grow, Scale), a single orb at right inside a dashed ring carrying the four labels. The open item changes as the section scrolls | One object that stays put while four labelled states change around it | `products-zero-accordion.jpg` |

### 4.2 Features block for three benefits

| Site and URL | Found via | Layout and motion | Borrow this | Frame |
|---|---|---|---|---|
| X Advertising, https://business.x.com/en/advertising | RD item m3vqhz2, recording | Two-line heading (second line grey), then three columns, each a thin-line diagram icon, a short title, two lines of text | Three columns, each with a drawn line diagram in place of a stock icon: water beading, a clamp, a termite barred | `features-x-advertising-three.jpg` |
| Interfere, https://interfere.com/ | RD item mysyrbt, recording | A sentence whose key words light up one by one, then three small illustration cards numbered 01 to 03. Further down each benefit gets its own row that pins while its panel scrolls | Summary row of three first, then one pinned row per benefit | `features-interfere-three.jpg` |
| Clusia, https://www.clusia.com/ | CD site 287717, live capture | One wide product panel, and directly under it three plain columns of bold one-line claim plus two lines of proof | Claim plus proof under one large image, no icons | `features-clusia-three.jpg` |
| By Association Only, https://www.byassociationonly.com/ | CD site 143606, live capture | Three service names stacked in a large serif. The active one is white, the others dim to grey, and a short paragraph at right changes with it | The dimming list: three benefit names large, one lit at a time, description swapping beside | `features-bao-list.jpg` |
| EyeDrop, https://eyedrop.ai/ | CD section 1891 (bento) | Centred serif heading with one italic word, three small bordered cards, each icon, title, three lines. Motion not seen (still) | The simplest fallback | `features-eyedrop-three.jpg` |

### 4.3 Numbers or statistics

| Site and URL | Found via | Layout and motion | Borrow this | Frame |
|---|---|---|---|---|
| Lilac Solutions, https://lilacsolutions.com/ | CD section 1997, then live capture | Full-bleed aerial photograph of the plant site. Across the top, five glass tiles with a tiny label, a large figure and a small unit ("70 mg/L", "20,000 tpa"). Bottom left: a tag, the site name, a paragraph. Layout confirmed on the live page; motion not seen | Closest match to the brief: an industrial company's figures laid over a photograph of its own site. Use for "51 tons per day" and "7,000 sq ft" over a plant photo | `stats-lilac-aerial.jpg` |
| Primora, https://primora.xyz/ | CD section 2185 | Statement in serif at top left, then a four-column row divided by hairlines: figure on top, label and two lines beneath, on near-black with faint grid lines. Motion not seen | Hairline four-column row with serif numerals | `stats-primora-grid.jpg` |
| X Advertising, https://business.x.com/en/advertising | RD item m3vqhz2, recording | Four grey tiles of rising height, stepping up left to right like a bar chart (2.4x, 18%, 4.74x, 85%), with a dark quote tile under the taller ones. Tiles rise in on scroll | Stat tiles whose heights step upward, so the block reads as growth | `stats-x-advertising-steps.jpg` |
| The Circle Company, https://thecirclecompany.co/ | CD section 2017 | Bold statement with one phrase in red, a hairline, then three large red figures with labels. Motion not seen | Statement and numbers as one block sharing one accent colour | `stats-circle-company.jpg` |
| Plnty, https://plnty.app/ | CD site 261267, preview clip | A customer quote at left, two large figures stacked at right ("75h", "326"), arrows to change customer | Numbers attached to a named person's quote, for dealer testimonials | `stats-plnty-quote.jpg` |

### 4.4 Film or video block

| Site and URL | Found via | Layout and motion | Borrow this | Frame |
|---|---|---|---|---|
| Aonnoy Sengupta, https://aonnoysengupta.com/ | CD site 223095, live capture | Heading with an italic second half, a wide poster frame with a round orange play button, and at right a numbered playlist with thumbnails and durations, mono caption "01 / 07" | Poster plus playlist: the production film first, then short clips (mixing, filling, testing) | `film-aonnoy-playlist.jpg` |
| Vendredi Society, https://vendredi-society.com/ | CD site 190824, live capture | Full-width looping footage in a rounded frame with a grey disc reading "Play Reel" that follows the pointer | Muted loop of the film with a cursor-following play disc that opens the full film | `film-vendredi-reel.jpg` |
| Shopify Editions Winter '26, https://www.shopify.com/editions/winter2026 | RD item kj4b7fu, recording | A framed video card set over a painted background, small square play button in the centre, caption line above, sticky index at left | Film as a framed card sitting on a textured background | `film-shopify-editions-tile.jpg` |
| Sphere, https://www.getsphere.com/ | CD site 281836, live capture | Full-bleed photograph of people, serif quote over the lower left, a "Watch video" pill and a "Read more" link | Still frame, one line of quote, one pill button: the lightest version | `film-sphere-testimonial.jpg` |
| Osome, https://osome.com/ | CD section 1956 (bento) | Inside a tile grid, one wide tile is a video still with a quote and a round play button, beside a green number tile. Motion not seen | Film as one tile among number tiles, if film and numbers share a section | `film-osome-tile.jpg` |

### 4.5 Applications, or which product for which job

| Site and URL | Found via | Layout and motion | Borrow this | Frame |
|---|---|---|---|---|
| Aonnoy Sengupta, https://aonnoysengupta.com/ | CD site 223095, live capture | A four-cell filter bar ("Build it, 5 services", "Fix it, 2 services"), then a hairline grid of cards. Each card: a technical line drawing with one orange dot, a mono figure caption, a number, a tag, title and one line. Choosing a filter lights the matching cards | The strongest match. Filter bar is the job (marine plywood, veneer and laminate, acrylic and PVC, general woodwork). Cards are materials drawn as line diagrams, tagged with the product | `applications-aonnoy-filter.jpg` |
| X Advertising, https://business.x.com/en/advertising | RD item m3vqhz2, recording | "Find the right format" with five numbered items in a staggered two-column layout, each a grey wireframe thumbnail with title and two lines. Thumbnails animate on hover | Numbered staggered layout with a schematic per use | `applications-x-formats.jpg` |
| Icebug, https://www.icebug.com/ | RD item xa3v96i, recording | A short prompt ("Need help finding the right shoe?") with one button, set beside three photos of different sizes that drift at different speeds | A one-question prompt with a "Find your match" button and in-use photos, as the way into a chooser | `applications-icebug-finder.jpg` |
| Plnty, https://plnty.app/ | CD site 261267, preview clip | Three numbered questions with checkbox chips at left; the panel at right fills in with the suggestion as boxes are ticked | A small chooser: what are you bonding, will it get wet, how fast, then the product appears at right | `applications-plnty-finder.jpg` |
| NO-RA, https://no-ra.art/ | CD section 1081 (catalog) | The category filter is one large sentence ("ALL, SOFAS, ARMCHAIRS, CHAIRS, TABLES, CHANDELIERS"), the active word black and the rest grey, over a row of six photos. Motion not seen | Filter written as oversized type: PLYWOOD, VENEER, LAMINATE, ACRYLIC, PVC | `applications-nora-filter.jpg` |

### 4.6 Map or locations

No free Sections card is a true interactive map, and none of the 20 sites scrolled draws a regional map. The closest patterns:

| Site and URL | Found via | Layout and motion | Borrow this | Frame |
|---|---|---|---|---|
| Sphere, https://www.getsphere.com/ | CD site 281836, live capture | Heading and a short list at left; at right a vertical wheel of country names with flag dots. The centre name is sharp and full size, the ones above and below blur and shrink, and the wheel turns with scroll | State names on a scroll-driven wheel in place of a map: Gujarat, Rajasthan, Maharashtra, Madhya Pradesh | `map-sphere-countries.jpg` |
| Shopify Design, https://shopify.design/ | RD item 7yio1ee, recording | City names stacked in very large bold type, staggered left and right, each with a tiny mono region label; one name has a small photo set inline between its words | Place names as the graphic, with a mono label for dealer count or district | `map-shopify-design-cities.jpg` |
| Lilac Solutions, https://lilacsolutions.com/ | CD section 1996 (articles), then live capture | A horizontal row of site cards. Each: country label, site name, aerial photo, then small spec pairs. The first card is bright, the rest dimmed, with arrows | One card per state with spec pairs (dealers, depot city, since), the active one lit | `map-lilac-projects.jpg` |
| Neria Katz, https://www.neriakatz.com/ | CD section 2229 (features) | A flat grey world map with a loose pile of tilted photo prints sitting on it. Motion not seen | A flat single-colour map as a base with photo prints pinned to regions | `map-neria-katz.jpg` |
| Stripe, https://stripe.com/en-nl | CD section 1831 (bento) | One tile of a grid holds a dotted map with a few highlighted points. Motion not seen | A dotted map drawn as a small tile, not a full-width map | `map-stripe-tile.jpg` |

### 4.7 News cards

| Site and URL | Found via | Layout and motion | Borrow this | Frame |
|---|---|---|---|---|
| Lilac Solutions, https://lilacsolutions.com/ | CD section 1990 (articles), then live capture | A row of outlined cards on black. Top of each: a small category chip and the date. Then the headline only, no image. Arrows at the corners. Layout confirmed on the live page; motion not seen | Works with no photography: chip, date, headline in a hairline box | `news-lilac.jpg` |
| Integrated Biosciences, https://integratedbiosciences.com/ | CD section 2034 (bento) | "Newsroom" heading with a "view all" button. One wide lead card (image left, text right), then three small cards in three tones of white, grey-green and dark green, each with a lime corner tab. Motion not seen | One lead plus three, with the three in stepped tones of the brand green | `news-integrated-bio.jpg` |
| Loaf, https://loaf.agency/ | CD site 81340, live capture | "Latest News" with arrows, four image cards in a row, title and a long paragraph beneath each, on white after a black page | The move from a dark page to a light news section | `news-loaf.jpg` |
| By Association Only, https://www.byassociationonly.com/ | CD site 143606, live capture | One tall card at left and two stacked at right, image filling each card, serif title and "Read article" laid over the lower corner | The one tall, two stacked arrangement with titles over the image | `news-bao.jpg` |
| Interfere, https://interfere.com/ | RD item mysyrbt, recording | "The Latest" with three text-only columns: mono date, title, two lines, and a "See all" link | The minimal version, if updates are short | `news-interfere.jpg` |

### 4.8 Brand statement or story

| Site and URL | Found via | Layout and motion | Borrow this | Frame |
|---|---|---|---|---|
| Zero, https://zero.inc/ | CD site 281835, live capture | A small pictogram, then a centred statement of five short lines. Key phrases are full strength, the rest a lighter tint of the same colour | Two-tone emphasis inside one sentence, with no second typeface | `statement-zero.jpg` |
| Aonnoy Sengupta, https://aonnoysengupta.com/ | CD site 223095, live capture | One long paragraph in large light type with a small portrait set inline after the first word. Words go from dim to bright as the paragraph scrolls through, and the last sentence is italic | Scroll-filled paragraph with a small inline image (a tub, the plant) inside the sentence | `statement-aonnoy.jpg` |
| Vendredi Society, https://vendredi-society.com/ | CD site 190824, live capture | Three lines of serif at about 40px in dark green on white, a tiny bracketed label and a pill link below, a small square 3D tile at the far right | A serif statement in the brand green on white with one small tile, as the calm block after a loud hero | `statement-vendredi.jpg` |
| Icebug, https://www.icebug.com/ | RD item xa3v96i, recording | Three short sentences centred in bold sans on charcoal with one outlined mono button, between two product rows | Three benefit sentences as one centred statement between product rows | `statement-icebug.jpg` |
| Podium, https://podium.global/ | RD item gxi9ddp, recording | A four-line statement in heavy uppercase, justified to full width, followed by a strip of behind-the-scenes photos | Statement followed at once by a strip of real working photos, here factory floor | `statement-podium.jpg` |
| Santal, https://santalarch.com/ | CD site 226022, preview clip | Two words at left, a tall object in the centre, a short paragraph at lower right, on a faint grid. Three such statements pin one after another | One short phrase per pinned screen with an object, for a three-step story: handcraft, surfaces, adhesive | `statement-santal.jpg` |

## 5. Ranked shortlist: the 8 sites that best show the current standard

Ranking is my judgement, weighing craft against how much carries over to a physical product brand.

1. **Aonnoy Sengupta**, https://aonnoysengupta.com/ : warm near-black with one orange, General Sans 300 with Commit Mono labels, every section in a hairline box, header theme toggle. The best single source of mid-page blocks (tabs, filter grid, film playlist, statement).
2. **Vendredi Society**, https://vendredi-society.com/ : deep green `#002921`, acid yellow `#f0ff3d` and pale blue-grey, Roobert with the Orbikular serif. Proof that a green brand can look current.
3. **Icebug**, https://www.icebug.com/ : a physical product brand in Suisse Intl and Suisse Mono on charcoal with a light, dark and system switch. Product rows, a finder prompt and a three-sentence statement.
4. **Shopify Editions Winter '26**, https://www.shopify.com/editions/winter2026 : the craft ceiling of the sample. Painted full-bleed scenes, sticky index, serif italic over grotesque, framed film cards. Lenis, Three.js and Theatre.js.
5. **Zero**, https://zero.inc/ : warm paper `#f2efe8`, acid yellow, halftone texture, a two-tone statement and a four-stage accordion around one object.
6. **Sphere**, https://www.getsphere.com/ : Cambon serif at weight 300 with CoFo Gothic, off-white `#f9f8f3` and lime `#99ff4b`, dark and light blocks alternating, the country wheel.
7. **X Advertising**, https://business.x.com/en/advertising : a strict monochrome system that works in both themes, line-diagram icons, stepped stat tiles, numbered chooser.
8. **Santal**, https://santalarch.com/ : monumental type (up to 300px), visible grid lines, pinned one-phrase statements, an "Invert color" control.

Near misses: Clusia (https://www.clusia.com/, warm dark hero with green and serif italics), Becane Paris (https://www.becaneparis.com/, the line-up interaction), Podium (https://podium.global/, dashed grid and uppercase statement), By Association Only (https://www.byassociationonly.com/, serif dimming list and pinned strip).

## 6. Blocked or unverified

- **Captures that did not complete.** The capture tool's three shared slots were heavily contended. Santal stopped after 4 frames; Longitude, How Studio and Podium timed out. Santal, How Studio and Podium were read from gallery clips instead. Longitude was seen only as a thumbnail.
- **Section cards seen as stills only.** Primora, The Circle Company, Integrated Biosciences, NO-RA, Neria Katz, Stripe, Osome and EyeDrop are cited from curated.design's Sections images. Layout is verified, motion is not, and the live pages were not opened. Lilac Solutions was captured live at the end (`raw/lilac/`): the stat tiles over the aerial photograph, the project cards and the outlined news cards are all on its home page as cited, set in Roobert on grey `#e0e3e5`, lavender `#c9b7fe` and black `#050505`. Its motion was still not observed, since the capture is a set of stills.
- **Library detection.** `capture.mjs` reported no GSAP on Augen, where recent.design lists GSAP. Library counts therefore use the galleries' own tags; the capture flags are a floor.
- **Theme-switch count is a floor.** Inflight, Avara and X Advertising answered with a bot challenge and Icebug with HTTP 429; X Advertising and Icebug were confirmed from recordings instead. Two more home pages render only in the browser.
- **Theme labels are curated.design's** and describe the first screen. Accent hue per site was assigned by hand from its token list.
- **Font class tallies** are approximate to about three sites in 77: some families are listed as "unknown", and Geist, Roobert and General Sans sit between grotesque and geometric.
- **No true regional map reference** was found in the free material of either gallery.
- **Ordering.** curated.design's listing is taken as newest first, as briefed. Its site IDs do not run in order, so this was not independently checked.
- 10 recent.design thumbnails returned HTTP 404 and were not seen: 2 in the newest list (dirt, Avara) and 8 in the category lists.
