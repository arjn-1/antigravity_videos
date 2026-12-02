// Ep.13 S6/S7 woodblock props: lab glassware, gears, a flying machine, solar panels, wind turbines,
// a waterwheel generator, a maglev tram, future towers, lanterns, a walled warehouse.
import React from "react";
import { UK } from "./uki";

const k = { stroke: UK.sumi, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const Flask: React.FC<{ x: number; y: number; s?: number; c?: string; f: number }> = ({ x, y, s = 1, c = UK.sage, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-12,-90 V-50 L-46,0 H46 L12,-50 V-90 Z" fill={UK.cream} {...k} />
    <path d="M-34,-16 L-24,-30 H24 L34,-16 L46,0 H-46 Z" fill={c} {...k} />
    {[0, 1, 2].map((i) => {
      const t = ((f * 0.03 + i / 3) % 1);
      return <circle key={i} cx={-10 + i * 10} cy={-20 - t * 110} r={4 + i * 1.5} fill="none" stroke={UK.sumi} strokeWidth={2} opacity={1 - t} />;
    })}
    <path d="M-18,-94 H18" {...k} strokeWidth={5} />
  </g>
);

export const Gear: React.FC<{ x: number; y: number; r: number; rot: number; c?: string; teeth?: number }> = ({ x, y, r, rot, c = UK.ochre, teeth = 10 }) => {
  let d = "";
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2, rr = i % 2 ? r : r * 1.18;
    const a2 = ((i + 1) / (teeth * 2)) * Math.PI * 2;
    d += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)} L${(Math.cos(a2) * rr).toFixed(1)},${(Math.sin(a2) * rr).toFixed(1)} `;
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={d + "Z"} fill={c} {...k} />
      <circle r={r * 0.35} fill={UK.cream} {...k} />
      <path d={`M${-r * 0.7},0 H${r * 0.7} M0,${-r * 0.7} V${r * 0.7}`} {...k} />
    </g>
  );
};

// A woodblock flying machine: bamboo frame, paper wings, a turning propeller.
export const FlyingMachine: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f * 0.08) * 4})`}>
    <path d="M-150,-10 Q0,-60 150,-10 L130,6 Q0,-30 -130,6 Z" fill={UK.cream} {...k} />
    {[-110, -60, 0, 60, 110].map((px) => <path key={px} d={`M${px},${-30 + Math.abs(px) * 0.12} V0`} {...k} strokeWidth={2} />)}
    <path d="M-40,0 H60 L70,20 H-50 Z" fill={UK.ver} {...k} />
    <path d="M-50,20 L-110,40 M-110,30 L-130,50 L-100,52 Z" fill={UK.tan} {...k} />
    <g transform={`translate(78 10) scale(1 ${Math.cos(f * 0.9)})`}><path d="M0,-40 Q8,0 0,40 Q-8,0 0,-40 Z" fill={UK.ochre} {...k} /></g>
  </g>
);

export const SolarPanel: React.FC<{ x: number; y: number; s?: number; glint?: number }> = ({ x, y, s = 1, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60,-10 L-40,-60 H60 L40,-10 Z" fill={UK.deep} {...k} />
    {[-30, 0, 30].map((px) => <path key={px} d={`M${px - 8},-10 L${px + 12},-60`} stroke={UK.sky} strokeWidth={1.8} />)}
    <path d="M-50,-35 H50" stroke={UK.sky} strokeWidth={1.8} />
    <path d={`M${-30 + glint * 70},-54 l-8,20`} stroke="#fff6d8" strokeWidth={5} opacity={0.7} />
    <path d="M0,-10 V10 M-20,10 H20" {...k} />
  </g>
);

export const Turbine: React.FC<{ x: number; y: number; s?: number; rot: number }> = ({ x, y, s = 1, rot }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-8,0 L-4,-220 H4 L8,0 Z" fill={UK.cream} {...k} />
    <g transform={`translate(0 -220) rotate(${rot})`}>
      {[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0,0 Q12,-50 2,-110 Q-6,-50 0,0 Z" fill={UK.cream} {...k} />)}
      <circle r={9} fill={UK.ver} {...k} />
    </g>
  </g>
);

export const Waterwheel: React.FC<{ x: number; y: number; r?: number; rot: number }> = ({ x, y, r = 80, rot }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${rot})`}>
      <circle r={r} fill="none" {...k} strokeWidth={6} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} transform={`rotate(${i * 45})`} d={`M0,0 V${-r} M-14,${-r} H14 V${-r + 22} H-14 Z`} fill={UK.tan} {...k} />)}
      <circle r={14} fill={UK.ochre} {...k} />
    </g>
    <path d="M10,0 H90 V-30 H120 V30 H90 V0" fill={UK.iron} {...k} />
    <path d="M100,-30 l8,-18 l-4,14 h10 l-12,22" fill="#f2c45a" stroke={UK.sumi} strokeWidth={1.5} />
  </g>
);

// A sleek tram car (maglev) in woodblock colours; length L, facing right.
export const Tram: React.FC<{ x: number; y: number; s?: number; cars?: number }> = ({ x, y, s = 1, cars = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: cars }).map((_, i) => (
      <g key={i} transform={`translate(${-i * 170} 0)`}>
        <path d={i === 0 ? "M-80,0 V-56 H40 Q84,-56 90,-20 L90,0 Z" : "M-80,0 V-56 H80 V0 Z"} fill={UK.cream} {...k} />
        <path d="M-80,-20 H90" stroke={UK.ver} strokeWidth={8} />
        {[-60, -26, 8].map((px) => <rect key={px} x={px} y={-48} width={26} height={20} fill="#f2c45a" {...k} strokeWidth={2} />)}
      </g>
    ))}
    <path d={`M${-cars * 170 + 80},8 H90`} stroke={UK.sky} strokeWidth={4} opacity={0.8} />
  </g>
);

// Future tower: pagoda language, glass-and-garden tiers, glowing windows.
export const Tower: React.FC<{ x: number; y: number; s?: number; tiers?: number; lit?: number; c?: string }> = ({ x, y, s = 1, tiers = 6, lit = 1, c = UK.indigo }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: tiers }).map((_, i) => {
      const w = 70 - i * 6, yy = -i * 60;
      return (
        <g key={i}>
          <path d={`M${-w * 0.6},${yy} V${yy - 46} H${w * 0.6} V${yy} Z`} fill={c} {...k} />
          {[-w * 0.35, 0, w * 0.35].map((px, j) => <rect key={j} x={px - 6} y={yy - 38} width={12} height={22} fill={(i + j) % 3 === 0 && lit > 0 ? "#f2c45a" : UK.sky} stroke={UK.sumi} strokeWidth={1.5} />)}
          <path d={`M${-w},${yy - 42} Q0,${yy - 64} ${w},${yy - 42} Q0,${yy - 52} ${-w},${yy - 42} Z`} fill={UK.sage} {...k} />
        </g>
      );
    })}
    <path d={`M0,${-tiers * 60 + 6} V${-tiers * 60 - 40}`} {...k} strokeWidth={4} />
    <circle cx={0} cy={-tiers * 60 - 44} r={7} fill={UK.ver} {...k} />
  </g>
);

export const Lantern: React.FC<{ x: number; y: number; s?: number; c?: string; sway?: number }> = ({ x, y, s = 1, c = UK.ver, sway = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
    <path d="M0,-40 V-20" {...k} />
    <ellipse cx={0} cy={6} rx={22} ry={28} fill={c} {...k} />
    <path d="M-20,-6 H20 M-21,8 H21 M-18,22 H18" stroke={UK.sumi} strokeWidth={1.6} />
    <rect x={-10} y={-24} width={20} height={6} fill={UK.sumi} />
    <rect x={-10} y={32} width={20} height={6} fill={UK.sumi} />
    <ellipse cx={0} cy={6} rx={40} ry={44} fill="#f6d27a" opacity={0.18} />
  </g>
);

// A walled warehouse with a big lock (resource control).
export const Warehouse: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150,0 V-160 H150 V0 Z" fill={UK.iron} {...k} />
    <path d="M-180,-150 L0,-250 L180,-150 Z" fill={UK.ver} {...k} />
    <path d="M-60,0 V-110 H60 V0 Z" fill={UK.deep} {...k} />
    <path d="M0,-110 V0" {...k} />
    <rect x={-16} y={-70} width={32} height={26} rx={4} fill={UK.ochre} {...k} />
    <path d="M-9,-70 V-82 Q0,-94 9,-82 V-70" fill="none" {...k} />
    {[-120, -100, 100, 120].map((px) => <rect key={px} x={px - 8} y={-130} width={16} height={60} fill={UK.sumi} />)}
    {[[-130, -10], [-104, -10], [104, -10], [130, -10]].map(([px, py], i) => <circle key={i} cx={px} cy={py - 16} r={14} fill={UK.tan} {...k} />)}
  </g>
);

// A crenellated wall segment.
export const Wall: React.FC<{ x: number; y: number; w: number; h?: number }> = ({ x, y, w, h = 90 }) => {
  let d = `M${x},${y} V${y - h}`;
  for (let px = x; px < x + w; px += 40) d += ` H${px + 20} V${y - h - 18} H${px + 40} V${y - h}`;
  d += ` V${y} Z`;
  return (
    <g>
      <path d={d} fill={UK.iron} {...k} />
      {Array.from({ length: Math.floor(w / 60) }).map((_, i) => <path key={i} d={`M${x + i * 60},${y - h / 2} H${x + i * 60 + 60} M${x + i * 60 + 30},${y - h / 2} V${y}`} stroke={UK.sumi} strokeWidth={1.6} />)}
    </g>
  );
};
