// Ep.33 objects for the glass X-ray shots, built with the repo's mesh helpers. Units ≈ millimetres, y up, floor y = 0.
import { M34, Mesh, RY, RZ, S, T, V3, box, cyl, lathe, merge, mul, sphere, tube } from "./mesh";

export const RX = (deg: number): M34 => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0];
};
export const chain = (...ms: M34[]) => ms.reduce((a, b) => mul(a, b));
export { RY, RZ, S, T };

// A generic person (seen through walls: no detail needed, readable silhouette). `walk` swings the legs/arms.
export const personMesh = (walk = 0, sit = false): Mesh => {
  const sw = Math.sin(walk) * 22;
  const torso = lathe([[0, 950], [150, 960], [165, 1100], [185, 1380], [120, 1470], [0, 1480]], 20, 50);
  const head = sphere(100, 18, 10);
  const leg = (sx: number, ph: number) => sit
    ? tube([[sx * 90, 960, 0], [sx * 95, 520, 420], [sx * 95, 60, 460]], (t) => 72 - 25 * t, 10)
    : tube([[sx * 90, 960, 0], [sx * 95, 520, Math.sin(walk + ph) * 120], [sx * 100, 80, Math.sin(walk + ph) * 220]], (t) => 72 - 25 * t, 10);
  const arm = (sx: number, ph: number) => tube([[sx * 200, 1420, 0], [sx * 225, 1130, Math.sin(walk + ph) * 90], [sx * 230, 860, Math.sin(walk + ph) * 160 + 60]], (t) => 52 - 14 * t, 10);
  return merge([[torso, S(1, 1, 0.62)], [head, T(0, 1600, 10)], [leg(-1, 0)], [leg(1, Math.PI)], [arm(-1, Math.PI), RX(sw * 0)], [arm(1, 0)]]);
};
export const sofaMesh = () => merge([[box(-1000, 0, -420, 1000, 420, 420)], [box(-1000, 420, -420, 1000, 860, -220)], [box(-1100, 0, -420, -920, 620, 420)], [box(920, 0, -420, 1100, 620, 420)]]);
export const tableMesh = () => merge([
  [box(-600, 720, -400, 600, 760, 400)],
  ...[[-560, -360], [560, -360], [-560, 360], [560, 360]].map(([x, z]) => [box(x - 20, 0, z - 20, x + 20, 720, z + 20)] as [Mesh]),
]);
export const lampMesh = () => merge([[cyl(160, 160, 30, 18)], [cyl(16, 16, 1500, 8)], [cyl(220, 120, 260, 18), T(0, 1450, 0)]]);
export const shelfMesh = () => merge([[box(-500, 0, -160, 500, 2000, -130)], ...[0, 480, 960, 1440, 1920].map((y) => [box(-500, y, -160, 500, y + 30, 160)] as [Mesh]), [box(-500, 0, -160, -470, 2000, 160)], [box(470, 0, -160, 500, 2000, 160)]]);
export const booksMesh = () => merge(Array.from({ length: 9 }, (_, i) => [box(-440 + i * 95, 0, -120, -370 + i * 95, 280 + (i % 3) * 40, 120)] as [Mesh]));
export const plantMesh = () => merge([[cyl(150, 120, 320, 16)], [sphere(280, 14, 8), T(0, 620, 0)]]);
export const tvMesh = () => merge([[box(-700, 900, -40, 700, 1700, 40)], [box(-60, 0, -60, 60, 900, 60)]]);
export const doorMesh = () => merge([[box(-480, 0, -30, 480, 2100, 30)], [cyl(40, 40, 60, 12), chain(T(360, 1000, 30), RX(90))]]);
// A solid wall slab (the thing that turns to glass).
export const wallMesh = (w = 4400, h = 2700, d = 200) => box(-w / 2, 0, -d / 2, w / 2, h, d / 2);
export const V = (x: number, y: number, z: number): V3 => [x, y, z];
