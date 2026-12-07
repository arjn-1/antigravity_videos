// Ep.20 S4/S5 helpers: era buildings, era vehicles, era passers-by, apartment, photo portraits,
// housing board, shelves, doorway, clinic props, a hand-drawn "≠" sign.
import React from "react";
import { Person, PersonProps } from "./people";
import { clamp, lerp, rng } from "../kit/common";
import { mix } from "./arch";

export const vis = (f: number, a: number, b: number, fade = 10) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

/** Low old shop row (2025): brick, awnings. Base at y. */
export const OldShops: React.FC<{ y: number; op?: number }> = ({ y, op = 1 }) => {
  if (op <= 0) return null;
  const cols = ["#a8583a", "#c9a46a", "#6a7a8a", "#8a4a5a", "#b8864a"];
  return (
    <g opacity={op}>
      {cols.map((c, i) => (
        <g key={i}>
          <rect x={-60 + i * 240} y={y - 380 - (i % 2) * 80} width={230} height={380 + (i % 2) * 80} fill={c} />
          {[0, 1].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-40 + i * 240 + k * 70} y={y - 360 - (i % 2) * 80 + r * 90} width={50} height={60} fill="#e8d9a8" opacity={0.8} />))}
          <rect x={-50 + i * 240} y={y - 150} width={210} height={26} fill={i % 2 ? "#2f5a3a" : "#7a2a2a"} />
          <rect x={-30 + i * 240} y={y - 110} width={170} height={110} fill="#2a3440" opacity={0.85} />
        </g>
      ))}
    </g>
  );
};

/** A futuristic glass tower rising to height h (base at y). */
export const Tower: React.FC<{ x: number; y: number; w: number; h: number; c?: string; lit?: number; seed?: number; crown?: boolean }> = ({ x, y, w, h, c = "#5a7a9a", lit = 0.3, seed = 1, crown }) => {
  if (h <= 4) return null;
  const r = rng(seed);
  return (
    <g>
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={c} />
      <rect x={x} y={y - h} width={w / 2} height={h} fill="#000" opacity={0.18} />
      {Array.from({ length: Math.floor(h / 40) }).map((_, i) => <rect key={i} x={x - w / 2 + 8} y={y - h + 14 + i * 40} width={w - 16} height={4} fill="#cfe6f4" opacity={0.25} />)}
      {Array.from({ length: Math.floor(h / 60) }).map((_, i) => r() < lit ? <rect key={`l${i}`} x={x - w / 2 + 10 + r() * (w - 30)} y={y - h + 20 + i * 60} width={14} height={18} fill="#fff1b0" opacity={0.9} /> : null)}
      <rect x={x - 3} y={y - h} width={6} height={h} fill="#e8f6ff" opacity={0.25} />
      {crown ? <path d={`M${x - w / 2},${y - h} L${x},${y - h - w * 0.6} L${x + w / 2},${y - h} Z`} fill={c} /> : null}
    </g>
  );
};

/** Vehicle by era: 0 boxy car, 1 rounded hatch, 2 autonomous pod, 3 floating maglev pod. Faces right (flip to face left). */
export const Vehicle: React.FC<{ x: number; y: number; era: number; c: string; s?: number; flip?: boolean; f?: number }> = ({ x, y, era, c, s = 1, flip, f = 0 }) => {
  const e = Math.round(clamp(era, 0, 3));
  const hover = e === 3 ? -40 + Math.sin(f * 0.2) * 4 : 0;
  return (
    <g transform={`translate(${x} ${y + hover}) scale(${flip ? -s : s} ${s})`}>
      {e === 0 ? <g>
        <path d="M-150,-30 L-148,-80 L-110,-86 L-70,-130 L60,-130 L100,-86 L150,-80 L150,-30 Z" fill={c} />
        <path d="M-60,-90 L-40,-120 L0,-120 L0,-90 Z M10,-90 L10,-120 L54,-120 L80,-90 Z" fill="#9fd4f0" />
      </g> : e === 1 ? <g>
        <path d="M-150,-30 Q-156,-90 -100,-100 Q-40,-150 40,-148 Q120,-140 150,-70 L150,-30 Z" fill={c} />
        <path d="M-70,-100 Q-20,-138 40,-136 Q90,-130 110,-96 Z" fill="#9fd4f0" />
      </g> : e === 2 ? <g>
        <path d="M-150,-30 Q-160,-120 -40,-140 L60,-140 Q160,-120 150,-30 Z" fill={c} />
        <path d="M-110,-56 Q-110,-122 -20,-128 L60,-128 Q130,-120 120,-56 Z" fill="#1a2a3a" />
        <rect x={-100} y={-70} width={210} height={6} fill="#6ff6ff" opacity={0.8} />
      </g> : <g>
        <ellipse cx={0} cy={-18} rx={140} ry={12} fill="#6ff6ff" opacity={0.35} />
        <path d="M-170,-40 Q-170,-110 -60,-124 L80,-124 Q190,-110 180,-40 Q0,-24 -170,-40 Z" fill={c} />
        <path d="M-120,-60 Q-110,-108 -30,-112 L90,-112 Q150,-100 140,-60 Z" fill="#0e1a26" />
        <rect x={-150} y={-46} width={320} height={5} fill="#6ff6ff" />
      </g>}
      {e < 3 ? <g><circle cx={-90} cy={-30} r={28} fill="#1e2128" /><circle cx={92} cy={-30} r={28} fill="#1e2128" /><circle cx={-90} cy={-30} r={11} fill={e === 2 ? "#6ff6ff" : "#9aa0aa"} /><circle cx={92} cy={-30} r={11} fill={e === 2 ? "#6ff6ff" : "#9aa0aa"} /></g> : null}
    </g>
  );
};

const ERA_CLOTH: string[][] = [
  ["#3a4a6a", "#8a2a3a", "#e8e2d6", "#c98a2a", "#4a7a6a", "#2a5a8a"],
  ["#e85a8a", "#3ac8c8", "#f2c83a", "#7a4ab8", "#e8743a", "#4ae07a"],
  ["#2a2e38", "#d9d9df", "#5a6a7a", "#1a1a22", "#9aa8b8", "#3a3a4a"],
  ["#f2f2f6", "#cfe8f4", "#e8f0f2", "#b8f0ff", "#ffffff", "#d6e2ea"],
];
/** Passers-by of an era walking across the frame at baseline y. */
export const Passers: React.FC<{ f: number; era: number; y: number; n?: number; h?: number; seed?: number; op?: number }> = ({ f, era, y, n = 7, h = 430, seed = 1, op = 1 }) => {
  if (op <= 0) return null;
  const r = rng(seed + era * 13);
  const cl = ERA_CLOTH[Math.round(clamp(era, 0, 3))];
  return (
    <g opacity={op}>
      {Array.from({ length: n }).map((_, i) => {
        const dir = r() < 0.5 ? 1 : -1, sp = 2 + r() * 2, x0 = r() * 1400;
        const x = ((x0 + dir * f * sp) % 1500 + 1500) % 1500 - 210;
        const hh = h * (0.85 + r() * 0.2);
        return <Person key={i} x={x} y={y + (i % 3) * 14} h={hh} outfit={r() < 0.25 ? "sari" : "modern"} c={cl[i % cl.length]} c2={cl[(i + 3) % cl.length]} skin={["#8a5a3a", "#e8c4a4", "#a87650", "#6a4228", "#c98f66"][i % 5]}
          hair={["#1b1410", "#6a3a1a", "#2a2a2a", "#c9a46a"][i % 4]} hairLong={i % 3 === 1} walk={f * 0.25 + i} flip={dir < 0} lod="far" />;
      })}
    </g>
  );
};

/** Small portrait (for photo frames): a head and shoulders in a w×h box. grey = aged. */
export const Portrait: React.FC<{ w: number; h: number; bg: string; skin: string; hair: string; shirt: string; grey?: boolean; longHair?: boolean }> = ({ w, h, bg, skin, hair, shirt, grey, longHair }) => {
  const hc = grey ? "#d8d2c8" : hair;
  return (
    <g>
      <rect width={w} height={h} fill={bg} />
      <path d={`M${w * 0.15},${h} Q${w * 0.2},${h * 0.66} ${w / 2},${h * 0.64} Q${w * 0.8},${h * 0.66} ${w * 0.85},${h} Z`} fill={shirt} />
      {longHair ? <rect x={w * 0.32} y={h * 0.2} width={w * 0.36} height={h * 0.5} rx={w * 0.14} fill={hc} /> : null}
      <ellipse cx={w / 2} cy={h * 0.42} rx={w * 0.16} ry={h * 0.22} fill={skin} />
      <path d={`M${w * 0.34},${h * 0.36} Q${w * 0.34},${h * 0.16} ${w / 2},${h * 0.16} Q${w * 0.66},${h * 0.16} ${w * 0.66},${h * 0.36} Q${w / 2},${h * 0.26} ${w * 0.34},${h * 0.36} Z`} fill={hc} />
      <circle cx={w * 0.44} cy={h * 0.42} r={w * 0.014 + 1} fill="#1b1410" /><circle cx={w * 0.56} cy={h * 0.42} r={w * 0.014 + 1} fill="#1b1410" />
      <path d={`M${w * 0.45},${h * 0.52} q${w * 0.05},${h * 0.03} ${w * 0.1},0`} stroke="#5a2a20" strokeWidth={2} fill="none" />
      {grey ? <path d={`M${w * 0.4},${h * 0.34} l${w * 0.06},0 M${w * 0.54},${h * 0.34} l${w * 0.06},0`} stroke="#7a5a48" strokeWidth={1.5} /> : null}
    </g>
  );
};

/** A hand-drawn not-equal sign (fonts lack the glyph). */
export const NotEqual: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#ffd98a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} strokeWidth={9} strokeLinecap="round">
    <path d="M-30,-14 H30 M-30,14 H30 M14,-36 L-14,36" />
  </g>
);

/** Era colour for the hero's clothes (face never changes). */
export const heroCloth = (e: number) => {
  const C = [["#3a4a6a", "#2a2e38"], ["#8a3a4a", "#2a3a5a"], ["#2a3a3a", "#1a1e24"], ["#24304a", "#9aa8b8"]];
  const i = Math.min(2, Math.floor(clamp(e, 0, 3))), k = clamp(e - i);
  return { c: mix(C[i][0], C[i + 1][0], k), c2: mix(C[i][1], C[i + 1][1], k) };
};

export type PP = Partial<PersonProps>;
export const lerpC = (a: string, b: string, t: number) => mix(a, b, clamp(t));
export { lerp };
