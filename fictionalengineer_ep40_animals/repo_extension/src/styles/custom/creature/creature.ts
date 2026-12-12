// ============================================================================================
// Custom style 90 · CREATURE MORPH CINEMATIC  +  custom style 91 · WILDLIFE DOCUMENTARY REALISM
// (FictionalEngineer extension of deenukhan/animation-styles — new code, the 39 built-in styles are untouched.)
//
// One shared 3D rig for every body: 14 parts (torso, head, 4 limbs, tail, snout/beak, 6 extra arms), each part a tube
// with an elliptical cross-section sampled at a fixed number of rings. Because every form (human, golden eagle, cheetah,
// bottlenose dolphin, octopus) fills the same rig, a transformation is a real geometric morph: every ring of every part
// moves and reshapes from one anatomy to the other on its own schedule (fingertips first, then arms, head, torso, legs).
// Rendered with the repo's CPU rasterizer (src/styles/3d/mesh.ts): G-buffer, per-pixel procedural feathers / fur / skin,
// key + sky + bounce light, wrap diffuse, sheen and a strong rim for cinematic silhouettes, ACES present, alpha out.
// ============================================================================================
import { MB, M34, Mesh, RY, RZ, T, V3, lookCam, mul, norm, rasterize, present, project, h3, fbm3 } from "../../3d/mesh";
import type { Cam, Target } from "../../3d/mesh";

export const NPART = 14;
export const RINGS = [16, 12, 14, 14, 12, 12, 12, 7, 12, 12, 12, 12, 12, 12];
export const SEGS = [20, 16, 14, 14, 14, 14, 12, 10, 10, 10, 10, 10, 10, 10];
export enum M { HIDE, JACKET, HEAD, SLEEVE, TROUSERS, E_BODY, E_HEAD, E_WING, E_TAIL, BEAK, TALON, CH_BODY, CH_HEAD, CH_TAIL, CH_LEG, DOL, DOL_FIN, OCT, OCT_ARM }
export type Part = { pts: V3[]; rx: number[]; ry: number[]; mat: M; up?: V3 };
export type Form = Part[];
export type FormName = "human" | "eagle" | "cheetah" | "dolphin" | "octopus";

const L = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const sm = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
// resample a polyline to n points (by arc length)
export const resample = (path: V3[], n: number): V3[] => {
  const seg: number[] = [0];
  for (let i = 1; i < path.length; i++) seg.push(seg[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1], path[i][2] - path[i - 1][2]));
  const total = seg[seg.length - 1] || 1e-6;
  const out: V3[] = [];
  let j = 0;
  for (let k = 0; k < n; k++) {
    const d = (k / (n - 1)) * total;
    while (j < seg.length - 2 && seg[j + 1] < d) j++;
    const t = (d - seg[j]) / Math.max(1e-6, seg[j + 1] - seg[j]);
    out.push(L(path[j], path[Math.min(path.length - 1, j + 1)], clamp(t)));
  }
  return out;
};
const prof = (n: number, f: (t: number) => number) => Array.from({ length: n }, (_, k) => f(k / (n - 1)));
const hidden = (i: number, at: V3): Part => ({ pts: Array.from({ length: RINGS[i] }, () => at), rx: prof(RINGS[i], () => 0), ry: prof(RINGS[i], () => 0), mat: M.HIDE });
const part = (i: number, path: V3[], rx: (t: number) => number, ry: (t: number) => number, mat: M, up?: V3): Part => ({ pts: resample(path, RINGS[i]), rx: prof(RINGS[i], rx), ry: prof(RINGS[i], ry), mat, up });
// smooth bump profile helper
const bump = (t: number, pts: [number, number][]) => { for (let i = 0; i < pts.length - 1; i++) if (t <= pts[i + 1][0]) { const u = (t - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); return lerp(pts[i][1], pts[i + 1][1], u * u * (3 - 2 * u)); } return pts[pts.length - 1][1]; };
const rotX = (p: V3, deg: number, o: V3 = [0, 0, 0]): V3 => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); const y = p[1] - o[1], z = p[2] - o[2]; return [p[0], o[1] + y * c - z * s, o[2] + y * s + z * c]; };
const rotZ = (p: V3, deg: number, o: V3 = [0, 0, 0]): V3 => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); const x = p[0] - o[0], y = p[1] - o[1]; return [o[0] + x * c - y * s, o[1] + x * s + y * c, p[2]]; };

/* ======================= forms (forward = +x, up = +y, the animal's left = +z) ======================= */
export type HumanPose = { lean?: number; armL?: number; armR?: number; reachF?: number; crouch?: number; walk?: number };
export const human = (p: HumanPose = {}): Form => {
  const lean = p.lean ?? 0, cr = p.crouch ?? 0;
  const hip: V3 = [0, 95 - cr * 18, 0];
  const neck = rotZ([0, 150 - cr * 18, 0], -lean, hip);
  const out: Form = [];
  out[0] = part(0, [hip, L(hip, neck, 0.55), neck], (t) => bump(t, [[0, 15], [0.35, 14], [0.75, 19], [1, 10]]), (t) => bump(t, [[0, 10], [0.7, 11], [1, 8]]), M.JACKET);
  const headTop = rotZ([4, 182 - cr * 18, 0], -lean, hip);
  out[1] = part(1, [neck, L(neck, headTop, 0.4), headTop], (t) => bump(t, [[0, 5.5], [0.3, 6.5], [0.6, 10.5], [0.85, 9.5], [1, 0.1]]), (t) => bump(t, [[0, 5.5], [0.3, 6.5], [0.6, 9.5], [0.85, 9], [1, 0.1]]), M.HEAD);
  for (const sd of [1, -1]) {
    const a = sd > 0 ? p.armL ?? 8 : p.armR ?? 8; // degrees raised sideways
    const sh = rotZ([0, 146 - cr * 18, sd * 21], -lean, hip);
    const reach = p.reachF ?? 0;
    const dir = norm([Math.sin((reach * Math.PI) / 180) * 1, -Math.cos((a * Math.PI) / 180), sd * Math.sin((a * Math.PI) / 180)]);
    const el: V3 = [sh[0] + dir[0] * 30, sh[1] + dir[1] * 30, sh[2] + dir[2] * 30 + sd * 2];
    const wr: V3 = [el[0] + dir[0] * 27 + 3, el[1] + dir[1] * 27, el[2] + dir[2] * 27];
    const tip: V3 = [wr[0] + dir[0] * 17 + 2, wr[1] + dir[1] * 17, wr[2] + dir[2] * 17];
    out[sd > 0 ? 2 : 3] = part(sd > 0 ? 2 : 3, [sh, el, wr, tip], (t) => bump(t, [[0, 6.5], [0.45, 5], [0.78, 4.2], [0.82, 3.4], [0.9, 4.2], [1, 1.2]]), (t) => bump(t, [[0, 6.5], [0.45, 5], [0.78, 4.2], [0.82, 3], [0.9, 2.2], [1, 0.8]]), M.SLEEVE);
  }
  for (const sd of [1, -1]) {
    const w = (p.walk ?? 0) * sd;
    const h: V3 = [hip[0], hip[1], sd * 10];
    const kn: V3 = [hip[0] + 4 + w * 14 + cr * 22, 52 - cr * 8, sd * 11];
    const an: V3 = [w * 22 - 2, 9, sd * 11];
    const toe: V3 = [an[0] + 22, 3, sd * 11];
    out[sd > 0 ? 4 : 5] = part(sd > 0 ? 4 : 5, [h, kn, an, toe], (t) => bump(t, [[0, 9.5], [0.45, 6.5], [0.82, 4.6], [0.88, 5.2], [1, 3]]), (t) => bump(t, [[0, 9.5], [0.45, 6.5], [0.82, 4.6], [0.88, 4], [1, 2.4]]), M.TROUSERS);
  }
  out[6] = hidden(6, [-4, hip[1], 0]);
  out[7] = hidden(7, L(neck, headTop, 0.6));
  for (let i = 8; i < NPART; i++) out[i] = hidden(i, L(hip, neck, 0.5));
  return out;
};

// Golden eagle. `flap` phase (radians), `spread` 0 folded (perched) … 1 open wings, `pitch` body pitch (deg),
// `glide` 0..1 holds the wings in a shallow dihedral.
export type EaglePose = { flap?: number; spread?: number; pitch?: number; glide?: number; legsDown?: number; headTurn?: number };
export const eagle = (p: EaglePose = {}): Form => {
  const spread = p.spread ?? 1, pitch = p.pitch ?? 0, glide = p.glide ?? 0;
  const ph = p.flap ?? 0;
  const stroke = (1 - glide) * Math.sin(ph) * 38 + glide * 8; // wing elevation (deg)
  const o: V3 = [0, 110, 0];
  const P = (q: V3) => rotZ([o[0] + q[0], o[1] + q[1], o[2] + q[2]], pitch, o);
  const out: Form = [];
  // body: tail base (-34) to breast (26)
  out[0] = part(0, [P([-34, 0, 0]), P([-8, 2, 0]), P([14, 3, 0]), P([28, 6, 0])], (t) => bump(t, [[0, 5], [0.35, 12], [0.7, 14], [1, 8]]), (t) => bump(t, [[0, 4], [0.35, 11], [0.7, 13], [1, 7]]), M.E_BODY);
  const ht = p.headTurn ?? 0;
  const headTip = P([46 + Math.cos(ht) * 0, 16, Math.sin(ht) * 8]);
  out[1] = part(1, [P([26, 6, 0]), P([36, 14, 0]), headTip], (t) => bump(t, [[0, 7.5], [0.5, 7.8], [0.82, 6.6], [1, 3.5]]), (t) => bump(t, [[0, 7.5], [0.5, 8.4], [0.82, 7.2], [1, 4]]), M.E_HEAD);
  // hooked beak
  const b0 = headTip;
  out[7] = part(7, [b0, [b0[0] + 6, b0[1] - 0.5, b0[2]], [b0[0] + 9.5, b0[1] - 3.5, b0[2]], [b0[0] + 9, b0[1] - 6.5, b0[2]]], (t) => bump(t, [[0, 3.2], [0.5, 2.2], [0.85, 1], [1, 0.2]]), (t) => bump(t, [[0, 3.6], [0.5, 2.6], [0.85, 1.2], [1, 0.3]]), M.BEAK);
  for (const sd of [1, -1]) {
    // wing: shoulder → wrist → tip, span 100 when open; folded along the body when spread=0
    const sh = P([14, 7, sd * 9]);
    const el = (deg: number, len: number, base: V3, back: number): V3 => {
      const a = (deg * Math.PI) / 180;
      return [base[0] - back, base[1] + Math.sin(a) * len, base[2] + sd * Math.cos(a) * len];
    };
    const open = sm(spread);
    const wrO = el(stroke, 46, sh, 6), tipO = el(stroke * 1.25 - (1 - glide) * Math.sin(ph - 0.6) * 10, 54, wrO, 14);
    const wrF: V3 = [sh[0] - 22, sh[1] - 4, sh[2] + sd * 3], tipF: V3 = [sh[0] - 54, sh[1] - 10, sh[2] + sd * 2];
    const wr = L(wrF, wrO, open), tip = L(tipF, tipO, open);
    out[sd > 0 ? 2 : 3] = part(sd > 0 ? 2 : 3, [sh, L(sh, wr, 0.5), wr, L(wr, tip, 0.5), tip],
      (t) => lerp(bump(t, [[0, 9], [0.35, 15], [0.6, 15], [1, 6]]), bump(t, [[0, 16], [0.3, 26], [0.6, 24], [0.85, 18], [1, 9]]), open),
      (t) => bump(t, [[0, 4.5], [0.4, 2.2], [1, 0.9]]), M.E_WING, [0, 1, 0]);
  }
  const legDown = p.legsDown ?? (1 - spread);
  for (const sd of [1, -1]) {
    const hp = P([2, -6, sd * 5]);
    const ft: V3 = L(P([-18, -14, sd * 4]), [hp[0] + 3, hp[1] - 26, hp[2]], legDown);
    const toe: V3 = L(P([-22, -15, sd * 4]), [ft[0] + 7, ft[1] - 2, ft[2]], legDown);
    out[sd > 0 ? 4 : 5] = part(sd > 0 ? 4 : 5, [hp, L(hp, ft, 0.45), ft, toe], (t) => bump(t, [[0, 5.5], [0.45, 4], [0.6, 1.8], [1, 1.2]]), (t) => bump(t, [[0, 5.5], [0.45, 4], [0.6, 1.8], [1, 1]]), M.TALON);
  }
  // fan tail
  out[6] = part(6, [P([-30, 0, 0]), P([-44, -1, 0]), P([-60, -2, 0])], (t) => bump(t, [[0, 6], [0.5, 12], [1, 15]]), (t) => bump(t, [[0, 2.5], [1, 1]]), M.E_TAIL, [0, 1, 0]);
  for (let i = 8; i < NPART; i++) out[i] = hidden(i, P([0, 0, 0]));
  return out;
};

// Cheetah. `ph` gait phase (radians), `run` 0 stand … 1 full sprint (rotary gallop), `crouch` stalk.
export type CheetahPose = { ph?: number; run?: number; crouch?: number; tailUp?: number; headUp?: number };
export const cheetah = (p: CheetahPose = {}): Form => {
  const run = p.run ?? 0, ph = p.ph ?? 0;
  const flex = Math.sin(ph) * 12 * run; // spine flexion (+) / extension (−)
  const body = 1 + Math.sin(ph) * 0.06 * run;
  const lift = Math.max(0, Math.sin(ph + 1.2)) * 5 * run;
  const y0 = 62 - run * 4 - (p.crouch ?? 0) * 14 + lift;
  const hipX = -42 * body, shX = 38 * body;
  const out: Form = [];
  const spineMid: V3 = [0, y0 + 6 + flex * 0.4, 0];
  out[0] = part(0, [[hipX - 6, y0 + 2, 0], [hipX + 8, y0 + 4, 0], spineMid, [shX - 4, y0 + 4, 0], [shX + 8, y0 + 3, 0]],
    (t) => bump(t, [[0, 8], [0.15, 11], [0.45, 9.5], [0.8, 13], [1, 9]]), (t) => bump(t, [[0, 9], [0.15, 12], [0.45, 10], [0.8, 16], [1, 10]]), M.CH_BODY);
  const hu = p.headUp ?? 0;
  const nk: V3 = [shX + 6, y0 + 4, 0], hd: V3 = [shX + 26, y0 + 10 + hu * 10 - run * 4, 0];
  out[1] = part(1, [nk, L(nk, hd, 0.5), hd], (t) => bump(t, [[0, 7], [0.5, 6], [0.85, 7.5], [1, 6]]), (t) => bump(t, [[0, 8], [0.5, 7], [0.85, 7.5], [1, 6]]), M.CH_HEAD);
  out[7] = part(7, [hd, [hd[0] + 7, hd[1] - 1.5, 0], [hd[0] + 10, hd[1] - 3, 0]], (t) => bump(t, [[0, 5.5], [1, 2.6]]), (t) => bump(t, [[0, 5.5], [1, 3]]), M.CH_HEAD);
  // legs: (front L, front R, hind L, hind R); rotary gallop phase offsets
  const offs = [0, 0.35, Math.PI + 0.1, Math.PI + 0.45];
  const leg = (front: boolean, sd: number, off: number) => {
    const top: V3 = front ? [shX, y0 - 4, sd * 7] : [hipX, y0 - 2, sd * 7];
    const a = ph + off;
    const reach = (front ? 24 : 22) * run;
    const swing = Math.sin(a); // >0: swing (paw lifted, travelling forward)
    const footX = top[0] + Math.cos(a) * reach + (front ? 3 : -2);
    const footY = Math.max(0, swing) * 24 * run;
    const foot: V3 = [footX, footY, sd * 7];
    const mid = L(top, foot, front ? 0.52 : 0.45);
    // elbow bends back, knee/hock bends forward-up when the paw is lifted
    const bend = 6 + Math.max(0, swing) * 12 * run;
    const knee: V3 = front ? [mid[0] - bend, mid[1] + 1, sd * 7.5] : [mid[0] + bend + 4, mid[1] + 3, sd * 7.5];
    const paw: V3 = [foot[0] + 6, foot[1] + 1, sd * 7];
    return part(front ? (sd > 0 ? 2 : 3) : sd > 0 ? 4 : 5, [top, knee, foot, paw], (t) => bump(t, [[0, front ? 8 : 11], [0.4, front ? 4.6 : 6], [0.85, 3], [1, 2.6]]), (t) => bump(t, [[0, front ? 9 : 14], [0.4, front ? 5 : 7], [0.85, 3.2], [1, 2.2]]), M.CH_LEG);
  };
  out[2] = leg(true, 1, offs[0]); out[3] = leg(true, -1, offs[1]); out[4] = leg(false, 1, offs[2]); out[5] = leg(false, -1, offs[3]);
  // long tail: counterbalance swings with the gait
  const tu = p.tailUp ?? 0.2;
  const tb: V3 = [hipX - 8, y0 + 3, 0];
  const tail: V3[] = Array.from({ length: 6 }, (_, k) => { const s = k / 5; return [tb[0] - s * 72, tb[1] - s * 30 + s * s * (24 + tu * 30) + Math.sin(ph * 1 + s * 2) * 6 * run, Math.sin(ph + s * 2.5) * 5 * run] as V3; });
  out[6] = part(6, tail, (t) => bump(t, [[0, 3.6], [1, 2.4]]), (t) => bump(t, [[0, 3.6], [1, 2.4]]), M.CH_TAIL);
  for (let i = 8; i < NPART; i++) out[i] = hidden(i, spineMid);
  return out;
};

// Bottlenose dolphin. `ph` swim phase (dorsoventral undulation), `bend` turn (deg about y), `pitch` (deg).
export type DolphinPose = { ph?: number; amp?: number; bend?: number; pitch?: number };
export const dolphin = (p: DolphinPose = {}): Form => {
  const ph = p.ph ?? 0, amp = p.amp ?? 1, bend = p.bend ?? 0, pitch = p.pitch ?? 0;
  const o: V3 = [0, 60, 0];
  const wave = (x: number) => Math.sin(ph - x * 0.028) * amp * 12 * Math.pow(clamp((40 - x) / 140), 1.6);
  const turn = (x: number) => (bend * Math.PI / 180) * ((x - 40) / 140) * ((x - 40) / 140) * 60;
  const Q = (x: number, y: number, z: number): V3 => rotZ([o[0] + x, o[1] + y + wave(x), o[2] + z + turn(x)], pitch, o);
  const out: Form = [];
  const xs = [-92, -70, -40, -10, 20, 45, 60];
  out[0] = part(0, xs.map((x) => Q(x, 0, 0)), (t) => bump(t, [[0, 3], [0.2, 7], [0.55, 18], [0.8, 19], [1, 13]]), (t) => bump(t, [[0, 4], [0.2, 9], [0.55, 21], [0.8, 21], [1, 14]]), M.DOL);
  out[1] = part(1, [Q(58, 1, 0), Q(70, 2, 0), Q(78, -1, 0)], (t) => bump(t, [[0, 13], [0.6, 11], [1, 6]]), (t) => bump(t, [[0, 14], [0.6, 12], [1, 6]]), M.DOL);
  out[7] = part(7, [Q(78, -1, 0), Q(88, -3, 0), Q(94, -4, 0)], (t) => bump(t, [[0, 4.6], [1, 2.4]]), (t) => bump(t, [[0, 4], [1, 2]]), M.DOL);
  for (const sd of [1, -1]) {
    const r0 = Q(30, -10, sd * 13);
    out[sd > 0 ? 2 : 3] = part(sd > 0 ? 2 : 3, [r0, [r0[0] - 8, r0[1] - 8, r0[2] + sd * 9], [r0[0] - 18, r0[1] - 12, r0[2] + sd * 15]], (t) => bump(t, [[0, 7], [0.6, 6], [1, 2]]), () => 1.4, M.DOL_FIN, [0, 1, 0]);
  }
  // legs are fused into the tail stock: hide them along it
  out[4] = hidden(4, Q(-60, 0, 0)); out[5] = hidden(5, Q(-60, 0, 0));
  // tail flukes: flat, spanning z, at the tail tip
  const tt = Q(-92, 0, 0);
  out[6] = part(6, [[tt[0] - 4, tt[1], tt[2] - 26], [tt[0] - 2, tt[1], tt[2] - 10], [tt[0] + 2, tt[1], tt[2]], [tt[0] - 2, tt[1], tt[2] + 10], [tt[0] - 4, tt[1], tt[2] + 26]], (t) => bump(t, [[0, 4], [0.3, 11], [0.5, 9], [0.7, 11], [1, 4]]), () => 1.6, M.DOL_FIN, [0, 1, 0]);
  // dorsal fin (extra part 8)
  const d0 = Q(6, 17, 0);
  out[8] = part(8, [d0, [d0[0] - 6, d0[1] + 9, 0], [d0[0] - 14, d0[1] + 15, 0]], (t) => bump(t, [[0, 10], [0.6, 6], [1, 1.5]]), () => 1.4, M.DOL_FIN, [1, 0, 0]);
  for (let i = 9; i < NPART; i++) out[i] = hidden(i, Q(0, 0, 0));
  return out;
};

// Octopus. Arms in parts 2,3,4,5,8,9,10,11. `ph` wave phase, `spread` (0 bunched … 1 splayed), `squeeze` 0..1 narrows
// everything through a gap at x=gapX, `mantleTilt` deg.
export type OctoPose = { ph?: number; spread?: number; crawl?: number; squeeze?: number; mantleTilt?: number; lift?: number };
export const ARM_SLOTS = [2, 3, 4, 5, 8, 9, 10, 11];
export const octopus = (p: OctoPose = {}): Form => {
  const ph = p.ph ?? 0, spread = p.spread ?? 0.7, sq = p.squeeze ?? 0, lift = p.lift ?? 0;
  const base: V3 = [0, 14 + lift, 0];
  const out: Form = [];
  const mt = p.mantleTilt ?? 25;
  const top = rotZ([base[0], base[1] + 40, 0], mt, base);
  out[0] = part(0, [base, L(base, top, 0.5), top], (t) => bump(t, [[0, 13], [0.4, 21], [0.8, 19], [0.95, 11], [1, 1]]) * (1 - sq * 0.55), (t) => bump(t, [[0, 13], [0.4, 20], [0.8, 18], [0.95, 10], [1, 1]]) * (1 - sq * 0.55), M.OCT);
  // head/eyes ring just above the arm crown
  out[1] = part(1, [[base[0] + 2, base[1] - 4, 0], [base[0] + 4, base[1] + 4, 0], [base[0] + 3, base[1] + 10, 0]], (t) => bump(t, [[0, 10], [0.5, 12], [1, 9]]) * (1 - sq * 0.5), (t) => bump(t, [[0, 10], [0.5, 12], [1, 9]]) * (1 - sq * 0.5), M.OCT);
  ARM_SLOTS.forEach((slot, i) => {
    const a0 = (i / 8) * Math.PI * 2 + 0.2;
    const len = 78 * (1 - sq * 0.1);
    const pts: V3[] = [];
    for (let k = 0; k < 8; k++) {
      const s = k / 7;
      const curl = Math.sin(ph * 1.3 + i * 0.9 - s * 3) * 0.35 + (s * s) * 1.2 * (0.6 + 0.4 * Math.sin(ph + i));
      const a = a0 + curl * 0.5 * s;
      const r = 8 + s * len * lerp(0.35, 1, spread);
      const crawl = (p.crawl ?? 0) * Math.sin(ph * 2 + i * 1.7) * 8 * s;
      const x = Math.cos(a) * r * (1 - sq * 0.7) + crawl, z = Math.sin(a) * r * (1 - sq * 0.85);
      const y = Math.max(1.5, base[1] - 10 - s * 14 + Math.max(0, Math.sin(ph * 2 + i + s * 4)) * 10 * s + s * s * Math.max(0, Math.sin(ph + i * 2)) * 18);
      pts.push([x, y, z]);
    }
    out[slot] = part(slot, pts, (t) => lerp(7.5, 0.6, Math.pow(t, 0.7)) * (1 - sq * 0.4), (t) => lerp(6.5, 0.5, Math.pow(t, 0.7)) * (1 - sq * 0.4), M.OCT_ARM);
  });
  out[6] = hidden(6, base); out[7] = hidden(7, base);
  for (const i of [12, 13]) out[i] = hidden(i, base);
  return out;
};
export const formOf = (name: FormName, pose: any = {}): Form => (name === "human" ? human(pose) : name === "eagle" ? eagle(pose) : name === "cheetah" ? cheetah(pose) : name === "dolphin" ? dolphin(pose) : octopus(pose));

/* ======================= the morph ======================= */
// Order in which parts change (0 first). Within a part the tip changes before the root (fingertips first).
const ORDER = [0.55, 0.42, 0.05, 0.05, 0.62, 0.62, 0.5, 0.38, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3];
export const partWeight = (t: number, i: number, k: number, n: number, span = 0.38) => {
  const tipFirst = 1 - k / Math.max(1, n - 1);
  const start = ORDER[i] * (1 - span) * 0.9 + (1 - tipFirst) * 0.08;
  return sm((t - start) / span);
};
export type Morphed = { parts: { pts: V3[]; rx: number[]; ry: number[]; w: number[]; matA: M; matB: M; up?: V3 }[] };
export const morph = (A: Form, B: Form, t: number): Morphed => ({
  parts: A.map((pa, i) => {
    const pb = B[i], n = RINGS[i];
    const w = Array.from({ length: n }, (_, k) => (t <= 0 ? 0 : t >= 1 ? 1 : partWeight(t, i, k, n)));
    // during the change the cross-sections pass through a slightly fuller, rounder state (no pinching through zero)
    return {
      pts: pa.pts.map((q, k) => L(q, pb.pts[k], w[k])),
      rx: pa.rx.map((r, k) => { const v = lerp(r, pb.rx[k], w[k]); const mid = Math.sin(w[k] * Math.PI) * 0.12 * Math.max(r, pb.rx[k]); return v + (pa.mat === M.HIDE || pb.mat === M.HIDE ? 0 : mid); }),
      ry: pa.ry.map((r, k) => lerp(r, pb.ry[k], w[k])),
      w, matA: pa.mat === M.HIDE ? pb.mat : pa.mat, matB: pb.mat === M.HIDE ? pa.mat : pb.mat, up: pb.up ?? pa.up,
    };
  }),
});
export const still = (A: Form): Morphed => morph(A, A, 0);

/* ======================= mesh ======================= */
// elliptical tube; uv = (around 0..1, along 0..1); per-face colour slot stores the morph weight
const etube = (pts: V3[], rx: number[], ry: number[], w: number[], segs: number, upHint?: V3): Mesh | null => {
  if (Math.max(...rx) < 0.05) return null;
  const m = new MB();
  const n = pts.length, stride = segs + 1;
  let up: V3 = upHint ?? [0, 1, 0];
  for (let k = 0; k < n; k++) {
    const a = pts[Math.max(0, k - 1)], b = pts[Math.min(n - 1, k + 1)];
    let tg: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    if (Math.hypot(tg[0], tg[1], tg[2]) < 1e-5) tg = [1, 0, 0];
    tg = norm(tg);
    let u = upHint ?? up;
    let d = u[0] * tg[0] + u[1] * tg[1] + u[2] * tg[2];
    if (Math.abs(d) > 0.97) { u = Math.abs(tg[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; d = u[0] * tg[0] + u[1] * tg[1] + u[2] * tg[2]; }
    up = norm([u[0] - d * tg[0], u[1] - d * tg[1], u[2] - d * tg[2]]);
    const side: V3 = [tg[1] * up[2] - tg[2] * up[1], tg[2] * up[0] - tg[0] * up[2], tg[0] * up[1] - tg[1] * up[0]];
    const A = Math.max(0.01, rx[k]), B = Math.max(0.01, ry[k]);
    for (let j = 0; j <= segs; j++) {
      const ang = (j / segs) * Math.PI * 2, c = Math.cos(ang), s = Math.sin(ang);
      // ry along `up` (thickness), rx along `side` (width)
      const px = pts[k][0] + up[0] * c * B + side[0] * s * A, py = pts[k][1] + up[1] * c * B + side[1] * s * A, pz = pts[k][2] + up[2] * c * B + side[2] * s * A;
      const nx = up[0] * c / B + side[0] * s / A, ny = up[1] * c / B + side[1] * s / A, nz = up[2] * c / B + side[2] * s / A;
      const nl = Math.hypot(nx, ny, nz) || 1;
      m.v(px, py, pz, nx / nl, ny / nl, nz / nl, j / segs, k / (n - 1));
    }
  }
  for (let k = 0; k < n - 1; k++) {
    const wf = (w[k] + w[k + 1]) / 2;
    m.col = [wf, 0, 0];
    for (let j = 0; j < segs; j++) { const a = k * stride + j; m.quad(a, a + 1, a + stride + 1, a + stride); }
  }
  // caps
  for (const [k, sgn] of [[0, -1], [n - 1, 1]] as [number, number][]) {
    const a = pts[Math.max(0, k - 1)], b = pts[Math.min(n - 1, k + 1)];
    let tg: V3 = [(b[0] - a[0]) * sgn, (b[1] - a[1]) * sgn, (b[2] - a[2]) * sgn];
    if (Math.hypot(tg[0], tg[1], tg[2]) < 1e-5) tg = [sgn, 0, 0];
    tg = norm(tg);
    const c = m.v(pts[k][0], pts[k][1], pts[k][2], tg[0], tg[1], tg[2], 0, k / (n - 1));
    const first = m.p.length / 3;
    for (let j = 0; j <= segs; j++) { const q = (k * stride + j) * 3; m.v(m.p[q], m.p[q + 1], m.p[q + 2], tg[0], tg[1], tg[2], j / segs, k / (n - 1)); }
    m.col = [w[k], 0, 0];
    for (let j = 0; j < segs; j++) sgn > 0 ? m.tri(c, first + j, first + j + 1) : m.tri(c, first + j + 1, first + j);
  }
  return m.build();
};

/* ======================= shading (custom style 91: documentary materials) ======================= */
export type Light = { sun: V3; sunCol: V3; sky: V3; ground: V3; rim: V3; rimDir: V3; exposure?: number; fog?: V3; fogK?: number; under?: number };
export const LIGHTS: Record<string, Light> = {
  golden: { sun: norm([-0.5, 0.55, 0.65]), sunCol: [1.6, 1.25, 0.85], sky: [0.42, 0.5, 0.62], ground: [0.3, 0.24, 0.18], rim: [1.4, 0.95, 0.55], rimDir: norm([0.6, 0.3, -0.75]) },
  day: { sun: norm([-0.4, 0.8, 0.45]), sunCol: [1.55, 1.45, 1.3], sky: [0.45, 0.55, 0.7], ground: [0.32, 0.3, 0.22], rim: [0.9, 0.9, 0.85], rimDir: norm([0.5, 0.4, -0.75]) },
  savanna: { sun: norm([-0.55, 0.7, 0.45]), sunCol: [1.7, 1.45, 1.05], sky: [0.5, 0.52, 0.55], ground: [0.45, 0.36, 0.2], rim: [1.1, 0.9, 0.6], rimDir: norm([0.6, 0.35, -0.7]) },
  sea: { sun: norm([-0.2, 0.95, 0.25]), sunCol: [0.75, 1.05, 1.15], sky: [0.12, 0.35, 0.48], ground: [0.04, 0.12, 0.16], rim: [0.5, 0.9, 1.0], rimDir: norm([0.3, 0.7, -0.6]), fog: [0.03, 0.2, 0.3], fogK: 0.0007, under: 1 },
  pool: { sun: norm([-0.3, 0.9, 0.3]), sunCol: [1.1, 1.15, 1.05], sky: [0.25, 0.42, 0.45], ground: [0.18, 0.2, 0.16], rim: [0.6, 0.85, 0.8], rimDir: norm([0.4, 0.6, -0.7]), under: 0.5 },
  sunset: { sun: norm([0.7, 0.18, -0.7]), sunCol: [1.9, 1.05, 0.5], sky: [0.35, 0.3, 0.42], ground: [0.22, 0.15, 0.12], rim: [2.2, 1.2, 0.55], rimDir: norm([0.75, 0.2, -0.65]) },
};
const fract = (x: number) => x - Math.floor(x);
const cell = (u: number, v: number, su: number, sv: number, seed: number) => {
  // distance to the nearest jittered feature point (for spots / rosettes)
  const x = u * su, y = v * sv, ix = Math.floor(x), iy = Math.floor(y);
  let best = 9;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const cx = ix + dx, cy = iy + dy;
    const px = cx + h3(cx, cy, seed), py = cy + h3(cx, cy, seed + 7);
    const ddx = x - px, ddy = y - py;
    const d = ddx * ddx + ddy * ddy;
    if (d < best) best = d;
  }
  return Math.sqrt(best);
};
export type Tex = { col: V3; sheen: number; spec: number; rough: number };
// base colour & surface for material m at (u around, v along), world normal y (ny), part index, extra params
export const texture = (m: M, u: number, v: number, ny: number, pi: number, opt: { camo?: number; camoCol?: V3; hue?: number }): Tex => {
  switch (m) {
    case M.JACKET: case M.SLEEVE: {
      if (m === M.SLEEVE && v > 0.8) return { col: [0.62, 0.38, 0.25], sheen: 0.1, spec: 0.15, rough: 0.6 }; // hand
      const seam = Math.abs(fract(u * 2) - 0.5) < 0.02 ? 0.7 : 1;
      return { col: [0.08 * seam, 0.16 * seam, 0.1 * seam], sheen: 0.25, spec: 0.08, rough: 0.8 };
    }
    case M.HEAD: {
      const hair = v > 0.62 && (ny > -0.1 || v > 0.86 || u > 0.35 && u < 0.65) ? 1 : 0;
      return hair ? { col: [0.12, 0.07, 0.04], sheen: 0.6, spec: 0.3, rough: 0.4 } : { col: [0.62, 0.38, 0.25], sheen: 0.15, spec: 0.2, rough: 0.55 };
    }
    case M.TROUSERS: return v > 0.86 ? { col: [0.05, 0.05, 0.06], sheen: 0.1, spec: 0.3, rough: 0.4 } : { col: [0.12, 0.12, 0.13], sheen: 0.2, spec: 0.05, rough: 0.9 };
    case M.E_BODY: case M.E_TAIL: {
      // overlapping contour feathers: scalloped rows along the body
      const row = fract(v * (m === M.E_TAIL ? 9 : 22) + Math.abs(Math.sin(u * Math.PI * 14)) * 0.35);
      const edge = row > 0.82 ? 0.55 : 1;
      const tail = m === M.E_TAIL ? (Math.abs(fract(u * 12) - 0.5) < 0.05 ? 0.65 : 1) : 1;
      const k = edge * tail;
      return { col: [0.26 * k, 0.16 * k, 0.08 * k], sheen: 0.5, spec: 0.12, rough: 0.6 };
    }
    case M.E_HEAD: {
      const golden = v > 0.25 ? 1 : 0; // the golden nape
      const streak = 0.85 + 0.15 * Math.sin(u * 60 + v * 20);
      return golden ? { col: [0.62 * streak, 0.42 * streak, 0.16 * streak], sheen: 0.6, spec: 0.15, rough: 0.5 } : { col: [0.3, 0.19, 0.09], sheen: 0.5, spec: 0.1, rough: 0.6 };
    }
    case M.E_WING: {
      // coverts near the leading edge, long flight feathers behind, separated "fingers" toward the tip, pale bar on underside
      const lead = Math.abs(Math.sin(u * Math.PI)); // 0 at one edge, 1 mid
      const quill = Math.abs(fract(v * 26 + (1 - lead) * 0.4) - 0.5) < 0.06 ? 0.55 : 1;
      const tip = v > 0.82 ? 0.55 : 1;
      const under = ny < -0.2 ? 1.25 : 1;
      const k = quill * tip * under;
      return { col: [0.24 * k, 0.15 * k, 0.075 * k], sheen: 0.55, spec: 0.18, rough: 0.5 };
    }
    case M.BEAK: return v < 0.18 ? { col: [0.85, 0.66, 0.12], sheen: 0.2, spec: 0.5, rough: 0.3 } : { col: [0.22, 0.2, 0.2], sheen: 0.2, spec: 0.7, rough: 0.2 };
    case M.TALON: return v < 0.72 ? { col: [0.32, 0.22, 0.12], sheen: 0.5, spec: 0.1, rough: 0.6 } : { col: [0.86, 0.66, 0.12], sheen: 0.2, spec: 0.35, rough: 0.4 };
    case M.CH_BODY: case M.CH_LEG: case M.CH_HEAD: {
      const belly = ny < -0.35 ? 1 : 0;
      const base: V3 = belly ? [0.8, 0.74, 0.6] : [0.74, 0.54, 0.3];
      const d = cell(u, v, m === M.CH_BODY ? 14 : m === M.CH_HEAD ? 10 : 7, m === M.CH_BODY ? 16 : m === M.CH_HEAD ? 6 : 10, pi * 13 + 3);
      const spot = d < 0.26 ? 0.12 : 1;
      const k = belly ? (d < 0.18 ? 0.3 : 1) : spot;
      const fur = 0.92 + 0.08 * Math.sin(u * 220 + v * 90);
      return { col: [base[0] * k * fur, base[1] * k * fur, base[2] * k * fur], sheen: 0.7, spec: 0.08, rough: 0.8 };
    }
    case M.CH_TAIL: {
      const ring = v > 0.62 && fract(v * 9) < 0.42 ? 0.12 : 1;
      const d = cell(u, v, 6, 10, 77); const spot = v < 0.62 && d < 0.25 ? 0.12 : 1;
      const tip = v > 0.95 ? [0.9, 0.88, 0.82] : null;
      const k = ring * spot;
      return tip ? { col: tip as V3, sheen: 0.6, spec: 0.05, rough: 0.8 } : { col: [0.78 * k, 0.55 * k, 0.26 * k], sheen: 0.7, spec: 0.06, rough: 0.8 };
    }
    case M.DOL: case M.DOL_FIN: {
      // countershading: dark grey back, light belly, soft cape line
      const t = clamp((ny + 0.25) / 0.6);
      const back: V3 = [0.2, 0.25, 0.3], belly: V3 = [0.72, 0.74, 0.76];
      const k = m === M.DOL_FIN ? 0.85 : 1;
      return { col: [lerp(belly[0], back[0], t) * k, lerp(belly[1], back[1], t) * k, lerp(belly[2], back[2], t) * k], sheen: 0.15, spec: 0.85, rough: 0.18 };
    }
    case M.OCT: case M.OCT_ARM: {
      // mottled red-brown with papillae; camouflage blends toward the rock colour and texture
      const mott = 0.75 + 0.25 * Math.sin(u * 30 + Math.sin(v * 17) * 3) * Math.sin(v * 23 + u * 9);
      const base: V3 = [0.56 * mott, 0.3 * mott, 0.22 * mott];
      const suck = m === M.OCT_ARM && ny < -0.2 && fract(v * 22) < 0.45 && Math.abs(fract(u * 2 + 0.25) - 0.5) < 0.18 ? 1 : 0;
      const cam = opt.camo ?? 0, cc = opt.camoCol ?? [0.35, 0.34, 0.3];
      const rockN = 0.8 + 0.2 * Math.sin(u * 9 + v * 13 + Math.sin(v * 5) * 2) * Math.sin(v * 7 - u * 4);
      const c: V3 = suck ? [0.9, 0.75, 0.7] : [lerp(base[0], cc[0] * rockN, cam), lerp(base[1], cc[1] * rockN, cam), lerp(base[2], cc[2] * rockN, cam)];
      return { col: c, sheen: 0.25, spec: 0.5 * (1 - cam), rough: 0.35 };
    }
    default: return { col: [0.5, 0.5, 0.5], sheen: 0, spec: 0, rough: 1 };
  }
};

/* ======================= render ======================= */
export type Shot = {
  m: Morphed; place?: M34; // world transform of the creature
  cam: { target: V3; elev: number; yaw: number; dist: number; scale?: number; shiftX?: number; shiftY?: number };
  light: Light; camo?: number; camoCol?: V3; frontGlow?: V3; under?: number; wet?: number; extra?: { m: Morphed; place: M34; fade?: number }[];
};
export const camOf = (t: Target, c: Shot["cam"]): Cam => lookCam(t.w, t.h, t.ss, c.target, c.elev, c.yaw, c.dist, c.scale ?? 1, false, c.shiftX ?? 0, c.shiftY ?? 0);
export const camScreen = (c: Shot["cam"], ss = 1, w = 1080, h = 1920): Cam => lookCam(w * ss, h * ss, ss, c.target, c.elev, c.yaw, c.dist, c.scale ?? 1, false, c.shiftX ?? 0, c.shiftY ?? 0);
export const toScreen = (c: Shot["cam"], p: V3, place?: M34) => {
  const P = place ? [place[0] * p[0] + place[1] * p[1] + place[2] * p[2] + place[3], place[4] * p[0] + place[5] * p[1] + place[6] * p[2] + place[7], place[8] * p[0] + place[9] * p[1] + place[10] * p[2] + place[11]] : p;
  const cam = camScreen(c);
  return project(cam, P[0], P[1], P[2]);
};
type ItemX = { mesh: Mesh; m?: M34; mat: number; matA: M; matB: M; pi: number; fade: number };
export const drawShot = (s: Shot, t: Target, ctx: CanvasRenderingContext2D) => {
  const { w, h, fb, g } = t;
  const cam = camOf(t, s.cam);
  const items: ItemX[] = [];
  const addM = (mm: Morphed, place: M34 | undefined, fade: number) => mm.parts.forEach((p, i) => {
    const mesh = etube(p.pts, p.rx, p.ry, p.w, SEGS[i], p.up);
    if (mesh) items.push({ mesh, m: place, mat: 0, matA: p.matA, matB: p.matB, pi: i, fade });
  });
  addM(s.m, s.place, 1);
  (s.extra ?? []).forEach((e) => addM(e.m, e.place, e.fade ?? 1));
  rasterize(g, cam, items as any);
  const { id, tri, nx, ny, nz, px, py, pz, u: gu, v: gv } = g;
  const Lt = s.light;
  const glow = s.frontGlow ?? [1.6, 1.3, 0.8];
  for (let yy = 0; yy < h; yy++)
    for (let xx = 0; xx < w; xx++) {
      const i = yy * w + xx, q = i * 3, idv = id[i];
      if (!idv) { fb[q] = 0; fb[q + 1] = 0; fb[q + 2] = 0; continue; }
      const it = items[idv - 1];
      let Nx = nx[i], Ny = ny[i], Nz = nz[i];
      const il = 1 / (Math.hypot(Nx, Ny, Nz) || 1); Nx *= il; Ny *= il; Nz *= il;
      const col = it.mesh.col as Float32Array; const wv = col ? col[tri[i] * 3] : 0;
      const U = gu[i], V = gv[i];
      const opt = { camo: s.camo, camoCol: s.camoCol };
      const ta = texture(it.matA, U, V, Ny, it.pi, opt), tb = texture(it.matB, U, V, Ny, it.pi, opt);
      const wb = it.matA === it.matB ? 0 : wv;
      const c0 = lerp(ta.col[0], tb.col[0], wb), c1 = lerp(ta.col[1], tb.col[1], wb), c2 = lerp(ta.col[2], tb.col[2], wb);
      const C: V3 = [Math.pow(c0, 1.9), Math.pow(c1, 1.9), Math.pow(c2, 1.9)]; // sRGB-ish albedo → linear
      const sheen = lerp(ta.sheen, tb.sheen, wb), spec = lerp(ta.spec, tb.spec, wb), rough = lerp(ta.rough, tb.rough, wb);
      // fine fibre noise (fur/feather grain) breaks up flat shading
      const grain = 0.9 + 0.1 * Math.sin(U * 400 + V * 131 + xx * 0.7) * Math.sin(V * 377 - yy * 0.3);
      let Vx = cam.ex - px[i], Vy = cam.ey - py[i], Vz = cam.ez - pz[i]; const vl = 1 / Math.hypot(Vx, Vy, Vz); Vx *= vl; Vy *= vl; Vz *= vl;
      const NL = Nx * Lt.sun[0] + Ny * Lt.sun[1] + Nz * Lt.sun[2];
      const wrap = Math.max(0, (NL + 0.3) / 1.3);
      const NV = Math.max(0, Nx * Vx + Ny * Vy + Nz * Vz);
      const hx = Lt.sun[0] + Vx, hy = Lt.sun[1] + Vy, hz = Lt.sun[2] + Vz, hl = 1 / (Math.hypot(hx, hy, hz) || 1);
      const NH = Math.max(0, (Nx * hx + Ny * hy + Nz * hz) * hl);
      const sp = spec * Math.pow(NH, lerp(120, 8, rough)) * 2.2 * (NL > 0 ? 1 : 0);
      const skyK = 0.5 + 0.5 * Ny, grdK = 0.5 - 0.5 * Ny;
      const RL = Math.max(0, Nx * Lt.rimDir[0] + Ny * Lt.rimDir[1] + Nz * Lt.rimDir[2]);
      const rim = Math.pow(1 - NV, 3) * (0.4 + RL) * (0.6 + sheen);
      const sh = sheen * Math.pow(1 - NV, 2) * 0.35 * wrap;
      for (let c = 0; c < 3; c++) {
        let v = C[c] * grain * (wrap * Lt.sunCol[c] + Lt.sky[c] * skyK * 0.9 + Lt.ground[c] * grdK * 0.7) + sp * Lt.sunCol[c] * 0.5 + rim * Lt.rim[c] * 0.32 + sh * Lt.sunCol[c] * C[c];
        // the transformation front: a warm glowing seam where the anatomy is mid-change
        const front = wv > 0.04 && wv < 0.96 && it.matA !== it.matB ? Math.sin(wv * Math.PI) : 0;
        v += front * front * glow[c] * 0.35 * (0.6 + 0.4 * Math.sin(V * 80 + U * 30));
        if (Lt.fog && Lt.fogK) { const d = 1 / vl; const k = 1 - Math.exp(-d * Lt.fogK); v = v * (1 - k) + Lt.fog[c] * k; }
        fb[q + c] = v * it.fade;
      }
    }
  present(ctx, t, { exposure: Lt.exposure ?? 1.05, tone: "aces", sat: 1.08, vignette: 0 });
  // alpha: background transparent, 1-px soft edge
  const img = t.img!; const d = img.data;
  for (let i = 0; i < w * h; i++) {
    if (!id[i]) { d[i * 4 + 3] = 0; continue; }
    const x = i % w, y = (i / w) | 0;
    const e = (x > 0 && !id[i - 1]) || (x < w - 1 && !id[i + 1]) || (y > 0 && !id[i - w]) || (y < h - 1 && !id[i + w]);
    d[i * 4 + 3] = e ? 150 : 255;
  }
  ctx.clearRect(0, 0, w, h);
  ctx.putImageData(img, 0, 0);
};
export const placeAt = (x: number, y: number, z: number, yaw = 0, roll = 0, scale = 1): M34 => {
  const S: M34 = [scale, 0, 0, 0, 0, scale, 0, 0, 0, 0, scale, 0];
  return mul(T(x, y, z), mul(RY(yaw), mul(RZ(roll), S)));
};
export { lerp, clamp, sm };
void fbm3;
// scale a form about the origin, then move it (radii scale too)
export const xform = (F: Form, s: number, dx = 0, dy = 0, dz = 0): Form => F.map((p) => ({ ...p, pts: p.pts.map((q) => [q[0] * s + dx, q[1] * s + dy, q[2] * s + dz] as V3), rx: p.rx.map((r) => r * s), ry: p.ry.map((r) => r * s) }));
// mirror a form so it faces −x
export const faceLeft = (F: Form): Form => F.map((p) => ({ ...p, pts: p.pts.map((q) => [-q[0], q[1], -q[2]] as V3) }));
// lowest point of the given parts (feet / paws), for standing a form on the ground
export const lowest = (F: Form, parts = [4, 5]) => Math.min(...parts.flatMap((i) => F[i].pts.map((q, k) => q[1] - F[i].ry[k])));
export const onGround = (F: Form, parts = [4, 5]) => { const y = lowest(F, parts); return xform(F, 1, 0, -y, 0); };
