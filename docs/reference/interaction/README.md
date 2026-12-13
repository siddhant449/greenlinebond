# Interaction patterns: what to copy, and from where

Research for the client note "very less interactive" (2026-12-12). This was done with web search and page fetches only: no browser and no captures. Each mechanism below comes from the source article or source code named with it. Where a page was not readable, the note says so. Pieces already catalogued in `docs/reference/components-v2/README.md` (fancy, ThreeUI) and `docs/reference/components/README.md` (Motion Primitives Cursor and Magnetic, Magic UI) are reused here and were not researched again.

## Rules every pattern below follows

- **Fine pointer only** for anything that follows the pointer: `useMediaQuery("(hover: hover) and (pointer: fine)")`, plus `e.pointerType === "mouse"` in the handler. Touch gets the stated equivalent and never a stuck hover state.
- **No React state on `pointermove`.** Write CSS custom properties (`el.style.setProperty`) or Motion values. Batch layout reads and writes with Motion's `frame.read` and `frame.render`, as the motion.dev "Follow pointer with spring" example does (https://motion.dev/examples/react-follow-pointer-with-spring).
- **Timing** (from `src/lib/motion.ts`): colour changes take 0.3 s `ease.ui`; hover movement takes 0.45 s `ease.settle` (`tr("m")`); followers use `scrubSpring`, which is overdamped and so never overshoots; exits take 0.3 s `ease.exit`. Elastic and back easings from the sources are replaced; `ease.seat` stays reserved for the selector chip and the form tick.
- **Reduced motion** (`usePrefersReducedMotion()`): followers and parallax are off. A state still changes, as a `reducedFade` (0.2 s opacity). Nothing needs the effect to be read.
- **Keyboard:** `:focus-visible` triggers the same state as hover, but anchored to the element instead of following anything. The global focus ring stays.
- **No lift or scale** on cards, rows or buttons. Only an image *inside* a frame may scale (1 → 1.03 on hover, or `moves.imageReveal`).

## Ranking: impact for the cost

| # | Pattern | Section | Source domains | Cost | In the repo today |
|---|---|---|---|---|---|
| 1 | Gold spotlight on the wordmark | Closing footer | ui.aceternity.com (x.ai), developer.chrome.com, tympanus.net | S | One-shot glint only (`closing/footer-uncover.tsx`) |
| 2 | Hovered material wipes its photo in from the direction of travel | Selector | osmo.supply, tympanus.net, dennissnellenberg.com | S | Hover selects; photo crossfades (`selector/material-index.tsx`) |
| 3 | One shared preview that follows the pointer down the news list | News | tympanus.net, dennissnellenberg.com via olivierlarose.com | M | An 88 px disc per card (`news/news-cards.tsx`) |
| 4 | Pointer parallax: camera and key light | Hero | tympanus.net, github.com/MengTo | M | None |
| 5 | Direction-aware row fill | News rows, How-to-use steps | osmo.supply | S | Underline only |
| 6 | Sliding tab indicator, panel enters from the side of travel | Range | motion.dev, w3.org (APG) | S | Background swap, keyboard done (`range/range-showcase.tsx`) |
| 7 | Collage depth on pointer | Story | fancycomponents.dev | XS | `fx/parallax-floating.tsx` built, not used |
| 8 | Magnetic CTA with a leading label | Closing CTAs, Film play | motion-primitives.com, osmo.supply | XS | Magnetic pill only (`closing/magnetic.tsx`) |
| 9 | Hairline draws under a focused field | Closing form | tympanus.net | S | Inset border on hover |
| 10 | The ground's own light leans toward the pointer | Closing band, Market stage | developer.chrome.com, blog.master.dev, tympanus.net | S | Static gradient |
| 11 | Line art redraws on hover or focus | Benefits | motion.dev | XS | Draws once on reveal (`benefits/line-art.tsx`) |
| 12 | "Play" label follows the pointer over the poster | Film | kozowood.com, motion-primitives.com | XS | Built (`film/film-player.tsx`); align the spring |
| 13 | Linked highlight: figure ↔ route | Numbers | observablehq.com | S | None |

Patterns 1 to 4 answer most of "not interactive": each is on a large surface the eye already rests on. Patterns 5 to 8 are cheap polish on parts that already exist. Patterns 9 to 13 matter only once the first eight are in.

---

## 1. Gold spotlight on the footer wordmark (Closing footer), the requested (a)

**Sources.** Aceternity UI "Text Hover Effect", "as seen on x.ai" (https://ui.aceternity.com/components/text-hover-effect). From the source excerpts (the full file was not readable without a 21st.dev key), it is an SVG: a `motion.radialGradient id="revealMask"` with `r="20%"` and stops white → black fills the `<mask id="textMask">` over a gradient-stroked copy of the text, and `onMouseMove` stores the pointer, which becomes the gradient centre as a percentage of the SVG's box. It re-renders React on every move; ours writes CSS variables instead. It uses the Aceternity licence: allowed in end products, no redistribution. 21st.dev labels it MIT; the site does not. The CSS-only version is Chrome's Modern Web Guidance "Interactive content reveal" (https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interactive-content-reveal) and Michelle Barker's "Dynamic CSS Masks with Custom Properties and GSAP" on Codrops (https://tympanus.net/codrops/2021/05/04/dynamic-css-masks-with-custom-properties-and-gsap/). Both use a duplicated `aria-hidden` layer with `pointer-events: none`, masked by `radial-gradient(circle at var(--x) var(--y), black …, transparent …)`.

**Mechanism.**
- Two layers, and both already exist: the paper letters (`text-ink`, which reads as band-ink on the band) and an `aria-hidden` overlay with `text-gold-light` (the `--gold-light` gradient through `background-clip: text`). Today the overlay carries a linear mask for the one-shot glint.
- Add a second overlay, `.wm-spot`. Its mask is `radial-gradient(circle at var(--spot-x) var(--spot-y), #000 var(--spot-in), transparent var(--spot-out))`. Gold shows only where the letters and the circle overlap. The rest stays paper, so gold stays light and never covers a large area.
- `pointermove` on the wordmark wrapper writes `--spot-x` and `--spot-y` in px (from `clientX - rect.left`, with the rect re-read in `frame.read`, because the footer moves while it uncovers). `--spot-x`, `--spot-y`, `--spot-in` and `--spot-out` are registered with `@property` and transitioned, so the light trails the pointer by about 0.45 s. Barker suggests the same `transition: --x …` on a registered property.
- On `pointerenter`, place the light at the pointer with the transition off, force a reflow, then set `data-lit` so the radius opens from 0. This is the reflow step from Osmo's Directional List Hover; without it the light slides in from wherever it last left. On `pointerleave`, remove `data-lit` and the radius closes in place.

**Timing.** Position and radius: `--dur-m` with `--ease-settle`. Radius: `--spot-in` is about 4vw and `--spot-out` `clamp(96px, 10vw, 200px)`, so a lit patch spans about two letters at the footer size.
**Touch and keyboard.** The wordmark is decorative (`aria-hidden`, with an `sr-only` name), so it gets no focus stop. Touch and keyboard users keep the one-shot glint as it plays now. Optionally, a `pointerdown` from touch replays the glint from the tap's x.
**Reduced motion.** Off, matching the glint, which is not rendered under reduced motion today. The Chrome guide's other option is to follow with `transition: none`.

```css
@property --spot-x { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --spot-y { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --spot-in { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --spot-out { syntax: "<length>"; inherits: true; initial-value: 0px; }
.wm-spot {
  --m: radial-gradient(circle at var(--spot-x) var(--spot-y), #000 var(--spot-in), transparent var(--spot-out));
  -webkit-mask-image: var(--m); mask-image: var(--m);
  -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
  transition: --spot-x var(--dur-m) var(--ease-settle), --spot-y var(--dur-m) var(--ease-settle),
              --spot-in var(--dur-m) var(--ease-settle), --spot-out var(--dur-m) var(--ease-settle);
}
.wm[data-lit] .wm-spot { --spot-in: 4vw; --spot-out: clamp(96px, 10vw, 200px); }
```
```tsx
const setXY = (e: PointerEvent) => { const r = wm.getBoundingClientRect(); // one read, two writes
  wm.style.setProperty("--spot-x", `${e.clientX - r.left}px`); wm.style.setProperty("--spot-y", `${e.clientY - r.top}px`); };
// Enter: place synchronously with the transition off, reflow, restore, then open the radius.
const enter = (e: PointerEvent) => { spot.style.transition = "none"; setXY(e); void spot.offsetWidth; spot.style.transition = ""; wm.dataset.lit = ""; };
const move = (e: PointerEvent) => frame.render(() => setXY(e)); // at most once per frame
const leave = () => { delete wm.dataset.lit; };
```

## 2. The hovered material wipes its photo in from the direction of travel (Selector), the requested (c)

**Sources.** Osmo "Directional List Hover" by Dennis Snellenberg (https://www.osmo.supply/resource/directional-list-hover; locked in the Vault, so the mechanism was read from the page and the code was not copied). Codrops "Creating a Menu Image Animation on Hover" (https://tympanus.net/codrops/2020/07/01/creating-a-menu-image-animation-on-hover/; Codrops demos are MIT per https://tympanus.net/codrops/licensing/). Dennis Snellenberg's work list (https://dennissnellenberg.com), recreated in Olivier Larose's "Project Gallery Mouse Hover" (https://blog.olivierlarose.com/tutorials/project-gallery-mouse-hover; that repo has no licence, so use it for the technique only).

**Mechanism.**
- Osmo compares the entry point with the row's midpoint (`y < h / 2 ? 'top' : 'bottom'`) and slides a tile in from that edge on `transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)`, which is our `ease.arrive`. Codrops counter-slides an outer mask and an inner image in opposite directions, so the picture appears to stay in place while the frame opens.
- For the selector, direction = sign(new index − old index). The new photo enters over the old one with `clip-path: inset(100% 0 0 0) → inset(0)` when moving down the list (`inset(0 0 100% 0)` when moving up), while its inner image drifts `y: ±6% → 0`. The old photo stays underneath until it is covered, so there is never a blank frame. The result line follows the same direction, as a 24 px mask rise.
- **Scroll guard**, which matters here: with Lenis, rows slide under a still pointer and `mouseenter` fires on each one, so the selection flickers while the page scrolls. Select on `pointermove` only when `e.movementX || e.movementY` is non-zero, not on `pointerenter`.

**Timing.** `tr("m", "settle")` for the wipe and the drift (hover movement). Keyboard and click use the same timing.
**Touch and keyboard.** Tap or arrow keys select (the radiogroup with roving tabindex is already built); the direction comes from the index change, so the effect is the same.
**Reduced motion.** The new photo fades in over the old one with `reducedFade`. No clip and no drift.

```tsx
const dir = active > prevActive ? 1 : -1;
<AnimatePresence initial={false} custom={dir}>
  <motion.div key={active} custom={dir} className="absolute inset-0 overflow-hidden"
    variants={{ from: (d: number) => (reduce ? { opacity: 0, zIndex: 1 } : { clipPath: d > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)", zIndex: 1 }),
                on: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", zIndex: 1, transition: reduce ? reducedFade : tr("m", "settle") },
                // The old photo drops under at once and is removed only after the new one has covered it.
                out: { zIndex: 0, opacity: 0, transition: { opacity: { delay: duration.m, duration: 0 } } } }}
    initial="from" animate="on" exit="out">
    <motion.div className="absolute inset-0" initial={reduce ? false : { y: `${dir * 6}%` }} animate={{ y: 0 }} transition={tr("m", "settle")}>
      <Image src={materials[active].image} alt="" fill className="object-cover" />
    </motion.div>
  </motion.div>
</AnimatePresence>
```

## 3. One shared preview that follows the pointer down the news list (News), the requested (b)

**Sources.** Codrops "Creating a Menu Image Animation on Hover" (2020, link above): the image follows at `lerp 0.08` per frame and enters by sliding an `overflow: hidden` inner mask and the image in from opposite sides, 0.2 s `Sine.easeOut`. Codrops "Image Reveal Hover Effects" (https://tympanus.net/codrops/2018/11/27/image-reveal-hover-effects), after Fuge's site. The key detail comes from Dennis Snellenberg's project list, as recreated by Olivier Larose (link above): **one** preview for the whole list, holding every image in a vertical strip moved by `top: index * -100%`. Moving between rows slides the strip instead of hiding and reshowing the preview. The preview follows on `gsap.quickTo(…, {duration: 0.8, ease: "power3"})`, and a "View" cursor follows faster (0.5 s, label 0.45 s). Osmo "Image Preview Cursor Follower" (https://www.osmo.supply/resource/image-preview-cursor-follower) is the same idea; the page did not load during this research. For the free cursor component, see Motion Primitives Cursor (MIT, `docs/reference/components/README.md` §3.6).

**Mechanism.**
- The preview is `aria-hidden` and `pointer-events: none`, about 4:3 and `min(22vw, 320px)` wide, with `rounded-media`, and is absolutely positioned in the list. Its `x` and `y` are Motion values springing toward the pointer with `scrubSpring`. Clamp `x` to the right half of the list so it never covers the title being read.
- Inside it, a strip of the four images moves to `y: -index * 100%`.
- Entering the list opens it with `clip-path: inset(50% 0 50% 0) → inset(0)`, replacing the sources' `scale 0 → 1`, which reads as a pop. Leaving the list closes the clip.

**Timing.** Follow: `scrubSpring`. Strip and clip: `tr("m", "settle")`. Close: `tr("s", "exit")`. The underline and the 4 px arrow nudge on the row stay as they are.
**Touch and keyboard.** On `:focus-visible`, the preview opens pinned at the row's right end, with no follow and the same strip index. On touch there is no floating preview: each row shows its image inline (a 72 px thumbnail, or the card layout already used on phones).
**Reduced motion.** The preview is pinned at the row's end, appears with `reducedFade`, and the strip jumps to the new image without sliding.

```tsx
<ul className="relative" onPointerMove={follow} onPointerLeave={() => setIndex(null)}>
  {posts.map((p, i) => <li key={p.href} onPointerEnter={() => setIndex(i)}><NewsRow post={p} onFocus={() => pin(i)} /></li>)}
  <motion.div aria-hidden style={{ x, y }} className="pointer-events-none absolute top-0 left-0">
    <motion.div animate={{ clipPath: index === null ? "inset(50% 0% 50% 0%)" : "inset(0% 0% 0% 0%)" }} transition={tr("m", "settle")}
      className="aspect-[4/3] w-[min(22vw,320px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-media">
      <motion.div animate={{ y: `${-(index ?? last) * 100}%` }} transition={tr("m", "settle")} className="h-full">
        {posts.map((p) => <div key={p.href} className="relative h-full"><Image src={p.image} alt="" fill sizes="320px" className="object-cover" /></div>)}
      </motion.div>
    </motion.div>
  </motion.div>
</ul>
```

## 4. Pointer parallax: camera and key light (Hero), the requested (e)

**Sources.** Codrops "Cyberpunk inspired Three.js Scene" by Anderson Mancini (https://tympanus.net/codrops/2023/03/22/cyberpunk-inspired-three-js-scene-with-javascript-and-blender/). It normalises the cursor to −0.5..0.5, applies `lerpedPosition.lerp(cursor, 0.01)` per frame, then sets `cameraGroup.position.y = lerped.y * 8` and moves the light with the same value (`light.position.x = -lerped.x * 50`). MengTo "add-mouse-driven-orbit" (https://www.ui-skills.com/skills/mengto/add-mouse-driven-orbit; repo github.com/MengTo/Skills, the ThreeUI author) supplies the frame-rate-independent version, `alpha = 1 - (1 - 0.055)^(dt*60)` with `dt` clamped to 1/30 s. It splits one damped target across camera translation, a look-at carry of 42 % and small object rotations, and recommends: "On coarse pointers, keep the authored center pose". Under reduced motion it renders a designed still.

**Mechanism.**
- `pointermove` on `window` writes a target in −1..1 (only while the stage is on screen). `pointerleave`, `blur` and leaving the viewport reset the target to (0, 0).
- In the stage's existing render loop, damp the target: `k = 1 - Math.exp(-dt / 0.45)`. Then add a small offset **on top of** the scroll-scrubbed pose. Scroll still owns the shot; the pointer only adds a tilt.
- Move the key light more than the camera, so the specular highlight slides along the glue line. The light that is already in the scene is what moves: no new light and no bloom.

**Timing.** τ = 0.45 s (`duration.m`) for the damping. The offset is at most about ±2° yaw and ±1° pitch for the camera, and about ±8° for the key light. The WebGL rules apply: no overshoot.
**Touch and keyboard.** The authored pose, with no gyroscope. Nothing to operate.
**Reduced motion.** No pointer response. The scrub is already replaced by the still the hero uses under reduced motion.

```ts
const k = 1 - Math.exp(-Math.min(dt, 1 / 30) / 0.45);
smooth.x += (target.x - smooth.x) * k; smooth.y += (target.y - smooth.y) * k;
camera.position.x = pose.camera.x + smooth.x * 0.035 * dist;
camera.position.y = pose.camera.y - smooth.y * 0.018 * dist;
camera.lookAt(pose.target.x + smooth.x * 0.035 * dist * 0.42, pose.target.y - smooth.y * 0.018 * dist * 0.42, pose.target.z); // look-at carries 42 % of the move (MengTo)
keyLight.position.x = pose.light.x + smooth.x * 0.14 * dist; // the highlight travels along the seam
```

## 5. Direction-aware row fill (News rows, How-to-use steps)

**Source.** Osmo "Directional List Hover" (Dennis Snellenberg, link in 2); the same pattern is on Webflow's "Directional Hover List" (https://webflow.com/made-in-webflow/website/directional-hover-list). It uses `data-type="y"` (`top` or `bottom` from the entry point) and a full-row tile at `translateY(∓100%)` that slides to 0 on enter. On leave, the tile slides out through the edge the pointer left by. The transition is `transform 0.5s cubic-bezier(0.16,1,0.3,1)`.
**Mechanism.** A `bg-surface` tile behind the row content, inside the row's `overflow: clip`. On `pointerenter`: place the tile at the entry edge with the transition off, force a reflow, then set `data-hover`. On `pointerleave`: set `data-leave="top|bottom"` and remove `data-hover`. The row does not move; the hairline turns ink as it does now.
**Timing.** `transform var(--dur-m) var(--ease-settle)`, using the house hover movement instead of Osmo's `ease.arrive`.
**Touch and keyboard.** On `:focus-visible` the tile fades in place (0.3 s `ease.ui`), with no direction. On touch, there is none.
**Reduced motion.** Fade in place, 0.2 s.

```css
.row-tile { translate: 0 var(--from, -101%); transition: translate var(--dur-m) var(--ease-settle); }
.row[data-enter="bottom"] .row-tile { --from: 101%; }
.row[data-hover] .row-tile { translate: 0 0; }
.row[data-leave="bottom"]:not([data-hover]) .row-tile { translate: 0 101%; }
```

## 6. Sliding tab indicator, with the panel entering from the side of travel (Range)

**Sources.** Motion's free docs, "Layout animations: shared layout / animated underline" (https://motion.dev/docs/react-layout-animations): a `motion.div layoutId="underline"` rendered only under the selected tab moves between tabs on its own. Motion's "Smooth Tabs" (https://motion.dev/examples/react-smooth-tabs) is Motion+ and paid, so the look is the reference only: the pill moves, and `AnimatePresence` brings the content in from the direction of the chosen tab. WAI-ARIA APG Tabs (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) recommends automatic activation when panels are preloaded, as ours are.
**Mechanism.** Inside the active tab, render `<motion.span layoutId="range-tab" className="absolute inset-0 -z-10 rounded-full bg-surface" />`. The panel is under `AnimatePresence mode="popLayout" custom={dir}`, with `x: dir * 24 → 0` and opacity 0 → 1, and the outgoing panel goes the other way. The pigment disc and tub land with the close move (32 px, `tr("l", "join")`), as now.
**Timing.** Indicator and panel: `tr("m", "settle")`. Exit: `tr("s", "exit")`.
**Touch and keyboard.** Arrows, Home and End are already built; the indicator follows the selection.
**Reduced motion.** The indicator jumps (`transition={{ duration: 0 }}`) and the panel cross-fades (`reducedFade`).

## 7. Collage depth on pointer (Story)

**Source.** fancycomponents.dev `parallax-floating` (MIT; already adapted in `src/components/fx/parallax-floating.tsx`, catalogued in components-v2). Not researched again.
**Mechanism.** Wrap the Story collage photos, not the text, in the existing component. Each photo gets a depth from 0.5 to 2 and moves against the pointer by `depth * sensitivity / 20`, easing to its target each frame. Keep travel at no more than 12 px at the block edge. Replace the fixed `easing = 0.05` per frame with `1 - Math.exp(-dt / 0.7)` so it does not run twice as fast on 120 Hz screens.
**Timing.** τ = 0.7 s (`duration.l`). **Touch and keyboard:** still (the component already checks `pointer: fine`). **Reduced motion:** still (already handled).

## 8. Magnetic CTA with a leading label (Closing CTAs, Film play), the requested (d)

**Sources.** Motion Primitives "Magnetic" (https://motion-primitives.com/docs/magnetic, MIT): its *nested* example wraps the label in a second `Magnetic` inside the button, so the label travels further than the pill. Osmo "Magnetic Hover Effect" by Dennis Snellenberg (https://osmo.supply/resource/magnetic-hover-effect): outer strength 50, inner 25, `power4.out` 1.6 s on move, `elastic.out(1, 0.3)` on leave (rejected below), and turned off at widths of 991 px and below.
**Mechanism.** Keep the existing `Magnetic` (intensity 0.2, range 80 px, `scrubSpring`) on the pill, and add an inner `Magnetic` at intensity 0.1 on the label and arrow, so the label leads by a few pixels. The pill keeps its fill wipe and does not lift or scale. Use it on at most two buttons per screen: the two closing CTAs and the film's play button.
**Timing.** `scrubSpring` both ways, with no elastic return. **Touch and keyboard:** none (no pull); the focus ring and fill wipe are the states. **Reduced motion:** off (already handled).

```tsx
<Magnetic><Button href="#enquiry"><Magnetic intensity={0.1} range={80}><span className="inline-flex gap-2">Become a dealer <Arrow /></span></Magnetic></Button></Magnetic>
```

## 9. Hairline draws under a focused field (Closing form)

**Source.** Codrops "Inspiration for Text Input Effects", Manoela Ilic (https://tympanus.net/codrops/2015/01/08/inspiration-text-input-effects/, demo https://tympanus.net/Development/TextInputEffects/; MIT per Codrops licensing). In the "Hoshi" set, a second line moves in from the left over the static base line on focus (`translate3d(-100%,0,0) → 0`), and the label rises above the value. **Not verified in this research:** the article was found but its CSS was not opened, so the Hoshi detail is from memory. Read `TextInputEffects` (github.com/codrops/TextInputEffects) before copying.
**Mechanism.** The field keeps its 2 px radius and hairline. An `::after` 1 px `--ink` line scales `scaleX(0 → 1)` from the left on `:focus-visible` or `:focus`. The label moves up 24 px and shrinks to `type-label` when the field is focused or filled (`:placeholder-shown` test). Invalid fields draw the line in `--accent-text`.
**Timing.** Line: `transform var(--dur-m) var(--ease-settle)`. Label: the same. Colour: 0.3 s `ease.ui`. **Touch:** same on focus. **Reduced motion:** the line appears at full width with a 0.2 s fade.

## 10. The ground's own light leans toward the pointer (Closing band, Market stage), the requested (e)

**Sources.** The Chrome guide (link in 1): a `pointermove` writes `--mouse-x` and `--mouse-y`, and CSS reads them. Amit Sheen's "CSS Spotlight Effect" (https://blog.master.dev/css-spotlight-effect/) sets `--clientX` and `--clientY` from JS and guards hover with `@media (hover: hover)`. Its gooey filter is rejected. The camera-and-light parallax in the Codrops Cyberpunk scene (pattern 4) is the 3D version of the same idea.
**Mechanism.** No light is added; the ground's existing lift moves. The `--grad-green` and `--grad-stage` lift term (`radial-gradient(55% 70% at 80% 18%, …green-500…)`) moves into an `aria-hidden` child layer at `inset: -8%`. That section uses a token variant without the term, so the brightness stays the same. `pointermove` on the section writes `--gx` and `--gy`, clamped to ±3 % of the section and pointing toward the pointer. The layer's `transform: translate3d(var(--gx), var(--gy), 0)` runs on the compositor, so there is no gradient repaint on each frame.
**Timing.** `transition: transform var(--dur-xl) var(--ease-settle)`. At 1.2 s it sits below conscious attention, which is the intent: it should feel like the light, not a cursor effect. **Touch and keyboard:** the light stays at rest. **Reduced motion:** at rest, also dropped by `MotionConfig` if done in Motion.

## 11. Line art redraws on hover or focus (Benefits)

**Source.** Motion SVG path drawing (https://motion.dev/docs/react-svg-animation): `pathLength` 0 → 1. The page has no hover example; this is the same `pathLength` reveal `line-art.tsx` already plays once, re-run from `benefit-panels.tsx`'s existing `onPointerEnter` handler.
**Mechanism.** When a column becomes active, its paths go to `pathLength: 0` instantly, then draw to 1, staggered within 0.6 s. The stroke turns from `--ink-2` to `--ink`. It runs only on entry and does not loop; the other columns stay drawn.
**Timing.** `tr("l", "settle")` per path, `staggerStep(n, stagger.line)`. Colour: 0.3 s `ease.ui`. **Keyboard:** the same on `:focus-visible` of the column's link or heading. **Touch:** none. **Reduced motion:** only the colour change.

## 12. "Play" label follows the pointer over the poster (Film)

**Sources.** Kōzōwood (Awwwards; measured in `docs/reference/motion/awwwards.md` §8: a 174 × 64 px "Let me in" follower whose colour changes over 0.5 s). Motion Primitives Cursor with `attachToParent` (MIT, `docs/reference/components/README.md` §3.6). The Larose / Snellenberg cursor: `quickTo` 0.5 s `power3`, label 0.45 s.
**Status.** Built in `film/film-player.tsx`. Align it with the house: its spring (`stiffness 300, damping 30`, also used in `news-cards.tsx`) is not a named one. Use `scrubSpring`, or add a named `followSpring` to `motion.ts` so both follow the same rule. Coarse pointers keep the centred pill, as now.

## 13. Linked highlight between a figure and its route (Numbers)

**Source.** Observable Plot's pointer interaction (https://observablehq.com/plot/interactions/pointer, ISC licence): it picks the nearest mark within a reach radius and highlights it while the rest fade. **Not verified in this research:** the page returned HTTP 429, so this description and the ISC licence are from prior knowledge of the library. It is the standard data-graphics linked hover.
**Mechanism.** Hovering or focusing a counter sets `data-route="<id>"` on the map. Its route stroke goes to full ink with a gold-tick end mark, and the other routes go to 35 % opacity. Leaving restores them. The scroll-driven draw is unchanged; this only changes emphasis.
**Timing.** Colour and opacity: 0.3 s `ease.ui`. **Keyboard:** each figure is already text; make the figure's caption a `button` only if the map adds information that is not in the text, otherwise skip keyboard. **Touch:** a tap toggles. **Reduced motion:** the same, since it is a colour change only.

---

## Rejected (one line each)

- **Custom cursor replacing the arrow** (Magic UI Smooth Cursor, Sweet Tape): 9 of the 11 award sites measured keep the native cursor, and replacing it costs precision and accessibility.
- **Image trails** (Codrops Image Trail, Osmo Rotating and Stacking Image Trail): playful, noisy, and they compete with the product photography.
- **Velocity rotation of ±60° and brightness 1 → 4** in the Codrops menu hover: cartoony. Only its follow and directional entry are taken.
- **Elastic return** (`elastic.out(1, 0.3)` in Osmo Magnetic and Larose's magnetic button): bounce; only `ease.seat` may overshoot.
- **Scale-from-0 preview entry** (Snellenberg / Larose `scale: 0 → 1`): reads as a pop; replaced by a clip opening.
- **Aceternity Card Spotlight, Magic UI Magic Card, Linear-style border glows:** glow added for decoration, on cards.
- **Aceternity Canvas Reveal Effect:** a dot-matrix glow that also pulls in `three` and `@react-three/fiber`.
- **Aceternity 3D Card Effect and other tilt cards:** cards never lift, scale or tilt.
- **Amit Sheen's gooey spotlight** (`blur(1em) contrast(100)` on a full-viewport layer): gooey, and an expensive filter.
- **Codrops WebGL image distortion on hover** (RGB shift, liquid): gimmicky on product and news photos, and a second WebGL context.
- **React Bits Liquid Ether and other fluid or blob cursors:** over-lit and GPU-heavy on phones.
- **Motion "Magnetic filings" and dot grids that light up near the cursor:** decorative toys.
- **Letter scramble or jumble on hover** (Sweet Tape's footer links): playful on brand copy. The catalogued fancy `letter-swap` roll is the sober version.
- **Motion+ Cursor, Motion+ Smooth Tabs and Osmo Vault code:** paid or locked. Only their mechanisms were used, and they are rebuilt above from free docs or MIT sources.
