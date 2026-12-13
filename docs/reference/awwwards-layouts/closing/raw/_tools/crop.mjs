// crop.mjs dst [--h] src1:x,y,w,h [src2:x,y,w,h ...]  stacks vertically (or horizontally with --h); width capped 1600
import sharp from "/home/siddhant/Desktop/greenlinebond/node_modules/sharp/dist/index.mjs";
let [dst, ...parts] = process.argv.slice(2);
const horiz = parts.includes("--h"); parts = parts.filter((p) => p !== "--h");
const bufs = [];
for (const p of parts) {
  const i = p.lastIndexOf(":");
  const src = p.slice(0, i); const [x, y, w, h] = p.slice(i + 1).split(",").map(Number);
  const m = await sharp(src).metadata();
  bufs.push(await sharp(src).extract({ left: x, top: y, width: Math.min(w, m.width - x), height: Math.min(h, m.height - y) }).toBuffer({ resolveWithObject: true }));
}
let out;
if (bufs.length === 1) out = sharp(bufs[0].data);
else {
  const G = horiz ? 12 : 0;
  const W = horiz ? bufs.reduce((a, b) => a + b.info.width, 0) + G * (bufs.length - 1) : Math.max(...bufs.map((b) => b.info.width));
  const H = horiz ? Math.max(...bufs.map((b) => b.info.height)) : bufs.reduce((a, b) => a + b.info.height, 0);
  let o = 0; const comp = bufs.map((b) => { const c = horiz ? { input: b.data, left: o, top: 0 } : { input: b.data, left: 0, top: o }; o += horiz ? b.info.width + G : b.info.height; return c; });
  out = sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } }).composite(comp);
}
const buf = await out.jpeg({ quality: 88 }).toBuffer();
const m = await sharp(buf).metadata();
const w = Math.min(1600, m.width);
await sharp(buf).resize({ width: w }).jpeg({ quality: 84, mozjpeg: true }).toFile(dst);
console.log(dst, w, Math.round((m.height * w) / m.width));
