// Helpers for S6/S7: Art Deco energy meter, material orbs, woodcut glyphs.
import React from "react";
import { clamp, hash } from "../styles/ep36/kit";
import { DC, Mat, WC, wedge } from "../styles/ep36/mat";

// Stepped Art Deco gauge: gold bars inside a stepped black/emerald case.
export const DecoMeter: React.FC<{ x: number; y: number; h: number; level: number; f: number; label?: boolean; s?: number }> = ({ x, y, h, level, f, label = true, s = 1 }) => {
  const n = 12, w = 120;
  const low = level < 0.3;
  const blink = low ? 0.55 + 0.45 * Math.abs(Math.sin(f * 0.25)) : 1;
  const top = `M${-w / 2},0 V${-h} H${-w / 2 + 14} V${-h - 22} H${-w / 2 + 30} V${-h - 40} H${w / 2 - 30} V${-h - 22} H${w / 2 - 14} V${-h} H${w / 2} V0 Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={top} fill={DC.black} stroke="url(#dc-gold)" strokeWidth={6} />
      <path d={`M${-w / 2 + 12},-8 V${-h + 8} H${w / 2 - 12} V-8 Z`} fill={DC.emerald} stroke="url(#dc-gold)" strokeWidth={2} />
      {Array.from({ length: n }, (_, i) => {
        const on = (i + 0.5) / n <= level;
        const yy = -16 - i * ((h - 30) / n);
        return <path key={i} d={`M${-w / 2 + 22},${yy} H${w / 2 - 22} L${w / 2 - 30},${yy - (h - 30) / n + 8} H${-w / 2 + 30} Z`} fill={on ? (low ? "#e2683a" : "url(#dc-goldh)") : "#0f1d1d"} opacity={on ? blink : 1} />;
      })}
      {/* lightning glyph */}
      <path d={`M6,${-h - 34} L-10,${-h - 10} H2 L-6,${-h + 10} L12,${-h - 16} H0 Z`} fill="url(#dc-goldh)" opacity={0} />
      {label ? <text x={0} y={46} textAnchor="middle" fontFamily="Anton" fontSize={34} letterSpacing={6} fill="url(#dc-goldh)">ENERGY</text> : null}
      {label ? <text x={0} y={86} textAnchor="middle" fontFamily="Anton" fontSize={30} letterSpacing={2} fill={low ? "#ff9a6a" : "#efe6cc"}>{Math.round(clamp(level) * 100)}%</text> : null}
    </g>
  );
};

export const OrbDefs: React.FC<{ f: number }> = ({ f }) => (
  <>
    <radialGradient id="orb-steel" cx="0.36" cy="0.3" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.25" stopColor="#dfe6ee" /><stop offset="0.55" stopColor="#7c8794" /><stop offset="0.8" stopColor="#3a414a" /><stop offset="1" stopColor="#aab4c0" /></radialGradient>
    <radialGradient id="orb-rubber" cx="0.36" cy="0.3" r="0.75"><stop offset="0" stopColor="#ffb39a" /><stop offset="0.3" stopColor="#f0613a" /><stop offset="0.8" stopColor="#a8301a" /><stop offset="1" stopColor="#6c1a0c" /></radialGradient>
    <radialGradient id="orb-glass" cx="0.36" cy="0.3" r="0.75"><stop offset="0" stopColor="#ffffff" stopOpacity={0.9} /><stop offset="0.3" stopColor="#c9f0ff" stopOpacity={0.35} /><stop offset="0.85" stopColor="#7fd6ff" stopOpacity={0.2} /><stop offset="1" stopColor="#e8fbff" stopOpacity={0.8} /></radialGradient>
    <radialGradient id="orb-stone" cx="0.36" cy="0.3" r="0.75"><stop offset="0" stopColor="#c2bbaf" /><stop offset="0.5" stopColor="#8b857c" /><stop offset="1" stopColor="#4e4a44" /></radialGradient>
    <radialGradient id="orb-diamond" cx="0.36" cy="0.3" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#d6f3ff" /><stop offset="1" stopColor="#8cc4e6" /></radialGradient>
  </>
);
// A material orb (diamond is a faceted gem shape)
export const Orb: React.FC<{ m: Mat; x: number; y: number; r: number; f: number; op?: number; glow?: number }> = ({ m, x, y, r, f, op = 1, glow = 0 }) => {
  if (m === "diamond") {
    const pts = Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; });
    return (
      <g opacity={op}>
        {glow > 0 ? <circle cx={x} cy={y} r={r * 1.7} fill="#ffffff" opacity={glow * 0.25} /> : null}
        {pts.map((p, i) => { const q = pts[(i + 1) % 8]; return <path key={i} d={`M${x},${y} L${p[0]},${p[1]} L${q[0]},${q[1]} Z`} fill={["#ffffff", "#cdeffd", "#a9dbf4", "#e9e4ff", "#bfe8fb", "#ffffff", "#9fd2f0", "#dff6ff"][(i + Math.floor(f / 10)) % 8]} stroke="#fff" strokeWidth={2} />; })}
        <path d={`M${x},${y - r * 0.9} l${r * 0.08},${r * 0.3} l${r * 0.3},${r * 0.08} l${-r * 0.3},${r * 0.08} l${-r * 0.08},${r * 0.3} l${-r * 0.08},${-r * 0.3} l${-r * 0.3},${-r * 0.08} l${r * 0.3},${-r * 0.08} Z`} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f * 0.3)} />
      </g>
    );
  }
  return (
    <g opacity={op}>
      {glow > 0 ? <circle cx={x} cy={y} r={r * 1.7} fill={m === "steel" ? "#f6dc94" : "#ffffff"} opacity={glow * 0.3} /> : null}
      <circle cx={x} cy={y} r={r} fill={`url(#orb-${m})`} stroke={m === "glass" ? "#e8fbff" : "rgba(0,0,0,0.35)"} strokeWidth={m === "glass" ? 3 : 2} />
      {m === "stone" ? Array.from({ length: 14 }, (_, i) => <circle key={i} cx={x + (hash(i * 3.1) - 0.5) * r * 1.3} cy={y + (hash(i * 5.3) - 0.5) * r * 1.3} r={r * 0.05} fill={i % 2 ? "#3f3b35" : "#d4cdc0"} opacity={0.7} />) : null}
      {m === "steel" ? <path d={`M${x - r * 0.8},${y + r * 0.15} Q${x},${y - r * 0.05} ${x + r * 0.8},${y + r * 0.15}`} stroke="#fff" strokeWidth={r * 0.08} fill="none" opacity={0.6} /> : null}
      {m === "glass" ? <path d={`M${x - r * 0.5},${y + r * 0.5} Q${x},${y + r * 0.75} ${x + r * 0.55},${y + r * 0.4}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" opacity={0.8} /> : null}
      <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.22} ry={r * 0.14} fill="#fff" opacity={m === "stone" ? 0.25 : 0.75} transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.4})`} />
    </g>
  );
};

// Woodcut glyphs (ink on paper, 100×100 box centred at 0,0)
export const WoodGlyph: React.FC<{ m: Mat; x: number; y: number; s?: number }> = ({ m, x, y, s = 1 }) => {
  const I = WC.ink, Pp = WC.paper;
  let body: React.ReactNode = null;
  if (m === "steel") body = <g><path d="M-44,-40 H44 V-26 H8 V26 H44 V40 H-44 V26 H-8 V-26 H-44 Z" fill={I} /><path d={wedge(-36, -33, 30, -33, 2) + wedge(-36, 33, 30, 33, 2)} fill={Pp} /></g>;
  if (m === "rubber") body = <g><path d="M-46,10 Q-30,-40 -12,10 T22,10 T50,-6" stroke={I} strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M-40,4 Q-30,-24 -20,2" stroke={Pp} strokeWidth={3} fill="none" /></g>;
  if (m === "glass") body = <g><rect x={-36} y={-44} width={72} height={88} fill={Pp} stroke={I} strokeWidth={10} /><path d="M0,-6 L-20,-30 M0,-6 L24,-22 M0,-6 L-10,30 M0,-6 L28,18 M0,-6 L-30,8" stroke={I} strokeWidth={4} /></g>;
  if (m === "stone") body = <g><path d="M-44,30 L-36,-24 L-6,-42 L34,-30 L46,14 L20,40 Z" fill={I} /><path d={wedge(-26, -14, 10, -30, 3) + wedge(-30, 8, 0, -4, 3) + wedge(6, 14, 34, 0, 3)} fill={Pp} /></g>;
  if (m === "diamond") body = <g><path d="M-44,-14 L-24,-38 H24 L44,-14 L0,44 Z" fill={I} /><path d="M-44,-14 H44 M-24,-38 L-10,-14 L0,44 M24,-38 L10,-14 L0,44 M-10,-14 L0,-38 L10,-14" stroke={Pp} strokeWidth={4} fill="none" /></g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={62} fill={Pp} stroke={I} strokeWidth={12} />{body}</g>;
};
