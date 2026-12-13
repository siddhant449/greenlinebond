# Motion study: Awwwards shortlist

How twelve of the shortlisted Awwwards sites (see `docs/reference/awwwards/README.md`) move: how each page arrives, how it answers scroll and pointer, and the pacing. Written so the character can be rebuilt with Motion (`motion/react`) and Lenis for Greenline Bond, an adhesive brand whose subject is things coming together and holding.

## How this was made

- Each site was recorded with `node scripts/research/motion.mjs <url> --out docs/reference/motion/raw/<slug> --name <slug>` at 1440x900 on 11 December 2026, one recording at a time. Four were chosen for mobile at 390x844 with `--mobile` (files `raw/<slug>-m/`); three were recorded, and Bucks Sauce refused with HTTP 429 (see "Mobile").
- Every claim is tied to its source in brackets:
  - **[intro-fast]** first 2.4 s at 10 frames a second; **[intro]** first 9.6 s at 2.5 frames a second (tile *n* is at (*n*−1) × 0.4 s); **[scroll-NN]** the scroll-through at 2 frames a second, 24 frames a sheet; **[hover]**, **[menu]**: filmstrips in `raw/<slug>/` that I opened and looked at. The tool stops at six scroll sheets; where the scroll ran longer I cut sheets 07 onward from the same `.mp4` with the same ffmpeg settings.
  - **[json]** a value read from `raw/<slug>/<slug>-motion.json`. Values under running animations, hovers, Lenis options and GSAP runtime are measured on the live page. Easing, duration and stagger lists from the code scan are counts of how often a value appears in the site's CSS and JavaScript: habits, not the spec of one animation.
- The recorder captures about 6 to 10 real frames a second, so any duration read off a filmstrip is ±0.1 to 0.2 s. Durations from [json] are exact.
- The recorder scrolls with the wheel at about 900 px a second and pauses every viewport and a half; "pinned for N viewports" is the reliable measure, "for N seconds" is only what it looked like at that pace.
- GSAP ease names are converted to cubic-bezier with the usual equivalents: power1.out ≈ (0.25, 0.46, 0.45, 0.94), power2.out ≈ (0.215, 0.61, 0.355, 1), power3.out ≈ (0.165, 0.84, 0.44, 1), power4.out ≈ (0.23, 1, 0.32, 1), expo.out ≈ (0.19, 1, 0.22, 1), circ.out ≈ (0.075, 0.82, 0.165, 1), power2.inOut ≈ (0.455, 0.03, 0.515, 0.955), expo.inOut ≈ (1, 0, 0, 1), back.out(1.7) ≈ (0.175, 0.885, 0.32, 1.275).
- Filmstrips cited under "Borrow" are copied into `shots/` with an `awwwards-` prefix. They show reference pages for pattern study only; none of their imagery, copy or fonts is to be reused.

---

## 1. Sweet Tape

https://sweet-tape.com/ | raw: `raw/sweet-tape/` (the first recording ended on the loader, so it was re-run with `--load 18000`; everything below is from the second run) | libraries [json]: GSAP, Lenis, three.js | page 14,143 px; the scroll reached the footer. `sweet-tape-load-rest.jpg` (9.6 to 20.2 s at 2.5 frames a second; copied as `shots/awwwards-sweet-tape-load-rest.jpg`) and `sweet-tape-scroll-07.jpg` were cut from the video with the same settings.

**Load sequence** [intro-fast, intro, load-rest, json]
- 0 to 4.4 s: flat lime, nothing else [intro-fast, intro].
- 4.8 s: the small leaf-shaped logo badge pops in at the centre, turning as it grows; it holds to about 8.4 s [intro, row 3].
- 8.8 to 9.2 s: **concentric arcs in the product colours** (coral, orange, yellow, light blue, navy, lime, then dark green) sweep up from the bottom edge one after another, about 0.1 s apart, like the edge of a stack of tape rolls [intro, row 4].
- 9.6 to 11.6 s: the arcs hold; 12.0 s they have gone up and away, leaving lime with a curved dark-green floor [load-rest]. Window load fired at 13.3 s [json], so the hold is waiting for assets.
- 13.2 to 14.0 s: the headline "STICK BY YOU" **assembles from scattered letters** (letters drop and turn into place in no fixed order) while the 3D tape roll rises into the curved floor [load-rest, rows 2 and 3].
- Time to usable: about 14.4 s here; about 5 s of it is choreography after load.

**Scroll** [scroll-01 to 07, json]
- Lenis present, options not exposed; no sticky elements, 314 split-text nodes [json].
- The 3D OPP tape roll turns on its axis as you scroll (scrubbed) and travels down the page; the label side rolls away until only the clear side shows [scroll-01].
- **Collage, pinned about 2 viewports**: on the dark-green desk a kraft card's text "DIY FAIL, MOVING DAY CHAOS…" assembles letter by letter in scattered order, scrubbed; a **translucent strip of tape unrolls down from the roll** over the card; a lemon print, a sticky note and a gift box slide in at angles, each held by a tape tab [scroll-01, 02].
- A wavy lime band with "WHEN LIFE GETS MESSY, SOMETHING HAS TO HOLD" runs sideways along a curve while the orange product section rises under it with a curved top edge [scroll-03].
- Product feature ("THE CREATIVE"): the masking-tape disc in the centre with photo tiles and an "EXPLORE" sticker [scroll-03, 04]. The orange section leaves with a convex curved bottom edge [scroll-04].
- "WE'RE HERE FOR THE EVERYDAY MOMENTS" assembles from scattered letters (played once, about 1 s) [scroll-04].
- **Horizontal pinned run**: giant "TO CREATE", "TO FIX", "TO PROTECT" slide sideways with numbered markers (1) (2) (3), hand-drawn arrows and notes; product discs and rounded photo tiles travel at different speeds over the letters (parallax) [scroll-04 to 06].
- "LET'S MAKE IT STICK!": a photo tile and a dark-green rounded card rise together [scroll-06].
- **Footer**: a dark-green section with a convex curved top edge comes up under the lime; "STICK BY YOU" in warped lime type; **the product discs and the round social buttons fall in from above and pile on top of each other** (physics), the nav OUR FAMILY / ABOUT / NEWS / CONTACT across the top [scroll-07].
- Header: no bar; only the "PULL ME" paper tab top right and a small "W." badge, fixed.

**Pointer** [hover, json]
- Custom cursor: a 56 × 59 px arrow (`.cursor-arrow`), native cursor hidden; it becomes a hand over links [json, hover].
- Footer links: the letters jumble and roll back into place one by one (`footer-link-roll` keyframe), about 0.4 to 0.5 s [hover, json].

**Menu** [menu, menu-open]: clicking the "PULL ME" tab pulls down a cream paper sheet with a zigzag torn bottom edge, the tab riding on its bottom like the end of a strip of tape, about 0.5 s; the links (ABOUT, OUR FAMILY, NEWS, CONTACT, separated by dotted lines) assemble letter by letter; a small icon sits beside the hovered row. It closes by sliding back up in about 0.3 s.

**Habits** [json]: CSS cubic-bezier(0.34, 1.56, 0.64, 1) ×7 (a strong overshoot), (0.3, 0.45, 0.3, 1) ×3, (0.16, 0.84, 0.3, 1) ×2; CSS durations 0.4 s ×7, 0.3 s ×4, 0.8 s ×3, 1.3 s ×3. JS `none` ×11 (scrub), power3.out ×7, power2.out ×6, power2.in ×6, sine.inOut ×4, back.out(2.2), back.out(1.9), elastic.out(1, 0.45); durations 0.5 s ×7, 0.85 s ×5, 0.45 s ×4, 0.7 s ×4. Staggers 0.04 ×2, 0.014, 0.02, 0.05. Spring hints ×2.

**Feel**: playful, tactile, sticky. Things are taped down, torn, pulled and dropped; letters land out of order; small things overshoot.

**Borrow**
- **The falling, piling footer**: the four Greenline tubs (G3, G6, G9, G11 lids) dropping into the footer and settling on each other. The most memorable ending in the set, and it is about things coming to rest together. Shot: `shots/awwwards-sweet-tape-scroll-07.jpg`.
- **A strip unrolling over the content, scrubbed**, and the menu as a sheet pulled down by its tab. For an adhesive brand: a bead or strip laid down the page as you scroll. Shots: `shots/awwwards-sweet-tape-scroll-02.jpg`, `shots/awwwards-sweet-tape-menu.jpg`. The product-colour arcs that sweep up as the loader exits are in `shots/awwwards-sweet-tape-intro.jpg`.
---

## 2. Bucks Sauce

https://buckssauce.com/ | raw: `raw/bucks/` | libraries [json]: GSAP + SplitText, Lenis, Lottie | page 11,371 px | scroll reached the footer

**Load sequence** [intro-fast, intro, json]
- 0 to 1.9 s: plain near-black (#100B06). A three-dot loader runs: `bucks-loading-dot`, 800 ms, linear, infinite, delays 0 / 140 / 280 ms [json].
- 1.9 s: a small tan dot appears at the centre. By 2.1 s it has grown into a tan disc with an orange ring and a red centre [intro-fast]. By 2.4 s the rings have expanded past the edges: the screen is tan with an orange disc in it; at 2.8 s the screen is red with a black disc growing from the centre, the deer logo inside it [intro]. These are concentric circles in the product colours, each one scaling from the centre until it covers the screen, about 0.3 to 0.4 s apart.
- 3.2 to 5.2 s: black screen, logo centred, four pieces of fruit (pepper, cherry, pineapple, peach) float in at different depths and drift; the logo turns slightly [intro].
- 5.6 s: the hero is cut in. The header and promo marquee are already there; the headline rises character by character (the strip catches "MAKE" and "INSEC" half-built), first the outline words, then the solid ones. 6.0 s: the bottle rises on its orange disc [intro].
- Time to usable: about 6.4 s. Window load fired at 3.4 s [json], so roughly 3 s of it is choreography.

**Scroll** [scroll-01 to 05, json]
- Lenis is present, options not exposed [json]. Native document scroll, no pin library detected, but CSS sticky does the stacking.
- Header: full navigation at the top; after about one viewport it collapses to the antler mark on the left and a "GET SAUCE" pill plus two square icon buttons on the right [scroll-01].
- Hero: bottle and colour disc move slower than the page (parallax), the headline leaves at page speed [scroll-01].
- Statement paragraph: words fade and rise as they enter, with small inline icons inside the sentence [scroll-01].
- **Stacked feature cards** (pinned, about 2.5 viewports): "NO CORN SYRUP" holds in the centre; each next card (NO SEED OILS, NO ADDITIVES, GLUTEN FREE) slides up from below tilted a few degrees, straightens as it lands, and the stack compresses so only each card's tab header shows [scroll-01, scroll-02]. Blurred fruit at several depths parallaxes around it.
- "CHOOSE YOUR" rises by character; "WEAPON" sits behind as giant outline type; the four product tiles rise in a left-to-right stagger [scroll-02].
- "WHY BUCKS SAUCE" is set on an arc and rotates with scroll; the numbered points 01, 02, 03 ride a dotted arc from right to left, scrubbed [scroll-03, scroll-04].
- Footer: arrives in normal flow after a giant outline "REVIEWS" word and a row of video cards; no reveal [scroll-05].

**Pointer** [hover, hover-3-a/b, json]
- Nav links roll: the label is doubled and the inner div moves translateY 0 → −26.775 px; the incoming copy is the outline cut of the same word (solid SHOP becomes outlined SHOP); colour cream → near-black [json, hover-3-a/b].
- No custom cursor [json].

**Menu**: not recorded; the recorder clicked the promo bar's close button ("Close menu"). The hamburger only exists in the collapsed header.

**Habits** [json]: power2.out ×34 and `none` ×25 (scrub) dominate; back.out(1) ×6. Duration 0.35 s ×53 (by far the most used), then 0.3 ×17, 0.5 ×11, 0.6 ×10, 1 ×9. Staggers 0.12 ×4, 0.05 ×4, 0.2 ×2, 0.02 ×2, 0.035, 0.04, 0.08. CSS: cubic-bezier(0.23, 1, 0.32, 1) and Tailwind's (0, 0, 0.2, 1). Marquee 72 s linear [json].

**Feel**: punchy, saucy, layered. Punchy because nearly everything is a 0.35 s power2.out; layered because fruit, cards and type sit at three depths.

**Borrow**
- The **colour-ring preloader**: one concentric circle per product colour expanding from the centre, about 0.35 s apart, each covering the last, ending on the brand ground. For Greenline: four rings in the lid colours (orange G3, blue G6, black G9, gold G11) closing in to the logo is the most direct "four products, one bond" opener in the set. Shot: `shots/awwwards-bucks-intro.jpg`.
- The **stacked tab-cards**: each feature card lands tilted and straightens onto the stack, leaving its header visible, like layers being glued and pressed. Shot: `shots/awwwards-bucks-scroll-01.jpg`.

---

## 3. CoMinVi

https://www.cominvi.com.mx/ | raw: `raw/cominvi/` | libraries [json]: GSAP (CustomEase), Lenis, Barba, Lottie | virtual scroll (document height 900 px); the recording ended at the partners statement, before the footer

**Load sequence** [intro-fast, intro, json]
- 0 to 2.0 s: plain #151515.
- 2.1 s: the logo glyph scales up from a point at the centre [intro-fast].
- 2.4 to 3.2 s: the word COMINVI unfurls beside the glyph inside an outlined badge; 3.6 s the glyph drops away; 4.0 to 4.4 s the badge fills grey and grows slightly [intro].
- 4.8 s: hard cut to the hero film. The headline lines rise from masks: 15 `span.line-inner` transforms, 800 ms, cubic-bezier(0.5, 0, 0, 1) [json].
- Time to usable: about 5 s.

**Scroll** [scroll-01 to 05, json]
- Lenis options exposed: lerp 0.125, wheelMultiplier 1, smoothWheel true, syncTouch true, vertical [json]. Scroll snap is on, three sticky elements, blend modes difference / multiply / lighten.
- Hero film panel leaves at page speed; the statement below **inks in word by word from pale grey to black**, scrubbed over about half a viewport [scroll-01].
- Number grid: the photo frame grows (clip expands) while the image inside drifts (inner parallax); the six number rows appear with it [scroll-01].
- Service tiles: the active tile turns orange and shows its copy, then hands the orange to the next as you scroll (scrubbed index) [scroll-02].
- **Minerals selector, pinned** about 2.5 viewports: list on the left (active name black, the rest pale), the rock in the centre swaps per item, and a ring of ticks around it fills clockwise with progress [scroll-02].
- "Over 360 machines": characters ink from pale to orange to black [scroll-03]. Fleet cards and the testimonial follow the same ink-in [scroll-03, 04].
- Header: logo badge and a round menu button, fixed, never hides [scroll-01 to 05].

**Pointer** [hover, json]
- Button: an orange square with an arrow slides from the right end to the left end, translateX 0 → 36 px, and the button fills orange; about 0.4 to 0.5 s [json, hover].
- Logo: the wordmark collapses and re-types on hover [hover, row 2].
- No custom cursor [json].

**Menu** [menu, menu-open]: the page shrinks into a white rounded card pushed about 120 px down while a near-black panel is revealed above it; three columns of links rise from line masks; the menu button turns orange with a cross. About 0.6 to 0.8 s.

**Habits** [json]: JS duration 1.2 s ×29 (dominant), 0.8 ×9, 0.5 ×6, 0.6 ×6, 1.4 ×4; eases `none` ×8, CustomEase ×6, power2.out ×2; staggers 0.02 ×3, 0.025, 0.05. Measured load curve (0.5, 0, 0, 1) at 800 ms.

**Feel**: slow, exact, engineered. Long 1.2 s moves on a steep-start curve; text that darkens as you read it; nothing bounces.

**Borrow**
- The **pinned selector with a progress dial**: list left, object centre, a tick ring that fills as you move through the list. Built for "which adhesive for which material": four products or six materials as the list, the tub or a joint in the centre. Shot: `shots/awwwards-cominvi-scroll-02.jpg`.
- **Ink-in statements** scrubbed word by word, grey to black. Shot: `shots/awwwards-cominvi-scroll-01.jpg`.

---

## 4. SSTR

https://sstr.tech/en/ | raw: `raw/sstr/` (recorded with `--load 10000`; the earlier Awwwards capture missed the desktop hero) | libraries [json]: GSAP 3.15 + ScrollTrigger + SplitText, Lenis, Barba, three.js | page 14,094 px; the recording ended at y 12,472, before the footer, because the pinned 3D scene held the scroll for about a minute

**Load sequence** [intro-fast, intro, json]
- 0 s: the preloader is already on screen: a 2x2 grid with an orange panel top left ("// SSTR", "please wait / loading"), a percentage top right, and two outline glyph cells below.
- 0 to 0.9 s: "0%" holds [intro-fast]. Then the counter climbs in uneven jumps (1, 22, 41, 47, 49, 50, 51, 71, 93, 98) to 100% at about 4.8 s while the outline glyphs multiply into stacks [intro].
- 5.2 s "READY". 5.6 s the orange panel shrinks right to left. 6.0 to 7.2 s the grid fades and "READY" drifts to the centre. 7.6 s a black sheet rises from the bottom.
- 8.0 s: hero film; each headline line is covered by an **orange bar** that slides off to uncover the text; 8.4 to 8.8 s the button follows [intro].
- On-load section reveals: opacity 500 ms cubic-bezier(0.33, 1, 0.68, 1) with delays 0, 80, 100, 320 ms [json].
- Time to usable: about 9 s, the longest in this set apart from Ironhill.

**Scroll** [scroll-01 to 09, json]
- Lenis: lerp 0.1, wheelMultiplier 1, smoothWheel true, syncTouch false [json].
- ScrollTriggers [json]: hero with scrub 2 over 900 px and scrub true over 720 px; card_wrap over 1,120 px; footer scrub true over 463 px; webgl and globe sections 900 px each. No `pin` flags; pinning is done by the 3D section itself.
- Hero, scrubbed: headline lifts and fades to about 30 % while the film drifts slower (parallax) and darkens [scroll-01].
- About: three outline-glyph cards fade in on an 80 ms stagger [scroll-01, json].
- Results: dotted scatter charts draw left to right with orange points; big figures (−48 %, −23 T) [scroll-02].
- 3D drill-string scene: takes over the wheel and steps through chapters with "TO START" and "SKIP" buttons and a bobbing chevron (`scrollHintMove` 3 s linear) [scroll-04 to 09, json]. Parts light up orange per chapter.
- Header: fixed, bordered cells, never hides [all scroll sheets].

**Pointer** [hover, json]
- Nav link: label scale 1 → 1.2, `scale 0.35s cubic-bezier(0.675, 0.15, 0.1, 1) 0.05s` [json].
- Button: an orange fill wipes in by clip-path, 169 ms on the same curve, and the label scales over 261 ms [json]. Named CSS variables: `--button-ease-hover` (0.675, 0.15, 0.1, 1), `--button-ease-click` (0.4, 0, 0.2, 1), `--button-ease-focus` (0.32, 0.72, 0, 1), `--nav-sweep-duration-in` 0.425 s, `-out` 0.375 s [json].

**Menu**: not recorded (the recorder opened the language switch).

**Habits** [json]: runtime GSAP tweens power2.out ×12, CustomEase "cctpOut" (0.625, 0.05, 0, 1) ×7, expo.out ×6; durations 0.3 ×7, 0.34 ×6, 0.5 ×4, 0.7 ×3. CSS 0.35 s ×16. Staggers 0.04, 0.06, 0.08.

**Feel**: technical, clipped, deliberate. Short 0.3 to 0.35 s moves on a snappy in-out curve; everything sits on a grid; a counter and "READY" state make loading a procedure.

**Borrow**
- The **bar-mask headline reveal**: an accent-coloured bar covers each line, then slides away to leave the text, like tape pulled off a fresh joint. Pairs with a short count-up. Shot: `shots/awwwards-sstr-intro.jpg`.
- **Charts that draw in** for the numbers section (51 TPD, 7,000 sq ft): plotted points arriving left to right in the accent colour. Shot: `shots/awwwards-sstr-scroll-02.jpg`.

---

## 5. Floema

https://www.floema.com/en | raw: `raw/floema/` | libraries [json]: GSAP + SplitText, Lenis, Rive, three.js | page 14,381 px | scroll reached the footer | menu not recorded (the pill navigation is always open)

**Load sequence** [intro-fast, intro, json]
- No preloader. 0 to 1.4 s blank ivory; 1.5 s the header and the small centred headline appear together, no visible slide [intro-fast].
- 4.0 s a Cookiebot modal covers the page; behind it, from 5.2 s, product cut-outs fly in from depth around the headline (three.js) and keep drifting toward the viewer [intro, hover].
- On-load transitions: 500 ms cubic-bezier(0.075, 0.82, 0.165, 1) (circ-out) and 400 ms (0.215, 0.61, 0.355, 1) (cubic-out) [json].
- Time to usable: 1.5 s, the fastest in the set.

**Scroll** [scroll-01 to 06, json]
- Lenis present, options not exposed; two sticky elements [json].
- Hero hand-over: the floating images scatter outward while a full-bleed photo panel rises from the bottom edge and covers the screen [scroll-01].
- **Pinned chapters** (five categories, about one viewport each): each next photo enters as a band rising from the bottom edge (a hard-edged clip from bottom to top), the copy below cross-fades (old fades, new rises in about 0.4 s), a left counter "01 / Made to Last" moves on a hairline, and the catalogue card bottom right swaps [scroll-01 to 04].
- "Est. 2007" statement: lines rise in a stagger [scroll-04].
- **Collections list**: rows enter in a stagger; beside each word an inline image tile widens from nothing to full width; the count fades in [scroll-05].
- A deep-green quote block slides over with its own top edge; yellow placeholder blocks hold the place of images until they load [scroll-05].
- Footer: "Made to last, designed to endure." and a newsletter field, then the yellow footer with a cropped giant logo arrow and line drawings of products, arriving in normal flow [scroll-05, 06].
- Header: wordmark left, joined pills right, fixed, never hides.

**Pointer** [hover, json]
- Navigation pills: `margin 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)`: the pills push apart with a small overshoot, and the hovered pill turns yellow [json, hover].
- No custom cursor [json].

**Habits** [json]: one CSS ease variable, `--ease: cubic-bezier(.19, 1, .22, 1)` (expo-out), used 46 times, with `--duration: .5s` (0.5 s ×30). JS: power2.out ×25, circ.out ×20, expo.out ×19, expo.inOut ×15; durations 0.8 ×12, 0.4 ×12, 0.6 ×11, 0.7 ×10, 0.2 ×10, 1 ×9. Staggers 0.05 ×5, 0.1 ×4, 0.06 ×4, 0.04 ×2.

**Feel**: calm, airy, catalogue-like. One expo-out at 0.5 s everywhere; images do the moving while type stays small and still.

**Borrow**
- **Pinned category chapters with a bottom-up band wipe** and a counter: one chapter per product (G3, G6, G9, G11), each wiping up over the last, the catalogue or data-sheet card swapping in the corner. Shot: `shots/awwwards-floema-scroll-01.jpg`.
- **Inline image tiles that widen beside list words**, for the "which adhesive for which material" list. Shot: `shots/awwwards-floema-scroll-05.jpg`.

---

## 6. Seasats

https://www.seasats.com/ | raw: `raw/seasats/` | libraries [json]: GSAP, Lenis, three.js, CSS scroll-driven animations | page 34,347 px; 400 s recording. Sheets 01 to 06 cover the first 72 s of scroll; I cut `seasats-scroll-sparse-07` to `-12` at 0.5 frames a second for the remaining 300 s. The footer was only partly reached.

**Load sequence** [intro-fast, intro, json]
- 0 to 0.4 s: the wordmark on a pale mint-to-peach gradient. 0.5 to 0.8 s: its letters disappear one by one left to right, about 40 ms apart (`Preloader_letterHide`) [intro-fast, json].
- 1.2 s: the page arrives: a rounded video card inset from the edges and a full-height stack of coloured tabs on the right (`main` transform 800 ms ease) [json]. A white veil over the film fades 1.2 to 1.6 s.
- 1.5 to 2.0 s: the headline fades up; 2.0 s the mono button [intro-fast].
- Time to usable: about 2.1 s. Window load only fired at 24 s (heavy video), so the page is shown long before it has finished loading [json].
- At 8.4 to 9.2 s, before any scroll, the tab-stack retracts into the right edge and the video card widens to full bleed [intro].

**Scroll** [scroll-01 to 06, sparse-07 to 12, json]
- Lenis present (lerp 0.12 in code) [json]. Scroll snap on, 34 sticky elements [json].
- **Pinned film story** (about six viewports): the video is scrubbed by scroll (a CSS `ProductStory_parallax` animation with no duration, so it is on a scroll timeline) as the camera travels from the boat's side to its bow [json, scroll-01 to 03]. Six lines of copy sit at the top; the active one is white, the rest about 40 %. One image card per line floats from the horizon toward the camera and out past the edge (transform 1,600 ms ease) [json, scroll-02].
- "Deploy in minutes / Detect from miles / React at once": the active line dark, the others pale; the middle of three thumbnails at the bottom grows into the full-bleed film, scrubbed [scroll-04, 05].
- Globe section (three.js) rises from below; "Satellites at sea" slides over it on a light ground; the three boats rise with parallax [sparse-07 to 10].
- Product sections: each boat's 3D model turns through poses as you scroll, with floating media cards around it; the ground colour changes per product (mint, orange, green) with a hard cut; a pill switcher with three silhouettes stays pinned at the bottom [sparse-11, 12].
- A thin progress bar on the right edge throughout. The footer image has its own scroll-timeline parallax (`Footer_parallax`) [json].

**Pointer** [hover, json]
- Mono button: the letters roll, `transform 0.408s cubic-bezier(0.215, 0.61, 0.355, 1)` with delays 0.096 to 0.12 s per letter [json].
- Menu tab: `clip-path: inset(15.7% 0 15.7% 31.4% round 4.7px)` → none, background → rgb(215, 197, 186): the tab grows into the full panel [json].

**Menu** [menu]: the tab-stack is the menu. Clicking it triggered a route change: the content wiped up to the plain gradient (about 0.4 s), held about 1 s, and the hero faded back.

**Habits** [json]: CSS cubic-bezier(0.215, 0.61, 0.355, 1) ×17 (cubic-out) and (0.55, 0.055, 0.675, 0.19) ×7 (cubic-in); durations 0.3 s ×27, 0.8 s ×20, 0.4 s ×16, 0.5 s ×13, 0.6 s ×12, 1.6 s ×3. JS power2.inOut ×7, power4.out ×6; staggers 0.12 ×6. Spring hints ×5.

**Feel**: cinematic, patient, oceanic. Film scrubbed under your thumb, slow 1.6 s floats, and almost no hard cuts until the product grounds.

**Borrow**
- **Scroll-scrubbed product film with a line list**: one line lit at a time, one image card per line drifting toward the viewer. For Greenline's production film: lines like "Mixed. Tested. Filled. Shipped." with the factory film scrubbed underneath. Shot: `shots/awwwards-seasats-scroll-02.jpg`.
- **Thumbnail that grows into the full-bleed film**, scrubbed. Shot: `shots/awwwards-seasats-scroll-04.jpg`.


---

## 7. Son Daven

https://sondaven.com/en | **Not recorded.** The recorder hung twice and was stopped by the 25-minute limit with no output (`raw/son-daven/` is empty): once in the queue and once on its own. The site itself answered a plain HTTP request (status 200 in about 1 s), so the hang is in the recorder or in something the page does in a headless browser, not a block. No exit code 2 was seen, and it was not retried a third time. Nothing below the tallies counts Son Daven.
---

## 8. Kōzōwood

https://kozowood.com/en | raw: `raw/kozowood/` | libraries [json]: GSAP + SplitText, Lenis, Lottie, three.js, Motion (framer-motion) | page 8,677 px, but **only the entry gate was recorded**: the site opens on a "Let me in" screen that holds the page, so the wheel moved nothing (scroll ended at y 0) [json]. The recorder does not click through gates, so scroll, sections and footer are not recorded.

**Load sequence** [intro-fast, intro, json]
- 0 to 6.0 s: plain beige (#D9D0BE), nothing else; all 24 intro-fast tiles are empty [intro-fast, intro].
- 6.0 to 6.4 s: a drone film fades up through the beige, with the small headline "Where housing innovation is shaped." and a dark "Let me in" pill top left [intro]. During load: opacity 500 ms cubic-bezier(0.19, 1, 0.22, 1) on the image containers ×4 [json].
- Time to usable: about 6.4 s; window load fired at 5.1 s [json].

**Scroll**: not recorded (gated). The film behind the gate cuts between slow aerial shots of slatted timber every 4 to 6 s [scroll-01, 02]; a "scroll" arrow loops on a 3 s linear keyframe [json].

**Pointer** [hover, json]
- The "Let me in" button is also the cursor: a 174 × 64 px follower element with the label "Let me in" [json cursor]. Its colour changes over 0.5 s on (0.19, 1, 0.22, 1) [json]; hovering it lays a dark veil over the film [hover].

**Menu** [menu]: the menu button darkens the film under a veil for about 1 s and lifts it again; the menu content itself did not appear in the strip.

**Habits** [json, from code only]: power4.out ×55 (by far the most of any site here), expo.out ×16, power4.inOut ×11, expo.inOut ×8; durations 2 s ×27, 1 s ×18, 1.5 s ×17, 3 s ×7; staggers 0.1 ×6, 0.5 ×4, 0.075, 0.05.

**Feel**: quiet, slow, withheld. Six seconds of plain beige, then film; the code says long 1.5 to 2 s power4.out moves.

**Borrow**
- Not much for the home page, which should not be gated. The one usable habit is the **long, steep power4.out at 1.5 to 2 s** for large image moves. Shot: `shots/awwwards-kozowood-intro.jpg`.

---

## 9. Ironhill

https://ironhill.au/ | raw: `raw/ironhill/` (recorded with `--load 12000`) | libraries [json]: GSAP, three.js; no smooth-scroll library found | page 16,575 px; the scroll reached the footer (y 15,675). The load phase lasted 89 s, so the six automatic scroll sheets stop at scroll-06; I cut `ironhill-scroll-07` to `-09` from the video with the same settings, and `ironhill-load-sparse.jpg` (0.5 frames a second, 9.6 to 89.6 s) to see the end of the counter.

**Load sequence** [intro-fast, intro, load-sparse, json]
- 0 to 1.6 s: plain cream (#F3EDDC) [intro-fast].
- 1.6 s: a large serif counter "000" appears bottom left. From 4.4 s a small engraved Bigfoot fades in bottom right and walks in place (a sprite loop) [intro-fast, intro].
- The counter works like an odometer: each digit rolls up out of its slot while the next rolls in from below; the strip catches digits mid-roll [intro]. It went 000 → 002 → 063 → 065 → 069 → 075 → 077 in the first 9.6 s, then stuck at 077 for about 70 s, then 085, 100 at about 87 s; the hero followed at about 88 s [load-sparse]. Window load fired at 2.3 s [json], so the counter tracks the site's own asset loader (the 3D and illustration files), which was slow here.
- Time to usable: about 89 s in this recording. Treat that as this environment's network; the counter alone takes at least 6 to 10 s.

**Scroll** [scroll-01 to 09, json]
- No smooth-scroll library found [json]; native scroll with GSAP.
- Hero: gold "IRONHILL" over a painted dark forest, "Scroll to explore" with a short line looping (`linearMove`, 2 s linear) [json, hover].
- **Canopy hand-over** (about 1.5 viewports): a foreground layer of painted leaves rises faster than the page while the cream ground eats the dark forest from below through blotchy, ink-blot shaped holes, until the page is cream with only the leaf edge left at the top [scroll-01, 02].
- Statements ("THERE'S A PLACE NOT FAR FROM HERE…", "HERE, MY FRIENDS…", "MEET THE KEEPERS…") ink in word by word from pale to dark, scrubbed over about one viewport each [scroll-01 to 03].
- A thin wandering map line runs behind the whole page, with coordinates at its ends [scroll-02 to 08].
- Collage: photo-slide cards and an engraved illustration rise at different speeds and slight tilts beside the text [scroll-02, 03].
- **Product chapters, pinned** (Warden of the Wild, Skunk Ape, Mermaids' Tears), about one viewport of hold each: the whole composition fades to about 10 %, the next slides in from the right (illustration, title, slide card, stamp, Explore button) and settles; small progress dots at the bottom [scroll-03 to 06].
- **Dealt cards**: under the giant "SIMPLE WARES, BORN FROM HONEST WORK.", white product cards (Eggs, Beef, Honey) fly in from the side tilted about 10° with some 3D turn, land on a pile in the centre each at a slightly different angle, and stay there, so the stack grows; the statement behind dims word by word as cards land [scroll-06 to 08].
- **Footer**: a dark green panel rises with its top edge tilted a few degrees and straightens as it arrives; a giant cream IRONHILL wordmark with the engraved Bigfoot hanging off the H [scroll-08, 09]. On the way back up the json caught the skew easing from matrix(1, −0.051, 0, 1) to (1, −0.011, 0, 1) and a translateY of −173 → −21 px, so the tilt and lift are scrubbed [json].
- Header: wordmark left, small square menu button right, fixed, never hides.

**Pointer** [hover, json]: menu button opacity 0.1 → 0.3 over 0.3 s [json]. No custom cursor. Very little hover motion.

**Menu** [menu, menu-open]: a green panel drops from the top with its **bottom edge tilted** (about 8°), covers the screen in about 0.4 to 0.5 s and the edge levels out; the product links (Warden of the Wild, Skunk Ape, Mermaids' Tears, Our Produce, Ironhill Merch) appear after it.

**Habits** [json]: power3.inOut ×58 and power2.inOut ×46 dominate (the only site in the set led by in-out curves), power2.out ×14, power3.out ×11. Durations 1 s ×27, 1.1 s ×18, 0.6 s ×15, 0.5 s ×13, 2 s ×6, 1.2 s ×6. Staggers 0.05 ×6, 0.3 ×6, 0.65 ×5, 0.5 ×4. CSS: (0.33, 1, 0.68, 1), (0.65, 0, 0.35, 1), 0.3 s ×9.

**Feel**: storybook, unhurried, handmade. In-out curves at around 1 s, ink-in text, engraved figures, and cards that settle on a pile rather than snap.

**Borrow**
- **Dealt cards that stack**: one card per product flying in tilted and landing on a growing pile, each slightly off-angle. For Greenline: the four product cards (G3, G6, G9, G11) laid onto each other as the visitor scrolls is "layers bonded together" without saying it. Shot: `shots/awwwards-ironhill-scroll-07.jpg`.
- **Tilted panel that levels as it lands** for the footer and the menu: a few degrees of skew on the leading edge, straightening to flat as the panel settles, like a sheet being pressed down. Shots: `shots/awwwards-ironhill-scroll-09.jpg`; the counter that rolls like an odometer is in `shots/awwwards-ironhill-intro.jpg`, and the canopy hand-over in `shots/awwwards-ironhill-scroll-01.jpg`.

---

## 10. Lightweight

https://lightweight.info/ | raw: `raw/lightweight/` | libraries [json]: GSAP + SplitText, three.js, Lottie, Motion (framer-motion); no smooth-scroll library found | page 16,532 px; the scroll reached y 15,435 (the footer). The 3D wheel scene rendered slowly in the recorder, so the scroll phase took 343 s instead of about 18 s; read the scroll sheets as a sequence, not as real time. Sheets 01 to 06 cover the first 72 s of scroll; I cut `lightweight-scroll-sparse-07` to `-12` (0.5 frames a second) for the rest. A cookie banner stayed open bottom right throughout. The embedded film was blocked in the recorder ("We couldn't verify the security of your connection"). Menu not recorded (no menu phase; the navigation is always visible).

**Load sequence** [intro-fast, intro, scroll-01, json]
- 0 to 2.0 s: a soft grey gradient [intro-fast].
- 2.0 s: cut to black with a thin hairline across the middle; from about 4.0 s a brighter line fills it from left to right in uneven steps, full at about 7.2 s [intro].
- Then the line shrinks from both ends to nothing (about 3 s) [scroll-01].
- **The wheel assembles**: the parts of an exploded wheel (two rim halves, hub, spoke bundles) float apart in the dark and close in on each other until the wheel is whole, about 1.5 s [scroll-01, last row].
- The headline "THE EVOLUTION OF PERFORMANCE" appears **character by character**, left to right, then the "LEARN MORE" pill [scroll-02].
- Time to usable: about 15 s in this recording (window load 11.2 s) [json].

**Scroll** [scroll-02 to 06, sparse-07 to 12, json]
- No smooth-scroll library [json]. A left rail lists 01 PHILOSOPHY, 02 CRAFT, 03 INNOVATION with a vertical progress line [scroll-02 onward].
- **One pinned 3D wheel through the whole story**, scrubbed: it turns and moves while the ground fades from black to pale grey [scroll-03]; it tilts edge-on for "HANDMADE IN GERMANY" [scroll-06]; then it **comes apart into its layers** (rims separate, spokes and hub spread on an axis) for "ALPHA RIB TECHNOLOGY", and **closes back up** into one wheel facing the viewer for "MEILENSTEIN ART" [sparse-07, 08]. Each heading types in character by character as its chapter starts.
- Hand-over out of the 3D: a black film panel rises from below with page scroll [sparse-09]; then an Instagram-style photo grid (#RIDELIGHTWEIGHT) rises in normal flow [sparse-10].
- A full-bleed photo section with "AT LIGHTWEIGHT, WE CRAFT MORE THAN WHEELS…", then a newsletter card [sparse-11, 12].
- Footer: black, with a giant dark-grey wordmark and link columns; arrives in normal flow under the newsletter card [sparse-12].
- Header: fixed, wordmark left, nav centre, search right; never hides.

**Pointer** [hover, json]
- "LEARN MORE" pill: border-radius 41 px → 0 (the pill becomes a rectangle with corner brackets), on `opacity 1s cubic-bezier(0.33, 0, 0, 1)` [json, hover].
- Nav links: `left 0.3s ease-out, color 0.5s ease-out` (an underline that slides) [json].
- No custom cursor [json].

**Habits** [json]: CSS cubic-bezier(0.33, 0, 0, 1) ×15 (a steep ease-out), overshoot curves (0.18, 0.89, 0.32, 1.2) ×9 and (0.17, 0.88, 0.32, 1.28) ×6, (0.16, 1, 0.3, 1) ×8. CSS durations 250 ms ×60, 0.2 s ×55, 0.3 s ×52 (most of these belong to the embedded video player). JS power2.out ×32, power1.inOut ×16, a CustomEase named "lukasEase" ×6; durations 1.5 s ×15, 2 s ×9, 0.4 s ×9, 1 s ×7. Spring hints ×14.

**Feel**: precise, cold, engineered. Monochrome, a single object under scroll control, and type that is typed rather than revealed.

**Borrow**
- **Exploded view that assembles under scroll**, and comes apart again to explain the layers. This is the most literal "things coming together and holding" move in the whole set. For Greenline: the parts of a bonded joint (substrate, adhesive layer, substrate), or the tub and lid, floating apart and closing under scroll, then held. Shots: `shots/awwwards-lightweight-scroll-01.jpg` (the opening assembly) and `shots/awwwards-lightweight-scroll-sparse-08.jpg` (apart, then together).
- **Hairline progress loader that retracts from both ends** before the first assembly: quieter than a counter and on brand for a line of glue. Shot: `shots/awwwards-lightweight-intro.jpg`.

---

## 11. Polpharma Biologics

https://www.polpharmabiologics.com/ | raw: `raw/polpharma/` | libraries [json]: GSAP 3.15 + ScrollTrigger + SplitText, Lenis, Barba, Curtains (WebGL), three.js | page 26,105 px; the scroll reached the footer (y 25,205). The WebGL scenes slowed the recorder: the scroll phase took 226 s and the first 72 s of it (sheets 01 to 06) only cover the hero and one statement. I cut `polpharma-load-rest.jpg` (9.6 to 24.8 s at 2.5 frames a second) and `polpharma-scroll-sparse-07` to `-10` (0.5 frames a second) for the rest. Menu not recorded (no menu phase; the pill navigation is always visible).

**Load sequence** [intro-fast, intro, json]
- 0 to 0.4 s: white; the logo mark (a square and a dot) sits small at the centre, the words "Impact-driven" and "Biosimilars" at the left and right edges [intro].
- 2.4 to 3.2 s: the dot grows from a point into a large teal disc in the middle [intro, row 2].
- 3.2 to 6.0 s: the disc holds; 6.0 s it fills the screen with flat teal [intro, rows 3 and 4].
- 7.6 to 8.0 s: the hero is there: a teal gradient with two large glass bubbles pressed together, the headline in a serif [intro].
- Time to usable: about 8 s. Window load fired at 23.7 s [json], so the page is shown long before it has finished loading.

**Scroll** [scroll-01 to 06, sparse-07 to 10, json]
- Lenis options exposed: lerp 0.05, wheelMultiplier 1.2, smoothWheel true, syncTouch false (the heaviest smoothing in the set) [json]. Scroll snap on, eight sticky elements. 66 ScrollTriggers, 13 scrubbed (scrub true and 1), none pinned by flag [json].
- **Hero bubbles (WebGL), never still**: two glass spheres meet; the lens-shaped contact patch between them breathes, widening and narrowing on a loop of about 12 s, and at one point the patch shrinks to a thin sliver then opens again [load-rest]. GSAP timelines of 9 to 12 s with `ease: none` drive it [json].
- Hero hand-over: a flat teal panel rises from the bottom over the bubbles while the headline scrolls away; "A pure-play biosimilar company…" sits on it [scroll-02 to 06]. Then a pale diamond rises from the bottom edge, opens into a window, and the camera passes **into one bubble**; two bubbles separate, drift, and **overlap again** as "We produce impact-driven biosimilars" lines up bottom left [sparse-07].
- More bubbles at different depths, then a vial rises through them and is framed in a rounded glass tile [sparse-08]. A white page wipes in from a circle cut-out; "We know" types in large and then shrinks to a label as its paragraph arrives [sparse-08].
- Key pillars: a 3D helix of tubes turns as each pillar title swaps (A foundation for reach, A clean track record, Built for continuity, One point, full orchestration); dot pager [sparse-08, 09]. ScrollTrigger length 5,070 px for this section [json].
- Lifecycle list on teal with a vial in a glass tile; pipeline table; team cards; insights cards with frosted round buttons [sparse-09].
- **Footer**: a vial rises into a "bottle reveal" (ScrollTrigger 792 px), a conveyor of vials, then the teal footer with link lists and two outline shapes (square and circle, the logo mark) [sparse-10, json].
- Header: logo left, frosted pill navigation right, fixed, never hides.

**Pointer** [hover, hover-a/b, json]
- The hero bubbles respond to the pointer: the contact patch slides and changes shape as the mouse moves [hover].
- Nav pill: colour teal → white, background → rgba(230, 239, 239, 0.12), radius 0 → 160 px, a 1 px inner highlight; `opacity 0.25s, transform 0.25s, color 0.3s, background-color 0.3s` [json].
- "Get in touch": background white 12 % → 42 % [json]. No custom cursor.

**Habits** [json]: power2.out ×31, `none` ×26, expo.out ×23, power3.out ×13; CustomEase (0.7, 0.05, 0.13, 1) and (0.625, 0.05, 0, 1). Durations 1 s ×15, 0.8 s ×15, 0.4 s ×11, 1.2 s ×10; scrubbed timelines at 6 to 12 s. Staggers 0.1 ×10, 0.6 ×6, 0.06 ×5. CSS `ease` ×27, 0.3 s ×31.

**Feel**: liquid, clinical, calm. Slow scrubbed glass, heavy smoothing, and almost nothing that snaps.

**Borrow**
- **Two surfaces pressed together with a living contact patch**: the closest picture in the set of what an adhesive actually does at the bond line. For Greenline: two substrates (or two drops) meeting in the hero, the contact patch slowly breathing and reacting to the pointer. A 2D SVG or canvas version would carry the idea without WebGL. Shot: `shots/awwwards-polpharma-hero-loop.jpg`.
- **Dot grows into a disc, then floods the screen** as the preloader: one shape, one colour, about 6 s here but the same three beats work in 1.5 s. Shot: `shots/awwwards-polpharma-intro.jpg`; the bubbles separating and re-joining under scroll are in `shots/awwwards-polpharma-scroll-sparse-07.jpg`.

---

## 12. CoffeeTech

https://coffee-tech.com/ | raw: `raw/coffee-tech/` | libraries [json]: GSAP + SplitText (barely used: one JS tween found), CSS transitions do the work; no smooth-scroll library | page 8,374 px; the scroll reached the footer. Menu not recorded (no menu phase; the navigation is always visible).

**Load sequence** [intro-fast, intro, json]
- No preloader and no entrance: the dark hero with "Coffee Roasting Reinvented" in very large type is complete in the first frame and does not move for 9.6 s [intro-fast, intro]. Window load at 0.07 s [json].
- The only load motion is two text links fading in by clip-path over 2.5 s linear (`text-link-fadein`) [json].
- Time to usable: immediate.

**Scroll** [scroll-01, 02, json]
- Native scroll [json].
- Hero: the headline scrolls away at page speed while the roaster machine rises from below and scales up (`modelScaleIn`, `heroGlowScaleIn` keyframes) [scroll-01, json]; it holds briefly on black before the page turns light.
- Ground change dark → light is a hard edge in normal flow; the header switches theme (`--header-theme-transition-duration: 0.5s`) [scroll-01, json].
- "Beyond your expectations" in very large type runs off the right edge and slides left as you scroll [scroll-01].
- Product cards rise in a two-by-two grid; image transforms 914 to 959 ms on cubic-bezier(0.35, 0.01, 0, 0.99); product image 600 ms on (0.63, 0, 0, 0.99) [json, mid-scroll].
- Testimonial with a big "01" counter, an "approach" list with arrows, blog cards [scroll-01, 02].
- Footer: dark, "Get in touch" in large type, the orange logo ring, link columns; arrives in normal flow with a hard edge [scroll-02].

**Pointer** [hover, json]: nav links opacity 1 → 0.6 over 0.3 s [json]; text links move on `transform 650ms cubic-bezier(0.6, 0.5, 0, 1)` (`--cta-motion-easing`) [json]. No custom cursor.

**Habits** [json]: named variables `--standard-easing: cubic-bezier(.50, 0, 0, .99)`, `--cta-motion-easing: cubic-bezier(.60, .50, 0, 1)`, `--motion-duration: 0.6s`, `--short-duration: 0.3s`, `--overlay-duration: 0.8s`. All the measured curves share one shape: a slow start and a long, very flat finish ((0.36, 0.18, 0, 0.99) ×6, (0.46, 0, 0, 0.99) ×4, (0.36, 0, 0.15, 0.99) ×4). CSS `ease` ×68, 0.3 s ×47.

**Feel**: industrial, plain, confident. Big type, almost no entrance motion, and every move that does happen ends very softly.

**Borrow**
- **The soft-landing curve family**: cubic-bezier(0.5, 0, 0, 0.99) at 0.6 s as the default, with the machine rising and scaling up out of the dark as you leave the hero. For Greenline: a tub rising into the frame as the headline leaves, on that curve. Shot: `shots/awwwards-coffee-tech-scroll-01.jpg`.

---

## Mobile (390 × 844, `--mobile`)

The best four for this brief were Sweet Tape, Bucks Sauce, Lightweight and Ironhill. **Bucks Sauce refused the mobile recording with HTTP 429 (too many requests; exit code 2)**. That is a block, so it was not retried and no substitute was recorded. Lightweight's first mobile run froze on the hero frame for the whole scroll (171 frames in 36 s), so it was re-run once with `--load 15000`. Everything below comes from that second run.

**Sweet Tape** (`raw/sweet-tape-m/`)
- Same loader as on desktop [intro]: the leaf badge at 4 s, the colour arcs sweeping up at about 9 s, then the headline assembling. Window load fired at 4.6 s, but the choreography still ran to about 10 s [json].
- The page shrinks from 14,143 to 9,625 px [json]. Each beat is kept, just shorter:
  - the roll turns and the tape strip unrolls over the collage [scroll-01];
  - the wavy marquee and the curved orange section [scroll-01];
  - the TO CREATE / FIX / PROTECT run is still horizontal, one giant word at a time [scroll-02].
- The footer discs and social buttons still fall and pile in the narrow footer [scroll-03].
- The custom cursor is dropped on touch (native `auto`) [json].
- The PULL ME tab moves to the left edge of the sheet, and the sheet slides in from the right, top corner first. Its rows assemble letter by letter, as on desktop [menu].
- Shots: `shots/awwwards-sweet-tape-m-scroll-03.jpg`, `shots/awwwards-sweet-tape-m-menu.jpg`.

**Lightweight** (`raw/lightweight-m/`)
- The WebGL wheel survives on mobile and stays pinned in the lower half while the text blocks above swap with a jittery per-letter cross-fade [scroll-01, 02].
- The rim is still pulled apart into its parts (Alpha Rib) and put back together under scroll. Then the whole wheel turns from edge-on to face-on [scroll-02, 03].
- The menu is a full-height black sheet with rows separated by hairlines, which appears in about 0.4 s [menu].
- The cookie banner covered the bottom 40 % of the screen throughout, and the embedded video was blocked again [scroll-03].
- Shot: `shots/awwwards-lightweight-m-scroll-02.jpg`.

**Ironhill** (`raw/ironhill-m/`, `--load 12000`)
- The counter runs 000 to 094 in about 4 s, then holds at 094 to the end of the intro strip; the page was usable when scrolling began at 20 s [intro, json]. It was not re-run, because the scroll strips show the loaded page from their first frame.
- Statements ink in word by word as on desktop [scroll-01].
- The product cards are still **dealt one by one onto a tilted pile**, each new card landing over the last at a slightly different angle [scroll-03].
- The footer rises as a flat dark-green block with the big wordmark [scroll-03]. The tilted top edge seen on desktop was not visible at this width.
- The menu is a tilted green panel that drops away at an angle as it closes, revealing the forest hero [menu].
- Some product illustrations failed to load in the recorder and show alt text [scroll-01].
- Shots: `shots/awwwards-ironhill-m-intro.jpg`, `shots/awwwards-ironhill-m-scroll-03.jpg`.

**What mobile tells us**: all three keep their signature "coming together" move on a phone: the pile, the reassembled wheel and the dealt cards. They shorten the page around it rather than dropping it. Custom cursors go, menus become full-height sheets, and pinned 3D stays but takes half the screen.
---

## Tallies across the eleven recorded sites

Son Daven is not in these counts (not recorded). Kōzōwood counts only where its json is enough (libraries, easing and duration vocabulary); its scroll, pinning and footer are unknown because of the entry gate. "Sites" means how many of the eleven show the thing; the sources are the per-site sections above.

**Easing families** (what each site uses most, from json)

| Family | Shape | Sites where it leads | Sites where it appears at all |
|---|---|---|---|
| Plain ease-out (power2 / cubic-out) | (0.215, 0.61, 0.355, 1) | Bucks (power2.out ×34), Seasats (CSS cubic-out ×17), Polpharma (power2.out ×31), Lightweight (JS power2.out ×32) = 4 | 9 (all but Kōzōwood and CoffeeTech) |
| Slow start, long flat finish (x1 ≥ 0.33, x2 ≈ 0, y2 ≈ 1) | (0.5, 0, 0, 1) and kin | CoMinVi (0.5, 0, 0, 1) at 800 ms, SSTR (0.625, 0.05, 0, 1) and (0.675, 0.15, 0.1, 1), Lightweight CSS (0.33, 0, 0, 1) ×15, CoffeeTech (0.5, 0, 0, 0.99) as `--standard-easing` = 4 | 5 (plus Polpharma's CustomEase (0.7, 0.05, 0.13, 1) and (0.625, 0.05, 0, 1)) |
| Strong ease-out (expo / quart) | (0.19, 1, 0.22, 1), power4.out | Floema (`--ease` expo-out ×46), Kōzōwood (power4.out ×55) = 2 | 6 (Floema, Kōzōwood, SSTR, Polpharma, Seasats, Bucks) |
| Symmetric in-out | power2/3.inOut | Ironhill (power3.inOut ×58, power2.inOut ×46) = 1 | 6 |
| Overshoot (back-out) | (0.34, 1.56, 0.64, 1), (0.175, 0.885, 0.32, 1.275) | none leads | 5, and always on small things: Sweet Tape CSS ×7 and back.out(2.2), Floema nav pills, Lightweight ×9 + ×6, Bucks back.out(1) ×6, CoffeeTech ×2 |
| Linear / `none` (scrubbed timelines) | linear | none leads | 8 (Sweet Tape 11, Bucks 25, CoMinVi 8, SSTR 7, Seasats 10, Kōzōwood 14, Lightweight 8, Polpharma 26) |

**Durations by move size** (json, checked against the strips)

| Move | Range seen | Most common | Where |
|---|---|---|---|
| Colour / opacity feedback | 0.1 to 0.25 s | 0.2 s | Lightweight 0.2 s ×55, Polpharma 0.25 s, SSTR 169 ms clip fill |
| Hover, buttons, small UI | 0.25 to 0.41 s | **0.3 s** (0.35 s second) | CoffeeTech 0.3 s ×47, Polpharma ×31, Seasats ×27, Ironhill ×9; Bucks 0.35 s ×53, SSTR 0.35 s ×16; Seasats letter roll 0.408 s |
| Text and card entrances | 0.5 to 0.85 s | **0.5 s and 0.8 s** | Floema 0.5 s ×30, CoMinVi lines 800 ms, Seasats 0.8 s ×20, Polpharma 0.8 s ×15, CoffeeTech `--motion-duration` 0.6 s, Sweet Tape 0.5 s ×7 |
| Panels, large images, menus, page changes | 1 to 1.6 s | **1 s to 1.2 s** | CoMinVi 1.2 s ×29, Ironhill 1 s ×27 and 1.1 s ×18, Polpharma 1 s ×15 and 1.2 s ×10, Seasats 1.6 s floats, Lightweight 1.5 s ×15 |
| Slow showpieces | 1.5 to 2 s | 2 s | Kōzōwood 2 s ×27, Lightweight 2 s ×9, Ironhill 2 s ×6 |
| Ambient loops | 2 to 72 s | 3 s (hints), 9 to 12 s (scenes) | Polpharma bubble timelines 9 to 12 s, Kōzōwood scroll hint 3 s, Ironhill line 2 s, Bucks marquee 72 s |

**Staggers** (json)
- Characters: 0.014 to 0.025 s (CoMinVi 0.02 ×3 and 0.025, Bucks 0.02 ×2, Sweet Tape 0.014 and 0.02). 4 sites.
- Words and lines: 0.04 to 0.06 s (Floema 0.05 ×5 and 0.06 ×4, Ironhill 0.05 ×6, Polpharma 0.06 ×5, Bucks 0.05 ×4, SSTR 0.04 and 0.06, Sweet Tape 0.04 ×2 and 0.05). 7 sites; **0.05 s is the single most common value.**
- Items (cards, tiles, list rows): 0.08 to 0.12 s (Polpharma 0.1 ×10, Seasats 0.12 ×6, Kōzōwood 0.1 ×6, Bucks 0.12 ×4, Floema 0.1 ×4, SSTR 0.08). 6 sites; **0.1 s.**
- Scenes (big pieces in sequence): 0.3 to 0.65 s (Ironhill 0.3 ×6 and 0.65 ×5, Polpharma 0.6 ×6 inside scrubbed timelines, Kōzōwood 0.5 ×4). 3 sites.

**Smooth scroll**
- Lenis on 8 of 11 (Sweet Tape, Bucks, CoMinVi, SSTR, Floema, Seasats, Kōzōwood, Polpharma). None on 3 (Ironhill, Lightweight, CoffeeTech).
- Options exposed on 3: CoMinVi lerp 0.125 / wheelMultiplier 1 / syncTouch true; SSTR lerp 0.1 / 1 / false; Polpharma lerp 0.05 / 1.2 / false. Seasats has lerp 0.12 in code. **Median lerp 0.11; wheelMultiplier 1 on 2 of 3; syncTouch false on 2 of 3.**
- Polpharma's 0.05 was the only setting that felt heavy in the recording (the page drifted for a long time after each wheel step).

**Pinning**
- 9 of the 10 sites with recorded scroll pin something (not CoffeeTech).
- Pinned story lengths: about 1 viewport per step everywhere it could be counted (Floema 5 chapters in 5 to 6 viewports, Ironhill 3 products about 1 each, CoMinVi 5 minerals in 2.5, Bucks 4 cards in 2.5, Sweet Tape collage about 2). Whole-page pinned 3D: Lightweight, SSTR, Seasats (6 or more viewports).
- One site took over the wheel (SSTR, about 60 s of the recording with "skip" buttons); it was the slowest page to get through.

**Scrubbed versus played once** (what each kind of move did in the strips)
- Scrubbed: object or film progress (Lightweight wheel, Seasats film, SSTR drill, Sweet Tape roll and tape strip, Polpharma bubbles), statements inking in word by word (CoMinVi, Ironhill, Bucks), parallax layers (Bucks, Ironhill, SSTR, Seasats), the rotating arc text (Bucks), the footer edge (Ironhill skew, Seasats parallax, SSTR footer trigger). 9 of the 10 sites with recorded scroll scrub at least one thing; CoffeeTech's sideways headline probably does too.
- Played once on entering view: headline lines and characters (CoMinVi, Floema, Bucks, SSTR, Lightweight), cards and tiles (Bucks, Floema, CoffeeTech, Polpharma), chapter copy swaps inside a scrubbed pin (Floema 0.4 s cross-fade, Ironhill), preloaders, menus, hovers.
- Pattern in every site that does both: **the object or picture is scrubbed; the words that explain it play once.**

**Split text and mask reveals**
- Split text in 8 sites: characters (Bucks headlines, Sweet Tape scattered letters, Lightweight typed headings, CoMinVi "360"), words (CoMinVi and Ironhill ink-in, Bucks statement), lines in masks (CoMinVi `line-inner`, Floema, SSTR, Polpharma, CoMinVi menu).
- Mask and clip reveals in 8: bottom-up band wipe (Floema), accent bar pulled off a line (SSTR), photo frame clip growing (CoMinVi), clip-path tab growing into a panel (Seasats), circle cut-out wipe (Polpharma), ink-blot mask (Ironhill), hairline loader (Lightweight), screen-filling disc (Polpharma, Bucks).

**Cursors**: custom on 2 of 11 (Sweet Tape, an arrow with the native cursor hidden; Kōzōwood, a follower button). 9 use the native cursor. No magnetic buttons were measured on any site.

**Preloader length (time to usable)**: none or near none on 3 (CoffeeTech 0 s, Floema 1.5 s, Seasats 2.1 s). Branded sequence on 7: CoMinVi 5 s, Bucks 6.4 s, Kōzōwood 6.4 s, Polpharma 8 s, SSTR 9 s, Sweet Tape 14.4 s (window load at 13.3 s, then about 1 s of headline choreography), Lightweight about 15 s (slowed by this network), Ironhill 89 s (its own asset counter, stuck at 77 % for 70 s). **Median of the eleven: 6.4 s.** Window load fired well before the page was usable on 4 sites and well after it on 2 (Seasats 24 s, Polpharma 23.7 s), so the sequences are timed choreography, not real progress, except Ironhill's.

**Hover vocabulary**
- Label roll (doubled label slides up, often to a different cut): Bucks, Seasats; Sweet Tape jumbles its footer-link letters back into place (`footer-link-roll`). 3.
- Fill or wipe inside the button: SSTR (clip-path), CoMinVi (arrow square slides across and fills). 2.
- Shape change: Lightweight (pill → rectangle), Polpharma (radius 0 → 160 px with a glass highlight), Floema (pills push apart with overshoot). 3.
- Scale: SSTR 1 → 1.2. 1.
- Opacity dim only: CoffeeTech, Ironhill. 2.
- Pointer moves the hero itself: Polpharma bubbles, Floema floating field. 2.

**Footer arrivals**
- Normal flow, hard edge: Bucks, Floema, Lightweight, CoffeeTech, Polpharma (after a scrubbed vial reveal). 5.
- An edge that moves: Sweet Tape (convex arc, then the product discs fall and pile), Ironhill (tilted top edge levelling, scrubbed). 2.
- Scrubbed parallax or trigger seen only in json: Seasats, SSTR. 2.
- Not reached: CoMinVi (virtual scroll). Not recorded: Kōzōwood.

**Menus**: recorded on 5 (Sweet Tape paper sheet, CoMinVi page shrinking into a card, Seasats tab growing then a route change, Ironhill tilted panel, Kōzōwood veil). All open in 0.3 to 0.8 s. **Headers**: fixed on all; one collapses after the first viewport (Bucks); none hides on scroll down.

---

## Proposed motion specification (from the tallies only)

**Named easings**

| Name | cubic-bezier | Why (tally) | Use |
|---|---|---|---|
| `bond` | (0.5, 0, 0, 1) | The slow-start, long-flat-finish family led on 4 sites and appears on 5; CoMinVi and CoffeeTech use exactly this value | Default for entrances and anything that "sets": text lines, cards, panels, images, page changes |
| `settle` | (0.215, 0.61, 0.355, 1) | Plain ease-out leads on 4 and appears on 9 | Hovers, buttons, small UI, colour and opacity |
| `glide` | (0.19, 1, 0.22, 1) | Strong ease-out leads on 2, appears on 6; used for large, fast-start moves | Large images and the hero object arriving, preloader exits |
| `press` | (0.645, 0.045, 0.355, 1) | Symmetric in-out appears on 6 (power3.inOut on Ironhill) | Things that go and come back: menu panel, overlays, chapter cross-fades |
| `tack` | (0.34, 1.56, 0.64, 1) | Overshoot appears on 5 sites and only on small elements | Small items only: a pill, a badge, a dot landing; never text blocks or panels |
| `scrub` | linear | `none` on 8 sites for scrubbed timelines | Everything tied to scroll position |

**Duration scale**

| Token | Value | Tally basis |
|---|---|---|
| `instant` | 0.15 s | colour and opacity feedback (0.1 to 0.25 s) |
| `quick` | 0.3 s | hover and small UI (most common 0.3 s) |
| `base` | 0.6 s | text and cards (0.5 and 0.8 s modes) |
| `slow` | 1.0 s | panels, large images, menus (1 to 1.2 s) |
| `stately` | 1.6 s | hero object, preloader exit, showpieces (1.5 to 2 s) |
| `ambient` | 10 s | idle loops (9 to 12 s scenes) |

**Staggers**: characters 0.02 s; words and lines **0.05 s**; items **0.1 s**; scene pieces 0.3 s. Cap a stagger group so it finishes within `slow` (for example 12 lines × 0.05 s = 0.6 s of offset plus a 0.6 s move).

**Lenis**: `{ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true, syncTouch: false }` (median lerp 0.11 rounded to the SSTR value; wheelMultiplier 1 and syncTouch false on 2 of 3 exposed). Do not go below 0.08: the one 0.05 site drifted. Turn Lenis off when `prefers-reduced-motion` is set.

**Reveal patterns**
1. **Line rise in a mask** (played once): split into lines, each line yPercent 100 → 0 inside an overflow-hidden wrapper, `base` on `bond`, stagger 0.05 s, start when the block is 15 % into the viewport. Used on 5 sites.
2. **Ink-in statement** (scrubbed): split into words, opacity 0.15 → 1 word by word across about 0.75 viewport of scroll, `scrub`. Used on 3 sites.
3. **Bar or band wipe** (played once, one per page at most): an accent bar sits over a line and slides off, or a picture enters as a band from the bottom edge; `slow` on `bond`. Used on 2 sites (SSTR, Floema); the closest move to tape being pulled off.
4. **Character reveal** only for one hero moment (chars 0.02 s), not for body headings. Used on 4 sites, always once per page.
5. **Cards and tiles**: y 40 px → 0 and opacity 0 → 1, `base` on `bond`, stagger 0.1 s. Used on 4 sites.

**Scrub or play once**
- Scrub when the motion shows **progress through a thing**: an object assembling or turning, a film, a pinned chapter set, parallax depth, an ink-in statement, a footer edge levelling. (9 of the 10 sites with recorded scroll scrub at least one of these.)
- Play once when the motion **brings in something to read or press**: headings, paragraphs, cards, buttons, chapter copy inside a pin. (Every site that scrubs an object plays its text once.)
- Pins: about **1 viewport of scroll per step**, at most 5 steps per pin (Floema, CoMinVi, Ironhill, Bucks all sit at 1 to 1.25 viewports a step). Never take over the wheel or add "skip" buttons (the one site that did was the slowest to get through).
- Preloader: at most 4 beats about 0.35 s apart (the Bucks ring spacing), so about 1.5 to 2 s, first visit only; the three sites with no or a short preloader were usable at 0 to 2.1 s against a 6.4 s median.
- Hover: `quick` on `settle`; label roll or fill wipe; native cursor (9 of 11); no magnetic effects (none measured).
- Footer: arrives in normal flow with one edge movement scrubbed over about half a viewport (a tilted or curved top edge levelling), as on 2 sites; or plain (5 sites).
- Header: fixed, never hides; it may collapse once after the first viewport (1 site).
