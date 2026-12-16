/**
 * packs.js: labels of the two packs that are not white tubs, redrawn from the brand's 2026 hero
 * banners (GLB-Web-Banner-Design-2/4/5): the G15 heatproof can and the Nail Free Glue cartridge.
 * Same conventions as label.js: a canvas covering 150 degrees of the wall, centred on the front; the
 * outermost columns carry only the ground, so the shader can clamp them round the back.
 */
import { badgePath, loadLogo } from "./label.js";

const GREEN = "#1F5233", GOLD = "#AB883A", WHITE = "#FBFBF8";

async function logoBlock(ctx, logo, { cx, top, w, h1, h2, band, shadow, s, inset = 0.87 }) {
  // Green GREENLINE band over the BOND band, the logo's own paths.
  ctx.fillStyle = GREEN;
  ctx.fillRect((cx - w / 2) * s, top * s, w * s, h1 * s);
  ctx.fillStyle = band;
  ctx.fillRect((cx - w / 2) * s, (top + h1) * s - 1, w * s, h2 * s + 1);
  const draw = (paths, fill, tx, ty, sc) => {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(sc, sc);
    ctx.fillStyle = fill;
    for (const p of paths) ctx.fill(p, "evenodd");
    ctx.restore();
  };
  {
    const W = w * inset, sc = (W * s) / (7180 - 330);
    const tx = (cx - W / 2) * s - 330 * sc, ty = (top + h1 / 2) * s - ((680 + 1640) / 2) * sc;
    draw(logo.letters, WHITE, tx, ty, sc);
    draw(logo.leaf, GOLD, tx, ty, sc);
    draw(logo.line, GOLD, tx, ty, sc);
  }
  {
    const W = w * inset * 0.86, sc = (W * s) / (6936 - 552);
    const tx = (cx - W / 2) * s - 552 * sc, ty = (top + h1 + h2 / 2) * s - ((2308 + 3614) / 2) * sc;
    draw(logo.bondShadow, shadow, tx, ty, sc);
    draw(logo.bondFill, WHITE, tx, ty, sc);
  }
}

const canvasOf = (wMm, hMm, pxW) => {
  const c = document.createElement("canvas");
  c.width = pxW;
  c.height = Math.round((hMm / wMm) * pxW);
  return { c, ctx: c.getContext("2d"), s: pxW / wMm };
};

/** The G15 can: wall radius 107 mm, height 258 mm between the rims. */
export async function drawG15({ pxW, logoUrl }) {
  const logo = await loadLogo(logoUrl);
  const R = 107, H = 258, W = (R * 150 * Math.PI) / 180, cx = W / 2;
  const { c, ctx, s } = canvasOf(W, H, pxW);
  const g = ctx.createLinearGradient(0, 0, 0, c.height);
  for (const [t, col] of [[0, "#D8391C"], [0.16, "#E2571F"], [0.4, "#EC8A1E"], [0.68, "#F2AE14"], [1, "#F6C40C"]]) g.addColorStop(t, col);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, c.height);
  await logoBlock(ctx, logo, { cx, top: 42, w: 172, h1: 35, h2: 35, band: "#F2BC10", shadow: GREEN, s, inset: 0.78 });
  ctx.textAlign = "center";
  badgePath(ctx, cx * s, 158 * s, 72 * s, 36 * s);
  ctx.fillStyle = "#F8D21C";
  ctx.fill();
  ctx.fillStyle = WHITE;
  ctx.font = `700 ${25 * s}px "Noto Sans ExtraCondensed Bold"`;
  ctx.fillText("G15", cx * s, 167 * s);
  ctx.font = `700 ${23 * s}px "Noto Sans ExtraCondensed Bold"`;
  ctx.lineJoin = "round";
  ctx.strokeStyle = WHITE;
  ctx.lineWidth = 4.2 * s;
  ctx.strokeText("HEATPROOF ADHESIVE", cx * s, 207 * s);
  ctx.fillStyle = "#CF1F2A";
  ctx.fillText("HEATPROOF ADHESIVE", cx * s, 207 * s);
  ctx.fillStyle = WHITE;
  ctx.font = `600 ${9.4 * s}px "Noto Sans Condensed SemiBold"`;
  ctx.fillText("FAST DRYING  |  HEAT PROOF", cx * s, 225 * s);
  ctx.fillText("USER FRIENDLY  |  LONG DURABILITY", cx * s, 236 * s);
  return c;
}

/** The Nail Free Glue cartridge: radius 25 mm, sleeve 214 mm. */
export async function drawNailFree({ pxW, logoUrl }) {
  const logo = await loadLogo(logoUrl);
  const R = 25, H = 214, W = (R * 150 * Math.PI) / 180, cx = W / 2;
  const { c, ctx, s } = canvasOf(W, H, pxW);
  ctx.fillStyle = "#F4F4F0";
  ctx.fillRect(0, 0, c.width, c.height);
  // The white shoulder ends in a shallow gold-lipped curve over the green sleeve.
  const curve = (dy) => {
    ctx.beginPath();
    ctx.moveTo(0, (62 + dy) * s);
    ctx.quadraticCurveTo(cx * s, (76 + dy) * s, W * s, (62 + dy) * s);
    ctx.lineTo(W * s, H * s);
    ctx.lineTo(0, H * s);
    ctx.closePath();
    ctx.fill();
  };
  ctx.fillStyle = "#D9A93A";
  curve(0);
  ctx.fillStyle = "#125432";
  curve(1.6);
  await logoBlock(ctx, logo, { cx, top: 26, w: 43, h1: 14, h2: 14, band: "#A98A38", shadow: "#2B2A29", s, inset: 0.86 });
  ctx.textAlign = "center";
  ctx.fillStyle = WHITE;
  ctx.font = `700 ${14.2 * s}px "Noto Sans ExtraCondensed Bold"`;
  ctx.fillText("NAIL FREE", cx * s, 96 * s);
  ctx.fillText("GLUE", cx * s, 112 * s);
  ctx.fillStyle = "#E7C354";
  ctx.font = `600 ${4.3 * s}px "Noto Sans Condensed SemiBold"`;
  ctx.fillText("HIGH STRENGTH TECHNOLOGY", cx * s, 124 * s);
  ctx.fillText("CONSTRUCTION ADHESIVE", cx * s, 130.5 * s);
  ctx.fillStyle = WHITE;
  ctx.textAlign = "left";
  ctx.font = `600 ${3.2 * s}px "Noto Sans Condensed SemiBold"`;
  ["Purifying Formula", "Rapid Positioning", "Super Strong Adhesive Strength", "Smooth Extrusion"].forEach((t, i) => ctx.fillText("•  " + t, (cx - 20) * s, (145 + i * 6.4) * s));
  ctx.textAlign = "center";
  ctx.font = `600 ${5 * s}px "Noto Sans Condensed SemiBold"`;
  ctx.fillText("VOLUME: 310 ml", cx * s, 197 * s);
  return c;
}
