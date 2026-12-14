"use client";

/*
 * Pattern sources: the travelling-dash route, as on GitHub's homepage globe ("How we built the GitHub
 * globe", github.blog, 2020: arcs carry dashes that travel outward from the origin), built with the
 * stroke-dasharray / stroke-dashoffset loop (CSS-Tricks, "How SVG Line Animation Works"). Here the
 * roads are cased the way printed maps case them, so the flow reads over the dots. The map does not move:
 * no camera, no scroll scrub (lead: "it should statically stay there").
 */

import { useInView } from "motion/react";
import { useRef } from "react";
import { marketMap } from "@/data/market-map";
import { cn } from "@/lib/cn";
import styles from "./route-map.module.css";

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

type Status = "onSale" | "next";

/** [CONFIRM: two states or four] Gujarat and Maharashtra on sale; Rajasthan and Madhya Pradesh next. */
const ROUTES: { key: string; state: "maharashtra" | "rajasthan" | "madhyaPradesh"; status: Status; d: string; end: [number, number] }[] = [
  {
    key: "mumbai",
    state: "maharashtra",
    status: "onSale",
    // NH48 via Vadodara and Surat to Mumbai.
    ...road([
      [23.02, 72.57], [22.69, 72.86], [22.31, 73.18], [21.7, 72.98], [21.17, 72.83],
      [20.61, 72.93], [20.13, 72.93], [19.73, 72.91], [19.25, 72.97], [19.08, 72.88],
    ]),
  },
  {
    key: "jaipur",
    state: "rajasthan",
    status: "next",
    // NH48 via Udaipur and Ajmer to Jaipur.
    ...road([
      [23.02, 72.57], [23.6, 72.97], [23.69, 73.39], [24.58, 73.71], [25.07, 73.88],
      [26.1, 74.32], [26.45, 74.64], [26.59, 74.86], [26.91, 75.79],
    ]),
  },
  {
    key: "bhopal",
    state: "madhyaPradesh",
    status: "next",
    // Via Godhra and Indore to Bhopal.
    ...road([
      [23.02, 72.57], [22.31, 73.18], [22.78, 73.61], [22.84, 74.26], [22.77, 74.59],
      [22.72, 75.86], [22.97, 76.05], [23.2, 77.08], [23.26, 77.41],
    ]),
  },
];

/** Copy deck 13, map labels: Gujarat · Rajasthan · Maharashtra · Madhya Pradesh. Placed inside each state. */
const STATE_LABELS: { name: string; status: Status; at: [number, number]; hang?: "left" }[] = [
  { name: "Gujarat", status: "onSale", at: project(21.75, 70.35) },
  { name: "Maharashtra", status: "onSale", at: project(19.9, 76.2) },
  { name: "Rajasthan", status: "next", at: project(27.25, 71.0) },
  // Anchored near the right edge and hung to the left of it, so the long name never runs off a narrow map.
  { name: "Madhya Pradesh", status: "next", at: project(24.45, 82.6), hang: "left" },
];

const pct = ([x, y]: readonly number[]) => ({ left: `${((x / W) * 100).toFixed(2)}%`, top: `${((y / H) * 100).toFixed(2)}%` });
const statusText = (s: Status) => (s === "onSale" ? "On sale" : "Next");

/**
 * The market map, still: the served states lit, and short dashes flowing without end along the real roads
 * from Ahmedabad to each of them (globals.css `.route-flow`, a CSS idle loop on `--dur-live`; it
 * pauses off screen and stands still under reduced motion, the dotted roads then simply drawn).
 */
export function RouteMap({ className }: { className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const inView = useInView(frame, { margin: "10% 0px" });

  return (
    <div className={cn("relative", className)}>
      {/* The picture and its labels are visual only; the sr-only paragraph below says the same. */}
      <div
        ref={frame}
        aria-hidden="true"
        data-flow={inView ? "" : undefined}
        className={cn(styles.frame, "route-frame relative aspect-[583.9/648] w-full overflow-hidden rounded-media bg-surface/40")}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
          {/* Every dot inside India, quiet. */}
          <g fill="none" stroke="var(--control)" strokeWidth={DOT} strokeLinecap="round" opacity={0.5}>
            {Object.values(paths).map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          {/* Home and the states served, lit: on sale at full ink, next a step quieter. */}
          <path d={paths.gujarat} fill="none" stroke="var(--ink)" strokeWidth={DOT} strokeLinecap="round" />
          {ROUTES.map((r) => (
            <path
              key={r.state}
              d={paths[r.state]}
              fill="none"
              stroke={r.status === "onSale" ? "var(--ink)" : "var(--ink-2)"}
              strokeWidth={r.status === "onSale" ? DOT : DOT * 0.8}
              strokeLinecap="round"
              opacity={r.status === "onSale" ? 1 : 0.75}
            />
          ))}

          {/* Each road, as a map draws one: a casing in the ground colour that clears the dots beneath,
              a faint track, and over it the short dashes that flow out of Ahmedabad. */}
          {ROUTES.map((r) => (
            <path key={`${r.key}-casing`} d={r.d} fill="none" stroke="var(--ground)" strokeWidth={10} strokeLinecap="round" opacity={0.92} />
          ))}
          {ROUTES.map((r) => (
            <g key={r.key}>
              <path
                d={r.d}
                fill="none"
                stroke={r.status === "onSale" ? "var(--showcase)" : "var(--ink-2)"}
                strokeWidth={1.4}
                strokeDasharray={r.status === "onSale" ? undefined : "2 5"}
                strokeLinecap="round"
                opacity={0.5}
              />
              <path
                d={r.d}
                fill="none"
                className="route-flow"
                stroke={r.status === "onSale" ? "var(--showcase)" : "var(--ink)"}
                strokeWidth={r.status === "onSale" ? 3 : 2.4}
                strokeDasharray="8 14"
                strokeLinecap="round"
                opacity={r.status === "onSale" ? 1 : 0.85}
              />
              <circle
                cx={r.end[0]}
                cy={r.end[1]}
                r={6}
                fill="var(--ground)"
                stroke={r.status === "onSale" ? "var(--showcase)" : "var(--ink)"}
                strokeWidth={2}
              />
            </g>
          ))}

          {/* Ahmedabad, where it is made. */}
          <g transform={`translate(${AHD[0]} ${AHD[1]})`}>
            <circle r={13} fill="none" stroke="var(--showcase)" strokeWidth={1} opacity={0.5} className="route-pulse" />
            <circle r={5.5} fill="var(--showcase)" />
          </g>
        </svg>

        {/* Labels in HTML, so they stay 12 px mono at any size (route-map.module.css holds 12 px on a narrow map). */}
        {/* Hung to the left of its point, over Kutch, clear of the three roads that leave it eastward. */}
        <span className={cn(styles.label, "route-label route-home")} style={pct(AHD)}>
          <span className="text-highlight">Ahmedabad</span>
        </span>
        {STATE_LABELS.map((s) => (
          <span key={s.name} className={cn(styles.label, "route-label route-state")} data-hang={s.hang} style={pct(s.at)}>
            <span className={s.status === "onSale" ? "text-ink" : "text-ink-2"}>{s.name}</span>
            <span className="block text-ink-2">{statusText(s.status)}</span>
          </span>
        ))}
      </div>

      {/* Legend: the two kinds of road. Compact: laid in the map's empty sea corner (bottom left), so
          the map, the figures and the dealer line fit one phone screen more nearly. */}
      <p
        className="type-label mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-ink-2 compact:pointer-events-none compact:absolute compact:bottom-3 compact:left-3 compact:mt-0 compact:gap-x-4 compact:rounded-[4px] compact:bg-[color-mix(in_oklab,var(--ground)_82%,transparent)] compact:px-2 compact:py-1"
        aria-hidden="true"
      >
        <span className="flex items-center gap-2">
          <span className="inline-block h-0.5 w-6 rounded-full bg-[var(--showcase)]" />
          On sale
        </span>
        <span className="flex items-center gap-2">
          <span className="route-legend-next inline-block h-0.5 w-6" />
          Next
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
