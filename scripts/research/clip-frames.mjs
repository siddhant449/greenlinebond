#!/usr/bin/env node
/**
 * clip-frames.mjs: turn a motion clip (mp4/webm URL or local file) into a contact sheet of evenly spaced frames,
 * so a scroll recording or an animation preview can be "watched" as still images.
 *
 *   node scripts/research/clip-frames.mjs <url-or-path> --out <dir> --name <slug> [--n 12] [--cols 4] [--width 480] [--frames] [--keep]
 *
 *   --n       number of frames (default 12)
 *   --frames  also write the individual frames at 960 px wide (<name>-t01.jpg …) for a closer look
 *   --keep    keep the downloaded video (it is deleted by default)
 *
 * Writes <name>-clip.jpg (frames in reading order: left to right, top to bottom) and prints a JSON summary.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const argv = process.argv.slice(2);
const flags = {};
const positional = [];
const BOOLEAN = new Set(["frames", "keep"]);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith("--")) {
    const k = a.slice(2);
    if (BOOLEAN.has(k)) flags[k] = true;
    else flags[k] = argv[++i];
  } else positional.push(a);
}
const src = positional[0];
if (!src || !flags.out || !flags.name) {
  console.error("usage: node scripts/research/clip-frames.mjs <url-or-path> --out <dir> --name <slug> [--n 12] [--cols 4] [--width 480] [--frames] [--keep]");
  process.exit(1);
}
const outDir = path.resolve(flags.out);
fs.mkdirSync(outDir, { recursive: true });
const n = Number(flags.n || 12);
const cols = Number(flags.cols || 4);
const rows = Math.ceil(n / cols);
const width = Number(flags.width || 480);

let local = src;
let downloaded = false;
if (/^https?:\/\//.test(src)) {
  const ext = (src.split("?")[0].match(/\.(mp4|webm|mov|m4v)$/i) || [".mp4"])[0];
  local = path.join(outDir, `${flags.name}-source${ext.startsWith(".") ? ext : `.${ext}`}`);
  const res = await fetch(src, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) {
    console.log(JSON.stringify({ error: `HTTP ${res.status}`, src }));
    process.exit(2);
  }
  fs.writeFileSync(local, Buffer.from(await res.arrayBuffer()));
  downloaded = true;
}

const probe = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", local], { encoding: "utf8" });
const duration = Number((probe.stdout || "").trim()) || 0;
if (!duration) {
  console.log(JSON.stringify({ error: "could not read the clip duration", src, detail: (probe.stderr || "").split("\n")[0] }));
  process.exit(1);
}
const fps = (n / duration).toFixed(5);
const sheet = path.join(outDir, `${flags.name}-clip.jpg`);
const a = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", local, "-vf", `fps=${fps},scale=${width}:-2,tile=${cols}x${rows}:padding=6:margin=6:color=white`, "-frames:v", "1", "-q:v", "4", sheet], { encoding: "utf8" });
const out = { src, duration: Number(duration.toFixed(2)), frames: n, sheet: a.status === 0 ? sheet : null };
if (a.status !== 0) out.error = (a.stderr || "ffmpeg failed").split("\n")[0];
if (flags.frames && a.status === 0) {
  const b = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", local, "-vf", `fps=${fps},scale=960:-2`, "-q:v", "4", path.join(outDir, `${flags.name}-t%02d.jpg`)], { encoding: "utf8" });
  out.stills = b.status === 0 ? `${flags.name}-t01.jpg … ` : (b.stderr || "").split("\n")[0];
}
if (downloaded && !flags.keep) fs.rmSync(local, { force: true });
console.log(JSON.stringify(out));
process.exit(a.status === 0 ? 0 : 1);
