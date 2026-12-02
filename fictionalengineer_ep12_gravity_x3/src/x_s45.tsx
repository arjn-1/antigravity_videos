// Props for Ep12 S4 (structures under 3G) and S5 (adapting): blueprint drawings, hologram
// wireframes (buildings that heat up and bend, a human body, a scientist, redesigned vehicles).
import React from "react";
import { BP, Label, Trace, thin } from "./film/blueprint";
import { HC, HT } from "./film/hud";

// ---------- colour helpers ----------
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a: string, b: string, t: number) => {
  const A = hx(a), B = hx(b), k = Math.max(0, Math.min(1, t));
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`;
};
// stress 0..1: cyan → orange → red
export const heat = (s: number) => (s < 0.5 ? mix(HC.cy, HC.or, s * 2) : mix(HC.or, HC.red, (s - 0.5) * 2));

// ---------- BLUEPRINT ----------
// Skyscraper elevation, centre-bottom at (x,y). k traces it on.
export const BPTower: React.FC<{ x: number; y: number; w?: number; h?: number; k: number; floors?: number }> = ({ x, y, w = 300, h = 860, k, floors = 14 }) => {
  const L = x - w / 2, R = x + w / 2, T = y - h;
  const fl = Array.from({ length: floors - 1 }, (_, i) => T + ((i + 1) * h) / floors);
  return (
    <g>
      <Trace d={`M${L},${y} V${T} H${R} V${y}`} k={k * 1.3} w={6} />
      <Trace d={`M${x - 30},${T} V${T - 70} M${x + 30},${T} V${T - 50}`} k={k * 1.3 - 0.4} w={4} />
      {fl.map((fy, i) => <Trace key={i} d={`M${L},${fy} H${R}`} k={k * 2 - 0.5 - i * 0.03} w={2.6} />)}
      {k > 0.6 ? fl.map((fy, i) => [0, 1, 2, 3].map((j) => (
        <rect key={`${i}-${j}`} x={L + 22 + j * ((w - 44) / 4)} y={fy - h / floors + 14} width={(w - 44) / 4 - 16} height={h / floors - 28} {...thin} strokeWidth={1.6} opacity={Math.min(1, (k - 0.6) * 4)} />
      ))) : null}
      <Trace d={`M${L - 120},${y} H${R + 120}`} k={k * 1.4} w={5} />
      {k > 0.8 ? Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${L - 120 + i * 37},${y} l-24,28`} {...thin} strokeWidth={2} />) : null}
    </g>
  );
};

// Suspension-free beam bridge, deck sagging by `sag` px at mid-span.
export const BPBridge: React.FC<{ y: number; sag: number; k: number }> = ({ y, sag, k }) => (
  <g>
    <Trace d={`M90,${y} Q540,${y + sag * 2} 990,${y}`} k={k * 1.3} w={7} />
    <Trace d={`M90,${y + 40} Q540,${y + 40 + sag * 2} 990,${y + 40}`} k={k * 1.3 - 0.1} w={4} />
    {[300, 540, 780].map((px, i) => {
      const t = (px - 90) / 900, dy = 4 * t * (1 - t) * sag;
      return <Trace key={i} d={`M${px - 30},${y + 40 + dy} L${px - 50},${y + 320} M${px + 30},${y + 40 + dy} L${px + 50},${y + 320}`} k={k * 1.5 - 0.3 - i * 0.1} w={5} />;
    })}
    <Trace d={`M60,${y + 320} H1020`} k={k * 1.4 - 0.2} w={4} />
    {k > 0.8 ? Array.from({ length: 12 }, (_, i) => {
      const x0 = 120 + i * 72, t = (x0 + 30 - 90) / 900, dy = 4 * t * (1 - t) * sag;
      return <path key={i} d={`M${x0},${y + dy} l36,40 l36,-40`} {...thin} strokeWidth={1.8} />;
    }) : null}
  </g>
);

// A blueprint engineer with a hard hat and torch, feet at (x,y), facing right.
export const BPEngineer: React.FC<{ x: number; y: number; s?: number; k?: number; point?: number }> = ({ x, y, s = 1, k = 1, point = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Trace d="M-20,0 L0,-150 L20,0 M0,-150 L0,-290" k={k * 1.4} w={6} />
    <Trace d="M0,-280 m-34,-36 a34,34 0 1 1 68,0 a34,34 0 1 1 -68,0" k={k * 1.4 - 0.2} w={5} />
    <Trace d="M-46,-352 Q0,-410 46,-352 Z M-58,-350 H58" k={k * 1.4 - 0.3} w={5} />
    <Trace d={`M0,-260 L-50,-190 L-20,-150 M0,-260 L${60 + point * 40},${-230 - point * 50}`} k={k * 1.4 - 0.4} w={5} />
    <rect x={-80} y={-220} width={56} height={74} {...thin} strokeWidth={3} opacity={k > 0.9 ? 1 : 0} />
  </g>
);

// ---------- HOLOGRAM ----------
// Wireframe tower whose floors heat up with stress and shear sideways by `bend` (0..1); cracks when bend > 0.4.
export const HoloTower: React.FC<{ x: number; y: number; w: number; h: number; stress: number; bend?: number; floors?: number; ok?: boolean; label?: string }> = ({ x, y, w, h, stress, bend = 0, floors = 12, ok, label }) => {
  const pts = Array.from({ length: floors + 1 }, (_, i) => {
    const t = i / floors;
    const dx = bend * 160 * t * t;
    return { y: y - t * h, l: x - w / 2 + dx, r: x + w / 2 + dx * 1.05, t };
  });
  return (
    <g>
      {pts.slice(0, -1).map((p, i) => {
        const q = pts[i + 1];
        const s = Math.min(1, stress * (1.25 - p.t));
        const c = heat(s);
        return (
          <g key={i}>
            <path d={`M${p.l},${p.y} L${p.r},${p.y} L${q.r},${q.y} L${q.l},${q.y} Z`} fill={c} fillOpacity={0.12 + 0.18 * s} stroke={c} strokeWidth={3} />
            <path d={`M${p.l},${p.y} L${q.r},${q.y} M${p.r},${p.y} L${q.l},${q.y}`} stroke={c} strokeWidth={1.4} opacity={0.6} />
          </g>
        );
      })}
      {bend > 0.4 ? [0.18, 0.32, 0.5].map((t, i) => {
        const p = pts[Math.round(t * floors)];
        const k = Math.min(1, (bend - 0.4) * 3 - i * 0.3);
        if (k <= 0) return null;
        return <path key={i} d={`M${p.l},${p.y} l${30 * k},${-14 * k} l${-12 * k},${-20 * k} l${40 * k},${-10 * k} l${-6 * k},${-26 * k}`} stroke={HC.red} strokeWidth={6} fill="none" strokeLinejoin="round" />;
      }) : null}
      {label ? <HT x={x + bend * 60} y={y - h - 40} s={28} a="middle" c={ok ? HC.green : bend > 0.3 ? HC.red : HC.or}>{label}</HT> : null}
    </g>
  );
};

// Human body wireframe (Sam), feet at (x,y), height ~ 620*s. strain 0..1 bends the knees and drops the shoulders.
export const WireHuman: React.FC<{ x: number; y: number; s?: number; strain?: number; c?: string; t?: number }> = ({ x, y, s = 1, strain = 0, c = HC.cy, t = 0 }) => {
  const kn = strain * 50, sh = strain * 30;
  const d = [
    `M-40,0 L${-50 - kn * 0.4},-150 L-34,-300`, `M40,0 L${50 + kn * 0.4},-150 L34,-300`,
    `M-60,${-300} L-70,${-500 + sh} L70,${-500 + sh} L60,-300 Z`,
    `M-70,${-490 + sh} L-110,${-370 + sh} L-100,${-250 + sh}`, `M70,${-490 + sh} L110,${-370 + sh} L100,${-250 + sh}`,
    `M-14,${-500 + sh} V${-525 + sh}`,
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {d.map((p, i) => <path key={i} d={p} stroke={c} strokeWidth={5} fill={i === 2 ? c : "none"} fillOpacity={0.08} strokeLinejoin="round" strokeLinecap="round" />)}
      <ellipse cx={0} cy={-580 + sh} rx={52} ry={60} stroke={c} strokeWidth={5} fill={c} fillOpacity={0.08} />
      {[-0.6, -0.2, 0.2, 0.6].map((k, i) => <path key={i} d={`M${-52 * Math.cos(Math.asin(k))},${-580 + sh + k * 60} H${52 * Math.cos(Math.asin(k))}`} stroke={c} strokeWidth={1.4} opacity={0.6} />)}
      {[-440, -380, -330].map((yy, i) => <path key={i} d={`M-66,${yy + sh * (1 - i * 0.3)} H66`} stroke={c} strokeWidth={1.4} opacity={0.5} />)}
      {/* scanning bar */}
      <rect x={-120} y={-640 + ((t * 9) % 660)} width={240} height={6} fill={c} opacity={0.5} />
    </g>
  );
};

// Holographic scientist portrait (head + shoulders) at (x,y) centre of face; mouth opens by `talk` 0..1.
export const HoloScientist: React.FC<{ x: number; y: number; s?: number; talk: number; blink?: boolean }> = ({ x, y, s = 1, talk, blink }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-230,330 C-220,170 -120,140 0,140 C120,140 220,170 230,330 Z" fill={HC.white} fillOpacity={0.12} stroke={HC.cy} strokeWidth={5} />
    <path d="M-60,150 L0,260 L60,150" stroke={HC.cy} strokeWidth={5} fill="none" />
    <path d="M-120,170 L-60,330 M120,170 L60,330" stroke={HC.cy} strokeWidth={3} opacity={0.7} />
    <rect x={-22} y={90} width={44} height={60} fill={HC.cy} fillOpacity={0.1} stroke={HC.cy} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={105} ry={125} fill={HC.cy} fillOpacity={0.1} stroke={HC.cy} strokeWidth={5} />
    <path d="M-108,-20 C-120,-120 -40,-150 10,-140 C80,-150 125,-90 108,-20 C96,-70 60,-96 0,-92 C-50,-96 -90,-72 -108,-20 Z" fill={HC.cy} fillOpacity={0.35} stroke={HC.cy} strokeWidth={4} />
    {[-42, 42].map((ex) => (
      <g key={ex}>
        <circle cx={ex} cy={-5} r={30} fill="none" stroke={HC.white} strokeWidth={5} />
        {blink ? <path d={`M${ex - 12},-5 H${ex + 12}`} stroke={HC.white} strokeWidth={5} /> : <circle cx={ex} cy={-5} r={8} fill={HC.white} />}
      </g>
    ))}
    <path d="M-12,-5 H12" stroke={HC.white} strokeWidth={5} />
    <path d="M-50,-52 L-20,-46 M50,-52 L20,-46" stroke={HC.white} strokeWidth={6} strokeLinecap="round" />
    <ellipse cx={0} cy={66} rx={30} ry={4 + talk * 18} fill={HC.bg2} stroke={HC.white} strokeWidth={5} />
  </g>
);

// Redesigned 3G vehicle: low, wide, six reinforced wheels. Centre-bottom at (x,y).
export const HoloRover: React.FC<{ x: number; y: number; s?: number; c?: string; spin?: number }> = ({ x, y, s = 1, c = HC.cy, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-260,-60 L-220,-150 L180,-150 L260,-60 Z" fill={c} fillOpacity={0.12} stroke={c} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-150,-150 L-120,-200 L110,-200 L140,-150" fill="none" stroke={c} strokeWidth={4} />
    {[-180, 0, 180].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-50} r={50} fill={HC.bg2} stroke={c} strokeWidth={7} />
        <circle cx={wx} cy={-50} r={22} fill="none" stroke={c} strokeWidth={4} />
        {[0, 1, 2].map((j) => { const a = spin + (j * Math.PI * 2) / 3; return <path key={j} d={`M${wx},-50 L${wx + Math.cos(a) * 46},${-50 + Math.sin(a) * 46}`} stroke={c} strokeWidth={3} />; })}
      </g>
    ))}
  </g>
);

// Braced column pair (stronger structure), bottom at y.
export const HoloBraced: React.FC<{ x: number; y: number; h: number; k: number; c?: string }> = ({ x, y, h, k, c = HC.green }) => (
  <g opacity={k}>
    <rect x={x - 130} y={y - h} width={50} height={h} fill={c} fillOpacity={0.15} stroke={c} strokeWidth={5} />
    <rect x={x + 80} y={y - h} width={50} height={h} fill={c} fillOpacity={0.15} stroke={c} strokeWidth={5} />
    {Array.from({ length: 4 }, (_, i) => {
      const y0 = y - (i * h) / 4, y1 = y - ((i + 1) * h) / 4;
      return <path key={i} d={`M${x - 80},${y0} L${x + 80},${y1} M${x + 80},${y0} L${x - 80},${y1} M${x - 80},${y1} H${x + 80}`} stroke={c} strokeWidth={4} />;
    })}
    <rect x={x - 170} y={y - h - 40} width={340} height={40} fill={c} fillOpacity={0.2} stroke={c} strokeWidth={5} />
  </g>
);

export { BP, Label, thin };
