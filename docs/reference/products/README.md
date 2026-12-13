# Product imagery: the Greenline Bond tub in 3D

Written 12 December 2026. The range section looked generic mainly because its only product images were the live site's ~420 px renders (`public/media/range/g*.webp`), shown small on flat tints. This folder documents a 3D rebuild of the tub, made so the range can be designed around large products: studio stills on a transparent ground with a separate shadow layer, front and top views, a short loop per product on both grounds, and a group shot.

Quality bar: `docs/reference/webgl/README.md` sections 0 and 6.6 (one large soft key, faint fill, thin rim, contact shadow, neutral tone mapping, no bloom or glow, nothing cartoony). Grounds follow the System v2 tokens in `src/app/globals.css` (paper `#F8F7F2`, stage `#08120C`).

| What | Where |
|---|---|
| Scene (three.js, browser module): geometry, materials, light, baked ground shadow | `scripts/products/tub.js` |
| Label artwork (vector, canvas): bands, logo paths, badge, name, claims | `scripts/products/label.js` |
| Render page | `scripts/products/stage.html` (import map to `node_modules/three`) |
| Static server for the page (own port, default 3471) | `scripts/products/serve.mjs` |
| Renders and encodes everything | `scripts/products/render.mjs` |
| Comparison sheets | `scripts/products/compare-sheet.mjs` → `shots/` |
| Outputs | `public/media/products/` |

## 1. How to regenerate

```sh
node scripts/products/render.mjs                    # stills, loops, range (about 60 min on the Iris Xe; AVIF encoding is most of it)
node scripts/products/render.mjs stills g6,g9       # hero, front, top for some products
node scripts/products/render.mjs loops g3           # the two loops for one product
node scripts/products/render.mjs range              # the group shot
node scripts/products/render.mjs preview '{"a":{"products":["g6"],"yaw":[14],"width":800,"height":960,"ground":"stage"}}' /tmp/out
node scripts/products/compare-sheet.mjs             # docs/reference/products/shots/*.jpg
node scripts/products/serve.mjs                     # then open http://localhost:3471/scripts/products/stage.html?product=g6&ground=stage
```

It needs the system Chrome (`/opt/google/chrome/chrome`, or `CHROME_PATH`) with a GPU (it launches ANGLE/Vulkan), `playwright-core` and `sharp` from the repo, ffmpeg (`~/.local/bin/ffmpeg` or `FFMPEG`), and the system Noto Sans condensed fonts in `/usr/share/fonts/truetype/noto/` (served to the page as `/sysfonts/`). It never touches port 3000. Every render is deterministic: there is no randomness in the scene, the label or the shadow bake.

## 2. What was built

### 2.1 The tub

A lathe from a half-profile measured on the brand's renders: the alpha of `2024_09_G6-product.png` for the silhouette, then `2024_08_Geenline-bond-G*-Product.jpg` for proportions and the label (heights checked by script against the G9 render, whose black BOND band has clean edges). Units are millimetres, with y up from the base.

| Part | Profile |
|---|---|
| Base | flat, 12 mm fillet, r 116 at the foot |
| Wall | tapers from r 116 (y 12) to r 134 (y 262) |
| Stacking ring | flat underside at y 262, slightly barrelled face to r 147, bevel back in at y 288 |
| Lip and rolled rim | r 137 up to y 302 (seen only when the lid lifts), inside wall and floor modelled |
| Lid | Ø 302, skirt 293.6 to 326 with a faint outward taper to the bottom bead, rounded top edge, a flat top rim, a groove at r 135 to 139 and a recessed, very slightly crowned centre panel; 120 fine vertical grip ribs (1.0 × 0.5 × 13 mm) on the lower skirt |
| Overall | 302 mm across the lid, 329 mm tall |

Measured against the G6 and G9 renders, the label bands sit within 1% of the pack's heights relative to the base (green band top 0.775 vs 0.771 of the lid width, bottom 0.58 vs 0.59). The proportions are the 10 to 20 kg tub's in `*Available-Size*.png` (the 1 to 5 kg tubs are the same shape, scaled). The millimetres are nominal: no drawing or spec sheet was available. **No handle:** none of the brand's renders or size charts shows one on these tubs, so none was modelled. The 50/60 kg drum is a different container and is not modelled.

Materials (`MeshPhysicalMaterial`): body satin HDPE, `#F1F1EE`, roughness 0.46, IOR 1.53, specular 0.55; printed label areas roughness 0.34 (in-mould labels are a touch glossier); lid in the audited product colour (`#E88D28`, `#327DC8`, `#0E0E0E`, `#AB883A`), roughness 0.33 (G9 black 0.30), no clearcoat.

### 2.2 The label

Drawn on a 4096 × 2738 canvas covering 150° of the wall between 26 and 250 mm, then mapped in the body shader from object-space angle and height (so it wraps the tapered wall the way a printed in-mould label does, with no seams or UV stretch). The canvas is uploaded raw and decoded from sRGB once in the shader.

- **The brand's own artwork, as vectors.** The GREENLINE lettering, the leaf G, the outlined LINE, the BOND letters with their offset shadow and the TM mark are the paths of `docs/live-audit/assets/2024_08_Greenline-Bond_logo.svg`, parsed and drawn with `Path2D`. Colours are the logo's: green `#1F5233`, gold `#AB883A`, letters `#FBFBF8` (the logo's `#FEFEFE`, a hair off pure white).
- **Bands:** green 233.5 to 179.5 mm, BOND band 179.5 to 129 mm, about ±66° around the tub. The BOND band takes the product colour as printed: G3 `#D98A16`, G6 `#3A9FD6` (a lighter sky blue than the lid, as on the pack), G9 `#121413`, G11 `#A98A38`. BOND's offset shadow is green on G3, G6 and G11 and **gold on G9**, as on the pack.
- **Code badge:** the pack's elongated hexagon with bowed top and bottom, 50 × 27.5 mm, centred at 104 mm, in the product's accent with the code in white.
- **Product name and rule:** "SYNTHETIC WOOD ADHESIVE" (G3), "WATERPROOF ADHESIVE" (G6), "ADVANCE WATERPROOF ADHESIVE" (G9), "Special (Adhesive/Glue) / for Acrylic • PVC • Charcoal" (G11, two lines, mixed case as printed), and a 2.6 mm rule beneath.
- **Claims:** the four printed on each pack, right-aligned in the column right of the badge. G3 and G9 are plain lines; G6 has a tapered blue stroke under each line; G11 sets each claim in a thin outlined box. All four styles follow the pack.

**What is approximated or could not be read** (honest list):

1. **Typeface.** The pack's condensed grotesque (product name, code, claims) is not identified. Noto Sans ExtraCondensed Bold (name, code) and Noto Sans Condensed SemiBold (claims, G11 name) stand in. At hero size the name reads slightly narrower and rounder than the pack's.
2. **G6 water splash.** The pack prints a photograph of a water splash behind the badge. It is replaced by a quiet vector stand-in (a soft blue gradient under a fine wave line, faded at both ends). It is the label's biggest departure from the pack; with the brand's own splash artwork it would be a drop-in image.
3. **Spelling.** Three misprints are corrected: "Ideai" to "Ideal", "Coverange" to "Coverage" (G6) and "Venner" to "Veneer" (G9). Everything else is kept as printed, including "Use in for Furniture Industry" (G3), "Water Proof Formula", "Advance Korean Technology", "Cross linking Properties", and "Anti-Termite" (G3) next to "Anti Termite" (G11). To restore the misprints, edit `PRODUCTS` in `label.js`.
4. **Claim strokes and boxes** (G6, G11) are redrawn to match the renders by eye. Their exact widths and tapers are not known.
5. **Badge** shape and size were redrawn from the renders. There is no vector source.
6. **Not shown in any brand image, so not modelled:** the back of the tub and its label (net weight, batch, manufacturer, barcode, directions; the brand renders show the front only), any lid embossing, and the exact colour of the lid's underside. No net weight is printed on the front in the renders, so none appears here.

### 2.3 Light (one large soft key, faint fill, thin rim)

- **Key:** a 1000 × 1300 mm softbox at upper left, almost side-on and fairly high (−1500, 1600, 200 mm from the tub, about 46° up), as an HDR panel in a PMREM environment (this is what the satin plastic reflects), plus a soft-shadowed spot at the same place (VSM, radius 14) so the lid's overhang shades the wall below it.
- **Fill:** a dim, slightly cool 1600 × 1200 panel front right, about 1/8 of the key. It keeps the shade side and its claims readable without flattening the shape.
- **Rim:** a 180 mm strip directly behind, a little right, so it reflects along the silhouette at grazing angles.
- **Top-back scrim** (weak) for a soft gradient across the lid top.
- **Tone mapping:** Khronos PBR Neutral, exposure 0.95. No bloom, glow or grain.
- **Ground shadow:** baked once per layout into a 1024² top-down texture (about 2 mm a texel, drawn in 8 × 8 tiles to stay under the GPU watchdog; about 45 s). Each texel ray-marches the lathe radius of every tub toward 64 jittered points on the key softbox (soft penumbra) and 96 cosine-weighted hemisphere directions (ambient occlusion, weight 0.4), plus a 5 mm contact line at the foot. The jitter is white noise, filtered by a 5 × 5 tent when sampled. A structured (interleaved-gradient) pattern was tried first and showed as diagonal streaks on the foreshortened floor. It is physical, so it falls away from the key and its length follows the key's height: the first key position (38° up) threw an 860 mm shadow that ran out of the layer; at 46° it ends about 550 mm from the axis. In the group shot the tubs shade each other. Two finishing rules: the shadow fades to zero within 8% of the frame's short side, so a layer or a video never ends on a step, and alpha below about 7% (the faint ambient residue far from the tub) rolls off, so the floor reads as clean paper rather than a faint grey card. Strength: 0.72 on paper, 0.85 on the stage.

### 2.4 Grounds

- **Paper:** flat `#F8F7F2`, so the loop's edges disappear into a paper section.
- **Stage:** `#08120C` at the frame edges, with a soft pool of key light on the floor behind the tub in a deep green (`#0F2618`). The v2 stage is a gradient panel (`--grad-stage`), so no flat-ground video can melt into it. Instead, the stage loops are meant to sit as their own media panel (radius `--radius-media`), as a photographed studio panel would.
- **Transparent** (hero, front, top, range): the environment's floor bounce is a neutral grey, so the tub reads correctly on either ground. The shadow is a separate layer.

## 3. Outputs and sizes

SIZES_TABLE

**How to place the hero with its shadow:** both layers share the camera and scale. The tub image is 2000 × 2400 with the tub centred; the shadow image is the same frame extended 1600 px to the right (3600 × 2400; at 1200: 1000 × 1200 and 1800 × 1200). Put both at the same top-left corner, shadow underneath. On the stage ground, the shadow can be dropped (it barely reads on `#08120C`) or kept at 60 to 80% opacity. In CSS: two `<img>`s in one positioned box, the shadow `position:absolute; left:0; top:0; height:100%; width:auto` (it is 1.8 × as wide).

**Loops:** a slow turn of 20° and back over 5 s at 30 fps, 960 × 1200 (4:5), on a sine (zero velocity at both ends), so it reverses without a jolt and loops with no seam. Turntable motion with fixed lights, so the highlights stay where the softbox is and the label moves through them. The 7 mm lid lift was also rendered at loop size and rejected: at section size it is about 10 px and reads as a glitch rather than a gesture. No bounce. Under reduced motion, use the poster.

## 4. Comparison and assessment

Sheets in `shots/`:

- `compare-brand.jpg`: the live site's four renders (top), the new heroes on paper with the shadow layer (middle), the stage loops' first frames (bottom).
- `compare-references.jpg`: product imagery from More Nutrition, Bucks Sauce, Sweet Tape, Seasats and Royal Beverage (motion/, awwwards/, sections/ shots) above new renders at the same cell size.
- `label-detail.jpg`: the G9 label against the brand's G9 render at the same scale.
- `range.jpg`: the group shot on both grounds.

ASSESSMENT
