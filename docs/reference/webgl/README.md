# WebGL stage for the home page: research, concepts, spike

Written 11 December 2026 for the home page redesign (`docs/reference/BRIEF.md`). It covers the one WebGL stage the project lead allowed per page (`docs/reference/colour/README.md` section 0: deep green `#1F5233` holds, gold travels as light). It contains research, three concepts, a ranking, a working spike of the first concept at `/lab/webgl`, measured cost, and a recommendation for the real build.

Tags: **[F: file]** means I looked at that frame or filmstrip. **[J]** means a value read from a `motion.json`. **[W: url]** means a web page I opened. **[S: url]** means I only saw the page as a search result and did not open it. **[M]** means a number I measured on this machine. Anything marked *judgement* is mine.

| What | Where |
|---|---|
| Spike route | `src/app/lab/webgl/` (`page.tsx` server, `LabStage.tsx` client wrapper with `next/dynamic` `ssr:false`, `BondStage.tsx` three.js scene, `lab.module.css`) |
| Spike recording (`motion.mjs`) | `raw/spike/` (`spike.mp4`, filmstrips, `spike-motion.json`) |
| Spike stills (GPU, `?p=` frozen) | `shots/spike-01-load.jpg`, `spike-02-bead.jpg`, `spike-03-closing.jpg`, `spike-04-seam-light.jpg`, `spike-05-front-edge.jpg`, `spike-06-set.jpg`; all six in `shots/spike-sheet.jpg` |
| Recorder filmstrips (software GL) | `shots/spike-rec-intro.jpg`, `spike-rec-scroll-02.jpg`, `spike-rec-scroll-03.jpg` (full set in `raw/spike/`) |
| Comparisons | `shots/compare-spike-vs-references.jpg` (spike vs Arclin, Q Industrial, OneTech, Lightweight), `shots/spike-bloom-compare.jpg`, `shots/spike-mobile-and-reduced.jpg` |
| **Spike v2 (current)** stills | `shots/v2-01-load.jpg` … `v2-07-set.jpg`, all in `shots/v2-sheet.jpg`; close-ups `shots/v2-detail-edge-bead.jpg`, `v2-detail-joint.jpg` |
| **v1 → v2 before/after** | `shots/v2-before-after.jpg` (left v1, right v2, three matching moments) |
| v2 recording (`motion.mjs`) | `raw/spike-v2/` (`spike-v2.mp4`, filmstrips, `spike-v2-motion.json`) |
| v2 photo references | `shots/v2-photo-references.jpg`, `shots/v2-ref-birke-multiplex.jpg`, `shots/v2-compare-photo.jpg`; page captures in `raw/photo/` |
| **v3 (current): extracted component** | `src/components/hero/seam-stage/` (`index.tsx` lazy wrapper, `seam-stage-canvas.tsx` React leaf, `scene.ts`, `bake.ts`, `glue.ts`, `easing.ts`, `types.ts`); `/lab/webgl` runs on it. Section 6.6 |
| v3 stills | `shots/v3-01-load.jpg` … `v3-07-set.jpg`, all in `shots/v3-sheet.jpg`; close-ups `v3-detail-edge-bead.jpg`, `v3-detail-joint.jpg`, `v3-detail-glint.jpg` |
| **v2 → v3** | `shots/v2-vs-v3.jpg` (left v2, right v3: bead, joint, set, edge close-up, joint close-up); photo vs render `shots/v3-compare-photo.jpg` |
| v3 recording (`motion.mjs`, software GL) | `raw/spike-v3/` (`spike-v3.mp4`, filmstrips); `shots/v3-rec-scroll-02.jpg` |
| Fallbacks | `public/media/seam/` (AVIF stills, 5 s loop MP4 + WebM, poster), made by `scripts/seam/render-fallbacks.mjs`; textures by `scripts/seam/bake-textures.mjs` |
| Iteration history | `shots/spike-iteration-3-inverted-bead.jpg` (bead winding bug, boards over the headline), `shots/spike-sheet-before-lowkey.jpg` (evenly lit version) |

---

## 0. Quality bar (the project lead's rules; the build must follow them)

The lead's instruction: the 3D and its animation must look professional and have impact, "not just a child show".

1. **Restraint over spectacle.** One strong idea per stage. Physically plausible light and material. Slow, confident timing: `ease.settle` `cubic-bezier(0.165, 0.84, 0.44, 1)` and `ease.join` `cubic-bezier(0.76, 0, 0.24, 1)` from the motion spec, 1.2 to 1.6 s for big moves.
2. **No toy motion.** Nothing bouncy, wobbly or cartoon-like, no candy colours, no floating confetti or random particles, and no product spinning for its own sake. `ease.seat` (the mild overshoot) is not used inside the WebGL stage.
3. **Materials that read as real.** Believable wood grain. Satin tub plastic. A glue bead with the right viscosity and a translucent or subsurface sheen.
4. **Gold is light, never paint.** Gold appears as key light, rim light and specular colour, never as yellow fill.
5. **Filmic image.** ACES or AgX tone mapping, soft shadows, bloom kept controlled if used at all, and subtle grain.
6. **Measure against the best.** Put filmstrips of the stage beside Arclin, Q Industrial, OneTech, Lightweight and Floema, and say plainly where it falls short. If a concept cannot reach the bar within the performance budget, ship the simpler concept that can. Do not ship something that looks amateur.

**Added after the lead viewed v1 in a browser** ("I liked the animation but it looks cartoony, we can have sharp, and also too much lighting, and the lighting does not look professional too"):

7. **Sharp, not cartoony.** Real proportions (an 18 mm board is thin), crisp machined or sanded arrises (fractions of a millimetre, never a visible round-over), visible thin ply laminations, sharp textures (mipmaps, anisotropy) and clean antialiased edges. Wood is matte-to-satin oiled: no clearcoat.
8. **Much less light.** Low exposure, most of the frame in shadow, one deliberate key. No glowing decals, no "lightsaber" seam, no bloom. Gold is a narrow specular glint or a warm reflection on the glue, nothing more.
9. **Studio product lighting.** One large soft key, a faint cool fill, one thin rim, contact shadows, physically based values, Neutral or AgX tone mapping. Check it against real photographs of plywood and joinery, not against other WebGL.
10. **PVA reads as PVA.** Off-white, satin, slightly translucent at the edges, not wet candy.

Section 6.4 checks v1 against rules 1–6; section 6.5 checks v2 against all ten; section 6.6 is v3.

---

## 1. What the strongest references do with WebGL

### 1.1 In our own recordings

| Site | What the 3D is for | How it is built (as far as visible) | Source |
|---|---|---|---|
| **Arclin** | Scrubbed assembly. Loose spheres gather, fuse into a blob, then resolve into two interlocking pieces, one orange and one grey. The glow sits where the pieces meet. | GSAP 3.15. Hero pinned for 2689 px with 11 scrubbed ScrollTriggers (scrub values 1, true, 0.8, 1.2, 4). Glossy SSS-like orange material on an orange-to-black gradient. Dropped on phones: the finished piece appears as a still. | [F: `motion/shots/hm-arclin-scroll-01.jpg`], [J: `motion/raw/arclin/arclin-motion.json` gsap 3.15.0, eases `none` x14, `expo` x11] |
| **Q Industrial** | One object, a red ribbon ring, that follows the page. A highlight runs along its edges as it turns. The lighting is the only animation. | Ring fixed to the viewport across three sections. No ScrollTriggers found (GSAP 3.8, Lenis). The ring passes in front of and behind the type. | [F: `motion/shots/hm-q-industrial-scroll-01.jpg`], [J: `scrollTrigger.count 0`] |
| **OneTech** | The applicator stays on screen and works by scroll. A sticky spray gun releases a gold particle mist as the next heading arrives. | Lenis plus one ScrollTrigger with scrub `true`. The gun is sticky, not pinned. | [F: `motion/shots/hm-onetech-scroll-01.jpg`], [J] |
| **Afterwork** | An exploded product assembles itself once on load (the cap lowers onto the base between about 2.4 and 3.6 s), then turns slowly. | Framer. Opacity 400 ms linear, gentle in-out `[0.44,0,0.56,1]`. No scrub. | [F: `motion/shots/hm-afterwork-intro.jpg`] |
| **Active Hop** | A pinned bottle while the frame changes shape around it. | The heaviest page in the set: 11 minutes to record in software GL. | [F: `motion/shots/hm-active-hop-scroll-01.jpg`] |

### 1.2 In the Awwwards set (`docs/reference/awwwards/README.md`)

13 of the 21 winners load three.js. Grouped by what they use it for:

- **The product is the content** (pinned poses that explain it): Lightweight (an exploded wheel across three chapters, `awwwards/shots/lightweight-3d-exploded-chapters.jpg`), Seasats (three product models in pinned poses), Agrumea (one canvas per jar, a 3D carousel), SSTR (a pinned scene of the tool in a bore).
- **Brand object or signature**: Sweet Tape (the tape roll in the hero and the roll selector; the nearest analogue to our tubs), Lando Norris (helmet and fluid background).
- **Atmosphere only**: Polpharma (shader glass circles, Unicorn Studio), Ironhill (background and image transitions), Floema and Shopify Editions (image fields, slices, layered paintings), Hubtown and /zeroz (one full-screen canvas).

What the strongest ones share (*judgement from frames*): one object, large and often cropped; one material, lit hard from one side with a rim from behind; small type beside it; and slow camera moves, not object spins. Lightweight is the clearest case of 3D that explains something. Arclin is the clearest case of 3D that tells our exact story, parts joining and the joint lit.

---

## 2. Techniques and open-source examples (2025–2026)

### 2.1 Glue bead and viscous liquid

| Technique | What it gives | Cost and fit | Source |
|---|---|---|---|
| **Swept tube with a hand-laid radius profile** (what the spike uses) | A bead that is drawn along a line by `setDrawRange`, with a slight swell and irregularity, flattened where it sits on the surface, and a rounded leading drop | Cheapest. About 8k triangles. Reads as a real bead at hero size. The material carries the "viscous" look: high clearcoat, gold-tinted specular, sheen | built here (`beadGeometry` in `BondStage.tsx`) |
| **Raymarched SDF metaballs with smooth-min** | Drops that merge with necks between them; the real "liquid" look | Runs per pixel. The Codrops 2025 demo uses a full-screen quad, 16 march steps and 15 spheres, and gets its glassy look from a reflection-sampled noise and `pow(color, 7)`, not physical lighting. Mixing with mesh depth needs extra work. Best kept as a small inset or a phone fallback, not full-screen over a lit scene | [W: tympanus.net/codrops/2025/06/09/how-to-create-interactive-droplet-like-metaballs-with-three-js-and-glsl/], [S: tympanus.net/codrops/2024/07/15/how-to-create-a-liquid-raymarching-scene-using-three-js-shading-language/] (R3F + TSL, smooth-min), Inigo Quilez smooth-min as the shared reference |
| **Paper Shaders `Metaballs`** | 2D merging blobs; props `colors` (≤8), `colorBack`, `count` (1–20), `size`, `speed` (0 = still), `frame`, `fit`, `maxPixelCount` | No three.js. One small package. 2D only, so it cannot sit on a lit 3D joint, but it is the right tool for a phone or reduced-motion stand-in or a section background | [W: shaders.paper.design/metaballs], `docs/reference/components/README.md` §3.8 |
| **Marching cubes** (`three/addons/objects/MarchingCubes.js`) | Meshed metaballs that take real lights and shadows | CPU polygonisation every frame; heavy at good resolution. Not needed for a bead along a line | three.js addons |
| **GPU fluid simulation** (React Bits Liquid Ether, Pavel Dobryakov-style solvers) | Swirling 2D dye | Wrong physics for glue (PVA is thick and barely flows) and costly on phones. Rejected | components README §3.8 |

### 2.2 Two boards closing into a joint, light at the seam

- **Geometry:** `RoundedBoxGeometry` from `three/addons` (radius 12 mm at our scale) keeps BoxGeometry's six material groups, so the top, edge and underside can each have their own texture. The rounded edge is what catches the rim light, which is Q Industrial's edge highlight [F]. Plain boxes look like CG, *judgement from the first spike frames*.
- **Light at the seam**, done as three layers, all in the spike: (1) a real gold `PointLight` that rides the bead head, then the closing gap, then the seam, so it lights the wood around the joint; (2) an additive strip shader on the seam (a Gaussian core plus a halo plus a travelling highlight `uHead`), Arclin's glow recoloured; (3) optionally bloom. One caveat: with `alpha: true` an additive strip writes alpha over a transparent canvas and leaves black slabs (seen in the first spike frames). Draw the ground inside the canvas and keep the canvas opaque.
- **Bloom:** three's `UnrealBloomPass` with threshold 0.92 makes the seam read as light (`shots/spike-bloom-compare.jpg`), but it costs half the frame rate at DPR 1.5–1.75 on Iris Xe (section 6.3). pmndrs `postprocessing` merges effects into fewer passes and is the better choice if bloom ships. Its peer range is `three >= 0.168 < 0.188` [M: npm view].

### 2.3 Realistic wood, licence-clean

| Option | Notes | Source |
|---|---|---|
| **Canvas-drawn procedural veneer** (spike) | Grain lines sharing one low-frequency warp (flat-sawn figure), soft growth bands and pore dashes. The same canvas is used as the bump map. The plywood edge has alternating long-grain and end-grain plies with thin glue lines. About 1 MB of canvas work at start, with no downloads and no licence question. Reads as "good CG", not photographic | built here |
| **three.js `WoodNodeMaterial`** (TSL, merged for r180) | Procedural wood presets on `MeshPhysicalNodeMaterial`, ported from a Blender tutorial. Reviewers called compile times "brutal" and too slow on mobile. It needs `WebGPURenderer` (TSL compiles to GLSL for the WebGL2 fallback) | [W: github.com/mrdoob/three.js/pull/31640] |
| **`tsl-textures`** (boytchev) | TSL procedural textures, wood included, for the WebGPU build of three | [S: github.com/boytchev/tsl-textures] |
| **Scanned PBR textures** (CC0 libraries such as ambientCG or Poly Haven) | The most photographic option: albedo, roughness and normal at 2K as KTX2, about 300–600 KB per material | Not opened in this pass. Verify the licence page for each file before use |
| **The brand's own boards** | The group makes plywood, veneer and laminate (live-audit README). A flatbed scan of their own veneer and ply edge is the most honest texture and has no licence risk | *Recommendation*. Ask the business |

### 2.4 Gold specular and rim light

The spike does all of this without an HDR download:

- **Environment built in code.** PMREM is generated from a tiny scene: a deep-green surround, one warm gold softbox (an emissive plane at about 5x intensity), and one green fill strip. Clearcoat on the veneer and on the glue then reflects gold, and the shadows stay green. `scene.environmentIntensity` ramps with the load.
- **Lights.** A warm-neutral key (`#F6E9CF`) that rises from a raking angle on load (the "light comes up" entrance). A green-tinted `HemisphereLight` fill (`#CFE2D2` / `#1F5233`). A gold rim light from behind (`#D4B46A`).
- **Glue.** `MeshPhysicalMaterial` with `specularColor` set to gold `#F1DFA4`, so a milky white bead throws gold highlights. That is "gold as light" on the product itself.
- **Grading.** `ACESFilmicToneMapping`, exposure 0.95, sRGB output, and CSS film grain at 7 % opacity over the canvas.

### 2.5 The tub (for concepts B and C)

- **Body.** `LatheGeometry` from a traced half-profile of the tub (`docs/live-audit/assets/2024_08_Geenline-bond-G*-Product.jpg`: straight slightly tapered wall, rolled rim, lid with a skirt). About 40 profile points and 96 segments is enough. Satin plastic: `MeshPhysicalMaterial`, roughness about 0.35, `sheen` 0.3, no clearcoat.
- **Label.** A cylindrical UV band textured from a canvas or SVG. The brand's own vector logo (`2024_08_Greenline-Bond_logo.svg`, pure vector, colours set by six CSS classes, live-audit README) plus the green GREENLINE band and the lid-coloured BOND band, drawn with `CanvasTexture`. Lathe UVs run u around and v along the profile, so the label can be a sub-range of v, or a separate slightly larger lathe band. The three.js manual's canvas-texture labels page covers the texture side (clamp-to-edge, linear filter for a non-power-of-two canvas) [S: threejs.org/manual/en/canvas-textures].
- **Lid.** A second lathe in the product colour: G3 `#E88D28`, G6 `#327DC8`, G9 `#0E0E0E`, G11 `#AB883A`. On the G9 lid in the dark theme, add a rim light (colour README section 6).

---

## 3. Libraries

Versions, licences and peers from `npm view` on 11 Dec 2026 [M]. Bundle numbers for three are measured from this build. The others are not measured here.

| Library | Version | Licence | React 19 / Next 16 | Notes |
|---|---|---|---|---|
| `three` | 0.187.0 | MIT | n/a. Must not run on the server: import it only inside a client file loaded with `next/dynamic` `ssr:false` | **Spike's three chunk plus scene: 141 KB gzip / 118 KB brotli** [M], loaded after hydration. Addons (`RoundedBoxGeometry`, postprocessing) tree-shake |
| `@react-three/fiber` | 9.8.2 | MIT | peer `react >=19 <19.4`. Our 19.3.1 fits, but **a React 19.4 upgrade would break the peer range until R3F updates** | v9 is "a compatibility release for React 19". `gl` can return a Promise (WebGPURenderer). StrictMode is inherited [W: r3f.docs.pmnd.rs/tutorials/v9-migration-guide] |
| `@react-three/drei` | 10.7.9 | MIT | peer `react ^19`, fiber `^9` | Useful pieces: `MeshTransmissionMaterial`, `Environment`/`Lightformer` (the built-in softbox env above), `useTexture`, `PerformanceMonitor` |
| `postprocessing` (pmndrs) | 6.39.6 | Zlib | peer `three >=0.168 <0.188` | Merges effects into one pass. Cheaper bloom than Unreal's |
| `@react-three/postprocessing` | 3.2.2 | MIT | peer react `^19`, fiber `>=9.7` | R3F wrapper |
| `@paper-design/shaders-react` | 0.0.84 (pin it: 0.0.x breaks) | Apache-2.0 | peer react `^18 \|\| ^19` | No three.js. 431 KB unpacked for all ~30 shaders. Import only `Metaballs` / `GrainGradient` |
| `ogl` | 1.0.11 | Unlicense | n/a | Minimal WebGL (about 30 KB gz in typical use). Good for a single 2D shader, poor for a lit PBR scene (no PBR materials or shadow maps out of the box) |

**Next 16.** `next/dynamic` with `ssr: false` works only inside a Client Component (`node_modules/next/dist/docs/app/guides/lazy-loading.md`, "Skipping SSR"). The spike does this: `page.tsx` (server, `metadata` with `robots: noindex`) renders `LabStage.tsx` (`"use client"`), which loads `BondStage.tsx` with `dynamic(..., { ssr: false, loading })`. The build reports the route as `○ (Static)`. Cache Components and Partial Prefetching are on in this project. Neither affected the stage.

**WebGPU.** WebGPU ships in Safari 26, Chrome and Edge. Firefox support is partial [S: web.dev/blog/webgpu-supported-major-browsers]. three's `WebGPURenderer` falls back to WebGL2 and TSL compiles to both. *Judgement*: stay on `WebGLRenderer` for this build. Nothing in the concepts needs compute, and the WebGL path is the one with years of production use and predictable compile times. The TSL wood PR's compile-time complaints point the same way.

---

## 4. Three concepts

All three sit on the deep green ground with gold as light. Each is the page's single WebGL stage, either the hero or a pinned stage straight after it. Pin length follows the motion spec: 2.5 to 3 viewports.

### A. "The seam": board, bead, joint, light (Arclin + Q Industrial + OneTech)

Storyboard (`p` = scroll progress through a 350 vh track, smoothed to about 0.8 s of catch-up):

| When | Image | Copy |
|---|---|---|
| Load, 0–1.6 s (`ease.arrive`) | The green ground. A plywood board settles 18 cm into place as the key light rises from a raking angle and the grain lights up. No preloader: the CSS poster is the first frame | "First the board." masked rise with blur to sharp, plus the supporting line |
| p 0.06–0.40 | The camera moves in to the board's edge. A milky bead is laid along the ply edge at a steady hand's pace, back to front, with a gold glint riding its head | (hint fades) |
| p 0.40–0.62 (`ease.join`) | A veneered board slides in and closes the joint. Gold light squeezes out of the narrowing gap, the bead disappears into the joint, and a thin squeeze-out line forms | "Now the bond." in the gold light gradient |
| p 0.64–0.92 | Gold light runs along the top seam back to front, then down the front ply edge (Q Industrial's travelling highlight). The squeeze-out dries towards clear | |
| p 0.86–1 | Three-quarter view of the lit seam. A faint highlight loops along the seam every ~5 s (stops under reduced motion) | "2–3 h bond forms · 24 h full strength" (G9 facts) |

- **Lighting:** a warm key, green sky fill, gold rim, a gold point light travelling with the story, and a gold softbox in the environment. Gold appears only as light and specular.
- **Budget:** about 141 KB gzip (three plus scene, lazy) on top of the page. 60 fps on an Iris Xe laptop at a 2.6 MP pixel budget. On phones: 30 fps or better at DPR 1.25 with no shadows, if WebGL is used at all.
- **Fallback:** on phones and under reduced motion, the finished state as a still (AVIF, about 60–90 KB) or a 4–6 s muted video of the seam light running (about 400 KB). Copy goes straight to its final state. With no WebGL, the CSS poster stays and the copy is set.
- **Risk:** medium. The story depends on materials that look real at close range (wood and glue). Procedural wood reads as "good CG". Scrubbed 3D needs careful frame-time work: mid-scroll compile and resize hitches were found and fixed in the spike.

### B. "The tub assembles" (Afterwork + Lightweight + Sweet Tape)

| When | Image |
|---|---|
| Load, 0–1.6 s | An exploded tub, lid held above the body on a thin axis, with the label band floating a few millimetres off the wall. The parts close in one `ease.join` move: label onto wall, lid onto rim. A gold rim light runs round the lid's edge as it seats |
| Scroll, pinned | The camera drifts round. The lid lifts and the milky surface inside catches a gold specular. A bead drops onto a veneer edge below. Then the lid colour steps G3, G6, G9, G11 as four chapters (product module rules: no gold paint; the G11 lid is lid gold, not accent gold) |

- **Budget:** about the same three cost. The lathe tub is under 10k triangles and the label texture is 2048×512 (about 1.5 MB of GPU memory).
- **Fallback:** a rendered still of the assembled tub per product (static PNG/AVIF).
- **Risk:** high on quality. The tub is a plain white plastic pot. A lathe model with a canvas label easily reads as a placeholder next to the brand's own renders, and a turning product is close to "spinning product for its own sake". It is strong for the product section (four lids), weaker as the hero idea.

### C. "Bond field": 2D shader only (Paper Shaders Metaballs + CSS)

| When | Image |
|---|---|
| Load | Milky drops on the green ground drift together and merge into one mass (smooth-min metaballs). A gold specular sits on the merged surface |
| Scroll | The mass draws out into a line (the bead) under the headline. A CSS gold highlight sweeps along it |

- **Budget:** about 15–25 KB gzip for one Paper Shaders component, no three.js. 60 fps nearly everywhere. `maxPixelCount` caps cost on phones.
- **Fallback:** `speed={0}` gives a still frame.
- **Risk:** low on cost, high on meaning and taste. Blobs on green read as "lava lamp" or abstract tech, and the board, the material the brand comes from, is missing. 2D shading cannot put light on a joint.

---

## 5. Ranking

1. **A, "The seam".** It is the only concept that says the hero line literally ("First the board. Now the bond."). It uses the reference device the lead singled out (light at the joint). Gold stays as light on green, and the product module keeps its lid colours untouched. The spike shows it reaching a convincing look within budget on a mid-range laptop.
2. **B, "The tub assembles".** Strong as the product-section stage, not the hero. The rule is one WebGL stage per page, so if A is the hero, B's assembly becomes a pre-rendered video or stills in the product module.
3. **C, "Bond field".** The cheapest, and the right fallback technique (a Paper Shaders still or slow loop on phones), but too abstract to carry the hero.

---

## 6. The spike

Route `/lab/webgl`. Plain three.js inside one client component, to measure three's own cost without R3F. Not linked anywhere, `noindex`. Query flags: `?p=0.7` freezes the scrub for stills, `?hud` shows fps / DPR / draw calls. (v1 also had `?bloom` and `?adaptive`; both were removed in v2.) Sections 6.1–6.4 describe v1 and 6.5 describes v2; they are kept for the record. **Section 6.6 is the current state** (v3, the extracted component). v3 flags: `?p=0.7` freeze, `?hud`, `?q=low` (phone tier), `?capture` (bare stage, `window.__seam.render(p, light)`).

### 6.1 What works (real)

- **The whole storyboard of concept A, scrubbed by scroll** through a 350 vh pinned track, with about 0.8 s of smoothed catch-up. Order: board settles while the light comes up → bead laid along the ply edge → second board closes (`ease.join`) → light squeezes out of the gap → gold light runs along the top seam, then down the front edge → set state with the G9 timings. `shots/spike-01-load.jpg` … `spike-06-set.jpg`, all in `shots/spike-sheet.jpg`.
- **Materials.** Procedural birch-ply and walnut-veneer boards with bump from the grain. Plywood edges with nine plies, alternating long grain and end grain, and glue lines. Rounded 12 mm edges that catch the rim. A glue bead with clearcoat, sheen and gold specular, flattened where it touches the edge. A squeeze-out line that thins and turns towards clear as it sets.
- **Light.** The gold-softbox environment built in code, a warm key that rises on load, a green-tinted sky fill, a gold rim, a gold point light that travels with the story, and the seam strip shader. Low-key grading: ACES at 0.95 exposure, a dark vignette that keeps `#1F5233` at the centre, PCF soft shadows on a shadow catcher, and 7 % CSS grain.
- **Copy follows the 3D without React re-renders.** The stage sets `data-phase` (`board` → `bond` → `set`) on the track, and CSS does the rest. "Now the bond." arrives in the gold light gradient and its highlight sweeps once (`--gold-light`, `ease.join` 1.6 s).
- **The headline never waits for WebGL.** It reveals on its own clock (`ease.arrive` 1.2 s with blur to sharp). The first recording gated it on the canvas being ready, and the text appeared about 4 s late in software GL (fixed). The stage fades in over a CSS poster that matches its first frame.
- **Reduced motion:** the stage renders the finished joint once, on demand, with no load move, no scrub and no idle loop. The copy goes straight to its final state (`shots/spike-mobile-and-reduced.jpg`, right; captured before the low-key pass).
- **Phones (390 px):** the stage runs at DPR 1.25 with shadows off and a wider FOV, and composes acceptably (`shots/spike-mobile-and-reduced.jpg`, left pair). The caption row wraps badly at that width (a lab CSS issue).
- **No-WebGL path:** if `WebGLRenderer` throws, the poster stays and the copy is set.
- **Housekeeping:** the render loop pauses off screen (IntersectionObserver) and in hidden tabs. All GPU resources are disposed on unmount. Materials are precompiled and one warm-up frame is rendered before the canvas shows (section 6.3).

### 6.2 What is fake or missing

- **Wood is drawn, not scanned.** Canvas strokes give believable flat-sawn veneer at hero distance, but up close it reads as good CG, not a photograph (compare Arclin's and Lightweight's materials in `shots/compare-spike-vs-references.jpg`). The ply edges are too regular.
- **The glue is a tube, not a fluid.** Nothing flows. The bead is a pre-shaped tube revealed by `setDrawRange`, with a rounded leading drop. When the boards close, the bead is squashed and hidden inside the joint, and a second pre-made "squeeze-out" tube grows in on top. There is no subsurface scattering, just clearcoat and sheen.
- **The seam light is partly a decal.** The real point light lights the wood. The bright gold line itself is an additive strip drawn on the surface, not light escaping from inside the joint.
- **No applicator.** The bead lays itself. OneTech's idea (the nozzle on screen) is not in the spike.
- **No tub.** The product does not appear in the stage (see the recommendation).
- **Placeholder type and layout.** System sans and lab copy positions. The `lab / webgl spike` tag and the bar are not designs.
- **Bloom is off by default.** `?bloom` shows what it adds (`shots/spike-bloom-compare.jpg`; left without, right with).

### 6.3 Cost, measured

Machine: Intel Iris Xe (Alder Lake GT2) laptop GPU, i.e. a mid-range laptop, through headless Chrome with ANGLE/Vulkan (`WEBGL_debug_renderer_info` confirms the GPU, not SwiftShader). rAF is uncapped in headless mode, so fps above 60 shows headroom. Each run loads the page, waits 3 s, then scrolls the full track in 10 s. Per-second samples are read from `window.__lab`. Script: scratch `measure.mjs` (same flags as `motion.mjs` plus the Vulkan flags).

**Bundle** [M] (`.next/server/app/lab/webgl/page/react-loadable-manifest.json`, 3 chunks): **567 KB raw, 142 KB gzip, 118 KB brotli** for three r187 plus the scene. It is lazy-loaded after hydration, so the route's initial JS does not include it. The `?bloom` passes (EffectComposer, RenderPass, UnrealBloomPass, OutputPass) add about 6 KB gzip as separate lazy chunks. Scene source: 30 KB (`BondStage.tsx`). Startup work: four canvas textures (1024² ×2, 1024×256 ×2), a PMREM environment and a 2048² shadow map.

**Frame rate** [M], final build (pixel budget of 2.6 MP, DPR cap 1.5, phone 1.25, materials precompiled):

| Viewport | DPR asked → used | Median fps | Worst second | 10th percentile | Draw calls / triangles |
|---|---|---|---|---|---|
| 1440×900 | 1 → 1 | 197 | 154 | 158 | 31 / 22k |
| 1440×900 | 2 → 1.42 | 147 | 117 | 122 | 31 / 22k |
| 1920×1080 | 1 → 1 | 181 | 138 | 159 | 31 / 22k |
| 1920×1080 | 2 → 1.12 | 152 | 106 | 127 | 31 / 22k |
| 390×844, 4× CPU throttle | 3 → 1.25 | 112 | 83 | 91 | 18 / 13k (no shadows) |
| 1440×900 with `?bloom` | 2 → 1.42 | 78 | 3 (bloom passes compile mid-run) | 56 | composer |
| 1440×900, after the low-key lighting pass | 2 → 1.42 | 134 | 69 | 81 | 31 / 22k |

Run-to-run spread is about ±15 % (compare the two 1440 DPR 2 rows; the lighting change adds no draw calls). So the stage holds 60 fps with a lot of headroom on a mid-range laptop. The phone row only throttles the CPU; the GPU is still the laptop's, so it says nothing about a real phone's GPU. *Judgement*: expect 30–60 fps on a 2023 mid-range Android at DPR 1.25 without shadows. That is why the phone fallback is a still or video, not this scene.

**Frame-time problems found and fixed on the way** (worth keeping in the build):

1. *Mid-scroll shader compile.* Objects that first become visible mid-scroll (second board, squeeze-out) compiled at that moment and dropped one second to 9–12 fps. Fix: `renderer.compile(scene, camera)` with everything visible, then one warm-up render before the canvas fades in. The worst second at 1440 DPR 1 went from 87 to 154.
2. *Adaptive DPR mid-scroll is a trap.* Stepping the pixel ratio down when fps fell caused a stall of more than 2 s at 1920×1080 (the drawing buffer is reallocated). With a fixed DPR the same run had no stall (worst second 43, median 68 at DPR 1.5 on 2880×1620). Fix: decide the DPR once from a pixel budget (`min(cap, sqrt(2.6 MP / CSS pixels))`) at resize time, never during the scrub. (`?adaptive` re-enables the rejected stepping.)
3. *Black slabs from additive light on a transparent canvas.* Fixed by drawing the ground inside an opaque canvas.

**First 3D frame**: 1.2–1.8 s after navigation on the GPU [M], and about 4.4 s in the recorder's software GL (`raw/spike/spike-intro.jpg`). Most of the gap is parsing 142 KB and drawing the textures on the main thread. In the build, ship the textures as pre-baked KTX2 or AVIF (or draw them in a worker with `OffscreenCanvas`) and start loading the chunk on `requestIdleCallback`.

### 6.4 Against the bar and the references

`shots/compare-spike-vs-references.jpg`: top row spike (seam light running; set), middle Arclin's joined piece and Q Industrial's ring, bottom OneTech's gun and Lightweight's exploded wheel.

Rule by rule (section 0):

1. *Restraint:* **met.** One idea, one camera move, nothing spins. The only loop is a faint seam highlight every ~5 s once set.
2. *No toy motion:* **met.** No overshoot, no particles. The closing move is `ease.join`. The bead is laid at a steady sine-in-out pace (the earlier `ease.settle` made it shoot out and stall, so it was replaced).
3. *Real materials:* **partly.** The wood reads as wood at hero size, and the ply edge tells the plywood story. The glue reads as glue (after fixing a triangle-winding bug that rendered only the inside of the tube). Neither holds up next to Arclin's or Lightweight's materials in a close-up. **This is the main gap.**
4. *Gold as light:* **met.** Gold appears only as key and rim colour, specular on glue and clearcoat, the travelling point light, the seam line and the headline gradient. No gold surfaces.
5. *Filmic:* **met for tone mapping, shadows and grain.** Bloom is controlled but off by default for cost.
6. *Next to the best:* **behind on drama and on material detail.** The references put one hard light on a near-black ground and let most of the object fall into shadow. The first spike was lit evenly in mid-tones and looked like a product configurator. The low-key pass (darker vignette around `#1F5233`, fill down from 0.55 to 0.22, harder key and rim) closed part of that gap (`spike-01`…`06` are after that pass). Arclin's object also has designed form (interlocking parts with fillets), where ours is two rectangles. *Judgement*: as built, the spike would not look amateur next to them, but it is not yet at their level. The gap is in assets and art direction (scanned wood, a modelled joint profile, a lighting pass by eye on a real GPU), not in technique or budget. Nothing in section 6.3 suggests the concept needs to fall back to B or C.

### 6.5 v2: the lead's revision (current state)

**What real photographs show** (opened before changing the scene; sources in section 8 under "v2"):

- *Commons "Birke Multiplex"* (birch-ply box corner on a grey surface, `shots/v2-ref-birke-multiplex.jpg`). One large soft source from the upper left. The top face goes from bright to mid along its length, with no hot spot. The vertical face away from the light falls to about half the top's value. The 13+ plies read as thin, crisp, even lines with dark hairline glue lines; the face veneer is no thicker than a core ply. The arris is sharp, with a hairline highlight at most. A tight, dark contact shadow sits right at the base, and the ground falls off to dark behind. The surface is matte; there is no specular reflection of the light.
- *Commons "Plywood"* (raw ply offcut on white). The same soft key from above-left. The light falls off across the board. The end-grain plies are rough and fibrous, low in contrast, and the glue lines barely show. The contact shadow is soft and short.
- *Commons "Plywood cross section"*. Very pale, low-contrast plies; mottled core.
- *Commons "Petal5 stacking stools"* (product photo, ply edges of laminated tops). Even overcast-style light. The ply laminations are the graphic detail; edges are sharp, with a hairline arris.
- *Commons "Wood glue (6612809401)" / "Pva wood glue"*. PVA is opaque off-white in the bottle; in thin beads it is satin, with a soft broad highlight, not a mirror point.
- *Woodcraft "Perfect flat-panel glue-ups"* (`raw/photo/woodcraft-glueup/`). Shop or window light: a single broad directional source, squeeze-out as small off-white satin beads along the seam, with no glow.
- *Dinesen* (our capture, `docs/reference/motion/raw/dinesen/`). Their hero is a forest photograph, not a studio shot. The useful lesson is the grade: muted, low contrast, nothing pushed.
- Not usable: Fine Woodworking (cookie wall), Arroway, Poliigon and Dinesen product pages (capture blocked, exit 2; not retried, per the house rules). Unfnshed's product images were lazy and blank.

*Summary of what the light does in them*: one big soft source above and to the side, about 45° up. The top plane is the brightest thing in the frame and grades across its length. The side planes step down clearly. There is a tight contact shadow at the base, and the background drops away. Specular is weak and broad on oiled or raw wood. Detail comes from geometry and texture (plies, grain), not from highlights.

**What changed in the scene** (`BondStage.tsx`; storyboard, scroll mapping, easings and copy timing unchanged):

| | v1 | v2 |
|---|---|---|
| Board | 160 × 30 × 210 mm-equivalent block, 12 mm round-over | 200 × **18** × 260 mm, **0.3 mm** arris (`RoundedBoxGeometry` radius 0.003) |
| Ply edge | 9 plies, 1024 px | **13 plies** (Baltic-birch build-up), alternating long/end grain, 1.5 px glue hairlines, 2048 px |
| Veneer | 1024² canvas, bump 0.9, **clearcoat 0.35** | 2048² canvas, finer and lower-contrast grain, bump 0.35, **no clearcoat**, roughness 0.62 birch / 0.52 walnut (oiled) |
| Texture filtering | default | mipmaps, trilinear, **anisotropy 16** (GPU max) |
| Antialiasing | MSAA (`antialias: true`) | same MSAA; the 18 mm edges and arris are now geometry, so it has something crisp to resolve |
| Lens | fov 26° | **fov 17°** (about 85–100 mm equivalent), camera 1.6–1.9× further back |
| Tone mapping | ACES, exposure 0.95 | **Khronos PBR Neutral**, exposure 0.8 |
| Key | directional, gold-tinted | one **large soft spot** (`#fff0dc`, ~4500 K, penumbra 1) upper left: soft pool, falls off to dark |
| Environment | gold emissive softbox, green sphere | dark green room, one **neutral softbox** (key reflection), one thin warm strip behind (rim), one faint **cool card** right (fill); intensity 0.45 |
| Fill / rim | green hemisphere 0.22 / gold rim 2.8 | cool hemisphere **0.06** / warm-neutral rim **0.9** |
| Ground | `ShadowMaterial` over CSS gradient | a real matte ground `#0e2a1a` receiving the key pool and PCF shadows, plus **contact-shadow** quads under each board |
| Seam light | additive shader strip + halo + gold point light | **removed**. The glint is a weak, warm point light sliding along the joint, so only the glue's specular moves (no visible source) |
| Bloom | `?bloom` path | **removed** |
| Glue | clearcoat 1, roughness 0.16, gold specular (wet candy) | `#ece6d8` off-white, roughness 0.34, sheen 0.25, **no clearcoat**, fresnel alpha (edges ~55 % opaque, so slightly translucent). Bead 5 mm, squeeze-out 2–3 mm; it dries to roughness 0.5 and 62 % opacity |

**Frames** [F]: `shots/v2-01-load.jpg` (light coming up), `v2-02-bead.jpg`, `v2-03-bead-laid.jpg`, `v2-04-close.jpg`, `v2-05-joint.jpg`, `v2-06-glint.jpg`, `v2-07-set.jpg`; sheet `shots/v2-sheet.jpg`; close-ups `v2-detail-edge-bead.jpg` (arris, plies, bead) and `v2-detail-joint.jpg` (squeeze-out at the seam); before/after `shots/v2-before-after.jpg`; photo vs render `shots/v2-compare-photo.jpg`. Recording: `raw/spike-v2/spike-v2.mp4` and filmstrips. In `spike-v2-scroll-03.jpg` the glint shows as a faint warm sheen sliding across the walnut near the joint.

**Cost** [M]: lazy chunks are now 2 files, **562 KB raw / 139 KB gzip** (v1: 142 KB; the shader strip and bloom path are gone). 1440×900 at DPR 1: median **288 fps**, worst second 194. At DPR 2 (1.42 used): median **151**, worst second 65, p10 84. 31 draw calls, 28k triangles. First 3D frame 0.9–1.3 s after navigation on the GPU. The 2048² canvases cost a little more startup main-thread time than v1's 1024² ones (not separately measured).

**Iteration notes** (`v2a` … `v2i` in scratch):

1. With the first pass, the key pool and the glint point light (short range, close to the bead) made a visible orange blob on the ground. The glint was moved high and far, so only its specular reflection on the glue moves.
2. Late frames went murky: the longer lens moved the camera about 13 units away, inside the fog band, so fog was pushed to 15–28.
3. A penumbra of 0.6 drew a hard theatrical ring on the ground; penumbra 1 gives a smooth falloff.
4. The ground albedo was lowered so the boards, not the green, are the brightest thing.

**Honest assessment against the photographs** (rules 7–10):

- *Sharp* (rule 7): **met for geometry, partly for texture.** The board now reads as an 18 mm sheet with a crisp machined arris and 13 laminations (`v2-detail-edge-bead.jpg`), close to the Birke Multiplex photo in proportion. Still short: the veneer grain is drawn with long smooth strokes, so close up it reads as brushed or streaky rather than as rotary-cut birch with its fine figure and colour shifts. The ply edge is too regular (real plies vary in thickness and show voids and fibre). Scanned textures (section 7.3) remain the fix.
- *Less light* (rule 8): **met.** Exposure is down, the background and most of the ground sit in near-black green, the boards are the brightest objects, and there is no decal, no glow and no bloom. In the before/after, v1's gold line and bright floating-box look are gone.
- *Studio lighting* (rule 9): **mostly met.**
  - The structure matches the photographs: one soft key upper left, top planes bright, the near face a step darker, contact shadows tight at the base, a falloff behind.
  - Two differences from a real softbox. First, a spotlight is a point source with a soft cone, so the cast shadows are crisper than a 1 m softbox would give at this distance. A `RectAreaLight` gives the right specular shape but casts no shadows in three.js, so a real build should bake an AO/contact pass or use a CC0 studio HDRI with an area-light key.
  - Second, the top faces are fairly uniform; the photographs show a stronger gradient along the board's length.
- *PVA* (rule 10): **partly.** The bead is off-white and satin, and its edges are slightly see-through, so it no longer reads as candy. But it is still a perfect tube of constant section with a round cap. Real PVA from a bottle sags, flattens, and wets the edge, with a slightly uneven line. The squeeze-out at the seam is now a believable thin satin line, though at the hero distance it is small enough to nearly disappear.
- *Against Arclin / Q Industrial / Lightweight:* the grade and restraint are now in the same family: dark ground, one key, no effects. The remaining gap is the same as in v1, and now more visible because the lighting no longer hides it: **material detail and designed form** (scanned surfaces, a modelled joint). *Judgement*: v2 reads as a quiet product shot rather than a toy. It does not yet read as a photograph.

### 6.6 v3: materials, the extracted component, fallbacks (current state)

Choreography, scroll mapping, timing, camera path and the v2 light rig are unchanged. What changed:

**Materials**

| | v2 | v3 |
|---|---|---|
| Veneer faces | drawn canvas strokes, bump from the same canvas | **CC0 scans** from Poly Haven: "White Maple Veneer" for the birch-ply face (pale, quiet figure, closest to rotary birch in the library) and "Walnut Veneer" (8K source) for the second board. Each cropped to exactly one 200 × 260 mm face so nothing repeats, grain rotated to run along the joint (normal vectors rotated with the image), albedo + OpenGL normal + roughness remapped to an oiled satin finish (birch mean 0.60, walnut 0.50). 1024 × 1344 WebP, **298 KB for all six maps**. Licence and sources in `public/media/seam/tex/CREDITS.txt`; reproducible with `scripts/seam/bake-textures.mjs` |
| Ply edge | 13 even canvas stripes | **GPU-baked once at load** (`bake.ts`, render targets with mipmaps, anisotropic): plies of irregular thickness (±12 %), per-ply tone, boundaries that wander a few hundredths of a mm, long-grain plies with fibre streaks and end-grain cross plies with pores and tear-out, dark phenolic glue hairlines, and occasional voids (two on the birch long edge, one on each of two other edges). Separate bakes for the long sides and the ends, where long and end grain swap. The walnut board has a 0.6 mm walnut face, 12 birch core plies and a backer. Normal + roughness come from the same height function |
| Glue bead | constant tube, round sphere head, revealed by draw range | **Swept section that sags and wets**: flattened belly pulled down the vertical edge, meniscus feet that meet the wood tangentially (the lower foot longer), hand-laid wander in width, line and small pauses. The head is shaped in the vertex shader (a rounded leading drop that moves, same taper in the shadow depth material, so the bead's shadow grows with it). The feet are thinner, darker and see-through. A faint wet band darkens the ply beside it. Pressed flat and spread as the board closes |
| Squeeze-out | 2–3 mm tube | a flattened, wetting line ~4 mm wide with irregular beads, plus a darker wet band either side, so it **reads at hero distance as a fine continuous off-white line** (`v3-detail-joint.jpg`). Wet and glossy (roughness 0.16) when it appears, dries satin (0.46) and slightly clearer |
| Ground shadow | spot shadow map (point-source sharp) + blurred quad | **baked area-light shadow + AO** per board: the key softbox (≈ 500 × 400 mm at 0.9 m) integrated over 144 samples, 96-direction ambient occlusion, and a tight contact term under the arris. Applied in the ground shader (direct light × key visibility, ambient × AO). The spot shadow map now only shades the boards (the bead's shadow on the edge) |
| Glint | a point light that also pooled warm light on the wood | a warm source **in the glue shader only**, placed each frame where the squeeze-out mirrors it into the lens; it runs once along the seam as the joint closes (p 0.60–0.80) and down the front edge (0.79–0.88), and reads as a short warm dash travelling the line (`v3-detail-glint.jpg`). Nothing else lights up |
| Tints | | birch tinted towards neutral (`#e2dcd4`), walnut desaturated (`#8e8884`): the first pass read yellow and cherry-orange under the warm key |
| Pointer parallax | on | **removed** (direction 4.1: the canvas does not react to the pointer) |
| Render loop | continuous | **on demand**: runs while progress or the light-up is moving, stops when settled; paused off screen and in hidden tabs |

Procedural GPU wood for the faces was considered (the bake pipeline would host it), but not built: the scans looked real at hero distance on the first pass, cost under 300 KB, and are licence-clean, so the time went into the edge, glue and shadows. If the brand's own scans arrive, they replace the WebPs with no code change (same file names and layout).

**Bugs found on the way**: (1) three r187 gives its shared shadow depth material the board's `map`, and that depth draw fails on this GPU (`GL_INVALID_OPERATION: Mismatch between texture format and sampler type`), present in v2 too; the boards now only receive shadows (their ground shadow is baked). (2) A negative frame `dt` (rAF timestamps can precede a `performance.now()` read earlier in the frame) made the progress smoothing diverge on uncapped frame rates; `dt` is clamped. (3) A bake drawn with normal blending multiplied the normal map by its alpha (roughness) and darkened the plies into stripes; bakes use `NoBlending`.

**The component** (`src/components/hero/seam-stage/`):

```tsx
import SeamStage, { preloadSeamStage } from "@/components/hero/seam-stage";
<div style={{ position: "relative", height: "100svh" }}>
  <img src="/media/seam/seam-set-1600.avif" alt="" />   {/* or a CSS poster */}
  <SeamStage
    progress={scrollYProgress}      // number or MotionValue (get / on("change"))
    smoothing={0.24}               // 0 if the value is already springed
    quality={isPhone ? "low" : "high"}
    reducedMotion={reduce}         // renders the set state once
    lit={introDone}                // the 1.6 s light-up starts when true
    onReady={() => …}              // textures decoded, shaders compiled, warm-up frame drawn
    onPhase={(ph) => …}            // "board" | "bond" | "set"
    onError={() => showStill()}    // no WebGL or setup failed
  />
</div>
```

`index.tsx` is a client file with `next/dynamic(…, { ssr: false })`, so three.js and the scene stay out of the route's initial JS. `preloadSeamStage()` starts the chunk early (for the intro's `requestIdleCallback`). The scene is a pure function of `(p, light)`; the React leaf owns time. `high`: 2.6 MP budget, DPR ≤ 1.5, spot shadow map, 2048-wide edge bakes, 512² shadow bakes. `low`: 1.4 MP, DPR ≤ 1.5, no shadow map, half-size bakes, fewer bead segments (5.4k triangles). Easings come from `src/lib/motion.ts` (`ease.settle`, `ease.join`, `ease.arrive`) through a local `cubicBezier`, because the stage evaluates them per frame. The canvas fade is 0.45 s `ease.settle`, written as a literal in `seam-stage.module.css` until it can use the token.

**Fallbacks** (`public/media/seam/`, rendered from this scene at 2× by `scripts/seam/render-fallbacks.mjs`, no grain baked in):

| File | Size | Notes |
|---|---|---|
| `seam-set-1600.avif` | 12.8 KB | 1600 × 1000, desktop framing, 10-bit (the dark gradient bands in 8-bit) |
| `seam-set-800.avif` | 4.0 KB | 800 × 500, same framing (srcset partner) |
| `seam-set-portrait-800.avif` | 4.7 KB | 800 × 1000 (4:5), phone framing, pair centred |
| `seam-close.mp4` | 254 KB | H.264 High, 1280 × 800, 30 fps, 5.0 s, faststart, no audio |
| `seam-close.webm` | 84 KB | VP9, same |
| `seam-close-poster.jpg` | 18 KB | first frame of the loop |

The stills come in far under the 60–90 KB target because most of the frame is a smooth dark gradient; quality was raised (AVIF q 72 / 66, 4:4:4, 10-bit) rather than spending bytes for their own sake. The loop runs p 0.34 → 0.92 (bead finishing, board closing, glint, set), holds 0.3 s and dips to the ground colour (0.4 s out, 0.35 s in) so it restarts without a cut; a cross-fade was tried first and double-exposed the moving camera.

**Cost** [M] (production build, same Iris Xe through ANGLE/Vulkan, scroll the whole track in 10 s):

- Lazy chunk: **565 KB raw / 143 KB gzip / 117 KB brotli** (v2: 139 KB gzip). Scene source 54 KB over 8 files. Plus 298 KB of WebP textures, fetched by the stage after it loads.
- Ready (textures decoded, bakes, compile, warm-up frame) **0.77–0.86 s after navigation** on desktop, 1.7–1.8 s at 390 px with 4× CPU throttling. No 2048² canvas drawing on the main thread any more; the images decode off-thread (`ImageBitmapLoader`) and the bakes run on the GPU.
- Frame rate, vsync on: 60 fps locked in every second of every run below. Uncapped (`--disable-gpu-vsync`), median / worst second: 1440×900 DPR 1: **388 / 130**; DPR 2 (1.42 used): **189 / 129**; 1920×1080 DPR 2 (1.12 used): **197 / 145**; 390×844 `low` tier, 4× CPU: **465 / 311**. 16 draw calls (v2: 31), 12.9k triangles (`low` 5.4k). The worst seconds sit at the load, not mid-scroll.
- As before, the phone row uses the laptop GPU; a real mid-range phone still needs testing.

**Honest assessment against the photographs** (`v3-compare-photo.jpg` puts the Birke Multiplex photo beside `v3-detail-joint.jpg`; `v2-vs-v3.jpg` shows the change):

- *Veneer:* **the biggest step.** The faces now carry real figure, fine pores and colour drift, with matching normal and roughness, so the key's falloff across the top picks up texture the way a photographed board does. At hero distance the birch reads as a pale veneered panel and the walnut as walnut. Close up, the maple stand-in is a little more figured and cooler than rotary birch, and both scans are slightly soft because a 260 mm face gets 1344 px.
- *Ply edge:* **close to the photograph at hero distance.** Thin, crisp laminations with dark hairlines, uneven plies, end-grain plies darker and rougher, small voids. Short of the photo: real end grain shows more fibre texture and tonal noise, and the edge is still slightly too regular in hue. On the shaded long edge the plies read a little stripier than in the photo.
- *Glue:* **better, not yet photographic.** The bead now sags and wets the edge, and its head is a rounded drop. At p ≈ 0.2 it still reads as a slightly too-even satin rod, because its highlight is continuous. The squeeze-out is the success: a fine, continuous off-white line with small beads and a wet margin that you can see in the set frame without looking for it.
- *Shadows:* **closer to a softbox.** A soft penumbra on the far side and a tight contact line under the arris; the boards no longer float. The boards' own shadow map still has a point source, but it only shades the bead's shadow on the edge.
- *Glint:* **reads once.** A short warm dash travels the squeeze-out as the joint closes, then fades down the front edge; it lights nothing else. In the software-GL recording it is faint; on the GPU it is clear but small.
- *Overall:* v3 reads as a restrained studio shot of two real offcuts. The materials no longer give it away at hero distance; the bead close-up, the regularity of the edge, and the absence of any lens character (no depth of field, no film response) are what still separate it from a photograph. Next steps, in order: the brand's own scans (drop-in), a shallow depth-of-field pass for the bead close-up only if it can stay cheap, and testing on a real phone.

---

## 7. Recommendation for the real build

1. **Build concept A as the hero stage.** It is pinned for 2.5 viewports straight after load, with the headline as live HTML above it.
2. **Stack:** `three` plus `@react-three/fiber` 9 and `@react-three/drei` 10. Fiber suits the rest of the React code, and drei's `Lightformer`/`Environment` replace the hand-built softbox env. Keep the scene in one client leaf loaded with `next/dynamic` `ssr:false` inside a client wrapper, as the spike does. Budget about **160 KB gzip** for three, fiber, drei (tree-shaken) and the scene, loaded after hydration. Watch fiber's `react <19.4` peer when upgrading React. Do not use WebGPU or TSL for this build.
3. **Assets over procedure** (v3 status: CC0 veneer scans in place as stand-ins, ply edges baked procedurally, section 6.6; the brand scans remain the goal and are a drop-in replacement):
   - Scan the brand's own birch ply edge and a veneer/laminate face from Greenline Decor's stock (flatbed, 600 dpi). Ship them as KTX2 (albedo, roughness, normal), about 300–600 KB per board.
   - Model the two boards with a real chamfer.
   - Optional: a tongue-and-groove or biscuit joint profile, so the closing move "seats" the way Arclin's pieces do.
   - Keep the bead procedural (it works), and add a thin-film/sheen pass or drei `MeshTransmissionMaterial` at low thickness for a milkier subsurface look.
4. **Light (revised after v2):** follow section 6.5. Use one large soft key, a faint cool fill and a thin warm rim, a CC0 studio HDRI or drei `Lightformer`s for the reflections, Neutral or AgX tone mapping at low exposure, and contact shadows (drei `ContactShadows` or `AccumulativeShadows`, baked once since the boards only translate). Gold only as a glint on the glue and the headline gradient. **No seam decal, no bloom.**
5. **Frame-time rules from the spike:** precompile and warm up before showing the canvas. Pick DPR from a pixel budget (about 2.6 MP) at resize. Pause off screen. Render on demand once `p` and the intro have settled, and stop the idle loop after a few cycles.
6. **Phones and reduced motion** (v3: the stills and loop exist in `public/media/seam/`; direction.md 4.1 lets capable phones run the `low` tier): Show a pre-rendered still of the set state, exported from this scene at 2× (about 60–90 KB AVIF). Optionally add a 5 s muted loop of the seam light running (about 400 KB H.264/AV1, poster first, autoplay only on Wi-Fi via `navigator.connection.saveData`). Copy shows its final state. Arclin does the same: it drops its pins on phones.
7. **The applicator (OneTech) and the tub:** let the bead be laid by a nozzle tip entering frame only if the art-direction pass shows the bead reads better with a cause. A floating nozzle can look gimmicky (*judgement*). Keep the tub out of this stage (one idea per stage). Its assembly (concept B) belongs in the product module as pre-rendered video or stills, since only one WebGL stage per page is allowed.
8. **Before build sign-off:** view it on a real GPU and a real mid-range phone. These recordings ran headless, and the motion recorder's filmstrips use software GL.

---

## 8. Pages opened

**v3 textures** (11 Dec 2026): [W] https://api.polyhaven.com/assets?t=textures&c=wood (listing), https://api.polyhaven.com/info/white_maple_veneer, https://api.polyhaven.com/info/walnut_veneer, https://polyhaven.com/license ("CC0"). Also downloaded and rejected after a look: `plywood` (reads as oak or meranti, too brown for birch), `natural_walnut_veneer` (grey, marbled), `american_walnut_veneer` (grey), `black_walnut_veneer_02` (attractive, but light and flamed).

**v2 photography references** (opened 11 Dec 2026):

- [W] https://commons.wikimedia.org/wiki/File:Birke_Multiplex.JPG (CC BY-SA 3.0): birch-ply box corner, soft single key
- [W] https://commons.wikimedia.org/wiki/File:Plywood.jpg (CC BY-SA 3.0): ply offcut on white
- [W] https://commons.wikimedia.org/wiki/File:Plywood_cross_section.jpg (public domain)
- [W] https://commons.wikimedia.org/wiki/File:Petal5_stacking_stools_1.jpg (CC BY 2.0): ply-edge product photo
- [W] https://commons.wikimedia.org/wiki/File:Wood_glue_(6612809401).jpg (CC BY 2.0), https://commons.wikimedia.org/wiki/File:Pva_wood_glue.jpg (CC BY-SA 3.0)
- [W] https://commons.wikimedia.org/wiki/File:Wood_glue_and_clamping_the_pieces_before_screwing_them_together.jpg (CC BY-SA 4.0)
- [F] Woodcraft "Perfect flat-panel glue-ups" capture, `raw/photo/woodcraft-glueup/`; Fine Woodworking "Strategies for squeeze-out" (`raw/photo/fww-squeeze/`, cookie wall); Unfnshed 13-ply Baltic birch (`raw/photo/unfnshed-ply/`, confirms 13 plies of ~1.4 mm at 18 mm); Ponoko plywood (`raw/photo/ponoko-ply/`)
- [F] Dinesen intro, `docs/reference/motion/raw/dinesen/`
- Capture refused (exit 2, not retried): dinesen.com product page, arroway-textures.ch timber, poliigon.com plywood edge.

Commons images are used only as reference in `shots/` (the composite and the Birke Multiplex crop) with their licences listed here. None is used in the scene. All textures in the spike are still drawn in code.

**v1:**

- https://tympanus.net/codrops/2025/06/09/how-to-create-interactive-droplet-like-metaballs-with-three-js-and-glsl/ (full-screen quad raymarch, exp smooth-min k=7, 16 steps, 15 spheres; repo github.com/koji014/interactive-droplets, licence not stated on the page)
- https://github.com/mrdoob/three.js/pull/31640 (TSL procedural wood, `WoodNodeMaterial`, merged for r180, compile-time concerns)
- https://shaders.paper.design/metaballs (props)
- https://r3f.docs.pmnd.rs/tutorials/v9-migration-guide (React 19, StrictMode, async `gl`)
- `node_modules/next/dist/docs/app/guides/lazy-loading.md` (local, Next 16.5.1)
- Search results only, not opened: Codrops 2024 TSL liquid raymarching; threejs.org manual canvas-textures and WebGPURenderer pages; web.dev "WebGPU is now supported in major browsers"; github.com/boytchev/tsl-textures.
- `npm view` for three, @react-three/fiber, @react-three/drei, @react-three/postprocessing, postprocessing, @paper-design/shaders-react, ogl.
