// 84 Hologram HUD: cyan instrument panels, glowing readouts, dot grid, scanlines, corner brackets.
import React from "react";
import { AbsoluteFill } from "remotion";
import { H, W, rnd } from "./common";

export const HC = { cy: "#49e8ff", dim: "#1b89a6", or: "#ffb03a", red: "#ff4a5a", green: "#5dffb0", bg0: "#0a3144", bg1: "#04151f", bg2: "#01060b", white: "#e8fdff" };

export const HudDefs: React.FC = () => (
  <defs>
    <radialGradient id="hu-bg" cx="50%" cy="50%" r="74%"><stop offset={0} stopColor={HC.bg0} /><stop offset={0.6} stopColor={HC.bg1} /><stop offset={1} stopColor={HC.bg2} /></radialGradient>
    <pattern id="hu-dots" width={40} height={40} patternUnits="userSpaceOnUse"><circle cx={2} cy={2} r={1.6} fill={HC.cy} opacity={0.2} /></pattern>
    <pattern id="hu-scan" width={6} height={6} patternUnits="userSpaceOnUse"><rect width={6} height={2} fill="#000" opacity={0.3} /></pattern>
    <filter id="hu-glow" filterUnits="userSpaceOnUse" x={-200} y={-200} width={W + 400} height={H + 400}>
      <feGaussianBlur stdDeviation={6} result="a" />
      <feGaussianBlur in="SourceGraphic" stdDeviation={18} result="b" />
      <feMerge><feMergeNode in="b" /><feMergeNode in="a" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
);

// A full-screen HUD shot. Children are drawn in the glowing layer. red tints the panel to an alarm state.
export const HudFrame: React.FC<{ f: number; children: React.ReactNode; red?: number; zoom?: number; cx?: number; cy?: number; noFrame?: boolean; bg?: boolean; under?: React.ReactNode }> = ({ f, children, red = 0, zoom = 1, cx = 540, cy = 860, noFrame, bg = true, under }) => {
  const jit = rnd(Math.floor(f / 2) * 3 + 1) > 0.92 ? (rnd(f * 4) - 0.5) * 14 : 0;
  const flick = 0.9 + rnd(f * 8) * 0.1;
  return (
    <AbsoluteFill style={{ background: bg ? HC.bg2 : "transparent" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <HudDefs />
        {bg ? <><rect width={W} height={H} fill="url(#hu-bg)" /><rect width={W} height={H} fill="url(#hu-dots)" /></> : null}
        {under}
        <g transform={`translate(${jit} 0) translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`} opacity={flick} filter="url(#hu-glow)">
          {children}
        </g>
        {!noFrame ? <HudChrome f={f} /> : null}
        {red > 0 ? <rect width={W} height={H} fill={HC.red} opacity={0.16 * red} style={{ mixBlendMode: "screen" }} /> : null}
        <rect width={W} height={H} fill="url(#hu-scan)" />
      </svg>
    </AbsoluteFill>
  );
};

// corner brackets + top tick strip
export const HudChrome: React.FC<{ f: number }> = ({ f }) => (
  <g opacity={0.9}>
    {[[44, 44, 1, 1], [W - 44, 44, -1, 1], [44, H - 44, 1, -1], [W - 44, H - 44, -1, -1]].map(([x, y, a, b], i) => (
      <path key={i} d={`M${x + a * 90},${y} L${x},${y} L${x},${y + b * 90}`} fill="none" stroke={HC.cy} strokeWidth={4} />
    ))}
    <path d={`M90,92 L${W - 90},92`} stroke={HC.dim} strokeWidth={2} />
    {Array.from({ length: 46 }).map((_, i) => <path key={i} d={`M${90 + i * 20},92 L${90 + i * 20},${i % 5 === 0 ? 108 : 100}`} stroke={HC.dim} strokeWidth={2} />)}
    <rect x={90 + ((f * 6) % 900)} y={86} width={14} height={12} fill={HC.cy} />
  </g>
);

export const HT: React.FC<{ x: number; y: number; s?: number; c?: string; a?: "start" | "middle" | "end"; mono?: boolean; children: React.ReactNode; op?: number; ls?: number }> = ({ x, y, s = 40, c = HC.cy, a = "start", mono, children, op = 1, ls = 2 }) => (
  <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontFamily={mono ? "JetBrains Mono" : "Tektur"} letterSpacing={ls} opacity={op}>{children}</text>
);

// panel with notched corners
export const HudPanel: React.FC<{ x: number; y: number; w: number; h: number; c?: string; fill?: number; title?: string; children?: React.ReactNode }> = ({ x, y, w, h, c = HC.cy, fill = 0.08, title, children }) => (
  <g>
    <path d={`M${x + 24},${y} H${x + w} V${y + h - 24} L${x + w - 24},${y + h} H${x} V${y + 24} Z`} fill={c} fillOpacity={fill} stroke={c} strokeWidth={3} />
    {title ? <><rect x={x + 24} y={y - 18} width={title.length * 19 + 30} height={36} fill={HC.bg2} stroke={c} strokeWidth={2} /><HT x={x + 39} y={y + 10} s={26} c={c}>{title}</HT></> : null}
    {children}
  </g>
);

// Big glowing balance readout with label. value animates however the caller wants.
export const Balance: React.FC<{ x?: number; y: number; value: string; label?: string; c?: string; s?: number; sub?: string; subC?: string }> = ({ x = 540, y, value, label = "AVAILABLE BALANCE", c = HC.cy, s = 120, sub, subC = HC.green }) => (
  <g>
    <HT x={x} y={y - s * 0.95} s={s * 0.26} a="middle" c={HC.dim} ls={6}>{label}</HT>
    <HT x={x} y={y} s={s} a="middle" c={c} mono ls={0}>{value}</HT>
    {sub ? <HT x={x} y={y + s * 0.6} s={s * 0.28} a="middle" c={subC} ls={4}>{sub}</HT> : null}
  </g>
);

// a phone-shaped hologram frame (children in local coords 0..w, 0..h)
export const HoloPhone: React.FC<{ x: number; y: number; w?: number; h?: number; children?: React.ReactNode; c?: string }> = ({ x, y, w = 520, h = 900, children, c = HC.cy }) => (
  <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
    <rect width={w} height={h} rx={60} fill={c} fillOpacity={0.06} stroke={c} strokeWidth={5} />
    <rect x={w / 2 - 60} y={22} width={120} height={14} rx={7} fill={c} opacity={0.6} />
    {children}
  </g>
);

// a line chart that draws up to progress p (0..1). pts: values 0..1
export const HudGraph: React.FC<{ x: number; y: number; w: number; h: number; pts: number[]; p?: number; c?: string; grid?: boolean }> = ({ x, y, w, h, pts, p = 1, c = HC.cy, grid = true }) => {
  const n = Math.max(2, Math.floor(pts.length * p));
  const d = pts.slice(0, n).map((v, i) => `${i ? "L" : "M"}${(x + (i / (pts.length - 1)) * w).toFixed(1)},${(y + h - v * h).toFixed(1)}`).join(" ");
  const last = pts[n - 1];
  return (
    <g>
      {grid ? Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${x},${y + (i / 4) * h} H${x + w}`} stroke={HC.dim} strokeWidth={1.5} opacity={0.6} />) : null}
      <path d={`M${x},${y} V${y + h} H${x + w}`} stroke={HC.dim} strokeWidth={3} fill="none" />
      <path d={d} stroke={c} strokeWidth={6} fill="none" strokeLinejoin="round" />
      <circle cx={x + ((n - 1) / (pts.length - 1)) * w} cy={y + h - last * h} r={11} fill={c} />
    </g>
  );
};

// a ring gauge 0..1
export const Gauge: React.FC<{ x: number; y: number; r: number; v: number; c?: string; label?: string }> = ({ x, y, r, v, c = HC.cy, label }) => {
  const a = -Math.PI / 2 + Math.max(0.0001, Math.min(0.9999, v)) * Math.PI * 2;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={HC.dim} strokeWidth={10} opacity={0.5} />
      <path d={`M${x},${y - r} A${r},${r} 0 ${v > 0.5 ? 1 : 0} 1 ${(x + Math.cos(a) * r).toFixed(1)},${(y + Math.sin(a) * r).toFixed(1)}`} stroke={c} strokeWidth={10} fill="none" />
      {label ? <HT x={x} y={y + 12} s={30} a="middle" c={c}>{label}</HT> : null}
    </g>
  );
};

// digital glitch slices over everything (k 0..1)
export const Glitch: React.FC<{ f: number; k: number }> = ({ f, k }) => {
  if (k <= 0) return null;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        {Array.from({ length: 9 }, (_, i) => {
          const y = rnd(f * 7 + i) * H, h = 10 + rnd(f * 3 + i) * 60;
          return <rect key={i} x={(rnd(f + i * 9) - 0.5) * 120} y={y} width={W} height={h} fill={i % 2 ? HC.cy : HC.red} opacity={0.25 * k} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
