// Ep.18 ocean kit (vertical 1080x1920): water by depth, god rays, caustics, bubbles, marine snow,
// the surface seen from below, fish schools, turtle, ray, kelp, coral, rocks, and a swimming
// explorer wrapper around the shared Person rig (with working gills). Cheap to render: no SVG filters.
import React from "react";
import { rng, clamp, lerp } from "../kit/common";
import { Person, CAST } from "./people";
import { mix } from "./arch";

export const OW = 1080, OH = 1920;
/** water colour at depth d (0 = just below surface, 1 = abyss) */
export const waterTop = (d: number) => d < 0.5 ? mix("#3fc3e0", "#0a4a7a", d * 2) : mix("#0a4a7a", "#020814", (d - 0.5) * 2);
export const waterBot = (d: number) => d < 0.5 ? mix("#0e6a9a", "#05264a", d * 2) : mix("#05264a", "#010308", (d - 0.5) * 2);

export const OceanDefs: React.FC<{ d: number; id?: string }> = ({ d, id = "o" }) => (
  <>
    <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={waterTop(d)} /><stop offset="1" stopColor={waterBot(d)} /></linearGradient>
    <linearGradient id={`${id}-ray`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8fbff" stopOpacity={0.45} /><stop offset="1" stopColor="#e8fbff" stopOpacity={0} /></linearGradient>
    <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#9ff6ff" stopOpacity={0.8} /><stop offset="1" stopColor="#9ff6ff" stopOpacity={0} /></radialGradient>
    <radialGradient id={`${id}-vig`} cx="0.5" cy="0.45" r="0.75"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000814" stopOpacity={0.7} /></radialGradient>
  </>
);

export const Water: React.FC<{ id?: string }> = ({ id = "o" }) => <rect x={-2000} y={-2000} width={5080} height={5920} fill={`url(#${id}-water)`} />;

/** Sun rays slanting down from the surface; k = strength (fade with depth). */
export const GodRays: React.FC<{ f: number; k?: number; id?: string; n?: number; x0?: number }> = ({ f, k = 1, id = "o", n = 7, x0 = -200 }) => {
  if (k <= 0) return null;
  return (
    <g opacity={k} style={{ mixBlendMode: "screen" }}>
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + i * 220 + Math.sin(f * 0.02 + i * 1.7) * 40;
        const w = 60 + (i % 3) * 50;
        return <polygon key={i} points={`${x},-50 ${x + w},-50 ${x + w + 260},2000 ${x + 120},2000`} fill={`url(#${id}-ray)`} opacity={0.35 + 0.25 * Math.sin(f * 0.03 + i)} />;
      })}
    </g>
  );
};

/** Dancing caustic light: two families of wavy bright lines crossing into a shimmering net. */
export const Caustics: React.FC<{ f: number; x?: number; y?: number; w?: number; h?: number; k?: number; seed?: number }> = ({ f, x = 0, y = 0, w = OW, h = OH, k = 0.16, seed = 2 }) => {
  if (k <= 0) return null;
  const lines: React.ReactNode[] = [];
  const step = 120;
  for (let fam = 0; fam < 2; fam++) {
    for (let i = -2; i < (fam ? w : h) / step + 2; i++) {
      let d = "";
      for (let j = 0; j <= 16; j++) {
        const u = j / 16;
        const along = fam ? y + u * h : x + u * w;
        const off = i * step + Math.sin(u * 9 + f * 0.06 + i * 1.3 + seed) * 26 + Math.sin(u * 23 - f * 0.04 + i) * 9;
        const px = fam ? x + off : along, py = fam ? along : y + off;
        d += `${j ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)} `;
      }
      lines.push(<path key={`${fam}-${i}`} d={d} stroke="#e6fdff" strokeWidth={2.5 + 1.5 * Math.sin(f * 0.05 + i)} fill="none" opacity={0.5} strokeLinejoin="round" />);
    }
  }
  return <g opacity={k} style={{ mixBlendMode: "screen" }}>{lines}</g>;
};

/** Rising bubbles from (x,y). spread = horizontal jitter. */
export const Bubbles: React.FC<{ f: number; x: number; y: number; n?: number; seed?: number; spread?: number; rise?: number; size?: number; op?: number }> = ({ f, x, y, n = 14, seed = 1, spread = 30, rise = 600, size = 1, op = 0.85 }) => {
  const r = rng(seed);
  return (
    <g opacity={op}>
      {Array.from({ length: n }).map((_, i) => {
        const period = 50 + r() * 50, ph = r() * period, sz = (4 + r() * 10) * size;
        const t = ((f + ph) % period) / period;
        const bx = x + (r() - 0.5) * spread + Math.sin(t * 9 + i) * 10;
        const by = y - t * rise;
        return <g key={i} opacity={1 - t * 0.7}><circle cx={bx} cy={by} r={sz} fill="#dffcff" fillOpacity={0.15} stroke="#e8fdff" strokeWidth={2} /><circle cx={bx - sz * 0.35} cy={by - sz * 0.35} r={sz * 0.25} fill="#fff" /></g>;
      })}
    </g>
  );
};

/** Drifting particles ("marine snow"); glow=true for bioluminescent specks in the deep. */
export const Snow: React.FC<{ f: number; n?: number; seed?: number; glow?: boolean; op?: number }> = ({ f, n = 80, seed = 3, glow, op = 0.6 }) => {
  const r = rng(seed);
  return (
    <g opacity={op}>
      {Array.from({ length: n }).map((_, i) => {
        const x0 = r() * OW, y0 = r() * OH, sp = 0.2 + r() * 0.6, s = 1 + r() * 3;
        const x = ((x0 + Math.sin(f * 0.01 + i) * 40 + f * 0.15) % OW + OW) % OW;
        const y = ((y0 + f * sp) % OH + OH) % OH;
        return <circle key={i} cx={x} cy={y} r={glow ? s * 1.6 : s} fill={glow ? (i % 3 ? "#6ff6ff" : "#b08aff") : "#d8f2ff"} opacity={glow ? 0.4 + 0.6 * Math.abs(Math.sin(f * 0.05 + i)) : 0.3 + r() * 0.4} />;
      })}
    </g>
  );
};

/** The water surface seen from below (Snell's window shimmer); y = surface line. */
export const SurfaceBelow: React.FC<{ f: number; y: number; k?: number }> = ({ f, y, k = 1 }) => (
  <g opacity={k}>
    <path d={`M-200,${y} ${Array.from({ length: 24 }).map((_, i) => `Q${-200 + i * 70 + 35},${y + Math.sin(f * 0.12 + i) * 16} ${-200 + (i + 1) * 70},${y}`).join(" ")} L1300,${y - 400} L-200,${y - 400} Z`} fill="#bff4ff" opacity={0.55} />
    {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${-100 + i * 80},${y + 6 + Math.sin(f * 0.1 + i * 2) * 8} q30,-14 60,0`} stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.6} />)}
  </g>
);

/** A small reef fish facing right (flip for left); tail wags with f. */
export const Fish: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string; f?: number; flip?: boolean; kind?: "tang" | "clown" | "silver" }> = ({ x, y, s = 1, c = "#ffcf3a", c2 = "#2a5aa8", f = 0, flip, kind = "tang" }) => {
  const w = Math.sin(f * 0.5) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M-38,0 L${-62},${-18 + w} L${-62},${18 + w} Z`} fill={kind === "silver" ? "#a8c8d8" : c} />
      <ellipse cx={0} cy={0} rx={44} ry={kind === "silver" ? 12 : 24} fill={kind === "silver" ? "#cfe6f0" : c} />
      {kind === "clown" ? <><rect x={-14} y={-24} width={9} height={48} fill="#fff" /><rect x={12} y={-22} width={8} height={44} fill="#fff" /></> : null}
      {kind === "tang" ? <path d="M-30,-8 Q0,-20 30,-6" stroke={c2} strokeWidth={6} fill="none" /> : null}
      {kind === "silver" ? <path d="M-36,0 H36" stroke="#7fa0b0" strokeWidth={2} /> : null}
      <circle cx={26} cy={-4} r={4} fill="#111" />
    </g>
  );
};

/** A school of fish swirling around (cx,cy). */
export const School: React.FC<{ f: number; cx: number; cy: number; n?: number; r?: number; seed?: number; kind?: "tang" | "clown" | "silver"; s?: number; speed?: number }> = ({ f, cx, cy, n = 30, r: R = 220, seed = 5, kind = "silver", s = 0.6, speed = 0.02 }) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const a = f * speed * (0.8 + r() * 0.4) + (i / n) * Math.PI * 2;
        const rr = R * (0.5 + r() * 0.5);
        const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.45 + (r() - 0.5) * 60;
        return <Fish key={i} x={x} y={y} s={s * (0.8 + r() * 0.4)} f={f + i * 3} kind={kind} flip={Math.sin(a) < 0} />;
      })}
    </g>
  );
};

export const Turtle: React.FC<{ x: number; y: number; s?: number; f?: number; flip?: boolean }> = ({ x, y, s = 1, f = 0, flip }) => {
  const fl = Math.sin(f * 0.08) * 22;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M-40,-30 Q-90,${-80 - fl} -150,${-60 - fl} Q-90,-30 -40,-10 Z`} fill="#7a8a4a" />
      <path d={`M-40,30 Q-90,${80 + fl} -150,${60 + fl} Q-90,30 -40,10 Z`} fill="#6a7a3a" />
      <path d={`M80,-20 Q120,${-50 + fl * 0.5} 150,${-40 + fl * 0.5} Q120,-14 80,-4 Z`} fill="#7a8a4a" />
      <ellipse cx={0} cy={0} rx={110} ry={70} fill="#6a5a2a" />
      {[[-40, -20], [10, -30], [50, -6], [-20, 24], [30, 30], [-60, 10]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={26} ry={18} fill="#8a7a3a" stroke="#4a3a1a" strokeWidth={3} />)}
      <ellipse cx={132} cy={0} rx={38} ry={26} fill="#8a9a5a" />
      <circle cx={150} cy={-8} r={5} fill="#111" />
    </g>
  );
};

export const Ray: React.FC<{ x: number; y: number; s?: number; f?: number; c?: string }> = ({ x, y, s = 1, f = 0, c = "#2a3a4a" }) => {
  const wv = Math.sin(f * 0.07) * 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0,-30 Q-140,${-10 - wv} -260,${20 - wv} Q-120,40 0,60 Q120,40 260,${20 - wv} Q140,${-10 - wv} 0,-30 Z`} fill={c} />
      <path d="M0,60 Q10,200 -20,320" stroke={c} strokeWidth={8} fill="none" />
      <path d={`M-60,0 Q0,-14 60,0`} stroke="#ffffff" strokeOpacity={0.15} strokeWidth={10} fill="none" />
    </g>
  );
};

export const Kelp: React.FC<{ x: number; y: number; h?: number; f?: number; seed?: number; c?: string }> = ({ x, y, h = 800, f = 0, seed = 1, c = "#3a7a3a" }) => {
  const n = 10, r = rng(seed);
  let d = `M${x},${y}`;
  const leaves: React.ReactNode[] = [];
  for (let i = 1; i <= n; i++) {
    const yy = y - (h / n) * i;
    const xx = x + Math.sin(f * 0.03 + i * 0.6 + seed) * (i * 6);
    d += ` L${xx},${yy}`;
    const side = i % 2 ? 1 : -1;
    leaves.push(<path key={i} d={`M${xx},${yy} q${side * 50},${-20 - r() * 20} ${side * 80},${10}`} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} />);
  }
  return <g><path d={d} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />{leaves}</g>;
};

const CORAL_C = ["#ff6a6a", "#ff9a4a", "#ffd24a", "#c86aff", "#4ae0c8", "#ff4a9a"];
/** A clump of coral (branching + brain + fan) on a base at (x,y). */
export const Coral: React.FC<{ x: number; y: number; s?: number; seed?: number; f?: number; dim?: number }> = ({ x, y, s = 1, seed = 1, f = 0, dim = 0 }) => {
  const r = rng(seed);
  const parts: React.ReactNode[] = [];
  for (let i = 0; i < 6; i++) {
    const c = CORAL_C[Math.floor(r() * CORAL_C.length)];
    const px = (r() - 0.5) * 260, kind = r();
    if (kind < 0.4) {
      const br = Array.from({ length: 5 }).map((_, j) => { const a = -90 + (j - 2) * 22 + Math.sin(f * 0.02 + j) * 3; const l = 60 + r() * 80; return `M${px},0 L${px + Math.cos((a * Math.PI) / 180) * l},${Math.sin((a * Math.PI) / 180) * l}`; }).join(" ");
      parts.push(<path key={i} d={br} stroke={c} strokeWidth={16} strokeLinecap="round" fill="none" />);
    } else if (kind < 0.7) {
      parts.push(<g key={i}><ellipse cx={px} cy={-30} rx={60} ry={40} fill={c} /><path d={`M${px - 44},-36 q20,-16 40,0 t40,0 M${px - 40},-20 q20,-16 40,0 t36,0`} stroke="#000" strokeOpacity={0.18} strokeWidth={5} fill="none" /></g>);
    } else {
      parts.push(<path key={i} d={`M${px},0 Q${px - 90},-120 ${px - 40},-190 Q${px},-210 ${px + 40},-190 Q${px + 90},-120 ${px},0 Z`} fill={c} opacity={0.85} />);
    }
  }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{parts}{dim > 0 ? <rect x={-200} y={-260} width={400} height={280} fill="#021428" opacity={dim} /> : null}</g>;
};

/** Rocky seabed / arch. */
export const Rocks: React.FC<{ y: number; c?: string; seed?: number; amp?: number }> = ({ y, c = "#1f4a5a", seed = 4, amp = 120 }) => {
  const r = rng(seed);
  const pts = Array.from({ length: 14 }).map((_, i) => `${-200 + i * 110},${y - r() * amp}`);
  return <path d={`M-300,${y + 2000} L-300,${y} L${pts.join(" L")} L1400,${y} L1400,${y + 2000} Z`} fill={c} />;
};

/**
 * The explorer swimming: the shared Person rig rotated to horizontal, flutter-kicking, with gills breathing.
 * dir 1 = swimming right, -1 = left. pitch tilts the body (deg).
 */
export const Swimmer: React.FC<{ x: number; y: number; h?: number; f: number; dir?: 1 | -1; pitch?: number; gills?: number; who?: Partial<React.ComponentProps<typeof Person>>; bubbles?: boolean; mood?: "neutral" | "smile" | "worried" | "stern" }> = ({ x, y, h = 600, f, dir = 1, pitch = 0, gills, who = CAST.explorer, bubbles = true, mood = "smile" }) => {
  const g = gills ?? 0.5 + 0.5 * Math.sin(f * 0.18);
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${dir * (78 + pitch)})`}>
        <Person {...who} x={0} y={h * 0.5} h={h} walk={f * 0.35} aL={170} aR={170} eL={6} eR={6} gills={g} mood={mood} t={f} />
      </g>
      {bubbles ? <Bubbles f={f} x={x + dir * h * 0.45} y={y - 20} n={6} spread={20} rise={500} size={0.8} seed={Math.floor(x)} /> : null}
    </g>
  );
};

/** Close-up of the explorer's head and neck in side profile (facing right) with three gill slits on the
 * side of the neck behind the jaw that flare open and closed. open 0..1 */
export const GillCloseUp: React.FC<{ x: number; y: number; s?: number; open: number; who?: { skin?: string; hair?: string }; eye?: number }> = ({ x, y, s = 1, open, who = CAST.explorer, eye = 1 }) => {
  const skin = who.skin || "#a87650", hair = who.hair || "#2a1a10";
  const o = clamp(open);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* suit collar + shoulders */}
      <path d="M-300,560 Q-290,260 -120,210 L110,210 Q290,260 320,560 Z" fill="#1d4a5a" />
      <path d="M-120,212 Q0,236 110,212" stroke="#e8823a" strokeWidth={10} fill="none" />
      {/* neck */}
      <path d="M-110,-40 Q-122,110 -116,225 L84,225 Q76,120 80,20 Z" fill={skin} />
      {/* head profile */}
      <path d="M-150,-170 Q-160,-360 20,-372 Q150,-372 182,-250 Q190,-215 176,-196 Q214,-160 214,-146 Q212,-128 186,-124 Q196,-106 188,-96 Q198,-84 186,-70 Q190,-40 166,-20 Q120,10 60,12 Q-10,10 -60,-20 Q-120,-50 -150,-170 Z" fill={skin} />
      <path d="M60,12 Q-10,10 -60,-20" stroke="#000" strokeOpacity={0.18} strokeWidth={8} fill="none" />
      {/* hair */}
      <path d="M-160,-180 Q-175,-380 20,-392 Q170,-390 190,-262 Q140,-320 40,-318 Q-60,-316 -100,-250 Q-110,-200 -160,-180 Z" fill={hair} />
      {/* ear */}
      <path d="M-60,-200 q-40,10 -40,60 q0,46 40,52 q16,-56 0,-112 Z" fill={skin} stroke="#000" strokeOpacity={0.2} strokeWidth={4} />
      {/* eye + brow + lips */}
      <ellipse cx={130} cy={-196} rx={16} ry={11 * eye} fill="#1b1410" />
      <path d="M100,-232 q34,-12 62,0" stroke={hair} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M170,-96 q12,4 18,-2" stroke="#6a2a20" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* shadow side of the neck */}
      <path d="M-110,-40 Q-122,110 -116,225 L-80,225 Q-86,110 -70,-20 Z" fill="#000" opacity={0.12} />
      {/* gills: three slanted slits on the side of the neck, behind the jaw */}
      {[0, 1, 2].map((k) => {
        const yy = 40 + k * 46, xx = -76 + k * 6;
        const oo = o * (1 - k * 0.1);
        return (
          <g key={k} transform={`rotate(-14 ${xx + 60} ${yy})`}>
            <path d={`M${xx},${yy} Q${xx + 52},${yy - 10 - oo * 16} ${xx + 104},${yy} Q${xx + 52},${yy + 6 + oo * 22} ${xx},${yy} Z`} fill={oo > 0.08 ? "#7a1f2e" : "none"} />
            {oo > 0.15 ? Array.from({ length: 6 }).map((_, j) => <path key={j} d={`M${xx + 16 + j * 14},${yy - 2} v${4 + oo * 16}`} stroke="#d9707e" strokeWidth={4} strokeLinecap="round" />) : null}
            <path d={`M${xx},${yy} Q${xx + 52},${yy - 10 - oo * 16} ${xx + 104},${yy}`} stroke="#6a3a28" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};
