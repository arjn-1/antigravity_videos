// Ep.34 characters in the Style-21 80s cel treatment with Style-16 boiling ink: Adrian and Dr. Nia.
// Fixed face structures (same in every shot), hard two-tone cel shading, ink outlines, glossy anime eyes,
// six+ blended expressions, blinking, eye movement, breathing, three views (front, three-quarter, profile).
// Also Adrian's hand (finger curl, fingertip regrowth, scar) and his arm, posable.
import React from "react";
import { INK } from "../styles/ep41/kit";

export type Expr = "neutral" | "surprised" | "excited" | "fearful" | "confused" | "exhausted" | "serious" | "smile" | "happy" | "shocked" | "worried" | "amazed" | "frightened" | "determined" | "lonely" | "curious";
type EP = { bIn: number; bOut: number; lidU: number; lidL: number; mW: number; mOpen: number; mCurve: number; jaw: number; pupil: number };
const E: Record<Expr, EP> = {
  neutral:   { bIn: 0, bOut: 0, lidU: 0.85, lidL: 0.1, mW: 1, mOpen: 0, mCurve: 0.1, jaw: 0, pupil: 1 },
  surprised: { bIn: -26, bOut: -22, lidU: 1.15, lidL: 0, mW: 0.8, mOpen: 0.75, mCurve: 0, jaw: 16, pupil: 0.75 },
  excited:   { bIn: -12, bOut: -14, lidU: 1.0, lidL: 0.25, mW: 1.25, mOpen: 0.55, mCurve: 1, jaw: 8, pupil: 1.15 },
  fearful:   { bIn: -24, bOut: -2, lidU: 1.12, lidL: 0.05, mW: 1.05, mOpen: 0.4, mCurve: -0.6, jaw: 8, pupil: 0.65 },
  confused:  { bIn: 8, bOut: -14, lidU: 0.8, lidL: 0.2, mW: 0.9, mOpen: 0.06, mCurve: -0.3, jaw: 0, pupil: 1 },
  exhausted: { bIn: -10, bOut: 10, lidU: 0.48, lidL: 0.15, mW: 0.95, mOpen: 0.22, mCurve: -0.45, jaw: 6, pupil: 0.9 },
  serious:   { bIn: 10, bOut: 2, lidU: 0.74, lidL: 0.25, mW: 0.95, mOpen: 0, mCurve: -0.1, jaw: 0, pupil: 1 },
  smile:     { bIn: -4, bOut: -4, lidU: 0.86, lidL: 0.3, mW: 1.15, mOpen: 0.12, mCurve: 0.9, jaw: 2, pupil: 1.05 },
  happy:     { bIn: -6, bOut: -6, lidU: 0.84, lidL: 0.35, mW: 1.2, mOpen: 0.35, mCurve: 1, jaw: 4, pupil: 1.05 },
  shocked:   { bIn: -30, bOut: -26, lidU: 1.22, lidL: 0, mW: 0.85, mOpen: 0.95, mCurve: -0.1, jaw: 22, pupil: 0.6 },
  curious:   { bIn: -12, bOut: 14, lidU: 1.0, lidL: 0.15, mW: 0.9, mOpen: 0.05, mCurve: 0.25, jaw: 2, pupil: 1.05 },
  lonely:    { bIn: -16, bOut: 8, lidU: 0.7, lidL: 0.25, mW: 0.85, mOpen: 0, mCurve: -0.45, jaw: 0, pupil: 1 },
  amazed:    { bIn: -20, bOut: -18, lidU: 1.08, lidL: 0.1, mW: 1.05, mOpen: 0.45, mCurve: 0.5, jaw: 10, pupil: 1.2 },
  frightened:{ bIn: -28, bOut: -6, lidU: 1.18, lidL: 0, mW: 1.1, mOpen: 0.55, mCurve: -0.7, jaw: 12, pupil: 0.55 },
  determined:{ bIn: 14, bOut: 0, lidU: 0.78, lidL: 0.3, mW: 0.9, mOpen: 0, mCurve: 0.15, jaw: 0, pupil: 1 },
  worried:   { bIn: -18, bOut: 6, lidU: 0.85, lidL: 0.15, mW: 0.9, mOpen: 0.04, mCurve: -0.5, jaw: 0, pupil: 0.95 },
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mixE = (a: EP, b: EP, t: number): EP => Object.fromEntries(Object.keys(a).map((k) => [k, lerp((a as any)[k], (b as any)[k], t)])) as EP;

type LK = { skin: string; skinS: string; skinH: string; hair: string; hairS: string; hairH: string; iris: string; irisH: string; brow: string; lip: string; jacket: string; jacketS: string; jacketH: string; tee: string; fem?: boolean; stubble?: number; old?: number; pants?: string; shoe?: string; sole?: string };
export const LOOK: Record<"julian" | "leila" | "elder" | "cyclist" | "kid" | "athlete" | "medic" | "runner" | "patient", LK> = {
  julian: { skin: "#c08a64", skinS: "#8a583c", skinH: "#e4b28c", hair: "#3c2616", hairS: "#1e120a", hairH: "#6e4c2c", iris: "#7a5a2a", irisH: "#bc964e", brow: "#24160c", lip: "#a05c46", jacket: "#1e2a44", jacketS: "#121a2c", jacketH: "#3a4a6c", tee: "#b8bcc2", stubble: 1, pants: "#3a3c42", shoe: "#f2f2ee", sole: "#1a1a1c" },
  leila: { skin: "#c99470", skinS: "#96624a", skinH: "#eebc98", hair: "#36200f", hairS: "#1a0e06", hairH: "#664228", iris: "#3e220e", irisH: "#8e5a2e", brow: "#22140a", lip: "#b05a58", jacket: "#7e98b4", jacketS: "#5a7088", jacketH: "#a6bcd2", tee: "#efe6d2", fem: true, pants: "#22232a", shoe: "#f3f1ea", sole: "#c9c4b6" },
  elder: { skin: "#d2a282", skinS: "#a07254", skinH: "#f0c8a8", hair: "#c8c8c6", hairS: "#8e8e8c", hairH: "#ececea", iris: "#5a4632", irisH: "#9a8466", brow: "#b0b0ae", lip: "#a06a5a", jacket: "#6a4a30", jacketS: "#4a321e", jacketH: "#8e6a4a", tee: "#e6e2d6", old: 1, pants: "#2a2a30", shoe: "#3a2a1e", sole: "#1a120c" },
  cyclist: { skin: "#a87050", skinS: "#784a32", skinH: "#cc9474", hair: "#1a1410", hairS: "#0a0806", hairH: "#3a2e24", iris: "#3a200e", irisH: "#8e5a2e", brow: "#1a1008", lip: "#8c4e3c", jacket: "#d85a2a", jacketS: "#a8401a", jacketH: "#f08050", tee: "#2a2a30" },
  kid: { skin: "#d6a07a", skinS: "#a87052", skinH: "#f4c8a4", hair: "#4a2c16", hairS: "#28160a", hairH: "#7a5432", iris: "#4a2c14", irisH: "#a87240", brow: "#3a2210", lip: "#c06a64", jacket: "#e8b83a", jacketS: "#b88a1e", jacketH: "#f8d878", tee: "#e85a6a", fem: true },
  athlete: { skin: "#7a4e36", skinS: "#5a3422", skinH: "#a06e52", hair: "#141010", hairS: "#060404", hairH: "#2e2420", iris: "#2a160a", irisH: "#6a4224", brow: "#100a06", lip: "#6a3a2c", jacket: "#2a8a5a", jacketS: "#1a6040", jacketH: "#4ab07a", tee: "#e8e8e8" },
  runner: { skin: "#b07a58", skinS: "#80523a", skinH: "#d6a07e", hair: "#1e1410", hairS: "#0c0806", hairH: "#4a3426", iris: "#3a2210", irisH: "#7a4e2a", brow: "#1a100a", lip: "#9a5048", jacket: "#9a4aa8", jacketS: "#6e3080", jacketH: "#c27ad0", tee: "#f0f0f0", fem: true },
  patient: { skin: "#d8b49a", skinS: "#a8846a", skinH: "#f4d4bc", hair: "#7a7a78", hairS: "#4a4a48", hairH: "#a8a8a6", iris: "#4a3a2a", irisH: "#8a7a5a", brow: "#6a6a68", lip: "#a07468", jacket: "#9ec4d8", jacketS: "#7aa0b4", jacketH: "#c4e0ee", tee: "#9ec4d8", fem: true, old: 1 },
  medic: { skin: "#e0b090", skinS: "#b07e60", skinH: "#f8d4b8", hair: "#a8743a", hairS: "#6a4620", hairH: "#d4a462", iris: "#2e5a6a", irisH: "#6a9aaa", brow: "#7a5428", lip: "#b8625e", jacket: "#3a8a9a", jacketS: "#26626e", jacketH: "#62b2c2", tee: "#3a8a9a", fem: true },
};
export const blinkAt = (f: number, seed = 0) => {
  const period = 96 + (seed % 3) * 21;
  const p = (f + seed * 37) % period;
  return p < 3 ? p / 3 : p < 7 ? 1 - (p - 3) / 4 : 0;
};
const L0 = INK;
const lineSt = (w = 4.5) => ({ stroke: L0, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

export type FaceProps = {
  who: keyof typeof LOOK; f: number; x: number; y: number; s?: number;
  expr?: Expr; expr2?: Expr; mix?: number; look?: [number, number]; blink?: number;
  turn?: number; // 0 front … 1 three-quarter (to his left / screen right)
  tilt?: number; sweat?: number; glow?: number; talk?: number; id?: string; boil?: boolean; light?: string; // rim light colour
};

/* ---------------- front / three-quarter ---------------- */
export const CelFace: React.FC<FaceProps> = (p) => {
  const Lk = LOOK[p.who];
  const id = p.id ?? `cf-${p.who}`;
  const isA = !Lk.fem;
  const ex = mixE(E[p.expr ?? "neutral"], E[p.expr2 ?? p.expr ?? "neutral"], p.mix ?? 0);
  const bl = Math.max(p.blink ?? 0, blinkAt(p.f, isA ? 1 : 2));
  const turn = p.turn ?? 0;
  const tx = turn * 40;
  const breathe = Math.sin(p.f * 0.09) * 2.2;
  const lx = (p.look?.[0] ?? 0) * 9 + turn * 6, ly = (p.look?.[1] ?? 0) * 6;
  const open = Math.max(0, ex.lidU * (1 - bl));
  const talk = p.talk ? Math.max(0, Math.sin(p.f * 0.9)) * p.talk : 0;
  const mOpen = Math.min(1.2, ex.mOpen + talk * 0.4);
  const jaw = ex.jaw * 0.6 + talk * 4;
  // jaw/cheek silhouette; with turn the far cheek tucks in and the near one widens
  const nL = 150 - turn * 34, nR = 150 + turn * 6;
  const head = isA
    ? `M${-nL},-110 C${-nL - 6},-20 ${-nL + 4},50 ${-nL + 28},115 C${-nL + 58},175 ${-48 + tx * 0.6},${212 + jaw} ${6 + tx * 0.7},${218 + jaw} C${58 + tx * 0.6},${212 + jaw} ${nR - 34},178 ${nR - 14},118 C${nR + 4},50 ${nR + 6},-20 ${nR},-110 C${nR - 12},-224 ${-nL + 12},-224 ${-nL},-110 Z`
    : `M${-nL + 8},-112 C${-nL},-20 ${-nL + 10},50 ${-nL + 32},112 C${-nL + 60},168 ${-42 + tx * 0.6},${200 + jaw} ${4 + tx * 0.7},${206 + jaw} C${50 + tx * 0.6},${200 + jaw} ${nR - 36},170 ${nR - 18},114 C${nR - 2},50 ${nR - 4},-20 ${nR - 8},-112 C${nR - 18},-218 ${-nL + 18},-218 ${-nL + 8},-112 Z`;
  const eye = (cx: number, side: number, far: boolean) => {
    const w = (isA ? 44 : 48) * (far ? 1 - turn * 0.28 : 1 + turn * 0.06);
    const hgt = (isA ? 22 : 26) * Math.max(0.05, open);
    const cy = -28;
    const top = cy - hgt, bot = cy + 16 - ex.lidL * 7;
    const almond = `M${cx - w},${cy + 3} Q${cx - w * 0.35},${top - 8} ${cx + w * 0.15},${top} Q${cx + w * 0.75},${top + 3} ${cx + w},${cy + 1} Q${cx + w * 0.5},${bot + 6} ${cx},${bot + 4} Q${cx - w * 0.6},${bot + 2} ${cx - w},${cy + 3} Z`;
    const ir = (isA ? 19 : 22) * (far ? 1 - turn * 0.2 : 1);
    const icx = cx + lx, icy = cy + 2 + ly;
    const pr = 8.5 * ex.pupil;
    return (
      <g key={side}>
        <clipPath id={`${id}-e${side}`}><path d={almond} /></clipPath>
        <path d={almond} fill="#fbf6ef" />
        <g clipPath={`url(#${id}-e${side})`}>
          <rect x={cx - w} y={top - 10} width={w * 2} height={16} fill="#c9b8b0" />
          <circle cx={icx} cy={icy} r={ir} fill={Lk.iris} />
          <path d={`M${icx - ir},${icy + 2} A${ir},${ir} 0 0,0 ${icx + ir},${icy + 2} Z`} fill={Lk.irisH} opacity={0.85} />
          <circle cx={icx} cy={icy} r={pr} fill="#07040a" />
          {p.glow ? <circle cx={icx} cy={icy} r={ir} fill="#bfe8ff" opacity={p.glow * 0.7} /> : null}
          <ellipse cx={icx - ir * 0.38} cy={icy - ir * 0.42} rx={ir * 0.32} ry={ir * 0.24} fill="#fff" />
          <circle cx={icx + ir * 0.4} cy={icy + ir * 0.35} r={ir * 0.12} fill="#fff" opacity={0.85} />
        </g>
        <path d={`M${cx - w},${cy + 3} Q${cx - w * 0.35},${top - 8} ${cx + w * 0.15},${top} Q${cx + w * 0.75},${top + 3} ${cx + w + 4},${cy}`} fill="none" stroke={L0} strokeWidth={isA ? 6 : 8} strokeLinecap="round" />
        {!isA ? <path d={`M${cx + side * w * 0.86},${top + 3} l${side * 12},-6`} stroke={L0} strokeWidth={4} strokeLinecap="round" /> : null}
        <path d={`M${cx - w * 0.6},${top - 11 - open * 3} Q${cx},${top - 17 - open * 4} ${cx + w * 0.62},${top - 9 - open * 3}`} fill="none" stroke={Lk.skinS} strokeWidth={3} opacity={0.6} strokeLinecap="round" />
        <path d={`M${cx - w * 0.75},${bot + 3} Q${cx},${bot + 10} ${cx + w * 0.7},${cy + 6}`} fill="none" stroke={L0} strokeWidth={2.2} opacity={0.55} />
        {open < 0.2 ? <path d={`M${cx - w},${cy + 3} Q${cx},${cy + 12} ${cx + w},${cy + 1}`} fill="none" stroke={L0} strokeWidth={5} strokeLinecap="round" /> : null}
      </g>
    );
  };
  const brow = (cx: number, side: number, far: boolean) => {
    const sc = far ? 1 - turn * 0.25 : 1;
    const yIn = -80 + ex.bIn * 1.3, yOut = -86 + ex.bOut * 1.2;
    const inner = cx - side * 46 * sc, outer = cx + side * 52 * sc;
    const mid = (yIn + yOut) / 2 - 12;
    const th = isA ? 11 : 7;
    return <path key={side} d={`M${inner},${yIn + 3} Q${cx},${mid - 4} ${outer},${yOut + 6} Q${cx},${mid + th} ${inner},${yIn + th + 3} Z`} fill={Lk.brow} />;
  };
  const mW = 56 * ex.mW, my = 120 + ex.jaw * 0.3, curve = ex.mCurve * 13, open2 = mOpen * 28;
  const mx = tx * 1.05;
  const mTop = `M${-mW + mx},${my - curve * 0.4} Q${-mW * 0.4 + mx},${my - 8 - open2 * 0.2} ${mx},${my - 5 - open2 * 0.25} Q${mW * 0.4 + mx},${my - 8 - open2 * 0.2} ${mW + mx},${my - curve * 0.4}`;
  const mBot = `Q${mW * 0.5 + mx},${my + 12 + open2 + curve * 0.4} ${mx},${my + 14 + open2 + curve * 0.6} Q${-mW * 0.5 + mx},${my + 12 + open2 + curve * 0.4} ${-mW + mx},${my - curve * 0.4}`;
  const eyeL = -64 + tx * 0.75, eyeR = 64 + tx * 1.15;
  const rim = p.light;
  return (
    <g filter={p.boil ? "url(#us-i)" : undefined}><g transform={`translate(${p.x} ${p.y + breathe}) scale(${p.s ?? 1}) rotate(${p.tilt ?? 0})`}>
      <defs><clipPath id={`${id}-h`}><path d={head} /></clipPath></defs>
      {/* hair behind */}
      {isA
        ? <path d={`M${-nL - 18},-120 C${-nL - 40},-40 ${-nL - 30},40 ${-nL - 6},70 L${nR + 8},70 C${nR + 30},40 ${nR + 40},-40 ${nR + 18},-120 Z`} fill={Lk.hairS} {...lineSt()} />
        : <path d={`M${-nL - 26},-120 C${-nL - 56},0 ${-nL - 30},90 ${-nL - 56},170 C${-nL - 70},220 ${-nL - 40},236 ${-nL - 50},250 C${-nL - 20},262 ${-nL},244 ${-nL + 20},250 L${nR - 20},250 C${nR},244 ${nR + 20},262 ${nR + 50},250 C${nR + 40},236 ${nR + 70},220 ${nR + 56},170 C${nR + 30},90 ${nR + 56},0 ${nR + 26},-120 Z`} fill={Lk.hairS} {...lineSt()} />}
      {/* neck + clothes */}
      <path d="M-66,150 L-74,300 L74,300 L66,150 Z" fill={Lk.skin} {...lineSt()} />
      <path d="M-68,170 Q0,236 68,170 L72,232 Q0,262 -72,232 Z" fill={Lk.skinS} />
      <path d="M-330,520 C-320,360 -200,300 -96,280 Q0,310 96,280 C200,300 320,360 330,520 Z" fill={Lk.tee} {...lineSt()} />
      <path d="M-330,520 C-320,360 -220,296 -116,276 L-56,336 L-90,520 Z" fill={Lk.jacket} {...lineSt()} />
      <path d="M330,520 C320,360 220,296 116,276 L56,336 L90,520 Z" fill={Lk.jacket} {...lineSt()} />
      <path d="M-330,516 L-330,1100 L330,1100 L330,516 Z" fill={Lk.tee} />
      <path d="M-330,516 L-330,1100 L-60,1100 L-90,516 Z" fill={Lk.jacket} {...lineSt()} />
      <path d="M330,516 L330,1100 L60,1100 L90,516 Z" fill={Lk.jacket} {...lineSt()} />
      <path d="M-330,516 L-330,1100 L-200,1100 L-180,516 Z" fill={Lk.jacketS} />
      <path d="M-330,520 C-320,400 -270,340 -200,310 L-180,520 Z" fill={Lk.jacketS} />
      <path d="M-116,276 L-56,336 L-80,370 L-140,300 Z" fill={Lk.jacketH} {...lineSt(3.5)} />
      <path d="M116,276 L56,336 L80,370 L140,300 Z" fill={Lk.jacketH} {...lineSt(3.5)} />
      {/* ears */}
      {turn < 0.4 ? <ellipse cx={-nL - 2} cy={2} rx={22} ry={36} fill={Lk.skin} {...lineSt()} /> : null}
      <ellipse cx={nR + 2} cy={2} rx={22} ry={36} fill={Lk.skin} {...lineSt()} />
      {/* head with hard cel shadow (light from upper left), a cheek highlight */}
      <path d={head} fill={Lk.skin} />
      <g clipPath={`url(#${id}-h)`}>
        <path d={`M${40 + tx},-240 C${120 + tx},-120 ${150 + tx},40 ${60 + tx},${240} L260,260 L260,-240 Z`} fill={Lk.skinS} opacity={0.75} />
        <path d={`M${-120 + tx * 0.5},-40 Q${-96 + tx * 0.5},40 ${-70 + tx * 0.6},70 L${-110 + tx * 0.5},70 Q${-136 + tx * 0.5},20 ${-132 + tx * 0.5},-30 Z`} fill={Lk.skinH} opacity={0.7} />
        <path d={`M-160,${150} C-80,${215 + jaw} 80,${215 + jaw} 160,150 L160,260 L-160,260 Z`} fill={Lk.skinS} opacity={0.35} />
        {isA && Lk.stubble ? <g opacity={0.38}>{Array.from({ length: 150 }, (_, i) => { const a = (i * 2.39996) % 6.283, r = 40 + ((i * 37) % 100); return <circle key={i} cx={Math.cos(a) * r * 1.05 + tx * 0.8} cy={150 + Math.abs(Math.sin(a)) * r * 0.55} r={1.6} fill="#2a1a12" />; })}</g> : null}
        {rim ? <path d={`M${-nL - 20},-120 C${-nL - 20},20 ${-nL + 10},120 ${-nL + 40},160`} stroke={rim} strokeWidth={14} fill="none" opacity={0.7} /> : null}
      </g>
      <path d={head} fill="none" {...lineSt(5)} />
      {/* cheekbone hint */}
      <path d={`M${-118 + tx * 0.5},40 Q${-100 + tx * 0.5},70 ${-84 + tx * 0.55},84`} fill="none" stroke={Lk.skinS} strokeWidth={3} opacity={0.7} />
      <path d={`M${112 + tx * 1.1},40 Q${96 + tx * 1.1},70 ${82 + tx * 1.1},84`} fill="none" stroke={Lk.skinS} strokeWidth={3} opacity={0.7} />
      {Lk.old ? <g fill="none" stroke={Lk.skinS} strokeWidth={4} strokeLinecap="round" opacity={0.85}>
        <path d="M-90,-150 Q0,-162 90,-150" /><path d="M-70,-128 Q0,-138 70,-128" />
        <path d={`M${-60 + tx},70 Q${-78 + tx},110 ${-66 + tx},150`} /><path d={`M${60 + tx * 1.4},70 Q${78 + tx * 1.4},110 ${66 + tx * 1.4},150`} />
        <path d={`M${-118 + tx * 0.7},-30 l-22,-8 M${-118 + tx * 0.7},-18 l-24,4 M${122 + tx * 1.1},-30 l22,-8 M${122 + tx * 1.1},-18 l24,4`} />
        <path d={`M${-96 + tx * 0.7},6 Q${-64 + tx * 0.7},18 ${-34 + tx * 0.7},6 M${34 + tx * 1.1},6 Q${64 + tx * 1.1},18 ${96 + tx * 1.1},6`} strokeWidth={3} />
      </g> : null}
      {eye(eyeL, -1, turn > 0)}{eye(eyeR, 1, false)}
      {brow(eyeL, -1, turn > 0)}{brow(eyeR, 1, false)}
      {/* nose: cel shadow wedge + nostril */}
      <path d={`M${tx * 1.25},-28 L${-18 + tx * 1.35},62 L${10 + tx * 1.35},66 Z`} fill={Lk.skinS} opacity={0.6} />
      <path d={`M${-4 + tx * 1.3},-20 C${-8 + tx * 1.3},20 ${-24 + tx * 1.4},46 ${-22 + tx * 1.4},60 C${-12 + tx * 1.4},70 ${12 + tx * 1.4},70 ${24 + tx * 1.4},62`} fill="none" stroke={L0} strokeWidth={3.4} strokeLinecap="round" />
      {/* mouth */}
      {mOpen > 0.06 ? <path d={`${mTop} ${mBot} Z`} fill="#3a1018" stroke={L0} strokeWidth={3} /> : null}
      {mOpen > 0.3 ? <path d={`M${-mW * 0.6 + mx},${my - 4} Q${mx},${my - 1} ${mW * 0.6 + mx},${my - 4} L${mW * 0.55 + mx},${my + 4} Q${mx},${my + 7} ${-mW * 0.55 + mx},${my + 4} Z`} fill="#f7efe8" /> : null}
      <path d={mTop} fill="none" stroke={L0} strokeWidth={4.5} strokeLinecap="round" />
      <path d={`M${-mW * 0.6 + mx},${my + 10 + open2 * 0.9} Q${mx},${my + 18 + open2 + curve * 0.5} ${mW * 0.6 + mx},${my + 10 + open2 * 0.9}`} fill="none" stroke={Lk.lip} strokeWidth={isA ? 5 : 8} strokeLinecap="round" />
      {/* sweat (exhaustion) */}
      {p.sweat ? [[-120, -120], [132, -60], [-96, 20]].map(([sx, sy], i) => (
        <path key={i} d={`M${sx + tx},${sy + ((p.f * 0.6 + i * 20) % 40) * p.sweat!} q-9,16 0,22 q9,-6 0,-22 Z`} fill="#dff4ff" stroke={L0} strokeWidth={2.5} opacity={p.sweat} />
      )) : null}
      {/* hair front: Adrian thick, slightly wavy; Nia shoulder-length with a side part */}
      {isA ? (
        <g>
          <path d={`M${-nL - 16},-80 C${-nL - 30},-200 ${-60},-272 ${20},-262 C${110},-268 ${nR + 34},-196 ${nR + 14},-76 C${nR},-120 ${nR - 30},-150 ${nR - 50},-160 C${nR - 40},-126 ${nR - 56},-104 ${nR - 70},-98 C${nR - 80},-140 ${60},-170 ${24},-176 C${40},-150 ${30},-124 ${14},-112 C${-10},-152 ${-50},-176 ${-86},-164 C${-66},-142 ${-74},-118 ${-86},-104 C${-104},-134 ${-128},-140 ${-146},-132 C${-150},-112 ${-158},-96 ${-nL - 16},-80 Z`} fill={Lk.hair} {...lineSt(5)} />
          <path d="M-96,-222 C-50,-246 30,-246 92,-222 C40,-232 -40,-232 -96,-222 Z" fill={Lk.hairH} />
          <path d="M-70,-196 C-30,-212 20,-212 64,-198" fill="none" stroke={Lk.hairH} strokeWidth={6} strokeLinecap="round" />
          <path d={`M${nR - 50},-160 C${nR - 20},-170 ${nR},-130 ${nR - 4},-100`} fill="none" stroke={Lk.hairS} strokeWidth={5} />
          <path d="M14,-178 C-34,-150 -6,-118 -44,-94 C-4,-100 30,-128 14,-178 Z" fill={Lk.hair} {...lineSt(4)} />
          {/* thick, slightly wavy black hair: soft wave strands */}
          <path d="M-120,-200 C-80,-240 -30,-236 0,-214 C30,-240 90,-236 126,-196" fill="none" stroke={Lk.hairH} strokeWidth={6} strokeLinecap="round" />
          <path d="M-60,-150 C-40,-176 -10,-170 4,-150 C20,-172 50,-170 70,-148" fill="none" stroke={Lk.hairS} strokeWidth={5} strokeLinecap="round" />
          <path d="M-20,-150 C-30,-130 -26,-118 -38,-104" fill="none" stroke={Lk.hairH} strokeWidth={4} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d={`M${-nL - 14},-70 C${-nL - 30},-200 ${-70},-262 ${10},-254 C${110},-258 ${nR + 30},-190 ${nR + 14},-70 C${nR},-130 ${80},-182 ${-10},-190 C${-40},-170 ${-100},-120 ${-nL - 14},-70 Z`} fill={Lk.hair} {...lineSt(5)} />
          <path d={`M${-nL - 14},-70 C${-nL - 30},10 ${-nL - 4},70 ${-nL - 30},130 C${-nL - 48},180 ${-nL - 20},210 ${-nL - 44},240 C${-nL - 10},236 ${-nL + 4},190 ${-nL - 4},150 C${-nL - 8},110 ${-nL + 10},80 ${-nL + 4},40 Z`} fill={Lk.hair} {...lineSt(4)} />
          <path d={`M${nR + 14},-70 C${nR + 30},10 ${nR + 4},70 ${nR + 30},130 C${nR + 48},180 ${nR + 20},210 ${nR + 46},240 C${nR + 10},236 ${nR - 4},190 ${nR + 4},150 C${nR + 8},110 ${nR - 10},80 ${nR - 4},40 Z`} fill={Lk.hair} {...lineSt(4)} />
          <path d="M-80,-216 C-30,-238 40,-236 90,-210 C40,-224 -30,-226 -80,-216 Z" fill={Lk.hairH} />
        </g>
      )}
      {/* the regeneration glow in his eyes */}
      {p.glow ? <g style={{ mixBlendMode: "screen" }}>
        <circle cx={eyeL + lx} cy={-26 + ly} r={60} fill="#9fdcff" opacity={p.glow * 0.35 * Math.max(0.2, open)} />
        <circle cx={eyeR + lx} cy={-26 + ly} r={60} fill="#9fdcff" opacity={p.glow * 0.35 * Math.max(0.2, open)} />
      </g> : null}
    </g></g>
  );
};

/* ---------------- side profile (facing screen right) ---------------- */
export const CelProfile: React.FC<FaceProps> = (p) => {
  const Lk = LOOK[p.who];
  const isA = !Lk.fem;
  const ex = mixE(E[p.expr ?? "neutral"], E[p.expr2 ?? p.expr ?? "neutral"], p.mix ?? 0);
  const bl = Math.max(p.blink ?? 0, blinkAt(p.f, isA ? 1 : 2));
  const open = Math.max(0.05, ex.lidU * (1 - bl));
  const breathe = Math.sin(p.f * 0.09) * 2.2;
  const jaw = ex.jaw * 0.5;
  const face = isA
    ? `M-40,-230 C60,-236 120,-170 126,-96 C128,-70 132,-52 138,-36 L164,20 C168,30 160,36 148,38 L142,52 C150,58 150,68 142,74 C150,84 146,${100 + jaw} 132,${110 + jaw} C120,${124 + jaw} 118,${150 + jaw} 104,${172 + jaw} C80,${200 + jaw} 30,${206 + jaw} -10,${190 + jaw} L-60,150 L-60,-230 Z`
    : `M-40,-224 C56,-230 112,-166 118,-96 C120,-70 124,-54 130,-40 L152,14 C156,24 150,30 138,32 L134,48 C142,54 142,64 134,70 C142,80 138,${96 + jaw} 124,${104 + jaw} C112,${118 + jaw} 110,${142 + jaw} 96,${162 + jaw} C72,${188 + jaw} 28,${194 + jaw} -8,${180 + jaw} L-56,146 L-56,-224 Z`;
  const skull = isA ? "M-60,-230 C-160,-226 -196,-120 -180,-20 C-170,60 -120,120 -60,150 Z" : "M-56,-224 C-150,-220 -186,-120 -172,-20 C-162,60 -116,118 -56,146 Z";
  const skullLine = isA ? "M-60,-230 C-160,-226 -196,-120 -180,-20 C-170,60 -120,120 -60,150" : "M-56,-224 C-150,-220 -186,-120 -172,-20 C-162,60 -116,118 -56,146";
  return (
    <g filter={p.boil ? "url(#us-i)" : undefined}><g transform={`translate(${p.x} ${p.y + breathe}) scale(${p.s ?? 1}) rotate(${p.tilt ?? 0})`}>
      {!isA ? <path d="M-60,-220 C-190,-210 -220,-60 -210,80 C-200,200 -150,270 -96,290 C-60,250 -60,160 -40,100 Z" fill={Lk.hair} {...lineSt()} /> : null}
      <path d="M-70,140 L-90,300 L60,300 L44,150 Z" fill={Lk.skin} {...lineSt()} />
      <path d="M-300,520 C-280,360 -160,300 -70,286 Q20,300 90,290 C190,320 260,380 270,520 Z" fill={Lk.tee} {...lineSt()} />
      <path d="M-300,520 C-280,360 -160,300 -80,290 L-30,350 L40,520 Z" fill={Lk.jacket} {...lineSt()} />
      <path d="M-80,290 L-30,350 L-10,330 L-50,282 Z" fill={Lk.jacketH} {...lineSt(3.5)} />
      <path d={skull} fill={Lk.skin} />
      <path d={face} fill={Lk.skin} />
      <clipPath id={`pf-${p.who}-${p.id ?? ""}`}><path d={skull} /><path d={face} /></clipPath>
      <g clipPath={`url(#pf-${p.who}-${p.id ?? ""})`}><path d={`M-100,-160 C-40,-160 0,-60 -20,60 C-30,120 -50,150 -60,150 L-180,150 L-180,-160 Z`} fill={Lk.skinS} opacity={0.55} /></g>
      <path d={face} fill="none" {...lineSt(5)} />
      <path d={skullLine} fill="none" {...lineSt(5)} />
      {isA ? <path d="M-60,-230 C-160,-226 -200,-120 -186,-20 C-178,40 -150,80 -120,96 C-120,40 -110,0 -90,-30 C-60,-70 -40,-120 -20,-150 Z" fill={Lk.hair} {...lineSt(5)} /> : null}
      {/* ear */}
      <path d="M-56,-36 C-30,-50 -12,-20 -18,10 C-22,36 -40,44 -58,36 Z" fill={Lk.skin} {...lineSt()} />
      <path d="M-46,-18 C-32,-20 -28,0 -36,14" fill="none" stroke={L0} strokeWidth={3} />
      {/* eye in profile */}
      <path d={`M72,${-40 - 14 * open} Q92,-40 100,-26 Q86,-20 70,-24 Z`} fill="#fbf6ef" stroke={L0} strokeWidth={3} />
      <path d={`M84,${-38 - 10 * open} Q92,-34 94,-26 L84,-24 Z`} fill={Lk.iris} />
      <path d={`M66,${-42 - 16 * open} Q90,${-48 - 14 * open} 104,-28`} fill="none" stroke={L0} strokeWidth={isA ? 5 : 7} strokeLinecap="round" />
      <path d={`M58,${-84 + ex.bIn} Q86,${-96 + ex.bIn} 112,${-80 + ex.bOut * 0.5}`} fill="none" stroke={Lk.brow} strokeWidth={isA ? 11 : 7} strokeLinecap="round" />
      {/* mouth */}
      <path d={`M128,${92 + jaw * 0.5} Q116,${96 + ex.mCurve * -6 + jaw * 0.6} 104,${94 + jaw * 0.6}`} fill="none" stroke={L0} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M112,-6 Q124,10 118,22" fill="none" stroke={Lk.skinS} strokeWidth={3} />
      {isA && Lk.stubble ? <g opacity={0.3}>{Array.from({ length: 50 }, (_, i) => <circle key={i} cx={30 + ((i * 37) % 100)} cy={120 + ((i * 53) % 70)} r={1.6} fill="#2a1a12" />)}</g> : null}
      {/* hair */}
      {isA
        ? <path d="M-190,-60 C-210,-190 -100,-276 10,-262 C100,-254 150,-200 140,-120 C120,-150 96,-166 70,-170 C80,-140 60,-120 40,-112 C30,-150 0,-168 -30,-166 C-20,-140 -30,-116 -46,-104 C-70,-130 -100,-130 -120,-120 C-120,-90 -140,-70 -190,-60 Z" fill={Lk.hair} {...lineSt(5)} />
        : <path d="M-196,-40 C-210,-190 -100,-268 10,-256 C96,-250 140,-196 132,-120 C100,-170 30,-190 -40,-180 C-70,-150 -110,-80 -196,-40 Z" fill={Lk.hair} {...lineSt(5)} />}
      <path d="M-80,-232 C-20,-250 50,-240 100,-210" fill="none" stroke={Lk.hairH} strokeWidth={7} strokeLinecap="round" />
    </g></g>
  );
};

/* ---------------- Adrian's hand (left hand, palm toward camera, fingers up) ----------------
   Local frame: wrist at (0,0), fingers toward −y; ~1 unit ≈ 1 px at s=1; palm ≈ 200 wide, hand ≈ 420 tall.
   curl[i] 0..1 per finger (thumb, index, middle, ring, little). tipK: index fingertip regrown fraction (0..1).
   scar: 0..1 an old scar on the back/palm that fades. back: show back of the hand (nails visible). */
export type HandProps = {
  x: number; y: number; s?: number; rot?: number; curl?: number[]; spread?: number; tipK?: number; scar?: number; back?: boolean;
  skin?: string; skinS?: string; glow?: number; outline?: boolean; fill?: boolean; lineC?: string; watch?: boolean; flip?: boolean;
};
const FING = [
  { bx: 100, by: -70, a: 40, L: [66, 50, 42], w: 48 },
  { bx: 70, by: -200, a: 7, L: [82, 54, 42], w: 44 },
  { bx: 22, by: -212, a: 0, L: [92, 58, 46], w: 45 },
  { bx: -26, by: -204, a: -6, L: [86, 54, 42], w: 42 },
  { bx: -70, by: -186, a: -14, L: [66, 44, 36], w: 36 },
];
export const fingerPts = (i: number, curl: number, spread: number, tipK = 1) => {
  const F = FING[i];
  let x = F.bx, y = F.by;
  let ang = ((F.a + (i - 2) * spread * 6) * Math.PI) / 180;
  const pts = [{ x, y }];
  F.L.forEach((len, k) => {
    const ln = k === 2 ? len * tipK : k === 1 ? len * (0.45 + 0.55 * tipK) : len;
    const c = curl * (i === 0 ? 0.6 : 1) * (k === 0 ? 0.55 : 0.85);
    ang += (i === 0 ? -1 : 1) * c * 0.9 * (i === 0 ? -1 : 1);
    const fore = Math.cos(c * 1.2);
    x += Math.sin(ang) * ln * fore;
    y -= Math.cos(ang) * ln * fore;
    pts.push({ x, y });
  });
  return pts;
};
export const Hand: React.FC<HandProps> = (h) => {
  const curl = h.curl ?? [0, 0, 0, 0, 0];
  const spread = h.spread ?? 0.4;
  const skin = h.skin ?? LOOK.julian.skin, skinS = h.skinS ?? LOOK.julian.skinS;
  const lc = h.lineC ?? L0;
  const fill = h.fill !== false;
  const palm = "M-96,-10 C-110,-80 -104,-150 -86,-196 C-40,-224 60,-226 92,-204 C112,-160 124,-100 118,-40 C112,-6 80,12 0,14 C-60,14 -90,8 -96,-10 Z";
  const fingers = [0, 1, 2, 3, 4].map((i) => fingerPts(i, curl[i] ?? 0, spread, i === 1 ? (h.tipK ?? 1) : 1));
  const pd = (pts: { x: number; y: number }[]) => pts.map((q, k) => `${k ? "L" : "M"}${q.x.toFixed(1)},${q.y.toFixed(1)}`).join("");
  return (
    <g transform={`translate(${h.x} ${h.y}) rotate(${h.rot ?? 0}) scale(${(h.flip ? -1 : 1) * (h.s ?? 1)} ${h.s ?? 1})`}>
      {/* wrist + sleeve cuff */}
      {fill ? <path d="M-80,0 L-84,140 L84,140 L84,0 Z" fill={skin} stroke={lc} strokeWidth={5} /> : null}
      {h.watch ? <g><rect x={-90} y={40} width={180} height={44} rx={10} fill="#1d1d22" stroke={lc} strokeWidth={4} /><circle cx={0} cy={62} r={32} fill="#b8bcc2" stroke={lc} strokeWidth={4} /><circle cx={0} cy={62} r={25} fill="#0c0f16" /><circle cx={0} cy={62} r={21} fill="none" stroke="#d8b25a" strokeWidth={1.5} />{[0, 3, 6, 9].map((k) => <rect key={k} x={-1.5} y={42} width={3} height={6} fill="#d8b25a" transform={`rotate(${k * 30} 0 62)`} />)}<path d="M0,62 L-10,57 M0,62 L6,46" stroke="#f2d27a" strokeWidth={3} strokeLinecap="round" /></g> : null}
      {/* fingers: ink stroke under a skin stroke = cel capsule with outline */}
      {fingers.map((pts, i) => {
        const w = FING[i].w;
        return (
          <g key={i}>
            <path d={pd(pts)} fill="none" stroke={lc} strokeWidth={w + 10} strokeLinecap="round" strokeLinejoin="round" />
            {fill ? <path d={pd(pts)} fill="none" stroke={skin} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /> : null}
            {fill ? <path d={pd(pts)} fill="none" stroke={skinS} strokeWidth={w * 0.32} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${w * 0.28} 0)`} opacity={0.55} /> : null}
            {pts.slice(1, 3).map((q, k) => <path key={k} d={`M${q.x - w * 0.32},${q.y} L${q.x + w * 0.32},${q.y + 2}`} stroke={lc} strokeWidth={2.4} opacity={0.6} />)}
            {h.back && fill && (i !== 1 || (h.tipK ?? 1) > 0.7) ? (() => { const a = pts[pts.length - 2], b = pts[pts.length - 1]; const mx = a.x + (b.x - a.x) * 0.55, my = a.y + (b.y - a.y) * 0.55; return <ellipse cx={mx} cy={my} rx={w * 0.3} ry={w * 0.42} fill="#f0c6b0" stroke={lc} strokeWidth={2} transform={`rotate(${(Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI} ${mx} ${my})`} />; })() : null}
          </g>
        );
      })}
      {fill ? <path d={palm} fill={skin} stroke={lc} strokeWidth={5} /> : <path d={palm} fill="none" stroke={lc} strokeWidth={5} />}
      {fill ? <path d="M30,-200 C80,-150 100,-80 80,0 L118,-40 C124,-100 112,-160 92,-204 Z" fill={skinS} opacity={0.6} /> : null}
      {!h.back && fill ? <g fill="none" stroke={lc} strokeWidth={2.6} opacity={0.55}><path d="M-80,-150 C-20,-140 40,-150 90,-176" /><path d="M-90,-110 C-30,-96 30,-110 70,-130" /><path d="M60,-30 C30,-80 34,-130 60,-180" /></g> : null}
      {h.back && fill ? <g stroke={lc} strokeWidth={2.4} opacity={0.4}>{[64, 16, -30, -70].map((x, i) => <path key={i} d={`M${x * 0.5},-40 L${x},-190`} />)}</g> : null}
      {h.scar && h.scar > 0.01 ? <path d="M-60,-80 C-30,-96 10,-90 40,-110" stroke="#8a3f3a" strokeWidth={9} strokeLinecap="round" fill="none" opacity={h.scar * 0.75} /> : null}
      {h.glow ? <g style={{ mixBlendMode: "screen" }}>{fingers.map((pts, i) => <path key={i} d={pd(pts)} fill="none" stroke="#bfe8ff" strokeWidth={FING[i].w + 26} strokeLinecap="round" opacity={h.glow! * 0.14} />)}</g> : null}
    </g>
  );
};
export const indexTip = (h: { x: number; y: number; s?: number; rot?: number; curl?: number[]; spread?: number; flip?: boolean }, tipK = 1) => {
  const pts = fingerPts(1, h.curl?.[1] ?? 0, h.spread ?? 0.4, tipK);
  const q = pts[pts.length - 1];
  const s = h.s ?? 1, a = ((h.rot ?? 0) * Math.PI) / 180, fx = h.flip ? -1 : 1;
  const X = q.x * s * fx, Y = q.y * s;
  return { x: h.x + X * Math.cos(a) - Y * Math.sin(a), y: h.y + X * Math.sin(a) + Y * Math.cos(a) };
};
