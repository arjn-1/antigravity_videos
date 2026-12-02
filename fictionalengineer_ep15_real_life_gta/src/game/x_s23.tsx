// Helpers for Ep.15 scenes S2 + S3 (props + camera keyframes).
import React from "react";
import { eio, clamp } from "../kit/common";
import { GT, GU } from "./ui";
import { CITY } from "./city";

/** Keyframed value: [[frame, value], ...] with ease-in-out between keys. */
export const kf = (f: number, keys: [number, number][]) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, v1] = keys[i];
    const [f0, v0] = keys[i - 1];
    if (f <= f1) return v0 + (v1 - v0) * eio((f - f0) / Math.max(1, f1 - f0));
  }
  return keys[keys.length - 1][1];
};

/** Hand position of the Hero rig (hero-local coords, before scale), mirroring film/hero.tsx arm maths. */
export const handPos = (side: number, ang: number) => {
  const a = (side * ang * Math.PI) / 180;
  const ex = side * 70 + Math.sin(a) * 92, ey = -260 + Math.cos(a) * 92;
  return { x: ex + Math.sin(a * 1.1) * 88, y: ey + Math.cos(a * 1.1) * 88 };
};

export const GroceryBag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-20,-150 q-10,-40 14,-46 L10,-150" fill="#e9c46a" />
    <circle cx={30} cy={-150} r={30} fill="#5bb04a" />
    <circle cx={-26} cy={-148} r={24} fill="#e8433b" />
    <path d="M-62,-140 L62,-140 L54,0 L-54,0 Z" fill="#c9925a" />
    <path d="M-62,-140 L62,-140 L60,-118 L-60,-118 Z" fill="#b07a44" />
  </g>
);

export const PlantPot: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
    <path d="M-40,-150 q-50,-70 -10,-120 M0,-150 q0,-90 20,-140 M30,-150 q60,-60 50,-110" stroke="#4f9a43" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M-70,-150 L70,-150 L52,0 L-52,0 Z" fill="#c9694a" />
    <rect x={-80} y={-170} width={160} height={30} rx={8} fill="#b0583c" />
  </g>
);

export const Keys: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <circle cx={0} cy={0} r={18} fill="none" stroke="#d9b25a" strokeWidth={8} />
    <path d="M14,8 L56,30 M44,24 l6,-12 M52,28 l6,-12" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" />
    <path d="M-10,14 L-30,56 M-28,50 l-12,-4" stroke="#c9c9d6" strokeWidth={10} strokeLinecap="round" />
  </g>
);

export const Cup: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-26,-60 L26,-60 L20,0 L-20,0 Z" fill={CITY.white} />
    <rect x={-30} y={-72} width={60} height={14} rx={5} fill={CITY.navy} />
    <rect x={-24} y={-40} width={48} height={18} fill={CITY.coral} />
  </g>
);

/** Sparkle glint (screen- or world-space). */
export const Glint: React.FC<{ x: number; y: number; f: number; r?: number; c?: string }> = ({ x, y, f, r = 34, c = "#fff7cf" }) => {
  const k = 0.6 + 0.4 * Math.sin(f * 0.4);
  return (
    <g transform={`translate(${x} ${y}) rotate(${f * 3}) scale(${k})`} filter="url(#g-glow)">
      <path d={`M0,${-r} L${r * 0.18},${-r * 0.18} L${r},0 L${r * 0.18},${r * 0.18} L0,${r} L${-r * 0.18},${r * 0.18} L${-r},0 L${-r * 0.18},${-r * 0.18} Z`} fill={c} />
    </g>
  );
};

/** Original game-style dialogue box anchored at (x, y) = tail tip. k 0..1 appear; chars = typewriter count. */
export const DialogBox: React.FC<{ x: number; y: number; k: number; name: string; text: string; chars?: number; w?: number; c?: string; tail?: number }> = ({ x, y, k, name, text, chars = 999, w = 560, c = GU.cy, tail = 0 }) => {
  if (k <= 0) return null;
  const kk = clamp(k);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * kk})`} opacity={kk} filter="url(#g-shadow)">
      <rect x={-w / 2} y={-190} width={w} height={150} rx={18} fill={GU.panel} stroke={c} strokeWidth={4} />
      <rect x={-w / 2 + 20} y={-214} width={name.length * 19 + 40} height={44} rx={10} fill={c} />
      <GT x={-w / 2 + 40} y={-182} s={28} c={GU.ink} mono ls={1}>{name}</GT>
      <GT x={-w / 2 + 34} y={-90} s={46} c={GU.white} ls={1}>{text.slice(0, chars)}</GT>
      <path d={`M${tail - 18},-42 L${tail},0 L${tail + 18},-42 Z`} fill={c} />
    </g>
  );
};

/** Small floating NPC name tag. */
export const NameTag: React.FC<{ x: number; y: number; text: string; k?: number; c?: string }> = ({ x, y, text, k = 1, c = GU.yel }) => {
  if (k <= 0) return null;
  const w = text.length * 17 + 30;
  return (
    <g transform={`translate(${x} ${y})`} opacity={clamp(k)}>
      <rect x={-w / 2} y={-32} width={w} height={42} rx={8} fill={GU.panel} stroke={c} strokeWidth={3} />
      <GT x={0} y={-3} s={26} a="middle" c={c} mono ls={1}>{text}</GT>
    </g>
  );
};

/** Front of the hero's house: brick facade with a door that swings open (open 0..1). */
export const HouseFront: React.FC<{ x: number; y: number; open?: number }> = ({ x, y, open = 0 }) => (
  <g>
    <rect x={x} y={y - 760} width={560} height={760} rx={12} fill="#e8a25a" />
    <path d={`M${x - 30},${y - 760} L${x + 280},${y - 940} L${x + 590},${y - 760} Z`} fill="#b0583c" />
    <rect x={x + 60} y={y - 640} width={150} height={150} rx={10} fill={CITY.glass} />
    <rect x={x + 350} y={y - 640} width={150} height={150} rx={10} fill={CITY.glass} />
    <rect x={x + 175} y={y - 380} width={210} height={380} rx={14} fill="#3a2418" />
    <rect x={x + 185} y={y - 370} width={190 * (1 - open * 0.85)} height={370} rx={10} fill={CITY.teal} />
    {open < 0.6 ? <circle cx={x + 185 + 190 * (1 - open * 0.85) - 26} cy={y - 190} r={11} fill={CITY.mustard} /> : null}
    <rect x={x + 150} y={y - 18} width={260} height={18} rx={6} fill={CITY.curb} />
    <text x={x + 280} y={y - 410} textAnchor="middle" fontFamily="'Lilita One'" fontSize={40} fill="#5a2a14">No. 7</text>
  </g>
);
