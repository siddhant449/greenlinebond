# Live audit: greenlinebond.com

Captured 2026-12-11. This is the source of truth for facts about the brand. Copy for the new page may be rewritten, but every fact in it has to trace back to this file.

- `fulltext.md`: every page's text, verbatim, in document order.
- `pages/*.json`: the same, structured per section, with links, images and video.
- `assets/`: the brand's own images, downloaded from the live site. `assets/_manifest.json` records each source URL.
- `raw/`: screenshots of the live home page and contact sheets (not tracked by git).
- Re-run with `node scripts/research/audit-live.mjs`.

## The site today

WordPress 7.2, Elementor, the "Hub" theme. Five pages in the navigation (Home, About Us, Products, Events and Update, Contact Us), four product pages and four posts. Eight font families load on the home page (Open Sans, Kanit, Yantramanav, Poppins, IBM Plex Sans, Sulphur Point, Kantumruy, Arial). A WhatsApp chat button floats bottom right.

Home page, top to bottom:

1. Header: logo left, five links.
2. Carousel of five banner images, 1920x800, with all their text baked into the image.
3. About Us: one paragraph and a "Read More" link.
4. "PRODUCTD" (typo for Products): four product cards, G3, G6, G9, G11.
5. "WHY US?": three feature cards (Water Proof Formula, Fast Bonding Strength, Anti Termite).
6. "With industry-leading production capacity…": paragraph beside the corporate film (YouTube).
7. "Events and Updates": three post cards.
8. Footer: logo, one line of copy, Facebook and Instagram, quick links, address, phone, email, a dotted world map, credits.

## Who they are

| Fact | Value | Where it is stated |
|---|---|---|
| Brand | Greenline Bond | everywhere |
| Maker | Ruhi Resins and Adhesives | footer, contact |
| Address | 18, Subhlaxmi Estate, Opposite Gopinath Estate, NH. Road 8, Besides Sukhram Estate, Rakhial, Ahmedabad | footer, contact |
| Phone | +91 95125 33333 | footer, contact |
| Email | info@greenlinedecor.com | footer, contact |
| Facebook | https://www.facebook.com/profile.php?id=61559093140269 | footer |
| Instagram | https://www.instagram.com/greenlinebond/ | footer |
| Tagline | Banaye Har Jod Majboot | page title, About |
| Origin | Started in handcrafting; grew into plywood, veneer, laminate and decorative solutions; Greenline Bond is the newest addition | About, "Our Story" |
| Production capacity | 51 tons per day | Home, About |
| Plant | 7,000 sq ft | Home, About |
| Expansion | Gujarat, Rajasthan, Maharashtra and Madhya Pradesh "by 2025-26" | About, Mission |
| States listed as present | Gujarat, Maharashtra | Contact |
| Technology claim | "Advanced Korean technology" (G6, G9) | Products |
| Launch | Launch event post dated 4 August 2024, photographs only | Events |
| Corporate film | https://youtu.be/xnmbUKcU4qk ("GREEN BOND Corporate Video") | Home, About |

## Products

Four have pages. Tub lids and page colours are colour-coded per product.

| | G3 | G6 | G9 | G11 |
|---|---|---|---|---|
| Name on the page | Synthetic Wood Adhesive | Waterproof Adhesive | Advance Waterproof Adhesive | Special (Adhesive/Glue) for Acrylic, PVC, Charcoal |
| Product colour | orange `#E88D28` | blue `#327DC8` | black `#0E0E0E` | gold `#AB883A` |
| Tint behind it | `#FFF2E4` | `#E1F8FF` | `#EBEBEB` | `#F9EFD9` |
| Bonds | synthetic materials, furniture | marine plywood | marine ply, veneer, laminate | acrylic, charcoal panels, PVC |
| Features listed | Anti-termite; Long strong life; Good for furniture industry; Fast bonding strength | Waterproof formula; Superior coverage; Advanced Korean technology; Ideal for marine plywood | Cross-linking properties; High surface area cover; Advanced Korean technology; Superior bonding of marine ply, veneer and laminates | Fast bonding strength; Powerful bond strength; Anti-termite; Weather proof |
| Sizes | 1, 2, 5, 10, 20, 50 kg | 1, 2, 5, 10, 20, 50, 60 kg | 1, 2, 5, 10, 20, 50, 60 kg | 800 g, 4.5 kg |
| Bond forms within | 6 to 8 hours | 4 to 6 hours | 2 to 3 hours | 6 to 8 hours |
| Full strength | 24 hours | 24 hours | 24 hours | 24 hours |

The sizes and timings are only in images (`*Available-Size*.png`, `*how-to-use*.png`), read by eye.

How to use, the same five steps on every product, in English and Hindi:

1. Clean the surface of wood, particle board or MDF board free from dust or grease.
2. Stir the glue before the application. Spread the glue uniformly by brush, roller and spreader on both the porous surface.
3. Bond the substrate after 5 to 10 minutes of applying glue in such a way that both the glues surface of the substrates are intact.
4. Press the sheet by wet squeeze cloth to make proper bond and remove air bubble.
5. Use masking tape around all edges. Bond will be created within (see table). And it will achieve full strength within 24 hrs.

Note under it: "Lack of pressing leads to air bubble. No guarantee for air bubble."

Two more products appear only in the 2026 banners and have no page or details:

- **G15 Heatproof Adhesive**, in an orange metal can. Banner copy: "Handles heat. Holds strong." "Introducing G15 Heat Proof Adhesive." "Fast Drying. Long Lasting. Built for Extreme Performance."
- **Nail Free Glue**, in a cartridge. Banner copy: "No nails, no drill, no damage. Just strong, seamless fixing."

## Campaign lines (from the banner images)

| Line | Meaning |
|---|---|
| चलो जोड़े मजबूती से | "Come, let's bond with strength." The campaign lock-up on every banner. |
| जब जोड़ हो मजबूत, रिजल्ट मिले परफेक्ट! | "When the joint is strong, the result is perfect." |
| From Synthetic Wood to Acrylic, From Waterproof to Advanced Technology, Greenline Bond delivers performance that lasts. | English, same banner |
| सिर्फ जोड़ नहीं, भरोसा भी बनाते है! | "We don't just make joints, we build trust." |
| हर Drop में Quality, हर काम में Confidence, क्यूंकी आपकी मेहनत, हमारी जिम्मेदारी है। | "Quality in every drop, confidence in every job, because your hard work is our responsibility." |
| ग्राहक, कारपेंटर या डीलर, हर किसी के लिए बेहतरीन फ़ायदे ही फ़ायदे | "Customer, carpenter or dealer: nothing but benefits for everyone." |

Three of the five banners feature a brand ambassador photographed in a Greenline Bond polo shirt; one image carries his signature. There is also a cartoon mascot, "Bondy Buddy", on the older About image.

## Home page copy, verbatim

- About: "We take pride in being the esteemed manufacturer of Greenline Bond, a cutting-edge adhesive solution designed to revolutionize the bonding and crafting of furniture. Our commitment to unrivaled reliability and superior quality drives us to engineer products that set new standards in the industry."
- Water Proof Formula: "Experience the unrivaled protection of our waterproof formula – a hallmark of strength and durability that sets Greenline Bond apart."
- Fast Bonding Strength: "Harness the exceptional power of Greenline Bond for unmatched fast bonding strength that meets and exceeds industry demands."
- Anti Termite: "Guard against termite damage with our Anti-Termite bond, expertly engineered for unrivaled protection that upholds Greenline Bond's promise of strength and durability over time."
- Capacity: "With industry-leading production capacity of 51 tons per day in our 7000 sqft plant, Greenline Bond stands ready to meet the demands of our valued stakeholders. As we anticipate your positive response, we're keen to expand our presence to serve you in various cities, ensuring superior access to our renowned adhesive solutions."
- Footer: "Unleash the power of enduring strength with Greenline Bond by your side - let's create lasting bonds and strong connections together."

Our Story, Vision, Mission, the four product descriptions and the posts are in `fulltext.md`.

Posts (all August 2024): "5 Crucial Considerations for Selecting the Perfect Adhesive", "Breaking Barriers: Greenline Bond's Pioneering Waterproof Adhesive Innovations", "6 Crucial Factors for Selecting the Perfect Adhesive", "Greenline Bond Launching Event".

## Logo

`assets/2024_08_Greenline-Bond_logo.svg`, 5 KB, pure vector (CorelDRAW export, no embedded raster or text). Two stacked blocks: "GREENLINE" in white with a leaf-shaped G on a green block (`#1F5233`), "BOND" in white with a green drop shadow on a gold block (`#AB883A`), and a small "TM" in charcoal (`#2B2A29`). Colours are set by six CSS classes, so recolouring is a matter of changing those fills. "LINE" is drawn as an outlined, lighter-weight word in gold.

## Usable assets

| Asset | Size | Verdict |
|---|---|---|
| Logo SVG | vector | Use. |
| Product cut-outs `G3/G6/G9/G11-product.png` | about 420 px, transparent, on a wooden plinth | Too small for a hero. Fine as a texture reference. |
| Product photos `Geenline-bond-G*-Product.jpg` | 1500x1000 on a tinted backdrop | Usable at card size. |
| Size ranges `*Available-Size*.png` | about 2040x1000, transparent | Usable; shows the full family from 1 kg to 60 kg. |
| Banners | 1920x800 | Text baked in; ambassador's likeness. Reference only unless the business confirms rights. |
| Feature photos (water, watch on wood, sideboard) | about 420 px | Stock-style and small. Replace. |
| Launch event photos | six | Usable in a news card. |
| Dotted world map | 1087x543 | Replace with a map of the four states. |
| Corporate film | YouTube | Embed or link. |

Every product image is a render of the same tub with a different lid and label. That makes the tub the one strong, ownable brand object, and it is simple enough to rebuild in vector or 3D at any size.

## Things the business needs to confirm

1. Present in two states (Contact page) or four (Mission says the plan was four "by 2025-26")?
2. G15 Heatproof Adhesive and Nail Free Glue: are they on sale, and what are their details and sizes?
3. Is "Korean technology" a claim they can back with a named partner or formulation?
4. The posts claim "non-toxic, low odor, eco-friendly" and "free from harmful chemicals". Are there certifications or test results?
5. Rights to use the ambassador's photographs and name on a new site.
6. Contact email is on the greenlinedecor.com domain: keep it?
7. No dealer count, year founded, warranty or certification appears anywhere on the site. Any of these would strengthen the page.
8. Footer says © 2025.

Typos on the live site, not to be carried over: "PRODUCTD", "The prodction", "Coverange", "Playwood", "Kaminates", "Poweful", "strenath", "Developed & Manage By".
