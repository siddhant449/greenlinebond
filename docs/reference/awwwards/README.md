# Awwwards research: whole sites to borrow from

Research date: 11 December 2026. Lane: award-winning whole sites whose art direction, structure and motion can inform the Greenline Bond home page.

## How this was done, and what it can and cannot show

- **Long list.** 46 candidates taken from 18 Awwwards listing pages: `/websites/`, six pages of `/websites/sites_of_the_day/`, `/websites/sites_of_the_month/`, `/websites/sites_of_the_year/`, one page of `/websites/honorable/`, the category listings for business-corporate, food-drink, architecture and e-commerce, and the honors listings for business and services, e-commerce, product and typography. 34 hold an award dated 2026, 7 dated 2025, 5 dated 2024. 45 of 46 are Site of the Day or higher; 43 of 46 also hold a Developer Award. The full list is in the appendix.
- **Winner pages.** Each candidate's `https://www.awwwards.com/sites/<slug>` page was read for award, date, score, the four jury sub-scores, palette hex values, tags and the agency. Awwwards does not publish the fonts; fonts below come from the live sites.
- **Captures.** 23 sites were captured with `scripts/research/capture.mjs` (1440x900, a frame every 0.9 viewport, up to 18 frames, five intro frames). 20 gave a full usable capture, 1 a partial capture, 2 were blocked. 8 were also captured at 390x844. Raw output is in `raw/<site>/` (not tracked). Every frame cited here is copied to `shots/`.
- **Limits of the evidence.**
  - Frames are stills. Motion described below is read from consecutive frames and from the intro strips, so it says *what* changes between two scroll positions, not the easing or duration. Cursor behaviour cannot be seen in stills and is marked unverified wherever it is mentioned. The motion lane's recordings are the place to confirm any of it.
  - Type sizes given in px and vw come from computed styles in each `*-meta.json` at a 1440 px wide viewport. Sizes marked "approx" were measured off a frame.
  - Library detection reads globals and markers on the page. GSAP in particular is often bundled and not visible that way, so "detected" undercounts; the Awwwards tag is given alongside.
  - Captures are capped at 18 frames. On very long pages the frames are spaced further apart (Shopify Editions is 54,129 px tall), and on pages that hijack scrolling the capture did not reach the end (CoMinVi, Ironhill, Hubtown). Each study says how far the capture got.
  - Cookie banners were left alone. They cover part of the frame on Delta Cafés, Lightweight and ERA Residence.
- **Reference rule.** These are references for patterns only: layout, type treatment, motion, interaction. No image, video, illustration, 3D model, copy or font file from any of these sites is to be used.

Statements of judgement are labelled as such. Everything else is what the pages and captures show.

---

## 1. Sites captured

Score format: overall (design / usability / creativity / content), then the Developer Award score. Palette is exactly what the Awwwards page lists. "A:" in the technology column means "listed on Awwwards, not detected on the page".

| # | Site | Live URL | Awwwards URL | Award and date | Score | Awwwards palette | Fonts on the live site | Technologies | Why it matters to us |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Sweet Tape | https://sweet-tape.com/ | https://www.awwwards.com/sites/sweet-tape | Site of the Day, 17 Nov 2026; Developer Award | 7.36 (7.44 / 7.09 / 7.72 / 7.16), dev 7.48 | `#B6FE00` `#0D470C` | Futura PT Condensed 800 (display), Inter Tight (text), Nothing You Could Do (handwriting) | Next.js, Lenis, three.js; A: GSAP, WebGL | An adhesive-tape maker. Round, colour-coded products on a green ground: the nearest analogue to our four colour-lidded tubs. |
| 2 | Bucks Sauce | https://buckssauce.com/ | https://www.awwwards.com/sites/bucks-sauce | Site of the Day, 3 Jul 2026; E-commerce Honors; Developer Award | 7.34 (7.4 / 7.13 / 7.5 / 7.47), dev 7.28 | `#100B06` `#F5E4C7` | PeperoncinoSans (custom condensed display), Inter Tight (text) | Next.js, Lenis, canvas (3D fruit), 26 videos; A: GSAP, Vercel | Exactly four products, each on its own colour tile, plus a stacked feature-card section. Dark default. |
| 3 | CoMinVi | https://www.cominvi.com.mx/ | https://www.awwwards.com/sites/cominvi | Site of the Day, 30 Sep 2026; Developer Award | 7.44 (7.71 / 7.04 / 7.5 / 7.42), dev 7.32 | `#151515` `#FF7511` | Helvetica Now Display 700/500, PP Supply Mono 300 (labels) | Webflow, Lenis, Barba, 2 canvases | Industrial B2B contractor. Statement plus number grid, and a pinned "pick one from a list" selector with a 3D object. |
| 4 | SSTR | https://sstr.tech/en/ | https://www.awwwards.com/sites/sstr-friction-reduction | Site of the Day, 16 Aug 2026; Developer Award | 7.17 (7.17 / 7.16 / 7.28 / 6.98), dev 7.58 | `#FE5B2A` `#18191B` | ABC Monument Grotesk only (plus its mono cut for labels) | GSAP + ScrollTrigger, Lenis, three.js, Barba; A: Astro | Engineered industrial products sold on data. Visible grid, product with numbered benefits, results with charts, enquiry form. |
| 5 | Floema | https://www.floema.com/en | https://www.awwwards.com/sites/floema | Site of the Month, May 2026 (Site of the Day 13 May 2026); Developer Award | 7.65 (7.77 / 7.38 / 7.82 / 7.64), dev 7.67 | `#E9E778` `#241F21` | Zimula variable only | Nuxt, Lenis, three.js; A: GSAP, WebGL | A furniture manufacturer. Pinned category chapters with a catalogue download card, category list rows, pill navigation. |
| 6 | Seasats | https://www.seasats.com/ | https://www.awwwards.com/sites/seasats | Site of the Day, 8 Sep 2026; Developer Award | 7.44 (7.61 / 7.17 / 7.38 / 7.65), dev 7.22 | `#619785` `#BF5114` | Season Mix (display), Season Sans (text), Supply Mono (labels) | Next.js, Lenis, three.js, Swiper, 26 videos | Three products, each with its own colour ground, a 3D model, a feature list, a spec table and a sticky product switcher. |
| 7 | Kōzōwood | https://kozowood.com/en | https://www.awwwards.com/sites/kozowood-made-of-nature | Site of the Day, 5 Feb 2024; Business & Services Honors; Developer Award | 7.52 (7.63 / 7.43 / 7.37 / 7.7), dev 7.77 | not listed | Ogg 400/500 (serif display), PP Mori (text) | Nuxt, Lenis, three.js, 9 videos | A timber manufacturer. Tan, ochre and dark brown palette close to our gold and charcoal; scroll-scrubbed word reveal. |
| 8 | Son Daven | https://sondaven.com/en | https://www.awwwards.com/sites/son-daven | Site of the Month, Jun 2026 (Site of the Day 5 Jun 2026); Business & Services Honors; Developer Award | 7.62 (7.7 / 7.16 / 8.15 / 7.59), dev 8.09 | `#A89474` `#2C2824` | KTF Metro Roman (flared serif caps), KTF Metro Blueline (extended sans labels) | Webflow, GSAP + ScrollTrigger, Lenis, Barba, Swiper, 16 canvases | A strict two-colour system in tan and charcoal. Best map section and best news section in the set. |
| 9 | Terminal Industries | https://terminal-industries.com | https://www.awwwards.com/sites/terminal-industries | Site of the Month, Sep 2025 (Site of the Day 3 Sep 2025); Business & Services Honors; Developer Award | 7.68 (7.95 / 7.36 / 7.65 / 7.57), dev 7.89 | not listed | Suisse Intl 400 to 600, Geist Mono (buttons, labels) | Nuxt, Lenis, 1 canvas, 4 videos | Industrial B2B with deep green and lime. Pinned feature sequence, enquiry form card, header with three calls to action. |
| 10 | Polpharma Biologics | https://www.polpharmabiologics.com/ | https://www.awwwards.com/sites/polpharma-biologics | Site of the Day, 25 Nov 2026; Developer Award | 7.36 (7.31 / 7.33 / 7.56 / 7.27), dev 7.48 | `#005453` `#C6ECEB` | ConcretteM (serif display), Season Sans 500 (text) | Webflow, GSAP + ScrollTrigger, Lenis, three.js, Barba, Swiper, Unicorn Studio | A manufacturer on a deep green palette. Stats laid over a product film, joined-pill navigation, tabbed pillars. |
| 11 | Ironhill | https://ironhill.au/ | https://www.awwwards.com/sites/ironhill | Site of the Day, 22 Jan 2026; Typography Honors; Developer Award | 7.51 (7.61 / 7.4 / 7.48 / 7.47), dev 7.12 | `#F4EDDD` `#344128` | PP Woodland 300/400 (display), GT America (text, labels) | Nuxt, three.js, custom scroll; A: WebGL | Dark green on cream with a yellow accent: the closest palette to green and gold. Counter preloader, one-product-per-screen showcase. |
| 12 | Lando Norris | https://landonorris.com/ | https://www.awwwards.com/sites/lando-norris | Site of the Year 2025 (Site of the Day 17 Nov 2025); Developer Award | 8.18 (8.12 / 7.9 / 8.71 / 8.18), dev 7.58 | `#D2FF00` `#111112` | Mona Sans Variable 700, Brier 700 (display serif caps) | Webflow, Lenis, three.js (21 canvases); A: GSAP, WebGL | Highest score in the set. Two type families mixed word by word in one headline; bright green on olive-black; footer. |
| 13 | CoffeeTech | https://coffee-tech.com/ | https://www.awwwards.com/sites/coffeetech-r | Site of the Day, 16 Jul 2026; Developer Award | 7.18 (7.25 / 7.26 / 6.97 / 7.12), dev 7.06 | `#C8603D` `#0D0E13` | Inter only (450/500/600) | Webflow; A: GSAP, 3D, 360 | A machine manufacturer's home page with nearly our section list: products, specialties, approach, blog, contact. |
| 14 | Lightweight | https://lightweight.info/ | https://www.awwwards.com/sites/lightweight | Site of the Day, 15 Feb 2026; Product Honors; Developer Award | 7.24 (7.38 / 6.99 / 7.3 / 7.36), dev 7.17 | `#191919` `#C6C7CF` | ABC Repro 300 to 500 (uppercase), serif italic wordmark | Next.js, three.js (3 full-screen canvases), native scroll | One 3D product carried through pinned feature chapters, including an exploded view. The clearest case of 3D that explains. |
| 15 | Wolverine Worldwide | https://www.wolverineworldwide.com/ | https://www.awwwards.com/sites/wolverine-worldwide | Site of the Day, 24 Jun 2026; Developer Award | 7.45 (7.66 / 7.31 / 7.11 / 7.68), dev 7.58 | `#010101` `#FFFFFF` | ABC Diatype 700/400, ABC Diatype Mono (labels) | Lenis, Swup, 1 video; A: GSAP, Craft CMS | A corporate site with no WebGL that still won. Inset film hero, numbers, news cards, large footer. |
| 16 | Delta Cafés | https://deltacafes.com/en | https://www.awwwards.com/sites/delta-cafes | Site of the Day, 13 Nov 2026; Developer Award | 7.33 (7.4 / 7.11 / 7.4 / 7.53), dev 7.79 | `#35221A` | Delta Season (custom serif), Trade Gothic condensed bold | Nuxt, Lenis, canvas, 12 videos; A: Vue.js, Sanity, Blender | A heritage manufacturer with a colour-coded product range on a dark brown ground. |
| 17 | Agrumea Farm | https://www.agrumeafarm.it/en | https://www.awwwards.com/sites/agrumea-farm | Site of the Day, 5 Nov 2026; Product Honors; Developer Award | 7.33 (7.4 / 7.29 / 7.23 / 7.4), dev 7.58 | `#762530` `#E94E1B` | Ivy Mode (serif display), Ivy Style Sans | Nuxt, Lenis, three.js (10 canvases); A: GSAP | Jars with colour-coded labels shown as a 3D carousel: a direct model for tubs as 3D objects. |
| 18 | /zeroz (Otsuka) | https://otsuka-air.jp/ | https://www.awwwards.com/sites/zeroz-brand-site | Site of the Day, 24 Aug 2026; Developer Award | 7.41 (7.38 / 7.19 / 7.9 / 7.29), dev 7.48 | `#00AA54` | Tazugane Gothic (Japanese), Helvetica Now Display (Latin) | Lenis, three.js (one full-screen canvas), Barba, 8 videos | A consumer product told in chapters on bright green. Shows how far a green-led palette can go. |
| 19 | ERA Residence | https://www.era-residence.com/ | https://www.awwwards.com/sites/era-residence | Site of the Month, Aug 2026 (Site of the Day 31 Aug 2026); Developer Award | 7.61 (7.81 / 7.3 / 7.73 / 7.53), dev 7.31 | `#B5CEDB` `#F8BBCB` | Ambroise Francois (condensed didone caps), Maison Neue Extended (labels), Sloop Script (accents) | Webflow, GSAP + ScrollTrigger, Lenis, Barba, Lottie, 8 videos, no canvas | A location section drawn as one line instead of a map; a phone number as the closing headline. |
| 20 | Shopify Editions Winter '26 | https://www.shopify.com/editions/winter2026 | https://www.awwwards.com/sites/the-renaissance-edition | Site of the Month, Feb 2026 (Site of the Day 9 Feb 2026); Business & Services Honors; Developer Award | 7.92 (8.03 / 7.51 / 8.24 / 8.09), dev 8.05 | `#F7F7EE` `#292919` | Neue Montreal 700, HW Cigars (serif), Imperial Script (initials), Inter | Lenis, three.js, 12 videos; A: WebGL, Blender | Second-highest score. A very long page held together by a persistent chapter index and one repeated chapter-opening pattern. |
| 21 | Hubtown (partial) | https://hubtown.co.in/ | https://www.awwwards.com/sites/hubtown | Site of the Day, 10 Jun 2026; Developer Award | 7.66 (7.78 / 7.22 / 7.94 / 7.89), dev 7.3 | `#020A19` | "Grotesk" Light/Regular/Bold (self-hosted), Commit Mono (labels) | Nuxt, three.js (one full-screen canvas); A: WebGL, GSAP | An Indian company's award winner with a persistent "Chat with us" WhatsApp control. Only the preloader and hero were captured. |

### Blocked or not captured

| Site | Live URL | Awwwards URL | Award, score | What happened |
|---|---|---|---|---|
| Santioni Spirits | https://santionispirits.com/ | https://www.awwwards.com/sites/santioni-spirits | Site of the Month, Oct 2026; 8.09 (8.25 / 7.54 / 8.5 / 8.28); palette `#592223` `#C82924` | The page shows "Your browser is not supported" in headless Chrome. Every frame is that screen. Not worked around. Awwwards data only. |
| Forge Automotive | https://forgeautomotive.co.uk/ | https://www.awwwards.com/sites/forge-automotive | Site of the Day, 25 Oct 2026; 7.24 (7.16 / 7.09 / 7.47 / 7.5); palette `#0C0C0C` `#410306` | The page stops at an "Accept & enter / Reject & enter" gate, which the capture tool does not click. Every frame is the gate. Metadata only: Next.js, Lenis, PP Editorial with Geist Sans. |

Notes on three captures that worked only in part or on a second try:

- **Ironhill** failed on the first run (screenshot timeout after one frame) and succeeded on one retry with `--wait 9000`. 18 frames, reaching about 11,700 of 16,575 px. The footer was not reached.
- **Hubtown** is a scroll-driven WebGL scene with a document height of one viewport. The capture holds the preloader and the hero only.
- **SSTR** on desktop: the first frame is still on the preloader's "READY" state, so the desktop hero is missing. The mobile capture (with `--wait 7000`) shows the hero.

### Mobile captures (390x844)

Sweet Tape, Bucks Sauce, SSTR, CoMinVi, Polpharma Biologics, CoffeeTech, Floema, Seasats. Sheets: `shots/sweet-tape-mobile-sheet.jpg`, `shots/bucks-mobile-sheet.jpg`, `shots/sstr-mobile-sheet.jpg`, `shots/cominvi-mobile-sheet.jpg`, `shots/polpharma-mobile-sheet.jpg`, `shots/coffee-tech-mobile-sheet.jpg`, `shots/floema-mobile-sheet.jpg`, `shots/seasats-mobile-sheet.jpg`.

### Dark-mode captures

None were made, because none of the sites has a second theme. See the tallies in section 3 for how that was checked.

---

## 2. Site studies

Each study lists what the capture shows, then the parts worth borrowing with the frame that shows them.

### 1. Sweet Tape

https://sweet-tape.com/ · 18 desktop frames, full page (14,145 px) · sheet: `shots/sweet-tape-sheet.jpg`, mobile `shots/sweet-tape-mobile-sheet.jpg`

- **Section order.** Preloader (lime screen, logo badge centred) → hero → dark green scrapbook collage (brand story) → curved marquee band → product slider on orange → statement "We're here for the everyday moments." → horizontal sequence of three giant words (TO CREATE, TO FIX, TO PROTECT) with products → rounded call-to-action block with product photo → footer.
- **Hero.** Giant letters "STICK BY YOU" scattered and tumbling across a lime ground, with a 3D tape roll rising from a curved dark green floor. A paper tab top right ("PULL ME") pulls the menu down.
- **Type.** Futura PT Condensed 800, all caps. H1 is 293 px on a 1440 viewport, about 20vw. Body in Inter Tight. Short handwritten notes in a script face annotate photos. Three families, one job each.
- **Motion (from frames).** Letters settle on load. Section edges are large arcs that slide over the previous section. A lime band of text runs along a curve between two sections. The three giant words move sideways as the page scrolls, cap height about 40 % of the viewport, with product discs and photo tiles passing over the letters. Footer discs fall and stack (Awwwards lists it as "Interactive Footer"). A custom arrow cursor is drawn in frames; behaviour unverified.
- **3D / WebGL.** three.js, four canvases. Used for the tape roll in the hero and the roll selector, and for the footer discs. Awwwards lists a "3D Tape" element.
- **How the product is shown.** As flat, round, colour-coded labels (blue, orange, purple, green, red), each acting as a coloured disc that can sit on any ground, plus one 3D roll. Use cases appear as tag chips beside the product (Labeling, Paint work, Bundling).
- **Mobile.** Same structure. Hero letters restack to two lines; the giant words keep their height and scroll sideways; footer navigation becomes a 2x2 grid.
- **Worth borrowing.**
  - Colour-coded round products passing over giant single words in a sideways sequence: `shots/sweet-tape-giant-word.jpg`.
  - Product slider with use-case chips beside the product: `shots/sweet-tape-marquee-products.jpg`.
  - Curved section dividers and a marquee that follows the curve: `shots/sweet-tape-marquee-products.jpg`.
  - Footer with navigation words, logo and products as falling discs: `shots/sweet-tape-footer.jpg`.
  - Hero composition of type plus one 3D product: `shots/sweet-tape-hero.jpg`. Brand story as a pinned collage: `shots/sweet-tape-collage.jpg`. Preloader: `shots/sweet-tape-intro.jpg`.

### 2. Bucks Sauce

https://buckssauce.com/ · 14 desktop frames, full page (11,371 px) · sheet: `shots/bucks-sheet.jpg`, mobile `shots/bucks-mobile-sheet.jpg`

- **Section order.** Preloader (concentric colour circles in the four product colours expand on black, then the logo with floating fruit) → dismissable promo marquee bar → hero with product → statement paragraph → features as a stack of cards → "Choose your weapon" with four product cards → bundle builder → "Why Bucks Sauce" numbered points on a rotating dotted arc → reviews → footer.
- **Hero.** Three-line headline with the first words in outline only and the rest solid, a bottle centred on a coloured disc, dashed hairlines carrying a product number on the left and the product name on the right, round previous and next buttons.
- **Type.** PeperoncinoSans, a condensed display face, all caps. H1 is 100 px, 6.9vw, line height 0.88. Outline and solid versions of the same face are set against each other, the outline one often larger and behind. Body in Inter Tight.
- **Motion (from frames).** Outline letters draw in on load. Feature cards stack on scroll, each new card landing slightly rotated over the last. Fruit floats at different depths with blur. The header collapses on scroll to a mark, one button and two square icon buttons.
- **3D / WebGL.** Small canvases for the 3D fruit; bottles are stop-motion video (26 videos on the page), not 3D.
- **How the product is shown.** Four cards in one row, each a full saturated tile in the product's colour (mustard, orange, red, peach) with the name in caps above the bottle and a dashed inner border.
- **Mobile.** Cards stack full width and keep their colour tiles, each with an "Add to cart" bar and a "View product" button. The numbered arc becomes a previous and next slider.
- **Worth borrowing.**
  - Four products on four colour tiles: `shots/bucks-four-products.jpg`.
  - Features as stacked tab-cards, each with a header bar, a line icon and two lines of copy: `shots/bucks-feature-stack.jpg`.
  - Hero with outline and solid type, product on a colour disc, promo marquee: `shots/bucks-hero-marquee.jpg`.
  - Preloader built from the product colours: `shots/bucks-preloader-strip.jpg`.

### 3. CoMinVi

https://www.cominvi.com.mx/ · 18 desktop frames; the page takes over scrolling (document height 900 px) and the capture ended before the footer and the map that Awwwards lists · sheet: `shots/cominvi-sheet.jpg`, mobile `shots/cominvi-mobile-sheet.jpg`

- **Section order.** Intro loader (black, small logo badge) → hero → S.01 About: statement, photo, six-cell number grid → S.02 Services: tiles → S.03 Minerals: pinned selector → safety statement → "Over 360 machines" fleet cards → brands statement → testimonial → team tiles → partners as a vertical wheel of names.
- **Hero.** Full-bleed cinematic scene of a vehicle in a tunnel. The headline is one bold sentence, about 56 px or 4vw, sentence case. A small monospace tag is pinned to the vehicle and counts up ("Over time 1,000,000 linear meters"). Two thumbnail link cards sit bottom right.
- **Type.** Helvetica Now Display 700 for statements at about 48 px, sentence case. PP Supply Mono 300 for section tags ("S.01 ABOUT US"), number labels and buttons. Small sizes throughout; hierarchy comes from weight and from black against grey.
- **Motion (from frames).** Statement text inks in word by word from grey to black as it scrolls (clearest on mobile). The selector is pinned: as the list advances, the active word turns black and the 3D object swaps. The active services tile turns orange and shows its copy. Partners list behaves as a wheel with the active name large.
- **3D / WebGL.** Two canvases. One carries the rotating rock inside a ticked circular dial in the minerals selector.
- **How the object is shown.** One 3D object at a time, centred in a dial, with the list of choices on the left and a code on the right ("PB [#82]").
- **Mobile.** Number grid becomes single-column rows with icons; the selector becomes one horizontal row of words under the object.
- **Worth borrowing.**
  - Statement plus icon number grid with hairlines: `shots/cominvi-statement-numbers.jpg`.
  - Pinned list-and-object selector, a direct pattern for "which adhesive for which material": `shots/cominvi-selector-3d.jpg`.
  - Hero with a counting data tag pinned to the subject: `shots/cominvi-hero.jpg`.

### 4. SSTR

https://sstr.tech/en/ · 18 desktop frames, full page (14,094 px), desktop hero missing (see above) · sheet: `shots/sstr-sheet.jpg`, mobile `shots/sstr-mobile-sheet.jpg`

- **Section order.** Preloader → hero → About statement with three columns → By the numbers (two large results with charts) → pinned 3D scene of the tool in use → Equipment: three products → Case studies grid → Trusted by → enquiry form → footer.
- **Hero (mobile capture).** Full-bleed product close-up, headline in caps, one orange button with cut corners.
- **Type.** One family, ABC Monument Grotesk, all caps, one weight, small: H1 is 48 px, 3.3vw, tracking -0.035em. Labels sit in square brackets ("[ BY THE NUMBERS ]"), product names are prefixed with two slashes ("// FRS"). Benefits are numbered with a small orange square ("■ 01").
- **Motion (from frames).** Preloader is a 2x2 grid with an orange panel, a percentage counter and outline glyphs that multiply, ending on "READY". Dotted scatter charts draw in. Product renders rotate beside their benefit list. Page transitions by Barba.
- **3D / WebGL.** three.js, two canvases, for the pinned scene of the tool inside a bore with callout text.
- **How the product is shown.** Per product: a heading row with a one-line description, a wide grey panel with the render, then two columns with a rotating render on the left and numbered benefit rows on the right, closed by a full-width orange bar reading "↳ LEARN MORE".
- **Page-wide details.** Visible 1 px column lines down the whole page, dotted texture bands between sections, cut corners on buttons and panels, header built from bordered cells. Light grey and near-black sections alternate.
- **Mobile.** A dark map with orange pins and zoom buttons appears before the case studies. The footer has square icon buttons for email, WhatsApp and Telegram.
- **Worth borrowing.**
  - Product with numbered benefit rows and a full-width action bar: `shots/sstr-product-benefits.jpg`.
  - Results as large figures with charts that draw in: `shots/sstr-numbers-chart.jpg`.
  - Grid preloader with a counter and a "ready" state: `shots/sstr-preloader-strip.jpg`.
  - Enquiry form with underline fields beside a portrait: `shots/sstr-cta-form.jpg`.
  - Map with pins and WhatsApp button in the footer: `shots/sstr-mobile-sheet.jpg`.

### 5. Floema

https://www.floema.com/en · 18 desktop frames, full page (14,381 px) · sheet: `shots/floema-sheet.jpg`, mobile `shots/floema-mobile-sheet.jpg`

- **Section order.** No preloader → hero → one image grows to full-bleed → five pinned category chapters → "Est. 2007" statement with recent news → recent products → "The Collections" list → deep green block with a portrait and a quote → We design / We build / We implement → newsletter → footer.
- **Hero.** Ivory ground, about fifteen small product cut-outs and photos floating at different depths around a modest centred headline.
- **Type.** One family, Zimula variable. H1 is 57 px, 4vw, tracking -0.04em, sentence case. Statements about 44 px. No display-size type anywhere except the cropped logo in the footer.
- **Motion (from frames).** One hero image zooms to fill the screen. The category chapters are pinned; each next photo arrives as stacked horizontal slices that wipe over the last. A left counter ("01 / Made to Last") has a progress hairline.
- **3D / WebGL.** three.js, three canvases, for the floating image field and the slice wipe between chapter photos.
- **How the product is shown.** As cut-outs on ivory tiles with a category chip, a name and colour swatches. Each category chapter carries a white card bottom right with a catalogue cover and "Download now".
- **Navigation and buttons.** Wordmark and search on the left, four white pills that touch each other as the navigation, language on the right. Buttons are a white pill with an icon in a square at the left end.
- **Worth borrowing.**
  - Pinned chapters with a slice wipe, a counter, a category chip and a catalogue card: `shots/floema-chapter-wipe-catalogue.jpg`.
  - Category list as giant rows of icon, name, inline image tile and count: `shots/floema-collections-list.jpg`.
  - Footer on a flat brand colour with a cropped giant logo and line drawings of products: `shots/floema-footer.jpg`.
  - Hero as a floating image field with a small headline: `shots/floema-hero.jpg`.

### 6. Seasats

https://www.seasats.com/ · 18 desktop frames over a 34,347 px page, so frames are about two viewports apart · sheet: `shots/seasats-sheet.jpg`, mobile `shots/seasats-mobile-sheet.jpg`

- **Section order.** Preloader (wordmark on a pale gradient) → hero → pinned intro story over video → factory film, full-bleed → capabilities → past missions with a filter → product comparison → three product sections → leadership → press → careers → footer.
- **Hero.** A rounded video card inset from the edges with a centred headline and a monospace button. A full-height stack of coloured tabs on the right is the whole menu, and it retracts on scroll.
- **Type.** Season Mix 400 for display, sentence case, H1 124 px or 8.6vw. Season Sans for text. Supply Mono, caps, for buttons and data labels.
- **Motion (from frames).** Intro lines of copy stack and fade over pinned video while image cards float past. Each product's 3D model turns and zooms through three or four pinned poses. A slim progress bar at the right edge takes the colour of the current section.
- **3D / WebGL.** three.js, five canvases, for the three product models and a globe of past missions.
- **How the product is shown.** Each product has its own gradient ground (mint to peach, orange to rust, green), a big name with copy beside it, a 3D model, floating media cards, a feature list (icon, title, one line, hairlines) and a spec table. A pill at the bottom of the screen with three silhouettes switches between products and stays in view.
- **Worth borrowing.**
  - Per-product colour section with feature list and the sticky switcher: `shots/seasats-product-features-switcher.jpg`.
  - Tab-stack menu and inset video hero: `shots/seasats-hero-menu.jpg`.
  - Spec table, press list and footer with live counters, on mobile: `shots/seasats-mobile-sheet.jpg`.

### 7. Kōzōwood

https://kozowood.com/en · 11 desktop frames, full page (8,677 px) · sheet: `shots/kozowood-sheet.jpg`

- **Section order.** Hero film → dark brown statement with a circular film porthole → film band → ochre statement with word reveal → image wall → second statement → cream block with two image cards → two product-line cards and a contact card → process collage → split headline over an image → article cards → footer.
- **Hero.** Full-bleed film of timber cladding. A small sans headline top left, and a pill ("Let me in") that stays on the left edge.
- **Type.** Ogg 400/500, a serif, for statements at about 96 px or 6.7vw. PP Mori for everything else; H1 is only 48 px. The serif is reserved for the brand's voice.
- **Motion (from frames).** The serif statement is revealed word by word with scroll: words not yet reached sit at about a quarter of full ink. Image tiles in the wall move at different speeds.
- **3D / WebGL.** three.js is loaded but no canvas was visible at capture. Purpose not seen.
- **Palette on the live site.** Tan `#AB8867`, ochre `#BA945A`, dark brown `#3E362E`, cream `#E7DECF`.
- **Worth borrowing.**
  - Scroll-scrubbed word reveal on a brand statement: `shots/kozowood-text-reveal.jpg`.
  - Footer with a large serif navigation list on hairlines and a wordmark cropped at the bottom edge: `shots/kozowood-footer.jpg`.
  - Film first seen through a circular porthole, then full width: `shots/kozowood-sheet.jpg`.

### 8. Son Daven

https://sondaven.com/en · 18 desktop frames over a 33,203 px page · sheet: `shots/son-daven-sheet.jpg`

- **Section order.** Preloader → hero image → prologue quote → film card → location map → illustration interlude → reasons → floating photo cards → construction timeline → unit-type selector → forecast table → developer statement → gallery → news → call-to-action card → numbered FAQ → footer.
- **Type.** KTF Metro Roman, a flared serif, in caps for all display lines. KTF Metro Blueline, a wide extended sans, at 10 to 14 px in caps for labels. Headings are often split across the full width with an image between the two halves ("PROJECT … GALLERY").
- **Colour.** Two colours only, tan `#A89474` and charcoal `#2C2824`, which swap roles as ground and ink from section to section.
- **Motion (from frames).** Preloader shows a dithered animal and the wordmark assembling from vertical bars, with "loading the website". Quotes reveal word by word. Photo cards float tilted.
- **3D / WebGL.** Sixteen canvases, one per section, drawing dithered illustrations in the two brand colours. Decorative and atmospheric, not product.
- **Worth borrowing.**
  - Map as line art on charcoal with pins and distances, beside a tan card with a circular dial, a pager and arrows: `shots/son-daven-map-dial.jpg`.
  - News: full-width caps title, a filter switch, the date of the last update, image cards with hairlines: `shots/son-daven-news.jpg`.
  - Preloader: `shots/son-daven-preloader-strip.jpg`. Closing card with phone and email in large type: `shots/son-daven-sheet.jpg`.

### 9. Terminal Industries

https://terminal-industries.com · 18 desktop frames, full page (15,734 px) · sheet: `shots/terminal-sheet.jpg`

- **Section order.** Preloader (logo mark on light grey) → hero film → pinned dark scene with typed headline → client logo wall → three use-case cards → savings calculator → product introduction → pinned feature sequence → tabbed platform cards → investor logos → quote over film → contact form → FAQ → footer.
- **Hero and header.** Full-bleed film still. The header floats as a grey pill holding the logo, five links and three small monospace buttons in three strengths: lime, white, grey.
- **Type.** Suisse Intl, sentence case, tight tracking. H1 70 px (4.9vw), H2 82 px (5.7vw). Geist Mono in caps with wide tracking for buttons and labels.
- **Colour on the live site.** White, deep green `#052424`, grey `#EDEDED`, lime `#ABFF02`.
- **Motion (from frames).** A headline types on letter by letter over a point-cloud scene. In the feature sequence the paragraph inks in character by character from grey to dark while a media card on the right changes.
- **3D / WebGL.** One full-screen canvas for the wireframe yard scene. Atmosphere and explanation.
- **Worth borrowing.**
  - Pinned feature sequence: text that inks in on the left, a dark media card with a notched outline on the right, a small index number: `shots/terminal-feature-inkin-notched-media.jpg`.
  - Contact block: short list of what you get and client logos on the left, a dark green form card on the right: `shots/terminal-cta-form.jpg`.
  - Floating header with three graded calls to action: `shots/terminal-hero-header.jpg`.

### 10. Polpharma Biologics

https://www.polpharmabiologics.com/ · 18 desktop frames over a 26,105 px page · sheet: `shots/polpharma-sheet.jpg`, mobile `shots/polpharma-mobile-sheet.jpg`

- **Section order.** Preloader (logo mark on white) → hero → pinned product film with stats → pinned statements → Key pillars tabs → lifecycle as a numbered list → pipeline table → team → insights → pale green call to action → green closing with product on a production line → footer.
- **Hero.** A deep green to pale gradient with large glass circles drawn by a shader, and a centred serif headline.
- **Type.** ConcretteM, a serif, weight 400, for headlines: H1 80 px, 5.5vw, tracking -0.04em, sentence case. Season Sans 500 for text. Labels are a coral dot followed by small caps.
- **Colour on the live site.** Deep green `#005453`, white, mist `#E6EFEF`, light green `#C6ECEB`, coral `#F55D5D` for the one action colour.
- **Motion (from frames).** The circles converge while pinned. The product film is revealed and later closed through a mask made of a circle and a rounded square, the brand's logo shapes. Tabs advance with a progress line.
- **3D / WebGL.** three.js and Unicorn Studio for the hero shader. Atmosphere only; products are filmed.
- **How the product is shown.** Full-bleed macro film of a vial, with a statement bottom left and three stat rows on hairlines on the right.
- **Worth borrowing.**
  - Stats on hairlines over a product film: `shots/polpharma-product-stats.jpg`.
  - Tabbed pillars with a vertical list and progress line: `shots/polpharma-pillars-tabs.jpg`.
  - Navigation as pills that join into one shape, with one contact pill in the action colour: `shots/polpharma-hero-nav.jpg`.

### 11. Ironhill

https://ironhill.au/ · 18 desktop frames reaching about 70 % of a 16,575 px custom-scrolled page · sheet: `shots/ironhill-sheet.jpg`

- **Section order (as far as captured).** Preloader → opening statement → second statement with photo slides and an old engraving → "Meet the keepers" → three products, one per screen → "Ironhill Produce" with a card that flips.
- **Preloader.** Cream screen, a dark green three-digit counter bottom left whose digits roll like an odometer, about 200 px tall, and a small engraved figure bottom right.
- **Type.** PP Woodland in caps for display, mixed sizes inside one name ("WARDEN of the WILD" with the small words at about a third of the size). GT America, extended, in small caps for captions. Statement lines about 7vw (approx).
- **Colour on the live site.** Cream `#F4EDDD`, dark green `#344128`, a yellow accent `#FEC820`.
- **Motion (from frames).** Statements ink in from pale to dark green as they scroll. Product screens cross-fade: the whole composition fades out and the next fades in. A thin hand-drawn line, like a river on a map, runs down the whole page behind the content.
- **3D / WebGL.** three.js, one full-screen canvas; used for the page background and image transitions (Awwwards lists "Image transition"). No 3D product.
- **How the product is shown.** One per screen: illustration on the left, product name, one caption line and a solid green button on the right, a numbered marker above and a small pager below.
- **Worth borrowing.**
  - Odometer counter preloader: `shots/ironhill-preloader-counter.jpg`, sequence in `shots/ironhill-preloader-strip.jpg`.
  - One product per screen with cross-fade: `shots/ironhill-product-slide.jpg`.
  - Statement that inks in, on a green and cream palette: `shots/ironhill-statement-inkin.jpg`.

### 12. Lando Norris

https://landonorris.com/ · 17 desktop frames, full page (13,577 px) · sheet: `shots/lando-sheet.jpg`

- **Section order.** Preloader (full lime screen, small mark) → hero → signature drawn as one stroke → statement → scattered photo field → "On track / Off track" split → helmets grid → store → partners → social card fan → footer.
- **Hero.** Cream ground with fluid blobs and thin contour lines. The 3D head that Awwwards shows did not render in the capture.
- **Type.** Mona Sans Variable 700 in caps, mixed word by word with Brier 700, a display serif, inside the same headline. The serif words are also the lime ones. Statement at about 96 px, 6.7vw (approx).
- **Colour on the live site.** Cream `#F4F4ED`, olive-black `#282C20`, near-black `#111112`, lime `#D2FF00`.
- **Motion (from frames).** Signature draws on. Photos sit at three depths and move at different speeds; some are tinted olive until they come forward. Contour lines run behind every section.
- **3D / WebGL.** three.js, 21 canvases: two full-screen, the rest icon-sized. Used for the fluid background, the head and helmet, and small animated marks.
- **How objects are shown.** A dark grid of helmets in bordered cells, each with a name and a year.
- **Worth borrowing.**
  - Two families mixed inside one statement, with colour following the family: `shots/lando-mixed-type-statement.jpg`.
  - Object grid in bordered cells with name and year: `shots/lando-product-grid.jpg`.
  - Footer as a dark rounded card inset on a glowing ground, object in the centre, navigation left and right: `shots/lando-footer.jpg`.

### 13. CoffeeTech

https://coffee-tech.com/ · 11 desktop frames, full page (8,374 px) · sheet: `shots/coffee-tech-sheet.jpg`, mobile `shots/coffee-tech-mobile-sheet.jpg`

- **Section order.** No preloader → hero → founder portrait with signature and statement → giant marquee line → products → specialties (three image tiles) → testimonial with a large numeral → approach (image with three list rows) → blog → "Interested in learning more?" with two buttons → footer.
- **Hero.** Near-black. The headline alone, Inter 500 at 216 px, 15vw, tracking -0.07em, centred on three lines. On scroll the type moves up and the machine is revealed below it, lit out of the dark.
- **Type.** Inter only, in three weights. Section labels in square brackets.
- **Motion (from frames).** Type-to-product reveal in the hero; a marquee line at about 9vw.
- **3D / WebGL.** None detected at capture. Awwwards lists a "3D hero" and 360 views; unverified here.
- **How the product is shown.** Cards on light tiles with a category chip under each name.
- **Worth borrowing.**
  - Hero that opens on type alone and then reveals the product: `shots/coffee-tech-hero-product.jpg`.
  - The page as a compact model of our section order: `shots/coffee-tech-sheet.jpg`.

### 14. Lightweight

https://lightweight.info/ · 18 desktop frames, full page (16,532 px); a cookie banner covers the bottom right of every frame and one film embed did not load in headless Chrome · sheet: `shots/lightweight-sheet.jpg`

- **Section order.** Black intro with a thin progress line → pinned 3D product sequence in three chapters (Philosophy, Craft, Innovation) → film → social photo grid → statement over a photo → newsletter → footer.
- **Hero.** The product, barely lit by a rim light on black, then huge and cropped on a grey stage.
- **Type.** ABC Repro, caps, light weights. H2 is 48 px, 3.3vw. Type is deliberately small beside a very large object.
- **Motion (from frames).** The wheel enters cropped, rotates, turns edge-on, comes apart into rims, spokes and hub for the technology chapter, and reassembles for the product call to action. A chapter index on the left edge has a progress rule. Fine crosshairs and thin guide circles sit on the ground.
- **3D / WebGL.** three.js, three full-screen canvases. The 3D object is the content: each pose explains one feature.
- **Worth borrowing.**
  - One 3D product moved through feature chapters, including an exploded view, with a left-edge chapter index: `shots/lightweight-3d-exploded-chapters.jpg`.

### 15. Wolverine Worldwide

https://www.wolverineworldwide.com/ · 10 desktop frames, full page (7,954 px) · sheet: `shots/wolverine-sheet.jpg`

- **Section order.** No preloader → hero → statement → portfolio line with drifting thumbnails → annual report card → culture → market snapshot numbers → latest news → full-bleed masked call to action → footer.
- **Hero.** A rounded black card inset from the page edges, holding a slow product film. Headline bottom left on three lines ("Make. Every Day. Better."), about 128 px, 8.9vw, weight 700, tracking -0.05em, line height 0.79. A small latest-news card bottom right.
- **Type.** ABC Diatype 700 and 400, with Diatype Mono for labels.
- **Motion (from frames).** The film card scales up on load. About twenty small images drift past a centred line at different speeds. The closing image moves inside a mask.
- **3D / WebGL.** None.
- **Worth borrowing.**
  - Inset film card with the headline and a news card inside it: `shots/wolverine-hero.jpg`.
  - Numbers, news cards and a large footer without any WebGL: `shots/wolverine-sheet.jpg`.

### 16. Delta Cafés

https://deltacafes.com/en · 14 desktop frames, full page (11,140 px); a cookie banner covers about the lower 40 % of every frame · sheet not copied because of the banner

- **Section order.** Preloader (small lockup on espresso brown) → hero film → product tile row → history statement with archive photos → "The journey of coffee" photo chapter → magazine → culture list rows → floating packs with a quiz → journal (news) → dark green origin section → second photo chapter → footer over a photo.
- **Type.** Delta Season, a custom serif at light weights, in sentence case for the brand voice; Trade Gothic condensed bold in caps for headings. In mixed headings the connecting words drop to a small size ("SINCE 1961, COFFEE that AWAKENS STORIES").
- **How the product is shown.** A row of packs, each on a saturated tile in its own colour (purple, blue, magenta, green, orange, yellow), on a dark brown page.
- **Header.** A pill bar split in the middle by the triangular logo, which breaks out of the bar.
- **3D / WebGL.** Canvases present; purpose not visible behind the banner.
- **Worth borrowing.**
  - Colour-coded product tiles on a dark ground, and caps headings with small connecting words: `shots/delta-product-tiles-mixed-type.jpg`.
  - Header with the logo breaking the bar: `shots/delta-nav-floating-packs.jpg`.

### 17. Agrumea Farm

https://www.agrumeafarm.it/en · 18 desktop frames; the home page is one fixed viewport driven by the wheel · no sheet copied

- **What the page is.** One screen. The wheel turns an endless carousel of 3D jars, each with a different coloured label, around a burgundy stage that carries a ring of orange serif text turning with the scroll. The jar at the centre gets a pill reading "Discover the product".
- **Preloader.** A large serif percentage counter, then cut-paper fruit shapes flood the screen and an orange wipe reveals the page.
- **Type.** Ivy Mode, a serif, for display; Ivy Style Sans for text.
- **3D / WebGL.** three.js, ten canvases: one per jar and one for the stage. The product is the 3D object.
- **Worth borrowing.**
  - Colour-labelled containers as a 3D carousel with the active one tagged: `shots/agrumea-hero-carousel.jpg`.
  - Percentage preloader that hands over to a brand-shape wipe: `shots/agrumea-preloader-strip.jpg`.

### 18. /zeroz (Otsuka)

https://otsuka-air.jp/ · 18 desktop frames over a 44,335 px page, so frames are far apart · sheet: `shots/zeroz-sheet.jpg`

- **Section order.** Black intro with a slit of light → one grey line of copy on white → iris reveal into a green room → five chapters, each with photos flying on a 3D arc, a dark green interlude and interviews → product on a mint 3D stage → lifestyle → flat green footer with a giant wordmark.
- **Type.** Tazugane Gothic for Japanese, Helvetica Now Display for Latin.
- **Persistent controls.** A green pill bottom centre whose label changes with the chapter and links to the deeper page; a dot pager on the right edge; a green tab top right for the store.
- **3D / WebGL.** three.js, one full-screen canvas for the whole page: photo ribbons, particles, the product stage.
- **Worth borrowing.**
  - Product on a staged 3D set in the brand green: `shots/zeroz-product-stage.jpg`.
  - A persistent action pill that changes with the section: `shots/zeroz-sheet.jpg`.

### 19. ERA Residence

https://www.era-residence.com/ · 18 desktop frames over a 24,605 px page; a cookie card covers the bottom right of every frame · sheet: `shots/era-sheet.jpg`

- **Section order.** Preloader (plum, wordmark with a script word) → full-bleed render → concept statement → quote over an image → statement with cut-out flowers in the corners → giant moving word → location → aerial film → floor plans → night render with a feature list → circular mask reveal → image pairs → giant word over an image → closing with the phone number.
- **Type.** Ambroise Francois, a condensed didone, in caps; H1 is 173 px, 12vw. Maison Neue Extended bold at 10 to 14 px for labels. A script face for single accent words that overlap the caps.
- **Motion (from frames).** A vertical rule on the left edge shows scroll progress as a number. One section opens through a growing circle. The building render changes from day to night inside a section; this is what Awwwards lists as "Day Night Theme" and it is an image change, not a page theme.
- **3D / WebGL.** None. GSAP with ScrollTrigger, Lottie and video.
- **Worth borrowing.**
  - Location told as dots along one hand-drawn line with travel times, no map: `shots/era-route-line-map.jpg`.
  - Feature list over a full-bleed image, active item full strength and the rest faded: `shots/era-feature-list-over-image.jpg`.
  - Closing screen where the phone number is the headline: `shots/era-sheet.jpg`. Preloader: `shots/era-preloader-strip.jpg`.

### 20. Shopify Editions Winter '26

https://www.shopify.com/editions/winter2026 · 18 desktop frames over a 54,129 px page, about three viewports apart · sheet: `shots/shopify-sheet.jpg`

- **What the page is.** A release catalogue in twelve chapters. Each chapter opens on a full-bleed painting with the chapter name at 194 px, 13.5vw, in Neue Montreal 700, and one serif line beneath that starts with a script initial. Chapter content sits on a putty ground with product screenshots.
- **Persistent index.** The chapter list sits bottom left on every screen with an item count beside each name.
- **Type.** Neue Montreal 700 for display, HW Cigars (serif) for sub-lines, Imperial Script for initials, Inter for interface text. Four families, each with one role.
- **3D / WebGL.** three.js, five canvases, for the layered paintings and transitions.
- **Worth borrowing.**
  - A repeated chapter opening (image, one giant word, one serif line) and a persistent index with counts: `shots/shopify-chapter-heading-index.jpg`.

### 21. Hubtown (partial)

https://hubtown.co.in/ · 2 frames: preloader and hero

- **Preloader.** A row of twelve square dots filling, a monospace "LOADING CONTENT" label and a percentage: `shots/hubtown-preloader.jpg`.
- **Hero.** A full-screen 3D scene inside a thin frame with cut corners. Headline centred low in bold caps at about 30 px (2vw). A chapter index on the left edge. A bottom bar in three cells: sound on the left, "Scroll to explore" in the centre, "Chat with us" with a WhatsApp icon on the right.
- **Worth borrowing.**
  - WhatsApp as a permanent cell of the page frame, not a floating bubble: `shots/hubtown-hero-hud-whatsapp.jpg`.

---

## 3. Evidence tallies

Counted over the 21 sites with a usable capture (20 full, 1 partial).

### Jury scores

| | Design | Usability | Creativity | Content |
|---|---|---|---|---|
| Mean of the 21 | 7.60 | 7.27 | 7.62 | 7.52 |

Usability is the lowest of the four sub-scores on 15 of the 21 sites (creativity on 4, content on 2). Usability carries 30 % of the jury score.

### Light or dark

Measured as the ground that carries most of the reading sections.

| Ground | Count | Sites |
|---|---|---|
| Light (white, cream, ivory, pale grey) | 15 | Agrumea, SSTR, CoffeeTech, CoMinVi, Polpharma, Seasats, /zeroz, Wolverine, Floema, Lightweight, Lando Norris, Terminal, ERA, Shopify Editions, Ironhill |
| Dark | 3 | Bucks Sauce, Delta Cafés, Hubtown |
| Saturated or mid-tone brand colour | 3 | Sweet Tape (lime), Son Daven (tan and charcoal), Kōzōwood (tan, ochre, brown) |

- Of the 15 light sites, 9 open dark or on full-bleed media and then turn light: SSTR, CoffeeTech, CoMinVi, Polpharma, Terminal, Lightweight, /zeroz, ERA, Shopify Editions.
- 17 of the 21 alternate light and dark (or light and deep-colour) sections within the one theme. The four that hold one ground throughout, as far as captured, are Agrumea, Bucks Sauce, Ironhill and Hubtown.
- **Sites offering both themes: 0 of 21.** No frame shows a theme control. The home page HTML and first three stylesheets of each site were fetched and searched: `prefers-color-scheme` appears only on favicon links (SSTR, Polpharma, ERA) and in Next.js error-page boilerplate (Sweet Tape, Seasats, Lightweight). Bucks Sauce returned a host checkpoint page to the fetch and is unverified by that method. Because of this no `--dark` capture was made.

### Dominant hue

| Hue family | Count | Sites |
|---|---|---|
| Green | 7 | Sweet Tape, Polpharma, /zeroz, Ironhill, Terminal, Lando Norris, Seasats |
| Orange, terracotta, red | 4 | SSTR, CoMinVi, CoffeeTech, Agrumea |
| Brown, tan, earth | 4 | Delta Cafés, Son Daven, Kōzōwood, Bucks Sauce |
| Neutral black, white, grey | 3 | Wolverine, Lightweight, Shopify Editions |
| Blue | 2 | Hubtown, ERA |
| Yellow | 1 | Floema |

- Green splits two ways: deep green as the ground or ink (Polpharma `#005453`, Terminal `#052424`, Ironhill `#344128`, Sweet Tape `#0D470C`) and bright green or lime as the accent (Sweet Tape `#B6FE00`, Lando Norris `#D2FF00`, Terminal `#ABFF02`, /zeroz `#00AA54`).
- Three sites use one orange accent on a black-and-grey system (SSTR, CoMinVi, CoffeeTech). All three are industrial.
- Awwwards lists at most two colours per site, so its palettes say which two colours the makers chose to name, not the full range. Live-site colours are given in the studies where they were read from the page.
- Nearest to Greenline's green and gold: Ironhill (dark green, cream, yellow accent). Nearest to gold and charcoal: Son Daven and Kōzōwood.

### Typefaces

| Pattern | Count | Sites |
|---|---|---|
| Serif display with sans text | 9 | Agrumea, Delta Cafés, Polpharma, Son Daven, Kōzōwood, Lando Norris, ERA, Shopify Editions, Ironhill |
| Sans only, or sans with a mono | 11 | Sweet Tape, SSTR, CoffeeTech, CoMinVi, Bucks Sauce, /zeroz, Wolverine, Floema, Lightweight, Terminal, Hubtown |
| Hybrid display (Season Mix) with sans | 1 | Seasats |

- **One family for the whole site:** 4 (SSTR, CoffeeTech, Floema, Lightweight).
- **A monospace for labels, buttons and data:** 6 (SSTR, CoMinVi, Seasats, Wolverine, Terminal, Hubtown). All six are industrial or corporate.
- **Display in caps:** 10 (Sweet Tape, Agrumea, SSTR, Son Daven, Bucks Sauce, Lightweight, Lando Norris, ERA, Ironhill, Hubtown). **Sentence case:** 10. Delta Cafés uses both.
- **No typeface repeats across more than two sites.** What repeats is the source and the kind:
  - Inter or Inter Tight as the text face: 4 (CoffeeTech, Sweet Tape, Bucks Sauce, Shopify Editions).
  - Dinamo grotesks (Monument Grotesk, Diatype, Repro): 3 (SSTR, Wolverine, Lightweight).
  - Pangram Pangram faces (Supply Mono, Mori, Woodland, Neue Montreal): 4 (CoMinVi, Kōzōwood, Ironhill, Shopify Editions).
  - Season (Mix or Sans): 2 (Polpharma, Seasats). Helvetica Now Display: 2 (CoMinVi, /zeroz). Supply Mono: 2 (CoMinVi, Seasats).
  - Condensed caps display faces: 4 (Sweet Tape, Bucks Sauce, Delta Cafés, ERA). All four are consumer brands or property.
- **Largest heading as a share of viewport width**, where measured: Sweet Tape 20vw, CoffeeTech 15vw, Shopify Editions 13.5vw, ERA 12vw, Wolverine 8.9vw, Seasats 8.6vw, Bucks Sauce 6.9vw, Lando Norris 6.7vw, Kōzōwood 6.7vw, Terminal 5.7vw, Polpharma 5.5vw, CoMinVi 4vw, Floema 4vw, SSTR 3.3vw, Lightweight 3.3vw, Hubtown 2vw. 10 of the 16 measured stay under 7vw; the industrial B2B sites (CoMinVi, SSTR, Terminal, Hubtown) are all under 6vw.

### WebGL and three.js

| | Count | Sites |
|---|---|---|
| three.js detected | 13 | Sweet Tape, Agrumea, SSTR, Polpharma, Seasats, /zeroz, Floema, Kōzōwood, Lightweight, Lando Norris, Hubtown, Shopify Editions, Ironhill |
| Canvas in use, three.js not detected | 5 | CoMinVi, Son Daven, Terminal, Bucks Sauce, Delta Cafés |
| No canvas | 3 | CoffeeTech (at capture), Wolverine, ERA |

What the canvas is for, on the 18 that use one:

- **The product or one object as a 3D model: 8** (Sweet Tape, Agrumea, SSTR, CoMinVi, Seasats, Lightweight, Lando Norris, /zeroz).
- **Atmosphere, illustration or image transitions: 8** (Polpharma, Son Daven, Floema, Terminal, Shopify Editions, Ironhill, Bucks Sauce, Hubtown).
- **Purpose not visible in the capture: 2** (Delta Cafés, Kōzōwood).

Only one site (Lightweight) uses 3D to explain how the product is built. Three award winners in the set use no canvas at all.

### Smooth scrolling and libraries

- **Lenis: 17 of 21.** Not detected on CoffeeTech, Lightweight, Hubtown, Ironhill.
- **Pages that take over scrolling entirely** (the document does not scroll normally): 4 (Agrumea, CoMinVi, Ironhill, Hubtown). These are also the four the capture tool could not walk through to an end.
- **GSAP:** detected on 4 (SSTR, Polpharma, Son Daven, ERA); listed by Awwwards on 11. The two lists together cover 12 of 21.
- **Page-transition library:** Barba on 6 (SSTR, CoMinVi, Polpharma, Son Daven, /zeroz, ERA), Swup on 1 (Wolverine).
- **Swiper** on 3 (Polpharma, Son Daven, Seasats). **Lottie** on 1 (ERA). **Unicorn Studio** on 1 (Polpharma).
- **Framework:** Nuxt 7 (Agrumea, Delta Cafés, Floema, Kōzōwood, Terminal, Hubtown, Ironhill), Webflow 6 (CoffeeTech, CoMinVi, Polpharma, Son Daven, Lando Norris, ERA), Next.js 4 (Sweet Tape, Bucks Sauce, Seasats, Lightweight), Astro 1 (SSTR, per Awwwards), not identified 3 (/zeroz, Wolverine, Shopify Editions).
- **Video:** 14 of 21 have at least one video element; Bucks Sauce and Seasats have 26 each.

### Hero patterns

| Pattern | Count | Sites |
|---|---|---|
| Full-bleed film, photo or rendered scene | 8 | Delta Cafés, CoMinVi, Kōzōwood, Terminal, ERA, Shopify Editions, Son Daven, SSTR |
| 3D object or scene | 4 | Agrumea, Hubtown, Lightweight, Lando Norris |
| Giant type leading, product with it | 3 | Sweet Tape, CoffeeTech, Bucks Sauce |
| Rounded media card inset from the page edges | 2 | Wolverine, Seasats |
| Text first, no media | 2 | Ironhill, /zeroz |
| Abstract shader | 1 | Polpharma |
| Floating image field with a small headline | 1 | Floema |

- **The product is visible in the first screen on 8 of 21** (Sweet Tape, Agrumea, CoffeeTech, Bucks Sauce, Lightweight, SSTR, Wolverine, Seasats).
- **A designed preloader on 17 of 21.** None on CoffeeTech, Floema, Kōzōwood, Wolverine. Of the 17: logo or wordmark on a flat brand colour 9, a numeric counter 4 (Agrumea, SSTR, Hubtown, Ironhill), a thin progress line 2 (Lightweight, Shopify Editions), a colour-shape sequence 1 (Bucks Sauce), a light slit on black 1 (/zeroz).

### Other repeated patterns

- **Text that inks in with scroll** (words or characters go from faint to full, seen mid-change in a frame): 5 (Kōzōwood, Terminal, CoMinVi, Ironhill, Polpharma). Son Daven, Bucks Sauce and Lando Norris also reveal statements in steps, but the frames do not show which way.
- **Pinned or chaptered pages with an index, counter or progress rule at the edge:** 5 (Floema, Lightweight, Hubtown, Shopify Editions, ERA).
- **Pill-shaped navigation or buttons:** 9 (Floema, Polpharma, Terminal, Seasats, Delta Cafés, /zeroz, Kōzōwood, Agrumea, Son Daven). **Cut-corner or notched shapes:** 3 (SSTR, Terminal, Hubtown).
- **Marquee:** 3 (Sweet Tape on a curve, Bucks Sauce as a promo bar, CoffeeTech as one giant line), plus sideways-moving giant words on Sweet Tape and ERA.
- **Hairline rules as the main structural device:** at least 8 (SSTR, CoMinVi, Polpharma, Son Daven, Seasats, Terminal, Kōzōwood, Wolverine).
- **A map or location section:** 4 seen (Son Daven, ERA, SSTR on mobile, Seasats as a globe). CoMinVi and Hubtown list one on Awwwards that the capture did not reach.
- **WhatsApp as a contact route:** 2 (Hubtown in the page frame, SSTR in the footer).
- **Custom cursor:** not countable from stills.

---

## 4. Section-by-section pick list

The two or three best examples in this set for each section of the brief. "Best" here means the clearest, most transferable instance of a pattern in the captures; it is a judgement.

| Section | Site and URL | Frame | What it shows |
|---|---|---|---|
| **Preloader / intro** | Ironhill · https://ironhill.au/ | `shots/ironhill-preloader-counter.jpg`, `shots/ironhill-preloader-strip.jpg` | Odometer counter in the brand green on cream, one small illustration. |
| | SSTR · https://sstr.tech/en/ | `shots/sstr-preloader-strip.jpg` | Grid loader with a percentage and a "READY" end state. |
| | Bucks Sauce · https://buckssauce.com/ | `shots/bucks-preloader-strip.jpg` | Rings in the four product colours, then the logo. Closest to a four-lid idea. |
| **Header and navigation** | Terminal Industries · https://terminal-industries.com | `shots/terminal-hero-header.jpg` | Floating pill with links and three graded calls to action. |
| | Floema · https://www.floema.com/en | `shots/floema-hero.jpg` | Wordmark and search left, four touching pills, language right. |
| | Polpharma Biologics · https://www.polpharmabiologics.com/ | `shots/polpharma-hero-nav.jpg` | Pills joined into one shape, one contact pill in the action colour. |
| **Theme toggle** | No example in this set (0 of 21 offer two themes). | | This section needs references from another lane. |
| | Sweet Tape · https://sweet-tape.com/ | `shots/sweet-tape-hero.jpg` | Nearest in form only: a pill switch fixed bottom right (it toggles sound). |
| | ERA Residence · https://www.era-residence.com/ | `shots/era-feature-list-over-image.jpg` | Nearest in idea only: the same scene shown by day and by night. |
| **Hero** | Sweet Tape · https://sweet-tape.com/ | `shots/sweet-tape-hero.jpg` | Giant type at 20vw with one 3D product on a green ground. |
| | CoffeeTech · https://coffee-tech.com/ | `shots/coffee-tech-hero-product.jpg` | Type alone at 15vw, then the product revealed under it. |
| | Bucks Sauce · https://buckssauce.com/ | `shots/bucks-hero-marquee.jpg` | Outline and solid type, product on a colour disc, product switcher in the hero. |
| **Brand statement / story** | Kōzōwood · https://kozowood.com/en | `shots/kozowood-text-reveal.jpg` | Serif statement revealed word by word with scroll. |
| | Lando Norris · https://landonorris.com/ | `shots/lando-mixed-type-statement.jpg` | Two families and two colours inside one statement. |
| | CoMinVi · https://www.cominvi.com.mx/ | `shots/cominvi-statement-numbers.jpg` | Section tag, bold statement, photo and proof numbers in one block. |
| **Product showcase (four products)** | Bucks Sauce · https://buckssauce.com/ | `shots/bucks-four-products.jpg` | Four products on four colour tiles in one row. |
| | Sweet Tape · https://sweet-tape.com/ | `shots/sweet-tape-giant-word.jpg`, `shots/sweet-tape-marquee-products.jpg` | Colour-coded round products passing over giant words; slider with use chips. |
| | Seasats · https://www.seasats.com/ | `shots/seasats-product-features-switcher.jpg` | One colour section per product with a sticky switcher. |
| **Features** | Bucks Sauce · https://buckssauce.com/ | `shots/bucks-feature-stack.jpg` | Four claims as cards that stack on scroll. |
| | SSTR · https://sstr.tech/en/ | `shots/sstr-product-benefits.jpg` | Numbered benefit rows beside a rotating product. |
| | Terminal Industries · https://terminal-industries.com | `shots/terminal-feature-inkin-notched-media.jpg` | Pinned sequence: text inks in on the left, media changes on the right. |
| **Manufacturing and numbers** | CoMinVi · https://www.cominvi.com.mx/ | `shots/cominvi-statement-numbers.jpg` | Six figures with icons and mono labels on hairlines. |
| | SSTR · https://sstr.tech/en/ | `shots/sstr-numbers-chart.jpg` | Two large results, each with a chart that draws in. |
| | Polpharma Biologics · https://www.polpharmabiologics.com/ | `shots/polpharma-product-stats.jpg` | Three stat rows laid over a product film. |
| **Production film** | Kōzōwood · https://kozowood.com/en | `shots/kozowood-sheet.jpg` | Film first through a circular porthole, then as a full-width band. |
| | Wolverine Worldwide · https://www.wolverineworldwide.com/ | `shots/wolverine-hero.jpg` | Film inside a rounded card inset from the page edges. |
| | Seasats · https://www.seasats.com/ | `shots/seasats-sheet.jpg` | Full-bleed factory film with short captions in columns beneath. |
| **Applications ("which adhesive for which material")** | CoMinVi · https://www.cominvi.com.mx/ | `shots/cominvi-selector-3d.jpg` | Pinned list on the left, the matching 3D object in a dial, a code on the right. |
| | Floema · https://www.floema.com/en | `shots/floema-collections-list.jpg` | Giant rows of icon, name, inline image and count. |
| | Sweet Tape · https://sweet-tape.com/ | `shots/sweet-tape-marquee-products.jpg` | Use-case chips beside each product. |
| **Market presence map** | Son Daven · https://sondaven.com/en | `shots/son-daven-map-dial.jpg` | Line-art map with pins beside a card with a dial and pager. |
| | ERA Residence · https://www.era-residence.com/ | `shots/era-route-line-map.jpg` | Places as dots on one drawn line, no map. |
| | SSTR · https://sstr.tech/en/ | `shots/sstr-mobile-sheet.jpg` | Dark map with accent pins and zoom controls. |
| **News and updates** | Son Daven · https://sondaven.com/en | `shots/son-daven-news.jpg` | Full-width title, filter switch, last-update date, image cards. |
| | CoffeeTech · https://coffee-tech.com/ | `shots/coffee-tech-sheet.jpg` | Three cards with tag chips and previous and next buttons. |
| | Seasats · https://www.seasats.com/ | `shots/seasats-mobile-sheet.jpg` | Press list as rows: source chip, title, thumbnail, type and date. |
| **Closing CTA (dealer enquiries, WhatsApp)** | Terminal Industries · https://terminal-industries.com | `shots/terminal-cta-form.jpg` | What you get and who trusts us on the left, a form card on the right. |
| | SSTR · https://sstr.tech/en/ | `shots/sstr-cta-form.jpg` | "We reply within a day" label, underline form, a named person's portrait. |
| | Hubtown · https://hubtown.co.in/ | `shots/hubtown-hero-hud-whatsapp.jpg` | WhatsApp as a fixed cell of the page frame. |
| **Footer** | Sweet Tape · https://sweet-tape.com/ | `shots/sweet-tape-footer.jpg` | Navigation words, logo, products as falling discs. |
| | Kōzōwood · https://kozowood.com/en | `shots/kozowood-footer.jpg` | Large serif navigation list and a cropped wordmark. |
| | Lando Norris · https://landonorris.com/ | `shots/lando-footer.jpg` | Dark rounded card inset on a glowing ground, object in the centre. |
| **Cursor** | Not verifiable from stills. Sweet Tape draws a custom arrow; ERA shows a circle labelled "Book a call now" near the pointer position. Both unverified. | `shots/sweet-tape-hero.jpg`, `shots/era-feature-list-over-image.jpg` | Confirm with the motion lane before relying on either. |
| **Buttons** | Floema · https://www.floema.com/en | `shots/floema-chapter-wipe-catalogue.jpg` | White pill with an icon in a square at one end. |
| | SSTR · https://sstr.tech/en/ | `shots/sstr-product-benefits.jpg` | Cut-corner accent button with a "↳" mark; full-width bar version. |
| | CoMinVi · https://www.cominvi.com.mx/ | `shots/cominvi-statement-numbers.jpg` | Black mono label with a boxed arrow. |
| **Text reveals** | Kōzōwood · https://kozowood.com/en | `shots/kozowood-text-reveal.jpg` | Word by word, tied to scroll. |
| | Terminal Industries · https://terminal-industries.com | `shots/terminal-feature-inkin-notched-media.jpg` | Character by character, grey to dark. |
| | Ironhill · https://ironhill.au/ | `shots/ironhill-statement-inkin.jpg` | Line by line in caps, pale to dark green. |
| **Section transitions** | Floema · https://www.floema.com/en | `shots/floema-chapter-wipe-catalogue.jpg` | Next image arrives as horizontal slices. |
| | Sweet Tape · https://sweet-tape.com/ | `shots/sweet-tape-marquee-products.jpg` | Curved section edges that slide over the previous section. |
| | Polpharma Biologics · https://www.polpharmabiologics.com/ | `shots/polpharma-sheet.jpg` | Reveal through a mask made of the logo's shapes. |
| **Marquees** | Sweet Tape · https://sweet-tape.com/ | `shots/sweet-tape-marquee-products.jpg` | Text band following a curve between two sections. |
| | Bucks Sauce · https://buckssauce.com/ | `shots/bucks-hero-marquee.jpg` | Thin promo bar at the top, dismissable. |
| | CoffeeTech · https://coffee-tech.com/ | `shots/coffee-tech-sheet.jpg` | One giant line at about 9vw between two sections. |

---

## 5. Ranked shortlist: the 8 most worth borrowing from

This ranking is a judgement. It weighs three things: how close the site's subject and content are to ours (a physical product range, manufacturing, B2B enquiries), how many sections of the brief it gives a usable pattern for, and how well the pattern survives on mobile where a mobile capture exists. It does not rank by jury score; Lando Norris and Shopify Editions score highest but answer fewer of our sections.

| Rank | Site | Take these | Frames |
|---|---|---|---|
| 1 | **Sweet Tape** · https://sweet-tape.com/ | (a) Colour-coded round products moving across giant single words. (b) The footer and the curved section edges with a marquee on the curve. | `shots/sweet-tape-giant-word.jpg`, `shots/sweet-tape-footer.jpg`, `shots/sweet-tape-marquee-products.jpg` |
| 2 | **Bucks Sauce** · https://buckssauce.com/ | (a) Four products on four colour tiles. (b) Features as cards that stack on scroll. | `shots/bucks-four-products.jpg`, `shots/bucks-feature-stack.jpg` |
| 3 | **CoMinVi** · https://www.cominvi.com.mx/ | (a) The pinned list-and-object selector, for applications. (b) Statement with an icon number grid, for manufacturing. | `shots/cominvi-selector-3d.jpg`, `shots/cominvi-statement-numbers.jpg` |
| 4 | **SSTR** · https://sstr.tech/en/ | (a) Product with numbered benefit rows and results with charts. (b) The enquiry form block and the grid preloader. | `shots/sstr-product-benefits.jpg`, `shots/sstr-numbers-chart.jpg`, `shots/sstr-cta-form.jpg`, `shots/sstr-preloader-strip.jpg` |
| 5 | **Floema** · https://www.floema.com/en | (a) Pinned chapters with a slice wipe and a catalogue card. (b) Pill navigation and the category list rows. | `shots/floema-chapter-wipe-catalogue.jpg`, `shots/floema-collections-list.jpg`, `shots/floema-hero.jpg` |
| 6 | **Seasats** · https://www.seasats.com/ | (a) One colour section per product with a sticky product switcher. (b) Feature list and spec table layout. | `shots/seasats-product-features-switcher.jpg`, `shots/seasats-mobile-sheet.jpg` |
| 7 | **Son Daven** · https://sondaven.com/en | (a) The map with a dial card. (b) The news section. Also the discipline of a two-colour tan and charcoal system. | `shots/son-daven-map-dial.jpg`, `shots/son-daven-news.jpg` |
| 8 | **Kōzōwood** · https://kozowood.com/en | (a) The scroll-tied word reveal on a brand statement. (b) The footer; and film shown through a porthole. | `shots/kozowood-text-reveal.jpg`, `shots/kozowood-footer.jpg` |

Next in line, each for one part:

- **Terminal Industries**: contact form block and header with three graded actions (`shots/terminal-cta-form.jpg`, `shots/terminal-hero-header.jpg`).
- **Ironhill**: counter preloader, and the green, cream and yellow palette (`shots/ironhill-preloader-counter.jpg`, `shots/ironhill-product-slide.jpg`).
- **Lightweight**: one 3D product through feature chapters with an exploded view (`shots/lightweight-3d-exploded-chapters.jpg`).
- **Polpharma Biologics**: stats over a product film on deep green (`shots/polpharma-product-stats.jpg`).
- **Lando Norris**: mixed-family statement (`shots/lando-mixed-type-statement.jpg`).
- **CoffeeTech**: type-then-product hero (`shots/coffee-tech-hero-product.jpg`).

---

## 6. Gaps and things not verified

- **Theme toggle.** No site in the set has one. This lane has no reference for it.
- **Cursor.** Not observable in stills.
- **Easing, duration, hover states.** Not observable in stills. Everything under "Motion (from frames)" needs the motion lane's recordings to confirm.
- **Santioni Spirits and Forge Automotive.** Not captured (unsupported-browser screen; entry gate).
- **Hubtown.** Preloader and hero only. Its map navigation was not seen.
- **CoMinVi.** Footer and the map element that Awwwards lists were not reached.
- **Ironhill.** Last 30 % of the page and the footer were not reached.
- **SSTR.** Desktop hero not captured; mobile hero is.
- **Delta Cafés.** Lower 40 % of each frame is behind a cookie banner.
- **CoffeeTech.** The 3D hero and 360 views that Awwwards lists were not detected at capture.
- **Lando Norris.** The hero's 3D head did not render in headless Chrome.
- **Lightweight.** One film embed did not load.
- **GSAP use.** Detected on 4, listed by Awwwards on 11; the true number is at least 12 and cannot be pinned down from outside.
- **Awwwards dates and scores** are as printed on each winner page on the research date.

---

## Appendix: the long list (46)

All from Awwwards listing pages; data from each winner page. "Captured" refers to section 1.

| Site | Live URL | Awwwards URL | Awards (date of Site of the Day or main award) | Score (design / usability / creativity / content) | Palette | Awwwards tags | Captured |
|---|---|---|---|---|---|---|---|
| Sweet Tape | https://sweet-tape.com/ | https://www.awwwards.com/sites/sweet-tape | Developer Award, Site of the Day (Nov 17, 2026) | 7.36 (7.44/7.09/7.72/7.16) | `#B6FE00` `#0D470C` | Business & Corporate, Web & Interactive, Animation, Typography, Storytelling, 3D, UI design, Microinteractions, WebGL, GSAP, Figma | yes |
| Agrumea Farm | https://www.agrumeafarm.it/en | https://www.awwwards.com/sites/agrumea-farm | Product Honors, Developer Award, Site of the Day (Nov 5, 2026) | 7.33 (7.4/7.29/7.23/7.4) | `#762530` `#E94E1B` | Food & Drink, Promotional, Animation, Navigation Menu, Typography, 3D, Interaction Design, Header Design, GSAP, Three.js, Nuxt.js | yes |
| Delta Cafés | https://deltacafes.com/en | https://www.awwwards.com/sites/delta-cafes | Developer Award, Site of the Day (Nov 13, 2026) | 7.33 (7.4/7.11/7.4/7.53) | `#35221A` | Food & Drink, Music & Sound, Promotional, Storytelling, Photo & Video, 404 pages, Vue.js, Sanity, Blender | yes |
| Forge Automotive | https://forgeautomotive.co.uk/ | https://www.awwwards.com/sites/forge-automotive | Developer Award, Site of the Day (Oct 25, 2026) | 7.24 (7.16/7.09/7.47/7.5) | `#0C0C0C` `#410306` | Business & Corporate, Other, Luxury, Animation, Infinite Scroll, Parallax, Scrolling, Transitions, Storytelling, WebGL, GSAP, Next.js | blocked (entry gate) |
| CoMinVi | https://www.cominvi.com.mx/ | https://www.awwwards.com/sites/cominvi | Developer Award, Site of the Day (Sep 30, 2026) | 7.44 (7.71/7.04/7.5/7.42) | `#151515` `#FF7511` | Business & Corporate, Other, Technology, Animation, Graphic design, Content architecture, Webflow, Javascript, Figma | yes |
| SSTR - Friction Reduction | https://sstr.tech/en/ | https://www.awwwards.com/sites/sstr-friction-reduction | Developer Award, Site of the Day (Aug 16, 2026) | 7.17 (7.17/7.16/7.28/6.98) | `#FE5B2A` `#18191B` | Business & Corporate, Technology, Web & Interactive, Animation, Clean, Minimal, Typography, Data Visualization, Interaction Design, GSAP, BARBA.js, Astro | yes |
| CoffeeTech® | https://coffee-tech.com/ | https://www.awwwards.com/sites/coffeetech-r | Developer Award, Site of the Day (Jul 16, 2026) | 7.18 (7.25/7.26/6.97/7.12) | `#C8603D` `#0D0E13` | Business & Corporate, Technology, Clean, Minimal, Transitions, 360, 3D, GSAP, Webflow, Javascript | yes |
| Polpharma Biologics | https://www.polpharmabiologics.com/ | https://www.awwwards.com/sites/polpharma-biologics | Developer Award, Site of the Day (Nov 25, 2026) | 7.36 (7.31/7.33/7.56/7.27) | `#005453` `#C6ECEB` | Business & Corporate, Promotional, Technology, Animation, Parallax, Scrolling, Storytelling, Photo & Video, CSS, BARBA.js, Webflow | yes |
| /zeroz Brand Site | https://otsuka-air.jp/ | https://www.awwwards.com/sites/zeroz-brand-site | Developer Award, Site of the Day (Aug 24, 2026) | 7.41 (7.38/7.19/7.9/7.29) | `#00AA54` | E-Commerce, Food & Drink, Technology, Scrolling, Typography, Storytelling, 3D, Header Design, Microinteractions, WebGL, Three.js, Blender | yes |
| CIAO ENERGY - LAUNCH WEBSITE | https://www.ciaoenergy.com/ | https://www.awwwards.com/sites/ciao-energy-launch-website | Developer Award, Site of the Day (Jul 30, 2026) | 7.22 (7.2/7.16/7.45/7.02) | `#EEEEEE` `#191917` | Food & Drink, Promotional, Experimental, Animation, Clean, Infinite Scroll, Sound-Audio, 3D, Three.js, Webflow, Blender | no |
| Bucks Sauce | https://buckssauce.com/ | https://www.awwwards.com/sites/bucks-sauce | E-commerce Honors, Developer Award, Site of the Day (Jul 3, 2026) | 7.34 (7.4/7.13/7.5/7.47) | `#100B06` `#F5E4C7` | E-Commerce, Food & Drink, Startups, Icons, Menu - Vertical, UI design, About Page, Microinteractions, GSAP, Vercel, Javascript | yes |
| Santioni Spirits | https://santionispirits.com/ | https://www.awwwards.com/sites/santioni-spirits | Business & Services Honors, Developer Award, Site of the Month (Oct 5, 2026) | 8.09 (8.25/7.54/8.5/8.28) | `#592223` `#C82924` | Art & Illustration, Food & Drink, Web & Interactive, Animation, Typography, Illustration, Sound-Audio, Storytelling, Interaction Design, WebGL | blocked (unsupported browser) |
| Son Daven | https://sondaven.com/en | https://www.awwwards.com/sites/son-daven | Business & Services Honors, Developer Award, Site of the Month (Jun 5, 2026) | 7.62 (7.7/7.16/8.15/7.59) | `#A89474` `#2C2824` | E-Commerce, Food & Drink, Hotel / Restaurant, Animation, Scrolling, Storytelling, UI design, Microinteractions, WebGL, GSAP, Webflow | yes |
| Floema | https://www.floema.com/en | https://www.awwwards.com/sites/floema | Developer Award, Site of the Month (May 13, 2026) | 7.65 (7.77/7.38/7.82/7.64) | `#E9E778` `#241F21` | Business & Corporate, E-Commerce, Promotional, Photographic, Storytelling, 3D, Header Design, WebGL, GSAP, Nuxt.js | yes |
| Lightweight | https://lightweight.info/ | https://www.awwwards.com/sites/lightweight | Product Honors, Developer Award, Site of the Day (Feb 15, 2026) | 7.24 (7.38/6.99/7.3/7.36) | `#191919` `#C6C7CF` | Sports, Web & Interactive, Animation, Scrolling, 3D, Interaction Design, Three.js, React, Next.js | yes |
| The Watch | https://thewatch.60fps.fr/ | https://www.awwwards.com/sites/the-watch | Product Honors, Developer Award, Site of the Day (Aug 17, 2026) | 7.59 (7.51/7.48/7.74/7.9) | `#000000` `#808080` | Web & Interactive, Experimental, Luxury, 360, 3D, Project Page, WebGL, Three.js | no |
| Radian | https://www.rideradian.com/ | https://www.awwwards.com/sites/radian | Developer Award, Site of the Day (Jul 4, 2026) | 7.23 (7.27/7.17/7.23/7.28) | `#FDEB07` `#121714` | E-Commerce, Sports, Startups, Animation, Scrolling, Video, Interaction Design, Header Design, Project Page, GSAP, BARBA.js, Webflow | no |
| IRONHILL | https://ironhill.au/ | https://www.awwwards.com/sites/ironhill | Typography Honors, Developer Award, Site of the Day (Jan 22, 2026) | 7.51 (7.61/7.4/7.48/7.47) | `#F4EDDD` `#344128` | Food & Drink, Promotional, Web & Interactive, Illustration, Storytelling, Copy design, Microinteractions, Footer Design, CSS, WebGL, Figma | yes |
| ESR Bespoke | https://www.esrbespoke.au/ | https://www.awwwards.com/sites/esr-bespoke | Developer Award, Site of the Day (Oct 23, 2026) | 7.31 (7.51/7.04/7.24/7.43) | `#000` `#fff` | Business & Corporate, Promotional, Luxury, Big Background Images, Clean, Footer Design, After Effects, Figma, Sanity | no |
| Kōzōwood — Made of Nature | https://kozowood.com/en | https://www.awwwards.com/sites/kozowood-made-of-nature | Business & Services Honors, Developer Award, Site of the Day (Feb 5, 2024) | 7.52 (7.63/7.43/7.37/7.7) | not listed | not listed | yes |
| Gufram | https://gufram.it/en/ | https://www.awwwards.com/sites/gufram | Business & Services Honors, Developer Award, Site of the Day (Feb 10, 2025) | 7.55 (7.38/7.45/8.08/7.5) | `#ffffff` `#000000` | Architecture, Luxury, Animation, Colorful, Flat Design, Infinite Scroll, Gestures / Interaction | no |
| CANCAN Furnishings | https://cancanfurnishings.com/ | https://www.awwwards.com/sites/cancan-furnishings | Honorable Mention, E-commerce Honors (Oct 16, 2025) | not shown | not listed | not listed | no |
| Composites.archi | https://www.composites.archi | https://www.awwwards.com/sites/composites-archi | Business & Services Honors, Developer Award, Site of the Day (Apr 8, 2025) | 7.6 (7.73/7.06/8.08/7.77) | `#F18010` | Architecture, Art & Illustration, Technology, Scrolling, Storytelling, 3D | no |
| Terminal Industries | https://terminal-industries.com | https://www.awwwards.com/sites/terminal-industries | Business & Services Honors, Developer Award, Site of the Month (Sep 3, 2025) | 7.68 (7.95/7.36/7.65/7.57) | not listed | not listed | yes |
| Montfort | https://mont-fort.com/ | https://www.awwwards.com/sites/montfort | Business & Services Honors, Developer Award, Site of the Month (Jun 23, 2025) | 7.62 (7.67/7.4/7.85/7.65) | `#29648e` `#f4f6f8` | Business & Corporate, Web & Interactive, Scrolling, Responsive, 3D, Gestures / Interaction, UI design | no |
| SPYLT Milk | https://www.spylt.com/ | https://www.awwwards.com/sites/spylt-milk | E-commerce Honors, Site of the Day (Mar 14, 2025) | 7.37 (7.41/7.31/7.38/7.41) | `#faeade` `#523122` | E-Commerce, Food & Drink, Animation, Transitions, Interaction Design, UI design, Microinteractions | no |
| ZETR | https://www.zetr.com.au/ | https://www.awwwards.com/sites/zetr | E-commerce Honors, Developer Award, Site of the Day (Aug 12, 2024) | 7.32 (7.58/6.94/7.4/7.28) | `#000` `#fff` | Architecture, E-Commerce, Web & Interactive, Animation, Big Background Images, Clean, UI design, Header Design, 404 pages | no |
| United Carriers | https://unitedcarriers.com/ | https://www.awwwards.com/sites/united-carriers | Developer Award, Site of the Day (Sep 6, 2026) | 7.28 (7.35/7/7.61/7.16) | `#0016CB` | Business & Corporate, Web & Interactive, Icons, Transitions, Responsive, Storytelling, 3D, Microinteractions, GSAP, Three.js, Webflow | no |
| Wolverine Worldwide | https://www.wolverineworldwide.com/ | https://www.awwwards.com/sites/wolverine-worldwide | Developer Award, Site of the Day (Jun 24, 2026) | 7.45 (7.66/7.31/7.11/7.68) | `#010101` `#FFFFFF` | Business & Corporate, Fashion, Sports, Big Background Images, Clean, Photo & Video, UI design, GSAP, Craft CMS, Locomotive Scroll | yes |
| Seasats | https://www.seasats.com/ | https://www.awwwards.com/sites/seasats | Developer Award, Site of the Day (Sep 8, 2026) | 7.44 (7.61/7.17/7.38/7.65) | `#619785` `#BF5114` | Business & Corporate, Institutions, Startups, Clean, Infinite Scroll, Unusual Navigation, Menu - Vertical, 3D, Footer Design, Javascript, Cinema 4D | yes |
| ATMOS® Lamp by AYOCIN | https://ayocin.com/ | https://www.awwwards.com/sites/atmos-r-lamp-by-ayocin | Product Honors, Developer Award, Site of the Day (Dec 3, 2024) | 7.58 (7.73/7.41/7.41/7.85) | `#FCF6EC` `#2E2521` | Business & Corporate, Promotional, Technology, Animation, Clean, Single page, Typography, Microinteractions, Contentful | no |
| Monolith | https://monolith.nyc/ | https://www.awwwards.com/sites/monolith | E-commerce Honors, Developer Award, Site of the Day (Dec 11, 2024) | 7.51 (7.71/7.23/7.38/7.77) | `#ECEAE5` `#28282A` | Architecture, E-Commerce, Luxury, Clean, Graphic design, Minimal, Typography, Gallery, Microinteractions | no |
| Lando Norris | https://landonorris.com/ | https://www.awwwards.com/sites/lando-norris | Developer Award, Site of the Year (Nov 17, 2025) | 8.18 (8.12/7.9/8.71/8.18) | `#D2FF00` `#111112` | Promotional, Sports, Web & Interactive, Colorful, 3D, Gestures / Interaction, WebGL, GSAP, Webflow | yes |
| ERA Residence | https://www.era-residence.com/ | https://www.awwwards.com/sites/era-residence | Developer Award, Site of the Month (Aug 31, 2026) | 7.61 (7.81/7.3/7.73/7.53) | `#B5CEDB` `#F8BBCB` | Architecture, Real Estate, Luxury, Parallax, Storytelling, Photo & Video, GSAP, Webflow | yes |
| Where Opportunity Takes Root | https://opportunity.waltonfamilyfoundation.org/ | https://www.awwwards.com/sites/where-opportunity-takes-root | Developer Award, Site of the Day (Nov 28, 2026) | 7.26 (7.31/7.25/7.16/7.31) | `#E7E72B` | Business & Corporate, Culture & Education, Social responsibility, Scrolling, Transitions, Data Visualization, Gallery, Storytelling, Microinteractions, Figma | no |
| PP Neue Montreal | https://neuemontreal.com/ | https://www.awwwards.com/sites/pp-neue-montreal | Typography Honors, Developer Award, Site of the Day (Jul 13, 2026) | 7.41 (7.53/7.31/7.38/7.31) | `#D82F2F` `#1A1A1A` | Promotional, Web & Interactive, Experimental, Animation, Clean, Colorful, Fullscreen, Graphic design, Footer Design, Motion, Figma, Framer | no |
| Mosby's Files | https://www.mosbyfiles.com/ | https://www.awwwards.com/sites/mosbys-files | Typography Honors, Developer Award, Site of the Day (Aug 13, 2026) | 7.23 (7.33/7.03/7.29/7.34) | `#D71E1E` `#1E4BD7` | Architecture, Technology, Experimental, Animation, Navigation Menu, Unusual Navigation, Transitions, Interaction Design, Footer Design, GSAP, Vue.js | no |
| Made With Gsap | https://madewithgsap.com/ | https://www.awwwards.com/sites/made-with-gsap-1 | Developer Award, Site of the Day (Jul 29, 2026) | 7.65 (7.69/7.53/7.75/7.66) | `#C9FE6E` `#0A0A0B` | Culture & Education, Technology, Web & Interactive, Animation, Clean, Scrolling, Gestures / Interaction, GSAP, Vanilla JS | no |
| Hubtown | https://hubtown.co.in/ | https://www.awwwards.com/sites/hubtown | Developer Award, Site of the Day (Jun 10, 2026) | 7.66 (7.78/7.22/7.94/7.89) | `#020A19` | Business & Corporate, Experimental, Real Estate, Animation, Storytelling, 3D, Interaction Design, HTML5, WebGL, GSAP | partial |
| Why Zero | https://why.zero.university/ | https://www.awwwards.com/sites/why-zero | Business & Services Honors, Developer Award, Site of the Month (Sep 7, 2026) | 7.73 (7.7/7.46/8.16/7.75) | `#ffffff` `#01C654` | Culture & Education, Technology, Startups, Single page, Sound-Audio, Storytelling, 3D, Gestures / Interaction, Filters and Effects, GSAP, Three.js, Blender | no |
| The Renaissance Edition | https://www.shopify.com/editions/winter2026 | https://www.awwwards.com/sites/the-renaissance-edition | Business & Services Honors, Developer Award, Site of the Month (Feb 9, 2026) | 7.92 (8.03/7.51/8.24/8.09) | `#F7F7EE` `#292919` | E-Commerce, Technology, Web & Interactive, Animation, Parallax, Transitions, 3D, Gestures / Interaction, Interaction Design, WebGL, Shopify, Blender | yes |
| Tresmares Capital | https://www.tresmarescapital.com/ | https://www.awwwards.com/sites/tresmares-capital | Developer Award, Site of the Day (Jun 12, 2026) | 7.25 (7.3/7.28/7.03/7.41) | `#D81413` `#ffffff` | Business & Corporate, Institutions, Startups, Animation, Clean, Minimal, Parallax, Scrolling, SVG, GSAP, Vanilla JS | no |
| sakazuki | https://sakazuki.io/ | https://www.awwwards.com/sites/sakazuki | Typography Honors, Site of the Day (Jun 14, 2026) | 7.23 (7.19/7.06/7.46/7.44) | `#C30D23` `#E1D6CE` | Culture & Education, Food & Drink, Experimental, Animation, Graphic design, Photographic, Figma, Adobe Illustrator | no |
| Serve Robotics | https://www.serverobotics.com/ | https://www.awwwards.com/sites/serve-robotics | Developer Award, Site of the Day (Jun 11, 2026) | 7.3 (7.29/7.21/7.44/7.38) | `#0F4233` `#61E5C0` | Business & Corporate, Technology, Web & Interactive, Storytelling, Interaction Design, Microinteractions, React, Tailwind, Sanity | no |
| Belgrade Arbor | https://belgradearbor.rs/en | https://www.awwwards.com/sites/belgrade-arbor | Developer Award, Site of the Day (Oct 17, 2026) | 7.22 (7.38/6.84/7.38/7.41) | `#F4F0DB` `#2E3A26` | Architecture, Web & Interactive, Real Estate, Navigation Menu, Video, Transitions, 3D, Interaction Design, next.js, GSAP, Three.js, Next.js | no |
| Opal Tadpole | https://www.opalcamera.com/opal-tadpole | https://www.awwwards.com/sites/opal-tadpole | Developer Award, Site of the Year (Jan 11, 2024) | 7.52 (7.73/7.34/7.27/7.64) | `#FFDB01` `#ffffff` | E-Commerce, Technology, Startups, Animation, Photographic, Single page, 3D, Interaction Design, Microinteractions | no |

Notes: CANCAN Furnishings holds an Honorable Mention and E-commerce Honors only; no score was shown on its page. SPYLT Milk and sakazuki have no Developer Award. Kōzōwood and Terminal Industries list no palette or tags on their winner pages. For Site of the Month and Site of the Year winners the date shown is the Site of the Day date.
