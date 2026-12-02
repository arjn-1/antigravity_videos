// 06 Blueprint: white technical drawing on blueprint blue — grid, mottled paper, chalky line mask,
// centre lines, dimension lines with arrowheads, a title block. Adapted from deenukhan/animation-styles (MIT).
import React from "react";
import { AbsoluteFill } from "remotion";
import { H, W, clamp01 } from "./common";

export const BP = { bg: "#123f7f", line: "#eef6ff", soft: "#bcd8ff", accent: "#ffd23f" };
export const thin = { stroke: BP.line, strokeWidth: 2.4, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const obj = { stroke: BP.line, strokeWidth: 5, fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const AXIS = "48 12 6 12";

export const BlueprintDefs: React.FC = () => (
  <defs>
    <pattern id="bp-g" width={30} height={30} patternUnits="userSpaceOnUse"><path d="M30,0H0V30" fill="none" stroke={BP.soft} strokeWidth={1} opacity={0.28} /></pattern>
    <pattern id="bp-G" width={150} height={150} patternUnits="userSpaceOnUse"><path d="M150,0H0V150" fill="none" stroke="#d6e7ff" strokeWidth={2} opacity={0.34} /></pattern>
    <filter id="bp-m" filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><feTurbulence type="fractalNoise" baseFrequency="0.004 0.009" numOctaves={4} seed={6} /><feColorMatrix values="0 0 0 0 0.02  0 0 0 0 0.09  0 0 0 0 0.3  2.2 0 0 0 -0.85" /></filter>
    <filter id="bp-c" filterUnits="userSpaceOnUse" x={-600} y={-600} width={W + 1200} height={H + 1200}>
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={5} result="n" />
      <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  5 0 0 0 -1.2" result="m" />
      <feComposite in="SourceGraphic" in2="m" operator="in" />
    </filter>
  </defs>
);

/** A blueprint sheet. Children are drawn with the chalky line mask, inside a camera (zoom around cx,cy). */
export const BlueprintFrame: React.FC<{ f: number; children: React.ReactNode; zoom?: number; cx?: number; cy?: number; title?: string; sheet?: string; clean?: React.ReactNode }> = ({ f, children, zoom = 1, cx = 540, cy = 860, title = "TRANSPORT NETWORK", sheet = "SHEET 01", clean }) => (
  <AbsoluteFill style={{ background: BP.bg }}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <BlueprintDefs />
      <rect width={W} height={H} fill="url(#bp-g)" />
      <rect width={W} height={H} fill="url(#bp-G)" />
      <rect width={W} height={H} filter="url(#bp-m)" opacity={0.6} />
      <g filter="url(#bp-c)">
        <rect x={34} y={34} width={W - 68} height={H - 68} {...thin} strokeWidth={4} />
        <rect x={50} y={50} width={W - 100} height={H - 100} {...thin} />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${34 + ((W - 68) * i) / 6},34v16M${34 + ((W - 68) * i) / 6},${H - 50}v16`} {...thin} />)}
        <g transform={`translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>{children}</g>
        {/* title block, bottom right below the subtitle zone */}
        <g>
          <rect x={640} y={1640} width={390} height={210} {...thin} strokeWidth={3.4} />
          <path d="M640,1700H1030M640,1760H1030M820,1700V1850" {...thin} />
          <text x={835} y={1684} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={30} fill={BP.line}>{title}</text>
          <text x={730} y={1740} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={22} fill={BP.line}>{sheet}</text>
          <text x={925} y={1740} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={22} fill={BP.line}>SCALE 1:{100 + (Math.floor(f / 30) % 3) * 50}</text>
          <text x={730} y={1810} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={16} fill={BP.line}>FICTIONALENGINEER</text>
          <text x={925} y={1810} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={22} fill={BP.line}>REV {String.fromCharCode(65 + (Math.floor(f / 45) % 4))}</text>
        </g>
      </g>
      {clean}
    </svg>
  </AbsoluteFill>
);

const head = (x: number, y: number, a: number, s = 20) => {
  const c = Math.cos(a), n = Math.sin(a);
  return `M${x},${y}L${x - c * s - n * s * 0.28},${y - n * s + c * s * 0.28}L${x - c * s + n * s * 0.28},${y - n * s - c * s * 0.28}Z`;
};
// a dimension line between two points, with arrowheads, ticks and an optional label
export const Dim: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; o?: number; label?: string }> = ({ a, b, o = 1, label }) => {
  const an = Math.atan2(b.y - a.y, b.x - a.x);
  const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  return (
    <g opacity={o}>
      <path d={`M${a.x},${a.y}L${b.x},${b.y}`} {...thin} strokeWidth={2} />
      <path d={head(a.x, a.y, an + Math.PI) + head(b.x, b.y, an)} fill={BP.line} />
      {label ? (
        <g transform={`rotate(${(an * 180) / Math.PI} ${m.x} ${m.y})`}>
          <rect x={m.x - label.length * 9 - 10} y={m.y - 18} width={label.length * 18 + 20} height={36} fill={BP.bg} />
          <text x={m.x} y={m.y + 9} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} fill={BP.line}>{label}</text>
        </g>
      ) : null}
    </g>
  );
};
export const Arrow: React.FC<{ d: string; end: { x: number; y: number; a: number }; draw?: number; dash?: string; w?: number }> = ({ d, end, draw = 1, dash, w = 3.4 }) => (
  <g>
    <path d={d} {...thin} strokeWidth={w} pathLength={1} strokeDasharray={dash ? undefined : `${draw} 1`} style={dash ? { strokeDasharray: dash } : undefined} />
    {draw >= 0.98 ? <path d={head(end.x, end.y, end.a, 24)} fill={BP.line} /> : null}
  </g>
);
// draw-on helper: any path traced by k (0..1)
export const Trace: React.FC<{ d: string; k: number; w?: number; c?: string; dashed?: boolean }> = ({ d, k, w = 5, c = BP.line, dashed }) =>
  k <= 0 ? null : <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={dashed && k >= 1 ? "0.02 0.015" : `${clamp01(k)} 2`} />;
export const Label: React.FC<{ x: number; y: number; text: string; s?: number; a?: "start" | "middle" | "end"; c?: string; o?: number }> = ({ x, y, text, s = 30, a = "middle", c = BP.line, o = 1 }) => (
  <text x={x} y={y} textAnchor={a} fontFamily="JetBrains Mono" fontSize={s} fill={c} opacity={o} letterSpacing={2}>{text}</text>
);

// ---- technical drawings (origin at centre-bottom unless noted), each traced by k ----
export const BPBicycle: React.FC<{ x: number; y: number; s?: number; k?: number; spin?: number }> = ({ x, y, s = 1, k = 1, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-150, 150].map((cx, i) => (
      <g key={i}>
        <Trace d={`M${cx + 90},-90 A90,90 0 1 1 ${cx + 89.99},-90.5`} k={k * 1.2 - i * 0.1} />
        {k > 0.8 ? Array.from({ length: 8 }, (_, j) => { const a = (j / 8) * Math.PI * 2 + spin; return <path key={j} d={`M${cx},-90 L${cx + Math.cos(a) * 86},${-90 + Math.sin(a) * 86}`} {...thin} strokeWidth={1.6} />; }) : null}
      </g>
    ))}
    <Trace d="M-150,-90 L-40,-90 L60,-220 L-90,-220 Z M-40,-90 L-100,-250 M60,-220 L150,-90 M50,-250 L70,-200 M30,-262 H90 M-125,-255 H-75" k={k * 1.4 - 0.3} />
    {k > 0.9 ? <Dim a={{ x: -240, y: 30 }} b={{ x: 240, y: 30 }} label="1.7 m" o={(k - 0.9) * 10} /> : null}
  </g>
);
export const BPCart: React.FC<{ x: number; y: number; s?: number; k?: number; load?: boolean }> = ({ x, y, s = 1, k = 1, load = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Trace d="M-170,-140 H130 L110,-60 H-150 Z" k={k * 1.3} />
    <Trace d="M130,-140 L230,-200 M230,-200 h40" k={k * 1.3 - 0.2} />
    <Trace d="M-20,-60 m60,0 a60,60 0 1 1 -0.1,0" k={k * 1.3 - 0.3} />
    {load && k > 0.7 ? <g><rect x={-150} y={-220} width={90} height={80} {...thin} /><rect x={-50} y={-200} width={80} height={60} {...thin} /><rect x={40} y={-230} width={70} height={90} {...thin} /><path d="M-150,-220 l90,80 M-60,-220 l-90,80" {...thin} strokeWidth={1.2} /></g> : null}
    {k > 0.95 ? <path d="M-20,-60 V40" {...thin} strokeDasharray={AXIS} /> : null}
  </g>
);
