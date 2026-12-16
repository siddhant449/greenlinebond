# Compact designs: phones and upright tablets

The lead, 14 Dec 2026: the phone and tablet site was the desktop design made responsive. Small screens get their own compositions and their own motion, taken from how the reference sites rebuild themselves on a phone.

## Scope and switches

- **Compact** = phones (< 768) and tablets held upright (768–1099 and taller than wide). Tailwind `compact:` / `roomy:` (its inverse), JS `useCompact()` / `COMPACT_QUERY` (`src/lib/use-media-query.ts`). Landscape tablets and desktop keep the current design, unchanged.
- **Touch** = `(hover: none) and (pointer: coarse)`: `touch:` / `useTouch()`. Every pointer effect gets a touch alternate (table below), never a dead or stuck hover.
- Upright tablets use the phone composition at tablet size: larger type, and two-up where the section says so. Never the desktop grid squeezed.
- On compact, `Chapter screen` no longer forces a full viewport (globals.css), so each section sizes to its compact design. Keep each compact section within about one screen, except the pinned or stacked tracks named below.
- Server HTML renders both layouts where they differ only in CSS. Where behaviour differs (a carousel versus a pin), branch on `useCompact()` after mount, and make the server or first-frame markup the compact one only if it cannot flash on desktop. Prefer CSS.
- House rules still hold: motion constants from `src/lib/motion.ts`, `usePrefersReducedMotion`, `data-reveal`, copy only from `docs/design/copy-deck.md`, cards never lift or scale, gold only as light, CSS for idle loops.
- **Horizontal swipe rows may use native `scroll-snap` on compact** (they move sideways under the thumb and never take the vertical scroll). Vertical scroll is never snapped or hijacked.

## Where each pattern comes from

The phone captures in `docs/reference/awwwards/shots/*-mobile-sheet.jpg` and `docs/reference/motion/awwwards.md` "Mobile":

| Pattern | Reference (phone) |
|---|---|
| 3D held in the lower half while the text above it swaps per stage | Lightweight (`motion/awwwards.md` Mobile) |
| Statement inks in word by word | CoMinVi (`cominvi-mobile-sheet.jpg`) |
| Full-bleed photo with chip, headline and link laid over its foot | Floema (`floema-mobile-sheet.jpg`, the category screens) |
| Horizontal swipe of product cards, object on a tinted tile above its text, the next card peeking | Polpharma "Key pillars" (`polpharma-mobile-sheet.jpg`), Bucks Sauce (previous / next slider) |
| A swipeable row of words under the object, the centred word active | CoMinVi minerals selector ("Gold Silver Lead Copper Zinc") |
| Rows with a small drawing left, text right, hairline between | CoMinVi services and figures |
| Cards that stick and stack as the next slides over them | Floema category panels |
| Footer links as a two-by-two grid | Sweet Tape (`awwwards/README.md` Mobile) |

## Sections

### 1 Hero (Royal Beverage: a centred poster; chosen by the lead from three layouts, 16 Dec 2026)
- The pinned frame is one screen and the 3D stage fills all of it. Everything else stands centred on it, top to bottom: lockup and title, the man rising a little into the title's second line, the board, the six packs in a shallow arc, the campaign mark, the two CTAs. The title never slides under the header, and the header frosts in the stage colour once the pin releases.
- The scene measures the room between the title and the mark and fits itself to it (`resize()` in `scene.ts`: `roomTop`, `roomFoot`, `SCENE_C`), so nothing overlaps on a short phone or an upright tablet.
- **Air at the foot** (the lead found it cluttered): clear gaps between packs and mark, mark and step bar, step bar and caption. They grow with the screen height; do not close them up.
- Once the scrub starts, the CTAs fade out and in their place a **step caption** fades in: a four-segment bar (the rail, laid flat: Spread · Join · Press · Bond, each segment filling from `--hp`) above one caption line that swaps per step with the callout copy in `hero/steps.ts` (`CALLOUTS`). The floating 3D callouts are off on compact.
- After the pin: the lede, centred, then the three proofs as rows (figure left, label right, hairline between), not a cramped three-column strip.
- Upright tablet: the same, title larger. Phones held sideways keep the wide framing (copy left, scene right) in one screen.
- No "scroll" cue anywhere in the hero (the lead).

### 2 Statement (CoMinVi)
- Keep the word-by-word ink-in, complete as the section settles on screen (the lead, 16 Dec 2026). Compact: larger display size (phone about 40 px, upright tablet about 64 px), the glue line under the first line kept, the section vertically centred in about 80 svh so it reads as one held screen.

### 3 Story (Floema category screen)
- The portrait photo goes full-bleed across the top of the umber canvas (about 62 svh), revealed with the image-reveal move on view; the chapter head, headline and the "Our story" link sit over its foot on a scrim, then the paragraph below.
- The second photo is a small inset at the photo's corner that moves slower than the page (scroll-linked parallax, the touch alternate for the pointer `Floating` collage).
- The craft path (Handcraft → … → Greenline Bond): on phones a vertical line of five stops that draws downward with the scroll, labels to the right; on upright tablets one horizontal line that fills as the section scrolls past, labels under the stops.
- Upright tablet: the same, photo 56 svh, paragraph two columns wide.

### 4 Range (Polpharma pillars, Bucks slider)
- No pin on compact. Headline and lid line, then a **horizontal swipe of four product cards** (`scroll-snap-type: x mandatory`, each card 84 % wide so the next one peeks; upright tablet 46 %, two visible).
- Each card: the tub on its pigment disc tile (the existing ramps), then code and name, the lid line for it, bond forms and full strength, the use chips, "View G3" and "Enquire" links.
- Under the row: the four tabs G3 G6 G9 G11 as the pager. The tab of the card nearest the centre is active and its rule fills with the swipe (gold-light tick); tapping a tab scrolls the row to its card. Keyboard: the existing tabs pattern still works.
- Motion: as a card moves through the row, its tub slides against the swipe (about 10 % of the card width, scroll-linked to the row's scroll position), so the tub floats on the disc. Cards themselves never scale.

### 5 Selector (CoMinVi minerals)
- Answer first: the material's photo full width (rounded, about 46 svh) with the answer laid over its foot ("Laminate. Use G9.", its line and the product link) on a scrim.
- Under it a **swipeable row of the material names** in the display face (about 30 px), the centred one in ink and the rest dimmed; it snaps to centre, and the snapped word is the choice (tapping a word scrolls it to centre). A thin tick under the active word.
- Changing material crossfades the photo and the answer (0.45 s `ease.ui`), and the answer rises from its mask.
- The "Material not listed?" line stays under the row. One screen.

### 6 Benefits (CoMinVi rows)
- Three rows: the line drawing small on the left (phone 72 px, upright tablet 112 px), title, text and chips on the right, a hairline between rows. One screen.
- Touch alternate for the hover redraw: each drawing draws scrubbed with the scroll as its row crosses the lower two thirds of the screen, and stays drawn.

### 7 Numbers
- Headline and line first, then the map full width of the canvas, then the figures as a two-by-two grid with hairlines (counters count up on view), then "Become a dealer". One screen on a phone where it fits.
- Touch alternate for the lean light (`lean`): the glow slides with the section's scroll progress, top right to centre, instead of following a pointer.

### 8 Film
- The poster runs full width at 4:5 on a phone (upright tablet 16:10), title over its foot, the play disc centred. Tap anywhere on the poster plays. Otherwise unchanged.

### 9 How to use (Floema stacked panels)
- The five steps become **cards that stick and stack**: each card is the step's photo (about 58 svh) with its number, verb and line over its foot; each sticks just under the header, offset 12 px further down than the card before, so the deck shows its edges as the next card slides over it. Pure CSS `position: sticky`, no pin script. Cards never scale.
- After the deck: the bond times as a two-by-two grid of figures, and the pressing note.
- Upright tablet: the same, cards 52 svh.

### 10 News (Seasats rows, Floema journal)
- The first note as a feature: its own photo full width (16:10), date and title under it. The other three as rows with a 72 px thumbnail. No asset repeats.
- Touch: the row's press state is the fill wipe the desktop row plays on hover, played on `:active` (colour only).

### 11 Closing and footer (Sweet Tape footer)
- The CTA screen as it is (Devanagari line, headline, lede, buttons). The enquiry form is **collapsed behind a disclosure** on compact: a "Dealer enquiry" button (`aria-expanded`, `aria-controls`) opens the form in place (height from 0, 0.45 s `ease.settle`; reduced motion: no height animation). Links to `#dealers` and a form error open it.
- Footer: link groups as a two-by-two grid on a phone (four columns on an upright tablet), contact block full width, the wordmark across the foot.
- Touch alternate for the wordmark's gold spotlight: the light sweeps once across the wordmark, scrubbed by the footer's uncover progress.

## Pointer effects and their touch alternates

| Desktop (fine pointer) | Touch |
|---|---|
| Lean light on Numbers and Closing | Glow slides with the section's scroll progress |
| Story `Floating` collage follows the pointer | Scroll-linked parallax of the inset photo |
| Benefits drawing redraws on hover | Draws scrubbed with the scroll, once |
| Range tabs, hover | Swipe row with tab pager |
| Selector index hover selects | Snapped word row selects |
| How-to panels expand on hover or click | Sticky stacked cards |
| News row hover preview and fill | Feature note plus rows; fill on press |
| Footer wordmark spotlight | Sweep scrubbed by the uncover |
| Magnetic buttons | None (native press) |

## Checks for every section

- Capture at 390 × 844 and 820 × 1180 (both `isMobile`, `hasTouch`), light and dark, and at 1440 × 900 to prove desktop did not change.
- No horizontal page overflow at 360, 390 and 820. Swipe rows scroll inside themselves only.
- Reduced motion: no scrub, no parallax, no stacking motion beyond plain sticky; everything ends visible.
- Keyboard: every swipe row is reachable with Tab and arrows; disclosure and tabs keep their ARIA.
