# Brief for section build agents

You build one or two home page sections of the Greenline Bond redesign. Read, in this order:
1. CLAUDE.md and AGENTS.md at the project root (house rules; this Next.js differs from what you remember, read node_modules/next/dist/docs/ before using Next APIs).
2. docs/design/direction.md: sections 1, 2 (global system) and your own sections in section 4, in full. Your section's references are listed there with shot files: open every shot it cites and watch the motion filmstrips it cites (docs/reference/motion/shots/, docs/reference/*/shots/). Copy small parts of those references faithfully; do not invent a different look.
3. docs/design/copy-deck.md for your sections' copy. Use the recommended lines. Facts not on the live site stay as visible `[CONFIRM: …]`-free neutral wording or are left out; never invent numbers, claims, testimonials or dealers.
4. The visual board block for your section: http://localhost:3000/research/direction/index.html
5. The foundation: src/app/globals.css (tokens, type-* classes, ground-* classes), src/lib/motion.ts, src/components/ui/*, src/data/site.ts, and the style guide at http://localhost:3000/lab/foundation. Use these; do not hard-code colours, fonts, easings or durations. Do not edit shared files (globals.css, layout.tsx, page.tsx, src/components/ui/*, src/lib/motion.ts, src/components/site/*). If you need a shared change, write it in your reply instead. Exception: you may add your own data file under src/data/ and your own client leaves under src/components/sections/<section>/.

Your files: replace the placeholder in src/components/sections/<name>.tsx (delete its PlaceholderNote import), and add leaves in src/components/sections/<name>/. Server Components by default; small client leaves for motion.

Quality bar (from the project lead): professional, restrained and impactful, never cartoony or over-lit. Gold appears only as light (gradient text, glints, hairlines, fill-wipe highlights), never as a large flat fill or a button fill, and never inside the product module. No bounce except where the spec names `seat`. Text plays once; things that show progress are scrubbed. Every motion must have a reduced-motion version (opacity only), and content must be visible without JavaScript.

Assets: brand images are in docs/live-audit/assets/ (copy what you use into public/media/<section>/, optimised with sharp; next/image for raster). The product tub images are low-res placeholders (~420 px); use them small and honestly. No reference site's images, copy or fonts.

Verify before you reply:
- `npm run lint` and `npx tsc --noEmit` pass. Do NOT run `npm run build` (other agents share .next; the integrator builds).
- A dev server is running on port 3000 and hot-reloads. Never stop it or start another on 3000.
- `node scripts/research/console.mjs http://localhost:3000/` prints no errors.
- Capture your section at 1440 and 390, light and dark: `node scripts/research/capture.mjs http://localhost:3000/#<id> --out .cache/sections/<name> --name <name>[-m|-dark] [--mobile] [--dark] --frames 4` and record its motion with `node scripts/research/motion.mjs http://localhost:3000/ --out .cache/sections/<name>/motion --name <name> --no-menu`. Look at the results next to the reference shots and iterate until it holds up beside them.

Reply with: files changed, what each section does (load, scroll, hover), what you copied from which reference, anything you could not do, and any shared change you need.
