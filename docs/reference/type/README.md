# Typefaces for the home page: a scored decision

Research date: 11 December 2026. Scope: which typefaces the Greenline Bond home page should use, decided by counting what award-level sites, the current trend sample and well-designed material brands use, then testing eight complete systems on the real headlines, both Hindi lines, the product names and the figures.

## 1. Decision in brief

| | System | Score (of 10) |
|---|---|---|
| **Winner** | **A: Newsreader (display cut, weight 300, roman and italic) + Geist + Geist Mono + Noto Serif Devanagari 300** | **8.78** |
| Runner-up | C: Instrument Serif + Instrument Sans + JetBrains Mono + Tiro Devanagari Hindi | 8.30 |
| Third | H: Geist with an Instrument Serif Italic second voice + Geist Mono + Tiro Devanagari Hindi | 8.00 |

The gap between A and C is 0.48, inside half a point. What separates them and what would tip it is in section 6.

Why A, in three lines:

1. **It is the system shape that well-designed material brands use and no adhesive brand does**: serif display with a neutral grotesque and a mono for labels (6 of 9 material brands; 1 of 20 adhesive sites has a serif display, and that at 40 to 44px).
2. **Its parts are the most-counted free faces for their roles**: Geist is the second most used family in the late-2026 sample (10 of 77) and Geist Mono the most used mono (5 of 77; 4 Sites of the Day among its 16 tagged Awwwards sites). The display face stands in for PP Editorial New, the serif with the highest share of Site of the Day badges on Awwwards (10 of 27 tagged sites) and the display face of a current winner (Forge Automotive, weight 200 at 80px, with Geist labels).
3. **It passed the tests the others failed**: "G11" reads as G-eleven (it reads as "Gll" in Instrument Serif and "GII" in General Sans), figures are lining with a tabular set, and Noto Serif Devanagari at 300 matches the Latin's weight and contrast more closely than any other pairing tried.

All faces are under the SIL Open Font License 1.1. Critical payload about 180 KB, Devanagari a further 53 KB loaded only where a Hindi line appears.

Everything below is evidence, method and implementation. Files: specimens in `specimens/` (open in a browser; fonts load from `specimens/fonts/`), cited frames in `shots/`, all captures in `raw/` (not tracked), the display font build in `build/`.

## 2. Evidence

Four bodies of evidence were counted: Awwwards' own font tags, the three research write-ups in this repository, current typography sources, and the adhesive category. Each has a limit, stated where it applies.

### 2.1 What award-level sites use: Awwwards font tags

**How it was read.** Awwwards lists sites by font at `https://www.awwwards.com/websites/<Font Name>/`. Its filter dropdown on https://www.awwwards.com/websites/ holds 64 font names, all starting with A or B (Aeonik, Arial, ABC, Avenir, Aktiv, Apercu, Barlow, Archivo … in that order); the rest sit behind its search box, which was not used. So 132 names were tried directly, one page each, slowly, on 11 December 2026. 94 turned out to be real font tags (page title "Websites using X font"); 80 are tabulated below and 14 small or duplicate tags are left out (Helvetica Neue, Neue Haas Grotesk, Haas, Editorial, Diatype, Times, Caslon, Proxima Nova, Mono, Druk, Red Hat Display, and the Devanagari-capable Hind with 10 sites, Baloo 2 with 4 and Mukta with 3). The other 38 names fell back to a general text search (title "Awwwards Nominees") and were discarded; that includes Montserrat, Anek, Noto Sans, IBM Plex and every "PP …" or "… Display" spelling. Only the first page of each tag was read (the newest 31 sites at most); the number of result pages comes from the pagination links on that page.

**Three limits that matter.**

1. **The tags stop in mid-2025.** Across the first pages of all 94 tags there are 1,779 different sites. By date: 2021, 66; 2022, 117; 2023, 337; 2024, 610; January to June 2025, 580; July to December 2025, 62; all of 2026, 7. Font tagging on Awwwards has all but ceased, so this is evidence for 2023 to mid-2025, not for late 2026. The late-2026 picture comes from section 2.2.
2. **Tags name a family or a foundry, not a role.** "PP" (Pangram Pangram), "ABC" (Dinamo), "GT" (Grilli Type), "DM", "Space" and "Noto" are whole-foundry or whole-family tags. Display and text use cannot be told apart from the tag; the split below is by what each typeface is, checked against measured roles in section 2.2.
3. **Counts are bands, not totals.** A tag showing 5 pages has at least 125 sites and probably more (the pagination looks capped: thirteen tags, Inter, Helvetica, Aeonik, Suisse, GT and DM among them, show exactly 5 pages, and Neue Montreal and Manrope show 6). "SOTD among the newest ≤31" is the firmest column: it counts Site of the Day badges on the cards actually read.

**Paid faces (cannot be chosen; shown because they are what the winners use)**

| Tag on Awwwards | Class | Licence | Listed sites (est. from pages) | SOTD among newest ≤31 | Hon. Mention among newest ≤31 | Dated Jan 2025 or later (of newest ≤31) | Newest entry | Oldest of the newest ≤31 |
|---|---|---|---|---|---|---|---|---|
| Neue Montreal | grotesque sans | paid (Pangram Pangram) | 156–192+ (6 p.) | 12 | 17 | 24 | Aug 2025 | Nov 2024 |
| PP | foundry tag: Pangram Pangram, mixed | paid | 125–160+ (5 p.) | 12 | 17 | 31 | Oct 2026 | May 2025 |
| Suisse | neo-grotesque sans | paid (Swiss Typefaces) | 125–160+ (5 p.) | 9 | 18 | 23 | Sep 2025 | Oct 2024 |
| Aeonik | geometric grotesque | paid (CoType) | 125–160+ (5 p.) | 8 | 20 | 28 | Nov 2025 | Dec 2024 |
| Futura | geometric sans | paid | 125–160+ (5 p.) | 6 | 12 | 10 | Aug 2025 | May 2024 |
| Helvetica | neo-grotesque sans | paid / system | 125–160+ (5 p.) | 5 | 15 | 31 | Jul 2025 | Apr 2025 |
| GT | foundry tag: Grilli Type | paid | 125–160+ (5 p.) | 2 | 20 | 28 | Oct 2025 | Dec 2024 |
| ABC | foundry tag: Dinamo (Diatype, Monument Grotesk…) | paid | 94–128 (4 p.) | 7 | 19 | 18 | Jul 2025 | Aug 2024 |
| Graphik | grotesque sans | paid (Commercial Type) | 94–128 (4 p.) | 7 | 13 | 6 | Aug 2025 | Aug 2023 |
| Gotham | geometric sans | paid | 94–128 (4 p.) | 0 | 8 | 11 | Jul 2025 | Sep 2023 |
| Founders | grotesque sans | paid (Klim) | 63–96 (3 p.) | 11 | 15 | 8 | Oct 2026 | Jun 2023 |
| Monument | grotesque / extended sans | paid | 63–96 (3 p.) | 6 | 21 | 9 | Oct 2026 | Aug 2023 |
| Roobert | geometric grotesque | paid (Displaay) | 63–96 (3 p.) | 6 | 19 | 7 | Jul 2025 | Oct 2023 |
| Gilroy | geometric sans | paid | 63–96 (3 p.) | 3 | 12 | 7 | Jun 2025 | Aug 2023 |
| Canela | display serif | paid (Commercial Type) | 63–96 (3 p.) | 3 | 21 | 7 | Sep 2026 | Feb 2023 |
| Circular | geometric sans | paid (Lineto) | 63–96 (3 p.) | 3 | 20 | 3 | Jun 2025 | Apr 2023 |
| Apercu | grotesque sans | paid (Colophon) | 32–64 (2 p.) | 5 | 16 | 7 | Jul 2025 | Oct 2022 |
| Neue Machina | display sans | paid / free-for-personal | 32–64 (2 p.) | 5 | 19 | 3 | Feb 2025 | Nov 2021 |
| Tiempos | text / headline serif | paid (Klim) | 32–64 (2 p.) | 5 | 19 | 3 | Jul 2025 | Apr 2022 |
| Recoleta | soft display serif | paid | 32–64 (2 p.) | 3 | 22 | 2 | Feb 2025 | Apr 2021 |
| Editorial New | display serif | paid (Pangram Pangram) | 27 (1 p.) | 10 | 15 | 2 | Apr 2025 | Jan 2021 |
| Akkurat | grotesque sans | paid (Lineto) | 22 (1 p.) | 5 | 15 | 3 | Jul 2025 | Mar 2021 |
| Migra | display serif | paid (Pangram Pangram) | 21 (1 p.) | 5 | 15 | 0 | Aug 2024 | Jan 2021 |
| Ogg | display serif | paid (Sharp Type) | 29 (1 p.) | 4 | 24 | 2 | Apr 2025 | Jan 2021 |
| Baskerville | transitional serif | mixed | 23 (1 p.) | 4 | 14 | 2 | May 2025 | Feb 2021 |
| Sohne | grotesque sans | paid (Klim) | 10 (1 p.) | 4 | 5 | 1 | Feb 2025 | Mar 2021 |
| Garamond | old-style serif | mixed | 19 (1 p.) | 2 | 12 | 1 | Jun 2025 | Jun 2021 |

**Free faces (candidates)**

| Tag on Awwwards | Class | Licence | Listed sites (est. from pages) | SOTD among newest ≤31 | Hon. Mention among newest ≤31 | Dated Jan 2025 or later (of newest ≤31) | Newest entry | Oldest of the newest ≤31 |
|---|---|---|---|---|---|---|---|---|
| Manrope | geometric grotesque | free, OFL | 156–192+ (6 p.) | 3 | 18 | 31 | Jan 2026 | Feb 2025 |
| DM | family tag: DM Sans / DM Serif / DM Mono | free, OFL | 125–160+ (5 p.) | 5 | 15 | 31 | Sep 2025 | Jan 2025 |
| Inter | neo-grotesque sans | free, OFL | 125–160+ (5 p.) | 4 | 14 | 31 | Aug 2025 | May 2025 |
| Noto | family tag: Noto | free, OFL | 125–160+ (5 p.) | 1 | 18 | 31 | Jul 2025 | Jan 2025 |
| Roboto | neo-grotesque sans | free, Apache/OFL | 125–160+ (5 p.) | 0 | 11 | 31 | Sep 2025 | Feb 2025 |
| Poppins | geometric sans | free, OFL | 125–160+ (5 p.) | 1 | 8 | 30 | Aug 2025 | Dec 2024 |
| Space | family tag: Space Grotesk / Space Mono | free, OFL | 125–160+ (5 p.) | 3 | 18 | 20 | Jul 2025 | Oct 2024 |
| Playfair | display serif | free, OFL | 125–160+ (5 p.) | 1 | 16 | 12 | Jun 2025 | Apr 2024 |
| Satoshi | geometric grotesque | free, ITF FFL | 94–128 (4 p.) | 4 | 19 | 15 | Jul 2025 | Jul 2024 |
| Cormorant | display serif (Garamond) | free, OFL | 94–128 (4 p.) | 1 | 13 | 13 | Jun 2025 | Jan 2024 |
| Barlow | grotesque sans (incl. condensed) | free, OFL | 94–128 (4 p.) | 2 | 11 | 12 | Jul 2025 | Jun 2024 |
| Work Sans | grotesque sans | free, OFL | 94–128 (4 p.) | 1 | 12 | 6 | Jun 2025 | Dec 2023 |
| Plus Jakarta Sans | geometric sans | free, OFL | 63–96 (3 p.) | 0 | 14 | 16 | Jun 2025 | May 2024 |
| Oswald | condensed sans | free, OFL | 63–96 (3 p.) | 2 | 11 | 12 | Jun 2025 | Sep 2023 |
| Bebas | condensed caps | free, OFL | 63–96 (3 p.) | 3 | 17 | 11 | Jul 2025 | Dec 2023 |
| Outfit | geometric sans | free, OFL | 63–96 (3 p.) | 0 | 12 | 9 | Jul 2025 | Oct 2023 |
| Fragment Mono | mono | free, OFL | 32–64 (2 p.) | 2 | 22 | 18 | Aug 2025 | Oct 2023 |
| Figtree | geometric sans | free, OFL | 32–64 (2 p.) | 2 | 14 | 15 | Sep 2026 | Dec 2023 |
| Anton | condensed display sans | free, OFL | 32–64 (2 p.) | 3 | 14 | 10 | May 2025 | Apr 2023 |
| Instrument Sans | grotesque sans | free, OFL | 32–64 (2 p.) | 3 | 16 | 9 | Jun 2025 | Aug 2023 |
| Urbanist | geometric sans | free, OFL | 32–64 (2 p.) | 1 | 16 | 8 | May 2025 | Oct 2022 |
| Archivo | grotesque sans | free, OFL | 32–64 (2 p.) | 4 | 16 | 7 | Jul 2025 | Jul 2023 |
| Lora | text serif | free, OFL | 32–64 (2 p.) | 2 | 8 | 7 | Jun 2025 | Jan 2023 |
| Syne | display sans | free, OFL | 32–64 (2 p.) | 1 | 15 | 6 | Jun 2025 | Apr 2023 |
| Clash | display sans (Clash Display/Grotesk) | free, ITF FFL | 32–64 (2 p.) | 2 | 18 | 5 | Mar 2025 | Jul 2023 |
| EB Garamond | old-style serif | free, OFL | 32–64 (2 p.) | 2 | 13 | 4 | May 2025 | Apr 2022 |
| Geist | neo-grotesque sans | free, OFL | 28 (1 p.) | 2 | 15 | 21 | Aug 2025 | Dec 2023 |
| Geist Mono | mono | free, OFL | 16 (1 p.) | 4 | 5 | 15 | Jun 2025 | Sep 2024 |
| Instrument Serif | condensed display serif | free, OFL | 26 (1 p.) | 2 | 21 | 11 | Jul 2025 | Aug 2023 |
| JetBrains Mono | mono | free, OFL | 31 (1 p.) | 3 | 16 | 10 | Jun 2025 | Jun 2021 |
| Switzer | neo-grotesque sans | free, ITF FFL | 27 (1 p.) | 3 | 19 | 5 | Apr 2025 | Sep 2021 |
| Bricolage Grotesque | grotesque display sans | free, OFL | 16 (1 p.) | 2 | 11 | 5 | May 2025 | Dec 2023 |
| Sora | geometric sans | free, OFL | 29 (1 p.) | 1 | 15 | 5 | Jun 2025 | May 2021 |
| Host Grotesk | grotesque sans | free, OFL | 4 (1 p.) | 1 | 2 | 4 | Jun 2025 | Jan 2025 |
| Unbounded | display sans | free, OFL | 16 (1 p.) | 0 | 11 | 4 | Apr 2025 | Feb 2023 |
| Onest | grotesque sans | free, OFL | 9 (1 p.) | 0 | 7 | 4 | Jun 2025 | Sep 2023 |
| Fraunces | soft old-style display serif | free, OFL | 16 (1 p.) | 2 | 10 | 3 | Jun 2025 | Feb 2021 |
| Hanken Grotesk | grotesque sans | free, OFL | 10 (1 p.) | 0 | 6 | 3 | Jun 2025 | Nov 2023 |
| Schibsted Grotesk | grotesque sans | free, OFL | 4 (1 p.) | 1 | 2 | 2 | May 2025 | Feb 2024 |
| Mona Sans | grotesque sans | free, OFL | 7 (1 p.) | 0 | 4 | 2 | Jun 2025 | Jun 2023 |
| Funnel Display | display sans | free, OFL | 2 (1 p.) | 0 | 2 | 2 | Apr 2025 | Feb 2025 |
| Boska | display serif | free, ITF FFL | 3 (1 p.) | 0 | 2 | 2 | May 2025 | Jan 2023 |
| Newsreader | text / display serif | free, OFL | 7 (1 p.) | 2 | 2 | 1 | Mar 2025 | May 2021 |
| Epilogue | grotesque sans | free, OFL | 26 (1 p.) | 1 | 17 | 1 | Apr 2025 | Feb 2021 |
| General Sans | grotesque sans | free, ITF FFL | 22 (1 p.) | 1 | 18 | 1 | Feb 2025 | Aug 2021 |
| Crimson | text serif | free, OFL | 16 (1 p.) | 0 | 10 | 1 | Feb 2025 | Mar 2021 |
| Spectral | text serif | free, OFL | 11 (1 p.) | 0 | 10 | 1 | Apr 2025 | Jan 2021 |
| Sentient | serif | free, ITF FFL | 5 (1 p.) | 0 | 5 | 1 | Feb 2025 | Oct 2021 |
| Departure Mono | pixel mono | free, OFL | 1 (1 p.) | 0 | 1 | 1 | Apr 2025 | Apr 2025 |
| Zodiak | serif | free, ITF FFL | 5 (1 p.) | 0 | 4 | 0 | May 2024 | Mar 2022 |
| Gambetta | serif | free, ITF FFL | 4 (1 p.) | 0 | 4 | 0 | Jun 2023 | Jul 2022 |
| Martian Mono | mono | free, OFL | 1 (1 p.) | 0 | 1 | 0 | Sep 2024 | Sep 2024 |
| Commit Mono | mono | free, OFL | 1 (1 p.) | 0 | 0 | 0 | Nov 2023 | Nov 2023 |

**What the tags show.**

- **Winners use paid neo-grotesques.** Site of the Day badges among the newest 31 sites of each tag: Neue Montreal 12, Founders (Grotesk) 11, Suisse 9, Aeonik 8, ABC (Dinamo) 7, Graphik 7, Roobert 6. The 27 paid tags carry 152 SOTD badges on their first pages; the 53 free tags carry 78.
- **One display serif stands out: PP Editorial New.** 10 of its 27 tagged sites are Sites of the Day, the highest share of any serif. Canela (3 of 31), Ogg (4 of 29), Migra (5 of 21) and Tiempos (5 of 31) follow. All paid.
- **Free sans, by frequency:** Inter (31 tagged sites inside four months of 2025, 4 of them SOTD), then the DM family, Manrope, Poppins, Roboto, Space, Satoshi. **Geist is the riser:** 21 of its 28 tagged sites date from January 2025 or later.
- **Free serifs:** Playfair and Cormorant have the most listings (5 and 4 pages) but one SOTD each among their newest 31. **Instrument Serif is the fastest-rising free serif** (26 sites, 11 since January 2025, 2 SOTD). Fraunces 16 sites (2 SOTD). Newsreader 7 sites (2 SOTD).
- **Free monos:** Fragment Mono (2 pages, 18 since January 2025), **Geist Mono (16 sites, 4 of them SOTD, 15 since January 2025)**, JetBrains Mono (31 sites, 3 SOTD).
- **Display against text.** The top text-and-display workhorses are the grotesques (set light and large for display, regular for text). The serifs with SOTD badges are all display cuts used for headlines only. No serif is used as a text face often enough to count.

Raw pages and the parsed data are not kept in the repository (working files); the tag URLs above reproduce every row.

### 2.2 What the research write-ups in this repository counted

**Trends** (`docs/reference/trends/README.md`, curated.design and recent.design, scan of 11 December 2026). This is the only late-2026 sample.

| Finding | Count | Bears on |
|---|---|---|
| Families by sites (77-site sample) | Inter 21, Geist 10, Suisse Intl 7, DM Sans 4, PP Neue Montreal 3, Roobert 3, ABC Diatype 3 | text face |
| Mono families | Geist Mono 5, Suisse Intl Mono 3, IBM Plex Mono 2, Fragment Mono 2, JetBrains Mono 2 | mono accent |
| Display face class, newest 35 | grotesque 15, geometric sans 10, **serif 7**, condensed or novelty 3 | display |
| Mono accent | 15 of 35 newest (43%), 29 of 77 (38%); labels only, never headlines | mono accent |
| A serif somewhere on the page | 25 of 77 (32%); in the 20 sites scrolled, 7, and 3 of those as an italic accent in a sans headline | serif, two voices |
| Pairings (77) | one sans 30, sans + mono 20, sans + serif 17, sans + serif + mono 7 | system shape |
| Named serifs, once or twice each | PP Editorial New 2; Fraunces, Instrument Serif, Sentient, Literata, IBM Plex Serif, Cambon, Orbikular, ITC Galliard, Signifier and others 1 | display |
| Hero weight | 8 of 12 measured are 300 to 400 | weights |
| Display tracking | negative on 34 of 35; −0.04em most common; labels +0.12 to +0.24em | tracking |
| Case | sentence case 24 of 35 | case |
| Hero size | 24 of 35 between 41 and 72px; 9 of 20 have type of 120px or more somewhere lower down | scale |
| Variable fonts | at least 7 of 35; used for in-between weights (420, 440, 350), not animated axes | axes |

**Competitors** (`docs/reference/competitors/README.md`, 20 adhesive sites and 9 well-designed material brands).

| Finding | Count | Bears on |
|---|---|---|
| Adhesive category: geometric or neutral sans, sentence case | 10 of 20 | avoid |
| Adhesive category: condensed bold uppercase | 7 of 20 | avoid |
| Adhesive category: tight grotesque at display size | 2 (Bondtite, Archivo 600 at −3.5%; Pidilite, Articulat CF at −4%) | avoid |
| Adhesive category: serif display | 1 (Jivanjor, Amethysta 400 at 40 to 44px) | open ground |
| Adhesive category: Devanagari as live type | 1 (Euro 7000, Anek Devanagari 600) | open ground |
| Well-designed material brands: **serif display + neutral grotesque** | **6 of 9** (Arclin, Dinesen, COAT, Lick, Bauwerk, FENIX) | system shape |
| Material brands: mono or tracked caps for labels | 2 of 9 (Arclin, Lick) | mono accent |
| Material brands: italic and roman in one headline | 2 of 9 (COAT with Editorial New, FENIX) | two voices |
| Material brands: one light grotesque pushed large | 2 of 9 (Q Industrial at 300 and −5%, Backdrop) | all-sans option |

Its conclusion ("the gap", point 3): a serif display at real size with a grotesque for text and a mono for specifications is the majority pattern among well-designed material brands and is absent from adhesives; a designed Devanagari display line would be a first in the category.

**Awwwards** (`docs/reference/awwwards/README.md`): **not written when this file was finalised** (checked at the start and again at the end; see section 9). The other researcher's raw captures were present, and their `meta.json` files were read for fonts only, without looking at the frames. Treat this as provisional and superseded by that README when it lands. 16 recent winners with readable font data:

| Site | Heading face | Other faces |
|---|---|---|
| Forge Automotive | **PP Editorial New 200 at 80px** | Geist (labels) |
| Seasats | Season Mix at 124px | Season Sans, PP Supply Mono |
| Polpharma Biologics | Concrettem at 80px | Season Sans |
| Delta Cafés | custom "delta-season" 300 at 77px | Trade Gothic |
| Agrumea Farm | IvyStyle Sans | IvyMode (serif, labels) |
| Kozowood | PP Mori | Ogg (serif wordmark) |
| Coffee-Tech | **Inter 500 at 216px, −7%** | none |
| Cominvi | Helvetica Now Display | PP Supply Mono |
| Wolverine Worldwide | ABC Diatype 700 at 128px | ABC Diatype Mono |
| SSTR | ABC Monument Grotesk, caps | its Mono |
| Lightweight | ABC Repro | none |
| Floema | Zimula | none |
| Son Daven | KTF Metro | none |
| Zeroz (Otsuka) | Helvetica Now Display | Tazugane Gothic |
| Bucks Sauce | custom display sans, caps | Inter Tight |
| Sweet Tape | Futura PT Condensed 800, caps | Inter Tight |

Read that way: a grotesque or other sans heads 11 of 16; a serif or flared face appears on 5 (Editorial New as the display face once; Season Mix, a flared hybrid, once; serif accents twice; one custom face unclassified); a mono accent on 4; free faces are Inter (1 as the only family, at 216px), Inter Tight (2, as text) and Geist (1, as labels beside Editorial New). Sweet Tape, a tape brand, uses the condensed-caps voice of the adhesive category.

### 2.3 What current typography sources show (pages opened 11 December 2026)

| Source | What it shows | Note |
|---|---|---|
| Typewolf, home page, https://www.typewolf.com/ | "Most popular fonts on Typewolf": Apercu, GT America, Futura, Founders Grotesk, Neue Haas Grotesk, Canela, Graphik, Proxima Nova, GT Walsheim, Avenir, Maison Neue, Circular, Brandon Grotesque, Ogg, Helvetica Neue. All paid: grotesques plus two display serifs (Canela, Ogg). | Its Site of the Day feed (https://www.typewolf.com/site-of-the-day) ended at 14 December 2025 when opened. Of the last nine entries, eight lead with a serif or flared display face and seven of those pair it with a sans (Editorial Old + Neue Montreal, Tobias + Diatype + Diatype Mono, Signifier + Switzer, Arizona Flare + Dia, DaVinci + Suisse Int'l, Grenette + Styrene, Cardinal + Sweet Sans; Swear + DM Mono is the eighth; Kabel + Neue Haas Grotesk is all sans). The classes are my reading of the typeface names; the sites were not opened. |
| Typewolf, "Top 40 Google Fonts", https://www.typewolf.com/google-fonts (page says updated 12 January 2026) | 1 DM Sans, 2 Inter, 3 Space Mono, 4 Space Grotesk, 5 Work Sans, 6 Syne, 7 Libre Franklin, **8 Cormorant**, 9 Fira Sans, **10 Eczar**, … **16 Fraunces**, … 27 IBM Plex Sans, 28 Manrope | Eczar, a Latin and Devanagari family, is in the top ten. Newsreader, Instrument Serif and Geist are not on the list. |
| Google Fonts catalogue data, https://fonts.google.com/metadata/fonts (1,961 families) | Popularity rank: Inter 5, DM Sans 21, Cormorant Garamond 56, Bricolage Grotesque 76, Instrument Serif 77, Fraunces 78, Geist 86, Instrument Sans 106, Newsreader 108, Geist Mono 120, JetBrains Mono 43. Devanagari: Poppins 8, Noto Sans 19, Mukta 125, Hind 133, Noto Sans Devanagari 202, Eczar 387, Tiro Devanagari Hindi 479, Noto Serif Devanagari 670, Anek Devanagari 850. | Its "trending" rank is dominated by small-script Noto families and is not a design signal; the candidates on it are Noto Sans Devanagari (5), Fragment Mono (32) and Onest (40). 63 families carry a Devanagari subset. New in 2026: Kripa (Devanagari sans, September), Libre Caslon Condensed (September), Redaction (October). Google Sans went open source in December 2025 and is now the 4th most used family; Jivanjor already uses it. |
| Fontshare catalogue data, https://api.fontshare.com/v2/fonts (100 families, Latin only) | By views: Satoshi, Clash Display, General Sans, Cabinet Grotesk, Ranade, Chillax, Clash Grotesk, Switzer. Serifs: Zodiak, Sentient, Boska, Bespoke Serif, Gambetta. | No family has Devanagari. Nothing added since May 2022. Licence: ITF Free Font License 2.0 of 17 August 2026 (see section 3). |
| Fonts In Use, https://fontsinuse.com/ | Recent uses are mostly print and identity (ABC Monument Grotesk, Caslon Ionic, Archive Garamond, HK Grotesk). Most-used list: Helvetica, Futura, Akzidenz-Grotesk, Neue Helvetica, News Gothic, Suisse Int'l. | Little web-specific signal. |
| Creative Boom, "The 50 fonts that will shape design in 2027", 7 December 2026, https://creativeboom.com/inspiration/top-50-fonts-in-2027 | Söhne first; Season (Displaay), Signifier, Affairs (Arclin's text face), ABC Arizona Flare, ABC Diatype, Druk Wide. About 20 of the 50 are serifs. Free ones named: Google Sans Flex, Atkinson Hyperlegible Next, BDO Grotesk. | A trade roundup, not a count. It agrees with the provisional Awwwards read: Season and flared hybrids are current. |
| Creative Boom, "15 typefaces designers love to use in 2026", 15 April 2026, https://www.creativeboom.com/the-edit/15-typefaces-designers-cant-stop-using-or-admiring-in-2026/ | Helvetica, Poppins, Futura, Inter, Avenir, Druk, Bricolage Grotesque, Aeonik among them | Survey of working designers; skews to defaults. |

Reading: every source that tracks designed sites shows the same two things as the tags. Text is a neutral grotesque, and when a site wants a second voice it is a display serif (Editorial New, Canela, Ogg, Signifier) or, most recently, a flared hybrid (Season Mix, Arizona Flare). No free typeface is a close match for the flared hybrids; that is noted as an upgrade in section 8.

### 2.4 What the category uses, so the choice stays clear of it

Typefaces found on the 20 adhesive sites (competitors README, section 1): Montserrat (Fevicol, Euro 7000), Hind (Fevicol body), Poppins (Euro, Greenline today), Roboto and Roboto Condensed (Euro, Mahacol, Titebond, UHU, H.B. Fuller), Google Sans and Amethysta (Jivanjor), **Anek Devanagari (Euro 7000 headings)**, Archivo (Bondtite), Barlow and Barlow Condensed (Wood Fix, Gorilla), Albert Sans (Gorilla), Raleway and Bebas (Araldite), Manrope (Asian Paints), Work Sans (Bostik), Open Sans (Jowat, Greenline today), Oswald (Titebond), Rubik (Mahacol), Kanit and Yantramanav (Greenline today), Articulat CF, Klavika, Proxima Nova, Gotham, Futura.

None of these is used in the systems below, with two exceptions made on purpose so the evidence could speak: system F is built on Anek because it is the only free family that covers Latin and Devanagari with a width axis, and system E uses Hind for Devanagari because it comes from the same foundry as General Sans. Both overlaps are counted against those systems under distinctiveness.

## 3. Candidate systems

Eight systems were built, each only from faces that can be licensed for a client site at no cost. Four lead with a serif (A, B, C, G), three are all sans (D, E, F), and one is a sans with a serif second voice (H), because the evidence points both ways: material brands pair a serif display with a grotesque (6 of 9), while the newest sites are mostly sans with a mono accent (25 of 35 display faces are sans; 43% carry a mono).

| | Display | Text and UI | Labels and specifications | Devanagari | Built to test | 
|---|---|---|---|---|---|
| **A** | Newsreader, optical size 72, weight 300, with its italic | Geist 400 / 500 | Geist Mono 500, uppercase | Noto Serif Devanagari 300 | The material-brand pattern (serif + grotesque + mono) with the free face closest in form to PP Editorial New, the serif with the highest share of Site of the Day badges. Geist and Geist Mono are the most-counted free text and mono faces after Inter in the trends sample (10 and 5 of 77). |
| **B** | Fraunces, optical size 144, weight 340, with its italic | DM Sans | DM Mono | Eczar 400 | The same pattern with a warmer, softer serif. Fraunces is counted in the trends sample and is 16th on Typewolf's Google list; DM Sans is 1st on that list and has 4 of 77; Eczar is 10th and has Latin and Devanagari in one design. |
| **C** | Instrument Serif 400, with its italic | Instrument Sans | JetBrains Mono | Tiro Devanagari Hindi 400 | The same pattern with the fastest-rising free serif on Awwwards (11 tagged sites since January 2025) and its sister sans. |
| **D** | Inter, display optical size, weight 400, −0.045em | Inter | Geist Mono | Noto Sans Devanagari 400 | The most-counted free face everywhere (21 of 77; 31 tagged Awwwards sites in four months) in the most common current pairing, sans + mono (20 of 77). |
| **E** | General Sans 300 | General Sans 400 / 500 | Commit Mono | Hind 300 | The exact pair on the top-ranked trends reference (Aonnoy Sengupta: General Sans 300 with Commit Mono), and the usual free stand-in for PP Neue Montreal, the tag with the most Site of the Day badges. |
| **F** | Anek Latin 500 | Anek Latin 400 | Geist Mono | Anek Devanagari 500 | Whether one family across both scripts beats a pairing. Anek is the only free family with Latin, Devanagari and a width axis. |
| **G** | Cormorant Garamond 400, with its italic | Outfit 300 / 400 | Outfit 500, tracked caps (no mono) | Noto Serif Devanagari 300 | The free serif with the most Awwwards listings (4 pages) and 8th on Typewolf's Google list, in the pairing measured on the YOIN reference (Outfit with Cormorant Garamond), and a system with no mono. |
| **H** | Geist 400, −0.05em, with **Instrument Serif Italic** for one phrase | Geist | Geist Mono | Tiro Devanagari Hindi 400 | The pattern the trends scan marks as fresh: a sans headline with one serif italic word (Clusia, Interfere, Shopify Editions), sans + serif + mono (7 of 77). The Hindi line takes the serif voice. |

Faces considered and left out, with the reason:

- **Playfair Display** (5 Awwwards pages): one Site of the Day in its newest 31, and its heavy Didone contrast is the 2015 template serif. **EB Garamond, Lora, Crimson, Spectral**: text serifs, no display cut.
- **Satoshi, Clash Display, Cabinet Grotesk, Switzer** (Fontshare's most viewed): Switzer is a Helvetica-like and adds nothing D does not show; the others are geometric display sans faces, the class the adhesive category already uses. All carry the Fontshare licence limits below.
- **Bricolage Grotesque** (16 Awwwards sites, named by working designers in April 2026): a characterful grotesque, but all-sans systems scored too low on category distinctiveness for a third one to change the result.
- **Google Sans** (has Devanagari, open source since December 2025): Jivanjor's face.
- **Poppins, Mukta, Rajdhani, Teko, Baloo 2** (the most used Devanagari-capable families): Poppins is in use at Euro 7000 and on the current Greenline site; the rest are the default Indian web faces of the last decade.
- **Sentient, Zodiak, Gambetta, Boska** (Fontshare serifs): 3 to 5 Awwwards sites each, no Site of the Day.
- **Rozha One** for Devanagari display: striking (see the audition sheet) but a single heavy weight with a Didone Latin; kept as an option for one poster-like moment, not a system.

### Licences

| Licence | Applies to | What it allows | Source |
|---|---|---|---|
| **SIL Open Font License 1.1** | Newsreader, Geist, Geist Mono, Noto Serif Devanagari, Noto Sans Devanagari, Fraunces, DM Sans, DM Mono, Eczar, Instrument Serif, Instrument Sans, JetBrains Mono, Tiro Devanagari Hindi, Inter, Hind, Anek Latin, Anek Devanagari, Cormorant Garamond, Outfit, Commit Mono | Commercial use, self-hosting, embedding, subsetting, conversion and modification. The fonts may not be sold on their own. None of these declares a Reserved Font Name in its copyright line. | Each family's `OFL.txt` in https://github.com/google/fonts/tree/main/ofl (opened for all 19 Google families on 11 December 2026); Commit Mono's `license.txt` in release v1.143, https://github.com/eigilnikolajsen/commit-mono |
| **ITF Free Font License 2.0** (17 August 2026) | General Sans (system E) and every Fontshare family | Commercial use on websites, and self-hosting "on your own servers or infrastructure for use on your own websites". But: no modification, **no subsetting and no format conversion**; no redistribution, including "through another … repository"; "You may not provide the Font Software directly to external designers, agencies, contractors"; the licence can be terminated. | `License/FFL.txt` inside the family download from https://www.fontshare.com/fonts/general-sans (read in full) |

For a client site the Fontshare terms mean the client must download its own copy, the files must be shipped exactly as supplied, and they should not be committed to a repository that anyone outside the client and its agency can read. That is workable but it is not as clean as the OFL, and it is scored accordingly. In this folder the Fontshare files are kept under `raw/` (untracked) for that reason, and specimen E falls back to Fontshare's own CDN if they are absent.

## 4. Specimens and what they showed

Each system has a standalone page in `specimens/` with the same content in a light block (#F4F1EA ground, #171614 text, #1F5233 accent) and a dark block (#151513 ground, #F1EEE6 text): the recommended hero ("Every joint, made strong." with the supporting sentence and both buttons), the brand statement, both Hindi lines, the G9 card with its chips, the four product names, the numbers row, the story at 16px, a mono table, a label and a button. The colours are placeholders; another researcher is deciding colour. Each page was captured with `scripts/research/capture.mjs` at 1440px and with `--mobile`, and the captures were read.

`specimens/compare.html` sets the three decisive tests for all eight systems on one page. `specimens/devanagari-audition.html` sets both Hindi lines in 16 free Devanagari faces.

**The headline, all eight systems at 84px**

![Hero headline in all eight systems](shots/compare-headline.jpg)

**Product names and figures at 60px**

![Product names and figures in all eight systems](shots/compare-figures.jpg)

**Devanagari beside the Latin display face**

![Hindi line beside the English headline in all eight systems](shots/compare-devanagari.jpg)

What the captures showed, system by system:

| | Headline | Figures and G | Devanagari | Text and labels | Dark theme and mobile |
|---|---|---|---|---|---|
| **A** | Light, wide, high contrast; the italic is a clear second voice at the same weight. The most presence per pixel of the serifs without looking heavy. | Lining by default. The 1 has a flag and a foot: G11 is unambiguous. G has a spur and reads at once. Tabular set present. | Noto Serif Devanagari 300 matches the Latin's stroke weight and contrast; the two lines look like one design. | Geist at 16px is even and neutral; Geist Mono labels are crisp at 12px. | Holds on dark at 300 at headline size. At 390px the 44px headline breaks into two clean lines. |
| **B** | Characterful, soft. At optical size 144 the letters in "Every" touch at −0.035em; needs looser tracking, which costs density. | The 1 has a small flag and no foot: "G11" is readable but less distinct than in A. No tabular figures in the served file. | Eczar starts at 400, visibly heavier than the Latin at 340. | DM Sans is friendly and wider; DM Mono is light at 12px. | Fine. |
| **C** | Condensed, so it sets the same words in about 85% of the width and feels dense and editorial. One weight only: no way to go lighter or heavier. | **The 1 is indistinguishable from a lower-case l: "G11" reads "Gll" and "51" reads "5l".** No tabular figures. | Tiro Devanagari Hindi is a traditional, calligraphic design and harmonises very well, slightly heavier than the Latin. | Instrument Sans is clean, a little narrow; JetBrains Mono is wider and more "code" than the others. | Holds well on dark (no hairlines). On mobile the condensed headline keeps a large size in two lines. |
| **D** | Clean and anonymous. Reads as software. This is the tight-grotesque voice Bondtite and Pidilite already use. | The best figures of the eight: open, even, flagged 1, tabular set. | Noto Sans Devanagari matches well in weight. | The most readable text. | Fine everywhere. |
| **E** | Elegant at weight 300, airy. Close to the top trends reference. | **The 1 has no flag at display size: "G11" reads "GII".** No tabular figures. | Hind 300 is thinner and plainer than the Latin; acceptable. | General Sans text is good; Commit Mono is neutral. | Thin on dark at 300. |
| **F** | Strong, plain, a little compressed. Looks like a category site (Euro 7000 uses the same Devanagari). | Clear figures and G, tabular set. | The best match of all, by construction: one family. | Anek Latin text is slightly tight at 16px. | Fine. |
| **G** | Delicate and literary; hairlines are thin, and the headline has less weight on the page than A at the same size. | **Old-style figures by default ("G11" sets as small figures); needs `lnum` everywhere.** With it, clear and elegant but light. | Noto Serif Devanagari 300 is slightly heavier than Cormorant 400; fine. | Outfit is a geometric sans, the text voice of half the adhesive category; at weight 300 it is light for body. Tracked-caps labels work, but chips and tables lose the instrument-like feel the mono gives. | Hairlines get thinner still on dark. |
| **H** | Contemporary; the serif italic phrase lands well. With the roman in Geist it is closer to a software or studio site than to a material brand. | Geist figures are clear, flagged 1, tabular set; wide, so the four product names wrap sooner. | Tiro beside a sans Latin is a deliberate contrast rather than a match. | Same as A. | Fine everywhere; smallest payload. |

Full captures:

| System | Desktop, light | Others |
|---|---|---|
| A | ![System A, light](shots/a-desktop-light.jpg) | [dark](shots/a-desktop-dark.jpg) · [mobile](shots/a-mobile.jpg) |
| B | ![System B, light](shots/b-desktop-light.jpg) | |
| C | ![System C, light](shots/c-desktop-light.jpg) | [dark](shots/c-desktop-dark.jpg) · [mobile](shots/c-mobile.jpg) |
| D | ![System D, light](shots/d-desktop-light.jpg) | |
| E | ![System E, light](shots/e-desktop-light.jpg) | |
| F | ![System F, light](shots/f-desktop-light.jpg) | |
| G | ![System G, light](shots/g-desktop-light.jpg) | |
| H | ![System H, light](shots/h-desktop-light.jpg) | [dark](shots/h-desktop-dark.jpg) · [mobile](shots/h-mobile.jpg) |

### Devanagari: what was checked

- **Coverage, from the font files, not the listings.** For 16 candidate faces the character map was read with fontTools: every character in "बनाये हर जोड़ मजबूत" and "चलो जोड़े मजबूती से" is present in all 16, including ड़ (as a single code point and as ड + nukta). Of the 128 code points in the Devanagari block: Noto Serif Devanagari, Noto Sans Devanagari, Tiro Devanagari Hindi and Anek Devanagari 128; Mukta 127; Eczar 126; Martel 122; Hind 94.
- **Shaping.** All have the OpenType features Hindi needs (conjuncts, half forms, reph, nukta, above- and below-base mark positioning).
- **Rendering.** Both lines were rendered at 54px in all 16 and read: matras sit correctly, the nukta under ड़ is placed, the headline (shirorekha) is continuous. See `shots/devanagari-audition-1.jpg`, `-2.jpg` and `-3.jpg`.
- **Not checked:** a native reader has not reviewed the lines. The copy deck's spellings were used as given.

![Devanagari audition, first part](shots/devanagari-audition-1.jpg)

## 5. Scoring

### Weights

| Criterion | Weight | Why this weight |
|---|---|---|
| Evidence fit | 20% | The instruction is that the research decides. It is not higher because the best evidence is about paid faces and about system shapes, so fit is always partly by analogy. |
| Display impact on the real headlines | 20% | The Awwwards jury gives design 40% and creativity 20%, and on a page this spare the headline type is most of the design. |
| Distinctiveness within the adhesive category | 15% | The brief asks for the best site in the category; a system the category already uses cannot deliver that, however well it scores elsewhere. |
| Readability of body and UI text | 10% | Usability is 30% of the jury score, but all eight text faces are competent, so this separates little. |
| Devanagari quality and harmony | 10% | Two brand lines, set as display type. A category first if done well. |
| Numerals and the capital G | 10% | Product names are a G and a number; four proof figures carry the page. |
| Performance | 10% | Affects usability and Core Web Vitals; every system is within a workable budget, so it separates, not decides. |
| Licence clarity | 5% | A gate more than a scale: only one system is not OFL. |

### How evidence fit was scored

Five parts, so the number can be checked: (a) the system's shape among the nine well-designed material brands, up to 2.5 (serif display + grotesque, 6 of 9, scores 2.5; sans with a serif accent 1.5; one grotesque set large, 2 of 9, scores 1); (b) its shape in the late-2026 sample, up to 2.5 (sans only or sans + mono, 65% of 77, scores 2.5; a serif display or sans + serif + mono, 7 of 35 and 7 of 77, scores 1.5); (c) whether its actual faces, or the paid faces they stand in for, are counted among winners, up to 3; (d) a mono accent, 1 (43% of the newest 35); (e) a two-voice headline, 1 (COAT, FENIX, Clusia, Interfere, Shopify Editions).

| | (a) | (b) | (c) | (d) | (e) | Evidence fit |
|---|---|---|---|---|---|---|
| A | 2.5 | 1.5 | 2: Geist 10 of 77, Geist Mono 5 of 77 and 4 SOTD; Newsreader itself only 7 tagged sites, counted as the stand-in for Editorial New | 1 | 1 | 8 |
| B | 2.5 | 1.5 | 1.5: DM Sans 4 of 77 and first on Typewolf's Google list; Fraunces 16 sites | 1 | 1 | 7.5 |
| C | 2.5 | 1.5 | 2: Instrument Serif 26 sites and rising, Instrument Sans 3 SOTD, JetBrains Mono 3 SOTD | 1 | 1 | 8 |
| D | 1 | 2.5 | 3: Inter is the most-counted face in every source | 1 | 0 | 7.5 |
| E | 1 | 2.5 | 1.5: the exact pair of the top trends reference, but General Sans has 1 tagged site since 2025 | 1 | 0 | 6 |
| F | 0.5 | 2.5 | 0: Anek is not an Awwwards tag and is in no sample | 1 | 0 | 4 |
| G | 2.5 | 1.5 | 1.5: Cormorant 4 pages but 1 SOTD; Outfit 0 SOTD; the YOIN pair | 0 | 1 | 6.5 |
| H | 1.5 | 1.5 | 3: Geist, Geist Mono and Instrument Serif are each counted | 1 | 1 | 8 |

### The other criteria, in one line each

- **Distinctiveness.** Serif display at real size with a mono: on no adhesive site (A, B 9.5; C 9, since a condensed serif is nearer to the category's condensed caps; G 8.5, since Outfit is a category-style geometric sans). Sans with a serif accent: new to the category but the roman is still a grotesque (H 6). Light grotesque (E 4.5). Tight grotesque, used by Bondtite and Pidilite (D 3). Anek Devanagari is Euro 7000's heading face (F 2).
- **Display impact, numerals, Devanagari, readability.** From the captures; reasons in the table in section 4.
- **Performance.** Critical payload means display roman and italic, text and mono, Latin subsets, woff2: H 74 KB (9.5); G 107 KB, C 138 KB, D 172 KB (8.5); E 162 KB (8); A 180 KB with the display build in section 7, 324 KB without it (7.5); B 237 KB (6.5); F 124 KB but its Devanagari file is 251 KB (6). Devanagari files: Noto Serif 53 KB at one weight, Tiro 97 KB, Eczar 86 KB, Hind 70 KB, Noto Sans 50 KB.
- **Licence.** OFL 1.1 throughout scores 10. E scores 6 for the Fontshare terms in section 3.

### Table

| Criterion | Weight | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|---|
| Evidence fit | 20% | 8 | 7.5 | 8 | 7.5 | 6 | 4 | 6.5 | 8 |
| Distinct in category | 15% | 9.5 | 9.5 | 9 | 3 | 4.5 | 2 | 8.5 | 6 |
| Display impact | 20% | 9 | 8 | 8.5 | 6.5 | 7 | 6.5 | 7.5 | 7.5 |
| Body and UI readability | 10% | 9 | 8.5 | 8.5 | 9.5 | 8 | 7.5 | 7 | 9 |
| Devanagari | 10% | 9 | 7 | 9 | 8 | 7.5 | 9.5 | 7.5 | 7.5 |
| Numerals and G | 10% | 9 | 7 | 5.5 | 9.5 | 5.5 | 9 | 7 | 9 |
| Performance | 10% | 7.5 | 6.5 | 8.5 | 8.5 | 8 | 6 | 8.5 | 9.5 |
| Licence | 5% | 10 | 10 | 10 | 10 | 6 | 10 | 10 | 10 |
| **Weighted total** | 100% | **8.78** | **7.92** | **8.30** | **7.30** | **6.47** | **6.10** | **7.58** | **8.00** |

Order: A 8.78, C 8.30, H 8.00, B 7.93, G 7.58, D 7.30, E 6.47, F 6.10.

**Does the order depend on the weights?** With all eight criteria weighted equally: A 8.88, C 8.38, H 8.31. With distinctiveness removed altogether: A 8.65, H 8.35, C 8.18, D 8.06. With A's performance scored as if the display build were refused (6 instead of 7.5): A 8.63, still first. A leads under each; the runner-up changes between C and H depending on how much category distinctiveness counts.

## 6. Decision

**Winner: system A, 8.78.** Newsreader's display cut at weight 300 with its italic, Geist for text and interface, Geist Mono for labels and specifications, Noto Serif Devanagari 300 for the Hindi lines.

**Runner-up: system C, 8.30.** Instrument Serif, Instrument Sans, JetBrains Mono, Tiro Devanagari Hindi.

**They are within half a point (0.48).** They tie on evidence fit and Devanagari. A leads on numerals (9 against 5.5), display impact (9 against 8.5), distinctiveness and text readability. C leads on performance (8.5 against 7.5).

What would tip it to C:

- **If the product names and the figures were always set in the sans or the mono, never in the display face.** C's one real failure is that its 1 looks like an l. Take that test away (score both 9 on numerals) and C reaches 8.65 against A's 8.78: a tie in practice. But the copy deck's biggest moments are "G9" and "51", which is exactly where a display face should be used, so this would give away the page's largest type.
- **If the layout wants long headlines at large sizes in narrow columns or on mobile.** C's condensed forms fit about 15% more words per line. The recommended headline is four words, so this is not needed today.
- **If the client will not ship a locally built font file.** Then A loads Newsreader's optical-size files from Google at 324 KB critical. A still leads (8.63), but the gap to C narrows to 0.33.

What would tip it to H: a decision that the site should read first as a modern product brand and only second as a material brand. H is the lightest system and uses the same text and mono faces as A, so moving between A and H later means changing one role, not the system.

What the evidence does not support: an all-sans system for this brand. The newest sites are mostly sans, and D scores highest on readability and numerals, but the tight grotesque is the one "designed" voice the category already has (Bondtite, Pidilite), and the three all-sans systems finish sixth, seventh and eighth.

## 7. Implementation (system A)

Written against the Next.js 16.5.1 in this repository (`node_modules/next/dist/docs/app/api-reference/components/font.md` and the installed Google font list were read; every name and axis below exists in that version). Nothing in `src/` was changed by this research.

### 7.1 Files and loading

| Role | Family | Source | Loads | Size (woff2, Latin or Devanagari subset) | Preload |
|---|---|---|---|---|---|
| Display | Newsreader, display cut | `next/font/local`, the two files in `docs/reference/type/build/` (copy them to `src/app/fonts/`) | roman and italic, weight axis 200 to 800, optical size fixed at 72 | 61 KB + 67 KB | yes |
| Text and UI | Geist | `next/font/google`, `Geist` | weight axis 100 to 900 | 29 KB | yes |
| Labels, chips, tables | Geist Mono | `next/font/google`, `Geist_Mono` | weight axis 100 to 900 | 23 KB | yes |
| Devanagari display | Noto Serif Devanagari | `next/font/google`, `Noto_Serif_Devanagari` | weight 300 only, `devanagari` subset | 53 KB | no |

Critical payload (everything preloaded): **about 180 KB**. The Devanagari file (53 KB) loads only when a Hindi line is on the page and is not preloaded, because the recommended hero uses the Roman lock-up and the Devanagari line sits above the closing call to action.

**Why a local build for the display face.** Newsreader's display drawing lives at the top of its optical size axis. Through `next/font/google` there are two ways to get it, and neither is good: without `axes: ['opsz']` Google serves the text drawing (optical size 16), which is the wrong face at 100px; with it, the two files are 129 KB and 143 KB. The files in `build/` are Newsreader's own variable fonts with the optical size fixed at 72, cut to Google's Latin character range, weight axis and all OpenType features kept. `build/pin-newsreader.py` reproduces them from `Newsreader[opsz,wght].ttf` and `Newsreader-Italic[opsz,wght].ttf` in https://github.com/google/fonts/tree/main/ofl/newsreader (needs `fonttools` and `brotli`). The OFL permits this, and Newsreader declares no Reserved Font Name. Keep `OFL.txt` from that folder beside the files in `src/app/fonts/`.

If a local build is not wanted, the fallback is one line (`Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-display' })`) and costs about 143 KB more.

```ts
// src/app/fonts.ts
import localFont from "next/font/local";
import { Geist, Geist_Mono, Noto_Serif_Devanagari } from "next/font/google";

export const fontDisplay = localFont({
  src: [
    { path: "./fonts/NewsreaderDisplay-wght.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/NewsreaderDisplay-Italic-wght.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  fallback: ["Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const fontDeva = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["300"],
  variable: "--font-noto-deva",
  display: "swap",
  preload: false,
});
```

```tsx
// src/app/layout.tsx
<html lang="en" className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} ${fontDeva.variable}`}>
```

The current layout already loads `Geist` and `Geist_Mono` as `--font-geist-sans` and `--font-geist-mono`; those two calls stay as they are. The `next/font` variables carry the family names so the theme tokens below can use the role names without referring to themselves.

### 7.2 CSS variables (Tailwind 4, `src/app/globals.css`)

```css
@theme inline {
  --font-display: var(--font-newsreader), "Iowan Old Style", Georgia, serif;
  --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SF Mono", Menlo, monospace;
  /* Latin first, so figures and punctuation inside a Hindi line stay in Newsreader */
  --font-deva: var(--font-newsreader), var(--font-noto-deva), "Noto Serif Devanagari", serif;
}

:root {
  /* sizes */
  --text-display-xl: clamp(3rem, 1.2rem + 7.6vw, 9rem);        /* 48 → 144, one moment per page: G9, 51 */
  --text-display:    clamp(2.75rem, 1.2rem + 6.2vw, 7rem);     /* 44 → 112, hero headline */
  --text-h2:         clamp(2rem, 1.2rem + 3.2vw, 4rem);        /* 32 → 64, section headlines */
  --text-statement:  clamp(1.75rem, 1rem + 2.6vw, 3.25rem);    /* 28 → 52, brand statement */
  --text-h3:         clamp(1.375rem, 1.2rem + 0.7vw, 1.75rem); /* 22 → 28, card and story headings (Geist) */
  --text-figure:     clamp(2.25rem, 1.2rem + 3.6vw, 4.5rem);   /* 36 → 72, numbers row */
  --text-lede:       clamp(1.0625rem, 0.95rem + 0.45vw, 1.3125rem); /* 17 → 21 */
  --text-body:       1rem;                                     /* 16 */
  --text-small:      0.875rem;                                 /* 14 */
  --text-label:      0.75rem;                                  /* 12 */
  --text-deva:       clamp(2.3rem, 0.9rem + 5.15vw, 5.75rem);  /* Hindi display line, 0.92 of the hero size */
}
```

### 7.3 Roles

| Role | Family | Size | Weight | Tracking | Line height | Notes |
|---|---|---|---|---|---|---|
| Display XL (G9, one figure) | display | `--text-display-xl` | 300 | −0.04em | 0.92 | lining figures |
| Hero headline | display | `--text-display` | 300 | −0.035em | 0.98 | sentence case; the second phrase in the italic, same weight |
| Section headline | display | `--text-h2` | 300 | −0.03em | 1.02 | |
| Brand statement | display | `--text-statement` | 300 at 36px and up, 400 below; one step heavier (350, 450) in the dark theme | −0.02em | 1.12 | italic for the closing clause |
| Figures (51, 24, 2–3) | display | `--text-figure` | 300 | −0.03em | 1 | `font-variant-numeric: lining-nums tabular-nums` |
| Card and story heading | sans | `--text-h3` | 500 | −0.015em | 1.2 | |
| Lede | sans | `--text-lede` | 400 | −0.005em | 1.45 | max 56 characters a line |
| Body | sans | 16px | 400 | 0 | 1.6 | max 62 to 68 characters a line |
| Small, captions | sans | 14px | 400 | 0 | 1.5 | |
| Button | sans | 15px | 500 | −0.005em | 1 | |
| Label (eyebrow, section number, lock-up) | mono | 12px | 500 | +0.08em | 1.3 | uppercase |
| Specification chip, table cell | mono | 12.5 to 13px | 400 | 0 | 1.3 | `tabular-nums` |
| Hindi display line | deva | `--text-deva` | 300 | 0 | 1.3 | `lang="hi"`; never track or letter-space Devanagari; leave room above for matras |
| Hindi second line | deva | 0.5 of the above | 300 | 0 | 1.35 | |

These are the values in specimen A, which were taken from the measurements in the trends write-up (hero weight 300 to 400; display tracking −0.03 to −0.05em; labels +0.08em and up; display line height about 1.0) and then adjusted by eye on the captures.

### 7.4 Features and details

- **Figures.** Newsreader's default figures are lining. Set `font-variant-numeric: lining-nums tabular-nums` on the numbers row, the specification table and anything that counts up, so digits do not shift in width. Geist and Geist Mono have `tnum` too. Leave running text proportional.
- **Product names.** G3, G6, G9 and G11 are set in the display face at 300. The 1 has a flag and a foot, so G11 does not read as "Gll" (it does in Instrument Serif and General Sans; see `shots/compare-figures.jpg`).
- **Optical size.** The display files are the 72-point drawing at every size; `font-optical-sizing` has no effect on them. The build was rendered beside Google's file (`shots/a-pinned-check.jpg`): identical at 112px, slightly lighter at 52px, thin at 28px in weight 300. So use 400 below about 36px and do not use the display face below about 24px; below that, use Geist.
- **Dark theme.** Light serifs thin out on dark grounds. At 300 the hero holds at 44px and up on #151513 (see `shots/a-desktop-dark.jpg`); for the statement size and below, go one step heavier in the dark theme (the weight axis makes that free). Keep `-webkit-font-smoothing: antialiased` in both themes.
- **Italic as second voice.** One phrase per headline at most, same size and weight as the roman. No bold, no underline.
- **Arrows and the rupee sign.** → is not in the Latin subsets of Geist or Newsreader as served; use an inline SVG arrow in buttons. ₹ is in the display build's range but should be tested if prices are ever shown.
- **Devanagari.** Mark every Hindi string with `lang="hi"`. The 300 file has all 128 code points of the Devanagari block and the shaping features (conjuncts, reph, nukta, matra positioning); both brand lines were rendered and checked (`shots/devanagari-audition-1.jpg`). If Hindi ever needs a second weight, load the variable file instead (`weight: 'variable'`, 124 KB).
- **No fourth family.** Small caps, bold display and condensed cuts are not part of the system. Labels are mono uppercase.

## 8. Paid upgrade path

The evidence points at paid faces at every step. None is needed; each is a like-for-like swap for one role, and the CSS variables in section 7 mean a swap touches one `next/font` call.

| Role | In the system (free) | What the evidence points at (paid) | Evidence | Note |
|---|---|---|---|---|
| Display serif | Newsreader, display cut | **PP Editorial New** (Pangram Pangram) | 10 Sites of the Day among 27 tagged Awwwards sites; COAT (weight 200) and Forge Automotive (weight 200 at 80px) | Lighter weights (100, 200) and a more stylised italic than Newsreader. The first upgrade to buy if only one is bought. |
| Display serif, alternatives | | Canela (Commercial Type); Ogg (Sharp Type); Signifier (Klim) | Canela 3 SOTD of 31; Ogg 4 of 29; both on Typewolf's most-popular list; Signifier on Typewolf and Creative Boom's list | |
| Display, the newest direction | none: no credible free equivalent was found | **Season Mix** (Displaay); ABC Arizona Flare (Dinamo) | Season family on 3 of 16 recent winners in the raw Awwwards captures; both in Creative Boom's December 2026 list | Flared sans-serif hybrids. Would replace the display serif and change the character of the page; test before buying. |
| Text grotesque | Geist | Suisse Int'l (Swiss Typefaces); PP Neue Montreal (Pangram Pangram); ABC Diatype (Dinamo); Aeonik (CoType); Roobert (Displaay) | Neue Montreal 12 SOTD and Suisse 9 among their newest 31 tagged sites; Suisse 7, Neue Montreal 3, Roobert 3, Diatype 3 of 77 in the trends sample | Smallest visible gain of the upgrades: Geist is already the second most used face in the current sample. |
| Mono | Geist Mono | Suisse Int'l Mono; ABC Diatype Mono; PP Supply Mono | Suisse Mono 3 of 77; Diatype Mono and Supply Mono on recent winners | Buy with the matching text face or not at all. |
| Devanagari | Noto Serif Devanagari | A retail or commissioned Devanagari drawn to match the display serif | No source counted here covers Devanagari display type | Not evaluated. Foundries were not surveyed for this; if the Hindi lines become a signature of the brand, commissioning the two lines as lettering is the proportionate step. |

Prices and licence terms of the paid faces were not checked.

## 9. Limits and unverified points

- **The Awwwards write-up was not available.** `docs/reference/awwwards/README.md` did not exist at the start or at the end of this work (last checked 11 December 2026, 16:03 local time). Its raw captures existed and their font metadata was read (section 2.2), but its own tallies may differ. If it reports a different display-face split, re-run the evidence-fit rows in section 5.
- **Awwwards font tags are stale and partial.** Tagging all but stops after June 2025; only the first page of each tag was read; totals beyond the first page are estimates from page counts; the query filters and the search box were not used, as instructed. Tags do not say whether a face is used for display or text.
- **Typewolf's Site of the Day feed ended at 14 December 2025 when opened**, so it is a year old. Typeface classes for its entries are from the names, not from opening the sites.
- **Newsreader's own count is small** (7 tagged Awwwards sites, not in the 77-site sample). It was chosen as the nearest free form to PP Editorial New and then had to earn its place in the specimens; "nearest" is a judgement from the letterforms, not a measurement.
- **Scores for impact, readability and harmony are readings of the captures** by one reviewer, on one rendering engine (Chromium on Linux, greyscale antialiasing). Windows ClearType and Safari on macOS were not tested; light serifs can look thinner on Windows.
- **No native Hindi reader reviewed the Devanagari.**
- **The display build** (`build/`) was verified by rendering against Google's file, not by a font QA tool. Hinting was not inspected.
- **Fontshare terms** were read from the licence file in the download; no legal advice was taken. System E was not chosen, so this only matters if it is revisited.
- **Paid faces**: prices and licence terms not checked.
- Colours in the specimens are placeholders.
