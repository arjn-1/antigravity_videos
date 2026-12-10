// Ep.30 S2/S3 props: equation screen with flying symbols, traffic-pattern overlay, café, self-organising diagram,
// memory-library scenes (face, classroom, book page, conversation, place), recall stream, brain inset.
import React from "react";
import { rng, clamp, ease, lerp } from "../kit/common";
import { Person } from "./people";
import { Brain, Region } from "./brain";

/** Small holo brain inset in a rounded panel with a caption. */
export const BrainInset: React.FC<{ x: number; y: number; f: number; act: Partial<Record<Region, number>>; label: string; k?: number; paths?: number[] }> = ({ x, y, f, act, label, k = 1, paths = [] }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-150} y={-110} width={300} height={230} rx={18} fill="rgba(4,10,20,0.78)" stroke="#7fc8ff" strokeWidth={2} />
      <Brain x={0} y={-10} s={0.27} f={f} act={act} paths={paths} holo={1} />
      <text x={0} y={100} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={17} letterSpacing={2} fill="#bfe8ff">{label}</text>
    </g>
  );
};

/** Digital screen showing a complex equation; `solve` 0..1 reveals the answer. */
export const EquationScreen: React.FC<{ x: number; y: number; w: number; h: number; f: number; solve: number }> = ({ x, y, w, h, f, solve }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={18} fill="#1a1e26" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#0a1424" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-w / 2} y1={-h / 2 + (i + 1) * (h / 9)} x2={w / 2} y2={-h / 2 + (i + 1) * (h / 9)} stroke="#12243a" strokeWidth={1} />)}
    <text x={0} y={-h * 0.22} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={44} fill="#dfefff">∫ x²·sin(x) dx,  x: 0 → π</text>
    <text x={0} y={-h * 0.02} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={34} fill="#9fbfdf">= [−x²cos x + 2x sin x + 2cos x]</text>
    <text x={0} y={h * 0.26} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={60} fill="#5affb0" opacity={clamp(solve)}>= π² − 4  ≈ 5.87</text>
    {solve > 0 && solve < 1 ? <rect x={-w / 2} y={h * 0.12} width={w * solve} height={6} fill="#5affb0" opacity={0.7} /> : null}
    <circle cx={w / 2 - 24} cy={-h / 2 + 22} r={7} fill={solve >= 1 ? "#5affb0" : Math.sin(f * 0.3) > 0 ? "#ffcf5a" : "#4a3a1a"} />
  </g>
);

const SYM = ["∫", "x²", "π", "sin", "cos", "2x", "dx", "=", "+", "−", "0", "4", "√", "∑", "θ", "∂"];
/** Symbols streaming from a screen toward her eyes (ex,ey) and connecting with lines. u 0..1. */
export const SymbolFlow: React.FC<{ sx: number; sy: number; ex: number; ey: number; f: number; u: number; n?: number }> = ({ sx, sy, ex, ey, f, u, n = 22 }) => {
  if (u <= 0) return null;
  const r = rng(30);
  const pts = Array.from({ length: n }).map((_, i) => {
    const a = r(), b = r(), d = r();
    const t = clamp(u * 1.6 - a * 0.6);
    const ox = sx + (b - 0.5) * 600, oy = sy + (d - 0.5) * 260;
    const mx = (ox + ex) / 2 + (b - 0.5) * 300, my = (oy + ey) / 2 - 120 * Math.sin(Math.PI * b);
    const q = ease(t);
    const x = (1 - q) * (1 - q) * ox + 2 * (1 - q) * q * mx + q * q * ex;
    const y = (1 - q) * (1 - q) * oy + 2 * (1 - q) * q * my + q * q * ey;
    return { x, y, s: SYM[i % SYM.length], t };
  });
  return (
    <g style={{ mixBlendMode: "screen" }}>
      {pts.map((p, i) => (i < n - 1 ? <line key={`l${i}`} x1={p.x} y1={p.y} x2={pts[i + 1].x} y2={pts[i + 1].y} stroke="#7fd8ff" strokeWidth={1.5} opacity={0.35 * (1 - pts[i].t * 0.5)} /> : null))}
      {pts.map((p, i) => <text key={i} x={p.x} y={p.y} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34 - 14 * p.t} fill={i % 3 ? "#bfe8ff" : "#ffe08a"} opacity={0.95 * (1 - 0.6 * p.t)}>{p.s}</text>)}
    </g>
  );
};

/** Overlay for CityIntersection at world time t (same car/ped formula): links between movers + optimal route. */
export const TrafficPaths: React.FC<{ t: number; hy: number; k: number; route: number; f: number }> = ({ t, hy, k, route, f }) => {
  if (k <= 0) return null;
  const CARS = [{ lane: 0, sp: 9, off: 0 }, { lane: 0, sp: 9, off: 520 }, { lane: 1, sp: -8, off: 200 }, { lane: 1, sp: -8, off: 760 }, { lane: 0, sp: 9, off: 1040 }];
  const cars = CARS.map((c) => ({ x: (((c.off + t * c.sp) % 1800) + 1800) % 1800 - 400 + 130, y: hy + 110 + c.lane * 140 + 30, dir: Math.sign(c.sp) }));
  const peds = [{ x0: 120, sp: 1.6 }, { x0: 620, sp: -1.4 }, { x0: 380, sp: 1.2 }, { x0: 880, sp: -1.7 }].map((p, i) => ({ x: (((p.x0 + t * p.sp) % 1200) + 1200) % 1200 - 60, y: hy + 420 + (i % 2) * 140 - 160 }));
  const all = [...cars, ...peds];
  return (
    <g opacity={clamp(k)} style={{ mixBlendMode: "screen" }}>
      {cars.map((c, i) => <g key={i}><line x1={c.x} y1={c.y} x2={c.x + c.dir * 220} y2={c.y} stroke="#ffcf5a" strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-f * 3 * c.dir} opacity={0.8} /><circle cx={c.x} cy={c.y} r={14} fill="none" stroke="#ffcf5a" strokeWidth={3} /></g>)}
      {all.map((a, i) => all.slice(i + 1).map((b, j) => Math.hypot(a.x - b.x, a.y - b.y) < 420 ? <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#7fd8ff" strokeWidth={1.5} opacity={0.35} /> : null))}
      {peds.map((p, i) => <circle key={`p${i}`} cx={p.x} cy={p.y} r={12} fill="none" stroke="#7fd8ff" strokeWidth={3} />)}
      {route > 0 ? (() => {
        const d = "M80,1830 L80,1700 Q90,1560 300,1540 L700,1540 Q920,1540 940,1380 L960,1180";
        return <g><path d={d} stroke="#5affb0" strokeWidth={16} fill="none" opacity={0.25} strokeDasharray="2400" strokeDashoffset={2400 * (1 - clamp(route))} /><path d={d} stroke="#5affb0" strokeWidth={6} fill="none" strokeDasharray="2400" strokeDashoffset={2400 * (1 - clamp(route))} /></g>;
      })() : null}
    </g>
  );
};

/** Busy café interior with tables, people moving, a falling cup at (cupX, cupY+fall). */
export const Cafe: React.FC<{ f: number; fall: number }> = ({ f, fall }) => {
  const r = rng(12);
  const peeps = [
    { x0: -100, sp: 2.2, c: "#8a3a3a", skin: "#c89a74", hair: "#3a2a1a", y: 1320, h: 560 },
    { x0: 1200, sp: -1.8, c: "#3a4a6a", skin: "#7a4e30", hair: "#1a1410", y: 1360, h: 600 },
    { x0: 300, sp: 1.0, c: "#5a6a3a", skin: "#e0b48c", hair: "#8a6a3a", y: 1260, h: 480 },
  ];
  return (
    <g>
      <rect x={-600} y={-600} width={2300} height={3200} fill="#4a3428" />
      <rect x={-600} y={300} width={2300} height={500} fill="#5a4030" />
      {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={-200 + i * 260} y={340} width={180} height={300} fill="#f2d8a0" opacity={0.35} /><circle cx={-110 + i * 260} cy={280} r={22} fill="#ffe0a0" /><circle cx={-110 + i * 260} cy={280} r={80} fill="#ffcf80" opacity={0.15} /></g>)}
      <rect x={-600} y={1180} width={2300} height={1500} fill="#6a4a34" />
      {Array.from({ length: 5 }).map((_, i) => <g key={`t${i}`}><ellipse cx={-120 + i * 300} cy={1150} rx={110} ry={20} fill="#3a2418" /><rect x={-126 + i * 300} y={1150} width={12} height={120} fill="#2a1a10" /><rect x={-150 + i * 300 + r() * 60} y={1120} width={26} height={30} rx={4} fill="#f4efe6" /></g>)}
      {peeps.map((p, i) => <Person key={i} outfit="modern" x={((p.x0 + f * p.sp) % 1700 + 1700) % 1700 - 300} y={p.y} h={p.h} c={p.c} c2="#2a2a30" skin={p.skin} hair={p.hair} walk={f * 0.22} t={f} flip={p.sp < 0} mood="neutral" talk={i === 2} />)}
      {/* falling cup */}
      <g transform={`translate(840 ${1150 - 30 + fall * 260}) rotate(${fall * 160})`}><rect x={-16} y={-20} width={32} height={40} rx={5} fill="#f4efe6" /><path d="M16,-10 q12,0 12,10 q0,10 -12,10" stroke="#f4efe6" strokeWidth={5} fill="none" /></g>
      {fall > 0.95 ? Array.from({ length: 8 }).map((_, i) => <path key={`s${i}`} d={`M${840 + (i - 4) * 14},1410 l${(i - 4) * 6},-20 l8,4 Z`} fill="#f4efe6" />) : null}
    </g>
  );
};

/** A diagram that starts as scattered ideas and self-organises into a clear tree. u 0..1. */
export const IdeaTree: React.FC<{ x: number; y: number; f: number; u: number }> = ({ x, y, f, u }) => {
  const r = rng(41);
  const labels = ["CELL", "ENERGY", "ATP", "DNA", "PROTEIN", "RNA", "MITOCHONDRIA", "RIBOSOME", "ENZYME", "GENE"];
  const tree: [number, number][] = [[0, -360], [-280, -150], [280, -150], [-420, 60], [-140, 60], [140, 60], [420, 60], [-280, 260], [0, 260], [280, 260]];
  const edges: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 7], [5, 8], [6, 9]];
  const q = ease(clamp(u));
  const pos = tree.map(([tx, ty], i) => { const sx = (r() - 0.5) * 900, sy = (r() - 0.5) * 700; return [lerp(sx, tx, q) + (1 - q) * 20 * Math.sin(f * 0.1 + i), lerp(sy, ty, q)] as [number, number]; });
  return (
    <g transform={`translate(${x} ${y})`}>
      {edges.map(([a, b], i) => <line key={i} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} stroke="#7fd8ff" strokeWidth={3} opacity={0.15 + 0.7 * q} />)}
      {edges.map(([a, b], i) => { const t = (f * 0.03 + i * 0.2) % 1; return q > 0.6 ? <circle key={`p${i}`} cx={lerp(pos[a][0], pos[b][0], t)} cy={lerp(pos[a][1], pos[b][1], t)} r={6} fill="#ffe08a" /> : null; })}
      {pos.map((p, i) => (
        <g key={`n${i}`} transform={`translate(${p[0]} ${p[1]})`}>
          <rect x={-labels[i].length * 9 - 18} y={-28} width={labels[i].length * 18 + 36} height={56} rx={14} fill={i === 0 ? "#1e6a6a" : "rgba(10,24,40,0.9)"} stroke={q > 0.8 ? "#5affb0" : "#7fd8ff"} strokeWidth={2.5} />
          <text x={0} y={9} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={24} fill="#eaf6ff">{labels[i]}</text>
        </g>
      ))}
    </g>
  );
};

// ---------- memory scenes (drawn in a local box 0..w x 0..h) ----------
export const MemFace: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g><rect width={w} height={h} fill="#c8d8e0" /><Person outfit="modern" x={w / 2} y={h * 1.9} h={h * 2.1} c="#8a4a2a" c2="#2a2a30" skin="#d8a882" hair="#6a3a1a" hairLong mood="smile" /></g>
);
export const MemClass: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g>
    <rect width={w} height={h} fill="#e8dcc0" />
    <rect x={w * 0.12} y={h * 0.12} width={w * 0.76} height={h * 0.36} fill="#2a4a3a" stroke="#8a6a3a" strokeWidth={6} />
    <text x={w * 0.5} y={h * 0.32} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={h * 0.09} fill="#f4f4e8">E = mc²</text>
    {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={w * 0.08 + (i % 3) * w * 0.3} y={h * (0.62 + Math.floor(i / 3) * 0.18)} width={w * 0.24} height={h * 0.06} fill="#8a5a32" /><circle cx={w * 0.2 + (i % 3) * w * 0.3} cy={h * (0.58 + Math.floor(i / 3) * 0.18)} r={h * 0.05} fill={["#3a2a1a", "#6a3a1a", "#1a1410"][i % 3]} /></g>)}
  </g>
);
export const MemBook: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g>
    <rect width={w} height={h} fill="#f4ecd8" />
    <line x1={w / 2} y1={0} x2={w / 2} y2={h} stroke="#c8b898" strokeWidth={4} />
    {Array.from({ length: 11 }).map((_, i) => <g key={i}><rect x={w * 0.06} y={h * 0.1 + i * h * 0.075} width={w * (0.3 + (i % 3) * 0.05)} height={h * 0.022} fill="#5a5040" opacity={0.7} /><rect x={w * 0.56} y={h * 0.1 + i * h * 0.075} width={w * (0.34 - (i % 2) * 0.06)} height={h * 0.022} fill="#5a5040" opacity={0.7} /></g>)}
    <rect x={w * 0.56} y={h * 0.4} width={w * 0.3} height={h * 0.022} fill="#ffcf5a" opacity={0.8} />
  </g>
);
export const MemTalk: React.FC<{ w: number; h: number; f: number }> = ({ w, h, f }) => (
  <g>
    <rect width={w} height={h} fill="#d8c8b0" />
    <rect x={0} y={h * 0.72} width={w} height={h * 0.28} fill="#a88a6a" />
    <Person outfit="modern" x={w * 0.3} y={h * 1.15} h={h * 1.05} c="#1e6a6a" c2="#2a2c32" skin="#a87650" hair="#4a2a1a" hairLong mood="smile" t={f} />
    <Person outfit="modern" x={w * 0.72} y={h * 1.15} h={h * 1.08} c="#6a4a8a" c2="#2a2a30" skin="#7a4e30" hair="#1a1410" mood="smile" talk t={f} flip />
  </g>
);
export const MemPlace: React.FC<{ w: number; h: number; f: number }> = ({ w, h, f }) => (
  <g>
    <rect width={w} height={h * 0.6} fill="#9fd0ef" />
    <circle cx={w * 0.78} cy={h * 0.18} r={h * 0.08} fill="#fff4c8" />
    <path d={`M0,${h * 0.48} L${w * 0.25},${h * 0.28} L${w * 0.45},${h * 0.42} L${w * 0.7},${h * 0.22} L${w},${h * 0.45} L${w},${h * 0.6} L0,${h * 0.6} Z`} fill="#6a8aa8" />
    <rect y={h * 0.6} width={w} height={h * 0.4} fill="#3a7aa8" />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${(i * w) / 5 + ((f * 2) % (w / 5))},${h * (0.68 + (i % 3) * 0.09)} q${w * 0.04},-${h * 0.02} ${w * 0.08},0`} stroke="#bfe8ff" strokeWidth={3} fill="none" />)}
    <rect x={w * 0.6} y={h * 0.5} width={w * 0.07} height={h * 0.16} fill="#e8e0d0" /><path d={`M${w * 0.59},${h * 0.5} L${w * 0.635},${h * 0.43} L${w * 0.68},${h * 0.5} Z`} fill="#c83a2a" />
  </g>
);
