# Installable components for the home page

Research date: 2026-12-11. Lane: real code we can install or adapt (not visual inspiration).
Sources: Originkit, 21st.dev, and the open-source libraries that 21st.dev re-lists.

Short version: almost every job has a free, account-free route with an MIT-style licence that already imports from `motion/react`. The account-only items worth a login are a small set of on-brand "glue" effects (section 4). The ranked shortlist is at the end (section 6).

## 1. How to read this

- **Preview** column: the still I looked at, in `shots/`. Clip sheets read left to right, top to bottom. "not viewed" means I read the registry entry or the source but did not see it move; treat the description as second-hand.
- **Fit** column, against Next.js 16, React 19, Tailwind 4, `motion` (the project has `motion@15.0.2`), Lenis:
  - **A** drop in: imports `motion/react` or nothing, no extra runtime dependency.
  - **B** small change: one import rename (`framer-motion` to `motion/react`), a small extra dependency, or a prop to switch off.
  - **C** port: the behaviour is right but the code leans on something we do not use (GSAP, three.js for a small effect) and must be rewritten.
  - **?** code not readable without an account, so fit is inferred from the registry's dependency list only.
- "Reduced motion: no" means the source contains no `useReducedMotion`, `prefers-reduced-motion` or `motion-reduce`. It was checked by searching the registry source, not by running it.

### Things that apply to every install in this project

1. **No `components.json` yet.** Every `npx shadcn@latest add …` command needs `npx shadcn@latest init` first, or the file can be copied by hand from the registry JSON URL given in section 2 (each JSON holds the full source in `files[].content`). Commands are written here in the `npx shadcn@latest add @namespace/name` form; Fancy Components and Skiper UI print the same thing as `pnpm dlx shadcn add …` on their own pages. No command was run.
2. **`cn` helper differs.** These components import `cn` from `@/lib/utils` and expect `clsx` + `tailwind-merge` behaviour. The project has `src/lib/cn.ts`, a plain join that accepts strings only. Either add `clsx` and `tailwind-merge` and re-export from `@/lib/utils`, or fix the import and any object-style class arguments per file.
3. **Motion version.** Everything here was written against Motion 11 or 12. The project is on `motion@15.0.2`. I confirmed that `motion/react` in the installed version still exports every hook these components use (`motion`, `AnimatePresence`, `useScroll`, `useTransform`, `useSpring`, `useInView`, `useVelocity`, `useAnimationFrame`, `useMotionValueEvent`, `useReducedMotion`, `useAnimate`, `stagger`). I did not run any component against v15. React Bits registry entries pin `motion@^12.23.12`, so let the CLI install nothing and copy those files by hand.
4. **Existing primitives.** `src/components/ui/` already has `counter.tsx`, `reveal.tsx` and `split-words.tsx`. Several jobs below are an upgrade to those rather than a new install.

## 2. Sources, licences and how code is obtained

| Source | Licence (where checked) | Install route | Account or payment |
| --- | --- | --- | --- |
| [Magic UI](https://magicui.design) | MIT (GitHub `magicuidesign/magicui`) | `npx shadcn@latest add @magicui/<name>`; JSON at `https://magicui.design/r/<name>.json` | None |
| [Motion Primitives](https://motion-primitives.com) | MIT (GitHub `ibelick/motion-primitives`) | `npx motion-primitives@latest add <name>`; JSON at `https://motion-primitives.com/c/<name>.json` | None |
| [Fancy Components](https://www.fancycomponents.dev) | MIT (GitHub `danielpetho/fancy`) | `npx shadcn@latest add @fancy/<name>`; JSON at `https://fancycomponents.dev/r/<name>.json` | None |
| [React Bits](https://reactbits.dev) | MIT + Commons Clause (GitHub `DavidHDev/react-bits`; GitHub reports it as a non-standard licence): free in a client site, may not be resold or redistributed as components | `npx shadcn@latest add @react-bits/<Name>-TS-TW`; JSON at `https://reactbits.dev/r/<Name>-TS-TW.json` | None for the free set |
| [Aceternity UI](https://ui.aceternity.com) | Its own "Aceternity License" (site `/licence`): end products for yourself or clients allowed, redistribution not. 21st.dev labels these MIT; the site does not say MIT | `npx shadcn@latest add @aceternity/<name>`; JSON at `https://ui.aceternity.com/registry/<name>.json` | None for free components; some entries return 401 (paid) |
| [Paper Shaders](https://shaders.paper.design) | Apache-2.0 (npm and GitHub `paper-design/shaders`) | `npm i @paper-design/shaders-react@0.0.84` (pin it; the README warns of breaking changes under 0.0.x) | None |
| [Cult UI](https://www.cult-ui.com) | MIT (GitHub `nolly-studio/cult-ui`) | `npx shadcn@latest add @cult-ui/<name>` | None |
| [Skiper UI](https://skiper-ui.com) | Stated in each source file: "Free to use and modify in both personal and commercial projects. Attribution to Skiper UI is required when using the free version." | `npx shadcn@latest add @skiper-ui/skiperNN`; JSON at `https://skiper-ui.com/registry/skiperNN.json` | None for free items, but attribution is a condition |
| [SmoothUI](https://smoothui.dev) | MIT (GitHub `educlopez/smoothui`) | JSON at `https://smoothui.dev/r/<name>.json` | None |
| [Eldora UI](https://www.eldoraui.site) | MIT (GitHub `karthikmudunuri/eldoraui`) | JSON at `https://www.eldoraui.site/r/<name>.json` | None |
| [shadcn/ui](https://ui.shadcn.com), [coss ui](https://coss.com/ui) | shadcn MIT. Origin UI repo (`cosscom/ui`) MIT; coss ui licence not checked separately | `npx shadcn@latest add accordion`, `npx shadcn@latest add @coss/accordion` | None |
| [shadcnmaps](https://shadcnmaps.com) | **No licence stated** (GitHub `LGLabGreg/shadcnmaps` has none; 21st.dev says "no-license") | `npx shadcn@latest add @shadcnmaps/india`; JSON at `https://shadcnmaps.com/r/india.json` | None, but ask the author before shipping |
| npm packages | `@number-flow/react` MIT, `cobe` MIT, `dotted-map` MIT, `media-chrome` MIT | `npm i <pkg>` | None |
| [21st.dev](https://21st.dev) community | Per component, shown on the page; many are "unknown" or "no-license" | `npx shadcn@latest add "https://21st.dev/r/<user>/<slug>?api_key=$API_KEY_21ST"` | API key; free plan 2 installs a day |
| [Originkit](https://www.originkit.dev) | Proprietary, client sites allowed | `npx originkit login`, then `npx originkit add <name>` | Account; free plan 3 components and 3 sections a day |
| Olivier Larose tutorial repos (GitHub `olivierlarose/*`) | **No licence** on any of the ten tutorial repos checked (`awwwards-landing-page`, `awwwards-side-menu`, `curved-menu`, `nav-menu`, `sticky-footer`, `zoom-parallax`, `cards-parallax`, `magnetic-button`, `sticky-cursor`, `text-opacity-scroll`); of the account's 75 public repos only two unrelated ones carry one | Read for technique only, rewrite | None |

All registry JSON URLs for the items recommended below returned 200 with source today, except where noted.

## 3. Candidates by job

### 3.1 Text reveal and split text (line, word, character, masks)

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Vertical Cut Reveal | Fancy Components | [docs](https://www.fancycomponents.dev/docs/components/text/vertical-cut-reveal), [21st](https://21st.dev/@danielpetho/components/vertical-cut-reveal) | Splits by character, word or line; each unit rises from below an overflow mask with a stagger, line after line. Mixed emoji and text survive the split | `motion` | MIT | `npx shadcn@latest add @fancy/vertical-cut-reveal` | No | A. `motion/react`, forwardRef API with `startAnimation()`. Reduced motion: no | `shots/21st-vertical-cut-reveal.jpg` |
| Text Effect | Motion Primitives | [docs](https://motion-primitives.com/docs/text-effect), [21st](https://21st.dev/@ibelick/components/text-effect) | Per character, word or line with presets (blur, fade, slide, scale); in the clip, characters fade in left to right. No mask by default | `motion` | MIT | `npx motion-primitives@latest add text-effect` | No | A. Reduced motion: no | `shots/21st-text-effect.jpg` |
| Text Animate | Magic UI | [docs](https://magicui.design/docs/components/text-animate) | Same idea as Text Effect, with a `by` prop (text, word, character, line) and a set of named animations | `motion` | MIT | `npx shadcn@latest add @magicui/text-animate` | No | A. Reduced motion: no | not viewed |
| Scroll Text Reveal | Originkit | [page](https://www.originkit.dev/components/scroll-text-reveal) | Masked-line reveal; characters roll up out of the baseline with a slight blur as the block enters view | `framer-motion`, `gsap` | Proprietary | `npx originkit add scroll-text-reveal` | Yes | C. GSAP in the dependency list | `shots/originkit-scroll-text-reveal.jpg` |
| Mask Text Reveal | Originkit | [page](https://www.originkit.dev/components/mask-text-reveal) | A clip-path wipe across a whole headline from left, right, top, bottom or centre | `framer-motion` | Proprietary | `npx originkit add mask-text-reveal` | Yes | ? (B by dependency list) | `shots/originkit-mask-text-reveal.jpg` |
| Typography scroll (skiper31) | Skiper UI | [page](https://skiper-ui.com/v1/skiper31) | Letter-by-letter reveals driven by scroll position | `framer-motion`, `lenis` | Free with attribution | `npx shadcn@latest add @skiper-ui/skiper31` | No | B. Rename import; already built on Lenis | not viewed |
| Split Text | React Bits | [docs](https://reactbits.dev/text-animations/split-text) | Character, word or line split on scroll | `gsap`, `@gsap/react` | MIT + Commons Clause | `npx shadcn@latest add @react-bits/SplitText-TS-TW` | No | C. GSAP | not viewed |

- **First choice: Fancy Components Vertical Cut Reveal.** It is the only free one that does the masked rise (the overflow clip per line) out of the box, and it covers all three split levels. `shots/21st-vertical-cut-reveal.jpg`
- **Fallback: Motion Primitives Text Effect**, for softer body-copy entrances (blur and fade presets). `shots/21st-text-effect.jpg`
- For Hindi lines ("जब जोड़ हो मजबूत…"): none of these was tested with Devanagari. Character splitting breaks conjuncts and matras; use word or line splitting for Hindi. Unverified.

### 3.2 Scroll-linked text highlight

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Text Reveal | Magic UI | [docs](https://magicui.design/docs/components/text-reveal) | A 200vh section with a sticky paragraph; each word's opacity is mapped to its slice of `scrollYProgress`, over a 30% ghost copy | `motion` | MIT | `npx shadcn@latest add @magicui/text-reveal` | No | A. 60 lines, `useScroll` + `useTransform`, has `dark:` classes. Reduced motion: no | not viewed (source read in full) |
| Scroll word reveal | Motion (official example) | [21st](https://21st.dev/@motiondotdev/components/motion-scroll-word-reveal) | Same pattern in a dark card: words go from dim to white as the scroll bar advances, with a small "scroll to reveal" label | `motion` | MIT per 21st | 21st install command | 21st key | A | `shots/21st-motion-scroll-word-reveal.jpg` |
| Text Gradient Scroll | Bundui | [21st](https://21st.dev/@bundui/components/text-gradient-scroll) | Paragraph starts pale grey; words (or letters) turn solid black in reading order as you scroll | `framer-motion` | MIT (GitHub `bundui/components`) | 21st install command, or the Bundui repo | 21st key for the CLI route | B. Rename import | `shots/21st-text-gradient-scroll.jpg` |
| Scroll Text Highlight | Originkit | [page](https://www.originkit.dev/components/scroll-text-highlight) | Dim paragraph on black that lights word by word (or letter by letter) with a soft blur at the leading edge | `gsap` | Proprietary | `npx originkit add scroll-text-highlight` | Yes | C. GSAP | `shots/originkit-scroll-text-highlight.jpg` |
| Block Text Reveal | Originkit | [page](https://www.originkit.dev/components/block-text-reveal) | Solid blocks cover each line and clear off word by word; selected words keep a coloured highlight box | none listed | Proprietary | `npx originkit add block-text-reveal` | Yes | ? | `shots/originkit-block-text-reveal.jpg` |
| Scroll Fill Headline | 21st community (Sajad Entesari) | [21st](https://21st.dev/@sajad/components/scroll-fill-headline) | Large serif headline whose words fill from grey to black on scroll, with small objects set into the line | `motion`, `clsx`, `tailwind-merge` | MIT | 21st install command | 21st key | A | `shots/21st-stills-sheet.jpg` (tile 1, still only) |

- **First choice: Magic UI Text Reveal.** Free, 60 lines, already the Motion + sticky pattern Lenis works with. Restyle the type; the mechanism is the part to take.
- **Fallback: Bundui Text Gradient Scroll** if we want the letter-level version. `shots/21st-text-gradient-scroll.jpg`
- What the effect looks like in motion: `shots/21st-motion-scroll-word-reveal.jpg`.

### 3.3 Number counters

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NumberFlow | `@number-flow/react` | [site](https://number-flow.barvian.me/) | Each digit rolls independently to its new value; formats with `Intl.NumberFormat` (useful for "51 tons", "7,000 sq ft") | none beyond the package (25 KB unpacked); peer React 18 or 19 | MIT | `npm i @number-flow/react` | No | A. Not Motion-based, so no conflict | not viewed |
| Number Ticker | Magic UI | [docs](https://magicui.design/docs/components/number-ticker) | Spring count-up from a start value when the element enters view | `motion` | MIT | `npx shadcn@latest add @magicui/number-ticker` | No | A. Reduced motion: no | not viewed |
| Sliding Number | Motion Primitives | [docs](https://motion-primitives.com/docs/sliding-number) | Odometer: each digit is a column that slides | `motion`, `react-use-measure` | MIT | `npx motion-primitives@latest add sliding-number` | No | A | not viewed |
| Count Up | React Bits | [docs](https://reactbits.dev/text-animations/count-up) | Count-up on view with separator and direction options | `motion` | MIT + CC | `npx shadcn@latest add @react-bits/CountUp-TS-TW` | No | A. Handles reduced motion. Pins `motion@^12` | not viewed |
| Number Ticker | Fancy Components | [docs](https://www.fancycomponents.dev/docs/components/text/basic-number-ticker), [21st](https://21st.dev/@danielpetho/components/basic-number-ticker/fancy-basic-number-ticker) | Count-up used in dashboard tiles | `motion` | MIT | `npx shadcn@latest add @fancy/basic-number-ticker` | No | A | `shots/21st-stills-sheet.jpg` (tile 2, still only) |
| Rolling Counter | Originkit | [page](https://www.originkit.dev/components/rolling-counter) | Odometer digit strips with a carry ripple; built as a plus/minus stepper | none listed | Proprietary | `npx originkit add rolling-counter` | Yes | ? | none (registry has no preview clip) |

- **First choice: NumberFlow.** Purpose-built, tiny, React 19 peer range, digit-level roll reads as "machine counter", which suits production figures.
- **Fallback: Magic UI Number Ticker**, or keep the project's own `ui/counter.tsx`.
- I did not watch any counter move. This job is low risk; the choice is on dependency and licence facts.

### 3.4 Marquee and logo ticker

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Scroll Based Velocity | Magic UI | [docs](https://magicui.design/docs/components/scroll-based-velocity), [21st](https://21st.dev/@dillionverma/components/scroll-based-velocity) | Two rows of large text running in opposite directions; speed and direction follow scroll velocity | `motion` | MIT | `npx shadcn@latest add @magicui/scroll-based-velocity` | No | A. Handles reduced motion | `shots/21st-scroll-based-velocity.jpg` |
| Marquee | Magic UI | [docs](https://magicui.design/docs/components/marquee) | CSS-only infinite row or column, pause on hover, reverse; any children (logos, cards) | none | MIT | `npx shadcn@latest add @magicui/marquee` | No | A. No JS animation at all; handles reduced motion | not viewed |
| Logo Loop | React Bits | [docs](https://reactbits.dev/animations/logo-loop) | Logo ticker with fade edges and hover slow-down | none | MIT + CC | `npx shadcn@latest add @react-bits/LogoLoop-TS-TW` | No | A. Handles reduced motion | not viewed |
| Infinite Slider | Motion Primitives | [docs](https://motion-primitives.com/docs/infinite-slider) | Motion-driven marquee with a separate hover speed | `motion`, `react-use-measure` | MIT | `npx motion-primitives@latest add infinite-slider` | No | A | not viewed |
| Sync Scroll | Originkit | [page](https://www.originkit.dev/components/sync-scroll) | One line of heavy caps that reverses and speeds up with the scroll input | none listed | Proprietary | `npx originkit add sync-scroll` | Yes | ? | `shots/originkit-sync-scroll.jpg` |
| Gooey Marquee | 21st community (Ali Imam) | [21st](https://21st.dev/@designali-in/components/gooey-marquee) | Text scrolls through a window; at both edges the letters melt into black blobs (a blurred copy under a high-contrast filter) | none listed | **unknown** | 21st install command | 21st key | Licence blocks direct use. The trick is reproducible with Fancy's `gooey-svg-filter` (MIT, no deps) | `shots/21st-gooey-marquee.jpg` |
| Engraved Client Plates | Tactile UI (Ciprian Titire) | [21st](https://21st.dev/@cipriantitire/components/engraved-client-plates) | Client logos rendered as engraved metal name plates in a row | none listed | MIT | 21st install command | 21st key | ? Looks CSS-only | `shots/21st-stills-sheet.jpg` (tile 3, still only) |

- **First choice: Magic UI Scroll Based Velocity** for the big type band (for example the tagline or the four product codes). `shots/21st-scroll-based-velocity.jpg`
- **Fallback: Magic UI Marquee** for logo or dealer rows: no dependency, CSS only.
- Worth borrowing as an idea, not as code: the gooey edge of `shots/21st-gooey-marquee.jpg`. It reads as glue and costs one SVG filter.

### 3.5 Magnetic buttons and button hover effects

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Magnetic | Motion Primitives | [docs](https://motion-primitives.com/docs/magnetic) | Wrapper: any child is pulled toward the pointer inside a range, with spring options and an `actionArea` (self, parent, global) | `motion` | MIT | `npx motion-primitives@latest add magnetic` | No | A. Reduced motion: no; no pointer-type guard | docs page opened (`raw/oss/mp-magnetic/`), but the capture shows only a still "Submit" button; the pull was not seen |
| Magnet | React Bits | [docs](https://reactbits.dev/animations/magnet) | Same behaviour, no library | none | MIT + CC | `npx shadcn@latest add @react-bits/Magnet-TS-TW` | No | A. Handles reduced motion | not viewed |
| Arrow Fill Button | Hyperiux Vault | [21st](https://21st.dev/@hyperiux/components/arrow-fill-button) | Outlined pill; on hover a fill sweeps in from the arrow circle until the pill is solid and the arrow sits in a white disc | `lucide-react` | MIT | 21st install command | 21st key | A. CSS transitions only | `shots/21st-arrow-fill-button.jpg` |
| FlowButton | 21st community (Kain Xu) | [21st](https://21st.dev/@xubohuah/components/flow-button) | A disc grows from the centre to flood the pill dark, the arrow swaps sides | `lucide-react` | MIT | 21st install command | 21st key | A. CSS only | `shots/21st-flow-button.jpg` |
| Interactive Hover Button | Magic UI | [docs](https://magicui.design/docs/components/interactive-hover-button) | A dot expands to fill the button while the label slides and an arrow appears | `lucide-react` | MIT | `npx shadcn@latest add @magicui/interactive-hover-button` | No | A. CSS only, 1 KB | not viewed |
| Label Slide Button | Originkit | [page](https://www.originkit.dev/components/label-slide-button) | Label rolls to a stacked duplicate, icon badge slides out and back, fill turns orange | `framer-motion`, `motion` | Proprietary | `npx originkit add label-slide-button` | Yes | ? | `shots/originkit-label-slide-button.jpg` |
| Arrow Reveal Button | Originkit | [page](https://www.originkit.dev/components/arrow-reveal-button) | The circular icon badge scales until it covers the whole pill, arrow centred | `framer-motion`, `motion` | Proprietary | `npx originkit add arrow-reveal-button` | Yes | ? | `shots/originkit-arrow-reveal-button.jpg` |
| Magnetic Hover Button | Originkit | [page](https://www.originkit.dev/components/magnetic-hover-button) | Pill drifts toward the cursor from a distance and wipes to a second colour on hover | `framer-motion` | Proprietary | `npx originkit add magnetic-hover-button` | Yes | ? | `shots/originkit-magnetic-hover-button.jpg` |
| **Venom Button** | Originkit | [page](https://www.originkit.dev/components/venom-button) | Glossy black pill whose surface throws out thin viscous strands that reach for the cursor, stick to it, stretch as it moves away, then snap back with small splats | none listed | Proprietary | `npx originkit add venom-button` | Yes | ? Probably canvas or SVG; no library in the list | `shots/originkit-venom-button.jpg` |

- **First choice: Motion Primitives Magnetic** as the wrapper, around a CSS fill in the manner of Arrow Fill Button. The two together are the standard Awwwards CTA and cost one small file.
- **Fallback: React Bits Magnet** (no dependency, reduced motion handled).
- **The one to log in for: Originkit Venom Button.** It is the closest thing in either catalogue to adhesive stringing between two surfaces. One use (the main dealer enquiry CTA) would be enough. See section 4.

### 3.6 Custom cursor and cursor followers

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cursor | Motion Primitives | [docs](https://motion-primitives.com/docs/cursor) | Renders any React node as the cursor with a spring; `attachToParent` scopes it to one element (an image, a video, a card), with enter/exit variants | `motion` | MIT | `npx motion-primitives@latest add cursor` | No | A. Reduced motion: no; no pointer-type guard in source | not viewed |
| Smooth Cursor | Magic UI | [docs](https://magicui.design/docs/components/smooth-cursor) | Replaces the pointer with a spring-driven arrow that rotates into the direction of travel | `motion` | MIT | `npx shadcn@latest add @magicui/smooth-cursor` | No | A. Checks `(pointer: fine)` itself. Reduced motion: no | not viewed |
| Circle Cursor | Originkit | [page](https://www.originkit.dev/components/circle-cursor) | Three soft blobs chase the pointer at different speeds and fuse into one gooey shape when close | none listed | Proprietary | `npx originkit add circle-cursor` | Yes | ? | `shots/originkit-circle-cursor.jpg` |
| Dot Cursor | Originkit | [page](https://www.originkit.dev/components/dot-cursor) | In the clip: a small dot with a tapering green ribbon trailing behind it. The registry text describes a dot that becomes a ring over buttons and an underline over links; the clip does not show that | none listed | Proprietary | `npx originkit add dot-cursor` | Yes | ? | `shots/originkit-dot-cursor.jpg` |
| Fluid Magnetic Cursor | 21st community (Hossain Jahed) | [21st](https://21st.dev/@jahed/components/magnetic-cursor) | Black blob cursor that stretches with velocity, snaps to and wraps a button, inverts contrast | `gsap`, `vecteur` | unknown | 21st install command | 21st key | C. GSAP, and no licence | `shots/21st-magnetic-cursor.jpg` |
| Blob Cursor | React Bits | [docs](https://reactbits.dev/animations/blob-cursor) | Gooey blob follower | `three@^0.180.0` listed | MIT + CC | `npx shadcn@latest add @react-bits/BlobCursor-TS-TW` | No | C. three.js for a cursor is too heavy | not viewed |

- **First choice: Motion Primitives Cursor.** One component covers the page cursor, the "Play" label over the film (3.15) and a "View" label over product cards.
- **Fallback: Magic UI Smooth Cursor.**
- If the Originkit login happens anyway, Circle Cursor is the on-brand follower (drops merging). `shots/originkit-circle-cursor.jpg`. The same look is two blurred circles under Fancy's `gooey-svg-filter`, so it is not worth one of the daily slots.
- Any custom cursor must be disabled on touch and coarse pointers and under reduced motion. Magic UI Smooth Cursor checks `(pointer: fine)`; Motion Primitives Cursor and Magnetic check neither.

### 3.7 Preloader

No open-source library in the list ships a full-page preloader. Everything good is behind one of the two accounts, and all of it is simple enough to rebuild in Motion.

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Masthead Reveal | Originkit | [page](https://www.originkit.dev/components/masthead-reveal) | Full-screen overlay on warm off-white. Each letter of one large word rises out of a baseline mask as loading passes its share; a hairline rule draws underneath with a three-digit count at the right; at 100 the word lifts away and the sheet slides up | none listed | Proprietary | `npx originkit add masthead-reveal` | Yes | ? | `shots/originkit-masthead-reveal.jpg` |
| Variable Font Weight Preloader | 21st community (Kedhareswer Naidu) | [21st](https://21st.dev/@kedhareswer/components/weight-sweep-preloader) | Giant "000" to "100" counter cropped at the bottom edge; the numerals start as hairline outlines and gain weight to black as the count rises; ruler ticks at the top; then the panel lifts to show the page | none listed | MIT | 21st install command | 21st key | ? Needs a variable font with a wide weight axis | `shots/21st-weight-sweep-preloader.jpg` |
| Hairline Loader | Originkit | [page](https://www.originkit.dev/components/hairline-loader) | Black screen, a hairline ruler draws left to right with the percentage riding its tip, then the sheet splits | none listed | Proprietary | `npx originkit add hairline-loader` | Yes | ? | `shots/originkit-hairline-loader.jpg` |
| Tiles Loader | Originkit | [page](https://www.originkit.dev/components/tiles-loader) | Square tiles ink in at random behind a blend-mode percentage, then shrink away on a diagonal | none listed | Proprietary | `npx originkit add tiles-loader` | Yes | ? | `shots/originkit-tiles-loader.jpg` |
| Logo Trace Loader | 21st community (dqnamo) | [21st](https://21st.dev/@dqnamo/components/logo-trace-loader) | Traces the outline of an SVG logo with a stroke, fills it, then reveals the content | none listed | MIT | 21st install command | 21st key | ? | not copied; raw sheet in `raw/21st/logo-trace-loader-clip.jpg` |
| Indian Doorway Scroll Preloader | 21st community (Kedhareswer Naidu) | [21st](https://21st.dev/@kedhareswer/components/darwaza-preloader) | An illustrated haveli doorway whose doors open on scroll and the camera passes through into the page | none listed | MIT | 21st install command | 21st key | Illustration-dependent; the drawing is the effect, and it is not ours | `shots/21st-darwaza-preloader.jpg` |

- **First choice: Originkit Masthead Reveal**, with "GREENLINE" as the word. It needs no assets, it is typographic, and the baseline rule doubles as a "green line". `shots/originkit-masthead-reveal.jpg`
- **Fallback: 21st.dev Variable Font Weight Preloader**, if the chosen display face has a weight axis. `shots/21st-weight-sweep-preloader.jpg`
- Both are account-gated. Both are roughly 80 lines of Motion (`AnimatePresence`, a clip per letter, one progress value), so writing it from the stills is a realistic third route that uses no allowance.
- Logo Trace Loader is the right idea if the logo is the only fixed asset: draw the Greenline mark, then fill it.

### 3.8 Animated and shader backgrounds (grain, mesh, liquid)

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Metaballs** | Paper Shaders | [docs](https://shaders.paper.design/metaballs) | Up to 20 coloured balls that drift, touch and merge into one smooth organic mass with soft colour blending inside; colours, count, size and speed are props | none (zero-dependency canvas shader); peer React 18 or 19 | Apache-2.0 | `npm i @paper-design/shaders-react@0.0.84`, then `import { Metaballs } from '@paper-design/shaders-react'` | No | A. No three.js. Set `speed={0}` for a static frame under reduced motion | `shots/oss-paper-metaballs.jpg` |
| Grain Gradient | Paper Shaders | [docs](https://shaders.paper.design/grain-gradient) | Soft colour fields with a heavy film-grain dither; shapes: corners, wave, dots, truchet, ripple, blob | same package | Apache-2.0 | same package | No | A | `shots/oss-paper-grain-gradient.jpg` |
| Mesh Gradient, Liquid Metal, Warp, Water, Paper Texture | Paper Shaders | [docs](https://shaders.paper.design/) | Same package: about 30 shaders in all, including a paper-fibre texture and a water distortion that can sit over an image | same package | Apache-2.0 | same package | No | A | not viewed individually |
| MetaBalls | React Bits | [docs](https://reactbits.dev/animations/meta-balls) | Raw-WebGL metaballs with props named `gooeyness`, `stickiness`, `stretch`, `clumpFactor`, a cursor ball, and `solid`, `outline` and `contour` variants | none | MIT + CC | `npx shadcn@latest add @react-bits/MetaBalls-TS-TW` | No | A. Handles reduced motion. 23 KB source | not viewed (props read from source) |
| Liquid Ether | React Bits | [docs](https://reactbits.dev/backgrounds/liquid-ether) | A full fluid simulation: glowing liquid swirls under the cursor, coloured by flow speed; has `viscosity`, `lightMode` and an idle auto-demo | none (own WebGL; earlier versions used three.js) | MIT + CC | `npx shadcn@latest add @react-bits/LiquidEther-TS-TW` | No | A. Handles reduced motion. 29 KB source; a fluid solver costs GPU on low-end phones | `shots/oss-reactbits-liquid-ether.jpg` |
| Grainient, Noise | React Bits | [grainient](https://reactbits.dev/backgrounds/grainient) | Grainy animated gradient; `Noise` is a film-grain overlay canvas | none | MIT + CC | `@react-bits/Grainient-TS-TW`, `@react-bits/Noise-TS-TW` | No | A. Both handle reduced motion | not viewed |
| Acrylic Pour | Originkit | [page](https://www.originkit.dev/components/acrylic-pour) | A fluid simulation that pours flat layers of paint from a wandering stream until the frame is covered in concentric, marbled rings; the demo palette is orange, sand, deep green, navy and white | none listed | Proprietary | `npx originkit add acrylic-pour` | Yes | ? | `shots/originkit-acrylic-pour.jpg` |
| Interactive Droplets | Originkit | [page](https://www.originkit.dev/components/interactive-droplets) | Raymarched droplets trail the cursor and merge into one stretched, oily body with necks between the masses | `three` | Proprietary | `npx originkit add interactive-droplets` | Yes | ? three.js | `shots/originkit-interactive-droplets.jpg` |
| Membrane Bloom | Originkit | [page](https://www.originkit.dev/components/membrane-bloom) | Eight orbiting metaballs rendered as a lit surface with stretched webs between discs | none listed | Proprietary | `npx originkit add membrane-bloom` | Yes | ? | `shots/originkit-membrane-bloom.jpg` |
| SDF Blob Transition | SmoothUI | [21st](https://21st.dev/@educalvolpz/components/sdf-blob-transition) | Blobs grow, warp and merge to carry one coloured panel into the next. Its own demo text says it falls back to an instant swap under reduced motion | `framer-motion` | MIT | 21st install command; SmoothUI registry name not confirmed | 21st key for the CLI route | B | `shots/21st-sdf-blob-transition.jpg` |
| Grainient | HonestUI | [21st](https://21st.dev/@connor_b10a638f/components/honest-grainient) | Slow blurred two-tone gradient with grain | `ogl` | MIT | 21st install command | 21st key | B. Adds `ogl` | `shots/21st-honest-grainient.jpg` |
| Fluid Field | ThreeUI (Meng To) | [21st](https://21st.dev/@mengto/components/fluid-field) | Soft blue-violet ribbons flowing diagonally on black | none listed | MIT | 21st install command | 21st key | ? | `shots/21st-fluid-field.jpg` |

- **First choice: Paper Shaders `Metaballs`**, with `GrainGradient` or `PaperTexture` from the same package for grain. One Apache-2.0 dependency, no three.js, React 19 in the peer range, and the merging-blob picture is the liquid-bond idea in its plainest form. Colour it with the four lid colours and it becomes the product story. `shots/oss-paper-metaballs.jpg`
- **Fallback: React Bits `MetaBalls`** (cursor interaction and explicit `stickiness` and `stretch` controls) or `LiquidEther` for a hero that reacts to the pointer. `shots/oss-reactbits-liquid-ether.jpg`
- **The one to log in for: Originkit Acrylic Pour.** A poured, layered, viscous surface is closer to resin than any gradient. See section 4.

### 3.9 Image reveal and parallax

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| In View | Motion Primitives | [docs](https://motion-primitives.com/docs/in-view) | A wrapper that plays any Motion variants when its child enters the viewport; pair it with a `clip-path: inset()` variant for a mask reveal | `motion` | MIT | `npx motion-primitives@latest add in-view` | No | A | not viewed |
| Zoom Parallax | Efferd (Shaban) | [21st](https://21st.dev/@shaban/components/zoom-parallax) | A pinned collage of seven images at different scales; as you scroll, the centre image grows to full bleed and the rest fly outward | `framer-motion` | **unknown** | 21st install command | 21st key | B by code, blocked by licence. The technique comes from an Olivier Larose tutorial (repo `zoom-parallax`, also unlicensed); rewrite it | `shots/21st-zoom-parallax.jpg` |
| Parallax Scroll, Hero Parallax | Aceternity UI | [parallax-scroll](https://ui.aceternity.com/components/parallax-scroll) | Image grid whose columns travel at different rates; rows of cards sliding in opposite directions | `motion` | Aceternity licence | `npx shadcn@latest add @aceternity/parallax-scroll` | No | A. Reduced motion: no | not viewed |
| Image Fold | Originkit | [page](https://www.originkit.dev/components/imagefold) | The photo unrolls onto the page as if peeled off a cylinder, from any edge, on scroll or on load | none listed | Proprietary | `npx originkit add imagefold` | Yes | ? | `shots/originkit-imagefold.jpg` |
| Fluid Image Reveal | Originkit | [page](https://www.originkit.dev/components/fluid-image-reveal) | A blobby mask opens from the centre and settles into the image rectangle | `gsap`, `three` | Proprietary | `npx originkit add fluid-image-reveal` | Yes | C. GSAP and three.js for one reveal | `shots/originkit-fluid-image-reveal.jpg` |
| Compare / before-after | see 3.11 | | | | | | | | |

- **First choice: Motion Primitives In View plus a clip-path variant, with parallax from `useScroll` and `useTransform`.** No drop-in open component did the masked image reveal we want; this is the smallest route. The project's `ui/reveal.tsx` is already a `whileInView` fade and slide with reduced-motion handling, so the real work is adding a clip-path variant to it, and In View may not be needed at all.
- **Fallback: Originkit Image Fold** for one hero or story image if the login happens. `shots/originkit-imagefold.jpg`
- Pattern worth rebuilding for the manufacturing or film section: the zoom-through of `shots/21st-zoom-parallax.jpg`.

### 3.10 Pinned horizontal scroll or stacked sticky cards (four products)

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Scroll Stack | React Bits | [docs](https://reactbits.dev/components/scroll-stack) | Rounded full-width cards pin near the top and stack; earlier cards scale down and dim; options for blur, tilt, rotation and snap | none | MIT + CC | `npx shadcn@latest add @react-bits/ScrollStack-TS-TW` | No | B. Has its own wheel smoothing (`smoothScroll`, default true): set it to `false` so it does not fight Lenis. Handles reduced motion | `shots/oss-reactbits-scroll-stack.jpg` |
| Stacking Cards | Fancy Components | [docs](https://www.fancycomponents.dev/docs/components/blocks/stacking-cards) | The minimal version: `position: sticky` cards scaled from `useScroll` progress. 2.3 KB | `motion` | MIT | `npx shadcn@latest add @fancy/stacking-cards` | No | A. Reduced motion: no | not viewed |
| Card stack scroll (skiper16) | Skiper UI | [page](https://skiper-ui.com/v1/skiper16) | Sticky card stack with depth, written against Lenis | `framer-motion`, `lenis` | Free with attribution | `npx shadcn@latest add @skiper-ui/skiper16` | No | B. Rename import; matches our scroll stack exactly | not viewed |
| Scrollable Card Stack | SmoothUI | [docs](https://smoothui.dev/docs/components/scrollable-card-stack) | Card stack driven by scroll or drag | `motion` | MIT | JSON `https://smoothui.dev/r/scrollable-card-stack.json` | No | A. Handles reduced motion | not viewed |
| Sticky Scroll Reveal | Aceternity UI | [docs](https://ui.aceternity.com/components/sticky-scroll-reveal) | Text column scrolls on the left while a sticky media panel on the right swaps per item | `motion` | Aceternity licence | `npx shadcn@latest add @aceternity/sticky-scroll-reveal` | No | A | not viewed |
| Scroll Stacking Cards | 21st community (Aakash) | [21st](https://21st.dev/@aakashmehra/components/scroll-stacking-cards) | Site-screenshot cards rise and stack with the previous ones peeking out above as thin tilted edges | `motion`, `lucide-react` | MIT | 21st install command | 21st key | A | `shots/21st-scroll-stacking-cards.jpg` |
| Horizontal Feature Reveal | Hyperiux Vault | [21st](https://21st.dev/@hyperiux/components/horizontal-feature-reveal) | A pinned section that travels sideways: tall image, large index number (01 to 04), title and copy; the next panel's image slides in from the right | `gsap` | MIT | 21st install command | 21st key | C. GSAP ScrollTrigger; the layout is the thing to take | `shots/21st-horizontal-feature-reveal.jpg` |
| Smooth Scroll Slider | Originkit | [page](https://www.originkit.dev/components/smooth-scroll-slider) | Horizontal rail; each slide grows as it nears the centre and shrinks after | none listed | Proprietary | `npx originkit add smooth-scroll-slider` | Yes | ? Wheel-driven, may fight Lenis | `shots/originkit-smooth-scroll-slider.jpg` |

- **First choice: React Bits Scroll Stack** with `smoothScroll={false}`: four cards, one per product, each in its lid colour. `shots/oss-reactbits-scroll-stack.jpg`
- **Fallback: Fancy Components Stacking Cards** (pure Motion, MIT with no clause, smallest).
- If the product section should travel sideways instead: use the layout of `shots/21st-horizontal-feature-reveal.jpg` (image, 01 to 04, name, copy) and write it with a 400vh wrapper, a sticky child and `useTransform(scrollYProgress, [0, 1], ['0%', '-75%'])`. No component needed, and no GSAP.

### 3.11 Product selector or comparison

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Direction Aware Tabs | Cult UI | [docs](https://www.cult-ui.com/docs/components/direction-aware-tabs) | Tabs whose panel slides in from the side you moved toward, with height animated to the new content | `motion`, `react-use-measure` | MIT | `npx shadcn@latest add @cult-ui/direction-aware-tabs` | No | A | not viewed |
| Animated Background + Transition Panel | Motion Primitives | [docs](https://motion-primitives.com/docs/animated-background) | A highlight pill that glides between options (hover or click), and a panel that cross-transitions on change | `motion` | MIT | `npx motion-primitives@latest add animated-background transition-panel` | No | A | not viewed |
| Image Comparison | Motion Primitives | [docs](https://motion-primitives.com/docs/image-comparison) | Two images with a slider, drag or hover | `motion` | MIT | `npx motion-primitives@latest add image-comparison` | No | A | not viewed |
| Before After Slider | BeUI (Saurabh) | [21st](https://21st.dev/@starc007/components/beui-before-after-slider) | Before/after with a divider that bows like a pulled string while dragged, labels in the corners | `motion`, `lucide-react` | MIT | 21st install command | 21st key | A | `shots/21st-beui-before-after-slider.jpg` |
| Compare Slider | Originkit | [page](https://www.originkit.dev/components/compare-slider) | Plain vertical-handle before/after, optional hover-follow | none listed | Proprietary | `npx originkit add compare-slider` | Yes | ? | `shots/originkit-compare-slider.jpg` |
| Spotlight Frames | Originkit | [page](https://www.originkit.dev/components/spotlight-frames) | A horizontal accordion of thin vertical slats, each a centre crop of one image; hover or tap opens one to full width and the rest squeeze | `framer-motion`, `motion` | Proprietary | `npx originkit add spotlight-frames` | Yes | ? | `shots/originkit-spotlight-frames.jpg` |
| Us vs Them Comparison | 21st community (7Ovr) | [21st](https://21st.dev/@olewandowski1/components/comparison-2) | Two static checklist cards side by side | `@remixicon/react` | **no-license** | 21st install command | 21st key | Not usable as code; trivial layout | `shots/21st-comparison-2.jpg` |

- **First choice: Cult UI Direction Aware Tabs** for G3 / G6 / G9 / G11, or for "which adhesive for which material". A selector is a usability feature first; tabs with real content beat a novelty.
- **Fallback: Motion Primitives Animated Background + Transition Panel**, the same thing in two smaller parts.
- **Upgrade if logged in: Originkit Spotlight Frames** with four slats, one per tub. `shots/originkit-spotlight-frames.jpg`
- A before/after slider only earns a place if there is a real pair to show (for example a joint after a water test).

### 3.12 Accordion or FAQ

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Accordion | shadcn/ui | [docs](https://ui.shadcn.com/docs/components/accordion) | Radix accordion: keyboard support, ARIA, CSS height animation | `radix-ui` | MIT | `npx shadcn@latest add accordion` | No | A | not viewed |
| Accordion | coss ui (Base UI) | [docs](https://coss.com/ui/docs/components/accordion) | Same role on Base UI | `@base-ui/react` | see section 2 | `npx shadcn@latest add @coss/accordion` | No | A | not viewed |
| Accordion | Motion Primitives | [docs](https://motion-primitives.com/docs/accordion) | Accordion with Motion variants for the panel; sets `aria-expanded` | `motion` | MIT | `npx motion-primitives@latest add accordion` | No | A. Less complete accessibility than Radix (no roving focus seen in source) | not viewed |
| FAQ Accordion Section ("slit type") | 21st community (Kedhareswer Naidu) | [21st](https://21st.dev/@kedhareswer/components/slit-type-faq) | Huge two-line headline that opens through a slit on entry, a search field, hairline rows with plus signs; the open row becomes a solid colour block | none listed | MIT | 21st install command | 21st key | ? | `shots/21st-slit-type-faq.jpg` |
| Split Panel Image-Synced FAQ | 21st community (Alok) | [21st](https://21st.dev/@aloksivastava1025/components/cue-split-panel-image-synced-faq-features) | Numbered accordion on the left; a tall image on the right cross-fades to match the open item | none listed | MIT | 21st install command | 21st key | ? | `shots/21st-cue-split-panel-image-synced-faq-features.jpg` |
| Accordion OS, FAQ 01 | Originkit | [accordion-os](https://www.originkit.dev/components/accordion-os) | Frosted pills over a photo that cross-fades per item | `framer-motion` | Proprietary | `npx originkit add accordion-os` | Yes | ? | none (no preview clip in the registry) |

- **First choice: shadcn/ui Accordion (Radix)**, styled to the layout of `shots/21st-slit-type-faq.jpg`. Usability is 30% of the Awwwards score and this is where it is won.
- **Fallback: Motion Primitives Accordion.**
- The image-synced split panel (`shots/21st-cue-split-panel-image-synced-faq-features.jpg`) is also a ready answer to "which adhesive for which material": material on the left, the right tub on the right.

### 3.13 Animated theme toggle

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Animated Theme Toggler** | Magic UI | [docs](https://magicui.design/docs/components/animated-theme-toggler) | Sun/moon button. On click it calls `document.startViewTransition` and animates a `clip-path` on the new page snapshot outward from the button (or from the viewport centre). Shapes: circle, square, triangle, diamond, hexagon, rectangle, star. Falls back to an instant swap where the API is missing | `lucide-react` only | MIT | `npx shadcn@latest add @magicui/animated-theme-toggler` | No | A. No Motion needed. Has a controlled mode (`theme` + `onThemeChange`) meant for `next-themes`, which the project already has. Reduced motion: no, add a guard | `shots/21st-animated-theme-toggler.jpg` (see note) |
| Theme toggle (skiper26) | Skiper UI | [page](https://skiper-ui.com/v1/skiper26) | Theme button with several view-transition variants | `framer-motion`, `lucide-react`, `next-themes` | Free with attribution | `npx shadcn@latest add @skiper-ui/skiper26` | No | B. 38 KB source for a toggle | not viewed |
| Theme Toggler | Animate UI | [docs](https://animate-ui.com/docs/components/buttons/theme-toggler) | View-transition toggle on `next-themes` | `next-themes`, `class-variance-authority`, `lucide-react` | MIT + Commons Clause | `npx shadcn@latest add @animate-ui/buttons-theme-toggler` | No | A | not viewed |
| Cinematic Theme Switcher | 21st community (Om) | [21st](https://21st.dev/@rhllom/components/cinematic-theme-switcher) | A small skeuomorphic pill switch with a sun and a moon; the knob slides and the housing goes from white to black. The switch animates, the page does not wipe | `next-themes`, `lucide-react`, `framer-motion` | unknown | 21st install command | 21st key | Licence blocks it | `shots/21st-cinematic-theme-switcher.jpg` |

- **First choice: Magic UI Animated Theme Toggler**, `variant="circle"`, in controlled mode with `next-themes`. It is the circular view-transition wipe that was asked for, free, with one icon dependency.
- **Fallback: Animate UI Theme Toggler.**
- Note on the still: `shots/21st-animated-theme-toggler.jpg` is the 21st.dev listing of a component with the same name and the same described technique (View Transitions clip-path from the button) by a different author. The eight frames show full dark and full light states; none caught the wipe mid-way. I opened Magic UI's own docs page (frames in `raw/oss/mu-theme-toggler/`): it shows the idle button and a props table that confirms `variant` defaults to `"circle"`, `duration` to 400 ms, and that `theme` + `onThemeChange` are documented for `next-themes`. The capture does not click, so I did not see its demo move.
- The wipe is a Chrome, Edge and recent Safari feature. Firefox support was not checked today.

### 3.14 Map of India or globe (market presence)

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `dotted-map` | npm | [repo](https://github.com/NTag/dotted-map) | Generates a dotted SVG map; can be limited to countries (`countries: ['IND']`) and a lat/lng `region`, with pins. Can be precomputed at build time so no map data ships to the browser | `proj4`, `@turf/boolean-point-in-polygon` (build-time if precomputed) | MIT | `npm i dotted-map` | No | A when precomputed in a server component | not viewed alone; it is the engine under World Map below |
| World Map | Aceternity UI | [docs](https://ui.aceternity.com/components/world-map), [21st](https://21st.dev/@manuarora700/components/world-map) | Dotted world map; curved lines draw between city pairs and the end points pulse | `dotted-map`, `motion` | Aceternity licence | `npx shadcn@latest add @aceternity/world-map` | No | A. Uses `next-themes` for dot colour. Reduced motion: no | `shots/21st-world-map.jpg` |
| Dotted Map | Magic UI | [docs](https://magicui.design/docs/components/dotted-map) | Dotted world SVG with lat/lng markers, optional pulse and staggered entry | `svg-dotted-map` (no licence field on npm) | MIT (component) | `npx shadcn@latest add @magicui/dotted-map` | No | A. Reduced motion: no | `shots/oss-magicui-dotted-map.jpg` (docs page: grey dotted world, two flag pins with labels) |
| India map | shadcnmaps | [page](https://shadcnmaps.com/maps/india) | State-level SVG of India: hover and select per state, tooltips, markers, arrow-key navigation, colours from CSS variables. The four states we need are separate regions | none | **none stated** | `npx shadcn@latest add @shadcnmaps/india` | No | A technically (Tailwind 4, no deps, 157 KB of path data). Licence unknown | `shots/21st-nicaragua-map.jpg` shows the same component family on another country; the India page itself was read as text, not viewed |
| Animated Map | Eldora UI | [docs](https://www.eldoraui.site/docs/components/map), [21st](https://21st.dev/@eldoraui/components/map) | Dotted map (North America in the demo) with gradient pins dropping in one by one | `motion` | MIT | JSON `https://www.eldoraui.site/r/map.json` | No | A | `shots/21st-eldora-map.jpg` |
| COBE Globe | `cobe` | [site](https://cobe.vercel.app/), [21st](https://21st.dev/@shuding/components/cobe-globe) | Small WebGL dotted globe with markers, labels and arcs, drag to spin | none; 23 KB unpacked | MIT | `npm i cobe` | No | A. Magic UI's `globe` wrapper pins `cobe@^0.6.4`; current is 2.2.0 | `shots/21st-cobe-globe.jpg` |
| Globe | Originkit | [page](https://www.originkit.dev/components/globe) | three.js globe of land dots with country outlines and markers; the clip rotates across South Asia | `d3-geo`, `three` | Proprietary | `npx originkit add globe` | Yes | C. three.js + d3-geo for a regional story | `shots/originkit-globe.jpg` |

- **First choice: `dotted-map` limited to India, precomputed on the server, with the pin and arc layer taken from Aceternity World Map.** Four states in western and central India do not need a globe; a dotted India with Ahmedabad as the origin and lines growing out to the other three states tells the expansion story. `shots/21st-world-map.jpg` shows the animation layer.
- **Fallback: shadcnmaps India**, the better fit functionally (real state shapes that light up), held back only because no licence is published. Ask the author, or draw four state shapes ourselves.
- A globe (COBE) only if the brief changes to exports.
- **Boundary caution (my judgement, not checked with a lawyer):** every dataset above uses international sources for country outlines (`dotted-map` credits `johan/world.geo.json`). Maps of India published in India are expected to follow the Survey of India's boundary. Before any all-India outline ships, check the outline around Jammu and Kashmir, Ladakh and Arunachal Pradesh against the official one. A map cropped to the four states avoids the question.

### 3.15 Video player with a custom cursor

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hero Video Dialog + Cursor | Magic UI + Motion Primitives | [video](https://magicui.design/docs/components/hero-video-dialog), [cursor](https://motion-primitives.com/docs/cursor) | Thumbnail with a play affordance that opens an embedded video in an animated modal (`videoSrc`, `thumbnailSrc`, several entrance styles); Cursor with `attachToParent` supplies the "Play" label that follows the pointer over the thumbnail | `motion`, `lucide-react` | MIT, MIT | `npx shadcn@latest add @magicui/hero-video-dialog`; `npx motion-primitives@latest add cursor` | No | A. The YouTube iframe only loads on open, which keeps the page light | not viewed |
| Interactive Video Player (skiper67) | Skiper UI | [page](https://skiper-ui.com/v1/skiper67), [21st](https://21st.dev/@reuno-ui/components/skiper67) | A small thumbnail tile; a "Play" label trails the cursor over it; click expands to a large player with a minimal custom control bar (play, scrub line, volume) and a close button | `framer-motion`, `media-chrome`, `lucide-react` | Free with attribution (21st says "no-license") | `npx shadcn@latest add @skiper-ui/skiper67` | No | B. Rename import. `media-chrome` is 5 MB unpacked (web components); it needs its YouTube element for a YouTube source | `shots/21st-skiper67.jpg` |
| YouTube Video Player | Cult UI | [docs](https://www.cult-ui.com/docs/components/youtube-video-player), [21st](https://21st.dev/@cult-ui/components/youtube-video-player) | A placeholder card that expands in place into a YouTube player with its own title bar and controls | `motion`, `lucide-react` | MIT | `npx shadcn@latest add @cult-ui/youtube-video-player` | No | A | `shots/21st-youtube-video-player.jpg` |
| Corner Video | Originkit | [page](https://www.originkit.dev/components/corner-video) | Portrait player docked in a corner that collapses to a pill | `framer-motion` | Proprietary | `npx originkit add corner-video` | Yes | ? | none (no preview clip) |

- **First choice: Magic UI Hero Video Dialog with Motion Primitives Cursor scoped to the thumbnail.** Both MIT, both on `motion/react`, no attribution duty, and the production film is on YouTube, which is what the dialog expects. This is a licence and weight decision; I did not see this pair move.
- **Fallback: Skiper UI skiper67**, the one preview that shows exactly the asked-for behaviour (`shots/21st-skiper67.jpg`). It costs an attribution line and `media-chrome`.

### 3.16 Navigation menu overlay

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Immersive Full Screen Navigation | Hyperiux Vault | [21st](https://21st.dev/@hyperiux/components/immersive-full-screen-nav) | A dark panel wipes across from the left to cover the page; large links rise in with a stagger, each rolling on hover; two image cards sit to the right; brand line top left, socials and city at the bottom; it exits the same way | `gsap` | MIT | 21st install command | 21st key | C. GSAP timeline; a direct port to `AnimatePresence` + variants | `shots/21st-immersive-full-screen-nav.jpg` |
| Navigation text roll (skiper58) | Skiper UI | [page](https://skiper-ui.com/v1/skiper58) | Menu links whose characters roll over to a duplicate with a stagger on hover | `framer-motion` | Free with attribution | `npx shadcn@latest add @skiper-ui/skiper58` | No | B. Rename import. Links only, no overlay shell | not viewed |
| Sterling Gate: Kinetic Navigation | 21st community | [21st](https://21st.dev/@hardikkashiyani123456788/components/sterling-gate-kinetic-navigation) | "Menu +" button; a side panel slides in behind a coloured leading edge, heavy condensed caps arrive skewed and settle; the button morphs to "Close ×" | `gsap` | unknown | 21st install command | 21st key | C, and no licence | `shots/21st-sterling-gate-kinetic-navigation.jpg` |
| Hover Image Reveal | Originkit | [page](https://www.originkit.dev/components/hover-image-reveal) | A stacked list of large labels; hovering one dims the rest and floats that item's image beside the cursor | `framer-motion` | Proprietary | `npx originkit add hover-image-reveal` | Yes | ? (B by dependency list) | `shots/originkit-hover-image-reveal.jpg` |
| Staggered Menu | React Bits | [docs](https://reactbits.dev/components/staggered-menu) | Layered panels slide in, numbered links stagger | `gsap` | MIT + CC | `npx shadcn@latest add @react-bits/StaggeredMenu-TS-TW` | No | C. GSAP, and no reduced-motion handling | not viewed |

- **First choice: Hyperiux Immersive Full Screen Navigation, ported from GSAP to Motion.** The structure (wipe, staggered large links, media on the right, meta at the bottom) is the pattern; the animation is one timeline, which Motion variants replace directly. `shots/21st-immersive-full-screen-nav.jpg`
- **Fallback: write the shell ourselves and take only the link behaviour from Skiper UI skiper58.**
- Content idea that needs no code from anyone: the hover list of `shots/originkit-hover-image-reveal.jpg`, with G3, G6, G9, G11 as the labels and each tub as the floating image.
- Every open or cheap menu found uses GSAP. This is the one job where our "Motion only" rule forces a rewrite.

### 3.17 Large-type footer

| Component | Source | Page | What it does | Deps | Licence | Get the code | Account | Fit | Preview |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Halftone Wordmark Footer | 21st community (Kedhareswer Naidu) | [21st](https://21st.dev/@kedhareswer/components/halftone-wordmark-footer) | Dark footer with small mono link columns on top and a wordmark so large it bleeds off the bottom and both sides, drawn as a halftone dot grid; near the cursor the dots displace, swirl and take an accent colour | none listed | MIT | 21st install command | 21st key | ? Canvas, no library listed | `shots/21st-halftone-wordmark-footer.jpg` |
| Wordmark Reveal Footer | 21st community (DHxWhy) | [21st](https://21st.dev/@dhxwhy/components/wordmark-reveal-footer) | Light footer: link columns, newsletter field, a status line with three city clocks, then a giant black wordmark that rises from a mask with a faint reflection | `lucide-react` | MIT | 21st install command | 21st key | A by dependency list | `shots/21st-wordmark-reveal-footer.jpg` |
| Footer 3 | HexUI | [21st](https://21st.dev/@hexui-sh/components/hexui-footer-3) | Four link columns over one full-width line of heavy type | `lucide-react` | MIT | 21st install command | 21st key | A. Static | `shots/21st-hexui-footer-3.jpg` |
| Light Beam Footer with Giant Wordmark | 21st community (Kedhareswer Naidu) | [21st](https://21st.dev/@kedhareswer/components/beam-wordmark-footer) | Deep blue footer; a soft beam lights whichever letters of the giant wordmark the cursor is over | none listed | MIT | 21st install command | 21st key | ? | `shots/21st-beam-wordmark-footer.jpg` |
| Footer with Big Wordmark, Large Name Footer | 21st community (Vilqor; Spectrum UI) | [wordmark](https://21st.dev/@vilqor/components/wordmark-footer), [large name](https://21st.dev/@arihantcodes_1f7b8c4d/components/large-name-footer) | Static footers ending in an oversized name, one pale and cropped at the baseline, one solid | `lucide-react`, `clsx`, `tailwind-merge`; none | MIT | 21st install command | 21st key | A | `shots/21st-stills-sheet.jpg` (tiles 6 and 7, stills only) |
| Footer 03 | Originkit | [page](https://www.originkit.dev/sections/footer-03) | Dark SaaS footer: a CTA block on top, link columns, and a wordmark at the bottom built from thin vertical lines that shimmer | none listed | Proprietary | `npx originkit add footer-03` | Yes (a "section" slot) | ? | `shots/originkit-footer-03.jpg` |

- **First choice: 21st.dev Halftone Wordmark Footer.** It is the only one where the giant type also does something under the cursor, and dots that pull apart and rejoin suit the subject. `shots/21st-halftone-wordmark-footer.jpg`
- **Fallback: 21st.dev Wordmark Reveal Footer** (simple mask rise; the three-clock status line could become plant, dealer line and WhatsApp hours). `shots/21st-wordmark-reveal-footer.jpg`
- No account-free component was found for this job. A static big-wordmark footer is a few lines of CSS (`font-size` in `vw`, `line-height: 0.8`, overflow hidden), with a sticky "curtain" reveal (the technique in `olivierlarose/sticky-footer`, unlicensed, so rewrite). The two 21st.dev picks only matter for the interaction on top.

## 4. Account-only items worth logging in for (ranked, six at most)

Free allowances: Originkit 3 components and 3 sections a day, 21st.dev 2 installs a day. The list below fits in one day.

| Rank | Item | Where | Why it earns a slot | Daily slot | Still |
| --- | --- | --- | --- | --- | --- |
| 1 | **Venom Button** | Originkit component | Viscous strands stretch from the button to the cursor and snap back. Nothing open does this, it is the brand idea as an interaction, and it has no library dependency. Use it once, on the dealer enquiry CTA | Originkit 1 of 3 | `shots/originkit-venom-button.jpg` |
| 2 | **Acrylic Pour** | Originkit component | A real poured-liquid simulation with flat layered colour. Recoloured to the lid colours (orange, blue, black, gold) on green it could carry the hero or the product intro. No library dependency listed | Originkit 2 of 3 | `shots/originkit-acrylic-pour.jpg` |
| 3 | **Halftone Wordmark Footer** | 21st.dev, MIT | Best large-type footer seen, with cursor interaction; no account-free equivalent exists | 21st 1 of 2 | `shots/21st-halftone-wordmark-footer.jpg` |
| 4 | **Masthead Reveal** | Originkit component | The preloader first choice. Rebuildable by hand, so take it only because the slot is free | Originkit 3 of 3 | `shots/originkit-masthead-reveal.jpg` |
| 5 | **Immersive Full Screen Navigation** | 21st.dev, MIT | Gives the menu overlay structure and timings to port from GSAP to Motion | 21st 2 of 2 | `shots/21st-immersive-full-screen-nav.jpg` |
| 6 | **Spotlight Frames** | Originkit component (day two) | Four-slat product selector. Only if the product section goes that way | Originkit, next day | `shots/originkit-spotlight-frames.jpg` |

Not worth a slot, although they looked good: Originkit Interactive Droplets and Membrane Bloom (Paper Shaders Metaballs gives the same picture free), Circle Cursor (two circles and a goo filter), the Originkit text components (free equivalents exist and two of them need GSAP), Wax Seal (a gold wax seal pressed with a "G", three.js; in the clip it only wobbles, the pour is not shown: `shots/originkit-wax-seal.jpg`).

Before logging in, two things to confirm on the Originkit side, because I could not see any source: whether `venom-button` and `acrylic-pour` expose colour props, and whether they pause when off screen.

## 5. What does not survive our constraints

**Needs GSAP (we use Motion).** Originkit: `scroll-text-reveal` (also lists framer-motion), `scroll-text-highlight`, `fluid-image-reveal` (plus three.js), `rolling-letters`, `text-wipe`, `focus-reveal`, `text-emerge`, `letter-drop`, `mechanical-flip`, `text-carousel`, `text-gather`, `text-reveal-wall`, `clickeffects`: 13 of the 1,023 registry items list `gsap`. React Bits: `SplitText`, `ScrollReveal`, `StaggeredMenu`. 21st.dev: Hyperiux `horizontal-feature-reveal` and `immersive-full-screen-nav`, Sterling Gate navigation, Fluid Magnetic Cursor. In every case the layout or the idea is still usable; the code is not.

**Old import name.** All Skiper UI files and many 21st.dev community components still import from `framer-motion`. That is a one-line change per file. Magic UI, Motion Primitives, Fancy Components, Aceternity UI, Cult UI, Eldora UI and SmoothUI already import from `motion/react` (checked in the registry source of every item listed). 134 Originkit items list `framer-motion` and 47 list `motion`; their source was not visible.

**Heavy bundles.**
- three.js for small effects: Originkit `interactive-droplets`, `globe` (plus `d3-geo`), `wax-seal`, `liquid-hover`; React Bits `BlobCursor`; Cult UI `shader-lens-blur` (three, jotai). 117 Originkit items list `three`. Keep three.js for one place where 3D earns it, as the brief says.
- `media-chrome` (Skiper UI skiper67): 5 MB unpacked, web components.
- Fluid solvers (React Bits `LiquidEther`, Originkit `acrylic-pour`): no library, but a multi-pass simulation every frame. Cap the device pixel ratio, pause off screen, and give phones a still.
- shadcnmaps India: 157 KB of path data in the client bundle unless it is rendered in a server component.
- `dotted-map` pulls `proj4` and turf; precompute the SVG at build time and ship only the string.

**No reduced-motion handling** (no `useReducedMotion`, `prefers-reduced-motion` or `motion-reduce` in the source): every Motion Primitives, Fancy Components, Aceternity UI, Cult UI, Skiper UI and Eldora UI item checked, and Magic UI's `text-animate`, `text-reveal`, `number-ticker`, `animated-theme-toggler`, `globe`, `dotted-map`, `smooth-cursor`, `hero-video-dialog`. Handled in source: React Bits (all but `StaggeredMenu` and `BlurText` of the 20 checked), Magic UI `marquee` and `scroll-based-velocity`, SmoothUI `scrollable-card-stack`, the two Kokonut UI items checked. The project already has `src/lib/use-prefers-reduced-motion.ts`; wrap each adopted component with it. Originkit: unknown.

**No dark-mode variant.** Most animation primitives carry no colour of their own, so this is mainly about backgrounds and blocks:
- Paper Shaders and React Bits backgrounds take colours as props: we must pass two palettes ourselves. `LiquidEther` has a `lightMode` flag.
- Aceternity `world-map` switches dot colour by reading `next-themes` directly, and hard-codes the two colours.
- Every Originkit clip viewed was shot on one background (black for most, light grey for `venom-button`, off-white for `masthead-reveal`). Whether they theme is unknown.
- 21st.dev footers: Halftone is shown dark only, Wordmark Reveal light only.
- The view-transition theme wipe snapshots the whole page: any canvas background must repaint in the new palette inside the transition callback or the wipe will show the old colours.

**Licence problems.**
- 21st.dev "unknown" or "no-license": Gooey Marquee, Zoom Parallax, Cinematic Theme Switcher, Fluid Magnetic Cursor, Sterling Gate, Us vs Them Comparison, and the 21st.dev listings of shadcnmaps and skiper67. Do not copy; rebuild.
- shadcnmaps: no licence anywhere. Ask.
- Skiper UI: attribution required on the free tier. Decide whether a credit line is acceptable before using any of skiper16, 26, 31, 58, 67.
- React Bits and Animate UI: Commons Clause. Fine for a client site; the components may not be repackaged or sold.
- Aceternity UI: not MIT despite the 21st.dev label; its own licence allows client work.
- Originkit: proprietary, client sites allowed, no scraping. I read the registry JSON once and fetched 29 preview clips; no code was obtained.
- Olivier Larose tutorial repos: no licence at all. Technique reference only.

**Other.**
- React Bits `ScrollStack` and Originkit `smooth-scroll-slider` do their own wheel handling. Turn it off or they will fight Lenis.
- Custom cursors and magnetic effects need a `(pointer: fine)` guard; of those checked only Magic UI Smooth Cursor has one.
- Character-level splitting and Devanagari: untested, likely wrong at character level.

## 6. Ranked shortlist

Ranked by how much each one moves the page toward the brief (tactile, on-brand, award-level) per unit of risk. "Free" means no account.

| Rank | Job | Take | Route | Still |
| --- | --- | --- | --- | --- |
| 1 | Liquid background | Paper Shaders `Metaballs` + `GrainGradient` | Free. `npm i @paper-design/shaders-react@0.0.84` | `shots/oss-paper-metaballs.jpg`, `shots/oss-paper-grain-gradient.jpg` |
| 2 | Signature CTA | Originkit Venom Button | Account. `npx originkit add venom-button` | `shots/originkit-venom-button.jpg` |
| 3 | Theme toggle | Magic UI Animated Theme Toggler (circle) | Free. `npx shadcn@latest add @magicui/animated-theme-toggler` | `shots/21st-animated-theme-toggler.jpg` |
| 4 | Text reveal | Fancy Components Vertical Cut Reveal | Free. `npx shadcn@latest add @fancy/vertical-cut-reveal` | `shots/21st-vertical-cut-reveal.jpg` |
| 5 | Product showcase | React Bits Scroll Stack, `smoothScroll={false}` | Free. `npx shadcn@latest add @react-bits/ScrollStack-TS-TW` | `shots/oss-reactbits-scroll-stack.jpg` |
| 6 | Scroll highlight | Magic UI Text Reveal | Free. `npx shadcn@latest add @magicui/text-reveal` | `shots/21st-motion-scroll-word-reveal.jpg` (same pattern) |
| 7 | Buttons | Motion Primitives Magnetic + a CSS fill | Free. `npx motion-primitives@latest add magnetic` | `shots/21st-arrow-fill-button.jpg` (fill reference) |
| 8 | Cursor and film | Motion Primitives Cursor + Magic UI Hero Video Dialog | Free. `npx motion-primitives@latest add cursor`; `npx shadcn@latest add @magicui/hero-video-dialog` | `shots/21st-skiper67.jpg` (behaviour reference) |
| 9 | Market map | `dotted-map` limited to India + Aceternity World Map arcs | Free. `npm i dotted-map`; `npx shadcn@latest add @aceternity/world-map` | `shots/21st-world-map.jpg` |
| 10 | Footer | 21st.dev Halftone Wordmark Footer | 21st key | `shots/21st-halftone-wordmark-footer.jpg` |
| 11 | Preloader | Originkit Masthead Reveal, or rebuild from the still | Account, or none | `shots/originkit-masthead-reveal.jpg` |
| 12 | Marquee | Magic UI Scroll Based Velocity; Magic UI Marquee for logos | Free. `npx shadcn@latest add @magicui/scroll-based-velocity @magicui/marquee` | `shots/21st-scroll-based-velocity.jpg` |
| 13 | Menu overlay | Hyperiux Immersive Full Screen Navigation, ported to Motion | 21st key, then a rewrite | `shots/21st-immersive-full-screen-nav.jpg` |
| 14 | Counters | NumberFlow | Free. `npm i @number-flow/react` | none |
| 15 | Selector | Cult UI Direction Aware Tabs | Free. `npx shadcn@latest add @cult-ui/direction-aware-tabs` | none |
| 16 | FAQ | shadcn/ui Accordion, laid out like the slit-type FAQ | Free. `npx shadcn@latest add accordion` | `shots/21st-slit-type-faq.jpg` |
| 17 | Image reveal | Motion Primitives In View + clip-path, parallax by hand | Free. `npx motion-primitives@latest add in-view` | `shots/21st-zoom-parallax.jpg` (pattern reference) |

## 7. Not verified

- Nothing was installed or run. Compatibility with React 19 and Tailwind 4 rests on peer ranges, registry source and import paths. `motion@15.0.2` exports were checked; behaviour under v15 was not.
- Previews not viewed in motion for: every counter, Magic UI Text Reveal, Text Animate, Marquee, Smooth Cursor and Hero Video Dialog, Motion Primitives Magnetic (page opened, effect not seen), Cursor, In View and Accordion, Fancy Stacking Cards, Cult UI Direction Aware Tabs, React Bits MetaBalls, Logo Loop, Magnet, Grainient and Count Up, Aceternity Parallax Scroll and Sticky Scroll Reveal, all Skiper UI items except skiper67, and the shadcnmaps India page. Descriptions of those come from source or docs text. The Magic UI theme toggler docs page was captured (`raw/oss/mu-theme-toggler/`), but a page capture does not click the button: it shows the idle moon icon and the props table only.
- The Magic UI theme toggler's wipe was not seen mid-transition (see 3.13).
- Originkit: no source seen, so reduced-motion handling, theming, colour props and performance are unknown for every Originkit item. Five registry items have no preview clip at all (`rolling-counter`, `accordion-os`, `stretch-pill-toggle`, `corner-video`, `footer-01`).
- 21st.dev licences are the labels shown on each component page; I did not open the underlying repositories except where a GitHub repo is named in section 2. Whether component code can be read in the browser without a key was not checked.
- coss ui's own licence, `svg-dotted-map`'s licence (no licence field on npm), and the SmoothUI registry name for SDF Blob Transition.
- NumberFlow's reduced-motion behaviour.
- Firefox support for the View Transitions wipe.
- The India boundary point in 3.14 is a caution from general knowledge, not legal advice.
- `footer-01` and `footer-02` in the Originkit registry cite `https://github.com/diip3sh/sections` as their source; that repository returned 404 today.
