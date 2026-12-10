// Style 85 — CIRCUIT BOARD, extended from the repository's CircuitBoard (src/styles/screens/circuit.tsx).
// Same technique: copper traces routed on a 15-px grid in 45° steps, gold pads with drill holes, parallel buses,
// a glass-fibre weave (feTurbulence), the glow filter (two gaussian blurs merged under the source), idle
// signals as short dashes sliding along traces (pathLength 1, dash 0.05/0.95, moving offset), a hot main route
// that lights head→tail, chips with pins and silkscreen labels (Share Tech Mono → JetBrains Mono here), and a
// sheen that sweeps the board.
// What is new: traces can be grown from any source points to any targets (nerves branching from the spine out
// to the fingers, wiring in a building or a car), the board can be drawn as a transparent overlay over another
// image, and a brain-shaped board whose signals fire in bursts.
import React from "react";
import { hash } from "../microscope/micro";

export const GOLD = "#d9b25a";
export const CU = "#2a9a68";
export const SILK = "#eaf4e6";
export const HOT = "#ffcf6b";
export const MONO = "'JetBrains Mono', monospace";
const snap = (v: number) => Math.round(v / 15) * 15;

export type Tr = { d: string; ends: [number, number][]; len: number };
// The repo's random router, inside a box.
export const routeTraces = (n: number, seed: number, box: [number, number, number, number]): Tr[] => {
  const [x0, y0, x1, y1] = box;
  const out: Tr[] = [];
  for (let i = 0; i < n; i++) {
    let x = snap(x0 + hash(i, seed + 1) * (x1 - x0));
    let y = snap(y0 + hash(i, seed + 2) * (y1 - y0));
    let dir = Math.floor(hash(i, seed + 3) * 8);
    const start: [number, number] = [x, y];
    let d = `M${x},${y}`, len = 0;
    const k0 = 3 + Math.floor(hash(i, seed + 4) * 3);
    for (let k = 0; k < k0; k++) {
      const L = snap(60 + hash(i, k, seed + 5) * 240);
      const a = (dir * Math.PI) / 4;
      x = Math.max(x0, Math.min(x1, x + Math.round(Math.cos(a)) * L));
      y = Math.max(y0, Math.min(y1, y + Math.round(Math.sin(a)) * L));
      d += ` L${x},${y}`; len += L;
      dir = (dir + (hash(i, k, seed + 6) > 0.5 ? 1 : 7)) % 8;
    }
    out.push({ d, ends: [start, [x, y]], len });
  }
  return out;
};
// A trace routed from a to b with 45° and orthogonal legs only (like a real autorouter).
export const route = (a: [number, number], b: [number, number], bend = 0.5): string => {
  const [ax, ay] = a, [bx, by] = b;
  const dx = bx - ax, dy = by - ay;
  const diag = Math.min(Math.abs(dx), Math.abs(dy));
  const sx = Math.sign(dx), sy = Math.sign(dy);
  const straightX = Math.abs(dx) - diag, straightY = Math.abs(dy) - diag;
  const m1x = ax + sx * straightX * bend, m1y = ay + sy * straightY * bend;
  const m2x = m1x + sx * diag, m2y = m1y + sy * diag;
  return `M${ax},${ay} L${m1x.toFixed(1)},${m1y.toFixed(1)} L${m2x.toFixed(1)},${m2y.toFixed(1)} L${bx},${by}`;
};

export const CircuitDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <filter id={`${id}-weave`} filterUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
      <feTurbulence type="fractalNoise" baseFrequency="0.55 0.9" numOctaves={3} seed={11} />
      <feColorMatrix values="0 0 0 0 0.85  0 0 0 0 1  0 0 0 0 0.9  0 0 0 0.7 -0.3" />
    </filter>
    <filter id={`${id}-glow`} filterUnits="userSpaceOnUse" x={-200} y={-200} width={1480} height={2320}>
      <feGaussianBlur stdDeviation={9} result="a" />
      <feGaussianBlur in="SourceGraphic" stdDeviation={24} result="b" />
      <feMerge><feMergeNode in="b" /><feMergeNode in="a" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    <linearGradient id={`${id}-sheen`} x1={0} y1={0} x2={1} y2={1}>
      <stop offset={0} stopColor="#fff" stopOpacity={0} />
      <stop offset={0.5} stopColor="#d6ffe9" stopOpacity={0.14} />
      <stop offset={1} stopColor="#fff" stopOpacity={0} />
    </linearGradient>
  </defs>
);

// The board itself (background), optional.
export const Board: React.FC<{ id: string; traces: Tr[]; f: number; op?: number; base?: string; idle?: number }> = ({ id, traces, f, op = 1, base = "#0b3b2a", idle = 26 }) => (
  <g opacity={op}>
    <rect width={1080} height={1920} fill={base} />
    <rect width={1080} height={1920} filter={`url(#${id}-weave)`} opacity={0.55} />
    <Traces traces={traces} f={f} idle={idle} />
  </g>
);
export const Traces: React.FC<{ traces: Tr[]; f: number; idle?: number; col?: string; w?: number; pads?: boolean; sig?: string; speed?: number }> = ({ traces, f, idle = 26, col = CU, w = 6, pads = true, sig = "#b6ffdc", speed = 1 }) => (
  <g>
    {traces.map((t, i) => <path key={i} d={t.d} fill="none" stroke={col} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity={0.6} />)}
    {pads ? traces.map((t, i) => (
      <g key={i}>{t.ends.map(([x, y], k) => <g key={k}><circle cx={x} cy={y} r={w * 1.8} fill={GOLD} /><circle cx={x} cy={y} r={w * 0.75} fill="#06170f" /></g>)}</g>
    )) : null}
    {traces.slice(0, idle).map((t, i) => (
      <path key={i} d={t.d} fill="none" stroke={sig} strokeWidth={w * 0.67} strokeLinecap="round" pathLength={1} strokeDasharray="0.05 0.95"
        strokeDashoffset={-(hash(i, 30) + f * (0.006 + hash(i, 31) * 0.01) * speed)} opacity={0.75} />
    ))}
  </g>
);
// A hot route that lights from head to tail (the repo's pour current), with travelling sparks.
export const HotRoute: React.FC<{ id: string; d: string; head: number; tail?: number; f: number; w?: number; col?: string }> = ({ id, d, head, tail = 0, f, w = 15, col = HOT }) =>
  head > 0 && tail < 1 ? (
    <g>
      <g filter={`url(#${id}-glow)`}>
        <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${head - tail} 1`} strokeDashoffset={-tail} />
      </g>
      <path d={d} fill="none" stroke="#fffbe8" strokeWidth={w * 0.73} strokeLinecap="round" pathLength={1} strokeDasharray="0.012 0.05" strokeDashoffset={-f * 0.022} opacity={head > 0.98 ? 1 : 0.4} />
    </g>
  ) : null;
// A pulse (impulse) that travels along a trace: a short bright dash at position u (0..1).
export const Impulse: React.FC<{ id: string; d: string; u: number; len?: number; w?: number; col?: string }> = ({ id, d, u, len = 0.08, w = 10, col = HOT }) =>
  u > -len && u < 1 + len ? (
    <g filter={`url(#${id}-glow)`}>
      <path d={d} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={`${len} 2`} strokeDashoffset={-(u - len)} />
    </g>
  ) : null;

export const Chip: React.FC<{ x: number; y: number; s: number; label?: string; rot?: number }> = ({ x, y, s, label, rot = 0 }) => {
  const pins = Math.max(2, Math.floor(s / 18));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {Array.from({ length: pins }).map((_, i) => {
        const p = -s / 2 + 10 + (i * (s - 20)) / (pins - 1);
        return (
          <g key={i}>
            <rect x={p - 3.5} y={-s / 2 - 16} width={7} height={18} fill="#c9ccd1" />
            <rect x={p - 3.5} y={s / 2 - 2} width={7} height={18} fill="#c9ccd1" />
            <rect x={-s / 2 - 16} y={p - 3.5} width={18} height={7} fill="#c9ccd1" />
            <rect x={s / 2 - 2} y={p - 3.5} width={18} height={7} fill="#c9ccd1" />
          </g>
        );
      })}
      <rect x={-s / 2} y={-s / 2} width={s} height={s} fill="#17181c" rx={5} />
      <rect x={-s / 2 + 4} y={-s / 2 + 4} width={s - 8} height={s - 8} fill="none" stroke="#2d2f36" strokeWidth={2} rx={3} />
      <circle cx={-s / 2 + 18} cy={-s / 2 + 18} r={6} fill="#3a3c44" />
      {label ? <text x={0} y={s * 0.07} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={Math.round(s * 0.17)} fill="#9aa0aa">{label}</text> : null}
    </g>
  );
};
export const Sheen: React.FC<{ id: string; f: number; t0?: number }> = ({ id, f, t0 = 75 }) => (
  <rect width={1080} height={1920} fill={`url(#${id}-sheen)`} transform={`translate(${(f - t0) * 3} 0)`} />
);
