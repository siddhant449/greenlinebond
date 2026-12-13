import type { CSSProperties } from "react";
import styles from "./animated-gradient-svg.module.css";

/**
 * Source: fancycomponents.dev "animated-gradient-svg" (github.com/danielpetho/fancy), MIT licence,
 * copyright (c) Daniel Petho. Adapted for Greenline Bond.
 *
 * The Benefits panel's moving ground: fancycomponents "animated-gradient-svg" (MIT) with fixed values.
 * Four soft circles (emerald, deep emerald, mint, gold as light) drift through four waypoints each,
 * blurred 90 px, behind the content of a positioned, clipped parent (the panel). Server Component; the
 * motion is a CSS idle loop (36–48 s) and stops under reduced motion.
 */
const BLOBS: { color: string; size: string; top: string; left: string; speed: string; delay: string; path: number[] }[] = [
  { color: "rgb(63 154 99 / 0.55)", size: "52vw", top: "-18%", left: "48%", speed: "40s", delay: "0s", path: [-0.2, 0.15, 0.1, 0.3, -0.25, 0.1, 0.15, -0.1] },
  { color: "rgb(46 122 77 / 0.6)", size: "46vw", top: "48%", left: "-12%", speed: "44s", delay: "-12s", path: [0.25, -0.1, 0.1, -0.25, -0.1, 0.15, 0.2, 0.05] },
  { color: "rgb(191 232 204 / 0.16)", size: "34vw", top: "20%", left: "22%", speed: "36s", delay: "-20s", path: [0.3, 0.2, -0.15, 0.25, 0.2, -0.2, -0.25, -0.1] },
  { color: "rgb(241 223 164 / 0.1)", size: "28vw", top: "-10%", left: "80%", speed: "48s", delay: "-6s", path: [-0.3, 0.2, -0.1, 0.35, 0.1, 0.1, -0.2, -0.15] },
];

export function AnimatedGradient() {
  return (
    <div aria-hidden className={styles.field}>
      <div className={styles.blur}>
        {BLOBS.map((b, i) => (
          <svg
            key={i}
            className={styles.blob}
            viewBox="0 0 100 100"
            style={
              {
                width: b.size,
                height: b.size,
                top: b.top,
                left: b.left,
                "--speed": b.speed,
                "--delay": b.delay,
                "--tx-1": b.path[0],
                "--ty-1": b.path[1],
                "--tx-2": b.path[2],
                "--ty-2": b.path[3],
                "--tx-3": b.path[4],
                "--ty-3": b.path[5],
                "--tx-4": b.path[6],
                "--ty-4": b.path[7],
              } as CSSProperties
            }
          >
            <circle cx="50" cy="50" r="50" fill={b.color} />
          </svg>
        ))}
      </div>
    </div>
  );
}
