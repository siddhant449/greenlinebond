# Motion study: trend picks and footer / call-to-action picks

How fifteen reference sites move: how each page arrives, how it answers scroll and pointer, and the pacing. Written so the character can be rebuilt with Motion (`motion/react`) and Lenis.

## How this was made

- Each site was recorded with `node scripts/research/motion.mjs <url> --out docs/reference/motion/raw/<slug> --name <slug>` at 1440x900, on 11 December 2026. Five were also recorded at 390x844 with `--mobile` (files named `<slug>-m-*`).
- Every claim below is tied to a source in brackets:
  - **[intro-fast]** the first 2.4 s at 10 frames a second, **[intro]** the first 9.6 s at 2.5 frames a second, **[scroll-NN]** the scroll-through at 2 frames a second (24 frames a sheet), **[hover]**, **[menu]**: filmstrips in `raw/<slug>/`, which I opened and looked at.
  - **[json]** a value read from `raw/<slug>/<slug>-motion.json`. Easing, duration and stagger lists from the JavaScript scan are counts of how often a value appears in the site's code: they show habits, not the spec of one animation. Values under "running animations" and "hovers" are measured on the live page and are exact.
- Times are seconds into the recording. The recorder scrolls at about 900 px a second and pauses every viewport and a half, so "pinned for N px" is the reliable figure and "for N s" is only what it looked like at that pace.
- Filmstrips cited under "What to borrow" are copied into `shots/` with a `tf-` prefix. They show reference pages for pattern study only; none of their imagery, copy or fonts is to be reused.
- GSAP ease names are given as written in each site's code; the tallies list their cubic-bezier equivalents.
- The machine was running many recordings at once (load average about 26). Light pages recorded in real time. Heavy and WebGL pages recorded slowly, so their clock times are stretched: this is flagged in the section where it applies (Zero, Vendredi, Watts' late scripts). The order of events and all `motion.json` values are unaffected.
- Not recorded: X Advertising (HTTP 403, blocked, not worked around), Shopify Editions (two attempts) and Santal (did not finish inside the 25-minute limit). Icebug showed a region dialog that locks scrolling, so only its load and CSS vocabulary are covered. Vendredi and Becane recorded no frames on the first run and were recorded on a second run with a longer `--load`.

## Contents

Trend picks: Aonnoy Sengupta, Vendredi Society, Icebug, Shopify Editions Winter '26, Zero, Sphere, X Advertising, Santal, Becane Paris.
Footer and call-to-action picks: Vooma, WaxyWeb, Watts, Inversa, Lantern, Northeast Tomato.
Then: tallies, and a proposed motion specification.

---

## 1. Aonnoy Sengupta

https://aonnoysengupta.com/ | raw: `raw/aonnoy/` | libraries [json]: GSAP, Lenis | page height 13,883 px

**Load sequence** [intro-fast, intro, json]
- 0.0 s: near-black screen. A thin progress rule and a mono "// loading 10%" counter sit at the bottom left, place and time at the bottom right.
- 0.1 to 1.0 s: the name is typed in the centre, one character at a time, behind a blinking caret: "a", "aon", "aonn", "aonno", "aonnoy". [json] gives the mechanism: each character is a span whose opacity snaps on (1 ms, linear) at delays of 480, 560, 630, 690, 790, 860 ms, so the cadence is 60 to 100 ms a character and deliberately uneven, like typing.
- 1.0 to 1.6 s: the caret jumps back to the start and the word is edited in place into the logo "/\*a\*/onnoy": the comment marks are typed in grey around the "a" (delays 1260 to 1580 ms [json]), then the two asterisks flip to orange. The counter reaches 100% at about 1.3 s.
- 1.9 s: logo and counter fade out together (about 0.2 s).
- 2.1 to 2.5 s: an orange hairline appears at the bottom edge and travels to the top of the screen as a thin band with a dithered (pixel-stepped) trailing edge; the hero is uncovered beneath it as it passes (a bottom-to-top wipe, about 0.4 s).
- 2.4 to 2.8 s: the three headline lines rise out of line masks one after another (the first line is half-clipped at 2.4 s and all three are set by 2.8 s), the particle bust fades up from dim to full, then the nav, button and status line fade in.
- Usable at about 2.8 s. A cookie bar slides in later, at about 5.5 s.

**Scroll behaviour** [scroll-01 to 04, json]
- Lenis smooth scroll (present, options not exposed on window). No GSAP ScrollTrigger found on window; the page still pins and scrubs, so it is driven by its own scroll listeners.
- Header: scrolls away with the hero and does not return on the way down (it is absent from frame 6 of scroll-01 onward).
- Boxed sections draw themselves: each hairline panel arrives as an empty outlined box first, and its content fades in a beat later (the clients row in scroll-01 frames 4 to 5; "Selected work" frame 8 to 9; the services tab bar in scroll-03 frame 1 to 2). The page looks as if it is being assembled as you reach it.
- Pinned section, "Selected work" [scroll-01 frame 11 to scroll-02 frame 21]: the heading, a five-tab file bar and a two-pane panel hold still for roughly 4,800 px of scroll (about 5.3 viewports; 17 s at the recorder's pace). Scroll steps through five case studies: the left text cross-fades (old copy dims to about 20% then the new copy fades up), the right pane plays a small drawn animation per case (a line chart that draws along its path, product option chips that tick on, floating file tags), and a thin orange progress rule at the bottom of the panel fills with scroll. The stepping is scroll-driven; the little animations inside each step play on their own once triggered.
- Services grid [scroll-03]: a 3x3 hairline grid of line drawings; the cells just scroll, no stagger seen.
- Testimonials [scroll-03]: a stack of paper cards slides up slightly faster than the page (a mild parallax) and sits at a small rotation.
- "Built in sprints" [scroll-03 frames 19 to 24]: a grid of squares fills column by column from left to right as the section enters, ending on one orange square: a stagger that reads as a counter.
- About paragraph [scroll-04 frames 8 to 13]: a large paragraph brightens word by word from 30% grey to full white, tied to scroll position (scrubbed: the lit portion is further along in each of four consecutive frames as the paragraph moves up the screen).
- Contact form [scroll-04 frames 14 to 18]: a terminal-style panel whose prompt lines type in one at a time as it enters.
- Footer arrival [scroll-04 frames 17 to 21]: ordinary document flow, no reveal from beneath. The logo wordmark fades from about 30% to full as it enters (dim in frame 17, bright in frame 18), then the link columns fade in beneath it.

**Pointer** [hover, json]
- Primary button "Start a project": lifts 2 px (`transform: translateY(-2px)`), `transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Nav links: a 1 px underline draws under the hovered link (visible under "Work" in the last rows of [hover]); no colour change measured.
- Native cursor, no custom cursor, nothing magnetic [json].

**Menu**: not recorded; the desktop nav is inline.

**The numbers** [json]
- GSAP eases by count: expo.out 12, power3.out 4, power2.out 3, power2.inOut 3, power1.out 3, power2.in 2, expo.inOut 2, back.out(2) 2.
- Measured curves: `cubic-bezier(0.87, 0, 0.13, 1)` for 900 ms (the curtain, an expo in-out), `cubic-bezier(0.7, 0, 0.84, 0)` for 340 ms (an exit, expo in), `cubic-bezier(0.2, 0.7, 0.2, 1)` for 300 ms (hover).
- Durations in code (s): 0.5 x5, 0.7 x5, 1.0 x3, 0.4 x3, 0.3 x3, 0.55 x3, 1.1 x3. Running transitions: 300 ms ease on panel opacity.
- Staggers (s): 0.05 x4, 0.04 x3, 0.08 x3, 0.06 x3.
- Loops: a 2.4 s "sonar" ping on the status dot, a 161 s linear marquee drift.

**Feel**
- Typed: text arrives by character at an uneven 60 to 100 ms cadence, in the loader and again in the contact panel.
- Quick-settling: expo.out dominates, so things cover most of their distance in the first third and then ease to rest.
- Constructed: outlines first, content second, on almost every panel.
- Quiet: nothing overshoots except two `back.out(2)` uses; hover is a 2 px lift.

**What to borrow**
1. The scroll-scrubbed paragraph that lights up word by word (`shots/tf-aonnoy-scroll-04.jpg`, frames 8 to 13). For the brand statement: the sentence "sets" as you scroll, which suits a subject about things taking hold.
2. Outline first, content second, and the pinned stepper with a filling progress rule (`shots/tf-aonnoy-scroll-02.jpg`): the four products could step through one pinned panel the same way. The loader's "type the name, then edit it into the mark" idea is in `shots/tf-aonnoy-intro-fast.jpg`.

## 2. Vendredi Society

https://vendredi-society.com/ | raw: `raw/vendredi-r/` (second run, `--load 10000`; the first run in `raw/vendredi/` recorded no frames) | libraries [json]: GSAP, SplitText, Lenis, Swup, Lottie | the document is one viewport tall (900 px): the page is moved by script

The machine was under heavy load for this run, so clock times here are stretched; the order of events is reliable, the seconds are not.

**Load sequence** [intro, json]
- Pale blue-grey screen with a small counter at the bottom centre, "[ 0xx / 100 ]".
- The three-line tagline appears in the centre with its letters arriving out of order (frame 3 shows scattered single letters of each word; by frame 4 the words are whole): a per-character fade in random order, not left to right.
- While the counter runs, the tagline grows slowly and continuously (about 1.4 times larger by the time the counter reads 100, frames 4 to 15). The text scale is the progress indicator.
- At 100: image panels slide in from the left behind the tagline as a strip that is bent like a flag in wind, each panel's top and bottom edges curved (frames 17 to 24). The tagline turns white where it sits over them.
- Hand-over [scroll-01 frames 1 to 4]: a white sheet with the same wave-shaped stepped top edge rises and covers the strip, carrying the first paragraph and the first tiles with it; the header fades in last (transform 600 ms `cubic-bezier(0.215, 0.61, 0.355, 1)` with 700 and 800 ms delays [json]).
- Loader length: about 6 s to the counter's end and about 10 s to a usable page in this recording; expect less on an idle machine.

**Scroll behaviour** [scroll-01, 02, 04, 06, json]
- Lenis on a script-moved page. Header fixed, with two frosted grey buttons at the right.
- A frosted "shop" promo card is fixed at the bottom left for the whole page; it sits over everything.
- Work tiles [scroll-01 rows 2 to 4, scroll-02]: large rounded tiles in a two-column grid that travel at slightly different rates; the tiles' small tag pills fade in after the tile has arrived.
- Headings arrive as scattered letters that resolve ([scroll-02] last row: "ic ... or" then the full line; [scroll-06] row 2: "f om  h se"), then an underline draws under the second line.
- Stacked cards [scroll-04]: numbered service cards (01, 02) are sticky; as 02 comes up it slides over 01, and 01 fades to a pale ghost and shrinks slightly behind it. Each card then holds while its own picture travels inside it.
- Side-pinned heading [scroll-06 rows 1 to 3]: a heading holds at the left while two columns of small cards scroll past on the right; inside the yellow card a checklist fills in step by step as it passes.
- Testimonials [scroll-06 row 4]: a horizontal row of quote cards on dark green that drifts sideways with scroll. A round "Drag" disc follows the pointer over the row, and the card under it turns yellow.
- Footer: not reached in the filmstrips (the script-moved page ended the recorder's scroll at the testimonials).

**Pointer** [json from both runs, scroll-06]
- "Menu" and "Book a call" buttons: frosted grey `rgba(25,25,25,0.4)` to solid dark green `rgb(0,41,33)`.
- "Our Shop" link: yellow fill with green text inverts to dark fill with white text; `opacity 0.3s cubic-bezier(0.215, 0.61, 0.355, 1)`. Logo: `fill 0.6s`.
- A contextual cursor: the "Drag" disc over the testimonial row only. Elsewhere the native cursor.

**Menu** [menu, menu-open]
- "Menu" turns into a dark "Close" button and a small frosted card drops directly beneath it (about a tenth of the page width), not a full-screen overlay.
- Its five links arrive with the same scattered-letter resolve (frame 1 shows "ork", "e s", "A t"; whole by frame 3), then the social links, with a yellow contact button at the foot. Transitions 600 ms cubic-out x6 and 300 ms x4 [json].

**The numbers** [json]
- CSS: `cubic-bezier(0.215, 0.61, 0.355, 1)` x345 (cubic out), `cubic-bezier(0.645, 0.045, 0.355, 1)` x47 (cubic in-out), `cubic-bezier(0.17, 0.67, 0.3, 1.33)` x4 (overshoot). Code: `power3.inOut` x3, `power2.inOut` x3, `power2.out` x2.
- Transition durations: 0.3 s x152, 0.6 s x104, 1 s x10, 1.2 s x6. Running during load: 600 ms x10, 300 ms x4.
- Stagger: 100 ms between the two header items (700 and 800 ms delays).

**Feel**
- Soft: one cubic-out curve for nearly everything, at 0.3 or 0.6 s.
- Playful: letters arrive out of order; panels bend like cloth.
- Layered: cards slide over cards, a promo card floats over all of it.
- Slow to start: a long counted loader.

**What to borrow**
1. Sticky cards that slide over one another, the covered card fading back (`shots/tf-vendredi-scroll-04.jpg`). For Greenline: layers being laminated, each sheet pressed onto the last.
2. The two-speed rule: 0.3 s for state changes and 0.6 s for anything that moves, one curve for both. The loader's bent image strip is in `shots/tf-vendredi-intro.jpg` for reference, not for copying: it costs about six seconds.

## 3. Icebug

https://www.icebug.com/ (redirects to `/en-SE`) | raw: `raw/icebug/` | libraries [json]: none detected (a Next.js shop using CSS modules) | page height 8,984 px

**Recording limit.** From this network the shop shows a "Welcome, we noticed you may be in India, but we currently don't ship here, please select another country" dialog at 1.9 s, and it locks scrolling: every scroll position in [json] is `y: 0` and all 36 frames of [scroll-01, scroll-02] show the hero behind the dialog. The hover pass ran against the dimmed page and measured no changes. I did not try to get around it. Only the load sequence and the CSS vocabulary are usable; the earlier trend scan's note that Icebug swaps a product cut-out for a lifestyle photo on hover could not be re-checked here.

**Load sequence** [intro-fast, intro]
- 0.0 s: nav, logo, the three-line hero headline and two small buttons are already in place on a flat grey placeholder. Nothing animates in: the text is server-rendered and static.
- 0.2 s: the hero film appears as a hard cut (grey in frame 2, full picture in frame 3). No fade, no scale.
- 1.1 s: an announcement bar is inserted at the top and pushes the whole page down by its own height in one step.
- 1.9 to 2.1 s: the region dialog fades and scales up slightly from the centre over about 0.2 s, with a dark scrim over the page.
- 2.4 s: a cookie panel covers the right third; it left again at about 8 s.
- Usable (in a market it ships to) at about 0.2 s. This is the fastest arrival in the set: no loader and no entrance choreography.

**Scroll behaviour**: not recorded (see above). From [json] only: native scrolling (`scroll-behavior: auto`), CSS scroll snap in use somewhere on the page, 7 sticky elements, one `mix-blend-mode: difference` element (most likely the header over photography), and an endless linear marquee with a 124 s loop.

**Pointer** [json]: every link and nav item carries `transition: 0.32s cubic-bezier(0.2, 0, 0, 1)`. No custom cursor. What changes on hover was not measurable behind the dialog.

**Menu**: not recorded.

**The numbers** [json, CSS]
- Named curve variables: `--ease-out: cubic-bezier(.2, 0, 0, 1)`, `--ease-in: cubic-bezier(.4, 0, 1, 1)`, `--ease-in-out: cubic-bezier(.4, 0, .2, 1)`, `--ease-bounce: cubic-bezier(.59, 1.72, .52, .88)`, `--easeOutQuart: cubic-bezier(.165, .84, .44, 1)`. Keyword `ease-out` appears 19 times.
- Transition durations: 0.3 s x9, 0.2 s x5, 0.15 s x2, 0.1 s x2, one each of 0.5, 0.6 and 1 s. Animation durations: 0.2 s x6, 0.28 s x3, 0.16 s x2, 0.5 s x2.
- Keyframes named for accordion slide down and up, product grid enter and enter-fade, dialog enter.
- No staggers found.

**Feel**
- Instant: the page is complete at 0.2 s and nothing is staged.
- Clipped: the whole vocabulary is 0.16 to 0.32 s, a shop's interface timing, not a showpiece's.
- Blunt: the film cuts in and the announcement bar shoves the page down without easing.

**What to borrow**
1. The token set, not a move: five named curves with one hover rule (`0.32s cubic-bezier(0.2, 0, 0, 1)`) applied to every link. It is the cleanest example in the set of a site-wide hover standard. Filmstrip: `shots/tf-icebug-intro-fast.jpg` (shows the zero-choreography arrival; there is no scroll evidence).

## 4. Shopify Editions Winter '26

https://www.shopify.com/editions/winter2026 | raw: `raw/shopify-editions/` (empty)

**Not recorded.** The page loaded and the recorder began its scroll, but the run was still going at the 25-minute limit (4,861 frames in) and was stopped before it wrote any file: no video, no filmstrip, no `motion.json`. The page is very long and the machine was heavily loaded by other recordings at the time. A second attempt at the recorder's fastest scroll speed (`--speed 2200 --no-menu`) also ran out of time. Nothing about this site's motion is claimed here, and it is left out of every tally.

## 5. Zero

https://zero.inc/ | raw: `raw/zero/` | libraries [json]: three.js, Rive, GSAP (one `power4.out`), plus Motion-style names in the code (`easeOut` x18, 31 spring hints) | page height 13,230 px

**Recording limit.** The page runs a WebGL scene and the recording machine was busy, so the browser fell far behind real time: the 8 s load hold took 14.3 s and the scroll pass took 142 s [json timeline]. Clock times from the filmstrips are therefore stretched and are not quoted as the site's own timing; the measured animation values in [json] are. The six scroll sheets cover only the first third of the page (to about y 4,000 of 13,230); the lower sections and the footer are not in any filmstrip.

**Load sequence** [intro-fast, intro, json]
- Order seen in [intro-fast]: empty lilac page; then the news pill and the headline fade in together while lifting a few pixels; then the sub-line; then the two buttons; then the tab strip at the bottom edge; last, the product mock-up peeking up from below. The site nav and the WebGL orb with its yellow dot-matrix glow arrive well after the text ([intro] frames 10 to 24).
- How [json]: two CSS keyframe animations run on every entering element, `enter-fade` (opacity, 2,023 ms) and `enter-lift` (translate, 1,922 ms), with delays of 0, 60, 80, 120 and 520 ms. The timing function is a custom `linear()` spring curve, `--enter-ease: linear(0, .01 0.8%, .065 2.5%, .172 4.8%, .308 7.6%, .447 10.9%, .574 ...)`: it is past halfway by about 14% of the run (roughly 0.28 s) and spends the remaining 1.7 s settling. So the long duration is not slow: the element is readable in a third of a second and then eases imperceptibly to rest.
- No loader. Text is usable in well under a second; the 3D scene fills in behind it without blocking.

**Scroll behaviour** [scroll-01 to 06, json]
- Native scrolling with `scroll-behavior: smooth` (no Lenis). 5 sticky elements. No ScrollTrigger on window.
- Hero hand-over [scroll-01]: as the product mock-up rises, the headline, sub-line and buttons fade toward 30% and slide up behind it while the orb sinks under the mock-up's top edge. It is tied to scroll (the fade is further along in each frame) and the mock-up ends up covering the hero like a sheet being laid over it.
- Sticky header: a small rounded white bar that stays pinned at the top for the whole recording.
- Product mock-up [scroll-02, scroll-03]: holds its width while rows inside it tick on; individual check marks pop with an overshoot curve, `transform 200ms cubic-bezier(0.34, 1.45, 0.5, 1)` with a 60 ms delay, and rows tint with `background-color 160ms ease` [json mid-scroll].
- Logo row [scroll-03]: an endless linear marquee, 42 s a loop [json].
- Story block [scroll-03 last frames, scroll-04]: a centred statement reveals word by word, each word fading up from blurred and pale; key words finish dark and bold, linking words stay at about 50%. The block (`story-block__SequenceSticky` in [json]) then pins for a long stretch (all of scroll-04 and scroll-05).
- Section exit [scroll-06 frames 16 to 24]: the pinned statement is eaten by a growing cluster of small white squares, a dithered, pixel-stepped dissolve into the next section.
- Footer arrival: not recorded.

**Pointer** [hover, json]
- News pill: shadow deepens, `0 2px 8px rgba(56,5,5,0.04)` to `0 3px 12px rgba(56,5,5,0.1)`.
- Primary button "Start for free": background lightens slightly, `transition: background-color 0.16s`.
- The orb's dot-matrix face changes symbol while the pointer is over the hero (cross, grid, row of dots in [hover]); this is scene animation, not a cursor.
- Native cursor, no custom cursor [json].

**Menu** [menu]: hovering or clicking "Product" opens a card directly under the nav. It fades in from transparent while growing slightly from its top edge, frosted over the hero, and is solid about four frames (0.5 s at the stretched clock) later. [json] during the menu: 300 ms x54, 460 ms x17, 380 ms x8.

**The numbers** [json]
- Curves: `linear()` spring for entrances; `cubic-bezier(0.34, 1.45, 0.5, 1)` (overshoot) x14 running; `cubic-bezier(0.37, 0, 0.2, 1)` x2; in code `[0.22, 1, 0.36, 1]` x4 (quint out), `[0.4, 0, 1, 1]` x4 (exit), `[0.4, 0, 0.1, 1]`, `easeOut` x18.
- Durations in code (s): 0.12 x18, 0.16 x4, 0.24 x4, 0.14 x4, 1.0 x4. Running: 300 ms x54, 460 ms x17, 200 ms x14, 160 ms x7, 1,280 ms x4.
- Stagger: 0.08 s once in code; entrance delays 60, 80, 120 ms.

**Feel**
- Springy: the entrance curve is a real spring and the check marks overshoot (y2 of 1.45).
- Light: lifts of a few pixels and 120 to 160 ms interface transitions.
- Layered: sections slide over each other (mock-up over hero) instead of following each other.
- Pixelled: dot-matrix glow and a square-by-square dissolve are the signature.

**What to borrow**
1. The spring entrance: fade plus a small lift on one long spring curve with 60 to 120 ms offsets between neighbours (`shots/tf-zero-intro-fast.jpg`). It reads as things settling into place and holding.
2. The two-weight statement that reveals word by word and then pins (`shots/tf-zero-scroll-04.jpg`): bold the words that carry the claim ("waterproof", "anti-termite"), leave the rest at half strength.

## 6. Sphere

https://www.getsphere.com/ | raw: `raw/sphere/` | libraries [json]: Rive; Motion-style names in code (`easeInOut` x8, 56 spring hints); Tailwind | page height 12,452 px

**Load sequence** [intro-fast, intro, json]
- 0.0 s: nav, a two-line serif headline that ends on a dangling "for", sub-line and button are already there, static, on white. No loader.
- 1.3 s: the client logo row fades in along the bottom edge.
- 3.2 to 4.0 s: the missing words are written in. A soft lime gradient smear sweeps left to right across the gap and the letters of "the world" appear behind it, a few characters per frame (frames 9 to 12 of [intro]). The word later rotates ("Spain", "Nigeria" in [hover]) with the same sweep.
- 4.8 to 7.0 s: a dot grid and three small notification cards fade up in the lower half.
- 7.2 to 8.4 s: the whole hero flips from white to black through a comb of vertical bars of uneven length that grow up from the bottom edge until they join (frames 19 to 22 of [intro]).
- Usable from 0 s; the staged part is decoration that plays over an already complete page.

**Scroll behaviour** [scroll-01 to 03, json]
- Native scrolling with `scroll-behavior: smooth`; no Lenis, no ScrollTrigger. 2 sticky elements.
- Header: not sticky; it leaves with the hero.
- One spring for everything: reveals are CSS transitions of 1,200 ms on `--ease-spring-smooth` (a `linear()` curve: 44% at 9%, 72% at 17%, 95% at 36%), triggered once when the block enters. A typical block [json mid-scroll] runs `scale` at 0 ms delay, `translate` at 300 ms and `opacity` at 700 ms, so it grows, then slides, then its content appears. Text and images also clear from a blur (`filter` 1,200 ms).
- Card fan [scroll-01 frames 4 to 9]: a squared-up deck of photo cards rises under the heading and opens into a wide arc, each card rotating out from the centre card.
- Feature rows [scroll-01 frames 8 to 18]: each media panel starts as a thin horizontal strip of its colour and opens vertically to full height, then its contents fade in; the text column beside it fades up. Rows alternate sides.
- Dark section [scroll-02]: panels arrive as empty dark boxes, captions and content follow. An integration column works like a wheel picker: icons step vertically through a centre slot, the centre one lit and the others dimmed, while the section is in view.
- Country list [scroll-02 last row]: a vertical wheel of country names where the middle item is sharp and its neighbours shrink and blur.
- Spokes [scroll-03 frames 2 to 6]: photo tiles sit around a centred statement on radial lines and drift at different speeds as the page moves (parallax).
- Blog row [scroll-03]: a horizontal carousel with a tick-mark scrubber under it.
- Call to action and footer [scroll-03 frames 6 to 14]: the page goes black. The closing headline is revealed by the same lime smear travelling left to right across two lines, text appearing in its wake (three frames, about 1.2 s). The footer columns are part of the same black block and simply scroll in under it; a faint fan of light rays sits at the bottom edge. No reveal from beneath, no wordmark.

**Pointer** [hover, json]
- Nav links: opacity 0.5 to 1, `opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)`.
- "Get a demo": inverts (white pill with dark text to dark pill with white text). "Log in": `color 0.5s` on the spring curve.
- Native cursor, no custom cursor.

**Menu**: not recorded (desktop nav is inline).

**The numbers** [json]
- Curves: `--ease-spring-smooth` / `--tw-ease` `linear(...)` spring (32 of 40 running transitions mid-scroll); `cubic-bezier(0.5, 0, 0.15, 1)` x6; `cubic-bezier(0.4, 0, 0.2, 1)`; `cubic-bezier(0.3, 0.5, 0.25, 1)` x2; in code `easeInOut` x8, `easeOut` x3, `circInOut` x1.
- Durations: 1,200 ms x33 and 1,000 ms x5 running; CSS 0.3 s x5, 0.2 s x3, 0.9 s x2, 0.7 s x2; code 0.4 s x9, 0.3 s x4, 0.28 s x4.
- Delays used as stagger inside one block: 0, 300, 700 ms.

**Feel**
- Soft: everything clears from blur and lands on a spring with no visible overshoot.
- Unhurried: 1.2 s reveals with internal delays up to 0.7 s.
- Written: headlines are completed by a travelling highlight instead of being faded in.
- Unfolding: panels open from a strip, decks fan out.

**What to borrow**
1. The panel that opens from a thin strip and then fills with content (`shots/tf-sphere-scroll-01.jpg`, frames 8 to 18): reads like a bead of glue being pressed out into a surface. Use for product or feature media.
2. The highlight-sweep text reveal used for the hero word and the closing headline (`shots/tf-sphere-intro.jpg` frames 9 to 12, `shots/tf-sphere-scroll-03.jpg` frames 7 to 10), in brand green or gold. The bar-comb flip between light and dark in `tf-sphere-intro.jpg` frames 19 to 22 is also a ready-made theme-toggle transition.

## 7. X Advertising

https://business.x.com/en/advertising | raw: `raw/x-advertising/` (empty)

**Not recorded.** The server answered HTTP 403 and the recorder exited with code 2 (blocked). Under the house rules a block is not worked around, so there is no filmstrip and no `motion.json`. Nothing about this site's motion is claimed here, and it is left out of every tally.

## 8. Santal

https://santalarch.com/ | raw: `raw/santal/` (empty)

**Not recorded.** The run reached the 25-minute limit without finishing and wrote no files. A second attempt was started late and stopped unfinished. Nothing about this site's motion is claimed here, and it is left out of every tally.

## 9. Becane Paris

https://www.becaneparis.com/ | raw: `raw/becane-r/` (second run, `--load 10000`; the first run in `raw/becane/` recorded no frames) | libraries [json]: three.js | page height 1,657 px, scroll snap on, 4 sticky elements

**Load sequence** [intro, json]
- 0.0 to 1.6 s: flat dark grey screen with only the small white header box at the top left. Its logo has a "shine" sweep (700 ms linear, looping [json]) that acts as the loading sign.
- About 1.6 s: the grey cuts to off-white. About 2.0 s: the section title and a small "products" bar at the bottom left are in place.
- 2.4 s onward: cut-out figures appear on an empty stage one at a time, at eye level, in no left-to-right order: one at 2.4 s, two at 2.8 s, three at 4.0 s, four at 5.6 s, five at 6.8 s, six at 9.2 s, nine when scrolling starts at 12.8 s and eleven shortly after ([scroll-01] row 1). Each new arrival makes the others shift sideways to keep the row spaced. The figures change pose from frame to frame, so the row is never still.
- Usable at about 2 s; the line-up keeps filling for another ten.

**Scroll behaviour** [scroll-01, scroll-03, json]
- Native scrolling with scroll snap: the page has two resting positions, the stage and the statement.
- The stage is sticky. As the page moves, the background darkens from the top in flat stepped bands of grey, like a low-bit gradient, each band a little darker than the one beneath, until the stage is black ([scroll-01] rows 2 to 4). The figures stay lit against it.
- The statement block (a tall centred paragraph in wide capitals) comes up from below as the black stage shortens above it ([scroll-03]); the snap settles with the stage as a black band over the text.
- Footer: a single thin row of legal links and contact, fixed to the bottom edge from the first frame to the last. It does not arrive; it is always there.

**Pointer** [json]: the "14 products / discover" bar inverts on hover (transparent to `rgb(10,10,10)`, black text to white). Native cursor.

**Menu**: not recorded (inline header box).

**The numbers** [json]
- CSS: `cubic-bezier(0.23, 1, 0.32, 1)` x2 (quint out); transitions 0.3 s x3, 0.7 s. Code: durations 0.6 x5, 0.8 x3, 0.75 x2; beziers `[0.25, 0.1, 0.35, 1]` and `[0.4, 0, 0.1, 1]`; five spring hints.

**Feel**
- Sparse: one stage, one row of figures, one paragraph.
- Staged: people walk on one by one, the lights go down in steps.
- Abrupt: hard cuts and stepped tones in place of fades.

**What to borrow**
1. A line-up that fills one item at a time while the rest make room (`shots/tf-becane-intro.jpg`). For Greenline: the product range assembling as a row, each pack nudging the others into even spacing.
2. Background tone that changes in flat steps tied to scroll (`shots/tf-becane-scroll-01.jpg`), a cheap way to change mood between two snapped sections.

## 10. Vooma

https://www.vooma.com/ | raw: `raw/vooma/` | libraries [json]: GSAP 3.15 with ScrollTrigger, SplitText, MotionPath; Lottie. No Lenis. | page height 8,140 px

**Load sequence** [intro-fast, intro, json]
- 0.0 to 0.9 s: a black hero area with faint diagonal hairlines. The orange "Book a demo" button and the dark green logo strip are already in place at the bottom, so the frame of the page exists before its picture does.
- 1.0 s: the hero photograph and the nav appear together (a cut or a fade shorter than 0.1 s).
- 1.0 to 1.5 s: the headline rises out of a line mask word by word, left to right: "Win and" is half-risen at 1.0 s, "Win and move more freight" is rising with its last two words still clipped at 1.2 to 1.3 s, all set by 1.5 s. The whole line takes about 0.5 s, with later words trailing earlier ones; the commonest tween in [json] is 0.6 s on `power4.out` and 19 tweens are staggered, which fits what the frames show. The sub-line fades in after it.
- Usable at about 1.5 s. No counter, no logo animation.

**Scroll behaviour** [scroll-01, scroll-02, json]
- Native scroll, but 13 of 24 ScrollTriggers are scrubbed with smoothing (`scrub: 0.8` mostly, `1.8` on the big set piece), so scroll-linked parts trail the wheel by about a second and feel smoothed without a scroll library. Nothing is pinned (`pinned: 0`).
- Header: after 80 px (a ScrollTrigger from 0 to 80 on the hero) the transparent nav becomes a solid cream bar and stays fixed for the rest of the page.
- Hero [scroll-01 frames 1 to 4]: scrubbed over the first 765 px; the photo block moves up more slowly than the page while the cream page slides over it.
- Set piece, "Your best people are drowning in the least valuable work" [scroll-01 frames 5 to 15; json: `tracks_container`, scrub 1.8, 1,178 to 2,299 px]: a dense row of pale vertical bars with a few lime and orange ones. As you scroll the coloured bars drop out of the row, tumble down the page along drawn paths (MotionPath, rotating as they fall) past four short statements, and land together at the bottom as the brand mark (three uprights and three slashes), which then sits on the top edge of the next dark section. Scattered pieces fall and lock into the logo.
- Statements beside the falling bars: each `h3` is split and scrubbed over 900 px (`scrub: 0.8`), brightening from pale to full as it passes mid-screen (the trailing words are still pale in frames 8 to 12).
- Dark product section [scroll-01 frames 15 to 21]: arrives as a hard colour change under the logo mark; heading set in place, a tab list whose rows light up in turn, a stats row.
- Later sections [scroll-02]: testimonial slider with a scrubbed tick-mark timeline (`scrub: 0.8`, 940 px); tabbed "Flexible SOPs" block; an integrations logo grid crossed by a lime vertical line that runs on down the page into the footer.
- Footer arrival [scroll-02 frames 12 to 18; json: trigger `footer.footer_wrapper`, `scrub: 0`, 6,349 to 7,249 px, exactly one viewport]: the black call-to-action block comes up with "Get started today" and the orange button at its top. The giant wordmark starts mostly below the block's visible area (only the top third of the letters shows in frames 12 and 14) and is driven up into place as the last viewport is scrolled, ending full height beside the orange bar mark, with the contact columns settling under it. It is an un-smoothed scrub (`scrub: 0`), so the wordmark tracks the wheel exactly: a parallax rise from beneath, not a played animation. Two hairlines in the footer then draw once (triggers at 6,831 and 6,912 px).

**Pointer** [hover, json]
- Nav links and dropdown buttons: opacity 0.5 to 1, `transition: opacity 0.25s`.
- Outline "Book a demo" in the nav: fills (transparent to cream background, cream to black text).
- Orange primary button: lightens (`rgb(255, 95, 2)` to a paler orange).
- Native cursor, no custom cursor.

**Menu**: not recorded (inline nav with dropdowns).

**The numbers** [json, GSAP read live]
- 68 tweens. Eases: `none` x36 (the scrubbed ones), `power4.out` x28, `power4.inOut` x3. In CSS: `cubic-bezier(0.19, 1, 0.22, 1)` x5 (expo out), `cubic-bezier(0.165, 0.84, 0.44, 1)` (quart out), `cubic-bezier(0.625, 0.05, 0, 1)`.
- Durations (s): 0.6 x28, 1.2 x19, 0.5 x10, 1.1 x3. CSS transitions: 0.25 s x10, 0.2 s x10, 0.3 s x4, 0.6 s x4.
- 19 staggered tweens. Scrub values: 0.8, 1.8, 0.

**Feel**
- Mechanical: bars drop, rotate and lock into a mark; hairlines draw.
- Decisive: `power4.out` at 0.6 s, so entrances are nearly done in the first 0.2 s.
- Weighted: scrub smoothing of 0.8 to 1.8 s makes scroll-driven parts follow with a slight drag.
- Plain at rest: hovers are opacity and fill changes in 0.2 to 0.25 s.

**What to borrow**
1. Loose pieces that fall with scroll and assemble into the brand mark (`shots/tf-vooma-scroll-01.jpg`, frames 5 to 15). This is the closest thing in the set to "things coming together and holding": use it for the brand statement, with parts joining into the Greenline mark or into a finished joint.
2. The wordmark that rises from beneath over the last viewport, scrubbed (`shots/tf-vooma-scroll-02.jpg`, frames 12 to 18), for the footer.

## 11. WaxyWeb

https://www.waxyweb.agency/ (redirects to https://waxyweb.com/) | raw: `raw/waxyweb/` | libraries [json]: GSAP 3.12, Lenis | page height 7,731 px

**Load sequence** [intro-fast, intro, json]
- 0.0 s: white screen with one small caption at the left ("Hold on a second while Waxy gets a little glam makeover!").
- 0.4 s: a vertical tape of grey numbered discs appears to its right, with "1" lit yellow with a pink numeral. The tape then rolls downward through the frame like a mechanical counter, the lit disc always the current number: 3 at 1.2 s, 7 at 1.3 s, 40 at 1.8 s, 50 at 2.2 s, then it visibly stalls near 50 until about 4 s (frames 6 to 10 of [intro]), 94 at 4.8 s, 100 at 5.6 s. Uneven on purpose: fast, hold, fast.
- 6.4 to 6.8 s: the page slides up from below and pushes the loader off the top (frame 17 of [intro] shows the hero entering under the caption).
- 6.8 s: hero in place: header bar, a row of coloured cards already drifting sideways, and the headline. Nothing in the hero is staggered in; the loader is the whole entrance.
- Usable at about 7 s. This is the longest loader in the set.

**Scroll behaviour** [scroll-01 to 03, json]
- Lenis is present (`lerp: 0.1` found in the code; `scroll-behavior: smooth` on the document). One ScrollTrigger spanning the whole page (0 to 6,831 px), nothing pinned or scrubbed: scroll simply moves the page, and the life comes from loops.
- Header: a white bar fixed at the top for the whole page.
- Sections are white panels with notched corners separated by hairlines, each with a small label ("Client", "Project", "Testimonial"). They follow each other in ordinary flow with no transition.
- Always-on loops [json]: three horizontal marquees at 70 s, 40 s and 20 s a loop (coloured project cards, client pills, round team photos); a "Let's Talk" badge bobbing on a 5 s loop; hand-drawn elements (the ellipse around "Since 2022", the waving figure in the footer) redrawn on stepped timing, `steps(31)` and `steps(9)` over 2 s, which gives a frame-by-frame, cel-animated wobble.
- Service list [scroll-02 frames 1 to 6]: four stacked colour pills; a round arrow badge sits beside one pill and steps down the list to the next as the list passes through the viewport.
- Testimonials [scroll-02]: scalloped cards at slight angles; GSAP moves each with `x`, `y`, `rotate` and `opacity` in 0.4 s, 1 s and 0.5 s steps [json], and the code's most used ease is `elastic.out(1, 0.3)`, so they wobble into place.
- Footer arrival [scroll-02 last row, scroll-03]: ordinary flow in five bands. First the orange call-to-action pill between two rotating scalloped badges, then the two link columns, then a marquee of very large coloured discs (one disc goes soft and blurred while the pointer rests on it, frames 5 to 9 of scroll-03), then the contact panel where "Email" and "Whatsapp" are set as display headings beside the waving figure, then a legal ticker, and last the full-width wordmark, which comes up from the bottom edge as the final thing on the page. No reveal from beneath and no scaling: it is simply the last band, and it lands flush with the bottom of the viewport when the scroll runs out.

**Pointer** [json]: the hover pass found no targets on this page (the hover phase is zero length) and the cursor reading is empty, so button hovers are not recorded. Seen incidentally in [scroll-03]: the footer disc under the resting pointer blurs its edge. CSS transitions are 0.2 s x9.

**Menu**: not recorded.

**The numbers** [json]
- Eases in code: `elastic.out(1, 0.3)` x6, `power4.inOut` x3. CSS: `steps(31)`, `steps(9)`, `linear`, one `ease-out`.
- Durations in code (s): 0.1 x10, 1.5 x7, 0.2 x4, 2.5 x2; live GSAP tweens 1.0, 0.4, 0.5.
- Loops: 2 s, 5 s, 20 s, 40 s, 70 s.
- Lenis `lerp: 0.1`.

**Feel**
- Bouncy: `elastic.out(1, 0.3)` on cards and badges.
- Hand-made: stepped, cel-style redraw on the scribbled shapes.
- Restless: three marquees and several loops run at all times, even when the scroll is still.
- Slow to start: a 6.5 s counter before anything can be used.

**What to borrow**
1. The rolling tape counter (`shots/tf-waxyweb-intro.jpg`), as an idea for the numbers section rather than a loader: "51 tons per day" counted on a physical-looking tape with the current figure lit. If used as a preloader it must be cut to under 2 s.
2. The footer built as separate bands that end on the wordmark landing flush with the bottom edge (`shots/tf-waxyweb-scroll-03.jpg`), with "Call" and "WhatsApp" as display headings.

## 12. Watts

https://wattspet.com/ | raw: `raw/watts/` | libraries [json]: GSAP 3.14 with ScrollTrigger, SplitText, Lottie (a Shopify theme) | page height 8,544 px

**Recording limit.** The store's scripts arrived very late in this run ([json] timeline: `dom-content-loaded` at 29.8 s, after the scroll had started), so the hero's text and giant wordmark were missing during the load and the first scroll sheets, and the big statement on the orange panel never rendered. The hero is complete in [hover], recorded after the scroll. Load timing below is therefore what a slow connection gets, not the designed sequence.

**Load sequence** [intro-fast, intro, hover, json]
- 0.0 to 2.1 s: black.
- 2.2 to 2.6 s: the hero photograph fades up from black; the rounded orange header bar fades in with it, its links and logo a beat later (logo at about 3.3 s).
- Designed entrance, from [json]: every entering element runs one CSS keyframe animation, `animateIn` (transform plus opacity, 1,000 ms) with delays of 0, 200 and 400 ms down a group (title, paragraph, button), and media runs `zoomIn` (transform, 1,600 ms, 200 ms delay). The theme variables are `--animate-duration: 0.6s` and `--animate-timing-function: var(--e-out-back)`, an overshoot.
- Wordmark: the first frame of [hover] catches the giant hero wordmark mid-entrance, with its last three letters still rotated and sitting above the baseline while the first two are home: the letters drop in one at a time and settle with a small overshoot. One frame later (0.25 s) all five are level.
- No loader.

**Scroll behaviour** [scroll-01 to 04, json]
- Native scrolling, `scroll-behavior: smooth`, CSS scroll snap present, 4 sticky elements. Two ScrollTriggers, both `scrub: 1` over 1,808 px, one per featured product.
- Header: a rounded orange bar fixed at the top for the whole page, on a black page frame; every section is a rounded card inside that frame.
- Hero hand-over [scroll-01 frames 1 to 7]: the hero photo holds still while a ticker strip and the first white product cards slide up over it. The next section covers the hero; the hero does not scroll away.
- Product rows [scroll-01]: two cards side by side. In the left card a fan of three pouches is scrubbed (`scrub: 1`): the pouches rise and grow as the row crosses the viewport (the pack is small and low in frame 8, large and centred by frame 12) while the right card's text scrolls normally. The second product repeats it.
- Ingredient strip [scroll-02]: a horizontal row of square tiles with plus buttons and a thin progress bar beneath; the bar's fill moves as the row is advanced.
- "Better Over Time" [scroll-03 frames 1 to 12]: a rotated stack of photo prints above a ruled timeline with a small marker; the stack and marker stay put while the section scrolls (sticky inside its card).
- Statement [scroll-03 frames 14 to 24]: product pieces are scattered round a centred three-line statement and drift at different speeds as the section passes; [json] shows these are `js-cursor-parallax-item` elements with `transform 50ms linear`, so they also lean toward the pointer.
- Footer arrival [scroll-04 frames 13 to 23]: the dark social wall stays in view while one large orange shape with a very large rounded top-left corner slides up over its lower part. Link columns and the newsletter field ride up with it. The giant wordmark comes last: it is cut off by the bottom edge at first (only the top quarter of the letters in frames 18 and 19) and rises to full height as the last few hundred pixels are scrolled. The footer therefore arrives as a sheet laid over the previous section, with the wordmark emerging from beneath the viewport edge, and it repeats the hero's wordmark.

**Pointer** [hover, json]
- "Shop Watts" button: label colour `rgb(241,241,241)` to `rgb(192,56,0)` with `transition: color 0.6s cubic-bezier(0.33, 1, 0.68, 1)`: the pill inverts.
- Nav links: an underline appears under the hovered item ("My account" in rows 3 of [hover]).
- Announcement line above the header cross-fades between messages (opacity 400 ms ease, 400 ms delay) [json].
- Native cursor; no custom cursor. Pointer parallax on the scattered product pieces (above).

**Menu** [menu]: the recorder clicked a "Close overlay" control; nothing opened. Not recorded.

**The numbers** [json]
- Curves: `cubic-bezier(0, 0.99, 0.6, 0.99)` x2 and `cubic-bezier(0, 1, 0.8, 1)` (very fast-out), `cubic-bezier(0.34, 1.56, 0.64, 1)` (back out), `cubic-bezier(0.33, 1, 0.68, 1)` (cubic out, hover), `cubic-bezier(0.4, 0, 1, 1)`. In code: `back.out(1)` x2, `back.out(1.5)`, `back.in(1.5)`, `power2.out` x2, `expo.out`.
- Durations: CSS transitions 0.2 s x17, 0.4 s x15, 0.6 s x6, 0.1 s x5, 0.3 s x4, 1 s x3; entrance 1.0 s and 1.6 s; code 0.5, 0.2, 1.5, 2 s.
- Stagger: 0.1 s x4 in code; 200 ms steps between entrance delays.
- Marquee: 40.2 s a loop.

**Feel**
- Chunky: big rounded cards, a pill header, one huge wordmark at each end.
- Bouncy: back-out on entrances and letters that drop and overshoot.
- Stacked: sections slide over the one before (cards over hero, footer over social wall).
- Steady: scrubbed product packs with one second of smoothing.

**What to borrow**
1. The footer as one coloured sheet that slides over the last section, with the wordmark rising out of the bottom edge and echoing the hero (`shots/tf-watts-scroll-04.jpg`, frames 13 to 23).
2. The product pack that grows and rises inside its card as the row crosses the screen (`shots/tf-watts-scroll-01.jpg`, frames 7 to 13): direct fit for the four tubs.

## 13. Inversa

https://inversa.com/ | raw: `raw/inversa/` | libraries [json]: GSAP, Lenis | the document is one viewport tall (900 px): the whole page is moved by script, not by native scroll

**Load sequence** [intro-fast, intro]
- 0.0 to 0.8 s: near-black screen with a faint dot grid. Low in the frame: a hairline rule, a small boxed "LOADING..." chip that blinks (it is gone in frames 5 to 9 and back in frame 10; a 1 s `blink` loop in [json]), and a two-line mono readout ("PHASE 0%").
- 0.9 to 2.1 s: a window opens upward from the rule. Its top edge rises as the readout climbs (19% at 0.9 s, 43% at 1.2 s, 62% at 1.4 s, 76% at 1.6 s, 93% at 1.8 s, 99% at 2.1 s) and the hero photograph is revealed inside it from the bottom up. The window's corners are stepped like pixels, not round. The rise is stepped, not continuous: each value holds for about two frames (0.2 s) before the next jump. (Readout values are as read at filmstrip size and may be a digit off.)
- 2.2 to 2.8 s: the window swells outward from the centre to fill the screen (about a third of the width at 2.3 s, most of it at 2.4 s, full at 2.8 s) while the loader furniture fades.
- 2.8 to 3.2 s: the two headline lines rise out of line masks, second line a beat behind the first, then the lime button and the nav appear.
- Usable at about 3.2 s. The loader is the image mask itself: progress is shown by how much of the picture you can see.

**Scroll behaviour** [scroll-01 to 05, json]
- Lenis plus GSAP on a transformed page (`nativeScroll: false`). The code's commonest ease is `none` (x32, the scrubbed timelines) and its commonest durations are 2 s, 1 s and 3 s: long timelines driven by scroll.
- Header: a tiny wordmark and "Menu" fixed in the top corners throughout, over everything.
- Hero sequence, pinned and scrubbed [scroll-01, all 24 frames, and scroll-02 frames 1 to 7; about 15 s at the recorder's pace]: the aerial photograph stays fixed while (1) the headline slides up and out; (2) the camera pushes slowly into the image; (3) a caption fades in at the right; (4) the picture shrinks into a stepped-corner window on black and loses its colour, a survey grid, points and a red pulse draw over it, and a second caption appears at the left; (5) the window grows back to full bleed and the colour returns greener for a third caption. A small ring marked "scroll" stays centred as a progress cue. One image, three states, all tied to the wheel.
- Caption text: every small mono label arrives scrambled and resolves (the frames catch "DAVTIXMYEFTTPHWSQ" and "ONE CLIJYEYTTPHUSQIISASBEKZHU" before they settle), and the body copy under it types on word by word. The same treatment runs on the footer labels ("COJAMFX" then "CONTACT").
- Hand-over to the light section [scroll-02 frames 7 to 12]: a cream panel slides up over the pinned photograph (cover, not push).
- Light section [scroll-02, scroll-03]: three image and text pairs. The pictures have one cut corner and travel faster than their text columns (parallax: the picture gains about half a viewport on its caption over six frames).
- Dark section [scroll-03, scroll-04 frames 1 to 8]: after the heading, five line-drawn figures rise from the bottom edge as a row. The section pins; four figures fade back, the middle one is brought forward, and three numbered steps follow in which the figure turns to a new pose and thin panels with diagrams draw in on either side, one lit in lime. Scrubbed.
- Quote [scroll-04 frames 7 to 16]: a full-width lime panel slides up over the pinned figure section.
- Footer arrival [scroll-04 frames 14 to 19]: the lime quote panel keeps travelling up and off, and the dark footer is underneath it: three ruled cells (contact, connect, subscribe) are uncovered from the top down as the panel's bottom edge passes, their labels scrambling into place. The giant lime wordmark then rises from below the bottom edge of the viewport (letters cut off at mid-height in frame 16, full height in frame 17) and stops flush above a thin legal row. Reveal from beneath, then a wordmark rise, about 1.5 s end to end at the recorder's pace.

**Pointer** [hover, json]: the hover pass measured no property changes on the four targets it tried; the nav wordmark carries `transition: color 0.25s linear`. Native cursor, no custom cursor. CSS transitions are 0.25 s x7 and 0.5 s x5.

**Menu** [menu, 8 frames a second]
- A dark panel slides in from the right edge to cover about 45% of the width in roughly 0.6 s (a sliver in frame 4, a third of its width in frame 5, full at frame 7).
- The page behind is pushed left by a smaller distance and dimmed to about half brightness: the page yields to the menu.
- The five links rise out of line masks top to bottom with a clear stagger: "Origin" and "Team" are in at frame 7 while "Partners", "Contact", "Careers" are still clipped; all five are set by frame 12 (about 0.6 s after the panel lands). "Menu" changes to "Close".

**The numbers** [json]
- Eases in code: `none` x32, `power3.inOut` x18, `power3.out` x12, `expo.inOut` x5, `power3.in` x5, `sine.inOut` x3. CSS: `cubic-bezier(1, 0, 0, 1)` x5 (a hard in-out), and a named set: `--ease-in-out-quart: cubic-bezier(.77, 0, .175, 1)`, `--ease-in-out-cubic: cubic-bezier(.645, .045, .355, 1)`, `--ease-out-quart: cubic-bezier(.165, .84, .44, 1)`, `--ease-out-cubic: cubic-bezier(.215, .61, .355, 1)`, `--ease-out-quad: cubic-bezier(.25, .46, .45, .94)`.
- Durations in code (s): 2 x26, 1 x21, 3 x11, 0.2 x5, 1.5 x4. CSS transitions: 0.25 s x7, 0.5 s x5, 1 s x3.
- Staggers (s): 0.1 x4, 0.01 x2 (the per-character scramble).

**Feel**
- Cinematic: one photograph held for five viewports while the camera, crop and colour change.
- Deliberate: `power3.inOut` at 1 to 2 s; moves start slow, travel, and stop slow.
- Instrument-like: scrambled labels, blinking chips, percent readouts, stepped corners.
- Layered: every section change is one panel covering or uncovering another.

**What to borrow**
1. The loader that is the hero image's mask: progress shown as a window opening from a rule, which then swells to full bleed (`shots/tf-inversa-intro-fast.jpg`). For Greenline: a line of adhesive that opens into the hero.
2. The footer uncovered from beneath a departing colour panel, finished by the wordmark rising from the bottom edge (`shots/tf-inversa-scroll-04.jpg`, frames 14 to 19). The pinned one-image, three-state hero is in `shots/tf-inversa-scroll-01.jpg`, and the push-aside menu with masked, staggered links in `shots/tf-inversa-menu.jpg`.

## 14. Lantern

https://www.lanternhq.com/ | raw: `raw/lantern/` | libraries [json]: none detected | page height 8,772 px

**Load sequence** [intro-fast, intro, json]
- 0.0 s: everything is present in the first frame: nav, news pill, two-line headline, sub-line, button, three stat figures, the isometric warehouse picture and the logo row. No loader, no entrance animation, no stagger.
- The only load transition in [json] is the hero video's `opacity 300ms ease`.
- After load the picture is a looping film: a forklift drives through it and small annotation cards fade in over the shelves at about 3.6 s and out again near 9 s ([intro] frames 9 to 23). The logo row drifts left as an endless marquee (64 s a loop).
- Usable at 0 s.

**Scroll behaviour** [scroll-01 to 03, json]
- Native scrolling with `scroll-behavior: smooth`. No scroll library, no pinning, no scrubbing, no reveal-on-enter: sections are already in their final state when they arrive.
- Header: a plain bar fixed at the top throughout.
- A small "Free proof of concept" pill sits at the bottom right of the hero; once the hero has gone it opens into a small card with a heading, one line and a button, and stays fixed at the bottom right for the rest of the page ([scroll-01] frame 9 onward).
- Counter [scroll-01 frames 5 to 10]: in the first problem card a large figure climbs while it is on screen (0, 525,000, then 90,000, 135,000, 195,000, 240,000 across successive frames: it loops).
- Two testimonial rows slide in opposite directions as endless marquees (72.8 s and 86.5 s a loop [json]).
- Footer arrival [scroll-03 frames 1 to 6]: ordinary flow. A solid blue block comes up with the call-to-action line at the left and a white button at the right, then the link columns, then the mark and wordmark across the full width over a lighter blue gradient. The wordmark is not animated: it is cut by the bottom edge only until the scroll reaches the end.

**Pointer** [hover, json]
- Outline button in the nav: fills (transparent to `rgb(0,102,157)`, dark text to white), `background-color 0.16s ease-out, border-color 0.16s ease-out, color 0.16s ease-out`.
- Primary button: darkens (`rgb(0,102,157)` to `rgb(0,80,124)`) and lifts 2 px, `background 0.18s, transform 0.18s`.
- Nav links: colour to brand blue. News pill: background tint deepens.
- Native cursor, no custom cursor.

**Menu**: not recorded (inline nav).

**The numbers** [json]: CSS transitions 0.2 s x6, 0.18 s x2, 0.16 s, 0.15 s, 0.3 s; keyword `ease-out` x2; no bezier curves, no keyframes, no staggers. Marquees 64 to 87 s.

**Feel**
- Still: nothing enters; the page is simply there.
- Brisk: every interaction is 0.15 to 0.2 s.
- Ambient: the only movement is slow loops (film, marquees, one counter).

**What to borrow**
1. The control case: a trade audience site that spends no motion on arrival and keeps hovers under 0.2 s. Its button pair (outline fills; solid darkens and lifts 2 px) is a sound default (`shots/tf-lantern-scroll-01.jpg` shows the counter card and the persistent promo card).
2. The single blue block that carries call to action, links and wordmark as one piece (`shots/tf-lantern-scroll-03.jpg`), as the fallback footer when motion is reduced.

## 15. Northeast Tomato

https://northeasttomato.com/ | raw: `raw/northeast-tomato/` | libraries [json]: GSAP 3.15 with ScrollTrigger and SplitText, Lenis, Lottie | page height 7,480 px

**Load sequence** [intro-fast, intro]
- 0.0 to 0.2 s: cream page with only the nav and the centred badge logo.
- 0.3 to 0.5 s: two product cut-outs fade up at the edges, a tomato half off the left edge and a tilted can half off the right, from about 30% to full opacity.
- 0.5 to 1.1 s: the three-line headline builds one line at a time, each line fading up from pale and settling a few pixels higher: line 1 at 0.5 s, line 2 at 0.6 to 0.8 s, line 3 at 0.8 to 1.0 s. About 0.15 to 0.2 s between lines. A row of three small certification marks fades in just above it.
- 1.1 to 1.5 s: the paragraph fades in, then the pill button.
- 1.5 to 1.7 s: a red band rises from the bottom edge carrying a large-type marquee of product names, which then runs left for good (38 s a loop [json]).
- Usable at about 1.7 s. No loader. Order: objects, headline, detail, band.

**Scroll behaviour** [scroll-01 to 03, json]
- Lenis smooth scroll (options not exposed). 15 ScrollTriggers, none pinned, 10 scrubbed (`scrub: true`, 0.8 and 0.5).
- Hero exit [scroll-01 row 1]: tomato and can are scrubbed on `yPercent` and `xPercent` over the first 939 px [json], so they slide away at a different rate from the text; the header scrolls off with the page (not fixed).
- Map section [scroll-01 rows 1 to 3]: a pale map of the country comes up with one state in solid red; a dashed route draws from that state across to the east coast (a short stub at frame 5, half way at frame 7, complete with an arrowhead by frame 10); two photographs slide in at the left and right edges at their own rates with a small sticker badge on one (five scrubbed `yPercent` tweens on this section over 1,642 px [json]); the two-line heading fades in line by line, one line red and one green.
- Facility card [scroll-01 row 4, scroll-02 row 1]: a red rounded card rises; the photograph inside moves on its own scrubbed `yPercent` (1,247 px range).
- "Our full line" [scroll-02 rows 3 to 4]: on entry the big heading fades up from pale (played once, not scrubbed) and the row of cans rises from below with it.
- FAQ [scroll-03]: stacked rounded cards, first one open; no entrance animation seen.
- Call to action and footer: the recorder's scroll stopped at 4,703 px of 7,480 (the FAQ section), so the footer was **not seen in the filmstrips**. From [json] only: the call-to-action background images scale over 1.5 s `power2.inOut`, scrubbed at 0.8 over 864 px of scroll; the footer itself has a `y` and `opacity` tween, 0.65 s `power2.out`, tied to the last 71 px of the page with scrub 0.5. In other words the footer lifts and fades in over the final few wheel notches.

**Pointer** [hover, json]: the pass measured no computed-style change on the pill button or nav links; their labels are doubled in the markup ("GET IN TOUCH GET IN TOUCH", "HOME HOME"), the usual structure for a label that rolls up and is replaced by its copy, but the filmstrip is too small to confirm the roll. In the product grid a white card with size options appears behind the can under the pointer ([scroll-02] row 4, [scroll-03] row 1). Native cursor.

**Menu**: not recorded (inline nav).

**The numbers** [json]
- GSAP eases live: `none` x12 (scrubbed parallax and marquee), `expo` x2, `power2.inOut` x1, `power2.out` x1. In code: `power2.out` x5, `none` x3, `expo`, `power4`.
- Durations (s): 0.5 x9 (scrubbed, so nominal), 0.65, 0.8, 1.5; marquee 38.2. CSS transitions 0.3 s x2, 0.1 s.
- Scrub: `true` (locked to the bar), 0.8 and 0.5 s catch-up.

**Feel**
- Cheerful: quick line-by-line build, a band that pops up, objects poking in from the edges.
- Light: nothing pinned; parallax is a few percent, the page never holds you.
- Packaged: cut-out products move as objects, separately from the layout.

**What to borrow**
1. Product cut-outs at the hero's edges that arrive first and then leave at their own rate on scroll (`shots/tf-northeast-tomato-intro-fast.jpg`). For Greenline: two surfaces or a tube and a board entering from opposite edges, meeting toward the headline.
2. The dashed route that draws between two places as the section scrolls (`shots/tf-northeast-tomato-scroll-01.jpg`, rows 1 to 2): a drawn line joining two points is the bond idea in one stroke.

---

## Mobile recordings (390x844)

Five sites were recorded again with `--mobile`: Inversa, Vooma, Aonnoy, Watts, Sphere. Files are `raw/<slug>/<slug>-m-*`. What changes on a phone:

| Site | Load | Scroll | Footer | Menu |
|---|---|---|---|---|
| Inversa [m-intro-fast, m-scroll-01, m-scroll-03, m-menu] | Same loader, same timings: rule, blinking chip, window opening upward with stepped corners (2% at 0.8 s, 97% at 1.7 s), swell to full width by 2.3 s, headline rises from masks by 3.1 s. The image is a band across the middle of the screen, not full bleed. | Still script-moved (`nativeScroll: false`, document 844 px [json]). The pinned three-state image sequence is kept, with captions above and below the band; scrambled labels kept. | Cells stack in one column and are uncovered from under the lime panel as on desktop; the wordmark rises from below the bottom edge (cut in frame 10, whole in frame 11) and fits the width exactly. | Full-screen panel from the right (the page's content slides left as it comes); the five links rise from line masks top to bottom; closing reverses it. `shots/tf-inversa-m-menu.jpg` |
| Vooma [m-scroll-01, m-scroll-02] | Not re-examined. | Native scroll; 22 ScrollTriggers, 13 scrubbed, 0 pinned, the same as desktop [json]. The paragraph that lights up word by word with scroll is kept. A consent sheet covered the lower half of the screen for the whole recording. | The wordmark is at the top of the footer block, directly under the call to action, and scrolls in with it. There is no rise at the bottom edge on a phone. | No menu recorded. |
| Aonnoy [m-scroll-01, m-scroll-04, m-menu] | Not re-examined. | Lenis still present [json]. The pinned "Selected work" stepper is **not pinned**: the five cases become cards in ordinary flow, each keeping its small drawn animation (the counter reads 141, 618, 1,329, 1,500 in successive frames as it passes). Boxes still draw before their content. | Ordinary flow, text only, ending on a "back to top" link. | Full-screen: the page fades out (about 0.25 s), then four numbered links fade in top to bottom about 0.1 s apart, then the outline button and theme switch. Closing is a plain cross-fade back. `shots/tf-aonnoy-m-menu.jpg` |
| Watts [m-scroll-01, m-scroll-02, m-menu] | Hero complete from the first scroll frame (headline, button, wordmark). | Native scroll, no ScrollTrigger [json]. Cards stack in one column; the scattered product pieces still drift over the "Original. Foundational. Daily." panel. | An arch-topped orange sheet comes up over the dark section; product pieces tumble across the wordmark as it lands (frame 2) and are gone a frame later; the wordmark sits at the bottom edge. | The header pill grows downward into a rounded orange sheet that fills the screen (two frames, about 0.25 s), then the link pills fade in together and the wordmark fades in at the bottom; closing shrinks the sheet back up into the pill. `shots/tf-watts-m-menu.jpg` |
| Sphere [m-scroll-01, m-menu] | Hero's rotating word is revealed by a green gradient wipe, letter by letter. | Native scroll. Same sections stacked; the fan of country cards is kept. A consent sheet covered the lower third throughout. | Not examined on mobile. | White panel slides in from the right (about 0.25 s); five links fade in top to bottom with a visible stagger (three of five in at frame 7, all by frame 8). |

Carry-over: the loader, line-mask reveals, footer wordmark and menu choreography survive on phones; pinned steppers either stay (Inversa) or are flattened into cards (Aonnoy); bottom-edge wordmark rises are dropped by one of three (Vooma).

---

## Tallies

Twelve of the fifteen sites gave usable data: Aonnoy, Vendredi, Icebug (load and CSS only), Zero (first third of the page only), Sphere, Becane, Vooma, WaxyWeb, Watts, Inversa, Lantern, Northeast Tomato. X Advertising was blocked; Shopify Editions and Santal did not finish recording (see their sections). Counts below are out of twelve unless stated.

### Easing families (sites where the family is one of the main curves)

| Family | Sites | Which |
|---|---|---|
| Custom bezier (not a textbook curve) | 8 | Aonnoy `(0.2, 0.7, 0.2, 1)`, Icebug `(.2, 0, 0, 1)`, Zero `(0.37, 0, 0.2, 1)`, Sphere `(0.5, 0, 0.15, 1)`, Vooma `(0.625, 0.05, 0, 1)`, Watts `(0, 0.99, 0.6, 0.99)`, Inversa `(1, 0, 0, 1)`, Becane `(0.25, 0.1, 0.35, 1)` |
| Expo | 5 | Aonnoy (`expo.out` x12, expo in-out curtain), Vooma (`(0.19, 1, 0.22, 1)` x5), Inversa (`expo.inOut` x5), Northeast Tomato, Watts |
| Quart (`power4`) | 5 | Vooma (`power4.out` x28), WaxyWeb (`power4.inOut`), Icebug, Inversa (named variables), Northeast Tomato |
| Overshoot (back, elastic, bounce bezier) | 5 | Watts (`back.out`), WaxyWeb (`elastic.out`), Zero `(0.34, 1.45, 0.5, 1)`, Icebug (`--ease-bounce`), Vendredi `(0.17, 0.67, 0.3, 1.33)`; plus `back.out(2)` twice in Aonnoy |
| Cubic (`power3`) | 4 | Vendredi (x345 in CSS), Inversa (`power3.inOut` x18, `.out` x12), Aonnoy, Watts (hover) |
| Quad (`power2`) | 3 | Northeast Tomato, Aonnoy, Vendredi |
| Quint | 2 | Zero `[0.22, 1, 0.36, 1]`, Becane `(0.23, 1, 0.32, 1)` |
| True spring (CSS `linear()`) | 2 | Zero, Sphere |
| Circ | 1 | Sphere (`circInOut`, once) |
| Keywords only | 1 | Lantern (`ease-out`) |

- The same exact curve on more than one site: quart out `cubic-bezier(0.165, 0.84, 0.44, 1)` on 3 (Icebug, Vooma, Inversa); the exit curve `cubic-bezier(0.4, 0, 1, 1)` on 3 (Icebug, Zero, Watts); `cubic-bezier(0.4, 0, 0.2, 1)` on 2 (Icebug, Sphere); cubic out and cubic in-out `(0.215, 0.61, 0.355, 1)` / `(0.645, 0.045, 0.355, 1)` on 2 (Vendredi, Inversa).
- Direction: things that arrive use an out curve on every site. In-out curves are kept for large surfaces that travel a long way: Aonnoy's curtain (900 ms), Inversa's panels (`power3.inOut`), Vooma and WaxyWeb (`power4.inOut`), Sphere `(0.5, 0, 0.15, 1)`. `ease: none` is the commonest value on the three GSAP sites read live (Vooma 36 of 68, Inversa x32, Northeast Tomato 12 of 17): scrubbed motion is linear and takes its feel from the scroll smoothing.
- GSAP names used above, as bezier values: `power2.out` (0.25, 0.46, 0.45, 0.94); `power3.out` (0.215, 0.61, 0.355, 1); `power4.out` (0.165, 0.84, 0.44, 1); `expo.out` (0.19, 1, 0.22, 1); `power3.inOut` (0.645, 0.045, 0.355, 1); `power4.inOut` (0.77, 0, 0.175, 1); `expo.inOut` (0.87, 0, 0.13, 1).

### Durations

| Move | Range seen | Typical | Evidence |
|---|---|---|---|
| Small: hover, colour, press | 0.12 to 0.32 s | 0.2 to 0.25 s | Lantern 0.16 to 0.2; Zero 0.12 to 0.16 in code; Vooma 0.2 and 0.25; Inversa 0.25; Icebug 0.2 to 0.32; Aonnoy, Sphere, Vendredi, Becane, Northeast Tomato 0.3. One outlier: Watts' button label at 0.6 |
| Medium: text and card reveals, menus | 0.4 to 0.8 s | 0.6 s | Vooma 0.6 x28; Vendredi 0.6 x104; Becane 0.6; Aonnoy 0.5 and 0.7; Northeast Tomato 0.65 and 0.8; Zero 0.46; Inversa 0.5; Watts 0.4 and 0.6 |
| Large: curtains, hero, full panels | 0.9 to 2 s | 1.0 to 1.2 s | Aonnoy 0.9 curtain, 1.0 to 1.1; Vooma 1.2 x19; Sphere 1.2 x33 (spring); Zero 1.0 and 1.28; Watts 1.0 and 1.6; Vendredi 1.0 and 1.2; WaxyWeb 1.5; Northeast Tomato 1.5; Inversa 1 to 2 |
| Ambient loops | 38 to 161 s a marquee loop; 1 to 2.4 s pulses | about 40 to 60 s | Northeast Tomato 38; Watts 40; Lantern 64 to 87; Aonnoy 161 |

### Stagger

- Per character or small item: 0.04 to 0.08 s (Aonnoy 0.04 to 0.08; Zero 0.06 to 0.12; Inversa 0.01 for scramble).
- Per line or list item: 0.1 s (Watts x4, Inversa x4, Vendredi 0.1, Aonnoy mobile menu about 0.1).
- Per block: 0.15 to 0.3 s (Northeast Tomato headline lines 0.15 to 0.2 [intro-fast]; Watts 0.2; Sphere 0.3 and 0.4).
- Typical: 0.06 s for small things, 0.1 s for lines, 0.2 s between blocks.

### Scroll

| Trait | Count | Which |
|---|---|---|
| Lenis | 5 | Aonnoy, Vendredi, WaxyWeb (`lerp: 0.1`, the only setting exposed), Inversa, Northeast Tomato |
| CSS `scroll-behavior: smooth` only | 4 | Zero, Sphere, Watts, Lantern |
| Native | 3 | Icebug, Vooma (smoothing is in the scrub: 0.8 and 1.8), Becane (scroll snap) |
| Page moved wholly by script | 2 | Vendredi, Inversa |
| Pinned or sticky sequence | 5 | Aonnoy (about 5 viewports), Zero, Inversa (two), Vendredi (stacked cards, side heading), Becane (stage) |
| Scroll-scrubbed motion | 7 | Aonnoy, Zero, Vooma (13 triggers), Inversa, Northeast Tomato (10 triggers), Vendredi, Becane. Scrub smoothing where readable: 0.5, 0.8, 0.8, 1.8 s and `true` |
| Split-text reveal | 5 | Aonnoy (typed characters, line masks), Vooma (words light with scroll), Inversa (line masks, scramble), Northeast Tomato (line by line), Vendredi (letters in random order) |
| Mask or clip reveal | 4 | Aonnoy (wipe band, line masks), Inversa (loader window, cut-corner pictures), Vendredi (wave-edged sheet), Sphere (wipe on the rotating word) |
| One panel covering or uncovering another | 3 | Inversa, Watts, Vendredi |
| Fixed header for the whole page | at least 5 | Inversa, Lantern, Vendredi, Watts, Vooma. Leaves and does not return: Aonnoy, Northeast Tomato |

### Pointer

- Custom cursor: 0 site-wide. One contextual label (Vendredi's "Drag" disc over a slider). Every site keeps the native cursor.
- Hover vocabulary by count:
  - Button fills or inverts (background and text swap): 6 (Sphere, Vooma, Watts, Becane, Vendredi, Lantern).
  - Background tint lightens or darkens: 3 (Zero, Vooma, Lantern).
  - Nav link opacity 0.5 to 1: 2 (Sphere, Vooma). Nav link colour change: 1 (Lantern).
  - Underline draws: 2 (Aonnoy, Watts).
  - 2 px lift: 2 (Aonnoy, Lantern).
  - Shadow deepens: 1 (Zero). Edge blur: 1 (WaxyWeb). Detail card appears behind the item: 1 (Northeast Tomato).
  - Scale on hover: 0 measured.

### Preloaders

- 4 of 12 have a counted or animated loader: Aonnoy about 2.8 s to usable, Inversa about 3.2 s, Vendredi about 6 s of counter (stretched clock), WaxyWeb about 7 s. Becane holds a dark screen for about 1.6 s. The other seven are usable between 0 and 1.7 s.
- In the two short ones (Aonnoy, Inversa) the loader is the first act of the hero: the same element that shows progress opens to reveal the page. The two long ones show a counter and then start a separate entrance.

### Menus (6 sites seen: Inversa on both sizes, Zero, Vendredi, Aonnoy mobile, Watts mobile, Sphere mobile)

- Panel from the right edge: 2 (Inversa, Sphere mobile). Card dropping under its button: 2 (Zero, Vendredi). Header pill growing into a full sheet: 1 (Watts mobile). Full-screen cross-fade: 1 (Aonnoy mobile).
- In every one the surface arrives first (0.25 to 0.6 s) and the links follow, top to bottom, staggered on 4 (Inversa, Sphere, Aonnoy, and Vendredi by scattered letters); together on Watts; not readable on Zero.

### How footers arrive (8 seen on desktop, 1 from json)

| Arrival | Count | Which |
|---|---|---|
| Ordinary flow, nothing animated | 3 | Aonnoy (wordmark fades), Sphere, Lantern |
| Giant wordmark rises from the bottom edge as the last move | 3 | Vooma (scrubbed over the last viewport), Watts, Inversa |
| Footer uncovered from beneath, or slid over the previous section as a sheet | 2 | Inversa (uncovered), Watts (sheet) |
| Bands that end on the wordmark | 1 | WaxyWeb |
| Always present as a fixed row | 1 | Becane |
| Lift and fade over the last 71 px, scrub 0.5 | 1 | Northeast Tomato [json only] |

- A full-width wordmark is the last thing on the page on 6 of 8 (Aonnoy, Vooma, WaxyWeb, Watts, Inversa, Lantern).
- Not seen: Zero, Vendredi, Icebug.

---

## Proposed motion specification for Greenline Bond

Drawn from the tallies above and nothing else. Where a value is a choice between observed options, the count behind it is given.

### Easing curves

| Name | Value | Use | Basis |
|---|---|---|---|
| `easeOut` (default) | `cubic-bezier(0.165, 0.84, 0.44, 1)` | Every entrance: text, cards, images, menu links | Quart out; the one curve found verbatim on 3 sites; quart and expo families lead with 5 sites each |
| `easeOutStrong` | `cubic-bezier(0.19, 1, 0.22, 1)` | Headline lines and the footer wordmark only | Expo out; verbatim on Vooma, `expo.out` x12 on Aonnoy |
| `easeInOut` | `cubic-bezier(0.77, 0, 0.175, 1)` | Large surfaces that travel: loader hand-over, menu panel, section sheets | Quart in-out; in-out is reserved for big surfaces on 5 sites |
| `easeIn` (exit) | `cubic-bezier(0.4, 0, 1, 1)` | Things leaving | Verbatim on 3 sites |
| `easeUi` | `cubic-bezier(0.4, 0, 0.2, 1)` | Hover and colour changes | Verbatim on 2 sites; hover curves are otherwise plain |
| `press` (overshoot) | `cubic-bezier(0.34, 1.56, 0.64, 1)` | One signature use only: the moment two things meet and seat | Overshoot on 5 sites, always as an accent, never the default |
| Scrubbed motion | `linear` | Anything tied to scroll | `none` is the top ease on all three GSAP sites read live |

No spring as a default: 2 of 12 use one. If Motion's spring is wanted for the `press` moment, keep it to that single use.

### Duration scale

| Token | Value | Use | Basis |
|---|---|---|---|
| `fast` | 0.2 s | Hover, colour, focus | Small moves cluster at 0.2 to 0.25 |
| `base` | 0.3 s | State changes: tabs, accordions, cross-fades | Vendredi's two-speed rule; 0.3 on 6 sites |
| `reveal` | 0.6 s | Text and card entrances, menu links | Medium moves: 0.6 on Vooma, Vendredi, Becane |
| `surface` | 0.9 s | Menu panel, sheets, loader hand-over | Aonnoy curtain 0.9; large moves run 0.9 to 1.2 |
| `hero` | 1.2 s | Hero image, footer wordmark | Large moves: 1.0 to 1.2 typical |

Nothing that plays on its own runs longer than 1.2 s. Longer figures in the tallies (1.5 to 3 s) belong to scrubbed timelines.

### Stagger

- 0.06 s between characters or small items; 0.1 s between lines and list items; 0.2 s between blocks (headline, then paragraph, then button).
- Cap any one staggered group at about 0.6 s from first to last, the span seen in Inversa's menu and Northeast Tomato's headline.

### Lenis

- `lerp: 0.1`, `smoothWheel: true`, touch left native. Basis: Lenis on 5 of 12, the only exposed setting is 0.1; four of the five phone recordings report native scroll positions.
- Scroll-linked values get their own smoothing of about 0.6 s (observed 0.5, 0.8, 0.8, 1.8); in Motion, a spring on the scroll progress tuned to settle in that time.
- No scroll snap (1 of 12) and no script-moved page (2 of 12; both broke the recorder's scroll and one never reached its footer).

### Reveal patterns

1. **Headline: line-mask rise.** Each line rises from behind its own clip, `reveal` duration, `easeOutStrong`, 0.1 s apart. (Split text on 5; line masks on Aonnoy and Inversa.)
2. **Body and cards: short fade and rise.** Opacity 0 to 1 with a rise of a few pixels, `reveal`, `easeOut`, after the heading by 0.2 s. (Northeast Tomato, Zero, Sphere.)
3. **Images: clip window.** The picture is uncovered by a growing clip while it moves a little more slowly than its frame. (Mask reveals on 4.)
4. **Sections: one sheet over another.** The next section slides up over the previous one, which holds still. (3 sites.)
5. **Loader, if any: under 2 s, first visit only, and it must become the hero.** A single line that opens into the hero image. (The two liked loaders are 2.8 and 3.2 s and both hand over this way; the two long ones are 6 to 7 s; 7 of 12 have none.)
6. **Menu: surface first, then links.** Panel in `surface` with `easeInOut`, links by line-mask rise 0.1 s apart. (Surface first on all 6 menus seen; staggered links on 4.)
7. **Footer: wordmark rise.** The footer is uncovered from beneath the last section and the full-width wordmark rises from the bottom edge as the final move. Flat fallback on phones and under reduced motion. (Wordmark last on 6 of 8; rise on 3; one of three drops it on mobile.)
8. **Hover:** buttons fill or invert in `fast` (6 sites); primary button may lift 2 px (2); nav links underline or go from 0.5 to full opacity (2 each). Native cursor (12 of 12). No scale on hover (0).

### Scroll-scrubbed or played once

| Scrubbed (tied to scroll, linear, smoothed) | Played once on entering view |
|---|---|
| Parallax of pictures inside their frames, a few percent | Headline and body reveals |
| Progress rules and counters of position | Card and list entrances |
| The one pinned sequence | Number count-ups |
| Section sheets covering each other | Loader and its hand-over |
| The footer wordmark rise, over the last viewport | Menu open and close |
| A drawn line joining two points | Hover and press |

Rules:
- Text is never scrubbed into legibility except as a deliberate single effect (1 site lights words with scroll); reveals play once and do not replay on scrolling back.
- At most one pinned sequence on the home page, no longer than about three viewports, and it becomes ordinary stacked cards on phones. (Pinning on 5 of 12, usually once; Aonnoy's runs five viewports and is unpinned on mobile.)
- Under `prefers-reduced-motion`: no Lenis, no pinning, no scrub; reveals become 0.2 s fades.
