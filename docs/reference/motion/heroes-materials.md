# Motion study: heroes and materials references

Fifteen reference sites recorded with `scripts/research/motion.mjs` (headless Chrome, 1440 wide desktop, plus five mobile passes). Every statement below is tagged with its source:

- **[F: name]** = I looked at that filmstrip. Files live in `raw/<slug>/<slug>-<name>.jpg`; the ones cited under "What to borrow" are copied to `shots/hm-<slug>-<name>.jpg`.
- **[J]** = a value read from `raw/<slug>/<slug>-motion.json`.

References are for motion patterns only. No images, video, copy or fonts are to be taken from them.

## How to read the timings (limits of the recordings)

- Filmstrip resolution: `intro-fast` is 10 frames a second for the first 2.4 s; `intro` is 2.5 frames a second for 9.6 s (one tile = 0.4 s); `scroll-NN` is 2 frames a second; `menu` is 8 frames a second. A time read from `intro` is good to about +/-0.4 s.
- The machine was under heavy load from other recordings and has no GPU in headless mode. WebGL sites (Active Hop, Q Industrial, Arclin, OneTech) ran slow, so their wall-clock times are upper bounds. Durations and easings quoted from motion.json are the authored values and are not affected.
- The recorder scrolls at a constant 900 px per second with the wheel. Anything that only reacts to a real pointer move (magnetic buttons, cursor followers) may not fire. No site reported a custom cursor element [J: `cursor.custom` empty on all 15]; treat that as "none detected", not proof.
- Menus were captured properly on three sites only (Thread desktop, Dinesen desktop mega-menu, Chesapeake mobile, plus Arclin mobile). Elsewhere the recorder found no menu button at desktop width or clicked something else.
- More Nutrition and Royal Beverage produced no video on the first run (zero frames from the screencast). Both recorded cleanly on a second run and are covered in full.
- Dinesen's scroll pass did not travel: the page stayed within the first ~250 px [F: scroll-01; J: `scroll-ended y: 0`]. Its scroll behaviour is not described.
- Active Hop took 11 minutes to record; the scroll sheets cover only the first 72 s of a 580 s pass. Its order of events is reliable, its seconds are not.

---

## 1. Arclin — https://www.arclin.com/

**Load sequence.** No preloader. The hero (orange-to-black gradient, serif headline, 3D object) is painted in the first frame [F: intro-fast]. The header is absent at rest and only appears once scrolling begins [F: intro, scroll-01]. Time to usable: under 0.5 s.

**Scroll behaviour.** Native scroll, no Lenis [J: `lenis` absent, `scrollBehavior: auto`]. GSAP 3.15 with 29 ScrollTriggers, 2 pinned, 11 scrubbed, scrub values 1, true, 0.8, 1.2 and 4 [J]. The hero is pinned for 2689 px while a 3D sequence is scrubbed: loose spheres gather into a cluster, fuse into a blob, and resolve into two interlocking pieces, an orange one seating into a grey one [F: scroll-01]. A second pin of 2449 px holds a diagonally clipped image beside a serif heading while three progress ticks step through three slides [F: scroll-02, scroll-03; J: pin lengths]. Headings reveal by character with a short stagger [F: scroll-03; J: stagger 0.03 and 0.06]. Everything outside the two pins plays once on entry.

**Pointer.** CTA changes colour, background and border over 0.3 s with `cubic-bezier(0.455, 0.03, 0.515, 0.955)` [J: hovers]. The header "Get started" fills orange with a left-to-right wipe [F: hover]. No custom cursor.

**Menu.** Desktop: none recorded. Mobile: a full-height panel slides in from the right in roughly 0.4 s, hamburger morphs to a cross, rows are plain accordions with plus signs [F: arclin-m menu].

**The numbers** [J]. GSAP eases in use: `none` x14 (scrubbed tweens), `expo` x11, `quad.inOut`. In the bundle: `circ.inOut` x21, `expo.inOut` x3. CSS: `cubic-bezier(0.455, 0.03, 0.515, 0.955)` x19. Durations: 0.3 s x11 and CSS 0.3 s x36, 0.2 s x16 (small); 0.5 s; 1.0 and 1.2 s x4 (large). Staggers 0.03, 0.06, 0.2.

**Feel.** *Deliberate*: two long pins make you stay with one idea each. *Mechanical*: pieces seat into each other, nothing bounces. *Quiet*: outside the pins almost nothing moves. *Weighty*: `circ.inOut` and `expo` give slow starts and hard, sure stops.

**Mobile.** Both pins are gone [J: arclin-m `pinned 0, scrubbed 1`]; the hero shows the finished interlocked piece as a still, and the category cards fill with orange one after another as they pass the middle of the screen [F: arclin-m scroll-01].

**What to borrow.**
1. *Scrubbed assembly as the hero.* Scroll drives parts into one joined object, then releases. This is the bond story told without a word. `shots/hm-arclin-scroll-01.jpg`
2. *Phone fallback: finished state plus a passing colour fill.* On a phone show the joined result and let cards "cure" (fill with colour) as they reach centre. `shots/hm-arclin-m-scroll-01.jpg`

---

## 2. More Nutrition — https://more-nutrition.webflow.io/

**Load sequence.** Plain green screen with a small spinner bottom-right until about 5.2 s; the wordmark then builds from separate letter pieces (stem of the M, then bowl shapes) between 5.2 and 6.0 s; the hero bento (tin, stat bubbles, headline) is up at 6.4 s and settled by 6.8 s [F: intro]. Time to usable: about 6.5 s. `window-load` fired at 1.8 s [J], so the wait is a designed hold, not network.

**Scroll behaviour.** Lenis [J: present; lerp hint 0.18 in bundle]. 19 ScrollTriggers, none pinned, 5 scrubbed with scrub `true` and `0.7` [J]. A curved dark-green band with text set on an arc sweeps up to hand the hero over to the next section, and its text slides along the arc with scroll [F: scroll-01; J: marquee scrub 99-1441 px]. Tilted photo cards overlap and reshuffle as you pass [F: scroll-01]. Then a long scrubbed image sequence (about 5900 px) of the tin turning and standing upright, held in view while benefit cards arrive alternately from right and left and a white line draws itself behind [F: scroll-02, scroll-04; J: `sequence-scroll-wrap` scrub]. Header scrolls away.

**Pointer.** Pill buttons squash on hover: outer scale 0.945 x 0.915 with the label counter-scaled 1.058 x 1.093, on a spring curve [J: hovers]. No custom cursor.

**Menu.** Not present at desktop width.

**The numbers** [J]. CSS variables: `--default-ease: cubic-bezier(.72,.17,.17,1)`, `--smooth-ease: cubic-bezier(.32,.72,0,1)`, `--bouncy-ease: cubic-bezier(.34,1.42,.64,1)`, and a `linear()` spring as `--elastic-ease-out`. Transitions 0.725 s x30, 0.75 s, 0.15 s. GSAP: `power1.inOut` x5, `sine.inOut`, `elastic.out(1,0.4)`; durations 1, 1.5, 3.55 s; stagger 0.039 x7.

**Feel.** *Bouncy*: buttons squash, cards land with overshoot. *Playful*: tilted photos, wiggling doodles (800 ms loop). *Guided*: the product stays on screen and the copy comes to it. *Slow to start*: five seconds of spinner.

**What to borrow.**
1. *Product held in place while claims arrive from alternating sides.* For a cartridge or tape: the object stays, each property docks beside it. `shots/hm-more-nutrition-scroll-02.jpg`
2. *Wordmark assembling from its parts on load* (in under a second, not after five). `shots/hm-more-nutrition-intro.jpg`

---

## 3. Royal Beverage — https://royalbev.com/

**Load sequence.** Blank paper-coloured screen to 1.2 s; a large red counter appears at 1.6 s and runs 0, 24, 54, 60, 65, 68, 78, 85, 95, 99, 100 by about 5.2 s (fast start, slow finish); holds on 100 to 6.8 s; counter blurs out and the hero glass blurs in 7.2-7.6 s; headline letters and header arrive 8.0-9.2 s [F: intro, recorded with `--load 13000`]. Time to usable: about 8.5 s. `window-load` was at 2.2 s [J], so this is also a designed wait.

**Scroll behaviour.** Lenis with lerp 0.1 [J]; SplitText [J: `splitTextHint 121`]. The header collapses into a single round red menu button fixed top-left once you leave the hero [F: scroll-01]. Section headings reveal letter by letter from blur ("OUR PRODUCTS" half blurred mid-reveal) [F: scroll-01, scroll-02]. Cans rise and fan out from behind one another as their section enters [F: scroll-01]. Sections hand over with a wavy liquid edge: the red section rises with a moving wave line as its top border and leaves the same way [F: scroll-01, scroll-02]. News cards arrive as a fanned hand of three [F: scroll-02]. Reveals play once; no pin was detected.

**Pointer.** Nav links scale to 1.1125 and sharpen from a slight blur over 0.3 s [J: hovers]. No custom cursor.

**Menu.** Not opened by the recorder.

**The numbers** [J]. CSS `cubic-bezier(0.16, 1, 0.3, 1)` x10 (expo out), also `(0.23, 1, 0.32, 1)`; GSAP `expo`, `power4`. Durations 0.3 s x21, 0.5 s x9, 0.4, 0.75; JS 1.0 s x7, 0.5 s x5. Staggers 0.045 and 0.075.

**Feel.** *Fizzy*: liquid wave edges and splashes. *Punchy*: expo-out everywhere, things snap in and settle. *Theatrical*: a seven-second counter before anything shows. *Soft-focus*: blur is the standard way in and out.

**What to borrow.**
1. *A liquid edge as the section hand-over.* For adhesive: a bead or spread line that leads the next section in. `shots/hm-royal-beverage-scroll-01.jpg`
2. *Counter that decelerates into 100* (if a loader is used at all, and far shorter). `shots/hm-royal-beverage-intro.jpg`

---

## 4. Brant — https://brant-paints.webflow.io/

**Load sequence.** No preloader. 0-0.2 s a beige flash with the headline in a fallback font; at 0.3 s the full dark hero with liquid video is there [F: intro-fast]. Time to usable: 0.3 s.

**Scroll behaviour.** Lenis [J]. 11 ScrollTriggers, none pinned, 1 scrubbed (`true`); 7 CSS sticky elements [J]. Header scrolls away. Headings reveal word by word [F: scroll-01; J: `splitTextHint 184`]. The "Solutions" block is the centrepiece: a brown card sticks in the middle of the screen while three full-bleed photographs scroll past underneath, and the card's text and counter swap 1/3, 2/3, 3/3 as each photo takes over [F: scroll-01, scroll-02]. Product tins rise into place with a scrubbed offset over about 450 px [J; F: scroll-02]. One image has mild parallax.

**Pointer.** Red button darkens `rgb(212,38,51)` to `rgb(186,33,45)` and its arrow turns to the diagonal [J: hovers; F: hover]. No custom cursor.

**Menu.** Not recorded.

**The numbers** [J]. CSS 0.4 s x28, 0.45 s x8, `cubic-bezier(0.165, 0.84, 0.44, 1)` (quart out). Webflow interactions 500 ms x78 and 600 ms x53.

**Feel.** *Steady*: one card holds still while the world moves behind it. *Plain*: no loader, no cursor tricks. *Even*: nearly everything is 0.4-0.6 s. *Grounded*: movement is vertical only.

**Mobile.** The sticky card survives intact and works well: card centred, photos pass behind, counter steps 1/3 to 3/3 [F: brant-m scroll-01; J: brant-m `stickyElements 6`, Lenis still present].

**What to borrow.**
1. *A fixed card over a moving stack of application photos.* The thing that holds stays put; substrates change behind it. Works unchanged on a phone and needs only CSS sticky. `shots/hm-brant-scroll-01.jpg`, `shots/hm-brant-m-scroll-01.jpg`

---

## 5. OneTech — https://onetech-tools.com/

**Load sequence.** No preloader; headline and nav are in the first frame [F: intro-fast]. The 3D spray gun did not appear until about 8.4 s, the moment scrolling began, which is probably a headless rendering delay rather than the design [F: intro].

**Scroll behaviour.** Lenis [J]. The spray gun is sticky: the hero text scrolls away, the gun stays, turns, and releases a gold particle mist tied to scroll as the next heading arrives; a yellow rounded panel then slides up over it like a card [F: scroll-01]. "Core Business Areas" lines go from dim to bright as you scroll through them [F: scroll-02; J: ScrollTrigger scrub `true` on the heading over 614 px, words `opacity`, `power1.out`, 1 s]. Header scrolls away. Two marquees run at 25 s and 28 s linear [J].

**Pointer.** Filled yellow button inverts to outline and the outline one fills, 0.45 s [J: hovers; F: hover]. No custom cursor.

**Menu.** Not recorded.

**The numbers** [J]. CSS 0.45 s x17, 0.4 s, `cubic-bezier(0.165, 0.84, 0.44, 1)` (quart out). Webflow 500/600 ms. GSAP `power1.out`, 1 s.

**Feel.** *Tool-like*: the product itself performs. *Smooth*: Lenis plus quart-out. *Tidy*: one effect per section. *Confident*: big type that simply lights up.

**What to borrow.**
1. *The applicator stays and does its job as you scroll.* A sticky gun or nozzle that lays a bead by scroll progress. `shots/hm-onetech-scroll-01.jpg`
2. *Text that brightens word by word with scroll*, for a single statement about bond strength.

---

## 6. Yucca — https://yucca.co.za/

**Load sequence.** Dark green preloader. Logo rises from behind a mask 0.8-1.4 s; a product thumbnail grows from a dot at about 2.0 s and swaps through four products roughly every 0.4 s until 4.0 s; overlay fades; hero headline rises line by line from masks; done at about 5.2 s [F: intro-fast, intro].

**Scroll behaviour.** Lenis, Barba page transitions, SplitText [J: `splitTextHint 255`]. Header scrolls away while the announcement bar sticks [F: scroll-01]. A floating product tray sits behind a two-row marquee moving in opposite directions [F: scroll-01]. Frosted glass cards: the active one expands and the background photograph crossfades to match [F: scroll-02]. Ruled lists with hairlines; a marquee call-to-action band near the foot [F: scroll-03]. All reveals play once.

**Pointer.** Nav labels roll (the text slides up and a copy follows) over 0.6 s with `var(--ease)`; cards go from `rgba(255,255,255,.25)` to solid cream; login dropdown fades in [J: hovers; F: hover]. No custom cursor.

**Menu.** The recorder's click landed on the announcement close button, so no menu was seen [F: menu].

**The numbers** [J]. `--ease: cubic-bezier(0.22, 1, 0.36, 1)` (quint out). GSAP `power3.out` x28, `power3.inOut` x12, `power2.inOut` x9. Durations 1.2 s x13, 0.8 s x10, 1.6 s x10, 0.4 s. Staggers 0.08 x4, 0.05 x4. CSS 0.4 s x50, 0.6 s x47; images fade over 800 ms.

**Feel.** *Soft*: long quint-out tails, 1.2-1.6 s. *Layered*: glass over photo over marquee. *Polite*: one masked rise per line, never more. *Unhurried*: a four-second loader.

**Mobile.** Lenis stays on; glass cards stack vertically; the two-row marquee is kept; nothing is sticky [F: yucca-m scroll-01; J].

**What to borrow.**
1. *Masked line rise as the house text reveal* (line slides up from behind its own baseline, 0.05-0.08 s between lines). `shots/hm-yucca-intro.jpg`
2. *Loader that cycles the product range in one small window* — only if a loader is wanted; four products in two seconds.

---

## 7. Active Hop — https://www.active-hop.com/

**Load sequence.** Frosted background; a tiny typed "LOADING" with a blinking block cursor (500 ms blink [J]); a blurred bottle fades in; the text backspaces; the frame gains rounded corners; wordmark and bottle sharpen; the nav pill opens horizontally [F: intro-fast, intro]. Order is reliable, seconds are not (software WebGL).

**Scroll behaviour.** Lenis [J]. A 3D bottle is pinned; the scene's frame morphs rectangle, rounded rectangle, pill, circle as you go; three rows of giant marquee words run behind the bottle in alternating directions (50 s linear [J]); the nav pill stays fixed at screen centre; a typed breadcrumb label changes per section [F: scroll-01, scroll-02, scroll-04, scroll-06].

**Pointer.** Opacity 1 to 0.6 over 0.2 s ease-in-out [J: hovers].

**Menu.** Not recorded.

**The numbers** [J]. `power2.inOut` x6, `power2.out`, `back.out(1.7)`. Durations 0.3 s x10, 0.4, 0.8. Staggers 0.1, 0.2, 0.25.

**Feel.** *Techy*: typed labels and a block cursor. *Immersive*: one WebGL stage for the whole page. *Heavy*: took minutes to render without a GPU. *Stagey*: the frame itself is the animation.

**What to borrow.**
1. *The frame changes shape around a fixed product* (rectangle to pill to circle). A lighter CSS version: one `clip-path`/border-radius scrubbed over a pinned product. `shots/hm-active-hop-scroll-01.jpg`. Do not borrow the WebGL stage; it is the slowest thing in the set.

---

## 8. Mesh Architects — https://www.mesharchitects.co.uk/

**Load sequence.** Orange screen; a three-digit odometer counter bottom-right rolls 000 to 100 between 0.8 and about 2.4 s; holds to 3.2 s; overlay fades by 4.0 s; first hero slideshow wipe at about 6.8 s [F: intro-fast, intro].

**Scroll behaviour.** Lenis plus Webflow interactions [J]. Header scrolls away. A round "LET'S TALK" badge stays fixed and rotates with scroll position [F: scroll-01]. The client list fades in a line at a time [F: scroll-02]. The page stopped at y 4767 of 7605 [J], so the lower third was not seen.

**Pointer.** Project cards scale 1.05 with a coloured frame; `mix-blend-mode: difference` in use; a dark-mode toggle [J; F: hover].

**Menu.** Not captured.

**The numbers** [J]. Webflow 500 ms x135, 300 ms x71, 200 ms. CSS `cubic-bezier(0.25, 0.46, 0.45, 0.94)` x5 (quad out); 0.2 s x19, 0.4 s x8.

**Feel.** *Friendly*: round badge, warm flat colour. *Brisk*: 200-500 ms throughout. *Simple*: fades and one scale. *Bold*: a full-colour loader screen.

**Mobile.** The rotating badge becomes a full-width "LET'S TALK - GET IN TOUCH" bar fixed to the bottom edge; content is a plain single column with fade-ins [F: mesh-m scroll-01].

**What to borrow.**
1. *Odometer counter, digits rolling in their own columns, done in about 1.6 s.* `shots/hm-mesh-intro-fast.jpg`
2. *Fixed contact control: rotating badge on desktop, full-width bar on phone.*

---

## 9. Chesapeake Plywood — https://chesapeakeplywood.com/

**Load sequence.** Dark green screen, logo centred, "LOADING" above and a 000% to 100% counter below, complete by about 2.8 s; the overlay lifts upward as a curtain at about 3.0 s; hero video shows; the headline sharpens from blur and is crisp at 4.0 s [F: intro-fast, intro]. Time to usable: about 4 s.

**Scroll behaviour.** No Lenis; CSS `scroll-behavior: smooth` [J]. 40 ScrollTriggers, none pinned, none scrubbed: everything plays once [J]. The header is fixed and always visible. Reveals are blur plus opacity plus a small rise, 700 ms `cubic-bezier(0.215, 0.61, 0.355, 1)` after a 300 ms delay; images take 1200 ms `cubic-bezier(0.165, 0.84, 0.44, 1)` after 1000 ms; headings come a line at a time; hairlines draw across with `scaleX` in 500 ms ease-out [J; F: scroll-01, scroll-02]. A horizontal accordion with vertical labels opens panel by panel [F: scroll-02].

**Pointer.** No computed-style change was captured on hover.

**Menu.** Mobile: full-screen green overlay fades in over roughly 0.25 s, links then fade in top to bottom over about 0.4 s, hamburger becomes a cross; on close the links go first and the overlay fades over about 0.75 s [F: chesapeake-m menu].

**The numbers** [J]. CSS `cubic-bezier(0.76, 0, 0.24, 1)` x213 (quart in-out), 0.5 s x86, 0.3 s x67. Staggers 0.12 and 0.4.

**Feel.** *Composed*: nothing is tied to the wheel, each block plays once and rests. *Crafted*: drawn hairlines and line-by-line headings. *Hazy then sharp*: blur-in is the signature. *Formal*: counter, curtain, then content.

**Mobile.** Same counter loader (0.4-2.8 s) and blur-in reveals; 39 triggers, still none scrubbed [F: chesapeake-m intro; J].

**What to borrow.**
1. *Counter then curtain lift, total about 3 s, straight into a blur-to-sharp headline.* `shots/hm-chesapeake-intro.jpg`
2. *Hairlines that draw themselves before the text above them arrives* (500 ms `scaleX`), reading as a bead being laid. Mobile menu timing: `shots/hm-chesapeake-m-menu.jpg`

---

## 10. Thread — https://www.madebythread.com/

**Load sequence.** No preloader. Blurred placeholder sharpens at 0.1 s; headline fades in word by word 0.4-1.2 s; the hero slide changes with a horizontal wipe at about 6.4 s [F: intro-fast, intro]. Time to usable: about 1.2 s.

**Scroll behaviour.** Native scroll, no Lenis [J]. Logo and a "MENU" chip stay fixed. A stack of giant words (five service names) where the word at the reading line turns black as you scroll and the image and paragraph beside it swap to match [F: scroll-01]. Giant wordmark in the footer.

**Pointer.** Arrow button background goes from 10% to 30% black [J: hovers].

**Menu.** A frosted panel grows out of the chip in the top-right corner over about 0.6-0.9 s; links fade in one after another; the chip label changes to CLOSE [F: menu].

**The numbers** [J]. JS beziers `[0.76, 0, 0.24, 1]` x4 (quart in-out), `[0.25, 0.1, 0.35, 1]`, `[0.4, 0, 0.1, 1]`. Durations 0.3 s x6, 0.8 s x3, 0.7 s. Staggers 0.06, 0.15, 0.2. Five spring hints.

**Feel.** *Editorial*: giant type does the moving. *Direct*: native scroll, no loader. *Smooth-cornered*: the menu grows from where you clicked. *Measured*: 0.7-0.8 s on the big moves.

**What to borrow.**
1. *Menu panel that grows from its own button*, so the control and the panel are visibly one piece. `shots/hm-thread-menu.jpg`
2. *A list of big words where the active one darkens and its picture swaps* — for product families or substrates.

---

## 11. Afterwork Industries — https://www.madeafterwork.com/

**Load sequence.** White page with header for about 1.0 s; a grey panel and the product fade in 1.0-1.6 s (opacity, 400 ms linear [J]); the product arrives as an exploded view, cap held above the base on its rod, and then assembles: the cap lowers onto the base between about 2.4 and 3.6 s and the whole thing turns slowly [F: intro-fast, intro]. Time to usable: about 1.6 s.

**Scroll behaviour.** Framer site, native scroll, page only 2657 px tall [J]. Rounded panel tiles; blurred "locked" product tiles [F: scroll-01]. Nothing scrubbed.

**Pointer / Menu.** Nothing recorded [J: hover phase empty].

**The numbers** [J]. JS beziers `[0.44, 0, 0.56, 1]` x8 (gentle in-out). Durations 0.4 s x15, 0.2 s x6, 1 s x5, 2 s x3. Stagger 0.12. 24 spring hints (Framer default springs).

**Feel.** *Precise*: one object, one move. *Calm*: a slow turn and nothing else. *Short*: three screens of page. *Engineered*: exploded view to assembled.

**What to borrow.**
1. *Exploded product that assembles itself once on load, about 1.2 s, then rests.* The clearest "coming together and holding" in the whole set, and it needs no scroll. `shots/hm-afterwork-intro.jpg`

---

## 12. Dinesen — https://dinesen.com/en-gb

**Load sequence.** No preloader. A dark aubergine screen with header and a small centred serif line for about 0.6 s; at 0.6-0.8 s the full-bleed forest photograph replaces the dark ground in a single cut-like fade and the line becomes bolder [F: intro-fast, intro]. Time to usable: under 1 s.

**Scroll behaviour.** Not captured: the recorder's wheel scroll did not travel past the first ~250 px [F: scroll-01; J: `scroll-ended y: 0`]. From the JSON only: native scroll, one sticky element, scroll snap present, `multiply` blend mode; images zoom with `--img-zoom-duration: 1.2s` and `--img-zoom-ease: cubic-bezier(.22,1,.36,1)` [J].

**Pointer.** Hovering "Products" drops a cream mega-menu from under the header with a two-level list and a wood-grain swatch; it retracts upward in about 0.4 s [F: menu]. Nav hovers showed no style change [J].

**Menu.** As above: panel height opens downward, pushes nothing, covers the top third of the hero [F: menu].

**The numbers** [J]. CSS `cubic-bezier(0.2, 0.7, 0.2, 1)` x5, `(0.22, 1, 0.36, 1)` x2, `(0.4, 0, 0.2, 1)` x2. Running during load: opacity 1200 ms `ease` x9, image scale 1400 ms `cubic-bezier(0.22, 1, 0.36, 1)` x5. Transitions 0.3 s x6, 0.7 s x4, 0.15 s, 1.2 s, 1.4 s.

**Feel.** *Still*: one photograph, one line of type. *Slow*: 1.2-1.4 s on images. *Restrained*: no split text, no loader. *Material*: a wood swatch is the only decoration in the menu.

**What to borrow.**
1. *Slow image settle: scale from slightly large to rest over 1.2-1.4 s on quint-out* for application photography. *Mega-menu with a material swatch* per category. `shots/hm-dinesen-menu.jpg`

---

## 13. Q Industrial — https://www.q-industrial.com/en-de

**Load sequence.** No preloader. Black screen, two words set far apart, header; red CTA and logo in by 0.3 s [F: intro-fast]. The 3D red ring between the words appeared at about 3.2 s and turns continuously (late arrival likely software WebGL) [F: intro]. Time to usable: about 0.3 s.

**Scroll behaviour.** Lenis in the bundle [J: libs]; GSAP 3.8 with no ScrollTriggers found [J]. The ring is fixed to the viewport and keeps turning through the first three sections, passing in front of and behind the headline as it goes, then leaves; it returns small in the footer [F: scroll-01, scroll-02]. Header scrolls away. Sections change by plain colour blocks: black, sunset photo, black, light grey card with rounded corners sliding up [F: scroll-01]. Lists are ruled rows with icons.

**Pointer.** Red CTA empties to outline on hover (`rgb(202,0,0)` to transparent) and refills on leave [J: hovers; F: hover].

**Menu.** None at desktop width.

**The numbers** [J]. CSS `cubic-bezier(0, 0, 0.2, 1)` x315, `(0.4, 0, 1, 1)` x298, `(0.05, 0, 0, 1)` x177, `(0.4, 0, 0.2, 1)` x82 (a large share of these counts come from an embedded video player's stylesheet). Durations 0.1 s x235, 0.25 s x146, 0.2 s x124, 0.3 s x37, 0.5 s x33. JS 500 ms x179, 400 ms x71. `power3`.

**Feel.** *Dark*: black ground, one red. *Industrial*: one hard object turning. *Sparse*: almost no reveal animation. *Constant*: the ring is the only thing that never stops.

**What to borrow.**
1. *One brand object that follows you down the page*, weaving in front of and behind headings (a tape roll or a bead). `shots/hm-q-industrial-scroll-01.jpg`

---

## 14. Backdrop — https://www.backdrophome.com/

**Load sequence.** No preloader. White page with nav and a huge repeated wordmark along the top edge and down the right edge by 0.1 s; photographs and text block pop in together at about 1.5 s with no transition [F: intro-fast]. (Document load was slow here: `dom-content-loaded` 7.7 s [J].)

**Scroll behaviour.** Native scroll, no animation library detected [J]. On first scroll the giant wordmark frame collapses to a small stacked logo fixed top-right, and the nav scrolls away [F: intro, scroll-01]. After that the page is a hard-edged grid of photo and text blocks with no reveals [F: scroll-01]. Three sticky elements [J].

**Pointer.** Nav links invert instantly: black text to white on a black block, 0.1 s ease-in-out [J: hovers; F: hover]. Buttons showed no captured change.

**Menu.** None at desktop width.

**The numbers** [J]. CSS `cubic-bezier(0.215, 0.61, 0.355, 1)` x28 (cubic out), plus animate.css keyframes that are not used on the home page. Transitions 0.3 s x34, 0.2 s x16, 0.4 s x10, 0.1 s.

**Feel.** *Blunt*: things are simply there. *Graphic*: the logo is the only mover. *Fast*: 0.1 s hovers. *Shop-like*: built to browse, not to watch.

**What to borrow.**
1. *An oversized wordmark that frames the hero and shrinks to the corner logo on first scroll.* One move, tied to the first 100 px. `shots/hm-backdrop-intro.jpg`

---

## 15. COAT — https://coatpaints.com/

**Load sequence.** No preloader. Header, hero video still, headline and two buttons are all present in the first frame; the hero video starts playing at about 6 s and cuts between shots [F: intro-fast, intro]. Time to usable: immediate.

**Scroll behaviour.** Native scroll; no GSAP or Lenis [J]. Header scrolls away with the page. Content is a calm grid: colour family tiles, a swatch panel over a landscape photograph, collection cards, a review carousel with a 5 s linear progress bar, split image/text rows [F: scroll-01, scroll-02; J: `coat-reviews-carousel-progress` 5000 ms]. No scroll reveals were visible; blocks are simply in place.

**Pointer.** Buttons invert: cream to charcoal with text flipping the other way, and the ghost button fills cream [J: hovers; F: hover].

**Menu.** Hovering "Paint" opens a full-width cream mega-menu in five columns with colour dots beside each colour name; it appears within one frame (about 0.15 s) and dims and blurs the page beneath [F: menu].

**The numbers** [J]. CSS `cubic-bezier(0.4, 0, 0.2, 1)` x15, `(0.25, 0.46, 0.45, 0.94)` x8 (quad out), one mild overshoot `(0.34, 1.15, 0.64, 1)`. Transitions 0.3 s x38, 0.2 s x14, 0.5 s x8, 0.15 s.

**Feel.** *Calm*: no entrance effects. *Clean*: instant menus. *Domestic*: video does the emotional work, the interface stays out of the way. *Trustworthy*: nothing surprises.

**What to borrow.**
1. *Page beneath dims and blurs while the menu is open*, and colour dots in the menu itself. `shots/hm-coat-menu.jpg`; grid pacing reference `shots/hm-coat-scroll-01.jpg`

---

## Tallies across the 15 sites

Counted from motion.json values and the filmstrips above. A site can count in more than one easing family.

### Easing families (sites where the family is among the most-used curves)

| Family | Sites | Which |
|---|---|---|
| Quad (power1/2, `0.25,0.46,0.45,0.94`, `0.455,0.03,0.515,0.955`) | 5 | Arclin (CSS), More Nutrition, Active Hop, Mesh, COAT |
| Quart (`0.165,0.84,0.44,1` out; `0.76,0,0.24,1` in-out) | 4 | Brant, OneTech, Chesapeake, Thread |
| Cubic (power3, `0.215,0.61,0.355,1`) | 4 | Yucca, Chesapeake, Backdrop, Q Industrial |
| Material standard (`0.4,0,0.2,1`, `0,0,0.2,1`) | 4 | Dinesen, Q Industrial, Backdrop, COAT |
| Other custom bezier | 4 | More Nutrition (`.72,.17,.17,1`, `.32,.72,0,1`), Dinesen (`0.2,0.7,0.2,1`), Afterwork (`0.44,0,0.56,1`), Q Industrial (`0.05,0,0,1`) |
| Spring / back / elastic | 5 | More Nutrition (linear() spring, elastic, back 1.42), Active Hop (`back.out(1.7)`), Thread (5 spring hints), Afterwork (24 spring hints), COAT (one back 1.15) |
| Quint (`0.22,1,0.36,1`) | 2 | Yucca, Dinesen |
| Expo (`0.16,1,0.3,1`, `expo`) | 2 | Arclin, Royal Beverage |
| Circ | 1 | Arclin (`circ.inOut` x21) |

Direction: an *out* curve dominates on 8 sites (Royal, Brant, OneTech, Yucca, Mesh, Dinesen, Backdrop, Q Industrial); an *in-out* curve dominates on 6 (Arclin, More Nutrition, Active Hop, Chesapeake, Thread, Afterwork); COAT sits on the material standard curve. The single most repeated out curve is quart out `0.165,0.84,0.44,1` (4 sites: Brant, OneTech, Chesapeake images, Q Industrial). The single most repeated in-out curve is quart in-out `0.76,0,0.24,1` (Chesapeake x213, Thread x4).

### Durations

| Band | Typical | Evidence |
|---|---|---|
| Small (hover, colour, small UI) | **0.3 s** most common (7 sites: Arclin, Royal, Chesapeake, Thread, Dinesen, Backdrop, COAT); 0.2 s (Mesh, Active Hop, Afterwork, Q); 0.4-0.45 s where something moves (Brant, OneTech, Yucca) | [J] top transition durations |
| Medium (text and block reveals) | **0.5-0.8 s**: Webflow 500/600 ms (Brant, OneTech, Mesh), 0.5/0.7 (Chesapeake), 0.6/0.8 (Yucca), 0.7/0.8 (Thread), 0.725/0.75 (More), 0.7 (Dinesen), 0.5 (Q, Royal) | [J] |
| Large (hero, images, curtains) | **1.0-1.6 s**: 1.2 (Arclin, Yucca, Chesapeake, Dinesen), 1.4 (Dinesen), 1.6 (Yucca), 1.0 (Royal, OneTech, Afterwork), 1.5 (More) | [J] |

### Stagger

- Characters, words, lines: **0.03-0.08 s** (Arclin 0.03/0.06, More 0.039, Royal 0.045/0.075, Yucca 0.05/0.08, Thread 0.06).
- Cards, list rows, menu links: **0.10-0.20 s** (Active Hop 0.1/0.2, Chesapeake 0.12, Afterwork 0.12, Thread 0.15/0.2, Arclin 0.2).

### Techniques (count out of 15)

| Technique | Count | Which |
|---|---|---|
| Smooth scroll (Lenis) | 8 | More, Royal, Brant, OneTech, Yucca, Active Hop, Mesh, Q Industrial. Lerp seen: 0.1 (Royal), 0.18 hint (More). On phones Lenis was still loaded on Yucca, Brant and Mesh. |
| Native scroll | 7 | Arclin, Chesapeake, Thread, Afterwork, Dinesen, Backdrop, COAT |
| Pinned or sticky stage | 7 | Arclin (2 pins, 2689 and 2449 px), More (sticky sequence ~5900 px), Brant (sticky card), OneTech (sticky gun), Active Hop (pinned bottle), Thread (word stack), Q Industrial (fixed ring) |
| Scroll-scrubbed motion | 6 | Arclin (11 triggers), More (5), Brant (1), OneTech (1), Active Hop, Mesh (badge rotation). Scrub values seen: `true`, 0.7, 0.8, 1, 1.2, 4. |
| Everything else played once on entry | 15 | Every site; Chesapeake is the pure case (40 triggers, 0 scrubbed) |
| Split-text reveals | 8 | Arclin (chars), More, Royal (chars from blur), Brant (words), OneTech (words), Yucca (masked lines), Chesapeake (lines), Thread (words) |
| Mask / clip / wipe reveals | 8 | Arclin (diagonal clip, button wipe), More (curved band), Royal (wave edge), Yucca (line masks), Active Hop (frame morph), Mesh (slide wipe), Chesapeake (curtain), Thread (slide wipe, menu panel) |
| Blur as a reveal | 3 | Royal, Chesapeake, Active Hop |
| Marquee | 4 | More, OneTech, Yucca, Active Hop |
| Custom cursor | 0 detected | See limits above |
| Preloader | 6 | Royal ~7 s (8.5 s to headline), Active Hop ~8 s (slow machine), More ~5.2 s, Yucca ~4 s, Mesh ~3.2 s, Chesapeake ~3.0 s. Median about 4.5 s. Three are number counters (Royal, Mesh, Chesapeake). |
| No preloader | 9 | Arclin, Brant, OneTech, Thread, Afterwork, Dinesen, Q Industrial, Backdrop, COAT; usable in 0.3-1.6 s |
| Header scrolls away | 8 | More, Brant, OneTech, Yucca, Mesh, Q Industrial, Backdrop, COAT |
| Header fixed or collapses to a small fixed control | 5 | Chesapeake, Thread, Active Hop, Royal (to a round button), Arclin (appears on scroll). Dinesen and Afterwork unknown. |

### Hover vocabulary (sites)

| Hover response | Count | Which |
|---|---|---|
| Colour / background swap or invert | 8 | Arclin, Brant, OneTech, Yucca (cards), Thread, Q Industrial, Backdrop, COAT |
| Scale | 3 | More (squash 0.945 x 0.915), Royal (1.11), Mesh (1.05) |
| Directional fill wipe | 1 | Arclin |
| Label roll | 1 | Yucca |
| Arrow turn | 1 | Brant |
| Opacity dim | 1 | Active Hop |
| Blur to sharp | 1 | Royal |
| Menu opens on hover | 2 | Dinesen, COAT |
| Nothing captured | 2 | Chesapeake, Afterwork |

---

## Proposed motion specification (derived from the tallies only)

For Motion (`motion/react`) and Lenis. Each choice cites the tally row it comes from.

### Easing curves

| Name | Value | Use | From |
|---|---|---|---|
| `ease.settle` | `cubic-bezier(0.165, 0.84, 0.44, 1)` | Default for anything entering: text lines, cards, images. | Most repeated out curve (4 sites); out curves dominate on 8 of 15 |
| `ease.join` | `cubic-bezier(0.76, 0, 0.24, 1)` | Two things meeting, curtains, menu panels, section hand-overs, anything that travels a long way. | Most repeated in-out curve (Chesapeake, Thread); in-out dominates on 6 of 15 |
| `ease.arrive` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero headline and large image settle only. | Expo/quint out, 4 sites (Arclin, Royal, Yucca, Dinesen), always on the biggest moves |
| `ease.ui` | `cubic-bezier(0.4, 0, 0.2, 1)` | Hover colour, focus, small state changes. | Material standard, 4 sites |
| `ease.seat` | `cubic-bezier(0.34, 1.15, 0.64, 1)` | One small overshoot when a part lands in place. Use at most once per screen. | Spring/back on 5 sites; the mildest value seen (COAT 1.15) chosen over More's 1.42 |

In Motion: `transition={{ duration, ease: [0.165, 0.84, 0.44, 1] }}`. No bounce springs for layout; the tallies show spring only on the consumer-food and Framer-default sites.

### Duration scale

| Token | Seconds | Use | From |
|---|---|---|---|
| `dur.xs` | 0.2 | Colour-only hover, focus ring | Small band, 4 sites |
| `dur.s` | 0.3 | Default hover and small UI | Small band mode, 7 sites |
| `dur.m` | 0.45 | Hover where something moves (arrow, label roll, fill wipe) | Brant, OneTech, Yucca |
| `dur.l` | 0.7 | Text line and block reveals, menu panel | Medium band 0.5-0.8 |
| `dur.xl` | 1.2 | Images, hero elements, curtain | Large band mode, 4 sites |
| `dur.xxl` | 1.6 | One hero assembly per page | Top of large band (Yucca 1.6, Dinesen 1.4) |

### Stagger

- `stagger.char` 0.03, `stagger.word` 0.05, `stagger.line` 0.08 (text band 0.03-0.08).
- `stagger.item` 0.12 for cards, list rows, menu links (item band 0.10-0.20; 0.12 seen on two sites).
- Cap any staggered group at 0.6 s from first to last so long lists do not drag (Chesapeake's 0.7 s reveal plus 0.3 s delay is the slowest block reveal seen that still felt composed).

### Lenis

- Use it on desktop: 8 of 15 use Lenis, including five of the six sites that scrub motion to scroll (scrubbed values look steadier on a smoothed scroll position).
- `lerp: 0.1` (the one explicit value seen, Royal), `smoothWheel: true`, `wheelMultiplier: 1`. Do not go softer; More's 0.18 hint is quicker, not softer, so 0.1 is already the gentle end.
- Touch: leave native (`syncTouch: false`). The three mobile recordings with Lenis loaded showed no behaviour that native touch scroll would not give.
- Drive Motion's `useScroll` from Lenis's scroll event so scrubbed values and the smoothed scroll agree.

### Reveal patterns

1. **Masked line rise** (default for headings): each line translates from 100% to 0 inside an `overflow: hidden` wrapper, `dur.l`, `ease.settle`, `stagger.line`. Split text on 8 of 15; masks on 8 of 15.
2. **Block rise and fade** (paragraphs, cards): opacity 0 to 1 with 24 px of rise, `dur.l`, `ease.settle`, `stagger.item`. Played once is universal.
3. **Image settle**: scale 1.08 to 1 inside a clipped frame, `dur.xl`, `ease.arrive`. Dinesen, Chesapeake.
4. **Hairline draw**: `scaleX` 0 to 1 from the left, 0.5 s, before the row's text. Chesapeake.
5. **Blur to sharp**: only for the hero headline, 8 px to 0 with opacity, `dur.xl`. Blur is on 3 of 15, always on the largest type, so keep it to one use.
6. **Hover**: colour or background invert as the base (8 of 15), `dur.s`, `ease.ui`; a left-to-right fill wipe on the primary button, `dur.m`, `ease.join` (Arclin). No scale on hover (3 of 15, all consumer brands).
7. **Menu**: panel grows from its trigger or drops from the header, `dur.l`, `ease.join`; links follow with `stagger.item` and 0.4 s fades; on close, links leave first, then the panel (Thread, Chesapeake mobile, Arclin mobile).
8. **Preloader**: none. 9 of 15 have none and are usable in 0.3-1.6 s; the six that have one cost 3-8 s. If the hero needs assets, show the hero's own first frame and run the entrance within `dur.xxl`.
9. **Header**: let it scroll away and return on scroll-up, or collapse to one fixed control (8 scroll away; 5 keep something fixed). On phones keep one fixed contact control at the bottom edge (Mesh).

### Scrubbed versus played once

- **Scrub** only when the motion *is* progress through one idea: an assembly, a product turning, a line being laid, a sticky card's counter, text brightening. 6 of 15 scrub, and every scrubbed case is one of these.
- **Play once** for every text, image and card reveal. All 15 do; Chesapeake proves a whole page can run on played-once triggers alone.
- Smooth scrubbed values rather than binding them raw: the scrub values cluster at 0.7-1.2 s of catch-up. In Motion, pass `scrollYProgress` through `useSpring` with no overshoot (start from `stiffness: 100, damping: 30` and tune by eye to about one second of lag; this starting pair is my estimate, not a measured value).
- **Pins**: at most two per page, each about 2.5-3 viewport heights (Arclin: 2689 and 2449 px). More Nutrition's ~5900 px sequence is the upper limit and felt long in the recording.
- **Phones**: drop pins and scrubbed 3D (Arclin does: 2 pins to 0). Keep CSS-sticky patterns, which survived intact (Brant), and replace a scrubbed assembly with its finished state plus played-once reveals.
- Start played-once reveals when the element's top crosses about 80-85% of the viewport height, and do not replay on scroll back.
- Honour `prefers-reduced-motion`: no Lenis, no scrub, opacity-only reveals at `dur.s`.

---

## Addendum: gold and green, shaders and lighting

Added after the project lead's note that gold should stay but gold and green together should be highlighted, and that shaders and lighting matter. This section only reports what these 15 recordings show on those points; it is not a colour study.

**Gold and green in the set.** No reference pairs the two. Green appears alone as a deep ground on Chesapeake (loader, header and page ground) and Yucca (loader, dark feature section), and as a light tint on More Nutrition [F: chesapeake intro, yucca intro, more-nutrition intro]. Gold or yellow appears alone on OneTech (yellow panel, gold particle mist from the gun) [F: onetech scroll-01]. What both greens have in common is that the dark green is the still surface and the motion happens in a lighter colour on top of it; OneTech's gold is the opposite, the colour of the thing that moves. That suggests a division of labour for this brand: green holds, gold travels (bead, glint, fill wipe, progress tick).

**Lighting and shading seen.**
- Arclin: an orange-to-black gradient ground with a lit 3D object; the glow sits where the two pieces meet, so the light itself points at the joint [F: arclin scroll-01, arclin-m scroll-01].
- Q Industrial: one object on black with a moving highlight along its edges as it turns; the lighting is the only animation on the page [F: q-industrial intro, hover].
- OneTech: particle mist lit against a dark ground [F: onetech scroll-01].
- Active Hop: frosted blur and depth-of-field on a WebGL bottle; the heaviest page in the set (11 minutes to record without a GPU) [F: active-hop intro].
- Brant: no shader at all, a looping liquid video behind the hero does the same job [F: brant intro-fast].
- Yucca: CSS backdrop blur on glass cards over photography [F: yucca scroll-02].

**Counts.** Real-time 3D or shader work: 4 of 15 (Arclin, OneTech, Active Hop, Q Industrial). Video standing in for it: 3 (Brant, Chesapeake, COAT). CSS-only light effects (gradient, blur, blend mode): 4 (Yucca, Mesh, Dinesen, Royal).

**What follows for the specification.**
- Put the light where the bond is: a gold highlight or glow at the seam of two joined parts, on a deep green ground (Arclin's device, recoloured).
- Animate the light, not only the object: a highlight that travels along an edge on scroll or hover reads as premium at little cost (Q Industrial). Use `ease.join` over `dur.xl` for a sweep, and scrub it only inside a pinned stage.
- Keep any shader to one stage per page and give it a video or still fallback. Every WebGL site here loaded its 3D late or slowly in the recordings, and Arclin drops it entirely on phones.
- A gradient plus one moving radial highlight in CSS covers most of the effect without a shader.

**Limit.** Headless Chrome rendered WebGL in software, so shader quality, frame rate and fine lighting detail cannot be judged from these filmstrips. A proper look at shaders and lighting needs a GPU-backed viewing of Arclin, Q Industrial, OneTech and Active Hop.

---

## Could not be recorded or only partly

- **Dinesen**: scroll pass did not travel (stayed in the first ~250 px). Load, hover and mega-menu are covered; scroll behaviour is from JSON hints only.
- **Active Hop**: scroll sheets cover only the first 72 s of a 580 s pass; timings unreliable.
- **Mesh Architects**: desktop scroll stopped at 4767 of 7605 px; menu not captured.
- **Menus** not captured on desktop for Arclin, More Nutrition, Royal Beverage, Brant, OneTech, Yucca (click hit the announcement close button), Active Hop, Mesh, Chesapeake, Afterwork, Q Industrial, Backdrop.
- **Hovers** not captured for Afterwork and Chesapeake.
- **Custom cursors / magnetic effects**: none detected on any site; the recorder may not trigger them.
- **More Nutrition, Royal Beverage**: first run gave no video; second run succeeded and is what is described.
- Nothing was blocked (no exit code 2).

## Recordings

Desktop: `raw/{arclin, more-nutrition, royal-beverage, brant, onetech, yucca, active-hop, mesh, chesapeake, thread, afterwork, dinesen, q-industrial, backdrop, coat}/`.
Mobile (`--mobile`): `raw/{arclin-m, yucca-m, brant-m, chesapeake-m, mesh-m}/`.
Cited frames: `shots/hm-*.jpg` (22 files).
