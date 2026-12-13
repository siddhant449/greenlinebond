import type { BoardSpec, Ground, ShotSpec } from "./macro-scene";

/*
 * The macro library (docs/reference/macro/README.md). Units: 1 = 100 mm.
 * Board A (birch ply) sits left of the seam at x = 0; board B (walnut-faced)
 * right of it. Every shot is rendered on the grounds listed; a shot that fills
 * the frame has no ground and is rendered once.
 */

export type ShotEntry = { name: string; grounds: Ground[] | null; use: string; spec: ShotSpec };

const SIZE: [number, number] = [2400, 1600];
const A: BoardSpec = { veneer: "birch", at: [-1, 0, 0], seed: 0, edgePx: 30 };
const B: BoardSpec = { veneer: "walnut", at: [1, 0, 0], seed: 1, edgePx: 30 };

// Raking key: high, behind and just outside the edge, so light grazes the ply
// face and the top takes the highlight. A large softbox (1.2 x 0.9 m).
const RAKE = { pos: [2.4, 4.2, -3.6] as [number, number, number], size: [12, 9] as [number, number] };

// How-to family: one camera, one key, the step changes.
const HOW_CAM = { pos: [2.3, 1.55, 3.6] as [number, number, number], look: [0.1, 0.06, 0.45] as [number, number, number], fov: 19, fstop: 11 };
// Key high, right and behind: it rakes across the glue edge (which faces the
// camera's right) and lays the shadows towards the lens, as RAKE does.
const HOW_KEY = { pos: [3.4, 6.2, -2.4] as [number, number, number], target: [0, 0, 0.4] as [number, number, number], size: [10, 8] as [number, number], cone: 0.45 };
const HOW_POOL = { at: [0.2, 0.6] as [number, number], radius: 3.2, amount: 1 };
const how = (spec: Partial<ShotSpec>): ShotSpec => ({ size: SIZE, boards: [{ ...A, edgePx: 16 }], camera: HOW_CAM, key: HOW_KEY, pool: HOW_POOL, samples: 96, ...spec });

// Six sheets, stacked by hand: a few mm out of line, a hair out of square.
const sheet = (veneer: "birch" | "walnut", i: number, dx: number, dz: number, rotY: number): BoardSpec => ({
  veneer,
  tex: "wide",
  size: [6.4, 0.18, 4.4],
  at: [dx, i * 0.18, dz],
  seed: 2 + i,
  edgePx: 14,
  rotY,
});
const STACK: BoardSpec[] = [
  sheet("birch", 0, 0, 0, 0),
  sheet("birch", 1, 0.035, 0.02, 0.003),
  sheet("walnut", 2, -0.02, -0.015, -0.002),
  sheet("birch", 3, 0.015, 0.04, 0.0015),
  sheet("birch", 4, -0.03, 0.01, -0.003),
  sheet("walnut", 5, 0.01, 0.03, 0.0025),
];

export const SHOTS: ShotEntry[] = [
  {
    name: "ply-edge",
    grounds: ["stage", "paper"],
    use: "Macro of the birch-ply edge: thirteen plies under a raking key, shallow focus. Story or benefits lead image.",
    spec: {
      size: SIZE,
      boards: [A],
      camera: { pos: [1.08, 0.71, 3.45], look: [0, 0.08, 0.75], focus: [0, 0.09, 0.9], fov: 13, fstop: 16 },
      key: { ...RAKE, target: [0, 0.09, 0.6], cone: 0.3 },
      pool: { at: [0.2, 0.9], radius: 1.4, amount: 1 },
      rim: 0.6,
      samples: 160,
    },
  },
  {
    name: "glue-bead",
    grounds: ["stage", "paper"],
    use: "The bead being laid along the edge, close, satin. Product or how-to lead.",
    spec: {
      size: SIZE,
      boards: [A],
      bead: { laid: 0.6 },
      camera: { pos: [1.2, 0.74, 2.75], look: [0, 0.08, 0.15], focus: [0.02, 0.1, 0.25], fov: 13, fstop: 16 },
      key: { ...RAKE, target: [0, 0.09, 0.2], cone: 0.3 },
      pool: { at: [0.2, 0.3], radius: 1.2, amount: 1 },
      rim: 0.6,
      samples: 160,
    },
  },
  {
    name: "squeeze-out",
    grounds: ["stage", "paper"],
    use: "The closed joint with the fine squeeze-out line running to the front edge. Benefits (strength) or numbers.",
    spec: {
      size: SIZE,
      boards: [A, B],
      squeeze: { amount: 1, dry: 0.35 },
      camera: { pos: [1.33, 1.02, 3.83], look: [0, 0.15, 1.05], focus: [0, 0.18, 1.2], fov: 13, fstop: 16 },
      key: { pos: [-2.6, 5.2, -1.4], target: [0, 0.1, 0.9], size: [10, 8], cone: 0.3 },
      pool: { at: [0.1, 1.3], radius: 1.6, amount: 1 },
      rim: 0.8,
      samples: 160,
    },
  },
  {
    name: "joint-top",
    grounds: null,
    use: "Top-down: birch and walnut veneers meeting at the seam, full frame. Split-screen field or section divider.",
    spec: {
      size: SIZE,
      boards: [
        { ...A, edgePx: 8 },
        { ...B, edgePx: 8 },
      ],
      squeeze: { amount: 0.55, dry: 1 },
      camera: { pos: [0, 6.2, 0.1], look: [0, 0, 0.1], fov: 17, up: [0, 0, -1], fstop: 16 },
      key: { pos: [-4.5, 7.5, 2.5], target: [0, 0, 0], size: [16, 12], cone: 0.5 },
      fill: 0.08,
      samples: 96,
    },
  },
  {
    name: "veneer-birch",
    grounds: null,
    use: "Flat, evenly lit birch face, about 600 x 400 mm, grain horizontal. Background or colour field.",
    spec: {
      size: SIZE,
      boards: [{ veneer: "birch", tex: "wide", size: [6.4, 0.18, 4.4], at: [0, 0, 0], seed: 7, edgePx: 2 }],
      camera: { pos: [0, 9.5, 0], look: [0, 0, 0], fov: 23.4, up: [0, 0, -1] },
      key: { pos: [-2.5, 13, 3.5], target: [0, 0, 0], size: [24, 18], cone: 0.6, color: "#fff8f0" },
      fill: 0.1,
      samples: 64,
    },
  },
  {
    name: "veneer-walnut",
    grounds: null,
    use: "Flat, evenly lit walnut face, about 600 x 400 mm, grain horizontal. Background or colour field.",
    spec: {
      size: SIZE,
      boards: [{ veneer: "walnut", tex: "wide", size: [6.4, 0.18, 4.4], at: [0, 0, 0], seed: 8, edgePx: 2 }],
      camera: { pos: [0, 9.5, 0], look: [0, 0, 0], fov: 23.4, up: [0, 0, -1] },
      key: { pos: [-2.5, 13, 3.5], target: [0, 0, 0], size: [24, 18], cone: 0.6, color: "#fff8f0" },
      fill: 0.1,
      samples: 64,
    },
  },
  {
    name: "stack",
    grounds: ["stage", "paper"],
    use: "Five sheets stacked, ply edges to camera: the 'board' moment for the story section.",
    spec: {
      size: SIZE,
      boards: STACK,
      camera: { pos: [6.4, 1.9, 8.2], look: [2.3, 0.5, 2.2], focus: [3.15, 0.55, 2.25], fov: 17, fstop: 8 },
      key: { pos: [-1.5, 7.5, 7.5], target: [2.2, 0.5, 1.8], size: [14, 10], cone: 0.4 },
      pool: { at: [2.6, 2.4], radius: 4.5, amount: 1 },
      samples: 128,
    },
  },
  { name: "howto-1-clean", grounds: ["stage", "paper"], use: "How to use, step 1: clean. The bare edge, wiped damp.", spec: how({ boards: [{ ...A, edgePx: 16, wipe: 1 }] }) },
  { name: "howto-2-spread", grounds: ["stage", "paper"], use: "How to use, step 2: spread. A bead laid the full length of the edge, a little flattened.", spec: how({ bead: { laid: 1, press: 0.3 } }) },
  {
    name: "howto-3-join",
    grounds: ["stage", "paper"],
    use: "How to use, step 3: join. The second board approaching.",
    spec: how({ boards: [{ ...A, edgePx: 16 }, { ...B, edgePx: 16, at: [1.55, 0, 0] }], bead: { laid: 1 } }),
  },
  {
    name: "howto-4-press",
    grounds: ["stage", "paper"],
    use: "How to use, step 4: press. Closed, a slight squeeze-out.",
    spec: how({ boards: [{ ...A, edgePx: 16 }, { ...B, edgePx: 16 }], squeeze: { amount: 0.75, dry: 0 } }),
  },
  {
    name: "howto-5-tape",
    grounds: ["stage", "paper"],
    use: "How to use, step 5: tape. Masking tape across the seam while it sets.",
    spec: how({ boards: [{ ...A, edgePx: 16 }, { ...B, edgePx: 16 }], squeeze: { amount: 0.75, dry: 0.7 }, tape: { z: 0.55, width: 0.48, length: 1.5, angle: 0.03 } }),
  },
];
