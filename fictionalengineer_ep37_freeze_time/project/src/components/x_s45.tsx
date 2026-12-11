// Helpers for Ep37 S4/S5: frozen plaza props, café window, cyclist, dog, train, bench, frozen steam, torn paper edge.
import React from "react";
import { hash, lerp } from "../styles/ep37/kit";
import { Wave } from "../styles/ep37/time";

export const FZ: Wave[] = [{ f0: -100000, cx: 540, cy: 960, speed: 1000, kind: "stop" }];
const W = 1080, H = 1920;

// Plaza paving: perspective tiles + wet sheen + a fountain-less planter ring
export const Plaza: React.FC<{ y0?: number; px?: number }> = ({ y0 = 1240, px = 0 }) => (
  <g>
    <defs>
      <linearGradient id="pz-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a3446" /><stop offset="1" stopColor="#0a0f18" /></linearGradient>
    </defs>
    <rect x={0} y={y0} width={W} height={H - y0} fill="url(#pz-g)" />
    {Array.from({ length: 9 }, (_, i) => { const t = i / 8; const y = y0 + (H - y0) * t * t; return <path key={i} d={`M0,${y} H${W}`} stroke="#3a465c" strokeWidth={1 + t * 3} opacity={0.6} />; })}
    {Array.from({ length: 15 }, (_, i) => { const x = -400 + i * 135 + px * 0.5; return <path key={i} d={`M${540 + (x - 540) * 0.25},${y0} L${x},${H}`} stroke="#3a465c" strokeWidth={2} opacity={0.5} />; })}
    {/* warm light pools on the wet stone */}
    {[160, 560, 940].map((x, i) => <ellipse key={i} cx={x + px * 0.4} cy={y0 + 220 + i * 30} rx={180} ry={40} fill="#ffcf8a" opacity={0.12} />)}
  </g>
);

// Paper coffee cup with lid (and a frozen wisp of steam)
export const CoffeeCup: React.FC<{ x: number; y: number; s?: number; steam?: boolean }> = ({ x, y, s = 1, steam = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {steam ? <g fill="none" stroke="#e8f2ff" strokeLinecap="round" opacity={0.55}>
      <path d="M-6,-40 C-18,-62 6,-76 -4,-100 C-12,-118 4,-130 0,-146" strokeWidth={6} />
      <path d="M8,-42 C18,-60 0,-72 10,-92" strokeWidth={4} />
    </g> : null}
    <path d="M-22,-32 L22,-32 L17,30 L-17,30 Z" fill="#f4efe6" stroke="#2a221c" strokeWidth={3} />
    <rect x={-20} y={-8} width={40} height={18} fill="#8a5a3a" />
    <rect x={-25} y={-40} width={50} height={10} rx={3} fill="#3a2a22" stroke="#2a221c" strokeWidth={2} />
  </g>
);

// Frozen steam wisps (stroked curves, a little translucent)
export const Steam: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#fff5e6" strokeLinecap="round" opacity={0.5}>
    {[0, 1, 2].map((k) => {
      const o = (hash(seed + k) - 0.5) * 30;
      return <path key={k} d={`M${o},0 C${o - 20},-30 ${o + 20},-60 ${o},-90 C${o - 16},-114 ${o + 12},-130 ${o + 2},-150`} strokeWidth={6 - k} />;
    })}
  </g>
);

// Bicycle (side view, wheels frozen)
export const Bicycle: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#d94b3a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[-110, 110].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-70} r={68} stroke="#0c0f14" strokeWidth={10} />
        <circle cx={wx} cy={-70} r={58} stroke="#5a606a" strokeWidth={2} />
        {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${wx},-70 l${Math.cos(k * 0.785) * 58},${Math.sin(k * 0.785) * 58}`} stroke="#5a606a" strokeWidth={1.5} />)}
      </g>
    ))}
    <path d="M-110,-70 L-20,-70 L40,-170 L-60,-170 Z M-20,-70 L-60,-190 M40,-170 L110,-70 M30,-200 L44,-170" stroke={c} strokeWidth={9} />
    <path d="M-80,-196 H-36" stroke="#111" strokeWidth={12} />
    <path d="M18,-210 Q40,-214 52,-200" stroke="#111" strokeWidth={8} />
  </g>
);

// Running dog, frozen mid-stride (all four paws off the ground)
export const Dog: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#b9814a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-80} rx={110} ry={42} fill={c} stroke="#1e1a17" strokeWidth={5} />
    <path d="M-80,-70 L-160,-30 L-150,-18 L-70,-48 Z M-60,-60 L-110,-8 L-96,0 L-44,-44 Z" fill={c} stroke="#1e1a17" strokeWidth={4} strokeLinejoin="round" />
    <path d="M70,-64 L150,-20 L160,-32 L90,-82 Z M50,-56 L96,0 L110,-6 L72,-62 Z" fill={c} stroke="#1e1a17" strokeWidth={4} strokeLinejoin="round" />
    <path d="M-100,-96 Q-160,-150 -190,-130 Q-150,-120 -110,-82 Z" fill={c} stroke="#1e1a17" strokeWidth={4} />
    <g transform="translate(110 -110)">
      <ellipse cx={20} cy={-10} rx={52} ry={40} fill={c} stroke="#1e1a17" strokeWidth={5} />
      <path d="M50,-4 L96,6 Q100,22 60,24 Z" fill={c} stroke="#1e1a17" strokeWidth={4} />
      <circle cx={95} cy={8} r={7} fill="#111" />
      <path d="M-4,-36 L-24,-80 L16,-46 Z" fill="#7a5230" stroke="#1e1a17" strokeWidth={4} />
      <circle cx={34} cy={-18} r={6} fill="#111" />
      <path d="M64,22 Q72,46 60,52" stroke="#d65a6a" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
    <ellipse cx={0} cy={-6} rx={120} ry={10} fill="#000" opacity={0.3} />
  </g>
);

// Train carriage (side view) at a platform. len: how much of the train is in view from the left edge
export const Train: React.FC<{ x: number; y: number; s?: number; cars?: number }> = ({ x, y, s = 1, cars = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: cars }, (_, i) => (
      <g key={i} transform={`translate(${-i * 620} 0)`}>
        <rect x={-600} y={-300} width={600} height={260} rx={24} fill="#c9d0d8" stroke="#1e1a17" strokeWidth={5} />
        <rect x={-600} y={-120} width={600} height={30} fill="#1f6f8b" />
        {Array.from({ length: 5 }, (_, k) => <rect key={k} x={-570 + k * 112} y={-260} width={84} height={110} rx={8} fill="#ffe2a8" opacity={0.85} stroke="#1e1a17" strokeWidth={3} />)}
        {Array.from({ length: 5 }, (_, k) => <circle key={k} cx={-530 + k * 112 + 30} cy={-210} r={16} fill="#3a2a22" opacity={0.6} />)}
        {[-520, -90].map((wx) => <circle key={wx} cx={wx} cy={-36} r={30} fill="#0c0f14" />)}
      </g>
    ))}
    {/* the nose of the lead car */}
    <path d="M0,-300 Q90,-290 120,-160 L120,-40 L0,-40 Z" fill="#c9d0d8" stroke="#1e1a17" strokeWidth={5} />
    <path d="M14,-270 Q76,-260 96,-170 L14,-170 Z" fill="#14263a" />
    <circle cx={100} cy={-80} r={14} fill="#fff6d8" />
    <ellipse cx={170} cy={-80} rx={80} ry={24} fill="#fff6d8" opacity={0.25} />
  </g>
);

// Park bench (front view) seat top at y
export const Bench: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((k) => <rect key={k} x={-300} y={-230 + k * 44} width={600} height={30} rx={6} fill="#6b4a2e" stroke="#1e1a17" strokeWidth={4} />)}
    <rect x={-320} y={-10} width={640} height={34} rx={6} fill="#7d5636" stroke="#1e1a17" strokeWidth={4} />
    {[-270, 270].map((lx) => <path key={lx} d={`M${lx},-240 V160 M${lx - 20},160 H${lx + 20}`} stroke="#1a1d22" strokeWidth={16} />)}
  </g>
);

// Torn paper edge path between two points going down the frame (vertical tear at x with jagged offset)
export const tornEdge = (x: number, amp: number, seed: number, side: 1 | -1) => {
  let d = `M${x},-20 `;
  for (let y = 0; y <= H + 20; y += 26) d += `L${x + (hash(seed + y * 0.13) - 0.5) * amp},${y} `;
  d += side > 0 ? `L${W + 40},${H + 20} L${W + 40},-20 Z` : `L-40,${H + 20} L-40,-20 Z`;
  return d;
};

// Cafe facade with a big window; children drawn inside the window clip
export const CafeWindow: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode }> = ({ x, y, w, h, children }) => (
  <g>
    <rect x={x - 40} y={y - 160} width={w + 80} height={h + 260} fill="#2a1d14" />
    <rect x={x - 40} y={y - 150} width={w + 80} height={80} fill="#7a2a22" />
    <text x={x + w / 2} y={y - 96} textAnchor="middle" fontFamily="Lilita One" fontSize={52} fill="#ffe2a8" letterSpacing={6}>CAFÉ LUMEN</text>
    <clipPath id="cw-clip"><rect x={x} y={y} width={w} height={h} /></clipPath>
    <rect x={x} y={y} width={w} height={h} fill="#ffcf8a" />
    <g clipPath="url(#cw-clip)">
      <rect x={x} y={y} width={w} height={h} fill="#e8a65e" />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={x + 80 + i * 170} cy={y + 60} r={18} fill="#fff6d8" />)}
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={x + 80 + i * 170} cy={y + 90} rx={80} ry={50} fill="#fff6d8" opacity={0.25} />)}
      {children}
      {/* glass reflections */}
      <path d={`M${x},${y + h * 0.15} L${x + w * 0.35},${y} L${x + w * 0.45},${y} L${x},${y + h * 0.3} Z`} fill="#fff" opacity={0.12} />
      <path d={`M${x + w * 0.6},${y + h} L${x + w},${y + h * 0.45} L${x + w},${y + h * 0.6} L${x + w * 0.72},${y + h} Z`} fill="#fff" opacity={0.08} />
    </g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#1a120c" strokeWidth={14} />
    <path d={`M${x + w / 2},${y} V${y + h}`} stroke="#1a120c" strokeWidth={10} />
  </g>
);

// Table with cups (cafe interior)
export const CafeTable: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={130} ry={24} fill="#5a3a24" stroke="#1e1a17" strokeWidth={4} />
    <rect x={-10} y={0} width={20} height={150} fill="#2a1d14" />
    <CoffeeCup x={-50} y={-30} s={0.8} steam={false} />
    <CoffeeCup x={50} y={-30} s={0.8} steam={false} />
    <Steam x={-50} y={-56} s={0.5} seed={3} />
    <Steam x={50} y={-56} s={0.5} seed={7} />
  </g>
);

export const lerpP = lerp;
