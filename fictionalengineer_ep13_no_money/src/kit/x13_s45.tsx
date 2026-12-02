// Ep.13 S4/S5 ukiyo-e helpers: blossom trees and petals, lanterns, garden beds, rice sacks, the
// warehouse, the lit palace, a medicine cabinet, a bolt of silk, market stalls, lightning.
import React from "react";
import { UK } from "./uki";
import { rng } from "./common";

const ink = { stroke: UK.sumi, strokeWidth: 3.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// Cherry tree (sakura) with a flat pink canopy of blossom clusters.
export const SakuraTree: React.FC<{ x: number; y: number; s?: number; seed?: number; sway?: number }> = ({ x, y, s = 1, seed = 1, sway = 0 }) => {
  const r = rng(seed);
  const clusters = Array.from({ length: 9 }, () => ({ x: (r() - 0.5) * 300, y: -250 - r() * 140, rr: 50 + r() * 34 }));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-18,0 C-14,-80 -40,-150 -10,-230 M-10,-230 C-60,-260 -110,-280 -140,-300 M-6,-220 C40,-270 90,-280 130,-310" fill="none" stroke={UK.sumi} strokeWidth={24} strokeLinecap="round" />
      <path d="M-18,0 C-14,-80 -40,-150 -10,-230 M-10,-230 C-60,-260 -110,-280 -140,-300 M-6,-220 C40,-270 90,-280 130,-310" fill="none" stroke="#5a4030" strokeWidth={16} strokeLinecap="round" />
      <g transform={`translate(${sway} 0)`}>
        {clusters.map((c, i) => <ellipse key={i} cx={c.x} cy={c.y} rx={c.rr} ry={c.rr * 0.72} fill={i % 3 ? "#f3c1c6" : UK.rose} {...ink} />)}
        {clusters.map((c, i) => <circle key={"d" + i} cx={c.x + 10} cy={c.y - 6} r={5} fill="#fff" opacity={0.85} />)}
      </g>
    </g>
  );
};

// Drifting blossom petals over the whole frame.
export const Petals: React.FC<{ f: number; n?: number; seed?: number; c?: string }> = ({ f, n = 26, seed = 4, c = "#f6c9cf" }) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x0 = r() * 1300 - 100, y0 = r() * 2000, sp = 1.2 + r() * 1.8, ph = r() * 6;
        const y = ((y0 + f * sp * 2) % 2100) - 100;
        const x = ((x0 - f * sp * 1.3 + Math.sin(f * 0.04 + ph) * 30) % 1300 + 1300) % 1300 - 100;
        return <ellipse key={i} cx={x} cy={y} rx={9} ry={5} fill={c} stroke={UK.sumi} strokeWidth={1.4} transform={`rotate(${(f * 3 + i * 40) % 360} ${x} ${y})`} />;
      })}
    </g>
  );
};

export const Lantern: React.FC<{ x: number; y: number; s?: number; glow?: number; swing?: number }> = ({ x, y, s = 1, glow = 1, swing = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${swing}) scale(${s})`}>
    {glow > 0 ? <circle cx={0} cy={40} r={70} fill="#ffd27a" opacity={0.28 * glow} /> : null}
    <path d="M0,-30 V0" {...ink} />
    <path d="M-12,0 H12 V6 H-12 Z" fill={UK.sumi} />
    <ellipse cx={0} cy={40} rx={30} ry={36} fill={glow > 0.5 ? "#f08a4a" : UK.ver} {...ink} />
    <path d="M-28,28 H28 M-29,40 H29 M-28,52 H28" stroke={UK.sumi} strokeWidth={1.6} />
    <path d="M-12,76 H12 V82 H-12 Z" fill={UK.sumi} />
  </g>
);

export const GardenBed: React.FC<{ x: number; y: number; w: number; grow?: number; c?: string; seed?: number }> = ({ x, y, w, grow = 1, c = UK.sage, seed = 2 }) => {
  const r = rng(seed);
  const n = Math.floor(w / 46);
  return (
    <g>
      <path d={`M${x},${y} h${w} l-14,30 h${-w + 28} Z`} fill="#7a5638" {...ink} />
      {Array.from({ length: n }, (_, i) => {
        const px = x + 24 + i * 46, h = (26 + r() * 22) * grow;
        return <g key={i}><path d={`M${px},${y} q-14,${-h} -4,${-h * 1.2} q8,${h * 0.4} 4,${h * 1.2} q10,${-h} 16,${-h * 0.9}`} fill={c} {...ink} strokeWidth={2.4} />
          {i % 3 === 0 && grow > 0.6 ? <circle cx={px} cy={y - h * 0.9} r={7} fill={UK.ver} {...ink} strokeWidth={2} /> : null}</g>;
      })}
    </g>
  );
};

export const RiceSack: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-34,0 Q-40,-50 -24,-70 L-16,-82 H16 L24,-70 Q40,-50 34,0 Q0,8 -34,0 Z" fill={UK.cream} {...ink} />
    <path d="M-18,-74 Q0,-66 18,-74" fill="none" stroke={UK.tan} strokeWidth={5} />
    <path d="M-14,-40 h28 M-10,-28 h20" stroke={UK.ver} strokeWidth={3} />
  </g>
);

export const Stall: React.FC<{ x: number; y: number; s?: number; empty?: number; c?: string }> = ({ x, y, s = 1, empty = 0, c = UK.ver }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-100,-160 L-110,-190 H110 L100,-160 Z" fill={c} {...ink} />
    {[-80, -40, 0, 40, 80].map((px) => <path key={px} d={`M${px},-190 v30`} stroke={UK.cream} strokeWidth={8} />)}
    <path d="M-92,-160 V0 M92,-160 V0" {...ink} strokeWidth={6} />
    <path d="M-100,-60 H100 V-40 H-100 Z" fill={UK.tan} {...ink} />
    {[-60, -20, 20, 60].map((px, i) => i / 4 >= empty ? <circle key={px} cx={px} cy={-74} r={14} fill={i % 2 ? UK.sage : UK.ochre} {...ink} /> : null)}
  </g>
);

export const Warehouse: React.FC<{ x: number; y: number; s?: number; open?: number; sacks?: number }> = ({ x, y, s = 1, open = 1, sacks = 12 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-220,0 V-260 H220 V0 Z" fill="#6b4a32" {...ink} />
    {[-160, -80, 0, 80, 160].map((px) => <path key={px} d={`M${px},-260 V0`} stroke={UK.sumi} strokeWidth={2} />)}
    <path d="M-250,-256 L0,-360 L250,-256 Z" fill={UK.iron} {...ink} />
    <path d="M-120,0 V-190 H120 V0 Z" fill="#2a1e16" {...ink} />
    <g opacity={open}>
      {Array.from({ length: sacks }, (_, i) => <RiceSack key={i} x={-90 + (i % 4) * 60} y={-6 - Math.floor(i / 4) * 58} s={0.8} rot={(i % 3) - 1} />)}
    </g>
    <path d={`M-120,0 V-190 H${-120 + 120 * (1 - open)} V0 Z M120,0 V-190 H${120 - 120 * (1 - open)} V0 Z`} fill="#4a3424" {...ink} />
  </g>
);

export const Palace: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lit > 0 ? <ellipse cx={0} cy={-160} rx={360} ry={220} fill="#ffcf6a" opacity={0.22 * lit} /> : null}
    <path d="M-240,0 V-90 H240 V0 Z" fill={UK.cream} {...ink} />
    {[-180, -100, -20, 60, 140].map((px) => <rect key={px} x={px} y={-74} width={44} height={58} fill={lit > 0.5 ? "#f6c45a" : UK.tan} {...ink} strokeWidth={2.4} />)}
    <path d="M-290,-86 Q0,-130 290,-86 L250,-120 Q0,-160 -250,-120 Z" fill={UK.ver} {...ink} />
    <path d="M-170,-120 V-190 H170 V-120 Z" fill={UK.cream} {...ink} />
    {[-130, -50, 30, 110].map((px) => <rect key={px} x={px} y={-178} width={34} height={46} fill={lit > 0.5 ? "#f6c45a" : UK.tan} {...ink} strokeWidth={2.4} />)}
    <path d="M-220,-186 Q0,-226 220,-186 L180,-216 Q0,-250 -180,-216 Z" fill={UK.ver} {...ink} />
    <path d="M-60,-246 L0,-290 L60,-246 Z" fill={UK.ochre} {...ink} />
  </g>
);

export const MedicineCabinet: React.FC<{ x: number; y: number; s?: number; shut?: number }> = ({ x, y, s = 1, shut = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90,0 V-240 H90 V0 Z" fill="#7a3a28" {...ink} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-76 + (i % 3) * 52} y={-226 + Math.floor(i / 3) * 56} width={44} height={44} fill={UK.ochre} {...ink} strokeWidth={2.4} />)}
    {Array.from({ length: 12 }, (_, i) => <circle key={"k" + i} cx={-54 + (i % 3) * 52} cy={-204 + Math.floor(i / 3) * 56} r={4} fill={UK.sumi} />)}
    <rect x={-30} y={-280} width={60} height={34} fill={UK.cream} {...ink} />
    <path d="M-10,-263 h20 M0,-273 v20" stroke={UK.ver} strokeWidth={5} />
    {shut > 0 ? <path d={`M-96,${-120 - 70 * shut} L96,${-120 + 70 * shut} M96,${-120 - 70 * shut} L-96,${-120 + 70 * shut}`} stroke={UK.ver} strokeWidth={10} opacity={shut} strokeLinecap="round" /> : null}
  </g>
);

export const Silk: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-40,-14 H40 V14 H-40 Z" fill={UK.rose} {...ink} />
    <path d="M-40,-14 q20,10 40,0 t40,0" fill="none" stroke={UK.ochre} strokeWidth={3} />
    <ellipse cx={-40} cy={0} rx={8} ry={14} fill="#c98a90" {...ink} />
  </g>
);

export const Lightning: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={k}>
    <path d="M0,0 L-40,140 L10,140 L-50,320 L80,110 L20,110 L60,0 Z" fill="#f6e3a0" stroke={UK.sumi} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// A rooftop with tiles, for the repair shot. Tiles fill in as `done` goes 0..1.
export const Roof: React.FC<{ x: number; y: number; w: number; done: number }> = ({ x, y, w, done }) => {
  const rows = 4, cols = Math.floor(w / 50);
  return (
    <g>
      <path d={`M${x - 30},${y + 160} L${x + w / 2},${y} L${x + w + 30},${y + 160} Z`} fill="#4a3424" {...ink} />
      {Array.from({ length: rows * cols }, (_, i) => {
        const rr = Math.floor(i / cols), cc = i % cols;
        if (i / (rows * cols) > done) return null;
        const yy = y + 40 + rr * 30, half = (w / 2 + 30) * ((yy - y) / 160);
        const xx = x + w / 2 - half + (cc / cols) * half * 2;
        return <rect key={i} x={xx} y={yy} width={(half * 2) / cols - 4} height={24} fill={UK.indigo} {...ink} strokeWidth={2} />;
      })}
    </g>
  );
};
