// Extra Ukiyo-e pieces for S6 (two futures) and S7 (two worlds diptych).
import React from "react";
import { House, UK, ink } from "./uki";

export const Boat: React.FC<{ x: number; y: number; s?: number; rock?: number; flip?: boolean }> = ({ x, y, s = 1, rock = 0, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${rock}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-70,0 Q0,30 74,0 L58,-14 H-58 Z" fill={UK.tan} stroke={UK.sumi} strokeWidth={3} />
    <path d="M0,-14 V-130" stroke={UK.sumi} strokeWidth={4} />
    <path d="M4,-126 Q52,-80 46,-22 H4 Z" fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
    <path d="M10,-104 H40 M10,-80 H48 M10,-56 H50" stroke={UK.sumi} strokeWidth={1.8} />
    <path d="M-4,-112 Q-36,-74 -34,-22 H-4 Z" fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
  </g>
);

export const Lighthouse: React.FC<{ x: number; y: number; s?: number; beam?: number }> = ({ x, y, s = 1, beam = 0 }) => {
  const a = Math.sin(beam) * 28;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(0 -232) rotate(${a})`} opacity={0.55}>
        <path d="M0,0 L-520,-90 L-520,80 Z" fill="#f6e3a0" />
      </g>
      <path d="M-90,0 Q-60,-50 -20,-56 Q30,-60 60,-40 Q90,-20 96,0 Z" fill={UK.iron} stroke={UK.sumi} strokeWidth={3} />
      <path d="M-30,-50 L-20,-210 H20 L30,-50 Z" fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
      <path d="M-27,-96 L-24,-130 H24 L27,-96 Z M-23,-160 L-21,-185 H21 L23,-160 Z" fill={UK.ver} stroke={UK.sumi} strokeWidth={2.5} />
      <path d="M-18,-210 H18 V-250 H-18 Z" fill="#f2c45a" stroke={UK.sumi} strokeWidth={3} />
      <path d="M-28,-250 L0,-282 L28,-250 Z" fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
    </g>
  );
};

export const Observatory: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = -35 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60,0 V-120 H60 V0 Z" fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
    <path d="M-40,-40 H-16 V0 H-40 Z M16,-80 H40 V-56 H16 Z" fill={UK.tan} stroke={UK.sumi} strokeWidth={2.5} />
    <g transform={`translate(10 -170) rotate(${tilt})`}>
      <path d="M-10,-10 H120 V12 H-10 Z" fill={UK.ochre} stroke={UK.sumi} strokeWidth={3} />
    </g>
    <path d="M-70,-120 A70,70 0 0,1 70,-120 Z" fill={UK.indigo} stroke={UK.sumi} strokeWidth={3} />
    <path d="M-50,-140 A50,50 0 0,1 0,-188 M0,-190 V-120" fill="none" stroke={UK.cream} strokeWidth={2} />
  </g>
);

export const Pagoda: React.FC<{ x: number; y: number; s?: number; tiers?: number }> = ({ x, y, s = 1, tiers = 4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: tiers }).map((_, i) => {
      const w = 90 - i * 14, yy = -i * 70;
      return (
        <g key={i}>
          <path d={`M${-w * 0.55},${yy} V${yy - 46} H${w * 0.55} V${yy} Z`} fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
          <path d={`M${-w},${yy - 40} Q${-w * 0.5},${yy - 58} 0,${yy - 70} Q${w * 0.5},${yy - 58} ${w},${yy - 40} Q0,${yy - 50} ${-w},${yy - 40} Z`} fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
        </g>
      );
    })}
    <path d={`M0,${-tiers * 70 + 2} V${-tiers * 70 - 50}`} stroke={UK.sumi} strokeWidth={5} />
    {[0, 1, 2].map((k) => <circle key={k} cx={0} cy={-tiers * 70 - 12 - k * 13} r={5} fill={UK.ochre} stroke={UK.sumi} strokeWidth={2} />)}
  </g>
);

// Arched (taiko) bridge
export const Bridge: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2},0 Q0,${-w * 0.42} ${w / 2},0 L${w / 2 - 14},10 Q0,${-w * 0.36} ${-w / 2 + 14},10 Z`} fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
    <path d={`M${-w / 2 + 6},-24 Q0,${-w * 0.42 - 26} ${w / 2 - 6},-24`} fill="none" stroke={UK.sumi} strokeWidth={4} />
    {[-0.36, -0.18, 0, 0.18, 0.36].map((k, i) => {
      const px = k * w, py = -w * 0.21 * (1 - (2 * k) ** 2) * 2 * 0.5 - 6;
      return <path key={i} d={`M${px},${py} V${py - 26}`} stroke={UK.sumi} strokeWidth={3} />;
    })}
  </g>
);

// Flying crane (simple, wings flap on threes)
export const Crane: React.FC<{ x: number; y: number; s?: number; flap: number }> = ({ x, y, s = 1, flap }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-40,0 Q-20,${-30 * flap} 0,-4 Q20,${-30 * flap} 40,0`} fill="none" stroke={UK.sumi} strokeWidth={5} strokeLinecap="round" />
    <path d="M0,-4 L40,-10" stroke={UK.sumi} strokeWidth={3} />
    <circle cx={42} cy={-11} r={3} fill={UK.ver} />
  </g>
);

// Vertical title cartouche, as on a woodblock print.
export const Cartouche: React.FC<{ x: number; y: number; text: string; k?: number; red?: boolean }> = ({ x, y, text, k = 1, red }) => {
  const h = text.length * 34 + 30;
  return (
    <g transform={`translate(${x} ${y})`} opacity={k}>
      <rect x={0} y={0} width={60} height={h * k} fill={red ? UK.ver : UK.cream} stroke={UK.sumi} strokeWidth={3} />
      <rect x={6} y={6} width={48} height={Math.max(0, h * k - 12)} fill="none" stroke={UK.sumi} strokeWidth={1.5} />
      {text.split("").map((ch, i) => (
        <text key={i} x={30} y={42 + i * 34} textAnchor="middle" fontFamily="Gloock" fontSize={30} fill={red ? UK.cream : UK.sumi}
          opacity={(i + 1) * 34 + 20 < h * k ? 1 : 0}>{ch}</text>
      ))}
    </g>
  );
};

// Terraced hillside (farming / learning to shape the land)
export const Terraces: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const d = `M${x},${y} Q${x + w * 0.35},${y - h * 1.05} ${x + w * 0.7},${y - h * 0.8} Q${x + w * 0.9},${y - h * 0.5} ${x + w},${y} Z`;
  return (
    <g>
      <clipPath id={`ter${x}`}><path d={d} /></clipPath>
      <path d={d} fill="#8aa878" />
      <g clipPath={`url(#ter${x})`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M${x - 20},${y - i * h * 0.12} Q${x + w * 0.5},${y - i * h * 0.12 - 26} ${x + w + 20},${y - i * h * 0.12}`} fill="none" stroke={UK.sumi} strokeWidth={2} />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M${x - 20},${y - i * h * 0.12 - 8} Q${x + w * 0.5},${y - i * h * 0.12 - 34} ${x + w + 20},${y - i * h * 0.12 - 8}`} fill="none" stroke="#c9d6a0" strokeWidth={6} opacity={0.6} />
        ))}
      </g>
      <path d={d} {...ink} strokeWidth={3} />
    </g>
  );
};

export const Village: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <House x={-120} y={10} s={0.7} lit={lit} />
    <House x={-30} y={-10} s={0.85} lit={lit} />
    <House x={70} y={14} s={0.65} lit={lit} />
    <House x={20} y={60} s={0.75} lit={lit} />
    <House x={-90} y={70} s={0.6} lit={lit} />
  </g>
);

// Hanko-style red seal
export const Seal: React.FC<{ x: number; y: number; s?: number; text?: string }> = ({ x, y, s = 1, text = "IF" }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-4)`}>
    <rect x={-44} y={-44} width={88} height={88} rx={10} fill={UK.ver} />
    <rect x={-36} y={-36} width={72} height={72} rx={6} fill="none" stroke={UK.cream} strokeWidth={3} />
    <text x={0} y={16} textAnchor="middle" fontFamily="Gloock" fontSize={44} fill={UK.cream}>{text}</text>
  </g>
);
