# Macro material stills

Written 11 December 2026 for the elevation pass (`docs/design/ELEVATION.md`, "Imagery": the sections below the hero had no material imagery at size). Every still is rendered from our own hero scene: the same CC0 veneer scans, the GPU-baked ply edges (`bake.ts`), the PVA bead and squeeze-out (`glue.ts`), and the same face and edge material settings and tints as `src/components/hero/seam-stage/`. The hero stage itself is untouched. Everything for stills lives in a lab-only scene that imports those modules.

Contact sheet of every frame: `shots/sheet.jpg` (stage version, then paper version, for each shot).

## How it is made

| What | Where |
|---|---|
| Lab route | `src/app/lab/macro/`. `page.tsx` is the server page. `MacroLab.tsx` is the client harness: `/lab/macro` lists the shots, and `?shot=<name>&ground=stage|paper[&scale=0.5&samples=24]` builds one shot. `macro-scene.ts` is the renderer. `shots.ts` holds every camera, light and board |
| Render | `scripts/macro/render-macro.mjs`: system Chrome (`/opt/google/chrome/chrome`) through `playwright-core` with the GPU (ANGLE/Vulkan), plus sharp for encoding |
| Wide veneer crops | `scripts/macro/bake-wide-textures.mjs` cuts 640 × 440 mm from the same Poly Haven scans into `.cache/macro/tex/`. The render script serves them to the page through a request intercept, so they never ship |
| Contact sheet | `scripts/macro/contact-sheet.mjs` reads `.cache/macro/masters/` and writes `shots/sheet.jpg` |
| Masters | `.cache/macro/masters/<file>.jpg`: 2400 × 1600, JPG q95, 4:4:4 |

What the lab renderer adds to the hero's materials (stills only, offline):

- **Accumulation.** Each still averages 64–160 renders in a float buffer, with 4× MSAA per render and sub-pixel jitter between renders.
- **Area key.** For every sample the key light moves across a softbox rectangle (0.5–2.4 m), so shadows get a real penumbra instead of a point-light edge. The boards cast shadows here: they get their own plain depth material, which sidesteps three r187's shared-depth-material bug (webgl README 6.6, bug 1).
- **Depth of field.** This is a thin lens on a full-frame body. The focal length comes from the field of view (13° ≈ 105 mm), the aperture is f/16 on the macros and f/8–11 on the stack and how-to frames, and the camera moves across the aperture while aiming at the focus point. It is physically correct and needs no post blur. It is subtle on purpose: one plane is sharp and the far end of the board goes soft.
- **Grade.** The key is about 4500 K, with a faint cool fill and a thin warm rim. Khronos PBR Neutral tone mapping is applied in the final pass, with a half-LSB dither. There is no bloom, glow or grain.
- **Grounds.** The ground is a shadow catcher graded so the frame edge comes out at exactly the page colour after tone mapping: `--stage` `#0e120f`, or paper `#f5f2e9`. Around the subject it lifts a little: towards a dim `--stage-key` green on the stage, and towards warm white on paper. It darkens with the soft key shadow and a baked contact AO (`bakeGroundShadow`). The stills therefore sit in their section with no visible box. Measured on the masters: the far corners read 13,18,14 on stage and 245,242,233 on paper.

## Regenerate

```bash
# once, if .cache/macro/tex is missing: download from polyhaven.com (CC0) into one folder
#   white_maple_veneer_{diff,rough,nor_gl}_4k.jpg, walnut_veneer_{diff,rough,nor_gl}_8k.jpg
node scripts/macro/bake-wide-textures.mjs <that-folder>

# a production server on a free port (never stop or reuse the dev server on 3000)
npm run build && npx next start -p 3418 &

node scripts/macro/render-macro.mjs --base http://localhost:3418                     # everything (~35 min)
node scripts/macro/render-macro.mjs --base http://localhost:3418 --only stack --ground paper
node scripts/macro/render-macro.mjs --base http://localhost:3418 --quick --out /tmp/q  # half size, 48 samples, previews only
node scripts/macro/contact-sheet.mjs
```

Change a frame in `src/app/lab/macro/shots.ts` (camera `pos`/`look`/`focus`/`fov`/`fstop`, key `pos`/`size`/`lux`, ground `pool`), check it with `--quick`, then render it full.

## Using them

```tsx
<picture>
  <source type="image/avif" srcSet="/media/macro/ply-edge-paper-1200.avif 1200w, /media/macro/ply-edge-paper-2400.avif 2400w" sizes="100vw" />
  <img src="/media/macro/ply-edge-paper-1200.webp"
       srcSet="/media/macro/ply-edge-paper-1200.webp 1200w, /media/macro/ply-edge-paper-2400.webp 2400w"
       sizes="100vw" width={2400} height={1600} alt="" />
</picture>
```

- Pick the ground that matches the section: use `-stage` on `ground="stage"` (and on film), and `-paper` on paper or surface. Paper stills on `surface` (`#eceae1`) would show a faint box, so use paper sections or crop to the subject.
- Every frame is 3:2 (2400 × 1600 and 1200 × 800). Crop with `object-fit: cover`. Subjects sit roughly centre to right, so `object-position: 60% 50%` keeps them on a 4:5 phone crop.
- No grain is baked in. Lay the page's CSS grain over the image as the hero does.
- AVIF is 10-bit 4:4:4 (q 62 at 2400, q 66 at 1200), so the dark gradients do not band. WebP (q 82–84) is the fallback.
- They are decorative (`alt=""`) unless the copy refers to what they show.

## Files

Every file is in `public/media/macro/` and comes in four versions: `-2400.avif`, `-2400.webp`, `-1200.avif` and `-1200.webp`. Sizes are in KB.
