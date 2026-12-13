"use client";

/*
 * Pattern source: Codrops, "Creating Scroll-Driven SVG Map Animations with GSAP" by Tom Miller
 * (tympanus.net/codrops/2026/05/21/creating-scroll-driven-svg-map-animations-with-gsap, demo
 * tympanus.net/Tutorials/ScrollMap). Copied mechanism: one scroll-scrubbed timeline draws the route,
 * moves an end marker along it (MotionPath) and moves a "pov" camera group so the marker stays in
 * frame, then pulls back to the whole route. Re-implemented with Motion (no GSAP plugins) on our dotted
 * map and palette, without the pin: the timeline plays across the map's own entry into view, so the
 * section stays one screen.
 */

import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { marketMap } from "@/data/market-map";
import { cn } from "@/lib/cn";
import { scrubSpring } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const { width: W, height: H, ahmedabad: AHD, paths } = marketMap;
const DOT = 4.4;

/** The map's projection (data/market-map.ts): equirectangular, cos 22.5° on longitude, 67.6–83.4° E, 14.6–30.8° N. */
const project = (lat: number, lon: number): [number, number] => [(lon - 67.6) * 40 * Math.cos((22.5 * Math.PI) / 180), (30.8 - lat) * 40];

/** A road through real towns, smoothed (Catmull-Rom to cubic Béziers). */
function road(latlon: [number, number][]) {
  const p = latlon.map(([a, b]) => project(a, b));
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const [p1, p2] = [p[i], p[i + 1]];
    const p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return { d, end: p[p.length - 1] };
}

type Route = {
  key: "mumbai" | "jaipur" | "bhopal";
  state: "maharashtra" | "rajasthan" | "madhyaPradesh";
  city: string;
  via: string;
  status: "onSale" | "next";
  /** Progress window of the draw (0–1 of the scrub). */
  win: [number, number];
  d: string;
  end: [number, number];
};

/** [CONFIRM: two states or four] Rajasthan and Madhya Pradesh are "next" (market/states.ts). */
const ROUTES: Route[] = [
  {
    key: "mumbai",
    state: "maharashtra",
    city: "Mumbai",
    via: "NH48 via Vadodara and Surat",
    status: "onSale",
    win: [0.06, 0.42],
    ...road([
      [23.02, 72.57], [22.69, 72.86], [22.31, 73.18], [21.7, 72.98], [21.17, 72.83],
      [20.61, 72.93], [20.13, 72.93], [19.73, 72.91], [19.25, 72.97], [19.08, 72.88],
    ]),
  },
  {
    key: "jaipur",
    state: "rajasthan",
    city: "Jaipur",
    via: "NH48 via Udaipur and Ajmer",
    status: "next",
    win: [0.52, 0.86],
    ...road([
      [23.02, 72.57], [23.6, 72.97], [23.69, 73.39], [24.58, 73.71], [25.07, 73.88],
      [26.1, 74.32], [26.45, 74.64], [26.59, 74.86], [26.91, 75.79],
    ]),
  },
  {
    key: "bhopal",
    state: "madhyaPradesh",
    city: "Bhopal",
    via: "via Godhra and Indore",
    status: "next",
    win: [0.56, 0.9],
    ...road([
      [23.02, 72.57], [22.31, 73.18], [22.78, 73.61], [22.84, 74.26], [22.77, 74.59],
      [22.72, 75.86], [22.97, 76.05], [23.2, 77.08], [23.26, 77.41],
    ]),
  },
];

/** Camera: close on Ahmedabad, follow the Mumbai run, then pull back to the whole map. */
const ZOOM_START = 2.6;
const ZOOM_FOLLOW = 2.2;
const PULL: [number, number] = [0.42, 0.6];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** ease.join as a function (0.76, 0, 0.24, 1 is close to a smootherstep). */
const join = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

const CAPTIONS = [
  "Ahmedabad · where it is made",
  "South on NH48 to Mumbai · on sale",
  "North to Jaipur, east to Bhopal · next",
];

/**
 * The market map as a camera move along real roads (see the source note at the top). Scrubbed by the
 * map's entry into view; markers ride the tips of the routes, labels and state dots arrive with them,
 * and the caption under the map narrates the leg. Reduced motion, no JS: the whole map, every route drawn.
 */
export function RouteCamera({ className }: { className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const pov = useRef<SVGGElement>(null);
  const routeRefs = useRef<(SVGPathElement | null)[]>([]);
  const maskRefs = useRef<(SVGPathElement | null)[]>([]);
  const markerRefs = useRef<(SVGGElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stateRefs = useRef<Record<string, SVGPathElement | null>>({});
  const homeLabel = useRef<HTMLSpanElement>(null);
  const lengths = useRef<number[]>([]);
  const [caption, setCaption] = useState(2);
  const reduce = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({ target: frame, offset: ["start 0.95", "start 0.12"] });
  const p = useSpring(scrollYProgress, scrubSpring);

  const render = (v: number) => {
    const t = reduce ? 1 : clamp01(v);
    const tips: [number, number][] = [];
    ROUTES.forEach((r, i) => {
      const path = routeRefs.current[i];
      const L = lengths.current[i];
      if (!path || !L) return;
      const k = clamp01((t - r.win[0]) / (r.win[1] - r.win[0]));
      const mask = maskRefs.current[i];
      if (mask) mask.style.strokeDashoffset = String(L * (1 - k));
      const pt = path.getPointAtLength(L * k);
      tips[i] = [pt.x, pt.y];
      const arrived = k >= 0.999;
      const st = stateRefs.current[r.state];
      if (st) st.style.opacity = String(lerp(0, 1, clamp01((k - 0.85) / 0.15)));
      const lab = labelRefs.current[i];
      if (lab) lab.style.opacity = arrived ? "1" : "0";
      const m = markerRefs.current[i];
      if (m) m.style.opacity = k > 0.002 ? "1" : "0";
    });

    // Camera
    let cx: number = AHD[0];
    let cy: number = AHD[1];
    let s = ZOOM_START;
    const mumbai = tips[0] ?? [AHD[0], AHD[1]];
    const followK = clamp01((t - ROUTES[0].win[0]) / (ROUTES[0].win[1] - ROUTES[0].win[0]));
    if (t > ROUTES[0].win[0]) {
      cx = mumbai[0];
      cy = mumbai[1];
      s = lerp(ZOOM_START, ZOOM_FOLLOW, followK);
    }
    const pull = join(clamp01((t - PULL[0]) / (PULL[1] - PULL[0])));
    // Pull back so the whole map fits the frame.
    cx = lerp(cx, W / 2, pull);
    cy = lerp(cy, H / 2, pull);
    s = lerp(s, 1, pull);
    // Keep the view inside the map at every zoom.
    const halfW = W / (2 * s);
    const halfH = H / (2 * s);
    cx = Math.min(W - halfW, Math.max(halfW, cx));
    cy = Math.min(H - halfH, Math.max(halfH, cy));
    const toScreen = ([x, y]: [number, number] | readonly number[]) => [W / 2 + (x - cx) * s, H / 2 + (y - cy) * s];
    pov.current?.setAttribute("transform", `translate(${W / 2} ${H / 2}) scale(${s.toFixed(4)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})`);

    // Markers and labels stay at screen size, placed through the camera.
    ROUTES.forEach((r, i) => {
      const tip = tips[i];
      if (!tip) return;
      const [x, y] = toScreen(tip);
      markerRefs.current[i]?.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      const lab = labelRefs.current[i];
      if (lab) {
        const [lx, ly] = toScreen(r.end);
        lab.style.left = `${(lx / W) * 100}%`;
        lab.style.top = `${(ly / H) * 100}%`;
      }
    });
    if (homeLabel.current) {
      const [hx, hy] = toScreen(AHD);
      homeLabel.current.style.left = `${(hx / W) * 100}%`;
      homeLabel.current.style.top = `${(hy / H) * 100}%`;
      const home = markerRefs.current[3];
      home?.setAttribute("transform", `translate(${hx.toFixed(1)} ${hy.toFixed(1)})`);
    }
    return t < ROUTES[0].win[0] + 0.02 ? 0 : t < PULL[0] + 0.06 ? 1 : 2;
  };

  useEffect(() => {
    lengths.current = routeRefs.current.map((el) => el?.getTotalLength() ?? 0);
    maskRefs.current.forEach((m, i) => {
      if (!m) return;
      m.style.strokeDasharray = `${lengths.current[i]} ${lengths.current[i]}`;
    });
    const first = render(p.get());
    // The first caption is read from the scroll position once the lengths are known.
    requestAnimationFrame(() => setCaption(first));
    // render reads refs only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);
  useMotionValueEvent(p, "change", (v) => {
    const next = render(v);
    setCaption((c) => (c === next ? c : next));
  });

  return (
    <div className={cn("relative", className)}>
      {/* The picture and its moving labels are visual only; the sr-only paragraph below says the same. */}
      <div ref={frame} aria-hidden="true" className="route-frame relative aspect-[583.9/648] w-full overflow-hidden rounded-media bg-surface/40">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
          <defs>
            {ROUTES.map((r, i) => (
              <mask key={r.key} id={`route-mask-${r.key}`} maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
                <path
                  ref={(el) => {
                    maskRefs.current[i] = el;
                  }}
                  d={r.d}
                  fill="none"
                  stroke="#fff"
                  strokeWidth={10}
                  strokeLinecap="round"
                />
              </mask>
            ))}
          </defs>
          <g ref={pov}>
            {/* Every dot inside India, quiet. */}
            <g fill="none" stroke="var(--control)" strokeWidth={DOT} strokeLinecap="round" opacity={0.5}>
              {Object.values(paths).map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
            {/* Gujarat, home, always lit. The other states light as their route arrives. */}
            <path d={paths.gujarat} fill="none" stroke="var(--ink)" strokeWidth={DOT} strokeLinecap="round" />
            {ROUTES.map((r) => (
              <path
                key={r.state}
                ref={(el) => {
                  stateRefs.current[r.state] = el;
                }}
                d={paths[r.state]}
                fill="none"
                stroke={r.status === "onSale" ? "var(--ink)" : "var(--ink-2)"}
                strokeWidth={r.status === "onSale" ? DOT : DOT * 0.8}
                strokeLinecap="round"
                style={{ opacity: 0 }}
              />
            ))}
            {/* The roads, drawn through their masks. */}
            {ROUTES.map((r, i) => (
              <path
                key={r.key}
                ref={(el) => {
                  routeRefs.current[i] = el;
                }}
                d={r.d}
                mask={`url(#route-mask-${r.key})`}
                fill="none"
                stroke={r.status === "onSale" ? "var(--showcase)" : "var(--ink)"}
                strokeWidth={r.status === "onSale" ? 2.4 : 1.6}
                strokeDasharray={r.status === "onSale" ? undefined : "5 5"}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
          {/* Markers ride the tips at screen size (Codrops' dot-end). Index 3 is Ahmedabad. */}
          {ROUTES.map((r, i) => (
            <g
              key={r.key}
              ref={(el) => {
                markerRefs.current[i] = el;
              }}
              style={{ opacity: 0 }}
            >
              <circle r={7} fill="var(--ground)" stroke={r.status === "onSale" ? "var(--showcase)" : "var(--ink)"} strokeWidth={2} vectorEffect="non-scaling-stroke" />
            </g>
          ))}
          <g
            ref={(el) => {
              markerRefs.current[3] = el;
            }}
          >
            <circle r={13} fill="none" stroke="var(--showcase)" strokeWidth={1} opacity={0.5} className="route-pulse" />
            <circle r={5.5} fill="var(--showcase)" />
          </g>
        </svg>

        {/* Labels in HTML (12 px mono at any zoom), placed through the camera. */}
        <span ref={homeLabel} className="route-label route-home translate-x-4 -translate-y-1/2">
          <span className="text-highlight">Ahmedabad</span>
          <span className="route-coords block text-ink-2">23.02° N 72.57° E</span>
        </span>
        {ROUTES.map((r, i) => (
          <span
            key={r.key}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            className={cn("route-label translate-x-4 -translate-y-1/2", r.key === "mumbai" && "-translate-x-[calc(100%+16px)]")}
            style={{ opacity: 0 }}
          >
            <span className="text-ink">{r.city}</span>
            <span className="block text-ink-2">{r.status === "onSale" ? "On sale" : "Next"}</span>
          </span>
        ))}
      </div>
      <p className="type-label mt-4 flex items-center gap-3 text-ink-2" aria-live="off">
        <span className="inline-block h-px w-6 bg-[var(--showcase)]" aria-hidden="true" />
        <span key={caption} className="route-caption">
          {CAPTIONS[caption]}
        </span>
      </p>
      <p className="sr-only">
        Map of western and central India. Greenline Bond is made in Ahmedabad and on sale in Gujarat and in
        Maharashtra, reached by NH48 through Vadodara and Surat to Mumbai. Rajasthan, by Udaipur and Ajmer to Jaipur,
        and Madhya Pradesh, by Godhra and Indore to Bhopal, are next.
      </p>
    </div>
  );
}
