import { ease } from "@/lib/motion";

/* The motion-spec curves (src/lib/motion.ts, direction.md 2.7) as JS functions:
 * the stage evaluates them per frame against scroll progress, not as CSS. */

export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const e = sx(t) - x;
      const d = dx(t);
      if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    return sy(Math.min(1, Math.max(0, t)));
  };
}

/** ease.settle: cubic-bezier(0.165, 0.84, 0.44, 1) */
export const easeSettle = cubicBezier(...ease.settle);
/** ease.join: cubic-bezier(0.76, 0, 0.24, 1) */
export const easeJoin = cubicBezier(...ease.join);
/** ease.arrive: cubic-bezier(0.16, 1, 0.3, 1) */
export const easeArrive = cubicBezier(...ease.arrive);

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
