// Ep.29 S4/S5 helpers: simplified atomic lattices (fuzzy electron clouds, not orbits), the naive "balls with gaps"
// picture, electromagnetic repulsion arcs, the fictional phase-field outline, a warning crackle around a body,
// a layered barrier, and small labels.
import React from "react";
import { rng, clamp } from "../kit/common";

export const AtomDefs: React.FC = () => (
  <>
    <radialGradient id="x-cloudW" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#e8ecf2" stopOpacity={0.95} /><stop offset="0.35" stopColor="#a8b4c4" stopOpacity={0.55} /><stop offset="1" stopColor="#7a8aa0" stopOpacity={0} /></radialGradient>
    <radialGradient id="x-cloudH" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe8d8" stopOpacity={0.95} /><stop offset="0.35" stopColor="#7fc8ff" stopOpacity={0.55} /><stop offset="1" stopColor="#3a7aff" stopOpacity={0} /></radialGradient>
    <radialGradient id="x-cloudR" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe0d0" stopOpacity={0.95} /><stop offset="0.35" stopColor="#ff6a4a" stopOpacity={0.6} /><stop offset="1" stopColor="#ff2a1a" stopOpacity={0} /></radialGradient>
    <linearGradient id="x-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060a14" /><stop offset="1" stopColor="#0e1628" /></linearGradient>
  </>
);

/** Lattice of fuzzy electron clouds. Grid cols×rows from (x,y), spacing d, cloud radius r; jitter = thermal wobble. */
export const AtomLattice: React.FC<{ x: number; y: number; cols: number; rows: number; d: number; r: number; f: number; kind?: "W" | "H" | "R"; jitter?: number; op?: number; seed?: number; hex?: boolean }> = ({ x, y, cols, rows, d, r, f, kind = "W", jitter = 3, op = 1, seed = 1, hex = true }) => {
  const R = rng(seed);
  const out: React.ReactNode[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const ph = R() * 6.28;
    const cx = x + i * d + (hex && j % 2 ? d / 2 : 0) + Math.sin(f * 0.3 + ph) * jitter, cy = y + j * d * 0.88 + Math.cos(f * 0.27 + ph) * jitter;
    out.push(<g key={`${i}-${j}`}><circle cx={cx} cy={cy} r={r} fill={`url(#x-cloud${kind})`} /><circle cx={cx} cy={cy} r={r * 0.08} fill="#fff" opacity={0.9} /></g>);
  }
  return <g opacity={op}>{out}</g>;
};

/** Naive picture: tiny hard balls with big gaps (to be crossed out). */
export const NaiveAtoms: React.FC<{ x: number; y: number; w: number; h: number; k: number; cross: number }> = ({ x, y, w, h, k, cross }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      <rect x={x} y={y} width={w} height={h} rx={18} fill="rgba(6,10,20,0.85)" stroke="#5a6a80" strokeWidth={3} />
      {Array.from({ length: 4 }).map((_, j) => Array.from({ length: 5 }).map((__, i) => <circle key={`${i}${j}`} cx={x + 50 + i * (w - 100) / 4} cy={y + 50 + j * (h - 100) / 3} r={8} fill="#c8d0dc" />))}
      <path d={`M${x + 70},${y + h - 30} Q${x + w / 2},${y + 30} ${x + w - 60},${y + h / 2}`} stroke="#ffd23f" strokeWidth={4} strokeDasharray="10 10" fill="none" />
      {cross > 0 ? <g opacity={clamp(cross)}><line x1={x + 20} y1={y + 20} x2={x + 20 + (w - 40) * clamp(cross * 1.5)} y2={y + 20 + (h - 40) * clamp(cross * 1.5)} stroke="#ff4a3a" strokeWidth={14} strokeLinecap="round" /><line x1={x + w - 20} y1={y + 20} x2={x + w - 20 - (w - 40) * clamp(cross * 1.5 - 0.5)} y2={y + 20 + (h - 40) * clamp(cross * 1.5 - 0.5)} stroke="#ff4a3a" strokeWidth={14} strokeLinecap="round" /></g> : null}
    </g>
  );
};

/** Repulsion arcs between two vertical rows of clouds at x0 (left row) and x1 (right row). */
export const Repulsion: React.FC<{ x0: number; x1: number; ys: number[]; f: number; k: number }> = ({ x0, x1, ys, f, k }) => {
  if (k <= 0) return null;
  const mid = (x0 + x1) / 2, gap = Math.max(20, x1 - x0);
  return (
    <g opacity={clamp(k)}>
      {ys.map((y, i) => {
        const p = (f * 0.06 + i * 0.3) % 1;
        return (
          <g key={i}>
            <path d={`M${mid},${y - 40} q${-gap * 0.3},40 0,80`} stroke="#ffcf5a" strokeWidth={4} fill="none" opacity={0.85} />
            <path d={`M${mid},${y - 40} q${gap * 0.3},40 0,80`} stroke="#ffcf5a" strokeWidth={4} fill="none" opacity={0.85} />
            <path d={`M${mid - 10 - p * 40},${y} l-18,-10 l0,20 Z`} fill="#ffcf5a" opacity={1 - p} />
            <path d={`M${mid + 10 + p * 40},${y} l18,-10 l0,20 Z`} fill="#ffcf5a" opacity={1 - p} />
          </g>
        );
      })}
    </g>
  );
};

/** Dashed glowing outline (fictional phase field) around a rect region. */
export const FieldOutline: React.FC<{ x: number; y: number; w: number; h: number; f: number; k: number; c?: string }> = ({ x, y, w, h, f, k, c = "#7fe8ff" }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      <rect x={x} y={y} width={w} height={h} rx={60} fill={c} opacity={0.08} />
      <rect x={x} y={y} width={w} height={h} rx={60} fill="none" stroke={c} strokeWidth={5} strokeDasharray="18 12" strokeDashoffset={-f * 2} />
      {Array.from({ length: 12 }).map((_, i) => { const u = ((f * 0.01 + i / 12) % 1); const per = 2 * (w + h); let d = u * per, px = x, py = y; if (d < w) px = x + d; else if ((d -= w) < h) { px = x + w; py = y + d; } else if ((d -= h) < w) { px = x + w - d; py = y + h; } else { d -= w; py = y + h - d; } return <circle key={i} cx={px} cy={py} r={6} fill="#fff" />; })}
    </g>
  );
};

/** Red-amber warning crackle around a standing body (centre x, feet y, height h). Flickers with f. */
export const WarnCrackle: React.FC<{ x: number; y: number; h: number; f: number; k: number }> = ({ x, y, h, f, k }) => {
  if (k <= 0) return null;
  const on = Math.floor(f / 2) % 3 !== 0;
  const R = rng(Math.floor(f / 2) + 3);
  const cy = y - h * 0.5, rx = h * 0.34, ry = h * 0.56;
  return (
    <g opacity={clamp(k) * (on ? 1 : 0.35)} style={{ mixBlendMode: "screen" }}>
      <ellipse cx={x} cy={cy} rx={rx} ry={ry} fill="#ff3a1a" opacity={0.12} />
      {Array.from({ length: 7 }).map((_, i) => {
        const a0 = R() * Math.PI * 2, n = 6;
        let d = "";
        for (let s = 0; s <= n; s++) { const a = a0 + s * 0.12, rr = 1 + (R() - 0.5) * 0.12; d += `${s ? "L" : "M"}${x + Math.cos(a) * rx * rr},${cy + Math.sin(a) * ry * rr}`; }
        return <path key={i} d={d} stroke={i % 2 ? "#ffb02a" : "#ff4a2a"} strokeWidth={4} fill="none" />;
      })}
    </g>
  );
};

/** Small pill label. */
export const Tag: React.FC<{ x: number; y: number; text: string; k: number; c?: string; size?: number; bg?: string }> = ({ x, y, text, k, c = "#7fe8ff", size = 26, bg = "rgba(6,10,20,0.82)" }) => {
  if (k <= 0) return null;
  const w = text.length * size * 0.74 + 50;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-size * 1.05} width={w} height={size * 1.9} rx={size * 0.9} fill={bg} stroke={c} strokeWidth={2.5} />
      <text x={0} y={size * 0.33} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={size} letterSpacing={2} fill={c}>{text}</text>
    </g>
  );
};
