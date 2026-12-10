// Ep.32 S2/S3 helpers: orbit paths, screen velocity → field forces, and context props for the open site.
import { V3, box, merge } from "./mesh";
import { Force } from "../generative-abstract/field";

// A point on a tilted orbit around (cx, cy, cz): angle a (rad), radius r, bob in y.
export const orbit = (c: V3, a: number, r: number, tilt = 0.18, bob = 0): V3 => [
  c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r * tilt + bob, c[2] + Math.sin(a) * r,
];

type Proj = (x: number, y: number, z: number) => { x: number; y: number; z: number; k: number };
// A Style-89 force at an object's screen position, pushing along its screen velocity (pos(f) vs pos(f-2)).
export const motionForce = (proj: Proj, now: V3, prev: V3, w = 2.4, r = 140, swirl = 1, heat = 0.6): Force => {
  const a = proj(...now), b = proj(...prev);
  const vx = a.x - b.x, vy = a.y - b.y, sp = Math.hypot(vx, vy);
  const k = Math.min(1.6, sp / 12);
  return { x: a.x, y: a.y, w, r, swirl, heat, dx: sp > 0.5 ? (vx / sp) * k * 1.4 : 0, dy: sp > 0.5 ? (vy / sp) * k * 1.4 : 0 };
};

export const containerMesh = () => merge([
  [box(-3000, 0, -1200, 3000, 2600, 1200)],
  ...[-2400, -1600, -800, 0, 800, 1600, 2400].map((x) => [box(x - 40, 60, 1200, x + 40, 2540, 1260)] as [ReturnType<typeof box>]),
]);
export const siteProps = () => merge([
  [containerMesh(), undefined],
  [box(-1000, 0, -1000, 1000, 900, 1000), [1, 0, 0, -9500, 0, 1, 0, 0, 0, 0, 1, -2000]],
  [box(-700, 0, -700, 700, 1400, 700), [1, 0, 0, 8800, 0, 1, 0, 0, 0, 0, 1, -4500]],
  [box(-3000, 0, -1200, 3000, 2600, 1200), [0, 0, 1, -7000, 0, 1, 0, 0, -1, 0, 0, -9000]],
].map(([m, t]) => (t ? [m, t] : [m, [1, 0, 0, 3500, 0, 1, 0, 0, 0, 0, 1, -10500]])) as never);
