/**
 * label.js: the tub label, redrawn as vector artwork on a canvas.
 *
 * The GREENLINE and BOND lettering, the leaf, "LINE" and the TM mark are the
 * brand's own paths from docs/live-audit/assets/2024_08_Greenline-Bond_logo.svg
 * (CorelDRAW export, viewBox 0 0 7487 3874), drawn with Path2D, so they stay
 * sharp at any texture size. Bands, the code badge, the product name, the four
 * pack claims and the rule are laid out from the brand's product renders
 * (2024_08_Geenline-bond-G*-Product.jpg). Text is set in Noto Sans condensed
 * (the pack's condensed grotesque is not identified; see the README).
 *
 * Label space: x is arc length in mm at REF_R around the tub (0 = left end,
 * the centre of the label faces the front), y is height above the tub's base
 * in mm. The canvas covers PHI_SPAN degrees of the wall between H_MIN and H_MAX.
 */

export const REF_R = 128; // mm, mid-label wall radius
export const PHI_SPAN = 150; // degrees covered by the label canvas
export const H_MIN = 26; // mm above the base
export const H_MAX = 250;
export const LABEL_W = (REF_R * PHI_SPAN * Math.PI) / 180; // 335 mm
export const LABEL_H = H_MAX - H_MIN;

/** Artwork colours. Bands and accents follow the product renders, lifted to artwork values. */
export const PRODUCTS = {
  g3: {
    code: "G3",
    lid: "#E88D28",
    band: "#D98A16",
    accent: "#CF8414",
    bondShadow: "#1F5233",
    name: ["SYNTHETIC WOOD ADHESIVE"],
    claims: [["Use in for Furniture", "Industry"], ["Anti-Termite"], ["Fast Bonding Strength"], ["Long Strong Life"]],
    claimStyle: "plain",
  },
  g6: {
    code: "G6",
    lid: "#327DC8",
    band: "#3A9FD6",
    accent: "#3797CF",
    bondShadow: "#1F5233",
    name: ["WATERPROOF ADHESIVE"],
    claims: [["Water Proof Formula"], ["Advance Korean Technology"], ["Ideal Adhesive for Marine", "Plywood"], ["Superior Coverage"]],
    claimStyle: "swoosh",
    splash: true,
  },
  g9: {
    code: "G9",
    lid: "#0E0E0E",
    band: "#121413",
    accent: "#161616",
    bondShadow: "#AB883A",
    name: ["ADVANCE WATERPROOF ADHESIVE"],
    claims: [["Cross linking Properties"], ["Superior Bonding of Marine Ply", "Veneer and Laminates"], ["Advance Korean Technology"], ["High Surface Area Cover"]],
    claimStyle: "plain",
  },
  g11: {
    code: "G11",
    lid: "#AB883A",
    band: "#A98A38",
    accent: "#8C6F27",
    bondShadow: "#1F5233",
    name: ["Special (Adhesive/Glue)", "for Acrylic • PVC • Charcoal"],
    nameCase: "mixed",
    claims: [["Fast Bonding Strength"], ["Anti Termite"], ["Weather Proof"], ["Powerful Bond Strength"]],
    claimStyle: "boxed",
  },
};

const GREEN = "#1F5233"; // label green: the logo's own value
const GOLD = "#AB883A"; // leaf and LINE: the logo's own value
const WHITE = "#FBFBF8";

let logoCache = null;

/** Parses the logo SVG into Path2D groups (GREENLINE, BOND shadow, BOND fill, TM). */
export async function loadLogo(url) {
  if (logoCache) return logoCache;
  const text = await (await fetch(url)).text();
  const doc = new DOMParser().parseFromString(text, "image/svg+xml");
  const groups = { letters: [], leaf: [], line: [], bondShadow: [], bondFill: [], tm: [] };
  for (const el of doc.querySelectorAll("path, polygon")) {
    const cls = el.getAttribute("class");
    let d;
    if (el.tagName === "polygon") {
      const pts = el.getAttribute("points").trim().split(/\s+/);
      d = "M" + pts.join(" L") + " Z";
    } else d = el.getAttribute("d");
    const p = new Path2D(d);
    if (el.tagName === "polygon" && (cls === "fil0" || cls === "fil3")) {
      // fil0 polygon is the green band, fil3 polygon the BOND band: we draw our own bands
      // except the fil0 polygons that are letters (E, N); bands are the 4-point ones.
      if (pts4(el)) continue;
    }
    if (cls === "fil1") groups.letters.push(p);
    else if (cls === "fil2") groups.leaf.push(p);
    else if (cls === "fil3") groups.line.push(p);
    else if (cls === "fil0") groups.bondShadow.push(p);
    else if (cls === "fil4") groups.bondFill.push(p);
    else if (cls === "fil5") groups.tm.push(p);
  }
  logoCache = groups;
  return groups;
}

function pts4(el) {
  return el.getAttribute("points").trim().split(/\s+/).length === 4;
}

/** Elongated hexagon code badge with gently bowed top and bottom, as on the pack. */
export function badgePath(ctx, cx, cy, w, h) {
  const hw = w / 2, hh = h / 2, k = hw * 0.5;
  ctx.beginPath();
  ctx.moveTo(cx - hw, cy);
  ctx.lineTo(cx - k, cy - hh);
  ctx.quadraticCurveTo(cx, cy - hh * 1.22, cx + k, cy - hh);
  ctx.lineTo(cx + hw, cy);
  ctx.lineTo(cx + k, cy + hh);
  ctx.quadraticCurveTo(cx, cy + hh * 1.22, cx - k, cy + hh);
  ctx.closePath();
}

/**
 * Draws the label for one product. Returns a canvas `pxW` wide (alpha where the
 * tub's white plastic shows through).
 */
export async function drawLabel(productKey, { pxW = 4096, logoUrl } = {}) {
  const P = PRODUCTS[productKey];
  const logo = await loadLogo(logoUrl);
  const s = pxW / LABEL_W; // px per mm
  const canvas = document.createElement("canvas");
  canvas.width = pxW;
  canvas.height = Math.round(LABEL_H * s);
  const ctx = canvas.getContext("2d");
  // mm space, y up from the base -> canvas y down
  const X = (x) => x * s;
  const Y = (h) => (H_MAX - h) * s;
  const cx = LABEL_W / 2;

  // Band geometry (mm), read from the product renders: about +-66 degrees around the tub.
  const halfBand = (REF_R * 66 * Math.PI) / 180;
  const bx0 = cx - halfBand, bx1 = cx + halfBand;
  const gTop = 233.5, gBot = 179.5, bBot = 129; // measured on the G9 render (black band)

  ctx.fillStyle = GREEN;
  ctx.fillRect(X(bx0), Y(gTop), X(bx1 - bx0), (gTop - gBot) * s);
  ctx.fillStyle = P.band;
  ctx.fillRect(X(bx0), Y(gBot) - 1, X(bx1 - bx0), (gBot - bBot) * s + 1);

  // Logo artwork: GREENLINE row (logo y 680..1660), BOND row (logo y 2308..3614).
  const drawGroup = (paths, fill, tx, ty, sc) => {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(sc, sc);
    ctx.fillStyle = fill;
    for (const p of paths) ctx.fill(p, "evenodd");
    ctx.restore();
  };
  {
    // GREENLINE: logo x 330..7180 spans ~ 206 mm on the pack, vertically centred in the green band.
    const widthMm = 206;
    const sc = (widthMm * s) / (7180 - 330);
    const tx = X(cx - widthMm / 2) - 330 * sc;
    const midLogo = (680 + 1640) / 2;
    const ty = Y((gTop + gBot) / 2 - 0.5) - midLogo * sc;
    drawGroup(logo.letters, WHITE, tx, ty, sc);
    drawGroup(logo.leaf, GOLD, tx, ty, sc);
    drawGroup(logo.line, GOLD, tx, ty, sc);
  }
  {
    // BOND: logo x 552..6936 spans ~ 172 mm (letters 35 mm tall), sitting a little low in the band.
    const widthMm = 172;
    const sc = (widthMm * s) / (6936 - 552);
    const tx = X(cx - widthMm / 2) - 552 * sc;
    const midLogo = (2308 + 3614) / 2;
    const ty = Y((gBot + bBot) / 2 - 2.2) - midLogo * sc;
    drawGroup(logo.bondShadow, P.bondShadow, tx, ty, sc);
    drawGroup(logo.bondFill, WHITE, tx, ty, sc);
  }
  {
    // TM: just above the green band's right end.
    const sc = (6.2 * s) / (7386 - 7152);
    const tx = X(bx1 - 4.5) - 7152 * sc;
    const ty = Y(gTop + 6.8) - 0 * sc;
    drawGroup(logo.tm, "#2B2A29", tx, ty, sc);
  }

  // G6 only: the pack prints a photographic water splash; here a quiet vector stand-in.
  if (P.splash) {
    const main = canvas.getContext("2d");
    const off = document.createElement("canvas");
    off.width = canvas.width;
    off.height = canvas.height;
    const ctx = off.getContext("2d");
    const y0 = 95, x0 = cx - halfBand + 4, x1 = cx + 40;
    const wave = (t, amp, ph) => y0 + Math.sin(t * 9 + ph) * amp + Math.sin(t * 23 + ph * 2) * amp * 0.35;
    const grad = ctx.createLinearGradient(0, Y(y0 + 8), 0, Y(y0 - 26));
    grad.addColorStop(0, "rgba(40,120,190,0.7)");
    grad.addColorStop(0.35, "rgba(70,150,210,0.3)");
    grad.addColorStop(1, "rgba(140,195,230,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(X(x0), Y(y0 - 26));
    for (let i = 0; i <= 120; i++) {
      const t = i / 120;
      const x = x0 + (x1 - x0) * t;
      ctx.lineTo(X(x), Y(wave(t, 2.6 * Math.sin(Math.PI * t) + 0.6, 0.4)));
    }
    ctx.lineTo(X(x1), Y(y0 - 26));
    ctx.closePath();
    ctx.fill();
    // crest line
    ctx.strokeStyle = "rgba(25,95,165,0.9)";
    ctx.lineWidth = 0.7 * s;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const t = i / 120;
      const x = x0 + (x1 - x0) * t;
      const y = Y(wave(t, 2.6 * Math.sin(Math.PI * t) + 0.6, 0.4));
      if (i) ctx.lineTo(X(x), y);
      else ctx.moveTo(X(x), y);
    }
    ctx.stroke();
    // fade both ends so the band has no hard edge
    const m = ctx.createLinearGradient(X(x0), 0, X(x1), 0);
    m.addColorStop(0, "rgba(0,0,0,0)");
    m.addColorStop(0.12, "rgba(0,0,0,1)");
    m.addColorStop(0.85, "rgba(0,0,0,1)");
    m.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalCompositeOperation = "destination-in";
    ctx.fillStyle = m;
    ctx.fillRect(0, 0, off.width, off.height);
    main.drawImage(off, 0, 0);
  }

  // Code badge (about 50 x 29 mm, centred at 104 mm; a touch left of centre as on the pack).
  const badgeCx = cx - 9, badgeCy = 104;
  badgePath(ctx, X(badgeCx), Y(badgeCy), 50 * s, 27.5 * s);
  ctx.fillStyle = P.accent;
  ctx.fill();
  ctx.fillStyle = WHITE;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = `700 ${21 * s}px "Noto Sans ExtraCondensed Bold"`;
  ctx.fillText(P.code, X(badgeCx), Y(badgeCy - 7.6));

  // Product name and rule.
  ctx.fillStyle = P.accent;
  if (P.nameCase === "mixed") {
    ctx.font = `700 ${10.2 * s}px "Noto Sans Condensed SemiBold"`;
    ctx.fillText(P.name[0], X(cx - 10), Y(68));
    ctx.fillText(P.name[1], X(cx - 10), Y(55.5));
  } else {
    ctx.font = `700 ${16 * s}px "Noto Sans ExtraCondensed Bold"`;
    ctx.fillText(P.name[0], X(cx - 10), Y(51.5));
  }
  const ruleX0 = cx - (REF_R * 57 * Math.PI) / 180, ruleX1 = cx + (REF_R * 60 * Math.PI) / 180;
  ctx.fillRect(X(ruleX0), Y(45.5), X(ruleX1 - ruleX0), 2.6 * s);

  // Claims: right-aligned column, about 18..60 degrees right of centre.
  const right = cx + (REF_R * 59 * Math.PI) / 180;
  const left = cx + (REF_R * 14 * Math.PI) / 180;
  ctx.textAlign = "right";
  ctx.font = `600 ${7.0 * s}px "Noto Sans Condensed SemiBold"`;
  const lineH = 7.6;
  const gap = P.claimStyle === "plain" ? 5.2 : 4.8;
  let h = P.claimStyle === "boxed" ? 128 : 126;
  for (const lines of P.claims) {
    const top = h;
    for (const line of lines) {
      ctx.fillStyle = P.accent;
      ctx.fillText(line, X(right - 1.5), Y(h - 6.0));
      h -= lineH;
    }
    const bottom = h + 0.6;
    if (P.claimStyle === "boxed") {
      ctx.strokeStyle = P.accent;
      ctx.lineWidth = 0.45 * s;
      ctx.strokeRect(X(left + 6), Y(top + 0.6), X(right - left - 6), (top - bottom + 1.2) * s);
    } else if (P.claimStyle === "swoosh") {
      // the pack draws a tapered blue stroke under each claim
      const g = ctx.createLinearGradient(X(left), 0, X(right), 0);
      g.addColorStop(0, "rgba(40,110,180,0)");
      g.addColorStop(0.45, "rgba(40,110,180,0.85)");
      g.addColorStop(1, "rgba(40,110,180,1)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(X(left), Y(bottom + 0.2));
      ctx.lineTo(X(right), Y(bottom + 1.3));
      ctx.lineTo(X(right), Y(bottom - 0.4));
      ctx.closePath();
      ctx.fill();
    }
    h -= gap;
  }
  return canvas;
}
