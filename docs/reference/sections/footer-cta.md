# Footer and closing call to action: references

Research lane: the bottom of the home page. Footer first, then the closing call-to-action block above it (for Greenline Bond: dealer and distributor enquiries, phone, WhatsApp, the Ahmedabad address).

Captured 11 December 2026. Frames cited below are in `shots/` (same folder as this file). Bulk captures, contact sheets and meta files are in `raw/footer/` and `raw/cta/` (untracked).

How to read this file:

- "meta" means the value was read from the capture tool's `*-meta.json` (computed fonts, colours, library flags). "By eye" means I read it off a frame.
- "Gallery image" means the picture came from the gallery (footer.design, cta.gallery, curated.design), not from my own capture of the live site.
- Rankings and "worth borrowing" notes are my judgement. Layout, fonts, colours and libraries are evidence.
- References are for patterns only. No reference site's images, video, illustrations, 3D models, copy or licensed fonts should be reused. Every font named below is the reference's own and most are commercial.

## 1. What was looked at

| Source | What | Count | Where |
|---|---|---|---|
| https://www.footer.design/ | 29 listing pages across styles large-type, typographic, animated, interactive, bold (3 pages each); 3d, webgl, parallax, unusual, dark, grid (2 pages each); types business, technology, ecommerce, agency, finance, real-estate (1 page each) | 202 unique footers | `raw/footer/sheets/fd-01..13.jpg`, list in `footer-design-all.json` |
| https://curated.design/sections/type/footer/ | free cards only | 16 footers | `raw/footer/sheets/curated-footer-01.jpg` |
| footer.design detail pages | larger desktop and mobile images for a shortlist | 28 desktop, 27 mobile | `raw/footer/sheets/fd-desktop-01..07.jpg`, `fd-mobile-01..02.jpg` |
| https://www.cta.gallery/ | home feed plus categories form and call-to-buy | 77 cards | `raw/cta/sheets/cta-01..04.jpg` |
| https://curated.design/sections/type/cta/ | free cards only | 16 cards | `raw/cta/sheets/curated-cta-01.jpg` |
| Live sites, desktop | `capture.mjs --every 0.9 --max 20` | 12 footer sites, 7 CTA sites | `raw/footer/<slug>/`, `raw/cta/<slug>/` |
| Live sites, mobile | `--mobile` | 6 queued, 5 ran: usable footers on 4 (Vooma, WaxyWeb, Lantern, Inversa), Toon Boom unusable; Watts never got a capture slot and was withdrawn | `raw/footer/<slug>/<slug>-mobile-*` |

Totals: 218 footers and 93 closing CTAs seen at thumbnail size; 28 footers seen at larger size; 12 footers and 7 CTAs captured live.

The 28 shortlisted footers (footer.design slugs): vooma, toon-boom, inversa, heron-ai, northeast-tomato, lantern, waxyweb, modus-forma, watts, desourdy, maple-square, inspirux, digital-metal, kosbiotic, trionn-2026, prixa, gocanopy, agency-habitat, mother-design, flexion, united-carriers, everyrate, the-mortgage-expert, prime-asia, t3, skarlo, eleos, baseten. Each has a page at `https://www.footer.design/sites/<slug>`.

## 2. Pattern counts

### Footers (218 seen)

Tagged from thumbnails, one pass, by me. Treat the numbers as approximate (a small ghost wordmark or a phone number in 10px type is easy to miss at thumbnail size). Tags per footer are in `raw/footer/sheets/footer-tags.txt`.

| Pattern | Count | Share |
|---|---|---|
| Giant wordmark (brand name as the largest element) | 100 | 45% |
| Dark ground | 83 | 38% |
| Small link columns | 83 | 38% |
| Closing CTA headline inside the footer itself | 60 | 27% |
| Saturated colour ground | 57 | 26% |
| Illustration, photo or character | 37 | 16% |
| 3D or canvas object | 29 | 13% |
| Wordmark cropped by an edge | 27 | 12% |
| Street address shown | 26 | 11% |
| Phone number shown | 21 | 9% |
| Ghost wordmark (low contrast, behind content) | 20 | 9% |
| Rounded inset card footer | 18 | 8% |
| Ruled grid or bordered cells | 18 | 8% |
| Oversized contact line (email or phone as display type) | 11 | 5% |
| Marquee | 9 | 4% |

Combinations: wordmark with link columns 42; wordmark on dark 33; wordmark with a CTA headline 22; CTA headline without a wordmark 38; dark or saturated ground 138 of 218 (63%).

Within the 28 shortlisted: wordmark 23, link columns 16, address 13, dark 12, phone 12, CTA headline 10, colour ground 8, cropped wordmark 7, ruled grid 5, rounded card 4. Within the 12 picked for capture (same thumbnail tags): wordmark 11, address 6, dark 6, link columns 6, phone 6, colour ground 4, CTA headline 3, ruled grid 3. The shortlist over-represents address and phone on purpose, because Greenline Bond needs both.

Observations that the counts support:

- The giant wordmark is the default ending for a design-led site: nearly half of everything seen. On its own it will not read as distinctive. What distinguishes the better ones is what else happens to the wordmark (accent colour, technical drawing, lines that react, objects dropped on it, a shape that contains it).
- Address and phone are rare in gallery footers (11% and 9%) because the galleries skew towards software and studios. For a manufacturer selling through dealers they are primary content, so the references that carry them well are worth more to us than their gallery frequency suggests.
- Light or neutral footers are the minority (80 of 218, 37%). Most footers go dark or to a saturated colour to mark the end of the page.

Observed in captures, not countable from thumbnails:

- Wordmark bookend: the same giant wordmark opens the hero and closes the footer on Watts (`shots/footer-watts-f01.jpg`, `shots/footer-watts-f11.jpg`), Desourdy (`shots/footer-desourdy-f01.jpg`, `shots/footer-desourdy-f11.jpg`) and, as far as its overlay-covered frames show, Modus Forma. Three of 12 captured sites.
- CTA and footer as one composition: 7 of the 12 captured footers start with, or sit directly under, a CTA element (inside the footer: Vooma, Lantern, Trionn, WaxyWeb, Inspirux; directly above it: Digital Metal, Maple Square). Toon Boom, Watts, Desourdy, Modus Forma and Inversa have none. The thumbnail tags above caught only three of these seven, so the 27% figure for CTA headlines inside footers is probably an undercount.
- Footer "revealed from under the page" (fixed footer uncovered as the last section scrolls away): not seen in any capture. The capture tool takes evenly spaced stills, so I cannot rule it out, but no frame shows footer content sitting fixed behind a departing section.

### Closing CTAs (93 seen)

Tagged from thumbnails by me. The sample is skewed: I pulled cta.gallery's "form" category (28 cards) deliberately, so the form share is inflated.

| Pattern | Count | Share |
|---|---|---|
| Photo, illustration or 3D object as the main visual | 66 | 71% |
| Centred composition | 45 | 48% |
| Rounded inset card or panel | 37 | 40% |
| Form field in the CTA (mostly a single email field) | 35 | 38% |
| Single button | about 34 | 37% |
| Oversized headline as the dominant element | 18 | 19% |
| Two buttons (primary and secondary) | 15 | 16% |
| Audience or destination split (two or three tiles, one per audience) | 5 | 5% |
| Phone number or phone field visible | 2 | 2% |
| Street address visible | 2 | 2% |
| WhatsApp visible | 0 | 0% |

Observations:

- Phone-first CTAs barely exist in the galleries. The two found are Stanislavskyi (a Ukrainian construction company: name and phone fields, with a country code) and Neuro Interior. Nothing in 93 cards leads with WhatsApp. WhatsApp turned up only in live footers: WaxyWeb (as a display heading) and We Are Direct (first item in the socials list). A phone and WhatsApp led closing block is therefore unusual among these references, and it is what Greenline Bond's audience would actually use.
- The audience split is rare (5 of 93) and maps directly onto dealer versus carpenter or contractor.
- The most common strong form is a rounded card with a product or material photo and a centred two-line headline with one or two pill buttons.

## 3. Footers: the 12 captured live

Order here is by site, not by rank. Ranking is in section 6.

### 3.1 Vooma

- Live: https://www.vooma.com/ | Gallery: https://www.footer.design/sites/vooma | Designer per gallery: NOOON Studio
- Gallery tags: animated, dark, flat, gradient, large-type, parallax | ai, logistics
- Frames: `shots/footer-vooma-f10.jpg` (footer; a cookie banner covers the left of the link row), `shots/footer-vooma-f09.jpg` (approach), `shots/footer-vooma-gallery-desktop.jpg` (clean gallery image), `shots/footer-vooma-mobile-f10.jpg` (mobile; cookie banner covers the lower half)
- Layout: black ground with the logo's diagonal stripes enlarged and very faint behind everything. Four horizontal bands. (1) CTA row: "Get started today" in display type at the left edge, an orange rectangular button with a separate square arrow tile at the right edge. (2) Logo mark (five orange bars) and the wordmark in off-white, together spanning the full width; the wordmark is roughly 180px tall at 1440 wide. (3) A four-part row under it: tagline sentence, CONTACT US with a two-line street address and an email, a certification badge, STAY UP TO DATE with a bordered email field and inline SUBMIT. (4) A ruled row (hairline above and below) of ten or eleven uppercase mono links spread edge to edge, then copyright left and studio credit right.
- What is oversized: the wordmark only. The CTA headline is about a third of its height.
- Motion and interaction: GSAP with ScrollTrigger detected; gallery tags it parallax. The stills show the faint stripes at different offsets between f09 and f10, consistent with a slow parallax on the background. Button hover not exercised.
- Mobile: single column. CTA line, full-width orange button with the arrow tile kept, logo mark and wordmark on one line, tagline, contact, form, then the link row becomes two columns.
- Fonts (meta): Fkgrotesk for everything, mono caps for labels. Colours (meta): #000000, #F8FAF0 text, #616659 secondary text, #072C2C and #255453 dark teals, #E6E6D1; orange about #FF5A00 by eye.
- Libraries (meta): Webflow, GSAP, ScrollTrigger, Swiper, Lottie.
- Worth borrowing: the band order. CTA row, then wordmark, then a contact row, then one ruled row of links. Every piece of Greenline Bond's footer content has a slot, and the single accent colour does all the pointing.

### 3.2 WaxyWeb

- Live: https://www.waxyweb.agency/ | Gallery: https://www.footer.design/sites/waxyweb | Designer per gallery: WaxyWeb
- Gallery tags: animated, bold, bright, flat, fun, illustrative, large-type, monochromatic, unusual
- Frames: `shots/footer-waxyweb-f08.jpg` (CTA pill and link panel), `shots/footer-waxyweb-f09.jpg` (social circles), `shots/footer-waxyweb-f10.jpg` (contact panel, legal strip, wordmark), `shots/footer-waxyweb-mobile-f10.jpg`, `-f11.jpg`, `-f12.jpg`
- Layout: the footer is not one block. It is a stack of white rounded panels on black, with black gutters between them. In order: a CTA pill panel ("Let's craft your success." with a Free Consultation button); a panel with two columns, Quick Link and Company, with black headings and the links in large grey type; a row of giant filled circles, one per social network, each a different flat colour with the network name inside; a contact panel in which "Email" and "Whatsapp" are display headings, each followed by an arrow and the value in large type, with a line-drawn waving figure at the right; a thin legal strip that scrolls as a marquee; finally a panel with the logo mark and the black wordmark at full width.
- What is oversized: the channel names ("Email", "Whatsapp"), the social circles and the wordmark. The link lists are large too (about 28px on mobile). Nothing is in small type except the legal strip.
- Motion and interaction: GSAP, ScrollTrigger and Lenis detected. The legal strip is a marquee (text is cut at both edges in the frames). Circle hover and panel entrance not exercised by the capture tool.
- Mobile: the same stack at full width. Circles become a two-column grid; the contact panel keeps the display headings and wraps the email onto two lines.
- Fonts (meta): HelveticaNeue 300 and 500, EditorialLight for accents. Colours (meta): white panels on #000000; pink #FFADE4 and #D747A7, blue #0088CC, green #25A750, yellow #FFF570, brown #AB6349, orange #FFA970.
- Libraries (meta): GSAP, ScrollTrigger, Lenis.
- Worth borrowing: naming the channel as the headline and the value as the body. "Whatsapp" then the number, "Email" then the address. It is the only reference seen that gives WhatsApp display treatment. The panel stack also gives each content group its own rounded card, which adapts to mobile without redesign.

### 3.3 Watts

- Live: https://wattspet.com/ | Gallery: https://www.footer.design/sites/watts | Designer per gallery: View Source
- Gallery tags: bold, bright, flat, fun, monochromatic | food-drink, pets
- Frames: `shots/footer-watts-f11.jpg` (footer), `shots/footer-watts-f01.jpg` (hero with the same wordmark), gallery mobile image in `shots/footer-gallery-mobile-sheet-01.jpg` tile 9
- Layout: a burnt-orange block on a black page. The block's left end is a full semicircle and its right corners are rounded, so the footer reads as one shape, like a label or a capsule. Inside, top row from left: a two-line brand statement in bold with copyright and credit in small type under it; NAVIGATION and SUPPORT link columns; a newsletter field with a white Subscribe pill and FOLLOW US with three round icon buttons. The wordmark sits bottom-right, off-white, about 190px tall, filling roughly 60% of the width.
- What is oversized: the wordmark, and the footer's own silhouette.
- Motion and interaction: GSAP, ScrollTrigger and Lottie detected. Nothing in the stills shows the footer moving. Not verified.
- Mobile (gallery image; my own mobile capture never got a slot): the semicircle rotates to the top, so the footer is an arch. Content stacks: statement, two link columns side by side, newsletter, icons, wordmark at the bottom.
- Fonts (meta): Degular throughout. Colours (meta): #C03800 burnt orange, #F1F1F1, #191919, #000000.
- Libraries (meta): Shopify, GSAP, ScrollTrigger, Lottie.
- Worth borrowing: the footer as a single brand-coloured shape rather than a full-bleed band, and the bookend (the wordmark that opens the hero closes the page). It is a consumer packaged product brand, the closest in kind to an adhesive brand among the 12.

### 3.4 Inversa

- Live: https://inversa.com/ | Gallery: https://www.footer.design/sites/inversa | Designer per gallery: Exo Ape
- Gallery tags: bold, dark, flat, grid, large-type, monochromatic, parallax, unusual | environmental, technology
- Frames: `shots/footer-inversa-f14.jpg` (footer arriving under the lime quote panel), `shots/footer-inversa-f15.jpg` (footer at rest), `shots/footer-inversa-mobile-f14.jpg`, `shots/footer-inversa-mobile-f15.jpg`
- Layout: near-black ground inside a hairline frame with small corner ticks. Top: three equal bordered cells, each with a mono caps label at the top left and its content a third of the way down. CONTACT (email, "Get in touch", a two-line note with a "Learn more" arrow link), CONNECT (two social names as text), SUBSCRIBE (an underlined email field with an arrow). Below the cells, inside the same frame: the wordmark in lime at full width, about 270px tall. Outside the frame: copyright left, two legal links centre, studio credit right.
- What is oversized: the wordmark. Everything else is 14px.
- Motion and interaction: the cell labels are caught mid-animation in f14 ("CONTACO", "CONNECJ", "SUBSCRIBG"), so labels resolve through a character scramble as the footer enters. The section before it is a full-bleed lime panel that slides away upward, and the dark footer follows. Lenis detected; the page is a single 900px viewport with virtual scrolling, and the last six desktop frames are identical, so the footer holds at the end of a long scroll.
- Mobile (captured): the three cells stack inside the frame, the wordmark fills the width under them, legal goes to two short rows.
- Fonts (meta): NB International Pro, JetBrains Mono for labels. Colours (meta): #13140E, #F4F3E8, #EBFC72 lime, #F1664D.
- Libraries (meta): Nuxt, Lenis.
- Worth borrowing: three ruled cells over an accent-coloured wordmark. It is the simplest structure of the 12, holds up on mobile unchanged, and the ruled frame with corner ticks has a technical, drawing-sheet feel that suits a manufacturer.

### 3.5 Lantern

- Live: https://www.lanternhq.com/ | Gallery: https://www.footer.design/sites/lantern | Designer per gallery: Tim Boros
- Gallery tags: bright, calm, flat, gradient, minimal, typographic | ai, logistics
- Frames: `shots/footer-lantern-f10.jpg` (CTA row and columns), `shots/footer-lantern-f11.jpg` (wordmark), `shots/footer-lantern-mobile-f13.jpg`, `shots/footer-lantern-mobile-f14.jpg`
- Layout: one blue block, deeper at the top and brighter at the bottom. It opens with the CTA: headline "Be the distributor your customers count on" at the left, a white "Book a demo" button at the right. A hairline, then small link columns at the left (Product, Company, Legal) and Follow and Contact (email, city) at the far right. Then the logo mark and the wordmark in cream across the full width, and a centred copyright line.
- What is oversized: the wordmark; the CTA headline is second.
- Motion and interaction: no animation library detected (meta). Six videos on the page, none in the footer. Appears static.
- Mobile (captured): CTA headline and button first, links in two columns, contact, then mark and wordmark on one line, copyright centred.
- Fonts (meta): Suisse Intl body, Switzer headings, Roobert Mono labels. Colours (meta): text #1B1917, blue #00669D, page grounds #F5F0EB and #FCF6ED; the block's gradient blues are by eye.
- Libraries (meta): none detected.
- Worth borrowing: the CTA and footer share one colour block, so the page ends once, not twice. The headline is written to a distributor, which is the same audience Greenline Bond's closing line addresses.

### 3.6 Toon Boom

- Live: https://www.toonboom.com/ | Gallery: https://www.footer.design/sites/toon-boom | Designer per gallery: La Grange
- Gallery tags: dark, flat, large-type, monochromatic, parallax | animation
- Frames: `shots/footer-toon-boom-gallery-desktop.jpg` (clean gallery image), `shots/footer-toon-boom-f06.jpg` (live, dimmed by the cookie consent overlay)
- Layout: black. Left column: logo, a three-line uppercase street address, a phone number. Right side: three large primary links (BLOG, SHOP, CONTACT US, the outbound ones with an arrow), a hairline, then three columns of small uppercase links that include "Authorized Channel Partners" and "Resellers". Under both: the wordmark at full width in the accent colour. Under that: a grey rounded bar holding FOLLOW US with six square icon buttons and two selects (country, language). Then a legal row.
- What is oversized: the wordmark, in colour. Primary links are mid-size, secondary links small: three clear tiers.
- Motion and interaction: no GSAP or Lenis detected (meta). The wordmark is teal in the gallery image and purple in my capture, and the footer element carries the class `site-footer orange-accent`, so the accent appears to rotate by page or visit. That is an inference from two observations, not something I watched change.
- Mobile (gallery image, tile 2 in `shots/footer-gallery-mobile-sheet-01.jpg`; my mobile capture was unusable): one column, the wordmark breaks onto two lines, the social bar and selects stay as a rounded bar.
- Fonts (meta): Mulish body, Bionix Fat display. Colours (meta): #000000, #1C1C1C, #FFFFFF, accent #FF944D.
- Libraries (meta): WordPress.
- Worth borrowing: three tiers of links (a few big, the rest small) and the address and phone placed with the logo at the top left, where a visitor looking for a company's details looks first. The reseller and channel-partner links show a footer doing dealer-network work.

### 3.7 Digital Metal

- Live: https://www.digitalmetal.io/ | Gallery: https://www.footer.design/sites/digital-metal | Designer per gallery: Devin Fountain; site credit NOOON
- Gallery tags: animated, colorful, dark, gradient, grid, large-type | 3d, technology
- Frames: `shots/footer-digital-metal-f10.jpg` (closing CTA card), `shots/footer-digital-metal-f11.jpg` (footer)
- Layout: black, with a field of square blocks lit by a blue glow drawn on a canvas behind the content. A description paragraph at the left, a row of mono links at the right, then the logo mark and the wordmark in white across the width, then a legal row with the two city codes in the centre.
- What is oversized: the wordmark.
- Motion and interaction: three.js detected, six canvases on the page; the block field is canvas-drawn and gallery tags it animated. Motion not verified from stills.
- Mobile (gallery image, tile 13): logo and wordmark move to the top, paragraph, links in one column over the block field, legal lines.
- Fonts (meta): Inter (uppercase 500 for headings), Geist Mono. Colours (meta): #000000, #F8FAFB, accent #6FD0FF.
- Libraries (meta): Next.js, three.js.
- Worth borrowing: more for its closing CTA than its footer (see 5.6). It is a metal-casting manufacturer on the same stack as our build (Next.js with three.js), which makes it a realistic benchmark.

### 3.8 Maple Square

- Live: https://livemaplesquare.com/ | Gallery: https://www.footer.design/sites/maple-square | Designer per gallery: Ruby Bacanovic; "Built with Authentic"
- Gallery tags: bento-box, dark, elegant, flat, grid, illustrative, monochromatic | real-estate
- Frames: `shots/footer-maple-square-f15.jpg` (CTA band), `shots/footer-maple-square-f16.jpg` (footer)
- Layout: dark teal, inset from the page edges, built entirely of ruled cells. Top row: a logo cell at the left, a wide cell at the right holding a line drawing of the building. Second row: three equal cells labelled ADDRESS, SOCIAL MEDIA (two icon circles) and LEASING INFO (email and phone). Bottom: a thin credit strip. No giant wordmark.
- What is oversized: the illustration cell. Type stays small and uppercase.
- Motion and interaction: no libraries detected (meta). Appears static.
- Mobile (gallery image, tile 11): cells stack in one column in reading order: logo, illustration, address, social, leasing, credit.
- Fonts (meta): franklin-gothic-urw and its condensed cut, uppercase 600. Colours (meta): #093039, #051C22, #F6F4F2, text #ECE6E2 and #0D4350.
- Libraries (meta): none detected.
- Worth borrowing: the proof that an address-and-phone footer can be composed and calm without a wordmark: three labelled cells of equal weight. The one of the 12 that does not rely on giant type.

### 3.9 Desourdy

- Live: https://www.constructiondesourdy.com/en/ | Gallery: https://www.footer.design/sites/desourdy | Credit in footer: Locomotive
- Gallery tags: bright, calm, flat, large-type, monochromatic | interior, real-estate
- Frames: `shots/footer-desourdy-f11.jpg` (footer), `shots/footer-desourdy-f01.jpg` (hero with the same wordmark)
- Layout: white. A three-part top row: an indented description paragraph; phone, email and street address as three plain lines; socials as a text list. A large empty gap. Then the black wordmark at full width, and a legal row (copyright, legal mentions, credit).
- What is oversized: the wordmark, and the white space above it.
- Motion and interaction: Lenis and Swup detected (meta). Nothing visible in the stills.
- Mobile (gallery image, tile 10): paragraph, then contact and socials side by side in two columns, wordmark at full width, legal in a two-by-two grid.
- Fonts (meta): GT America. Colours (meta): #141415, #F1ECE8, #FFFFFF.
- Libraries (meta): Astro, Lenis, Swup.
- Worth borrowing: restraint. Phone first, then email, then address, with no labels and no icons, on a construction company's site. A useful floor: the least a good footer needs.

### 3.10 Modus Forma

- Live: https://www.modusforma.com.au/ | Gallery: https://www.footer.design/sites/modus-forma | Design Studio Hi Ho, development Jake Bonin
- Gallery tags: bold, bright, flat, large-type, minimal, monochromatic, unusual
- Frames: `shots/footer-modus-forma-gallery-desktop.jpg` (gallery image). My live frames are all covered by the site's entry overlay and are not cited.
- Layout: a full-viewport yellow footer. The wordmark in black is at the top, edge to edge. The middle is empty. Bottom left: the logo mark built from solid black blocks, about a third of the viewport tall. Bottom right: a narrow column holding four labelled lines (Email, Instagram, Telephone, Address), a newsletter field, an acknowledgement paragraph and credits.
- What is oversized: the wordmark and the block mark; the contact column is body size.
- Motion and interaction: not verified (frames obscured). The footer element is sized to the viewport: `lg:min-h-[calc(100dvh)]` in its class list, read from the page source.
- Mobile (gallery image, tile 8): wordmark on one line at the top, the contact lines, newsletter, acknowledgement, credits. The block mark is not visible in the gallery's mobile image.
- Fonts (meta): NeueHaasGrotesk. Colours (meta): #EAFD2D yellow with black.
- Libraries (meta): Next.js, Tailwind class names in the source.
- Worth borrowing: a footer that takes the whole viewport in one flat brand colour, with the wordmark at the top instead of the bottom, and contact details as labelled lines ("Telephone: …", "Address: …").

### 3.11 Trionn

- Live: https://trionn.com/ | Gallery: https://www.footer.design/sites/trionn-2026 | Designer per gallery: Sunny Rathod
- Gallery tags: animated, dark, gsap, interactive, large-type, monochromatic, webgl
- Frames: `shots/footer-trionn-f09.jpg`
- Layout: near-black with a slow smoke texture on a canvas. Top left: a small caps line then the headline "Ready to build something bold?" at about 90px. Right: two underlined mono links with arrows (discuss a project, book a call). Under them: BUSINESS ENQUIRY with "E." email and "P." phone (an Indian +91 number), and SOCIAL as a two-by-two list. Bottom: the wordmark drawn as stacks of thin horizontal lines, low contrast, across the width. Small extras: a local time readout (IST) at the top right and an instruction, "Sound on / hover the lines".
- What is oversized: the headline and the line-drawn wordmark.
- Motion and interaction: by its own label the lines respond to hover and there is sound; the capture tool does not hover, so this is not verified. three.js, Lenis and three canvases detected.
- Mobile (gallery image, tile 15 in `raw/footer/sheets/fd-mobile-02.jpg`): headline, one link, enquiry, socials in two columns, the line wordmark at the bottom.
- Fonts (meta): neueHaas body, familjen headings (90px), martianMono labels. Colours (meta): #0C0C0C, #040508, #D8D8D8, #434343, accent #D9432B.
- Libraries (meta): Next.js, three.js, Lenis, Swiper.
- Worth borrowing: "E." and "P." as two-character labels in front of email and phone, and a wordmark built from lines instead of filled letters. An adhesive brand could read lines as beads of glue; that reading is mine.

### 3.12 Inspirux

- Live: https://inspirux.com/ | Gallery: https://www.footer.design/sites/inspirux | Designer per gallery: Basit A. Khan
- Gallery tags: bold, dark, flat, large-type, parallax
- Frames: `shots/footer-inspirux-f13.jpg` (approach and socials row), `shots/footer-inspirux-f14.jpg` (footer; a cookie notice sits bottom right)
- Layout: dark. A narrow left rail repeats through the page and here carries the prompt "Drop us a line, and we'll get in touch!" with an underlined "Schedule a call". To its right: seven social names as one spread row of uppercase links; the email address at about 70px with an arrow, over a hairline; then three columns (phone above a three-line address; four nav links; two more links); a muted legal row. Last: a full-bleed lime bar holding the wordmark in black lowercase, so large that it is cropped by the right and bottom edges.
- What is oversized: the email and the cropped wordmark.
- Motion and interaction: Lenis and three.js detected; gallery tags it parallax. Not verified from stills.
- Mobile (gallery image, tile 12): prompt, socials wrapped to two rows, email on one line, phone and address, links, then the lime bar with the wordmark still cropped.
- Fonts (meta): PP Mori. Colours (meta): #101012, #F9FAF7, #D4D9D7, lime #B3EC11, blue #3B4EFF.
- Libraries (meta): Next.js, Lenis, three.js.
- Worth borrowing: one contact line set as the largest text in the footer. For us that would be the phone number, not the email.

## 4. Footers: seen but not captured, or captured by accident

### 4.1 Heron AI (blocked)

- Live: https://heronaiapp.com/ returned HTTP 403 (bot challenge) to both the capture tool and curl. Skipped per house rule. Gallery: https://www.footer.design/sites/heron-ai and https://www.cta.gallery/cta/heronaiapp | Designer per gallery: BearPlus
- Gallery tags: flat, fun, grid, interactive, large-type, monochromatic, skeuomorphic, webgl
- Frame: `shots/footer-heron-ai-gallery-desktop.jpg` (gallery image only)
- Layout: a paper-coloured sheet divided into ruled cells like a drawing title block. Cells: a statement in caps; Company, Product and Resources link lists; Subscribe with a field; Address with a "Direction" link; New business and General inquiries emails; Social as a two-column list; a tall cell with an isometric logo. Below: the wordmark drawn as an outlined technical drawing with construction marks and a ruler border. Bottom: legal links each in their own cell.
- Fonts, colours, libraries, motion: not verified (no capture). One red-orange active link by eye.
- Worth borrowing: the address cell with its own "Direction" link, and the idea of drawing the wordmark as a construction drawing. Had it been capturable it would have been in my top five.

### 4.2 Tesoro (captured for the CTA lane; the footer is the find)

- Live: https://www.tesoroxp.com/ | Gallery: https://curated.design/sections/2128/
- Frame: `shots/footer-tesoro-f10.jpg`
- Layout: charcoal. Left: five navigation links set as display type (about 64px). Right: a newsletter prompt and field, six round social icons, a compliance note. A small legal row. Bottom: the white wordmark at full width with flat-coloured heptagons piled on top of it. The frame catches them at different heights, one still above the pile, so they fall in and settle.
- Motion and interaction: one canvas, GSAP, ScrollTrigger, Lenis and Lottie detected (meta). The falling shapes look physics-driven; the engine is not identified.
- Fonts (meta): Systemia, Polymath Display headings. Colours (meta): #222222, #FDF8F3, #3ACE67, #FFB627, #D464DC, #F8D0F6.
- Worth borrowing: objects in the brand's colours dropping onto the wordmark. With four product colours (G3 orange, G6 blue, G9 black, G11 gold) this is a direct fit, and it would be our own shapes, not theirs.
- Note: the curated.design card for Tesoro shows a yellow "Let's Connect" card with office addresses. That block is not on the live home page I captured, so it is unverified.

## 5. Closing calls to action

### 5.1 Northeast Tomato

- Live: https://northeasttomato.com/ | Gallery: https://www.cta.gallery/cta/northeasttomato and https://www.footer.design/sites/northeast-tomato | Credit in footer: Incory and D7mtg
- Frames: `shots/cta-northeast-tomato-f09.jpg`, `shots/cta-northeast-tomato-f10.jpg`
- Layout: a rounded card inset 40px from the page edges, filled with a macro photograph of the product's wet surface. Centred on it: a two-line headline at about 105px ("Let's talk production"), a two-line small-caps sub-line that names the kinds of enquiry, and two pill buttons side by side, one filled ("Talk to sales") and one outlined ("Email us"). The footer is directly below and is only a strip: street address left, the arched logo centre (cropped by the bottom edge), phone and email right.
- CTA and footer: one composition. The card does the persuading; the footer is reduced to the three facts a buyer needs.
- Motion and interaction: GSAP, ScrollTrigger and Lenis detected. Entrance not verified.
- Fonts (meta): "Abc ginto plus variable" 800 for the headline, "Yrt school no 9" condensed caps for small text. Colours (meta): olive #4C5520, tomato #F8583A, creams #FAF6F1, #F0E5D7, #EADDCC.
- Libraries (meta): Webflow, GSAP, ScrollTrigger, Lenis.
- Worth borrowing: all of it as a structure. It is a manufacturer selling to trade buyers, and the sub-line that lists who should get in touch is the same job as "dealer and distributor enquiries".

### 5.2 Lockerland

- Live: https://www.lockerland.com.au/ | Gallery: https://www.cta.gallery/cta/lockerland
- Frames: `shots/cta-lockerland-f09.jpg` (the two audience buttons), `shots/cta-lockerland-f10.jpg` (footer)
- Layout: a red section with a faint grid-paper pattern and a checkerboard border top and bottom. "Get started" and one line of copy, centred. Under it, two sticker-style illustrations side by side, each with its own pill button: "I'm a merchant" and "I'm a host". A persistent "Enquire now" pill stays fixed at the top right of the viewport through the whole page. The footer is a red band with the logo centred and one copyright line.
- CTA and footer: separate, with an FAQ between them.
- Fonts (meta): apDisplay, dmMono. Colours (meta): #DC1928 red, #FDF3DB cream, #E4B011, #D36831, #5D798E.
- Libraries (meta): Next.js.
- Worth borrowing: the visitor picks who they are, and the button is labelled in the first person. One of only five audience-split CTAs in 93.

### 5.3 We Are Direct

- Live: https://wearedirect.co/ | Gallery: https://www.cta.gallery/cta/wearedirect
- Frames: `shots/cta-wearedirect-f12.jpg` (CTA), `shots/cta-wearedirect-f13.jpg` (twin tiles and footer)
- Layout: black. First a CTA with a traffic-signal illustration ("Ready when you are", "It is go time") and a Contact Us button. Then two wide tiles side by side at the top of the footer: a white one labelled "/ COPY MAIL", "Prefer mail?" with the email at about 50px and a round arrow; a blue one labelled "/ NAVIGATION", "Go to next page" with "More Work". Each tile has a mono label, a small question and a large action. Under them: three mono-labelled columns (NAVIGATION; SOCIALS, with Whatsapp first; LEGAL), a CONNECT group with underlined email and phone, the wordmark small at the bottom left, and a floating "Need help? Start a call" widget.
- CTA and footer: one composition.
- Fonts (meta): helvetica-neue-lt-pro, Chivo Mono. Colours (meta): black, white, #4C88FF.
- Libraries (meta): Webflow, GSAP, ScrollTrigger, Lenis, Barba.
- Worth borrowing: the twin tiles. A small question ("Prefer mail?") above a large value makes each tile one decision.

### 5.4 Stanislavskyi

- Live: https://www.stanislavskyi.com/ | Gallery: https://www.cta.gallery/cta/stanislavskyi
- Frames: `shots/cta-stanislavskyi-f06.jpg` (mid-page instance), `shots/cta-stanislavskyi-f18.jpg` (closing instance and footer)
- Layout: a yellow rounded card inset from the page edges. Left: headline (72px, weight 600) and a four-line paragraph. Right: a name field and a phone field with a country flag and dialling code, both underlined, and a black rounded Send button. The same card appears three times down the page with different headlines. The footer under the last one is white: logo, a "Call us" label over the phone number at about 80px, copyright and privacy link beneath, and two office addresses in bold at the right.
- CTA and footer: read as one: card asks for a number, footer gives theirs.
- Fonts (meta): Inter Tight. Colours (meta): #FFD600, #000000, #999999, #DDDDDD.
- Libraries (meta): Webflow.
- Worth borrowing: a form that asks only for a name and a phone number with the country code pre-set, and the company's own phone number as the largest text in the footer. Plain visually; the pattern is the value.

### 5.5 T3

- Live: https://t3.tech/ | Gallery: https://www.footer.design/sites/t3 | Designer per gallery: NOOON Studio
- Gallery tags: dark, flat, grid, gsap, parallax, patterns, unusual | construction, logistics
- Frames: `shots/cta-t3-f11.jpg` (CTA band and start of footer), `shots/cta-t3-f12.jpg` (footer)
- Layout: a near-black band, inset from the left edge only, with a faint dot-matrix pattern. A sentence in light-weight type at the left ("Tell us about your fleet, and our team will reach out…"), a cream rectangular mono-caps button at the right. The footer below is built from offset rectangles that echo the stepped logo: a dark panel with the logo, tagline and three social icons; a photo tile at the right; then a cream panel that overlaps upward, holding four link columns; dark bars of different heights at the lower left.
- CTA and footer: one composition of stepped blocks.
- Fonts (meta): Inter 300 for headings, IBM Plex Mono for labels. Colours (meta): #0D0A08, #1F1B16, #FFF5EB, #EBE0D5, #524B44.
- Libraries (meta): Webflow, GSAP, ScrollTrigger, Lenis, Swiper.
- Worth borrowing: the CTA written as a full sentence that says what happens next, and a footer laid out as blocks derived from the logo's own geometry.

### 5.6 Digital Metal (closing card)

- Live: https://www.digitalmetal.io/ | Frame: `shots/footer-digital-metal-f10.jpg`
- Layout: a rounded image card inset 24px from the page edges, nearly a full viewport tall, showing the product with motion blur on black. The headline is split into two sentences pinned to the top-left and top-right corners. The action is a white tile in the bottom-right corner with a two-line label and a square blue icon button. The footer follows immediately.
- Worth borrowing: the split headline in opposite corners leaves the centre for the product. Two short sentences suit a bilingual pair, or a line plus the tagline.

### 5.7 Maple Square (centred band)

- Live: https://livemaplesquare.com/ | Frame: `shots/footer-maple-square-f15.jpg`
- Layout: a teal band with a small eyebrow, a centred uppercase headline, two lines of copy, a pill button with a double outline and a crest badge. The ruled-cell footer follows.
- Worth borrowing: only as the conservative baseline. Centred headline, one button, nothing else.

### 5.8 Agency Habitat (2024 version, gallery only)

- Live: https://agencyhabitat.com/ | Gallery: https://www.footer.design/sites/agency-habitat
- Frames: `shots/cta-agency-habitat-2024-gallery-desktop.jpg` (gallery image), `shots/cta-agency-habitat-f08.jpg` (the live footer today, which is different)
- Layout in the gallery image: two pastel rounded cards side by side, pink and blue, each with a small question, a large serif answer and a round black arrow button ("Want to know more? / Keep learning how we can help." and "Ready to grow your brand? / Yes, let's chat!"). The cards overlap the top edge of a dark footer with rounded top corners, link columns, an email and phone, and a ghost wordmark.
- Live today: a maroon footer with a giant pink wordmark in which a portrait video tile stands in for one letter, and small link rows. The twin cards are gone. Fonts (meta): argent-cf, nunito. Colours (meta): #4F1724, #F3B4C9. Libraries (meta): WordPress, GSAP, ScrollTrigger, Lenis, Swiper.
- Worth borrowing: two cards that overlap the footer's top edge, one for the visitor who is not ready and one for the visitor who is. The overlap is what joins CTA and footer.

### 5.9 CTA row inside the footer (three live examples)

- Vooma (`shots/footer-vooma-f10.jpg`): headline left, accent button with arrow tile right, above the wordmark.
- Lantern (`shots/footer-lantern-f10.jpg`): headline left, white button right, above the link columns, same colour block as the footer.
- Trionn (`shots/footer-trionn-f09.jpg`): headline left, two underlined text links right, enquiry details under them.
- The pattern: one line and one action, no card, no image, sharing the footer's ground. It is the cheapest way to end a page once instead of twice, and 60 of 218 footers (27%) do some version of it.

### 5.10 Seen at larger size in the gallery, not captured

Gallery images only; nothing below is verified on the live sites. Tiles are in `shots/cta-gallery-large-01.jpg` and `shots/cta-gallery-large-02.jpg`.

- Aya, https://aya.nl/ (https://www.cta.gallery/cta/aya): a lime rounded card with a heavy caps headline and a black Contact Us pill, a cut-out photograph breaking out of the card over blue and red shapes. A capture was queued but never got a slot, and I withdrew it.
- Eat Snackish, https://eatsnackish.com/ (https://www.cta.gallery/cta/eatsnackish): three tall tiles side by side, one of which is "at a store near you" with the retailer's logo. A where-to-buy tile is relevant to a dealer network.
- Quatrecentquatre, https://quatrecentquatre.com/en (https://www.cta.gallery/cta/quatrecentquatre): a pale card, "Interested?" small and "Let's talk!" large, with a speech-bubble illustration.
- Kinsta, https://kinsta.com/ (https://www.cta.gallery/cta/kinsta): centred serif headline and the pair "Try for free" and "Talk to sales".
- Also seen: Jemini, Native Security, LXL Creative, Neuro Interior (address and phone beside a giant two-line name).

## 6. Ranked picks

My judgement, weighing design, usability, creativity and content in the Awwwards proportions, and leaning towards what suits a physical product sold through dealers.

### Top 5 footers

1. **Vooma**, https://www.vooma.com/ (`shots/footer-vooma-gallery-desktop.jpg`, `shots/footer-vooma-f10.jpg`). Greenline Bond fit: the dealer enquiry prompt and an "Enquire" button take the CTA row; the logo mark and GREENLINE BOND wordmark take the full-width band on charcoal #2B2A29 or deep green #1F5233 with gold #AB883A as the single accent; "Banaye Har Jod Majboot" takes the tagline slot; the Ahmedabad address, +91 95125 33333 and the email take the contact slot; quick links, Facebook and Instagram take the ruled link row.
2. **WaxyWeb**, https://www.waxyweb.agency/ (`shots/footer-waxyweb-f09.jpg`, `shots/footer-waxyweb-f10.jpg`). Greenline Bond fit: "Call", "WhatsApp" and "Email" become three display headings with +91 95125 33333 and the email as their values; Facebook and Instagram become two large circles in brand green and gold; quick links, the Ahmedabad address and the dealer prompt each get their own rounded panel; the wordmark and tagline close the stack.
3. **Watts**, https://wattspet.com/ (`shots/footer-watts-f11.jpg`). Greenline Bond fit: the whole footer becomes one deep-green shape with a rounded end; the tagline "Banaye Har Jod Majboot" sits where their brand statement sits, quick links and a contact column (address, phone, email) replace the two link columns, the dealer prompt replaces the newsletter field with Facebook and Instagram as icon circles beneath, and the wordmark fills the lower right, repeating the hero.
4. **Inversa**, https://inversa.com/ (`shots/footer-inversa-f15.jpg`, `shots/footer-inversa-mobile-f15.jpg`). Greenline Bond fit: the three ruled cells become CONTACT (+91 95125 33333, email, WhatsApp), VISIT (the Ahmedabad address, with a directions link) and DEALERS (the enquiry prompt and button); Facebook and Instagram and the quick links go in the legal row; the wordmark runs full width in gold or bright green #2DB742 with the tagline set small beside the copyright.
5. **Lantern**, https://www.lanternhq.com/ (`shots/footer-lantern-f10.jpg`, `shots/footer-lantern-f11.jpg`). Greenline Bond fit: one green block that opens with the dealer and distributor line and a button, then quick-link columns at the left with address, phone, email and the two socials at the right, then the mark and wordmark across the width with the tagline above the copyright.

First alternates: Toon Boom (best content match: address and phone beside the logo, reseller links, a socials bar; ranked lower only because my live frames are dimmed by a consent overlay and the mobile capture failed), Heron AI (would rank in the five on the gallery image, but the live site is blocked so nothing is verified), Maple Square (if a giant wordmark is ruled out).

One addition worth combining with whichever is chosen: Tesoro's falling shapes on the wordmark (`shots/footer-tesoro-f10.jpg`), recoloured as the four product colours.

### Top 3 calls to action

1. **Northeast Tomato**, https://northeasttomato.com/ (`shots/cta-northeast-tomato-f10.jpg`). Greenline Bond fit: a rounded card filled with our own macro shot of adhesive or a bonded joint, a two-line headline for dealers and distributors, a small-caps line naming who should get in touch (dealers, distributors, bulk orders), and two pills, "Call +91 95125 33333" and "WhatsApp us"; the Ahmedabad address and email sit in the strip directly beneath.
2. **Lockerland**, https://www.lockerland.com.au/ (`shots/cta-lockerland-f09.jpg`). Greenline Bond fit: two choices in the visitor's own voice, "I'm a dealer" and "I'm a carpenter or contractor", each with a product can as its picture, the first leading to the dealer enquiry and the second to WhatsApp or where to buy.
3. **We Are Direct**, https://wearedirect.co/ (`shots/cta-wearedirect-f13.jpg`). Greenline Bond fit: twin tiles at the top of the footer, a light one asking "Prefer to call?" over +91 95125 33333 and a green one asking "Prefer WhatsApp?" over a chat link, each a single tap target, with the address and email in the columns below.

Alternates: Stanislavskyi's name-and-phone form with +91 pre-set (the most practical lead capture seen; it can be added to any of the three), Digital Metal's corner-pinned split headline on a product image card, and the in-footer CTA row of Vooma and Lantern if the page should end in one block.

## 7. Blocked, unverified, and caveats

- Heron AI: live site returned 403 to the capture tool and to curl. Not worked around. Gallery image only.
- Modus Forma: every live frame is covered by the site's entry overlay. Layout described from the footer.design image; the full-viewport sizing is from the page source.
- Toon Boom: desktop frames are dimmed by a cookie consent layer; the mobile capture came out horizontally shifted and is unusable. Clean view is the gallery image. The rotating accent colour is an inference.
- Vooma: live frames carry a cookie banner over the lower left (desktop) and lower half (mobile). Clean view is the gallery image.
- Inspirux: a cookie notice sits bottom right in the footer frames.
- Agency Habitat: the live footer no longer matches its footer.design entry. The twin-card CTA is from the gallery image.
- Tesoro: the "Let's Connect" card on curated.design was not found on the live home page.
- Aya: the capture waited in the shared queue without getting a slot and was withdrawn. Gallery image only. Not a site block.
- Watts mobile: same, withdrawn from the queue. Mobile notes are from the footer.design mobile image. Not a site block.
- Mobile captures asked for: 5. Ran: 5 (Vooma, WaxyWeb, Lantern, Toon Boom, Inversa). Usable: Vooma (partly covered), WaxyWeb, Lantern, Inversa. Mobile notes for the other eight footers come from footer.design's own mobile images (`shots/footer-gallery-mobile-sheet-01.jpg`).
- Hover, cursor and sound interactions (Trionn's line wordmark, WaxyWeb's circles, button hovers everywhere) were not exercised; the capture tool scrolls and takes stills.
- No footer was observed being revealed from beneath the page. Not ruled out.
- Motion claims marked "detected" mean the library is present on the page, not that it drives the footer.
- Pattern counts are one person's thumbnail tags and should be read as rough proportions.
- Fonts named are what the browser computed on each site. Most are commercial; none should be copied.
- curated.design: free cards only (16 per section type); its image URLs are signed and expire, so only the contact sheets were kept.
