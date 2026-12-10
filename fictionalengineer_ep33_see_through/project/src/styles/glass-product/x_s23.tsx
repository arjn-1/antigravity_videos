// Ep.33 S2/S3 helpers: the daytime street (2.5D), the car / door / office-tower / hand glass shots (Style 59),
// screen projection of 3D anchor points (to lay Style-85 wiring over a glass shot), and the nerve board.
import React from "react";
import { GlassShot, Solid } from "./glass";
import { Item, M34, Mesh, V3, box, cyl, lathe, lookCam, merge, once, project, sphere, tube } from "./mesh";
import { RX, RY, RZ, S, T, chain, doorMesh, lampMesh, personMesh, shelfMesh, wallMesh } from "./props";
import { Person, CAST } from "../../doc/people";
import { SANS } from "../../doc/palette";

/* ---------- projection of a 3D point into the 1080×1920 frame for a glass shot rendered at ss ---------- */
export const projPt = (shot: GlassShot, ss: number, p: V3) => {
  const w = Math.round(1080 * ss), h = Math.round(1920 * ss);
  const c = shot.cam;
  const cam = lookCam(w, h, ss, c.target, c.elev, c.yaw, c.dist, c.scale, false, c.shiftX ?? 0, c.shiftY ?? 0);
  const q = project(cam, p[0], p[1], p[2]);
  return { x: q.x / ss, y: q.y / ss };
};
export const polyD = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

const skyBg = (top: V3, bot: V3) => (u: number, v: number, o: number[]) => {
  o[0] = top[0] + (bot[0] - top[0]) * v; o[1] = top[1] + (bot[1] - top[1]) * v; o[2] = top[2] + (bot[2] - top[2]) * v;
};

/* ---------- the car ---------- */
export const carShell = () => once("x23-carshell", () => merge([
  [box(-2100, 300, -850, 2100, 900, 850)],
  [box(-1100, 900, -760, 800, 1400, 760)],
  [box(1400, 860, -820, 2100, 960, 820)],
]));
export const carShot = (f: number, k: number): GlassShot => {
  const st = (f * 0.55) % (Math.PI * 2);
  const solids: Solid[] = [
    { mesh: once("x23-road", () => box(-9000, -40, -6000, 9000, 0, 6000)), mat: 1, col: [0.12, 0.12, 0.14] },
    { mesh: once("x23-block", () => box(1250, 420, -420, 1950, 800, 420)), mat: 1, col: [0.55, 0.58, 0.64], emit: 0.1 },
    { mesh: once("x23-head", () => box(1300, 800, -380, 1900, 880, 380)), mat: 1, col: [0.75, 0.3, 0.25] },
    { mesh: once("x23-trans", () => merge([[box(700, 380, -260, 1250, 700, 260)], [tube([[700, 430, 0], [-1500, 380, 0]], () => 50, 10)]])), mat: 1, col: [0.5, 0.48, 0.42] },
    { mesh: once("x23-rad", () => box(1980, 380, -650, 2040, 820, 650)), mat: 1, col: [0.35, 0.45, 0.55] },
    { mesh: once("x23-batt", () => box(1300, 600, 480, 1600, 800, 760)), mat: 1, col: [0.2, 0.25, 0.3] },
    { mesh: once("x23-exh", () => tube([[1300, 450, -450], [500, 330, -500], [-1900, 330, -500], [-2200, 360, -500]], () => 40, 10)), mat: 1, col: [0.45, 0.4, 0.36] },
    { mesh: once("x23-seats", () => merge([[box(-600, 400, -650, -100, 700, -100)], [box(-650, 700, -650, -500, 1200, -100)], [box(-600, 400, 100, -100, 700, 650)], [box(-650, 700, 100, -500, 1200, 650)], [box(-1500, 400, -650, -950, 700, 650)], [box(-1550, 700, -650, -1400, 1150, 650)]])), mat: 1, col: [0.25, 0.2, 0.18] },
    { mesh: once("x23-steer", () => tube(Array.from({ length: 17 }, (_, i) => [200, 1000 + Math.sin((i / 16) * 6.283) * 160, -380 + Math.cos((i / 16) * 6.283) * 160] as V3), () => 18, 8, false)), mat: 1, col: [0.15, 0.15, 0.16] },
  ];
  for (let i = 0; i < 4; i++) {
    const y = 820 + 70 * Math.sin(st + i * Math.PI * (i % 2 ? 1 : 0.5));
    solids.push({ mesh: once("x23-piston", () => cyl(70, 70, 110, 16)), m: T(1340 + i * 170, y - 300, 0), mat: 1, col: [1.0, 0.72, 0.35], emit: 0.5 });
  }
  for (const [x, z] of [[-1350, -880], [1350, -880], [-1350, 880], [1350, 880]]) {
    solids.push({ mesh: once("x23-wheel", () => cyl(330, 330, 240, 22)), m: chain(T(x, 330, z), RX(90), T(0, -120, 0)), mat: 1, col: [0.1, 0.1, 0.11] });
    solids.push({ mesh: once("x23-rim", () => cyl(200, 200, 250, 18)), m: chain(T(x, 330, z), RX(90), T(0, -125, 0)), mat: 1, col: [0.55, 0.57, 0.6] });
  }
  return {
    key: "x23car",
    cam: { target: [200, 700, 0], elev: 16 - 4 * k, yaw: 32 + 26 * k, dist: 9000, scale: 0.26 + 0.05 * k },
    solids, glass: [{ mesh: carShell(), mat: 3 }],
    solidity: 0, thickNorm: 1400, envK: 0.55, exposure: 1,
    bg: skyBg([0.05, 0.07, 0.11], [0.015, 0.02, 0.03]),
  };
};
export const CAR_WIRES: V3[][] = [
  [[1450, 700, 620], [900, 980, 300], [300, 1150, -200]], // battery → dash
  [[1450, 700, 620], [2050, 700, 600]], // battery → headlight R
  [[1450, 700, 620], [1600, 820, 0], [2050, 700, -600]], // → headlight L
  [[1450, 700, 620], [600, 820, 650], [-1700, 800, 650], [-2080, 700, 600]], // → tail light
  [[1600, 820, 0], [1500, 900, 0]], // → ignition
];

/* ---------- the locked door ---------- */
export const doorShot = (f: number, k: number): GlassShot => {
  const solids: Solid[] = [
    { mesh: once("x23-floor", () => box(-6000, -40, -6000, 6000, 0, 3000)), mat: 1, col: [0.3, 0.26, 0.22] },
    { mesh: once("x23-wall", () => merge([[box(-5000, 0, -100, -480, 3200, 100)], [box(480, 0, -100, 5000, 3200, 100)], [box(-480, 2100, -100, 480, 3200, 100)]])), mat: 1, col: [0.5, 0.46, 0.42] },
    { mesh: once("x23-desk", () => merge([[box(-700, 720, -2400, 700, 760, -1700)], [box(-680, 0, -2380, -640, 720, -1720)], [box(640, 0, -2380, 680, 720, -1720)]])), m: undefined, mat: 1, col: [0.5, 0.36, 0.24] },
    { mesh: once("x23-screen", () => box(-350, 800, -2350, 350, 1200, -2320)), mat: 1, col: [0.5, 0.8, 1.2], emit: 1.2 },
    { mesh: once("x23-worker", () => personMesh(0, true)), m: chain(T(0, 0, -1300), RY(180)), mat: 1, col: [0.95, 0.65, 0.45], emit: 0.2 },
    { mesh: once("x23-chair", () => merge([[box(-260, 420, -1500, 260, 470, -1000)], [box(-260, 470, -1050, 260, 1000, -1000)], [cyl(30, 30, 420, 8), T(0, 0, -1250)]])), mat: 1, col: [0.2, 0.2, 0.24] },
    { mesh: once("x23-lamp", () => lampMesh()), m: T(1500, 0, -2600), mat: 1, col: [1.4, 1.0, 0.55], emit: 1.4 },
    { mesh: once("x23-shelf", () => shelfMesh()), m: T(-1700, 0, -2900), mat: 1, col: [0.42, 0.3, 0.2] },
    { mesh: once("x23-back", () => box(-5000, 0, -3300, 5000, 3200, -3200)), mat: 1, col: [0.22, 0.2, 0.22] },
    { mesh: once("x23-bolt", () => merge([[box(300, 980, -20, 470, 1060, 20)], [box(250, 940, 40, 420, 1100, 90)]])), mat: 1, col: [0.85, 0.75, 0.45], emit: 0.25 },
  ];
  // the worker types: tiny arm bob is enough at this distance
  return {
    key: "x23door",
    cam: { target: [0, 1100, -600], elev: 4, yaw: -6 + 12 * k, dist: 5000 - 1200 * k, scale: 0.5 + 0.08 * k },
    solids, glass: [{ mesh: once("x23-doorm", () => doorMesh()), mat: 3 }],
    solidity: 1 - Math.min(1, k * 5), frostCol: [0.4, 0.26, 0.18], thickNorm: 70, envK: 0.35, exposure: 1,
    bg: skyBg([0.04, 0.04, 0.05], [0.02, 0.02, 0.02]),
  };
};

/* ---------- the office tower ---------- */
const FL = 3200, NF = 9, TW = 7000, TD = 5200;
export const TOWER_H = FL * NF;
export const towerShot = (f: number, k: number): GlassShot => {
  const solids: Solid[] = [
    { mesh: once("x23-plaza", () => box(-20000, -60, -20000, 20000, 0, 20000)), mat: 1, col: [0.16, 0.17, 0.19] },
    { mesh: once("x23-slabs", () => merge(Array.from({ length: NF + 1 }, (_, i) => [box(-TW / 2 + 60, i * FL, -TD / 2 + 60, TW / 2 - 60, i * FL + 160, TD / 2 - 60)] as [Mesh]))), mat: 1, col: [0.42, 0.44, 0.48] },
    { mesh: once("x23-core", () => merge([[box(-700, 0, -900, -650, TOWER_H, 900)], [box(650, 0, -900, 700, TOWER_H, 900)], [box(-700, 0, -900, 700, TOWER_H, -850)]])), mat: 1, col: [0.3, 0.32, 0.36] },
    { mesh: once("x23-stairs", () => merge(Array.from({ length: NF }, (_, i) => [box(-300, 0, -150, 300, 60, 150), chain(T(TW / 2 - 900, i * FL + FL / 2, 1400), RZ(i % 2 ? 40 : -40), S(4.5, 1, 2))] as [Mesh, M34]))), mat: 1, col: [0.55, 0.5, 0.42] },
  ];
  // two elevators moving up and down the core
  for (let e = 0; e < 2; e++) {
    const y = (Math.sin(f * 0.03 + e * 2.2) * 0.5 + 0.5) * (TOWER_H - FL);
    solids.push({ mesh: once("x23-lift", () => box(-280, 0, -280, 280, 2400, 280)), m: T(-300 + e * 600, y + 160, -200), mat: 1, col: [1.2, 0.85, 0.4], emit: 0.7 });
    solids.push({ mesh: once("x23-cable", () => box(-12, 0, -12, 12, TOWER_H, 12)), m: T(-300 + e * 600, 0, -200), mat: 1, col: [0.3, 0.3, 0.3] });
  }
  for (let i = 0; i < NF; i++) {
    for (let j = 0; j < 3; j++) {
      const x = -2600 + j * 1500 + (i % 2) * 400, z = 1200 + (j % 2) * 600;
      solids.push({ mesh: once("x23-desk2", () => merge([[box(-600, 720, -350, 600, 760, 350)], [box(-560, 0, -320, -520, 720, 320)], [box(520, 0, -320, 560, 720, 320)], [box(-250, 760, -300, 250, 1080, -270)]])), m: T(x, i * FL + 160, z), mat: 1, col: [0.55, 0.45, 0.32] });
      const walker = (i + j) % 3 === 0;
      const m = walker ? chain(T(x + ((f * 8 + i * 300) % 2400) - 1200, i * FL + 160, z - 700), RY(90)) : chain(T(x, i * FL + 160, z - 650), RY(0));
      solids.push({ mesh: walker ? personMesh(f * 0.16 + i) : once("x23-sit", () => personMesh(0, true)), m: walker ? m : chain(T(x, i * FL + 160 - 0, z - 650 + 0), RY(0)), mat: 1, col: [(i + j) % 2 ? 0.95 : 0.6, 0.62, (i + j) % 2 ? 0.45 : 1.0], emit: 0.3 });
    }
    solids.push({ mesh: once("x23-light", () => box(-TW / 2 + 200, FL - 80, -TD / 2 + 200, TW / 2 - 200, FL - 40, TD / 2 - 200)), m: T(0, i * FL, 0), mat: 1, col: [0.9, 0.95, 1.0], emit: 0.8 });
  }
  const ty = 9000 + k * (TOWER_H - 13000);
  return {
    key: "x23tower",
    cam: { target: [0, ty, 0], elev: 10 + 8 * k, yaw: 28 - 20 * k, dist: 30000, scale: 0.058 + 0.008 * k, shiftY: 0 },
    solids, glass: [{ mesh: once("x23-tshell", () => box(-TW / 2, 0, -TD / 2, TW / 2, TOWER_H + 200, TD / 2)), mat: 3 }],
    solidity: 0, thickNorm: 9000, envK: 0.25, exposure: 1.05,
    bg: skyBg([0.18, 0.3, 0.5], [0.5, 0.6, 0.7]),
  };
};
export const RISERS: (k: number) => V3[][] = () => {
  const out: V3[][] = [];
  const x = TW / 2 - 300, z = -TD / 2 + 300;
  out.push([[x, 0, z], [x, TOWER_H, z]]);
  for (let i = 1; i < NF; i++) out.push([[x, i * FL + 2800, z], [-TW / 2 + 400, i * FL + 2800, z], [-TW / 2 + 400, i * FL + 2800, TD / 2 - 400]]);
  return out;
};

/* ---------- the hand ---------- */
// Upright hand, palm facing the camera (+z), wrist at y = 0, fingertips near y = 200 (mm).
const FINGERS: { x: number; base: number; len: number; ang: number; r: number }[] = [
  { x: -36, base: 112, len: 74, ang: 16, r: 8.5 },
  { x: -12, base: 118, len: 84, ang: 5, r: 9 },
  { x: 12, base: 116, len: 80, ang: -6, r: 8.8 },
  { x: 34, base: 108, len: 66, ang: -18, r: 7.8 },
];
const fingerPath = (fi: { x: number; base: number; len: number; ang: number }, curl: number, n = 4): V3[] => {
  const a = (fi.ang * Math.PI) / 180;
  return Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1);
    return [fi.x + Math.sin(a) * fi.len * u, fi.base + Math.cos(a) * fi.len * u, curl * fi.len * u * u * 0.25] as V3;
  });
};
const thumbPath = (n = 4): V3[] => Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return [-46 - 46 * u, 36 + 40 * u, 10 + 14 * u] as V3; });
export const handShell = () => once("x23-hand", () => merge([
  [lathe([[0, -110], [34, -110], [36, 0], [46, 40], [52, 90], [46, 118], [0, 124]], 28, 50), S(1.08, 1, 0.42)],
  ...FINGERS.map((fi) => [tube(fingerPath(fi, 0.04, 6), (t) => fi.r * (1 - 0.18 * t), 14)] as [Mesh]),
  [tube(thumbPath(6), (t) => 11 * (1 - 0.2 * t), 14)],
]));
export const handInner = (): Solid[] => {
  const bone: V3 = [1.05, 1.0, 0.88], tendon: V3 = [0.95, 0.42, 0.42], art: V3 = [1.1, 0.2, 0.22], vein: V3 = [0.3, 0.45, 1.15];
  const bones = once("x23-bones", () => {
    const parts: [Mesh, M34?][] = [];
    FINGERS.forEach((fi) => {
      const p = fingerPath(fi, 0.04, 4);
      for (let s = 0; s < 3; s++) {
        const a = p[s], b = p[s + 1];
        const pa: V3 = [a[0] + (b[0] - a[0]) * 0.1, a[1] + (b[1] - a[1]) * 0.1, a[2]], pb: V3 = [a[0] + (b[0] - a[0]) * 0.9, a[1] + (b[1] - a[1]) * 0.9, b[2]];
        parts.push([tube([pa, pb], (t) => 3.6 + 1.2 * Math.abs(t - 0.5) * 2, 8)]);
      }
      parts.push([tube([[fi.x * 0.55, 18, 0], [fi.x, fi.base - 4, 0]], (t) => 4 + 1.5 * Math.abs(t - 0.5) * 2, 8)]); // metacarpal
    });
    const tp = thumbPath(4);
    for (let s = 0; s < 3; s++) parts.push([tube([tp[s], tp[s + 1]], () => 4.6, 8)]);
    parts.push([tube([[-18, 10, 0], tp[0]], () => 4.8, 8)]);
    for (let i = 0; i < 8; i++) parts.push([sphere(7, 10, 6), T(-22 + (i % 4) * 14, 0 + Math.floor(i / 4) * 13, 0)]); // carpals
    parts.push([tube([[-14, -110, 0], [-14, -14, 0]], () => 6, 8)], [tube([[14, -110, 0], [14, -14, 0]], () => 5, 8)]); // radius, ulna
    return merge(parts);
  });
  const tendons = once("x23-tendons", () => merge([
    ...FINGERS.map((fi) => [tube([[fi.x * 0.4, -100, 8], [fi.x * 0.8, 40, 9], ...fingerPath(fi, 0.04, 4).slice(1).map((q) => [q[0], q[1], q[2] + 5] as V3)], () => 1.8, 6)] as [Mesh]),
    [tube([[-30, -100, 8], [-50, 30, 9], ...thumbPath(4).slice(1)], () => 2, 6)],
    [lathe([[0, -110], [22, -105], [26, -30], [18, 10], [0, 14]], 18, 50), chain(T(-22, 0, 6), S(1, 1, 0.3))], // thenar muscle
    [lathe([[0, -110], [20, -105], [22, -30], [14, 10], [0, 14]], 18, 50), chain(T(24, 0, 6), S(1, 1, 0.3))],
  ]));
  const arteries = once("x23-art", () => merge([
    [tube([[-24, -110, -6], [-26, 20, -6], [0, 70, -6], [30, 60, -6], [24, -110, -6]], () => 2.2, 6, false)],
    ...FINGERS.map((fi) => [tube([[fi.x * 0.4, 64, -6], [fi.x, fi.base, -6], ...fingerPath(fi, 0.04, 4).slice(1, 3).map((q) => [q[0] + 3, q[1], q[2] - 4] as V3)], () => 1.2, 5, false)] as [Mesh]),
  ]));
  const veins = once("x23-veins", () => merge([
    [tube([[10, -110, -10], [6, 0, -11], [-14, 50, -11], [-40, 70, -10]], () => 2.4, 6, false)],
    ...FINGERS.map((fi) => [tube([[fi.x * 0.5, 30, -11], [fi.x - 3, fi.base - 6, -10], [fi.x - 3 + fi.len * 0.1, fi.base + fi.len * 0.5, -7]], () => 1.3, 5, false)] as [Mesh]),
  ]));
  return [
    { mesh: bones, mat: 1, col: bone, emit: 0.35 },
    { mesh: tendons, mat: 1, col: tendon, emit: 0.15 },
    { mesh: arteries, mat: 1, col: art, emit: 0.45 },
    { mesh: veins, mat: 1, col: vein, emit: 0.45 },
  ];
};
export const handShot = (f: number, solidity: number, push: number, layers: { bone: number; tendon: number; vessel: number }): GlassShot => {
  const inner = handInner();
  const keep: Solid[] = [];
  if (layers.bone > 0.02) keep.push({ ...inner[0], pulse: layers.bone });
  if (layers.tendon > 0.02) keep.push({ ...inner[1], pulse: layers.tendon });
  if (layers.vessel > 0.02) { keep.push({ ...inner[2], pulse: layers.vessel * (0.85 + 0.15 * Math.sin(f * 0.5)) }); keep.push({ ...inner[3], pulse: layers.vessel }); }
  const sway = Math.sin(f * 0.04) * 4;
  return {
    key: "x23hand",
    cam: { target: [0, 40 + push * 50, 0], elev: 2 + sway * 0.3, yaw: -10 + sway + push * 14, dist: 900, scale: 2.65 + push * 1.9 },
    solids: keep, glass: [{ mesh: handShell(), mat: 3 }],
    solidity, frostCol: [0.62, 0.38, 0.26], thickNorm: 40, envK: 0.16 * (1 - 0.9 * solidity), exposure: 1.05,
    bg: (u, v, o) => { const r = Math.hypot(u - 0.5, (v - 0.45) * 0.6); const k = 0.09 * Math.exp(-r * r * 9); o[0] = 0.012 + k * 0.5; o[1] = 0.018 + k * 0.75; o[2] = 0.035 + k * 1.2; },
  };
};

/* ---------- 2.5D daytime street ---------- */
const hsh = (i: number, s: number) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
export const StreetDefs: React.FC = () => (
  <defs>
    <linearGradient id="st-sky" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#7fb0dc" /><stop offset={1} stopColor="#d8e6ee" /></linearGradient>
    <linearGradient id="st-far" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#9fb4c8" /><stop offset={1} stopColor="#b8c8d6" /></linearGradient>
    <linearGradient id="st-road" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#56585e" /><stop offset={1} stopColor="#3a3c42" /></linearGradient>
    <linearGradient id="st-glass" x1={0} y1={0} x2={1} y2={1}><stop offset={0} stopColor="#9cc4e4" /><stop offset={0.5} stopColor="#5a7ea4" /><stop offset={1} stopColor="#3a5478" /></linearGradient>
  </defs>
);
// World coords: street line at y = GY. `pan` scrolls the near layer; far layers move slower.
export const GY = 1240;
export const Street: React.FC<{ f: number; pan: number; tilt?: number; ethan?: { x: number; walk?: number; facing?: number; aR?: number }; peds?: boolean }> = ({ f, pan, tilt = 0, ethan, peds = true }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <StreetDefs />
    <g transform={`translate(0 ${tilt})`}>
      <rect x={-200} y={-2000} width={1480} height={GY + 2000} fill="url(#st-sky)" />
      <g transform={`translate(${-pan * 0.25} 0)`}>
        {Array.from({ length: 16 }).map((_, i) => { const w = 160 + hsh(i, 1) * 160, h = 400 + hsh(i, 2) * 500, x = -400 + i * 190; return <rect key={i} x={x} y={GY - 120 - h} width={w} height={h + 120} fill="url(#st-far)" opacity={0.85} />; })}
      </g>
      <g transform={`translate(${-pan * 0.6} 0)`}>
        {Array.from({ length: 14 }).map((_, i) => {
          const w = 240 + hsh(i, 3) * 160, h = 520 + hsh(i, 4) * 520, x = -300 + i * 300;
          const col = ["#6a7484", "#7a6a62", "#5e6a78", "#84786a"][i % 4];
          return (
            <g key={i}>
              <rect x={x} y={GY - 60 - h} width={w} height={h + 60} fill={col} />
              {Array.from({ length: Math.floor(h / 70) }).map((_, j) => (
                <g key={j}>{Array.from({ length: Math.floor(w / 60) }).map((_, q) => <rect key={q} x={x + 16 + q * 60} y={GY - 40 - h + j * 70} width={36} height={44} fill="#c8dcec" opacity={0.35 + 0.3 * hsh(i * 31 + j, q)} />)}</g>
              ))}
            </g>
          );
        })}
      </g>
      <g transform={`translate(${-pan} 0)`}>
        {/* near storefronts */}
        {Array.from({ length: 12 }).map((_, i) => {
          const x = -400 + i * 420;
          return (
            <g key={i}>
              <rect x={x} y={GY - 520} width={410} height={520} fill={["#8a5a4a", "#4a5a6a", "#6a6a5a", "#5a4a5e"][i % 4]} />
              <rect x={x + 30} y={GY - 360} width={240} height={300} fill="url(#st-glass)" opacity={0.85} />
              <path d={`M${x + 20},${GY - 400} L${x + 300},${GY - 400} L${x + 320},${GY - 350} L${x},${GY - 350} Z`} fill={["#c84a3a", "#3a8a7a", "#d8a03a", "#6a5aa8"][i % 4]} />
              <rect x={x + 300} y={GY - 300} width={90} height={300} fill="#2a2a30" />
            </g>
          );
        })}
        <rect x={-600} y={GY} width={6000} height={70} fill="#9a9890" />
        <rect x={-600} y={GY + 70} width={6000} height={900} fill="url(#st-road)" />
        {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={-600 + i * 220} y={GY + 380} width={120} height={12} fill="#e8e0c0" opacity={0.7} />)}
        {/* street lamps + trees */}
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={i}>
            <rect x={-200 + i * 560} y={GY - 560} width={12} height={560} fill="#2a2c30" />
            <rect x={-230 + i * 560} y={GY - 572} width={70} height={16} rx={6} fill="#2a2c30" />
            <rect x={80 + i * 560} y={GY - 200} width={16} height={200} fill="#5a4030" />
            <circle cx={88 + i * 560} cy={GY - 260} r={95} fill="#4a7a4a" /><circle cx={50 + i * 560} cy={GY - 220} r={60} fill="#5a8a52" />
          </g>
        ))}
        {/* a parked red car at x≈900 */}
        <g transform={`translate(780 ${GY + 120})`}>
          <rect x={0} y={0} width={520} height={130} rx={30} fill="#b83a34" /><path d="M110,0 L170,-90 L370,-90 L430,0 Z" fill="#b83a34" />
          <path d="M180,-80 L360,-80 L410,-6 L136,-6 Z" fill="#2a3a4a" opacity={0.85} />
          <circle cx={120} cy={134} r={50} fill="#111" /><circle cx={120} cy={134} r={24} fill="#888" /><circle cx={400} cy={134} r={50} fill="#111" /><circle cx={400} cy={134} r={24} fill="#888" />
          <rect x={496} y={40} width={24} height={26} rx={6} fill="#fff4cc" />
        </g>
        {peds ? [0, 1, 2, 3, 4].map((i) => {
          const sp = i % 2 ? -2.2 : 1.8;
          const x = ((i * 640 + f * sp) % 3000 + 3000) % 3000 - 200;
          return <Person key={i} outfit="modern" x={x + pan * 0.1} y={GY + 40 + (i % 2) * 40} h={360} c={["#3a4a6a", "#8a3a3a", "#4a6a4a", "#6a5a8a", "#a06a2a"][i]} c2="#2a2a30" skin={["#c89a74", "#7a4e30", "#e0b48c", "#a87650", "#8a5a3a"][i]} hair="#1a1410" walk={f * 0.22 + i} t={f + i * 9} flip={sp < 0} />;
        }) : null}
        {ethan ? <Person {...(CAST as any).ethan} x={ethan.x + pan} y={GY + 160} h={500} walk={ethan.walk} t={f} facing={ethan.facing ?? 0} aR={ethan.aR ?? 8} mood="neutral" /> : null}
      </g>
    </g>
  </svg>
);

/* ---------- the locked door, normal view (2.5D) ---------- */
export const DoorFront: React.FC<{ f: number; zoom: number }> = ({ f, zoom }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <g transform={`translate(540 1000) scale(${zoom}) translate(-540 -1000)`}>
      <rect width={1080} height={1920} fill="#7a6e66" />
      {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={(i % 6) * 190 - 30 + (Math.floor(i / 6) % 2) * 95} y={Math.floor(i / 6) * 90 + 1500} width={180} height={80} fill="#6a5e56" opacity={0.6} />)}
      <rect x={290} y={470} width={500} height={1040} fill="#3a2e28" />
      <rect x={310} y={490} width={460} height={1020} fill="#5a3e2e" />
      {[540, 820, 1100, 1380].map((y) => <rect key={y} x={350} y={y} width={380} height={200} rx={10} fill="none" stroke="#4a3022" strokeWidth={10} />)}
      <rect x={640} y={980} width={90} height={150} rx={12} fill="#c8a85a" />
      <circle cx={685} cy={1050} r={22} fill="#2a2018" />
      <path d="M660,980 L660,930 Q685,890 710,930 L710,980" fill="none" stroke="#a8a8b0" strokeWidth={14} />
      <rect x={420} y={640} width={240} height={90} fill="#c8c0a0" /><text x={540} y={700} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={40} fill="#3a2a20">PRIVATE</text>
      <rect x={0} y={1510} width={1080} height={420} fill="#4a4440" />
    </g>
    <rect width={1080} height={1920} fill="#000" opacity={0.08 + 0.04 * Math.sin(f * 0.05)} />
  </svg>
);

/* ---------- nervous system board (Style 85) ---------- */
export const ARM_OUTLINE = "M380,1900 L380,1180 L330,1060 L300,820 L330,690 L360,560 L390,700 L420,560 L450,470 L480,690 L510,450 L540,450 L560,690 L590,480 L620,490 L620,720 L660,620 L720,620 L700,820 L650,1060 L600,1180 L600,1900";
export const NERVE_TIPS: [number, number][] = [[345, 600], [435, 510], [525, 480], [605, 520], [690, 650]];
export const BRAIN: [number, number] = [540, 330];
