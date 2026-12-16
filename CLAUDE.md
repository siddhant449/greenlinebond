@AGENTS.md

# Greenline Bond home page: house rules for section agents

The spec is `docs/design/direction.md` (it wins over research files; `docs/reference/colour/README.md` section 0 wins over it on colour). Copy comes from `docs/design/copy-deck.md` only, recommended lines, no `[CONFIRM]` placeholders on screen. Visual board: http://localhost:3000/research/direction/index.html. Style guide of everything below: http://localhost:3000/lab/foundation.

**Never stop the dev server on port 3000, and never start another one on that port.** It hot-reloads your edits. `npm run build` writes `.next` while `next dev` uses `.next/dev`, so building is safe.

## Where things live

| What | Where |
|---|---|
| Tokens (colour both themes, type scale, spacing, grid, easings, durations, grounds) | `src/app/globals.css` |
| Motion spec as typed constants and helpers | `src/lib/motion.ts` (`ease`, `duration`, `stagger`, `staggerStep`, `staggerDelay`, `tr`, `inViewOnce`, `scrubSpring`, `reducedFade`, `moves`, `lenisOptions`) |
| Fonts | `src/app/fonts.ts` (Newsreader display cut local, Geist, Geist Mono, Noto Serif Devanagari 300 not preloaded) |
| Primitives | `src/components/ui/`: `Button`, `TextLink`, `Chip` / `FilterChip`, `Label` / `Eyebrow`, `SectionShell` (+ `groundClasses`), `SectionRule`, `RuleDraw`, `LineReveal`, `Reveal`, `Container`, `ThemeToggle` / `ThemeLine`, `ClientOnly`, `Counter`, `SplitWords`, `FloatCard`, `LiveDot`, `ProgressTick` |
| Logo | `src/components/brand/logo.tsx` (fills read `--logo-*`) |
| Header, menu sheet, phone bottom bar | `src/components/site/` |
| Nav, contact, section ids | `src/data/site.ts` |
| Your section | `src/components/sections/<name>.tsx`, one file per section, rendered in order by `src/app/page.tsx`. Edit only your file(s); add sub-components beside it (`src/components/sections/<name>/…`). Shared product data goes in `src/data/products.ts`. |

Do not touch `src/app/lab/webgl/` (the WebGL agent's) or `src/app/progress/` (the lead's hub).

## System v2 (lead's second review; reference https://prefdigihub-v2.vercel.app/, docs/reference/prefdigihub/)

Read `docs/design/ELEVATION.md` "System v2", with the lead's correction: **prefdigihub is a source of background gradients only.** Do not clone its look (no pill-capsule nav, no copied hero card, no copied layout or type sizes). What v2 gives you: vivid colour in both themes (contrast in `docs/reference/colour/README.md` section 12), gradient grounds (`bg-grad-*`, `dot-grid`, `grad-drift`), the `--highlight` mint for phrases on green and dark, and two **opt-in** tools: inset rounded panels (`panel`) and floating cards (`FloatCard`). Rounded corners are allowed now. The hero (3D seam stage) stays; its WebGL ground follows the theme. Its story is one joint with one spread (the man spreads, the second board comes down on it, the six packs press it): never add a second application of adhesive. No person's name appears anywhere on the site or in the code. Before building a primitive (text effect, button, card, background), check `docs/reference/components-v2/` (catalogue from fancycomponents.dev and threeui.com) and prefer its pieces where they fit inside these rules.

## Speed (the lead: "the site and the hero is not fast"; measure before and after)

- **The hero is never empty.** `public/media/seam/first-{tall,wide}-{dark,light}.avif` is the 3D stage's opening frame, shown from the first paint and placed exactly under the canvas by `sections/hero/first-frame.tsx`, which repeats the framing sum of `scene.ts` (`resize()`, `frame(0)`). Change the opening camera, lights, man, packs or boards: run `node scripts/seam/render-first-frame.mjs <base-url>` again, and if the framing changed, its constants too.
- **The first paint is the hero, never a bare ground.** The theme is set by the boot script in `<head>` (not only by next-themes in `<body>`), and `<link rel="expect" href="#hero" blocking="render">` holds the paint until the hero is parsed. Keep both: without them dark-mode phones flash cream.
- Phones read half-size stage textures from `public/media/seam/{tex,packs,figure}/m` (`node scripts/seam/phone-textures.mjs` after any source texture changes). Textures load beside the three.js chunk (`seam-stage/assets.ts`), the scene is set up in short steps (`breathe()`), and the resolution fits itself to the GPU (`fitToGpu`, `setScale`).
- **Nothing measures on every scroll.** No `getBoundingClientRect`, `getComputedStyle` or `elementsFromPoint` in a page-wide scroll handler: watch edges with an `IntersectionObserver`, cache geometry on resize, or only listen while the section is within a screen. Per-frame CSS variables go on the smallest element that reads them (`[data-hp]`), not on a section.
- No `mix-blend-mode` or `backdrop-filter` over the live canvas, and no `backdrop-filter` on compact screens.
- Images below the hero are `loading="lazy"`; `ImageWarmup` fetches them once the stage is ready. Lenis is not mounted on touch screens.
- `/media/*` is cached for a day (`next.config.ts`): give a replaced picture a new name if it must show at once.

## Tokens

Colour (CSS `var(--x)` or Tailwind utility): `ground`, `surface`, `elevated` (white cards in light, green-tinted in dark), `ink`, `ink-2`, `hairline`, `control`, `brand` (fields only), `brand-text` (green that is read), `brand-hover`, `cta`, `cta-ink`, `cta-hover`, `band`, `band-ink`, `band-ink-2`, `band-label`, `highlight` (the bright phrase colour: read green on paper, mint `#BFE8CC` on band / stage / film and in dark), `mint`, `card` (FloatCard fill), `accent`, `accent-text`, `eyebrow`, `marker`, `focus`, `stage`, `film`; product module only: `lid-g3…g11`, `tint-g3…g11`, `code-g3…g11` (and `--rim-g*`, `--stage-g9`). Gradients and light: `--gold-light` (gold as light, text fills), `--gold-tick` (gold light that reads on white cards), `--grad-green`, `--grad-stage`, `--grad-studio`, `--grad-paper` (+ `--grad-*-base`), `--card-*` (`bg`, `ink`, `ink-2`, `line`, `fill`, `shadow`). Light: paper `#F8F7F2`, ink `#0F1410`, read green `#1A6B3E`. Dark: night green `#0A1510`, ink `#EEF2EA`, moss `#8FD4A6`. Contrast for every pair: `docs/reference/colour/README.md` section 12. Tailwind's default palette is removed on purpose: use these.

Grounds: put a section on `SectionShell ground="paper" | "surface" | "band" | "stage" | "film"` (or `groundClasses(ground, opts)` / the utilities `ground-*`). Band, stage and film remap `--ink`, `--ink-2`, `--hairline`, `--cta`, `--highlight`, `--eyebrow`, `--focus` … inside them, so primitives need no props. **v2 defaults:** sections stay full-bleed; band sits on `bg-grad-green`, stage on `bg-grad-stage` (`gradient={false}` for flat). Opt-in: `panel` (inset rounded panel), `dots` (dot grid), `drift` (slow glow drift); paper can take `gradient` (`bg-grad-paper`). Stage and film are dark in both themes (`bg-grad-stage` is night green); the band is green in both, brighter in dark. The primary Button is green on paper (light), moss in dark and on stage / film, paper on the band.

Gradient and panel utilities: `panel` (opt-in; on a full-width element: 16 px from the viewport edges, 8 on phones, radius 28 / 20, overflow clip, `--margin` re-mapped inside), `panel-bleed` (the same panel inside a `container-page`), `bg-grad-green`, `bg-grad-stage`, `bg-grad-studio` (the hero's light-theme emerald), `bg-grad-paper`, `dot-grid` (::after), `grad-drift` (::before; 48 s CSS loop, off under reduced motion). Pair a gradient with a token scope (`ground-band`, `ground-stage` or `tokens-stage`) so text reads; `dot-grid` and `grad-drift` need a positioned element.

Radius: `rounded-panel` 28 (20 on phones), `rounded-card` 20 (16), `rounded-media` 16 (12) = `var(--radius-panel | card | media)`; pill on buttons and chips; 2 px inputs. Sections are full-bleed and square unless you opt in to `panel`.

Cards (opt-in): `FloatCard` (client; white in light, elevated green in dark, radius 20, soft layered shadow, its own token scope so it reads on any ground). Props: `footnote` (`true` = "Illustrative"; required on any made-up state, no invented testimonials or numbers), `entrance` (`"view"` = the close move, 32 px + fade, 0.7 s `ease.join`, once at 82 %; `"none"` when the parent animates), `delay`, `from` (`"below" | "right"`), `as`. Inner rows: class `float-card-row` (radius 16, hairline). `LiveDot` (8 px emerald dot with a CSS ping; `color` prop) and `ProgressTick` (2 px track, gold-light fill; `value` 0..1, or inherit `--tick` set by a parent with `style.setProperty`, or `running` for an idle loop; `marks`, `label`). Cards never lift or scale.

Type: `type-display-xl`, `type-display`, `type-h2`, `type-statement`, `type-figure`, `type-h3`, `type-lede`, `type-body`, `type-small`, `type-label`, `type-deva` (family, size clamp, weight, tracking, leading; dark-mode weight steps are built in). `font-display`, `font-sans`, `font-mono`, `font-deva` for families. Italic is the second voice: at most one italic phrase per headline; on green and dark it may be `text-highlight`. Display face never below 24 px. Hindi: `lang="hi"` and `type-deva`, never letter-spaced. Figures: `type-figure` (lining, tabular). **No arrows** (the lead: they look like "ai slop"): no arrow icon or glyph on buttons, links, rows or anywhere else; the pill, the underline and the hover fill say it can be pressed.

Layout: `container-page` (full width; the page margin is 20 px on phones and `clamp(32px, calc(8.6vw - 30px), 176px)` from 768 up, so about 94 at 1440 and 128 at 1840, at the lead's request for generous desktop margins; do not narrow it), `grid-page` (4 / 8 / 12 columns with the gutter; `md` = 768, `lg` = 1100), `section-pad` (clamp 96–192). `--margin-page` is the page margin and `--margin` the one in scope (an opt-in `panel` re-maps it); `--panel-inset` 16 (8 on phones). Spacing scale 4 8 12 16 24 32 48 64 96 128 192 = Tailwind `1 2 3 4 6 8 12 16 24 32 48` (or `--space-1…11`). Label row to headline 24 (`mt-6`), headline to body 32–48.

## v3 page structure (current)

- Sections sit on painter's-palette chapters: `Chapter` (`src/components/ui/chapter.tsx`, props `chapter`, `inset`, `lit`, `screen`) with `ChapterHead` (index, name, context). Chapters are generated in `src/app/palette.css` (`scripts/palette/build.mjs`): hero night, statement bone, story umber, range bone, selector prussian, benefits ochre, numbers viridian, film night, how-to sage, news bone, closing sienna over the green band footer. Every chapter except bone is an inset rounded canvas.
- One screen per section on desktop. Only the hero (`data-scrub` track) and the range (`.range-track`, steps G3 to G11) pin; both are one-screen sticky frames and measure progress from the track rect, not `useScroll({target})`.
- There is no page-wide path or bond line any more. The Numbers map (`sections/market/route-map.tsx`) stands still (lead: no zoom, no scroll scrub): the served states are lit and short dashes flow without end along cased roads from Ahmedabad (a CSS idle loop on `--dur-live`, paused off screen, still under reduced motion). Map labels are the copy deck's state names.
- Pointer interactions follow `docs/reference/interaction/README.md`. Hover selection uses `onPointerMove` with a movement guard (`e.movementX || e.movementY`, fine pointers only), never `pointerenter`, because Lenis slides rows under a still pointer.
- Phones and upright tablets get their own designs, not the desktop squeezed: `docs/design/mobile.md` (one composition per section, each from a reference site's phone build, and a touch alternate for every pointer effect). Variants `compact:` (phones < 768, and 768–1099 taller than wide), `roomy:` (its inverse) and `touch:`; in JS `useCompact()` / `useTouch()` from `src/lib/use-media-query.ts`. Horizontal swipe rows may use native `scroll-snap` on compact; vertical scroll is never snapped.
- No asset appears twice on the page. Stock photos are in `src/data/stock.ts` with credits in `public/media/stock/CREDITS.md`.
- Deploys: Vercel project `greenlinebond` (https://greenlinebond.vercel.app) is connected to https://github.com/siddhant449/greenlinebond: a push to `main` deploys to production, and other branches get preview URLs. `npx vercel deploy --prod` still works for a manual deploy (`.vercelignore` keeps `docs`, `scripts`, `.cache` and `public/research` out of a CLI upload). Research captures of other sites are git-ignored: never commit them.

## Motion rules

- Every animation uses a named easing and duration from `src/lib/motion.ts` (CSS: `--ease-*`, `--dur-*`, Tailwind `ease-settle`, `duration-450`). No played-once animation over 1.2 s. Staggers: char 0.03, word 0.05, line 0.08, item 0.12; a group starts its last member by 0.6 s (`staggerStep`).
- No bounce anywhere except `ease.seat`, at most once per screen (selector chip, form tick). Never on headlines, never in WebGL.
- Played once: trigger with `viewport={inViewOnce}` (top crosses 82%). Scrubbed: `useScroll` → `useSpring(…, scrubSpring)` (the hero's stage and the statement's ink: `stageSpring`, closer to the finger). Text that inks in with the scroll is complete by the time its section settles on screen, never still inking on the way out. Only the hero and the range pin (the range on roomy screens only); nothing hijacks the wheel; no vertical scroll snap (horizontal swipe rows on compact may snap, see `docs/design/mobile.md`).
- The five signature moves: mask rise (`LineReveal`), rule draw (`SectionRule` / `RuleDraw`), close (two parts meet over the last 24–48 px, 0.7 s `ease.join`), ink-in (18% → 100%), image reveal (`moves.imageReveal`); plus the components picked in `docs/reference/components-v2/README.md`, adapted to our easings, durations and reduced-motion rules. Copied code goes in `src/components/fx/` (ThreeUI in `src/components/fx/three/`), with a top comment naming the source and its MIT licence. Invent nothing else.
- Hover: colour 0.3 s `ease.ui`; movement 0.45 s `ease.settle`. Cards never lift or scale; the image inside scales 1 → 1.03.
- Cards arrive with the close move (`FloatCard` does it). Live-looking states (LiveDot ping, ProgressTick running, `grad-drift`) are CSS idle loops (`idle` in motion.ts: drift 48 s, live 2.4 s, tick 6 s) and stop under reduced motion.
- Lenis is the single root instance (`src/components/providers/smooth-scroll.tsx`; not on touch screens), stepped from Motion's frame loop; `useScroll` just works. Use `useLenis()` for programmatic scroll. Never mount another Lenis or wrap the page in one.
- Continuous idle loops (the drift, live dots, running ticks) are CSS animations, not Motion.

## Quality bar

Professional and restrained: it must sit beside Arclin, Q Industrial, Dinesen and Kōzōwood without looking cheaper. One idea per screen. Never cartoony, never over-lit, no glows for decoration (the gradient grounds' soft glows are the ground itself, not decoration on top). Gold is only light (the hero "Now the bond." fill, the footer glint, thin rules, the button hover glint, eyebrow text, progress ticks, the faint top-right warm light in the gradients): never a CTA fill, never a large area, never inside the product module. Green is ground. Mint (`--highlight`) is for phrases on green and dark, never a fill. Lid colours stay inside the product module and never touch the green band. Compare your section side by side with its named references (direction.md section 4) before calling it done.

## Hydration, reduced motion, failsafes

- Sections are Server Components with small client leaves. `next/dynamic` with `ssr: false` is not allowed in Server Components: use `ClientOnly` or a client wrapper file.
- No `Math.random()`, `Date.now()`, `window` or theme reads in render. Theme-dependent UI: `useMounted()` first, or pure CSS via tokens.
- Reduced motion: use `usePrefersReducedMotion()` (hydration-safe), never Motion's `useReducedMotion`. `MotionConfig reducedMotion="user"` already drops transforms; every reveal must still end visible, as a 0.2 s opacity fade (`reducedFade`). No Lenis, no pins, no scrub, counters show final values, video does not autoplay.
- Hidden first frames: anything Motion renders hidden on the server gets `data-reveal` (the primitives do this). Without JS a `<noscript>` style shows it; if hydration has not happened after 2.5 s, CSS shows it; `html.js-ready` (added on hydration) turns the failsafe off.
- `LineReveal lines={[…]}` from a Server Component: give every JSX line a key (`<Fragment key="l1">A <em>b</em></Fragment>`), or React's prerender reports "Each child in a list should have a unique key". Plain strings need no key.
- Keyboard: focus ring is global (2 px `--focus`, 3 px offset); do not remove it. Every interactive element is a real `button` or `a`.

## Verify before you report

1. `npm run lint`, `npx tsc --noEmit`, `npm run build`: all pass.
2. Capture at 1840 (`--size 1840x1000`), 1440 and 390, light and dark, and look at every frame:
   `node scripts/research/capture.mjs http://localhost:3000/ --out <dir> --name <slug> [--mobile] [--dark]`
   and for motion `node scripts/research/motion.mjs http://localhost:3000/ --out <dir> --name <slug> [--mobile]`.
   Write captures to a scratch directory, not into `src/` or `public/`.
3. Check the console is clean (no hydration or key warnings) and test with `prefers-reduced-motion: reduce` and the keyboard.
