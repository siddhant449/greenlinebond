# Research toolkit

Three scripts for looking at reference sites with a real browser. Run them from the project root (`/home/siddhant/Desktop/greenlinebond`). Each run uses its own headless Chrome, so several agents can work at once; a built-in limiter lets three captures run at a time and makes the rest wait.

Do **not** use the Playwright MCP browser tools from a research agent. That browser is shared and the main session is using it.

## capture.mjs: look at a live site

```bash
node scripts/research/capture.mjs https://example.com --out docs/reference/<lane>/raw/<site> --name <site> --every 0.9 --max 16 --intro
```

- Scrolls with real wheel events and saves one viewport frame per stop (`<name>-f01.jpg` …), a contact sheet of all frames (`<name>-sheet.jpg`, reading order) and `<name>-meta.json`.
- `--intro` adds five frames from the first 5.5 seconds, for preloaders and entrance animation.
- `--full` adds a full-page image. Use it for ordinary static pages only; pinned and scroll-driven sections look wrong in it.
- `--mobile` uses a 390x844 touch viewport. `--dark` emulates a dark colour-scheme preference.
- `--wait 6000` gives a long preloader time to finish before the scroll starts.
- `meta.json` holds the fonts in use (by characters and per role), the font files loaded, text and background colours, colour variables, detected libraries (GSAP, Lenis, three.js and so on), headings, nav labels and button labels.
- Exit code 2 means the site blocked the request or did not load. Skip that site and note it; do not try to get around a block.

Read the sheet first. Open individual frames only where you need the detail.

## motion.mjs: record how a site moves

```bash
node scripts/research/motion.mjs https://example.com --out docs/reference/motion/raw/<site> --name <site>
```

Records the screen while it loads the page, scrolls it at a human pace, hovers the main buttons, links and cards, and opens the menu. One run takes one to two minutes. It writes:

- `<name>.mp4`: the recording, for a person to watch.
- `<name>-intro-fast.jpg` (first 2.4 s, 10 frames a second) and `<name>-intro.jpg` (first 9.6 s): the load sequence as filmstrips, reading order.
- `<name>-scroll-01.jpg` …: the scroll-through at 2 frames a second, 24 frames a sheet.
- `<name>-hover.jpg`, `<name>-hover-N-a/b.jpg`, `<name>-menu.jpg`, `<name>-menu-open.jpg`: interaction states.
- `<name>-motion.json`: when each phase happens in the video, and the animation data read from the page itself: running animations and transitions with their easing and duration, the easing curves, durations and staggers found in its CSS and JavaScript, GSAP tweens and ScrollTriggers (pinned, scrubbed), smooth-scroll settings, custom cursor, and what changed on each hover.

Options: `--load 12000` holds longer on load when a preloader runs past 8 seconds (check `intro.jpg`: if the last tile still shows a loader, re-run with a longer hold). `--speed 600` scrolls slower. `--mobile` records a phone viewport. `--no-menu` skips the menu click.

Filmstrips show what happened; `motion.json` says how it was built. Use both. Numbers from the JavaScript scan are counts of how often a value appears in the site's code, so treat the top few as the site's habits, not as a spec for any one animation.

## sheet.mjs: scan a gallery

```bash
node scripts/research/sheet.mjs --manifest items.json --out docs/reference/<lane>/raw/sheets --prefix heroes --cols 5 --rows 4
```

`items.json` is `[{ "label": "name", "src": "https://… or /absolute/path", "url": "optional page link" }]`. Tiles are numbered and `<prefix>-index.json` maps the numbers back. Use this to look at dozens of gallery thumbnails in a few images instead of opening them one by one.

## clip-frames.mjs: watch a motion clip as stills

```bash
node scripts/research/clip-frames.mjs https://cdn.example.com/clip.mp4 --out docs/reference/<lane>/raw/clips --name <slug> --n 12
```

Writes `<slug>-clip.jpg` with evenly spaced frames in reading order. Add `--frames` for larger individual stills.

## House rules

- Browse at human scale. Look at the pages you need; never crawl or bulk-download a site. Several of these galleries forbid scraping in their terms.
- Bulk captures go in a `raw/` folder (not tracked by git). Copy only the frames your write-up cites into `shots/` beside the write-up.
- Record the source URL of everything you cite.
- References are for patterns: layout, type treatment, motion, interaction. Never take a reference site's images, video, illustrations, 3D models, copy or licensed font files.
- If an image will not open (some AVIF or WebP files), convert it first: `ffmpeg -y -loglevel error -i in.avif out.jpg`.
