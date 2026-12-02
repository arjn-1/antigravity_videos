// Ep.13 S2/S3 helpers: ukiyo-e market + construction pieces and a mist-band transition.
import React from "react";
import { UK, ink } from "./uki";
import { clamp, ease, rng } from "./common";

const sumi = { stroke: UK.sumi, strokeWidth: 3.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// Mist bands sliding across from alternating sides: k = 0 (clear) .. 1 (covered).
export const MistWipe: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0) return null;
  const n = 9, h = 1920 / n;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const kk = ease(clamp(k * 1.35 - (i % 3) * 0.12));
        const side = i % 2 ? 1 : -1;
        const x = side * (1 - kk) * 1400;
        const y = i * h - 6;
        const d = `M${-40},${y} H1120 V${y + h + 12} H${-40} Z`;
        const curlX = side > 0 ? -40 : 1120;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <path d={d} fill={i % 3 === 1 ? "#e6d6b2" : UK.cream} />
            <path d={`M${curlX},${y + 20} q${-side * 40},0 ${-side * 40},${h / 2 - 14} q0,${h / 2 - 14} ${side * 40},${h / 2 - 14}`} fill="none" {...sumi} strokeWidth={4} />
            <path d={`M-40,${y + h + 6} H1120`} stroke={UK.sumi} strokeWidth={3} opacity={0.5} />
          </g>
        );
      })}
    </g>
  );
};

// Market stall with a striped awning; goods drawn by the caller as children (local coords, table top at y=0).
export const Stall: React.FC<{ x: number; y: number; w?: number; c?: string; sign?: string; s?: number; children?: React.ReactNode }> = ({ x, y, w = 300, c = UK.ver, sign, s = 1, children }) => {
  const stripes = 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M${-w / 2 + 10},-230 V60 M${w / 2 - 10},-230 V60`} {...sumi} strokeWidth={8} stroke={UK.tan} />
      <path d={`M${-w / 2 + 10},-230 V60 M${w / 2 - 10},-230 V60`} fill="none" {...sumi} />
      {Array.from({ length: stripes }, (_, i) => {
        const x0 = -w / 2 - 20 + ((w + 40) * i) / stripes, x1 = -w / 2 - 20 + ((w + 40) * (i + 1)) / stripes;
        return <path key={i} d={`M${x0},-280 L${x1},-280 L${x1},-226 Q${(x0 + x1) / 2},-208 ${x0},-226 Z`} fill={i % 2 ? UK.cream : c} {...sumi} />;
      })}
      <rect x={-w / 2} y={0} width={w} height={60} fill={UK.tan} {...sumi} />
      <path d={`M${-w / 2},16 H${w / 2}`} stroke={UK.sumi} strokeWidth={2} />
      {sign ? (
        <g transform={`translate(0 -310)`}>
          <rect x={-70} y={-26} width={140} height={46} fill={UK.cream} {...sumi} />
          <text x={0} y={8} textAnchor="middle" fontFamily="Gloock" fontSize={26} fill={UK.sumi}>{sign}</text>
        </g>
      ) : null}
      {children}
    </g>
  );
};

// Layered tiled rooftops for the town behind the market.
export const Rooftops: React.FC<{ y: number; seed?: number; c?: string; n?: number; s?: number }> = ({ y, seed = 1, c = UK.iron, n = 7, s = 1 }) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const w = (150 + r() * 120) * s, x = -60 + i * (1200 / n) + r() * 40, hh = (60 + r() * 50) * s;
        return (
          <g key={i}>
            <rect x={x - w * 0.36} y={y - hh} width={w * 0.72} height={hh + 400} fill={UK.cream} {...sumi} />
            <path d={`M${x - w / 2},${y - hh} Q${x},${y - hh - 70 * s} ${x + w / 2},${y - hh} Q${x},${y - hh - 30 * s} ${x - w / 2},${y - hh} Z`} fill={c} {...sumi} />
            {[0.2, 0.5, 0.8].map((k) => <rect key={k} x={x - w * 0.36 + w * 0.72 * k - 12} y={y - hh + 30} width={24} height={30} fill={UK.sumi} opacity={0.75} />)}
          </g>
        );
      })}
    </g>
  );
};

// Hanging banner (noren)
export const Banner: React.FC<{ x: number; y: number; c?: string; sway?: number; glyph?: string }> = ({ x, y, c = UK.indigo, sway = 0, glyph = "市" }) => (
  <g transform={`translate(${x} ${y}) rotate(${sway})`}>
    <path d="M-40,0 H40 V140 L20,124 L0,140 L-20,124 L-40,140 Z" fill={c} {...sumi} />
    <text x={0} y={80} textAnchor="middle" fontFamily="Gloock" fontSize={52} fill={UK.cream}>{glyph}</text>
  </g>
);

export const PotatoPile: React.FC<{ x: number; y: number; k: number; n?: number }> = ({ x, y, k, n = 40 }) => {
  const r = rng(77);
  const items: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(Math.sqrt(i * 2));
    const px = (r() - 0.5) * (260 - row * 30), py = -row * 16 - r() * 8;
    const show = clamp(k * n - i);
    if (show <= 0) continue;
    items.push(<ellipse key={i} cx={px} cy={py - (1 - show) * 40} rx={16} ry={11} fill={i % 3 ? UK.tan : "#c99a5e"} stroke={UK.sumi} strokeWidth={2.6} />);
  }
  return <g transform={`translate(${x} ${y})`}>{items}</g>;
};

// Thought bubble with an item inside
export const Thought: React.FC<{ x: number; y: number; k: number; children?: React.ReactNode; bad?: boolean }> = ({ x, y, k, children, bad }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx={-34} cy={86} r={8} fill={UK.cream} {...sumi} />
    <circle cx={-20} cy={64} r={12} fill={UK.cream} {...sumi} />
    <ellipse cx={0} cy={0} rx={78} ry={56} fill={UK.cream} {...sumi} />
    {children}
    {bad ? <path d="M-46,-34 L46,34 M46,-34 L-46,34" stroke={UK.ver} strokeWidth={9} strokeLinecap="round" /> : null}
  </g>
);

// Small framed print panel for vignettes
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; k: number; title?: string; children?: React.ReactNode; id: string }> = ({ x, y, w, h, k, title, children, id }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y + (1 - k) * 80})`} opacity={Math.min(1, k * 1.5)}>
    <rect x={8} y={10} width={w} height={h} fill={UK.sumi} opacity={0.25} />
    <clipPath id={id}><rect x={0} y={0} width={w} height={h} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={0} y={0} width={w} height={h} fill="none" stroke={UK.sumi} strokeWidth={6} />
    {title ? (
      <g>
        <rect x={16} y={16} width={title.length * 19 + 30} height={46} fill={UK.cream} {...sumi} />
        <text x={31} y={49} fontFamily="Gloock" fontSize={28} fill={UK.sumi}>{title}</text>
      </g>
    ) : null}
  </g>
);

// Waterwheel (workshop / factory)
export const Waterwheel: React.FC<{ x: number; y: number; r?: number; a: number }> = ({ x, y, r = 90, a }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${a})`}>
      <circle r={r} fill="none" {...sumi} strokeWidth={6} />
      <circle r={r * 0.3} fill={UK.tan} {...sumi} />
      {Array.from({ length: 8 }, (_, i) => {
        const t = (i / 8) * Math.PI * 2;
        return (
          <g key={i}>
            <path d={`M0,0 L${Math.cos(t) * r},${Math.sin(t) * r}`} {...sumi} />
            <rect x={-14} y={-8} width={28} height={16} fill={UK.tan} {...sumi} transform={`translate(${Math.cos(t) * r} ${Math.sin(t) * r}) rotate(${(t * 180) / Math.PI + 90})`} />
          </g>
        );
      })}
    </g>
  </g>
);

// Wooden scaffolding grid
export const Scaffold: React.FC<{ x: number; y: number; w: number; h: number; cols?: number; rows?: number }> = ({ x, y, w, h, cols = 4, rows = 4 }) => (
  <g>
    {Array.from({ length: cols + 1 }, (_, i) => <path key={"c" + i} d={`M${x + (w * i) / cols},${y} V${y - h}`} stroke={UK.tan} strokeWidth={9} />)}
    {Array.from({ length: rows + 1 }, (_, i) => <path key={"r" + i} d={`M${x - 10},${y - (h * i) / rows} H${x + w + 10}`} stroke={UK.tan} strokeWidth={8} />)}
    {Array.from({ length: cols }, (_, i) => <path key={"d" + i} d={`M${x + (w * i) / cols},${y} L${x + (w * (i + 1)) / cols},${y - h / rows}`} stroke={UK.tan} strokeWidth={5} />)}
    {Array.from({ length: cols + 1 }, (_, i) => <path key={"ci" + i} d={`M${x + (w * i) / cols},${y} V${y - h}`} stroke={UK.sumi} strokeWidth={2} fill="none" />)}
  </g>
);

// Wooden lifting crane (a mast + boom with a rope and stone block). lift 0..1 raises the block.
export const LiftCrane: React.FC<{ x: number; y: number; s?: number; lift: number; swing?: number }> = ({ x, y, s = 1, lift, swing = 0 }) => {
  const by = -40 - lift * 300;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30,0 L0,-460 L30,0" fill="none" stroke={UK.tan} strokeWidth={14} />
      <path d="M-30,0 L0,-460 L30,0" fill="none" {...sumi} />
      <g transform={`rotate(${swing} 0 -440)`}>
        <path d="M-40,-430 L230,-470" stroke={UK.tan} strokeWidth={12} />
        <path d="M-40,-430 L230,-470" {...sumi} />
        <path d={`M220,-468 V${by - 30}`} stroke={UK.sumi} strokeWidth={3} />
        <rect x={185} y={by - 30} width={70} height={56} fill="#9aa0a6" {...sumi} />
        <path d={`M190,${by - 16} H250 M200,${by} H244`} stroke={UK.sumi} strokeWidth={1.6} opacity={0.6} />
      </g>
      <circle cx={0} cy={-120} r={22} fill={UK.tan} {...sumi} />
    </g>
  );
};

// Hand cart loaded with food
export const Cart: React.FC<{ x: number; y: number; s?: number; spin: number }> = ({ x, y, s = 1, spin }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-80} width={180} height={50} fill={UK.tan} {...sumi} />
    {[-60, -24, 12, 48].map((px, i) => <circle key={px} cx={px} cy={-92} r={20} fill={[UK.sage, UK.ochre, UK.ver, UK.sage][i]} {...sumi} />)}
    <path d="M-90,-56 L-150,-90" {...sumi} strokeWidth={6} />
    {[-50, 50].map((wx) => (
      <g key={wx} transform={`translate(${wx} -18) rotate(${spin})`}>
        <circle r={26} fill={UK.cream} {...sumi} />
        <path d="M-26,0 H26 M0,-26 V26" {...sumi} strokeWidth={2.4} />
      </g>
    ))}
  </g>
);

export const Hammer: React.FC<{ a?: number }> = ({ a = 0 }) => (
  <g transform={`rotate(${a})`}><path d="M0,0 L0,-50" stroke={UK.tan} strokeWidth={7} /><rect x={-16} y={-62} width={32} height={16} fill={UK.iron} {...sumi} strokeWidth={2.4} /></g>
);
export const ScrollPlan: React.FC<{ open?: number }> = ({ open = 1 }) => (
  <g>
    <rect x={-6} y={-60 * open} width={70} height={60 * open + 6} fill={UK.cream} {...sumi} strokeWidth={2.6} />
    <path d={`M6,${-40 * open} Q30,${-58 * open} 54,${-40 * open} M10,${-20 * open} H50`} fill="none" stroke={UK.indigo} strokeWidth={2.4} />
    <rect x={-10} y={-4} width={78} height={10} rx={5} fill={UK.tan} {...sumi} strokeWidth={2.4} />
  </g>
);
export { ink };
