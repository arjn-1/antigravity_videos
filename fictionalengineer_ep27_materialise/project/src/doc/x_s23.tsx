// Ep.27 S2/S3 props: dining table, ingredient pieces, disaster-zone backdrop (non-graphic), rescue workers,
// remote village + essential equipment (solar panel, water pump, generator), construction site (river gorge,
// cranes, tiny workers), and stream source helpers.
import React from "react";
import { rng } from "../kit/common";
import { Person } from "./people";
import type { Shape } from "./matter";

/** Hi-vis rescue worker (helmet + vest), different look from the protagonist. */
export const Worker: React.FC<{ x: number; y: number; h: number; t: number; seed?: number; walk?: number; aR?: number; flip?: boolean }> = ({ x, y, h, t, seed = 0, walk, aR, flip }) => (
  <g>
    <Person outfit="modern" x={x} y={y} h={h} c={seed % 2 ? "#ff7a1a" : "#e8d830"} c2="#2a3340" skin={["#c89a74", "#7a4e30", "#a87650"][seed % 3]} hair="#2a1a10" head="helmet" headC={seed % 2 ? "#f2f2f2" : "#ffb020"} t={t} walk={walk} aR={aR} flip={flip} mood="neutral" />
    {/* reflective stripes */}
    <g transform={`translate(${x} ${y}) scale(${h / 790})`}><rect x={-70} y={-470} width={140} height={14} fill="#eef2f4" opacity={0.85} /><rect x={-70} y={-420} width={140} height={14} fill="#eef2f4" opacity={0.85} /></g>
  </g>
);

/** Low table in the dark room. Top surface at y. */
export const Table: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={22} rx={6} fill="#2a2e36" />
    <rect x={x - w / 2} y={y} width={w} height={4} fill="#5a6270" />
    <rect x={x - w / 2 + 30} y={y + 22} width={18} height={360} fill="#1a1d22" /><rect x={x + w / 2 - 48} y={y + 22} width={18} height={360} fill="#1a1d22" />
  </g>
);

/** Plate only / ingredient pieces (same geometry as FoodPlate). */
export const PlateOnly: React.FC = () => <g><ellipse cx={0} cy={10} rx={230} ry={84} fill="#e8e4dc" /><ellipse cx={0} cy={0} rx={170} ry={58} fill="#f6f2ea" /></g>;
export const Rice: React.FC = () => <g><ellipse cx={-60} cy={-10} rx={70} ry={30} fill="#f2e6c8" />{Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={-60 + Math.cos(i) * 50} cy={-12 + Math.sin(i * 1.7) * 18} rx={6} ry={3} fill="#fffaf0" />)}</g>;
export const Grill: React.FC = () => <g><path d="M10,-30 C60,-50 120,-30 120,0 C110,20 40,22 10,8 Z" fill="#b8642a" />{[0, 1, 2].map((i) => <line key={i} x1={30 + i * 26} y1={-34} x2={20 + i * 26} y2={12} stroke="#6a3010" strokeWidth={5} />)}</g>;
export const Veg: React.FC = () => <g>{[0, 1, 2, 3].map((i) => <circle key={i} cx={-20 + i * 30} cy={30} r={14} fill={i % 2 ? "#3a8a2a" : "#e83a2a"} />)}<path d="M-150,10 q20,-30 40,0" stroke="#4aa83a" strokeWidth={10} fill="none" /></g>;
export const PLATE_SH: Shape[] = [{ kind: "ellipse", cx: 0, cy: 6, rx: 230, ry: 84 }];
export const RICE_SH: Shape[] = [{ kind: "ellipse", cx: -60, cy: -10, rx: 70, ry: 30 }];
export const GRILL_SH: Shape[] = [{ kind: "rect", x: 10, y: -40, w: 110, h: 50 }];
export const VEG_SH: Shape[] = [{ kind: "rect", x: -150, y: 0, w: 230, h: 46 }];

/** Disaster zone backdrop at dusk: damaged buildings, rubble, tents, haze. Ground at y. */
export const DisasterBG: React.FC<{ f: number; y: number }> = ({ f, y }) => {
  const r = rng(271);
  return (
    <g>
      <defs><linearGradient id="d-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e2436" /><stop offset="0.6" stopColor="#6a5060" /><stop offset="1" stopColor="#c8865a" /></linearGradient></defs>
      <rect x={-1400} y={-1400} width={3900} height={y + 1400} fill="url(#d-sky)" />
      {/* damaged buildings: jagged broken tops */}
      {Array.from({ length: 9 }).map((_, i) => {
        const x = -700 + i * 290, w = 180 + r() * 90, h = 300 + r() * 380;
        const top = `L${x + w},${y - h + r() * 60} L${x + w * 0.75},${y - h - 30 + r() * 80} L${x + w * 0.55},${y - h + 70} L${x + w * 0.3},${y - h - 10} L${x},${y - h + 40}`;
        return (
          <g key={i}>
            <path d={`M${x},${y} L${x + w},${y} ${top} Z`} fill={i % 2 ? "#3a3640" : "#2e2c34"} />
            {Array.from({ length: Math.floor(h / 70) }).map((_, j) => <rect key={j} x={x + 20 + (j % 2) * 70} y={y - h + 100 + j * 60} width={40} height={30} fill="#141218" opacity={0.9} />)}
          </g>
        );
      })}
      <rect x={-1400} y={y} width={3900} height={2000} fill="#4a4238" />
      {/* rubble mounds */}
      {Array.from({ length: 12 }).map((_, i) => { const x = -500 + r() * 2000, w = 120 + r() * 200; return <path key={`r${i}`} d={`M${x},${y + 6} Q${x + w / 2},${y - 50 - r() * 50} ${x + w},${y + 6} Z`} fill={i % 2 ? "#6a6256" : "#5a5248"} />; })}
      {Array.from({ length: 30 }).map((_, i) => <rect key={`c${i}`} x={-400 + r() * 1900} y={y - 10 + r() * 40} width={10 + r() * 30} height={8 + r() * 16} fill="#7a7266" transform={`rotate(${r() * 90} ${-400 + i * 60} ${y})`} />)}
      {/* relief tents far right */}
      {[880, 1010].map((x, i) => <g key={`t${i}`}><path d={`M${x - 70},${y} L${x},${y - 90} L${x + 70},${y} Z`} fill={i ? "#e8e4dc" : "#3a7ac8"} /><path d={`M${x},${y - 90} L${x + 10},${y}`} stroke="#1a1a1a" strokeWidth={4} /></g>)}
      {/* haze */}
      {Array.from({ length: 6 }).map((_, i) => <ellipse key={`h${i}`} cx={((i * 400 + f * 0.6) % 2200) - 600} cy={y - 140 - i * 30} rx={500} ry={90} fill="#c8a888" opacity={0.12} />)}
    </g>
  );
};

/** Points on the ground/rubble from which matter streams (world coords). */
export const groundSources = (x0: number, x1: number, y: number, n = 12, seed = 3): [number, number][] => {
  const r = rng(seed);
  return Array.from({ length: n }).map(() => [x0 + r() * (x1 - x0), y + r() * 30]);
};

/** Remote village in green hills at golden hour. Ground at y. */
export const Village: React.FC<{ f: number; y: number }> = ({ f, y }) => (
  <g>
    <defs><linearGradient id="v-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a7ab8" /><stop offset="0.7" stopColor="#f2c890" /><stop offset="1" stopColor="#ffe2b0" /></linearGradient></defs>
    <rect x={-1400} y={-1400} width={3900} height={y + 1400} fill="url(#v-sky)" />
    <circle cx={820} cy={y - 420} r={70} fill="#fff2c8" opacity={0.9} />
    <path d={`M-1400,${y - 200} Q-500,${y - 480} 200,${y - 260} T1600,${y - 320} L2500,${y} L-1400,${y} Z`} fill="#6a8a5a" opacity={0.7} />
    <path d={`M-1400,${y - 80} Q-200,${y - 300} 600,${y - 120} T2500,${y - 140} L2500,${y} L-1400,${y} Z`} fill="#5a8a42" />
    <rect x={-1400} y={y} width={3900} height={2000} fill="#7a9a4a" />
    <path d={`M100,${y + 600} Q400,${y + 200} 540,${y}`} stroke="#c8a86a" strokeWidth={60} fill="none" opacity={0.7} />
    {/* huts */}
    {[-60, 160, 900].map((x, i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-70} y={-110} width={140} height={110} fill="#c8a070" /><path d="M-95,-105 L0,-180 L95,-105 Z" fill="#8a5a2a" /><rect x={-18} y={-60} width={36} height={60} fill="#4a2e1a" /></g>)}
    {[0, 1, 2].map((i) => <circle key={`tr${i}`} cx={-260 + i * 1300} cy={y - 160 + Math.sin(f * 0.03 + i) * 2} r={90} fill="#3e7a3a" />)}
  </g>
);

export const SOLAR_SH: Shape[] = [{ kind: "rect", x: -160, y: -200, w: 320, h: 200 }];
export const SolarPanel: React.FC = () => (
  <g>
    <rect x={-8} y={-110} width={16} height={110} fill="#6a7078" />
    <g transform="translate(0 -130) skewX(-12)">
      <rect x={-160} y={-70} width={320} height={110} rx={6} fill="#1a2a5a" stroke="#c8ced4" strokeWidth={6} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-160 + i * 53} y1={-70} x2={-160 + i * 53} y2={40} stroke="#5a7ac8" strokeWidth={2} />)}
      <line x1={-160} y1={-15} x2={160} y2={-15} stroke="#5a7ac8" strokeWidth={2} />
      <rect x={-150} y={-62} width={120} height={20} fill="#fff" opacity={0.25} />
    </g>
  </g>
);
export const PUMP_SH: Shape[] = [{ kind: "rect", x: -110, y: -260, w: 220, h: 260 }];
export const WaterPump: React.FC<{ f?: number }> = ({ f = 0 }) => {
  const a = Math.sin(f * 0.2) * 14;
  return (
    <g>
      <rect x={-90} y={-24} width={180} height={24} rx={6} fill="#8a8a8a" />
      <rect x={-30} y={-220} width={60} height={200} rx={10} fill="#2a6ac8" />
      <rect x={20} y={-160} width={70} height={18} rx={6} fill="#2a6ac8" /><rect x={78} y={-160} width={14} height={40} fill="#2a6ac8" />
      <g transform={`rotate(${a} -20 -210)`}><rect x={-120} y={-218} width={110} height={14} rx={6} fill="#5a6068" /></g>
      <path d={`M86,-118 q2,${40 + Math.sin(f * 0.4) * 4} 0,96`} stroke="#9fd8f2" strokeWidth={8} fill="none" opacity={0.7} />
    </g>
  );
};
export const GEN_SH: Shape[] = [{ kind: "rect", x: -130, y: -170, w: 260, h: 170 }];
export const Generator: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <rect x={-130} y={-150} width={260} height={150} rx={14} fill="#e8a82a" />
    <rect x={-130} y={-170} width={260} height={24} rx={8} fill="#3a3a3a" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-100 + i * 22} y={-120} width={10} height={80} rx={3} fill="#a8741a" />)}
    <rect x={40} y={-120} width={70} height={50} rx={6} fill="#2a2a2a" />
    <circle cx={60} cy={-95} r={8} fill={Math.sin(f * 0.3) > 0 ? "#5fe05f" : "#2a6a2a"} />
    <circle cx={90} cy={-95} r={8} fill="#c8c8c8" />
  </g>
);

/** Futuristic construction site across a river gorge. Ground at y; gorge between x0..x1. */
export const ConstructionSite: React.FC<{ f: number; y: number; x0: number; x1: number }> = ({ f, y, x0, x1 }) => {
  const r = rng(73);
  return (
    <g>
      <defs><linearGradient id="c-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24305a" /><stop offset="0.55" stopColor="#a8607a" /><stop offset="1" stopColor="#ffb070" /></linearGradient></defs>
      <rect x={-3000} y={-3000} width={7000} height={y + 3000} fill="url(#c-sky)" />
      {/* distant futuristic skyline */}
      {Array.from({ length: 22 }).map((_, i) => { const x = -1800 + i * 200, h = 200 + r() * 500, w = 60 + r() * 80; return <g key={i}><rect x={x} y={y - 200 - h} width={w} height={h + 200} fill="#3a3650" opacity={0.8} />{i % 3 === 0 ? <rect x={x + w / 2 - 3} y={y - 260 - h} width={6} height={60} fill="#5fe0ff" opacity={0.7} /> : null}</g>; })}
      {/* gorge walls (back) */}
      <defs><linearGradient id="c-gorge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a4a3e" /><stop offset="1" stopColor="#2a2420" /></linearGradient></defs>
      <rect x={x0} y={y} width={x1 - x0} height={720} fill="url(#c-gorge)" />
      {Array.from({ length: 8 }).map((_, i) => <path key={`g${i}`} d={`M${x0 + 40 + i * (x1 - x0) / 8},${y + 40} l${30},${200 + (i % 3) * 120}`} stroke="#4a3c32" strokeWidth={6} />)}
      {/* banks */}
      <path d={`M-3000,${y} L${x0},${y} L${x0 + 60},${y + 700} L-3000,${y + 700} Z`} fill="#6a5a4a" />
      <path d={`M${x1},${y} L4000,${y} L4000,${y + 700} L${x1 - 60},${y + 700} Z`} fill="#6a5a4a" />
      <rect x={-3000} y={y + 680} width={7000} height={3000} fill="#3a4a5a" />
      <path d={`M${x0 + 60},${y + 700} L${x1 - 60},${y + 700} L${x1 - 60},${y + 760} L${x0 + 60},${y + 760} Z`} fill="#4a6a8a" />
      {Array.from({ length: 10 }).map((_, i) => <line key={`w${i}`} x1={x0 + 120 + ((i * 140 + f * 2) % (x1 - x0 - 240))} y1={y + 720} x2={x0 + 170 + ((i * 140 + f * 2) % (x1 - x0 - 240))} y2={y + 720} stroke="#cfe8f4" strokeWidth={3} opacity={0.5} />)}
      {/* cranes */}
      {[x0 - 260, x1 + 200].map((cx, i) => <Crane key={`cr${i}`} x={cx} y={y} h={900} f={f + i * 40} flip={i === 1} />)}
      {/* tiny workers + site lights */}
      {Array.from({ length: 10 }).map((_, i) => { const x = (i < 5 ? x0 - 520 : x1 + 120) + (i % 5) * 60; return <g key={`tw${i}`}><rect x={x} y={y - 16} width={6} height={16} fill="#2a3340" /><rect x={x - 1} y={y - 22} width={8} height={9} fill={i % 2 ? "#ff7a1a" : "#e8d830"} /><circle cx={x + 3} cy={y - 26} r={4} fill="#f2f2f2" /></g>; })}
      {[x0 - 120, x1 + 80].map((x, i) => <g key={`l${i}`}><rect x={x} y={y - 140} width={6} height={140} fill="#2a2a2a" /><circle cx={x + 3} cy={y - 144} r={10} fill="#fff6d8" /></g>)}
    </g>
  );
};

export const Crane: React.FC<{ x: number; y: number; h: number; f: number; flip?: boolean }> = ({ x, y, h, f, flip }) => {
  const sw = Math.sin(f * 0.01) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <rect x={-14} y={-h} width={28} height={h} fill="#e8b02a" />
      {Array.from({ length: Math.floor(h / 40) }).map((_, i) => <line key={i} x1={-14} y1={-i * 40} x2={14} y2={-i * 40 - 40} stroke="#a8781a" strokeWidth={3} />)}
      <g transform={`rotate(${sw} 0 ${-h})`}>
        <rect x={-120} y={-h - 20} width={560} height={20} fill="#e8b02a" />
        <rect x={-120} y={-h - 30} width={60} height={50} fill="#5a5a5a" />
        <line x1={380} y1={-h} x2={380} y2={-h + 260} stroke="#2a2a2a" strokeWidth={3} />
        <rect x={360} y={-h + 260} width={40} height={30} fill="#7a7a7a" />
      </g>
    </g>
  );
};
