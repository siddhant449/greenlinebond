# Hero, navigation and preloader references

Lane: the top of the home page. Hero first, then header and navigation (open menu, theme toggle), then preloader or intro sequence.

Everything here is a reference for patterns only (layout, type treatment, motion, interaction). Font names and hex values are recorded so the look can be understood, not so the assets can be reused. No images, video, 3D models, copy or font files from these sites should be taken.

## How this was gathered, and its limits

| Source | What was looked at | Where the evidence is |
|---|---|---|
| supahero.io | All 573 hero screenshots on the home page, as 29 contact sheets | `raw/sheets/supahero-01..29.jpg`, index `raw/sheets/supahero-index.json` |
| supahero.io | 36 picked for a closer look at larger size | `raw/sheets/supahero-short-01..04.jpg` |
| curated.design | Free cards only: 16 hero, 15 navbar | `raw/sheets/curated-hero-01.jpg`, `raw/sheets/curated-navbar-01.jpg` |
| navbar.gallery | 130 navbars (home page plus the full-screen type page), card image is the open-menu state | `raw/sheets/navgallery-01..07.jpg`, open states `raw/sheets/navopen-01.jpg`, `raw/sheets/navopen-mobile-01.jpg` |
| recent.design | 18 items on the websites page, 5 item pages opened, 2 scroll recordings sampled | `raw/sheets/recent-01.jpg`, `raw/clips/podium-clip.jpg`, `raw/clips/icebug-clip.jpg` |
| Live sites | 27 sites captured with `scripts/research/capture.mjs` (16 hero lane, 11 nav lane), 6 of them on mobile too | `raw/hero/<slug>/`, `raw/nav/<slug>/` |

Things to know before trusting any line below:

1. **Frame spacing differs from the brief.** `capture.mjs --frames 4` spreads its four frames over the whole page (0, 33, 66, 100 percent), so it does not show how a hero hands over to the next section. Desktop hero captures were therefore run with `--every 0.5 --max 24 --intro`, which gives half-viewport steps on pages up to about 12 viewports tall and proportionally larger steps on longer pages. Mobile used `--mobile --every 0.6 --max 8 --intro`, nav sites `--frames 6 --intro`. The scroll position of every frame is in each `*-meta.json` under `framePositions`.
2. **Intro frames cover the first 5.5 seconds only** (0.4, 1.2, 2.2, 3.6, 5.5 s after navigation, uncached, headless Chrome). Ten of 26 sites had not reached their hero by 5.5 s, so the end of those sequences was not seen. Timings on a real device with a warm cache will be shorter.
3. **The capture tool cannot click.** Open-menu states come from navbar.gallery's own screenshots, not from the live site. Hover states, scroll-up behaviour of headers, and anything behind an age gate or an "enter" button were not observed.
4. **WebGL in headless Chrome.** On three sites (OneTech, Monolith, Lando Norris) the 3D object appeared late or not at all in the intro frames. That may be the capture environment rather than the site's real behaviour. It is marked where it matters.
5. The "sequence" images in `shots/` are ten-frame strips built from a capture: the five intro frames on the top row, the first five scroll frames on the bottom row.

Judgement is flagged with "Judgement:" wherever a line is opinion rather than something visible in a frame.

---

## Part 1. Hero

Fifteen references. Listed roughly in order of usefulness for a physical product brand (1.15 was captured last and sits out of order; it belongs near the top). Viewport for all desktop numbers is 1440 by 900; "vw" figures are the computed font size divided by 1440.

### 1.1 More Nutrition (protein tub)

- Live: https://more-nutrition.webflow.io/
- Found: https://supahero.io/hero/more-nutrition and https://curated.design/sections/2138/
- Frames: `shots/hero-more-nutrition-f01.jpg`, `shots/hero-more-nutrition-f02.jpg`, `shots/hero-more-nutrition-sequence.jpg`, mobile `shots/hero-more-nutrition-mobile-f01.jpg`, `shots/hero-more-nutrition-mobile-sequence.jpg`
- Layout: flat sage green field, no photo background. A custom-drawn wordmark sits centred in the top half and is about 58vw wide. One pill CTA ("Buy now", with a small arrow disc) sits centred directly under the wordmark. The product, a tub with a white lid, is tilted about 20 degrees and sits lower centre-left inside a thick white ring arc. Three round stat badges (20 g, 95 %, 85 mg) sit on the arc to the left, with a handwritten note and arrow beside them. The actual headline is small relative to the wordmark: three lines of condensed uppercase at 7.8vw with line-height 0.7, lower right, with a three-line descriptor beneath it.
- Header: three groups of pills on one line. Social icons left, three anchor links centre, "Shop all" right. No logo in the header because the hero wordmark does that job.
- Entrance: flat green screen with a small spinner bottom-right for the full 5.5 s on desktop. The mobile capture caught the next step at 5.5 s: the wordmark is drawn on as a stroke, letter by letter (`shots/preloader-more-nutrition-mobile-intro-5.jpg`).
- Hand-over: the tub rotates and travels along the ring as you scroll (image sequence on canvas), and a curved marquee band with repeated text sweeps up as the divider into the next section.
- Mobile: the centre anchor pills are dropped, leaving socials left and "Shop all" right. Wordmark about 85 percent of the width, CTA under it, tub and ring below. The stat badges and headline fall below the first screen.
- Fonts: Founders Grotesk Condensed only (weights 400, 500, 600). Colours: #B6CBA5 hero, #E8EFE4 page, #335C30 text and wordmark.
- Libraries: Webflow, GSAP, ScrollTrigger, Lenis, Swiper, Lottie, two canvases.
- Worth borrowing: the whole arrangement of wordmark, one CTA, tilted tub and three proof badges on an arc, tied to `shots/hero-more-nutrition-f01.jpg`. Also the curved marquee divider in `shots/hero-more-nutrition-f02.jpg`.

### 1.2 Royal Beverage (soft drinks)

- Live: https://royalbev.com/
- Found: https://supahero.io/hero/royal-beverage
- Frames: `shots/hero-royal-beverage-f01.jpg`, `shots/hero-royal-beverage-f02.jpg`, `shots/hero-royal-beverage-sequence.jpg`, mobile `shots/hero-royal-beverage-mobile-f01.jpg`, `shots/hero-royal-beverage-mobile-sequence.jpg`
- Layout: off-white paper texture. The brand name is set as a two-line centred wordmark in distressed condensed type at 23.4vw (337 px), red on paper, filling roughly 75 percent of the width and 60 percent of the height. A glass with a cola splash sits dead centre, in front of the letters, so the object interrupts both lines. A round badge sits left at the height of the first line and a three-line descriptor sits top right. There is no CTA button in the hero.
- Header: hamburger left, logo centre, language disc right.
- Entrance: a percentage counter in the same red display type rises from the bottom of the paper screen. It was still counting at 5.5 s (77 at 5.5 s on mobile, `shots/preloader-royal-beverage-mobile-intro-5.jpg`). The desktop capture needed a 9 s wait before the hero was on screen.
- Hand-over: the glass stays put while the wordmark scrolls away behind it (`shots/hero-royal-beverage-f02.jpg`), then the header collapses to a single red circular menu button fixed top-left. The next section ("Our Company") reuses the same display type in navy at 10.4vw with product cans entering from the right, followed by a red section with a wavy top edge.
- Mobile: same idea, held together well. Two-line wordmark at about 80 percent width, glass centred over it, descriptor centred beneath, badge under that. The cookie banner covers the lower half of the screen during the preloader.
- Fonts: Veneer (display), Outfit (body), Monday (script accents). Colours: #E9E7DC paper, #B8223A red, #000E47 navy.
- Libraries: WordPress, Lenis, Swiper.
- Worth borrowing: one object passing through a two-line wordmark, and the object staying fixed while the type scrolls off, `shots/hero-royal-beverage-f01.jpg` and `shots/hero-royal-beverage-f02.jpg`.

### 1.3 Brant (industrial wood coatings)

- Live: https://brant-paints.webflow.io/
- Found: https://supahero.io/hero/brant
- Frames: `shots/hero-brant-f01.jpg`, `shots/hero-brant-sequence.jpg`, mobile `shots/hero-brant-mobile-f01.jpg`, `shots/hero-brant-mobile-sequence.jpg`
- Layout: dark brown full-bleed field. A rendered swirl of liquid wood stain crosses the centre and right. A four-line descriptor in small type sits top-left under the header. The headline is three lines at 4.8vw, sentence case, bottom-left, with one red rectangular CTA ("Explore Products" with an arrow) directly beneath it. "Scroll to Discover" sits bottom-right. The live site no longer matches the supahero screenshot, which showed a carved wooden peg in place of the liquid.
- Header: logo left, five links at 11.5 px in the centre, language and account right, hairline rule beneath.
- Entrance: none. The full hero is on screen at 0.4 s. On mobile the logo builds from its red letter outwards in the first two seconds.
- Hand-over: a hard cut to a beige section with a three-column ruled grid and small red dots as cell markers. The header is not in the frame after the first scroll step.
- Mobile: same structure in one column. Logo left, "Menu" with two lines right, descriptor on top, visual in the middle, headline and CTA bottom-left.
- Fonts: Systemia 500 only. Colours: #2E1D16 dark brown, #EDE0D4 beige, #D42633 red, #F1F1F1 white.
- Libraries: Webflow, GSAP, ScrollTrigger, Lenis, 20 video elements.
- Worth borrowing: the calm B2B arrangement (descriptor top-left, headline and single CTA bottom-left, material visual right) and using the material itself in motion in place of a pack shot, `shots/hero-brant-f01.jpg`. The ruled grid with red dots that follows is in `shots/hero-brant-sequence.jpg`.

### 1.4 OneTech (coating tools)

- Live: https://onetech-tools.com/
- Found: https://supahero.io/hero/onetech
- Frames: `shots/hero-onetech-f01.jpg`, `shots/hero-onetech-f02.jpg`, `shots/hero-onetech-sequence.jpg`, mobile `shots/hero-onetech-mobile-f01.jpg`, `shots/hero-onetech-mobile-sequence.jpg`
- Layout: near-black field with one accent colour. Headline top-left, three lines at 4.1vw in the accent yellow. Two buttons directly beneath: an outline "Download Catalog" with a dropdown caret and a filled "Explore Projects". A three-line grey descriptor sits lower left at about two thirds of the height. A 3D spray gun stands in the centre, full height and cropped at the bottom. "Scroll Down" bottom-right.
- Header: square language icon and a two-line tagline left, logo centre, a bordered group of three links plus a filled "Get in Touch" right.
- Entrance: text and buttons are present at 0.4 s. The 3D object only appeared at 5.5 s in the capture (may be the headless environment).
- Hand-over: the object stays pinned, slides to the right and starts emitting a spray of particles while the next headline arrives bottom-left (`shots/hero-onetech-f02.jpg`). A yellow rounded panel then rises over the dark field. The header is not in the frame after the first scroll step.
- Mobile: headline on top, the two buttons stacked full-width (filled first), descriptor in the middle. The 3D object sits behind the text and buttons and reduces their legibility. Judgement: the weakest mobile adaptation of the six.
- Fonts: Neue Montreal (headings, buttons), Suisse Intl (body). Colours: #0D0D0D, #FBAA19, #F1F1F1.
- Libraries: Webflow, GSAP, ScrollTrigger, Lenis, two canvases.
- Worth borrowing: one object kept on screen as the spine of the first two sections, doing what the product does, `shots/hero-onetech-f02.jpg`. Also the dark field plus one accent colour for every heading and button.

### 1.5 Yucca Packaging (food packaging)

- Live: https://yucca.co.za/
- Found: https://supahero.io/hero/yucca-packing
- Frames: `shots/hero-yucca-packing-f01.jpg`, `shots/hero-yucca-packing-sequence.jpg`
- Layout: warm beige full-bleed studio photo of cups on a plinth, product on the right half. Headline top-left, three lines at 5.1vw in a very light weight (200), starting about 12 percent in from the left edge. Three frosted-glass square cards sit bottom-left and overlap the photo; each is a market segment and acts as a selector. No CTA button in the hero.
- Header: logo left, five text links, account controls right, with a dismissible notice bar beneath.
- Entrance: see preloader 3.1. After the loader the headline lines rise one by one from behind a mask (caught mid-move at 3.6 s).
- Hand-over: the header leaves on scroll down and only the notice bar stays. A single product floats in the centre while two rows of keywords run past it as a marquee. The page's html class reads `header-active scrolled-down`, which suggests the header returns on scroll up (not observed).
- Fonts: Magnetik. Colours: #FFFDF5 page, #DFDAC6 beige, #1D1D1B text, dark green loader.
- Libraries: WordPress, Lenis, Barba.
- Worth borrowing: the row of selector cards inside the hero, `shots/hero-yucca-packing-f01.jpg`.

### 1.6 Atom Swiss (watch)

- Live: https://atom.uprock.pro/
- Found: https://supahero.io/hero/atom-swiss
- Frames: `shots/hero-atom-swiss-f01.jpg`, `shots/hero-atom-swiss-f02.jpg`, `shots/hero-atom-swiss-sequence.jpg`, mobile `shots/hero-atom-swiss-mobile-f01.jpg`, `shots/hero-atom-swiss-mobile-sequence.jpg`
- Layout: white field, the watch face front-on and centred, filling the height. After the first scroll step the watch has tilted to a side view with the bracelet arcing down, and a thin wordmark about 40vw wide overlaps the bottom of the watch with a small "Made in Switzerland" caption.
- Header: four text links left, name centre, underlined "Buy now" right. It persists down the page.
- Entrance: a flat red screen for at least 5.5 s on desktop (flat light grey on mobile). Nothing designed was visible in that time.
- Hand-over: the hero is a long pinned sequence (page height 39,659 px). The object rotates, then a dark section follows with a paragraph revealed word by word from grey to white.
- Mobile: name left, two-line menu icon centre, "Buy now" right. The whole watch at about half the screen height, wordmark below it without overlap, caption, then "[Scroll to explore]".
- Fonts: Helvetica Neue. Colours: #FFFFFF, #DA0612, #0F0F0F, #F2F2F2.
- Libraries: GSAP, ScrollTrigger, Lottie. No canvas, so the rotation is an image sequence or video.
- Worth borrowing: the product turning from front to side on scroll with the wordmark tucked behind or under it, `shots/hero-atom-swiss-f02.jpg`.

### 1.7 Cosmos Lac (spray paint)

- Live: https://cosmoslac.com/
- Found: https://supahero.io/hero/cosmos-lac
- Frames: `shots/hero-cosmos-lac-f01.jpg`, `shots/hero-cosmos-lac-sequence.jpg`, mobile `shots/hero-cosmos-lac-mobile-f01.jpg`, `shots/hero-cosmos-lac-mobile-sequence.jpg`
- Layout: black field with a full-bleed looping video of spray cans (single cans rotating, then rows of cans). Headline bottom-left, one line at 5.2vw in compressed uppercase, with a three-line paragraph beneath. No CTA. A slider dot sits bottom-centre and video controls bottom-right.
- Header: logo top-left, search, language and a three-line menu icon top-right. The logo shrinks after the first scroll step.
- Entrance: black for 2.2 s on desktop, video and text present at 3.6 s. On mobile the video was present at 0.4 s.
- Hand-over: a giant section title whose letters are filled with the moving product video, then a four-column product grid in ruled cells where the active cell floods with that product's colour (light blue, green).
- Mobile: same structure. Two-line headline and paragraph bottom-left over the video.
- Fonts: PF Grand Gothik and PF Grand Gothik Compressed Extra. Colours: #000000, #F4F7F2.
- Libraries: WordPress, Lenis, 23 video elements.
- Worth borrowing: the product grid where each cell takes the product's own colour when active, bottom row of `shots/hero-cosmos-lac-sequence.jpg`. It maps directly onto four lid colours.

### 1.8 Six B (dental practice)

- Live: https://sixb-dentaire.fr/
- Found: https://supahero.io/hero/six-b
- Frames: `shots/hero-six-b-f01.jpg`, `shots/hero-six-b-sequence.jpg`
- Layout: white field. A slate-blue wordmark about 86vw wide and 41 percent of the viewport height, vertically centred. A glossy white 3D tooth stands in the centre in front of it. Where the object covers a letter, the letter is drawn as a hairline outline in place of its fill. The three navigation labels sit on the top edge of the wordmark (left, centre, right) and two small captions sit on its bottom edge. No CTA.
- Entrance: a short loader (see 3.6), hero complete at 2.2 s.
- Hand-over: the three labels collapse into a small frosted pill bar fixed top-centre. The object shrinks and floats down the page beside the content as a companion.
- Fonts: Inter, Figtree. Colours: #FFFFFF, #606979, #333C4C, #C9CED6.
- Libraries: Next.js, Lenis, three.js (one full-viewport canvas).
- Worth borrowing: letters switching from fill to outline where the object overlaps, and navigation labels composed into the wordmark, `shots/hero-six-b-f01.jpg`.

### 1.9 Monolith Studio (tattoo studio)

- Live: https://monolithstudio.com/
- Found: https://supahero.io/hero/monolith-studio
- Frames: `shots/hero-monolith-studio-f01.jpg`, `shots/hero-monolith-studio-f02.jpg`, `shots/hero-monolith-studio-sequence.jpg`
- Layout: light grey textured field. One-line wordmark at 19.8vw across the full width at the top. A 3D marble bust stands centred in front of the wordmark and runs off the bottom of the viewport. Three-line descriptor bottom-left, "Keep scrolling" bottom-right. No CTA in the hero; the booking link is in the header.
- Header: five columns of 0.9vw uppercase text spread across the width. It persists.
- Entrance: wordmark and header present at 0.4 s. The bust was absent for all five intro frames and present in the first scroll frame (may be the headless environment).
- Hand-over: the wordmark scrolls away and the bust stays pinned, turning and enlarging while text blocks and small dark "sidenote" cards attached to the object pass by.
- Fonts: SK Modernist. Colours: #E0E0E0, #010101, #F1F1F1.
- Libraries: Webflow, Lenis, canvas.
- Worth borrowing: notes anchored to points on a pinned, rotating object, frames 9 and 10 of `shots/hero-monolith-studio-sequence.jpg`.

### 1.10 Afterwork Industries (small objects)

- Live: https://www.madeafterwork.com/
- Found: https://supahero.io/hero/afterwork-industries
- Frames: `shots/hero-afterwork-industries-f01.jpg`, `shots/hero-afterwork-industries-sequence.jpg`
- Layout: a rounded light grey card fills the viewport on an off-white page. The product is centred and about a third of the viewport tall. A one-line product name and one small pill CTA ("Shop Now") sit centred beneath it. A clock sits bottom-left.
- Header: small logo left, icon centre, "Shop" pill right. It persists.
- Entrance: see 3.3. The product's parts fade in apart and come together by 3.6 s.
- Hand-over: a three-column grid of blurred "locked" products in the same rounded cards.
- Fonts: RM Neue (trial). Colours: #FAFAFA, #E6E6E6, #212121.
- Libraries: Framer.
- Worth borrowing: the assembling entrance, `shots/preloader-afterwork-industries-intro-3.jpg`.

### 1.11 Tilesuite (tiles)

- Live: https://www.tilesuite.lu/en/
- Found: https://supahero.io/hero/tilesuite
- Frames: `shots/hero-tilesuite-f01.jpg`, `shots/hero-tilesuite-sequence.jpg`
- Layout: full-bleed interior render. A two-line tagline at 3.0vw sits top-left in the header row where a logo would normally be. The wordmark runs the full width along the bottom edge in thin wide letters.
- Header: four links centre, languages and a coloured "Contact" pill right, over the image.
- Entrance: none; hero present at 1.2 s (a cookie banner covers the lower right).
- Hand-over: once the bottom wordmark scrolls away, a small logo appears at the left of the header and the header turns solid and light.
- Fonts: Hendriz. Colours: #FFFEFC, #0D0C09, #F7F1E8, #C769B0 accent.
- Libraries: WordPress.
- Worth borrowing: the hero wordmark handing over to the header logo on scroll, frames 5 to 7 of `shots/hero-tilesuite-sequence.jpg`.

### 1.12 Kettmeir (sparkling wine): blocked live

- Live: https://www.kettmeir.com/
- Found: https://supahero.io/hero/kettmeir
- Frame: `shots/hero-kettmeir-supahero.jpg` (supahero's screenshot, cropped from the contact sheet)
- Layout, from the gallery screenshot only: warm grey field, one-line serif headline at 11.7vw across the top, a tilted bottle balanced on a blue sphere and a stone in the centre and overlapping the headline, eight text links in the header.
- Live capture shows an age gate and a cookie banner in every frame, so entrance, hand-over and mobile are unverified. Fonts and colours did come through meta.json: Flecha and Verlag, #DFD9D2 and #00205B. Libraries: WordPress, Lenis, Barba, one canvas.
- Worth borrowing: the product balanced on simple geometric props, as a way of staging a pack shot.

### 1.13 Kode Immersive (studio): hero behind an enter gate

- Live: https://kodeimmersive.com/
- Found: https://supahero.io/hero/kode-immersive
- Frames: `shots/hero-kode-immersive-supahero.jpg` (gallery screenshot), `shots/hero-kode-immersive-sequence.jpg` (live, loader only)
- Layout, from the gallery screenshot only: saturated orange field, a three-line slab-serif headline filling the viewport, a glass 3D object in the centre that refracts the letters behind it.
- Live: the loader ends on an "[ Enter ]" button that the capture tool cannot press, so the hero itself was not seen live. Fonts: Aeonik Pro, OT Brut. Libraries: Nuxt, Lenis, three.js.
- Worth borrowing: a transparent object that distorts the type behind it.

### 1.14 House of Corto (furniture)

- Live: https://www.houseofcorto.com/
- Found: https://supahero.io/hero/house-of-corto
- Frames: `shots/hero-house-of-corto-sequence.jpg`
- Layout: no headline at all. The page is a draggable grid of portrait product photos on cream with small captions, logo centred in the header, two links each side. Useful mainly for its preloader (3.5). Fonts: Gibson. Colours: #F2EFE7, #2B3E0D, #63692B, #3E4F17. Libraries: Webflow, Lenis, Barba.

### 1.15 Active Hop (hop water)

- Live: https://www.active-hop.com/
- Found: https://curated.design/sections/2120/ and https://curated.design/sections/2118/
- Frames: `shots/hero-active-hop-f04.jpg`, `shots/hero-active-hop-sequence.jpg`
- Layout: white field. A 3D bottle is pinned in the centre at about 60 percent of the viewport height. Behind it run three full-width rows of one repeated word each, in heavy uppercase about 20 percent of the viewport tall. Each word is a flavour name. The active row is in that flavour's colour and the other rows are pale grey. No headline sentence and no CTA button in the first screens.
- Header: a frosted pill about 40vw wide floating across the middle of the screen, in front of the bottle, with two links left, logo centre, subscribe, language and bag right. A small breadcrumb chip sits top-left and updates per section.
- Entrance: a frosted blur over the scene with a small monospace "Loading" being typed in the centre. The bottle shows through the blur as a dark shape from 3.6 s. Still on the loader at 5.5 s (`shots/preloader-active-hop-intro-4.jpg`).
- Hand-over: as you scroll, the word rows slide sideways and the highlight moves to the next flavour; the bottle's label dissolves pixel by pixel to the matching variant (cream, then purple, then lime).
- Mobile: not captured.
- Fonts: Lekton (mono), Sora. Colours: white, black, per-flavour accents.
- Libraries: Shopify, Lenis, three.js (three full-viewport canvases).
- Worth borrowing: one pinned pack that changes variant as a coloured word row passes behind it, `shots/hero-active-hop-f04.jpg`. Judgement: the navigation pill across the middle of the product is striking but gets in the way.

### Looked at and dropped

- Keikku (https://keikku.health/): the live site has been redesigned as a software page and no longer has the device hero that supahero shows.
- Jin Zhen Lian (https://jinzhenlian.com/): live site shows a maintenance page.
- Shaga Odyssey (https://www.odyssey.shaga.xyz/): the domain did not resolve.
- Icebug (https://www.icebug.com/en-GB, found at https://recent.design/i/xa3v96i-icebug): seen only through the recent.design recording, `shots/hero-icebug-recent-design-clip.jpg`. Full-bleed product photo, headline bottom-left, two small CTAs, and a three-way Light, Dark, System switch in the footer.
- Hungry Tiger (https://www.eathungrytiger.com/, found on navbar.gallery): queued for capture but not captured in time. Its gallery thumbnail shows a jar centred over large type with a pill navigation.

---

## Part 2. Header and navigation

Eleven references. Open-menu frames are navbar.gallery's screenshots (`shots/nav-<slug>-menu-open.jpg`); closed header and scroll behaviour come from live captures (`shots/nav-<slug>-sequence.jpg`). Gallery page for each is `https://www.navbar.gallery/navbar/<slug>`.

### 2.1 Mesh Architects

- Live: https://www.mesharchitects.co.uk/ · Found: https://www.navbar.gallery/navbar/mesh-architects
- Frames: `shots/nav-mesh-architects-menu-open.jpg`, `shots/nav-mesh-architects-menu-open-mobile.jpg`, `shots/nav-mesh-architects-sequence.jpg`
- Closed: logo left; on the right a labelled "Dark mode" switch and a black "Menu" pill. A thin marquee notice bar runs above the header.
- Open: an orange panel covers the right 60 percent of the screen and a photo fills the left 40 percent. Eight links sit in two columns of four at the bottom of the panel, each about 4vw with a hairline rule above and below. The switch and the pill (now "Close") stay in place.
- On scroll: the header is not fixed. A round "Let's talk" badge stays bottom-right down the page.
- Mobile: logo left, switch and "Close" pill right, one column of eight ruled links.
- Theme: the switch sits in the header on every screen, next to the menu button, and remains reachable while the menu is open.
- Fonts: Roobert Pro, Reckless. Colours: #F1ECDA, #F77346, #1A1A1A. Libraries: Webflow, Lenis.
- Worth borrowing: theme switch beside the menu button in both states, and the ruled two-column link list, `shots/nav-mesh-architects-menu-open.jpg`.

### 2.2 Chesapeake Plywood

- Live: https://chesapeakeplywood.com/ · Found: https://www.navbar.gallery/navbar/chesapeake-plywood
- Frames: `shots/nav-chesapeake-plywood-menu-open.jpg`, `shots/nav-chesapeake-plywood-sequence.jpg`
- Closed: a solid dark green bar. Script logo left, five uppercase links with carets, a grey rectangular "Contact us" button and a search icon right.
- Open: a mega panel drops from the bar in three columns divided by hairlines. Left, a short pitch with one button. Centre, a numbered list (01 to 05) of products. Right, an image tile with a second button.
- On scroll: the full bar stays fixed and unchanged in every frame.
- Theme: none.
- Fonts: Neuzeit Grotesk, Paralucent Stencil (headings), New Science. Colours: #14332D, #C1C5C8, #FFFFFF. Libraries: WordPress, GSAP, ScrollTrigger, Swiper.
- Worth borrowing: the numbered product list inside the menu, `shots/nav-chesapeake-plywood-menu-open.jpg`. Also a building-materials brand using a dark green close to Greenline's.

### 2.3 Thread

- Live: https://www.madebythread.com/ · Found: https://www.navbar.gallery/navbar/thread
- Frames: `shots/nav-thread-menu-open.jpg`, `shots/nav-thread-sequence.jpg`
- Closed: a small logo mark top-left and a "Menu" chip top-right, nothing else.
- Open: a black rounded card about a quarter of the screen wide grows down from the chip. Five right-aligned uppercase links at about 4vw, a "Dark / Light" text pair at the bottom of the card, and the chip turns into an orange "Close" pill. The page stays visible around the card.
- On scroll: mark and chip persist.
- Theme: a two-word text toggle inside the menu card.
- Fonts: Suisse Intl, Suisse Intl Mono, Ruder Plakat. Libraries: Shopify, Swiper.
- Worth borrowing: a compact menu card that does not take over the screen, with the theme toggle as its last line.
- Unverified: navbar.gallery's mobile screenshot for this site is blank.

### 2.4 Flexis

- Live: https://flexis-mobility.com/ · Found: https://www.navbar.gallery/navbar/flexis
- Frames: `shots/nav-flexis-menu-open.jpg`, `shots/nav-flexis-sequence.jpg`
- Closed: a bar divided into bordered cells. Logo cell left, "Menu" in the centre, language and "Contact us" cells right.
- Open: dark full-width panel. A photo left, five uppercase monospace links at 1.7vw in the middle, three highlighted secondary links right, and a full-width "Switch mode" bar across the bottom of the panel.
- On scroll: the bar persists.
- Theme: `[data-theme="light"]` and `[data-theme="dark"]` variable sets were found in the CSS.
- Fonts: Britti Sans, Geist Mono. Colours: #0A0B19, #00B7B5, #97E87D, #FF8731. Libraries: WordPress, Lenis.
- Worth borrowing: the header drawn as ruled cells, which suits a technical brand.

### 2.5 Burner

- Live: https://burner.pro/ · Found: https://www.navbar.gallery/navbar/burner and https://supahero.io/hero/burner
- Frames: `shots/nav-burner-menu-open.jpg`, `shots/nav-burner-sequence.jpg`
- Closed: a single dark pill bar centred at the top, about half the viewport wide. Live it now holds the logo, five monospace links and a bag counter; the gallery screenshot shows an earlier version with only Menu, logo and Bag.
- Open (gallery version): the pill expands downward into a dark rounded card with four centred links and one white CTA.
- On scroll: the pill stays fixed and unchanged over light and dark sections.
- Fonts: Fraktion Sans, Fraktion Mono, Editorial New. Libraries: Next.js.
- Worth borrowing: one floating pill that works on any background without changing colour.

### 2.6 Rejouice

- Live: https://www.rejouice.com/ · Found: https://www.navbar.gallery/navbar/rejouice
- Frames: `shots/nav-rejouice-menu-open.jpg`, `shots/nav-rejouice-menu-open-mobile.jpg`, `shots/nav-rejouice-sequence.jpg`
- Closed: a tagline left, four small links centre, "Let's talk" right. The hero is the wordmark at full width, so the header carries no logo until you scroll, when a small logo replaces the tagline.
- Open: full-screen orange. A small reel thumbnail left, five links at about 2.5vw in the centre-right, one outline CTA below them.
- On scroll: persists and inverts over light sections.
- Fonts: Suisse Intl. Libraries: Nuxt, Lenis.

### 2.7 Cob

- Live: https://cobfoods.com/ · Found: https://www.navbar.gallery/navbar/cob
- Frames: `shots/nav-cob-menu-open.jpg`, `shots/nav-cob-menu-open-mobile.jpg`, `shots/nav-cob-sequence.jpg`
- Closed: announcement bar, then logo left, four dropdown links centre, "Cart" pill right.
- Open: full-screen yellow. Oversized logo top-left with a "Close" blob, four chunky links right of centre, email and social icons bottom-left.
- On scroll: not observable; a newsletter pop-up covers every later frame.
- Fonts: Obviously, Subtil Grotesk. Colours: #3B0017, #FFDE17, #FCFBE4, #F79054. Libraries: Shopify, Locomotive Scroll, Swiper.

### 2.8 Kyma

- Live: https://kyma.framer.ai/ (a Framer template) · Found: https://www.navbar.gallery/navbar/kyma
- Frames: `shots/nav-kyma-menu-open.jpg`, `shots/nav-kyma-sequence.jpg`
- Open: split screen. A case-study card with two figures on the left, six heavy uppercase links at about 3.5vw on the right, then phone, a highlighted email and socials.
- On scroll: logo, two small meta labels and the menu button persist.
- Fonts: TASA Orbiter, Roboto Mono. Colours: #D1FF00, #050505, #F4F4E8. Libraries: Framer.

### 2.9 Lando Norris

- Live: https://landonorris.com/ · Found: https://www.navbar.gallery/navbar/lando-norris
- Frames: `shots/nav-lando-norris-menu-open.jpg`, `shots/nav-lando-norris-menu-open-mobile.jpg`, `shots/nav-lando-norris-sequence.jpg`
- Closed: name top-left, monogram centre, a lime "Store" pill and a square menu button right.
- Open: full-screen dark olive. A loose grid of four photos left, four stacked uppercase links right with a lime stroke through the active one.
- On scroll: persists and inverts over dark sections.
- Fonts: Mona Sans, Brier. Colours: #D2FF00, #282C20, #F4F4ED, #111112. Libraries: Webflow, Lenis, three.js.
- Unverified: the hero's 3D content did not render in the capture.

### 2.10 Trionn

- Live: https://trionn.com/ · Found: https://www.navbar.gallery/navbar/trionn
- Frames: `shots/nav-trionn-menu-open.jpg`, `shots/nav-trionn-menu-open-mobile.jpg`, `shots/nav-trionn-sequence.jpg`
- Closed: logo left; two small icon buttons (a sun for theme, bars for sound), a "Let's talk" pill and a "Menu" pill right.
- Open: full-screen near-black. Five condensed uppercase links stacked bottom-left, email, phone and social icons bottom-right.
- On scroll: persists and inverts over light sections.
- Fonts: Neue Haas, Familjen. Colours: #040508, #D8D8D8, #D9432B. Libraries: Next.js, Lenis, three.js, Swiper.

### 2.11 AHAPL

- Live: https://www.ahshotelassets.com/ · Found: https://supahero.io/hero/ahapl
- Frames: `shots/nav-ahapl-sequence.jpg`
- Closed only: crest logo left; an unlabelled theme switch and a two-line menu icon right. Persists down the page. Open state not seen. Fonts: Copperplate Gothic, Instrument Sans. Colours: #111111, #A16C44, #D0A476. Libraries: Lenis, three.js.

### Seen in a gallery only

- New Layer Capital (https://nlc.obys.agency/, https://www.navbar.gallery/navbar/new-layer-capital): the live site answered HTTP 429, so it was skipped. Gallery screenshot `shots/nav-new-layer-capital-menu-open.jpg`: full-screen orange, four large ruled links, a contact line at the bottom.

---

## Part 3. Preloader and intro

Eight references. The times are when a state was seen in the intro frames, not measured durations.

### 3.1 Yucca Packaging

- Live: https://yucca.co.za/ · Found: https://supahero.io/hero/yucca-packing
- Frames: `shots/preloader-yucca-packing-intro-2.jpg`, `shots/preloader-yucca-packing-intro-4.jpg`, top row of `shots/hero-yucca-packing-sequence.jpg`
- Sequence: 0.4 s, dark green screen with the white logo centred. 1.2 s, the logo has moved up slightly and a product (a clear tray) has appeared beneath it. 2.2 s, the green is fading and the hero photo shows through. 3.6 s, header in, headline lines rising from behind a mask. 5.5 s, complete.
- No counter and no progress bar.
- Worth borrowing: logo, then product, then a dissolve straight into the hero, done in under four seconds on a brand-green field.

### 3.2 Mesh Architects

- Live: https://www.mesharchitects.co.uk/ · Found: https://www.navbar.gallery/navbar/mesh-architects
- Frames: `shots/preloader-mesh-architects-intro-2.jpg`, `shots/preloader-mesh-architects-intro-4.jpg`, top row of `shots/nav-mesh-architects-sequence.jpg`
- Sequence: a flat orange screen with a three-digit counter bottom-right, each digit about 18vw tall. The digits roll vertically like an odometer (the frame at 1.2 s catches a digit half-way between two values). 000 at 0.4 s, 100 by 3.6 s, hero photo with the wordmark at 5.5 s.
- Worth borrowing: the counter as the only element, at display size, with rolling digits.

### 3.3 Afterwork Industries

- Live: https://www.madeafterwork.com/ · Found: https://supahero.io/hero/afterwork-industries
- Frames: `shots/preloader-afterwork-industries-intro-3.jpg`, top row of `shots/hero-afterwork-industries-sequence.jpg`
- Sequence: no loader screen. 0.4 s, empty card with the header. 1.2 s, the product's two parts appear faint and separated on a vertical axis. 2.2 s, solid and still apart, joined by a thin rod. 3.6 s, joined. The caption and CTA are present from 1.2 s.
- Worth borrowing: the entrance is the product coming together, and the page is usable while it happens.

### 3.4 Chesapeake Plywood

- Live: https://chesapeakeplywood.com/ · Found: https://www.navbar.gallery/navbar/chesapeake-plywood
- Frames: `shots/preloader-chesapeake-plywood-intro-3.jpg`, top row of `shots/nav-chesapeake-plywood-sequence.jpg`
- Sequence: flat dark green. Logo mark centred, "Loading" in small caps at the far left, a three-digit percentage at the far right, all on one horizontal line. 7 percent at 0.4 s, 46 percent at 3.6 s, hero at 5.5 s.
- Worth borrowing: the quiet three-point line (label, mark, number).

### 3.5 House of Corto

- Live: https://www.houseofcorto.com/ · Found: https://supahero.io/hero/house-of-corto
- Frames: `shots/preloader-house-of-corto-intro-2.jpg`, top row of `shots/hero-house-of-corto-sequence.jpg`
- Sequence: full dark green with the logo centred and a lighter green border. Then four nested rectangles in four greens shrink toward the centre in steps, revealing the cream page from the edges inward. At 5.5 s one small portrait rectangle is left in the centre; it is the size and shape of a product tile.
- Worth borrowing: a reveal made only of concentric frames in tints of one brand colour, ending on the shape of the first content tile.

### 3.6 Six B

- Live: https://sixb-dentaire.fr/ · Found: https://supahero.io/hero/six-b
- Frames: `shots/preloader-six-b-intro-1.jpg`, top row of `shots/hero-six-b-sequence.jpg`
- Sequence: slate screen, a thin circle about 5vw across with a small tooth icon inside and a one-line caption to its right. Present at 0.4 and 1.2 s, gone by 2.2 s.
- Worth borrowing: brevity. Icon in a ring, one line of text, under two seconds.

### 3.7 Royal Beverage

- Live: https://royalbev.com/ · Found: https://supahero.io/hero/royal-beverage
- Frames: `shots/preloader-royal-beverage-mobile-intro-5.jpg`, top row of `shots/hero-royal-beverage-mobile-sequence.jpg`
- Sequence: paper texture, a percentage in the red display type rising from the lower part of the screen, blurred as it moves. 0 at about 2.2 s, 77 at 5.5 s on mobile. On desktop the first 5.5 s showed only the paper and the cookie banner, and the hero needed about 9 s.
- Judgement: the idea (loader in the hero's own type and texture, so the hero feels like its continuation) is good; the duration is too long.

### 3.8 Kode Immersive

- Live: https://kodeimmersive.com/ · Found: https://supahero.io/hero/kode-immersive
- Frames: `shots/preloader-kode-immersive-intro-3.jpg`, `shots/preloader-kode-immersive-intro-4.jpg`
- Sequence: black. Small three-digit counters in the top corners (000 left, then 060 and 100 right). The logo assembles in the centre from two fragments at 2.2 s to the full wordmark at 3.6 s, then an "[ Enter ]" button waits for a click.
- Judgement: the click gate is a usability cost and is not recommended for a product brand.

### Also seen

- Rejouice (https://www.rejouice.com/): white screen, a one-line tagline centred at 2.2 s, then a black panel carrying the full-width wordmark slides up from 3.6 s. `shots/preloader-rejouice-intro-4.jpg`.
- Lando Norris (https://landonorris.com/): flat lime screen with a small monogram and a "Load" label at the bottom, gone by 2.2 s. `shots/preloader-lando-norris-intro-2.jpg`.
- More Nutrition: wordmark drawn on as a stroke after a spinner (1.1).
- Active Hop (https://www.active-hop.com/): frosted blur with a typed "Loading" label and the product visible as a shadow behind it. `shots/preloader-active-hop-intro-4.jpg`.
- Thread (https://www.madebythread.com/): no loader. The hero headline arrives word by word, each word going from grey to white, over the first five seconds. Top row of `shots/nav-thread-sequence.jpg`.
- Podium (https://podium.global/, found at https://recent.design/i/gxi9ddp-podium): from recent.design's recording only. The headline resolves from scrambled letters and a blob-shaped mask grows to reveal the next section. `shots/preloader-podium-recent-design-clip.jpg`. A live capture was queued but not completed.

---

## Pattern counts

### Hero composition (the 36 supahero heroes given a closer look)

| Composition | Count | Which |
|---|---|---|
| Object in front of or passing through giant type | 9 | royal-beverage, kode-immersive, six-b, monolith-studio, broed, vw-lab-showcase, latitude, kettmeir, atom-swiss |
| Product centred under a centred wordmark or short headline | 9 | more-nutrition, shaga-odyssey, keikku, limitless, analogue, burner, afterwork-industries, midlife-engineering, dolce-gabbana |
| Full-bleed photo, render or video with the headline in a corner | 7 | brant, cosmos-lac, tilesuite, haptikos, hhhusher, busy-status-bar, stringtune |
| Split: text one side, object the other | 6 | onetech, yucca-packing, treize-grammes, hyperbolic, eislab, jin-zhen-lian |
| Other (image grid, ruled grid, lone object, illustrated scene, collage) | 5 | house-of-corto, atoll, lax-chee, grink, heritage-in-art |

These 36 were picked for product fit, so the split does not describe supahero as a whole. Across all 573, the impression from the contact sheets (not counted) is that software and agency heroes with centred text and no object are the majority, and heroes built around one physical product are a small minority.

### Call to action in the hero (same 36)

| Pattern | Count |
|---|---|
| No button anywhere in the first screen | 15 |
| Button in the header only | 12 |
| One button in the hero body | 7 |
| Two buttons or links in the hero body | 2 |

### Background (same 36)

Light or neutral 21, dark 11, saturated brand colour 4.

### Entrance (26 live sites that reached their own page)

| What the first seconds show | Count | Which |
|---|---|---|
| Hero content already on screen by 1.2 s, no loader | 8 | brant, tilesuite, burner, onetech, monolith-studio, thread, afterwork-industries, keikku |
| Logo, mark, tagline or label on a flat or blurred field, no number | 9 | yucca-packing, six-b, house-of-corto, lando-norris, kyma, ahapl, more-nutrition, rejouice, active-hop |
| Blank or flat-colour hold of 2 s or more with nothing designed on it | 5 | atom-swiss, trionn, cob, cosmos-lac, flexis |
| Counter or percentage | 4 | mesh-architects, chesapeake-plywood, royal-beverage, kode-immersive |

When the hero was reached: by 2.2 s on 10 sites, between 2.2 and 5.5 s on 6, not yet at 5.5 s on 10.

Hero entrance moves that were actually seen: headline lines rising from a mask (yucca), words turning from grey to white one at a time (thread), wordmark drawn as a stroke (more-nutrition), wordmark panel sliding up (rejouice), product assembling (afterwork), logo building outward from one letter (brant, mobile), scrambled letters resolving (podium, from a recording).

### Hero hand-over on first scroll (15 hero references)

Object stays pinned while the type leaves or changes: royal-beverage, onetech, monolith-studio, atom-swiss, six-b, more-nutrition, active-hop (7). Plain scroll into a new block: brant, tilesuite, cosmos-lac, yucca-packing, afterwork-industries (5). Not observable: kettmeir, kode-immersive, house-of-corto (3).

### Navigation

Menu type on navbar.gallery, from its own tags, in the 130 cards looked at: full-screen 84 (plus 5 tagged with a second type), mega menu 21, dropdown 9, side bar 8, static 3. The sample includes the gallery's full-screen listing, so full-screen is over-represented.

Closed header on the 27 live sites:

| Pattern | Count |
|---|---|
| Links visible in the bar | 15 |
| Logo plus a menu button, links hidden | 9 |
| Not observable or no real header (gates, minimal) | 3 |

Header behaviour on scroll down (27 live sites; scroll up was not tested):

| Behaviour | Count | Which |
|---|---|---|
| Stays, unchanged apart from colour inversion | 13 | atom-swiss, chesapeake-plywood, flexis, thread, kyma, lando-norris, trionn, burner, monolith-studio, ahapl, keikku, afterwork-industries, active-hop |
| Stays but changes form | 5 | royal-beverage (to a round menu button), six-b (to a centred pill), tilesuite (logo appears, turns solid), rejouice (logo replaces tagline), cosmos-lac (logo shrinks) |
| Leaves the screen | 5 | onetech, yucca-packing, mesh-architects, brant, more-nutrition |
| Not observable | 4 | cob, house-of-corto, kode-immersive, kettmeir |

Open-menu form among the 11 navigation picks plus New Layer Capital: full-screen takeover 7 (rejouice, lando-norris, new-layer-capital, cob, trionn, kyma, flexis), partial panel or card 3 (mesh-architects, thread, burner), mega panel 1 (chesapeake-plywood). Open state not seen: ahapl.

Theme toggle placement, all six seen: labelled switch in the header (mesh-architects), unlabelled switch in the header (ahapl), icon button in the header (trionn), text pair inside the menu card (thread), full-width bar inside the menu (flexis), three-way Light, Dark, System control in the footer (icebug).

---

## Ranked picks

Ranking is judgement, weighed roughly as an Awwwards jury would (design 40, usability 30, creativity 20, content 10) and for fit with a physical product in a tub.

### Top 5 heroes

1. **More Nutrition**, https://more-nutrition.webflow.io/, `shots/hero-more-nutrition-f01.jpg`. It is already a tub hero. For Greenline Bond: the wordmark or the tagline centred on top, one "Find a dealer" or "See the range" pill under it, a tilted tub inside a ring, and the ring's three badges replaced by four lid-colour discs (G3 orange, G6 blue, G9 black, G11 gold) that swap the tub when chosen.
2. **Royal Beverage**, https://royalbev.com/, `shots/hero-royal-beverage-f01.jpg`. For Greenline Bond: "Banaye Har Jod Majboot" or the brand name as a two-line display wordmark with a tub (or two boards being pressed together) standing through the letters, and the object staying fixed while the type scrolls away. It needs the single CTA that the reference lacks.
3. **Brant**, https://brant-paints.webflow.io/, `shots/hero-brant-f01.jpg`. The closest category match. For Greenline Bond: headline and one CTA bottom-left on deep green, a short descriptor top-left, and a slow macro of adhesive being spread or a joint closing on the right in place of the stain swirl. The safest of the five for usability and for mobile.
4. **OneTech**, https://onetech-tools.com/, `shots/hero-onetech-f02.jpg`. For Greenline Bond: dark charcoal field with gold as the only accent, headline top-left with one CTA, and a tub that stays pinned through the first two sections while it does something (lid lifts, adhesive is drawn out) as the next headline arrives. Mobile needs the object moved clear of the text.
5. **Yucca Packaging**, https://yucca.co.za/, `shots/hero-yucca-packing-f01.jpg`. For Greenline Bond: a light, quiet studio shot of the tubs on the right, headline top-left, and the row of frosted cards used as a four-way grade selector (G3, G6, G9, G11) inside the hero, with one of them styled as the CTA.

Close behind: Active Hop for the pinned pack that changes variant as coloured word rows pass (a direct fit for four colour-coded grades, more likely as the section after the hero than as the hero itself), Atom Swiss for the product turning on scroll, Six B for the fill-to-outline letter treatment.

### Top 3 navigation

1. **Mesh Architects**, https://www.mesharchitects.co.uk/, `shots/nav-mesh-architects-menu-open.jpg`. For Greenline Bond: logo left, a light and dark switch and a "Menu" pill right; the open panel in deep green with a ruled two-column link list, and the photo half showing a tub or a bonded joint.
2. **Chesapeake Plywood**, https://chesapeakeplywood.com/, `shots/nav-chesapeake-plywood-menu-open.jpg`. For Greenline Bond: visible links in a solid bar, with "Products" opening a panel that lists the four grades as a numbered list beside one dealer or enquiry button. It has no theme toggle, so one would have to be added to the bar.
3. **Thread**, https://www.madebythread.com/, `shots/nav-thread-menu-open.jpg`. For Greenline Bond: the lightest option. A mark and one chip over the hero, a small dark card with five links and "Dark / Light" as its last line, leaving the hero product visible behind the open menu.

### Top 3 preloaders

1. **Yucca Packaging**, https://yucca.co.za/, `shots/preloader-yucca-packing-intro-2.jpg`. For Greenline Bond: deep green screen, the logo, then a tub rising in beneath it, then the green dissolving into the hero with the headline lines rising. Under four seconds.
2. **Mesh Architects**, https://www.mesharchitects.co.uk/, `shots/preloader-mesh-architects-intro-2.jpg`. For Greenline Bond: a single rolling counter at display size in gold on deep green, or the odometer rolling through G3, G6, G9, G11 before landing on the hero.
3. **Afterwork Industries**, https://www.madeafterwork.com/, `shots/preloader-afterwork-industries-intro-3.jpg`. For Greenline Bond: no loader screen at all; two pieces of wood (or a lid and a tub) start apart and close together in the hero during the first three seconds while the headline and CTA are already usable. Judgement: this is the one that says "Har Jod Majboot" without words, which is why it outranks the tidier Chesapeake and Six B loaders.

---

## Blocked, skipped or unverified

- Kettmeir: age gate on every live frame. Layout cited from the gallery screenshot only.
- Kode Immersive: hero sits behind an "Enter" button. Loader captured, hero cited from the gallery screenshot only.
- New Layer Capital: HTTP 429 from the live site, skipped. Gallery screenshot only.
- Shaga Odyssey: domain did not resolve. Jin Zhen Lian: maintenance page. Keikku: redesigned, no longer a product hero.
- Hungry Tiger, Podium (live) and a dark-mode capture of Mesh Architects were queued and then abandoned because the shared capture slots were saturated. No dark-theme state of any site was captured; theme toggles are documented by their position only.
- Cob: a newsletter pop-up covers every frame after the first, so header-on-scroll is unknown.
- OneTech, Monolith Studio, Lando Norris: 3D content appeared late or not at all in headless capture. Their real entrance timing is unverified.
- No open-menu state was captured live for any site. All open states are navbar.gallery screenshots, and Burner's gallery screenshot shows an older header than the live one. Thread's mobile open state is missing.
- Header behaviour on scroll up, hover states, and the animation of menus opening were not observed anywhere.
- Loaders still running at 5.5 s (Royal Beverage, More Nutrition, Atom Swiss, AHAPL, Trionn, Flexis, House of Corto, Kyma, Kode Immersive, Active Hop): the last part of the loader and its exit transition were not seen. The hero that follows was captured afterwards for all of them except Kode Immersive and AHAPL.
