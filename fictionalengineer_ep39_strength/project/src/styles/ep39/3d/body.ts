// Objects for the Ep.32 lidar scenes, built with the repo's mesh helpers (lathe, tube, box, cyl, sphere, merge).
// Units are millimetres; y is up, the floor is y = 0. Everything is built once and cached by its key.
import { M34, Mesh, RY, RZ, S, T, V3, box, cyl, lathe, merge, mul, sphere, tube } from "./mesh";

export const RX = (deg: number): M34 => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0];
};
export const chain = (...ms: M34[]) => ms.reduce((a, b) => mul(a, b));

/* ---------- the protagonist: one original character, same build in every scene ----------
   Short swept-up hair with a quiff, a zip jacket with a stand collar and rolled sleeves, slim trousers, trainers.
   About 1.78 m tall. The body is one mesh; each arm is its own mesh, hanging from the shoulder along −y,
   so it can be posed with rotations about the shoulder. */
export const SHOULDER_L: V3 = [-205, 1440, 0];
export const SHOULDER_R: V3 = [205, 1440, 0];
export const HEAD: V3 = [0, 1640, 10];

export const bodyMesh = (): Mesh => {
  const torso = lathe([[0, 960], [150, 970], [168, 1080], [182, 1250], [200, 1400], [150, 1470], [70, 1500], [0, 1500]], 28, 50);
  const collar = cyl(78, 84, 70, 20);
  const neck = cyl(52, 48, 90, 16);
  const head = sphere(102, 24, 14);
  const jaw = sphere(80, 18, 10);
  const nose = sphere(20, 10, 6);
  const ear = sphere(24, 10, 6);
  const hair = lathe([[0, 120], [70, 112], [108, 70], [116, 20], [112, -15], [0, -10]], 24, 60);
  const quiff = sphere(60, 14, 8);
  const hips = lathe([[0, 880], [158, 890], [165, 980], [0, 990]], 24, 50);
  const leg = (sx: number) => tube([[sx * 92, 930, 0], [sx * 100, 520, 12], [sx * 104, 110, 0]], (t) => 78 - 30 * t, 14);
  const shoe = (sx: number) => box(sx * 104 - 58, 0, -70, sx * 104 + 58, 90, 170);
  return merge([
    [torso, S(1, 1, 0.62)], [hips, S(1, 1, 0.66)],
    [collar, T(0, 1475, 0)], [neck, T(0, 1500, 6)],
    [head, chain(T(HEAD[0], HEAD[1], HEAD[2]), S(0.9, 1.08, 0.98))],
    [jaw, chain(T(0, 1590, 28), S(0.95, 0.8, 0.9))],
    [nose, T(0, 1630, 112)],
    [ear, chain(T(-96, 1640, 4), S(0.5, 1, 0.8))], [ear, chain(T(96, 1640, 4), S(0.5, 1, 0.8))],
    [hair, chain(T(0, 1652, -6), S(0.96, 1, 1.02))],
    [quiff, chain(T(0, 1755, 62), S(1.3, 0.55, 0.9))],
    [leg(-1)], [leg(1)], [shoe(-1)], [shoe(1)],
  ]);
};

// An arm hanging from its shoulder along −y (local origin at the shoulder). `bend` curls the forearm forward.
export const armMesh = (bend = 18): Mesh => {
  const b = (bend * Math.PI) / 180;
  const elbow: V3 = [0, -300, 0];
  const wrist: V3 = [0, -300 - Math.cos(b) * 270, Math.sin(b) * 270];
  const upper = tube([[0, 0, 0], [0, -150, 0], elbow], (t) => 62 - 10 * t, 14);
  const fore = tube([elbow, [0, (elbow[1] + wrist[1]) / 2, wrist[2] / 2], wrist], (t) => 50 - 12 * t, 14);
  const hand = sphere(46, 14, 8);
  const fingers = box(-40, -110, -18, 40, -10, 18);
  return merge([[upper], [fore], [hand, chain(T(wrist[0], wrist[1] - 30, wrist[2]), S(0.8, 1.2, 0.55))], [fingers, chain(T(wrist[0], wrist[1] - 10, wrist[2]), RX(bend))]]);
};

export type Pose = {
  x: number; z: number; yaw: number; // placement on the floor
  lUp: number; lOut: number; // left arm: forward raise (deg), sideways raise (deg)
  rUp: number; rOut: number;
  lean?: number; // forward lean (deg)
  sag?: number; // exhaustion: head/shoulder droop in mm
};
export const REST: Pose = { x: 0, z: 0, yaw: 0, lUp: 8, lOut: 8, rUp: 8, rOut: 8 };
export const personMats = (p: Pose) => {
  const root = chain(T(p.x, 0, p.z), RY(p.yaw), RX(p.lean ?? 0));
  const sag = p.sag ?? 0;
  const arm = (sh: V3, up: number, out: number, side: number) =>
    chain(root, T(sh[0], sh[1] - sag, sh[2]), RZ(side * out), RX(-up));
  return {
    body: chain(root, T(0, -sag * 0.3, 0)),
    armL: arm(SHOULDER_L, p.lUp, p.lOut, -1),
    armR: arm(SHOULDER_R, p.rUp, p.rOut, 1),
  };
};
// World position of a hand for a pose (for aiming forces and trails).
export const handPos = (p: Pose, right = true): V3 => {
  const m = personMats(p)[right ? "armR" : "armL"];
  const y = -560, z = 90;
  return [m[1] * y + m[2] * z + m[3], m[5] * y + m[6] * z + m[7], m[9] * y + m[10] * z + m[11]];
};

/* ---------- small objects ---------- */
export const glassMesh = () => lathe([[0, 0], [38, 0], [40, 6], [46, 140], [43, 140], [36, 10], [0, 10]], 32, 40);
export const waterMesh = () => lathe([[0, 12], [36, 12], [42, 100], [0, 100]], 28, 40);
export const phoneMesh = () => box(-38, -78, -5, 38, 78, 5);
export const bookMesh = () => merge([[box(-80, -110, -6, 80, 110, 6), T(0, 0, 14)], [box(-80, -110, -6, 80, 110, 6), T(0, 0, -14)], [box(-74, -104, -10, 76, 104, 10)]]);
export const mugMesh = () => merge([[lathe([[0, 0], [44, 0], [46, 100], [40, 100], [38, 8], [0, 8]], 28, 40)], [tube([[44, 80, 0], [76, 70, 0], [78, 30, 0], [44, 22, 0]], () => 9, 8, false)]]);
export const keysMesh = () => merge([
  [tube(Array.from({ length: 17 }, (_, i) => [Math.cos((i / 16) * 6.283) * 26, Math.sin((i / 16) * 6.283) * 26, 0] as V3), () => 4, 6, false)],
  [box(-6, -90, -3, 6, -24, 3)], [box(-4, -80, -3, 16, -70, 3)], [box(10, -84, -3, 30, -30, 3), RZ(30)],
]);
export const tableMesh = () => merge([
  [box(-450, 720, -300, 450, 750, 300)],
  ...[[-410, -260], [410, -260], [-410, 260], [410, 260]].map(([x, z]) => [box(x - 18, 0, z - 18, x + 18, 720, z + 18)] as [Mesh]),
]);
export const apartmentMesh = () => merge([
  // sofa
  [box(-2600, 0, -1500, -1200, 420, -700)], [box(-2600, 420, -1500, -1200, 860, -1250)], [box(-2650, 0, -1500, -2450, 620, -700)], [box(-1350, 0, -1500, -1150, 620, -700)],
  // bookshelf
  [box(1500, 0, -1900, 2500, 2100, -1600)], ...[500, 1000, 1500].map((y) => [box(1520, y, -1880, 2480, y + 30, -1560)] as [Mesh]),
  // lamp
  [cyl(160, 160, 30, 20), T(-1700, 0, 700)], [cyl(16, 16, 1500, 10), T(-1700, 0, 700)], [cyl(220, 120, 260, 20), T(-1700, 1450, 700)],
  // back wall stubs and a window frame
  [box(-3000, 0, -2300, 3000, 60, -2200)], [box(-3000, 2600, -2300, 3000, 2700, -2200)],
  [box(-800, 900, -2290, 800, 960, -2250)], [box(-800, 2200, -2290, 800, 2260, -2250)], [box(-820, 900, -2290, -760, 2260, -2250)], [box(760, 900, -2290, 820, 2260, -2250)],
  // rug edge and a side cabinet
  [box(2000, 0, 600, 2700, 800, 1100)],
]);

/* ---------- heavy objects ---------- */
export const carMesh = () => {
  const body = box(-2100, 300, -850, 2100, 900, 850);
  const roof = merge([
    [box(-1100, 900, -760, 900, 1420, 760)],
    [box(-1500, 900, -800, -1100, 1150, 800)], [box(900, 900, -800, 1400, 1150, 800)],
  ]);
  const hood = box(1400, 860, -820, 2100, 960, 820);
  const wheel = cyl(330, 330, 240, 22);
  const bump = merge([[box(2050, 320, -880, 2180, 560, 880)], [box(-2180, 320, -880, -2050, 560, 880)]]);
  const lights = merge([[box(2090, 640, -760, 2120, 760, -460)], [box(2090, 640, 460, 2120, 760, 760)]]);
  return { body: merge([[body], [roof], [hood], [bump], [lights]]), wheel };
};
export const WHEELS: V3[] = [[-1350, 330, -880], [1350, 330, -880], [-1350, 330, 880], [1350, 330, 880]];
export const wheelM = (base: M34, w: V3, spin: number) => chain(base, T(w[0], w[1], w[2]), RX(90), RY(spin), T(0, -120, 0));

export const slabMesh = () => merge([
  [box(-1800, 0, -900, 1800, 350, 900)],
  ...[-1200, -400, 400, 1200].map((x) => [box(x - 40, 350, -60, x + 40, 520, 60)] as [Mesh]),
]);
export const beamMesh = () => merge([[box(-2200, -60, -30, 2200, 60, 30)], [box(-2200, -200, -140, 2200, -140, 140)], [box(-2200, 140, -140, 2200, 200, 140)]]);
export const barrelMesh = () => merge([[cyl(300, 300, 900, 24)], [cyl(320, 320, 40, 24), T(0, 120, 0)], [cyl(320, 320, 40, 24), T(0, 740, 0)]]);
export const pipeMesh = () => lathe([[260, -1400], [260, 1400], [200, 1400], [200, -1400]], 24, 80);
export const stoneMesh = (seed: number) => {
  const m = sphere(260 + (seed % 3) * 60, 16, 9);
  const p = m.p;
  for (let i = 0; i < p.length; i += 3) {
    const k = 1 + 0.18 * Math.sin(p[i] * 0.02 + seed) * Math.cos(p[i + 1] * 0.025 + seed * 2) + 0.1 * Math.sin(p[i + 2] * 0.03 + seed * 3);
    p[i] *= k; p[i + 1] *= k * 0.8; p[i + 2] *= k;
  }
  return m;
};
export const dropMesh = () => lathe([[0, -90], [55, -60], [70, -10], [50, 40], [20, 80], [0, 110]], 20, 60);
// A giant pre-cast concrete structure (S5): a portal frame with a deck.
export const structureMesh = () => merge([
  [box(-2600, 0, -1100, -1900, 3600, -400)], [box(1900, 0, -1100, 2600, 3600, -400)],
  [box(-2600, 0, 400, -1900, 3600, 1100)], [box(1900, 0, 400, 2600, 3600, 1100)],
  [box(-2900, 3600, -1300, 2900, 4300, 1300)],
  [box(-2600, 1700, -1100, 2600, 1950, -850)], [box(-2600, 1700, 850, 2600, 1950, 1100)],
]);
// The reinforced landing pad (S5): a low ringed platform with corner posts.
export const padMesh = () => merge([
  [cyl(3600, 3700, 160, 48)],
  ...[0, 1, 2, 3].map((i) => [box(-120, 0, -120, 120, 900, 120), T(Math.cos(i * 1.571 + 0.785) * 3900, 0, Math.sin(i * 1.571 + 0.785) * 3900)] as [Mesh, M34]),
]);
