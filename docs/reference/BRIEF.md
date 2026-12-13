# Research brief (shared by every research agent)

## The job

We are redesigning the **home page** of https://greenlinebond.com/ as a new Next.js site that should be good enough to win an Awwwards Site of the Day. Everything except the logo can change: colours, fonts, layout, motion. The page gets a light and a dark theme.

The design is to be **assembled from references, not invented**. The person leading the project said so directly: rely heavily on references, copy and combine small parts from the best ones, and let research decide the fonts and the colour palette. So the value of your work is concrete, citable evidence: real sites, real screenshots, exact URLs, and a clear statement of which part of each is worth borrowing.

## The brand

- **Greenline Bond** is a range of furniture and woodworking adhesives made by Ruhi Resins and Adhesives, Ahmedabad, Gujarat, India. The parent group started in handcraft and grew into plywood, veneer, laminate and decorative surfaces (Greenline Decor) before launching the adhesive.
- Tagline: **"Banaye Har Jod Majboot"** (Hindi: "makes every joint strong"). Banner line on the live site: "जब जोड़ हो मजबूत, रिजल्ट मिले परफेक्ट!"
- Four products, sold in tubs with colour-coded lids:
  - **G3** (orange): synthetic adhesive, anti-termite, fast bonding.
  - **G6** (blue): waterproof, Korean technology, for marine plywood, high coverage.
  - **G9** (black): waterproof, Korean technology, cross-linking, for marine ply, veneer and laminate.
  - **G11** (gold): for acrylic, charcoal panels and PVC; fast bonding, anti-termite, waterproof.
- Three headline features: waterproof formula, fast bonding strength, anti-termite.
- Facts on the live site: 51 tons per day production capacity, 7,000 sq ft plant, expanding across Gujarat, Rajasthan, Maharashtra and Madhya Pradesh. A production film is on YouTube.
- Buyers: carpenters, furniture makers, interior contractors, plywood and hardware dealers, distributors. Mostly trade, mostly India.
- Current brand colours: deep green `#1F5233`, gold `#AB883A`, charcoal `#2B2A29`, bright green `#2DB742`. The current site is WordPress + Elementor and looks like a template.

## The build

Next.js 16, React 19, Tailwind CSS 4, Motion (`motion/react`) for animation, Lenis for smooth scrolling, and three.js / React Three Fiber only where 3D clearly earns its place.

## Sections we expect to need references for

Preloader or intro, header and navigation, theme toggle, hero, brand statement or story, product showcase (four products), features, manufacturing and numbers, production film, applications or "which adhesive for which material", market presence map, news and updates, closing call to action (dealer and distributor enquiries, WhatsApp), footer. Plus page-wide details: cursor, buttons, text reveals, section transitions, marquees.

## How to work

- Tools and house rules: `scripts/research/README.md`. Read it first.
- Look at things. A claim about a design is only useful if you opened the page or image and saw it.
- Judge quality the way the Awwwards jury does: design 40%, usability 30%, creativity 20%, content 10%.
- Prefer references that would suit a physical product and manufacturing brand: tactile, confident, material. A reference from another industry is fine when the part being borrowed transfers.
- Keep your own taste out of the final choice where you can. Report what the evidence shows (how often a pattern appears among winners, what the strongest examples have in common) and say plainly when something is your judgement.

## What to hand back

Write your findings to the folder named in your task, in a `README.md`, with cited frames copied into `shots/`. For every reference you recommend give: name, URL, where you found it, what exactly to borrow (one specific part, not "the vibe"), how it works technically if you can tell, and the screenshot file that shows it. End the README with a ranked shortlist. Your final message back should be a short summary of that shortlist plus anything that surprised you or that you could not verify.
