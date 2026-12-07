// Ep.21 S4/S5 props: holographic lab, anatomical "glass body", heat wavefronts, frost, protein insets,
// the real-science core-temperature thermometer, smoke, industrial hazard set, debris and a plasma star.
import React from "react";
import { rng, clamp, blob } from "../kit/common";
import { SANS, SERIF } from "./palette";

export const S45Defs: React.FC = () => (
  <>
    <linearGradient id="x45-lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#040a16" /><stop offset="0.55" stopColor="#0b1d33" /><stop offset="1" stopColor="#061020" /></linearGradient>
    <radialGradient id="x45-spot" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#3fb8e0" stopOpacity={0.35} /><stop offset="1" stopColor="#3fb8e0" stopOpacity={0} /></radialGradient>
    <radialGradient id="x45-glowO" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff9a3a" stopOpacity={0.7} /><stop offset="1" stopColor="#ff5a1a" stopOpacity={0} /></radialGradient>
    <radialGradient id="x45-glowR" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff2a2a" stopOpacity={0.6} /><stop offset="1" stopColor="#ff2a2a" stopOpacity={0} /></radialGradient>
    <radialGradient id="x45-glowW" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffffff" stopOpacity={1} /><stop offset="0.4" stopColor="#fff0b0" stopOpacity={0.7} /><stop offset="1" stopColor="#ff8a1a" stopOpacity={0} /></radialGradient>
    <radialGradient id="x45-glowC" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#9fe8ff" stopOpacity={0.6} /><stop offset="1" stopColor="#9fe8ff" stopOpacity={0} /></radialGradient>
    <radialGradient id="x45-smoke" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4a4644" stopOpacity={0.95} /><stop offset="0.7" stopColor="#3a3634" stopOpacity={0.6} /><stop offset="1" stopColor="#2a2624" stopOpacity={0} /></radialGradient>
    <radialGradient id="x45-gas" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#b8d84a" stopOpacity={0.75} /><stop offset="0.7" stopColor="#7a9a2a" stopOpacity={0.4} /><stop offset="1" stopColor="#4a6a1a" stopOpacity={0} /></radialGradient>
    <linearGradient id="x45-ind" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0e12" /><stop offset="0.6" stopColor="#1e2228" /><stop offset="1" stopColor="#14161a" /></linearGradient>
    <linearGradient id="x45-sunsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a0a04" /><stop offset="0.5" stopColor="#a83a0a" /><stop offset="1" stopColor="#ffb02a" /></linearGradient>
    <linearGradient id="x45-tube" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity={0.18} /><stop offset="0.4" stopColor="#ffffff" stopOpacity={0.05} /><stop offset="1" stopColor="#ffffff" stopOpacity={0.2} /></linearGradient>
  </>
);

/** Dark holographic lab with grid floor and a projector ring under the subject. */
export const LabBG: React.FC<{ f: number; x?: number; y?: number }> = ({ f, x = 540, y = 1330 }) => (
  <g>
    <rect x={-800} y={-800} width={2700} height={3600} fill="url(#x45-lab)" />
    {Array.from({ length: 14 }).map((_, i) => <line key={`v${i}`} x1={-200 + i * 110} y1={-200} x2={-200 + i * 110} y2={1250} stroke="#3fb8e0" strokeOpacity={0.06} strokeWidth={2} />)}
    {Array.from({ length: 14 }).map((_, i) => <line key={`h${i}`} x1={-200} y1={i * 95} x2={1300} y2={i * 95} stroke="#3fb8e0" strokeOpacity={0.05} strokeWidth={2} />)}
    {/* perspective floor */}
    <rect x={-800} y={1250} width={2700} height={1600} fill="#030810" opacity={0.7} />
    {Array.from({ length: 17 }).map((_, i) => <line key={`p${i}`} x1={540 + (i - 8) * 40} y1={1250} x2={540 + (i - 8) * 260} y2={2000} stroke="#3fb8e0" strokeOpacity={0.12} strokeWidth={2} />)}
    {Array.from({ length: 7 }).map((_, i) => { const yy = 1250 + Math.pow(i / 6, 1.6) * 700; return <line key={`q${i}`} x1={-300} y1={yy} x2={1400} y2={yy} stroke="#3fb8e0" strokeOpacity={0.1} strokeWidth={2} />; })}
    <ellipse cx={x} cy={y - 420} rx={520} ry={700} fill="url(#x45-spot)" />
    <ellipse cx={x} cy={y} rx={230} ry={40} fill="none" stroke="#7fe8ff" strokeWidth={4} opacity={0.6} />
    <ellipse cx={x} cy={y} rx={180} ry={30} fill="none" stroke="#7fe8ff" strokeWidth={2} strokeDasharray="14 12" strokeDashoffset={-f * 2} opacity={0.6} />
    <ellipse cx={x} cy={y} rx={230} ry={40} fill="#7fe8ff" opacity={0.08} />
  </g>
);

/** Semi-transparent anatomical body (feet at x,y; height h). hi: which organ to emphasise. */
export const AnatomyBody: React.FC<{ x: number; y: number; h: number; f: number; k?: number; hi?: "brain" | "heart" | "lungs" | "liver" | "all" | "cells" | null }> = ({ x, y, h, f, k = 1, hi = null }) => {
  if (k <= 0) return null;
  const s = h / 790;
  const limbs = [
    "M-82,-588 L-104,-440 L-112,-286", "M82,-588 L104,-440 L112,-286",
    "M-36,-300 L-42,-160 L-44,-24", "M36,-300 L42,-160 L44,-24",
  ];
  const torso = "M-76,-606 Q0,-628 76,-606 Q90,-480 66,-382 Q72,-340 66,-288 L-66,-288 Q-72,-340 -66,-382 Q-90,-480 -76,-606 Z";
  const beat = 1 + 0.08 * Math.max(0, Math.sin(f * 0.45)) ** 6;
  const glow = (on: boolean) => (on || hi === "all" ? 1 : 0);
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.25);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={clamp(k)}>
      {/* rim */}
      <g opacity={0.55}>
        <ellipse cx={0} cy={-690} rx={50} ry={60} fill="#bff6ff" />
        <rect x={-24} y={-650} width={48} height={64} fill="#bff6ff" />
        <path d={torso} fill="#bff6ff" stroke="#bff6ff" strokeWidth={10} />
        {limbs.map((d, i) => <path key={i} d={d} stroke="#bff6ff" strokeWidth={i < 2 ? 48 : 60} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
      </g>
      {/* glass fill */}
      <g opacity={0.9}>
        <ellipse cx={0} cy={-690} rx={45} ry={55} fill="#123a52" />
        <rect x={-19} y={-648} width={38} height={60} fill="#123a52" />
        <path d={torso} fill="#123a52" />
        {limbs.map((d, i) => <path key={i} d={d} stroke="#123a52" strokeWidth={i < 2 ? 38 : 50} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
      </g>
      {/* inner shading + vessels */}
      <path d="M0,-630 L0,-300" stroke="#7fe8ff" strokeWidth={6} strokeDasharray="8 8" opacity={0.5} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-62,${-575 + i * 22} Q0,${-560 + i * 22} 62,${-575 + i * 22}`} stroke="#bff6ff" strokeWidth={3} fill="none" opacity={0.25} />)}
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 10},-560 Q${sd * 80},-500 ${sd * 104},-440 L${sd * 110},-300 M${sd * 20},-300 L${sd * 40},-160 L${sd * 42},-40`} stroke="#ff6a7a" strokeWidth={3} fill="none" opacity={0.35} />)}
      {/* organs */}
      <g>
        {/* brain */}
        <ellipse cx={0} cy={-704} rx={34} ry={27} fill="#ff9ab8" opacity={0.8} />
        <path d="M-26,-708 q8,-10 16,0 q8,10 16,0 q8,-10 16,0 M-24,-694 q10,8 20,0 q10,-8 22,2" stroke="#c85a7a" strokeWidth={3} fill="none" />
        {/* lungs */}
        <ellipse cx={-30} cy={-520} rx={27} ry={52} fill="#ff8a9a" opacity={0.7} />
        <ellipse cx={30} cy={-520} rx={27} ry={52} fill="#ff8a9a" opacity={0.7} />
        {/* heart */}
        <g transform={`translate(-8 -500) scale(${beat})`}>
          <path d="M0,18 C-30,-2 -24,-26 -8,-24 C-2,-24 0,-18 0,-14 C0,-18 4,-24 10,-24 C26,-26 30,-2 0,18 Z" fill="#ff3a4a" />
        </g>
        {/* liver */}
        <path d="M-40,-448 Q10,-470 56,-452 Q50,-420 10,-414 Q-30,-420 -40,-448 Z" fill="#c8503a" opacity={0.9} />
        {/* gut */}
        <rect x={-44} y={-400} width={88} height={84} rx={30} fill="#e8a07a" opacity={0.35} />
      </g>
      {/* highlight rings */}
      {glow(hi === "brain") ? <ellipse cx={0} cy={-704} rx={56 + pulse * 6} ry={46 + pulse * 6} fill="none" stroke="#ffd23f" strokeWidth={5} /> : null}
      {glow(hi === "heart") ? <circle cx={-8} cy={-500} r={36 + pulse * 6} fill="none" stroke="#ffd23f" strokeWidth={5} /> : null}
      {glow(hi === "lungs") ? <ellipse cx={0} cy={-520} rx={74 + pulse * 6} ry={66 + pulse * 6} fill="none" stroke="#ffd23f" strokeWidth={4} opacity={0.8} /> : null}
      {glow(hi === "liver") ? <ellipse cx={8} cy={-442} rx={62 + pulse * 6} ry={34 + pulse * 4} fill="none" stroke="#ffd23f" strokeWidth={5} /> : null}
      {hi === "cells" ? Array.from({ length: 40 }).map((_, i) => { const r = rng(i + 11); const px = (r() - 0.5) * 120, py = -640 + r() * 600; return <circle key={i} cx={px} cy={py} r={3 + r() * 3} fill="#9fe8ff" opacity={0.3 + 0.6 * Math.abs(Math.sin(f * 0.2 + i))} />; }) : null}
    </g>
  );
};

/** Orange heat wavefronts travelling from the left that fade out at x=edge. */
export const HeatWaves: React.FC<{ f: number; cy: number; edge: number; k?: number; speed?: number }> = ({ f, cy, edge, k = 1, speed = 7 }) => {
  if (k <= 0) return null;
  const cx = -500, span = edge - cx;
  return (
    <g opacity={clamp(k)}>
      {Array.from({ length: 6 }).map((_, i) => {
        const R = ((f * speed + i * (span / 5)) % span) + 60;
        const front = cx + R;
        const o = clamp((front - 0) / 160) * (1 - clamp((front - (edge - 160)) / 160));
        const a = 0.42;
        const x1 = cx + Math.cos(-a) * R, y1 = cy + Math.sin(-a) * R, x2 = cx + Math.cos(a) * R, y2 = cy + Math.sin(a) * R;
        return <g key={i} opacity={o}>
          <path d={`M${x1},${y1} A${R},${R} 0 0 1 ${x2},${y2}`} stroke="#ff7a2a" strokeWidth={22} fill="none" opacity={0.35} />
          <path d={`M${x1},${y1} A${R},${R} 0 0 1 ${x2},${y2}`} stroke="#ffd08a" strokeWidth={6} fill="none" opacity={0.9} />
        </g>;
      })}
      {/* splash where they die on the field */}
      <ellipse cx={edge} cy={cy} rx={60} ry={320} fill="url(#x45-glowO)" opacity={0.6 + 0.3 * Math.sin(f * 0.3)} />
    </g>
  );
};

/** Frost dendrites forming along the right side of an ellipse (cx,cy,rx,ry); g = growth 0..1. */
export const Frost: React.FC<{ cx: number; cy: number; rx: number; ry: number; g: number; f: number }> = ({ cx, cy, rx, ry, g, f }) => {
  if (g <= 0) return null;
  const r = rng(21);
  return (
    <g>
      {Array.from({ length: 14 }).map((_, i) => {
        const a = -1.15 + (i / 13) * 2.3 + (r() - 0.5) * 0.1;
        const px = cx + Math.cos(a) * rx * 1.04, py = cy + Math.sin(a) * ry * 1.02;
        const sz = (18 + r() * 26) * clamp(g * 1.6 - (i % 5) * 0.12);
        const rot = r() * 60 + f * 0.2;
        if (sz <= 1) return null;
        return <g key={i} transform={`translate(${px} ${py}) rotate(${rot})`} opacity={0.9}>
          {Array.from({ length: 6 }).map((__, j) => <g key={j} transform={`rotate(${j * 60})`}>
            <line x1={0} y1={0} x2={0} y2={-sz} stroke="#e8fbff" strokeWidth={3} strokeLinecap="round" />
            <line x1={0} y1={-sz * 0.55} x2={sz * 0.25} y2={-sz * 0.75} stroke="#e8fbff" strokeWidth={2} />
            <line x1={0} y1={-sz * 0.55} x2={-sz * 0.25} y2={-sz * 0.75} stroke="#e8fbff" strokeWidth={2} />
          </g>)}
        </g>;
      })}
      <ellipse cx={cx + rx} cy={cy} rx={50} ry={ry * 0.7} fill="url(#x45-glowC)" opacity={0.6 * g} />
    </g>
  );
};

/** Circular zoom inset with border + caption. */
export const Inset: React.FC<{ x: number; y: number; r: number; k: number; c?: string; cap?: string; children: React.ReactNode; id: string; from?: { x: number; y: number } }> = ({ x, y, r, k, c = "#7fe8ff", cap, children, id, from }) => {
  if (k <= 0) return null;
  const s = clamp(k);
  return (
    <g opacity={s}>
      {from ? <line x1={from.x} y1={from.y} x2={x} y2={y} stroke={c} strokeWidth={3} strokeDasharray="8 8" opacity={0.8} /> : null}
      {from ? <circle cx={from.x} cy={from.y} r={10} fill={c} /> : null}
      <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * s})`}>
        <clipPath id={id}><circle cx={0} cy={0} r={r} /></clipPath>
        <circle cx={0} cy={0} r={r} fill="#06121e" />
        <g clipPath={`url(#${id})`}>{children}</g>
        <circle cx={0} cy={0} r={r} fill="none" stroke={c} strokeWidth={6} />
        <circle cx={0} cy={0} r={r + 12} fill="none" stroke={c} strokeWidth={2} opacity={0.5} />
        {cap ? <text x={0} y={r + 52} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={3} fill={c} stroke="#000" strokeOpacity={0.6} strokeWidth={6} paintOrder="stroke">{cap}</text> : null}
      </g>
    </g>
  );
};

/** Cells cluster for an inset (centred at 0,0). */
export const CellsView: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(31);
  return (
    <g>
      <rect x={-300} y={-300} width={600} height={600} fill="#2a0e1a" />
      {Array.from({ length: 16 }).map((_, i) => {
        const cx = -200 + (i % 4) * 130 + (r() - 0.5) * 40 + ((Math.floor(i / 4) % 2) * 60), cy = -200 + Math.floor(i / 4) * 130 + (r() - 0.5) * 30;
        const wob = Math.sin(f * 0.08 + i) * 4;
        return <g key={i}>
          <path d={blob(cx, cy, 62 + wob, 56 - wob, i + 3, 9, 0.12)} fill="#e86a8a" stroke="#ffb0c4" strokeWidth={4} opacity={0.9} />
          <circle cx={cx + 6} cy={cy - 4} r={20} fill="#6a2a8a" />
          <circle cx={cx + 12} cy={cy - 10} r={6} fill="#c87ad8" />
        </g>;
      })}
    </g>
  );
};

/** Protein ribbon: intact helix (u=0) progressively unravelling into a loose strand (u=1). */
export const Protein: React.FC<{ f: number; u: number; c?: string }> = ({ f, u, c = "#7fe8ff" }) => {
  const pts: string[] = [];
  const n = 140;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const yy = -170 + t * 340;
    const amp = 70 * (1 - u) + 10 * u;
    const loose = u * (Math.sin(t * 9 + f * 0.1) * 90 + Math.sin(t * 23) * 30);
    const xx = Math.sin(t * Math.PI * 9 + f * 0.05) * amp + loose;
    pts.push(`${i ? "L" : "M"}${xx.toFixed(1)},${yy.toFixed(1)}`);
  }
  const d = pts.join(" ");
  return (
    <g>
      <rect x={-300} y={-300} width={600} height={600} fill={u > 0.3 ? "#2a1206" : "#041624"} />
      <path d={d} stroke="#000" strokeOpacity={0.4} strokeWidth={26} fill="none" strokeLinejoin="round" />
      <path d={d} stroke={c} strokeWidth={18} fill="none" strokeLinejoin="round" />
      <path d={d} stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.6} strokeLinejoin="round" />
      {u > 0.2 ? Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={Math.sin(i * 2.3 + f * 0.1) * 160} cy={((i * 47 - f * 3) % 340 + 340) % 340 - 170} r={6} fill="#ffb060" opacity={0.6 * u} />) : null}
    </g>
  );
};

/** Pill label (top area). */
export const Tag: React.FC<{ x: number; y: number; text: string; k: number; c?: string; fs?: number; bg?: string; sub?: string }> = ({ x, y, text, k, c = "#ffd23f", fs = 54, bg = "rgba(10,10,14,0.78)", sub }) => {
  if (k <= 0) return null;
  const w = text.length * fs * 0.68 + 70;
  const s = clamp(k);
  return (
    <g opacity={s} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * s})`}>
      <rect x={-w / 2} y={-fs * 0.95} width={w} height={fs * 1.45} rx={14} fill={bg} stroke={c} strokeWidth={4} />
      <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={fs} letterSpacing={3} fill={c}>{text}</text>
      {sub ? <text x={0} y={fs * 0.5 + 46} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={28} letterSpacing={3} fill="#fff" stroke="#000" strokeOpacity={0.7} strokeWidth={6} paintOrder="stroke">{sub}</text> : null}
    </g>
  );
};

/** Real-science thermometer card: core-temperature range of real humans. */
export const CoreThermo: React.FC<{ f: number; k: number; fill: number; band: number }> = ({ f, k, fill, band }) => {
  if (k <= 0) return null;
  const x = 330, top = 470, bot = 1230, lo = 30, hi = 44;
  const Y = (t: number) => bot - ((t - lo) / (hi - lo)) * (bot - top);
  const cur = lo + (37 - lo) * fill;
  const ticks = [30, 32, 34, 36, 38, 40, 42, 44];
  return (
    <g opacity={clamp(k)}>
      {/* zones */}
      <rect x={x + 70} y={Y(44)} width={40} height={Y(40) - Y(44)} fill="#ff4a3a" opacity={0.85} />
      <rect x={x + 70} y={Y(35)} width={40} height={Y(30) - Y(35)} fill="#3a8aff" opacity={0.85} />
      <rect x={x + 70} y={Y(40)} width={40} height={Y(35) - Y(40)} fill="#555c66" opacity={0.6} />
      <rect x={x + 62} y={Y(38)} width={56 * band} height={Y(36) - Y(38)} fill="#3fe07a" stroke="#c8ffd8" strokeWidth={3} opacity={0.95} />
      {/* tube */}
      <rect x={x - 34} y={top - 40} width={68} height={bot - top + 60} rx={34} fill="#0e141c" stroke="#cfe8f0" strokeWidth={5} />
      <circle cx={x} cy={bot + 60} r={62} fill="#0e141c" stroke="#cfe8f0" strokeWidth={5} />
      <circle cx={x} cy={bot + 60} r={48} fill="#ff4a3a" />
      <rect x={x - 18} y={Y(cur)} width={36} height={bot + 40 - Y(cur)} fill="#ff4a3a" />
      <rect x={x - 34} y={top - 40} width={68} height={bot - top + 60} rx={34} fill="url(#x45-tube)" />
      {ticks.map((t) => <g key={t}>
        <line x1={x - 60} y1={Y(t)} x2={x - 40} y2={Y(t)} stroke="#cfe8f0" strokeWidth={4} />
        <text x={x - 72} y={Y(t) + 12} textAnchor="end" fontFamily={SANS} fontWeight={700} fontSize={32} fill="#cfe8f0">{t}°</text>
      </g>)}
      {/* labels */}
      <g fontFamily={SANS} fontWeight={800}>
        <text x={x + 140} y={Y(42) + 4} fontSize={36} fill="#ff7a6a">HEATSTROKE</text>
        <text x={x + 140} y={Y(42) + 44} fontSize={28} fill="#ffb0a8">core above ~40°C</text>
        <g opacity={band}>
          <text x={x + 140} y={Y(37) - 2} fontSize={40} fill="#5fff9a">NORMAL CORE</text>
          <text x={x + 140} y={Y(37) + 40} fontSize={30} fill="#c8ffd8">≈ 36 – 38°C</text>
        </g>
        <text x={x + 140} y={Y(32.5) + 4} fontSize={36} fill="#7ab4ff">HYPOTHERMIA</text>
        <text x={x + 140} y={Y(32.5) + 44} fontSize={28} fill="#b8d4ff">core below ~35°C</text>
      </g>
      <line x1={x + 120} y1={Y(37)} x2={x + 130} y2={Y(37)} stroke="#5fff9a" strokeWidth={4} opacity={band} />
      {band > 0 ? <rect x={x + 56} y={Y(38) - 6} width={68} height={Y(36) - Y(38) + 12} fill="none" stroke="#5fff9a" strokeWidth={3} opacity={0.5 + 0.5 * Math.sin(f * 0.3)} /> : null}
    </g>
  );
};

/** Drifting smoke clouds. */
export const Smoke: React.FC<{ f: number; n?: number; op?: number; seed?: number; grad?: string; y0?: number; y1?: number; speed?: number }> = ({ f, n = 18, op = 0.9, seed = 4, grad = "x45-smoke", y0 = -100, y1 = 1900, speed = 1 }) => {
  const r = rng(seed);
  return <g opacity={op}>{Array.from({ length: n }).map((_, i) => {
    const rr = 160 + r() * 260, vx = (0.8 + r() * 1.6) * speed;
    const x = ((r() * 1800 + f * vx) % 1800) - 360, y = y0 + r() * (y1 - y0) - f * 0.4 * speed;
    return <ellipse key={i} cx={x} cy={y} rx={rr * 1.3} ry={rr} fill={`url(#${grad})`} />;
  })}</g>;
};

/** Radiation trefoil warning sign. */
export const Trefoil: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={k}>
    <path d="M0,-120 L110,80 L-110,80 Z" fill="#ffd23f" stroke="#1a1a1a" strokeWidth={10} strokeLinejoin="round" />
    <g transform="translate(0 22) scale(0.62)">
      <circle cx={0} cy={0} r={16} fill="#1a1a1a" />
      {[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M-24,-30 A38,38 0 0 1 24,-30 L58,-82 A98,98 0 0 0 -58,-82 Z" fill="#1a1a1a" />)}
    </g>
  </g>
);

/** Industrial plant interior: pipes, tanks, catwalk, rotating amber beacons; alarm 0..1 red pulse. */
export const Industrial: React.FC<{ f: number; alarm?: number }> = ({ f, alarm = 1 }) => {
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.5);
  return (
    <g>
      <rect x={-800} y={-800} width={2700} height={3600} fill="url(#x45-ind)" />
      {/* back wall panels */}
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-120 + i * 150} y={200} width={140} height={1000} fill="#1a1e24" stroke="#262b33" strokeWidth={4} />)}
      {/* tanks */}
      {[[-60, 760], [1100, 700]].map(([tx, ty], i) => <g key={i}>
        <rect x={tx - 150} y={ty - 380} width={300} height={680} rx={40} fill="#2a3038" stroke="#3a424c" strokeWidth={6} />
        <rect x={tx - 150} y={ty - 380} width={60} height={680} fill="#ffffff" opacity={0.05} />
        {Array.from({ length: 5 }).map((__, j) => <line key={j} x1={tx - 150} y1={ty - 300 + j * 140} x2={tx + 150} y2={ty - 300 + j * 140} stroke="#1a1e24" strokeWidth={6} />)}
        <rect x={tx - 150} y={ty - 40} width={300} height={40} fill="#ffd23f" opacity={0.75} />
        {Array.from({ length: 8 }).map((__, j) => <path key={j} d={`M${tx - 150 + j * 40},${ty - 40} l20,0 l-20,40 l-20,0 Z`} fill="#1a1a1a" opacity={0.8} />)}
      </g>)}
      {/* pipes */}
      <path d="M-200,420 L1300,420 M-200,470 L1300,470" stroke="#3a424c" strokeWidth={30} />
      <path d="M-200,420 L1300,420" stroke="#5a646e" strokeWidth={8} opacity={0.5} />
      <path d="M260,420 L260,1000 M820,470 L820,980" stroke="#3a424c" strokeWidth={34} />
      {[260, 820].map((px) => <rect key={px} x={px - 30} y={700} width={60} height={24} fill="#5a646e" />)}
      {/* catwalk */}
      <rect x={-200} y={1000} width={1500} height={18} fill="#2a3038" />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={-200 + i * 52} y1={1000} x2={-200 + i * 52} y2={940} stroke="#3a424c" strokeWidth={6} />)}
      <line x1={-200} y1={940} x2={1300} y2={940} stroke="#3a424c" strokeWidth={8} />
      {/* floor */}
      <rect x={-800} y={1300} width={2700} height={1600} fill="#101216" />
      <path d="M-200,1300 L1300,1300" stroke="#ffd23f" strokeWidth={14} strokeDasharray="60 40" opacity={0.6} />
      {/* beacons */}
      {[[150, 380], [930, 380]].map(([bx, by], i) => {
        const a = f * 0.25 + i * 2;
        return <g key={i}>
          <path d={`M${bx},${by} L${bx + Math.cos(a) * 900},${by + Math.sin(a) * 300 - 120} L${bx + Math.cos(a + 0.25) * 900},${by + Math.sin(a + 0.25) * 300 + 120} Z`} fill="#ff9a1a" opacity={0.12 * alarm} />
          <circle cx={bx} cy={by} r={80} fill="url(#x45-glowO)" opacity={(0.4 + 0.6 * Math.abs(Math.cos(a))) * alarm} />
          <rect x={bx - 22} y={by - 26} width={44} height={40} rx={12} fill="#ffb02a" />
        </g>;
      })}
      <rect x={-800} y={-800} width={2700} height={3600} fill="#ff1a1a" opacity={0.18 * pulse * alarm} style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

/** Falling debris (beams + chunks) starting at t0. */
export const Debris: React.FC<{ f: number; t0: number; floor?: number }> = ({ f, t0, floor = 1320 }) => {
  const t = f - t0;
  if (t < 0) return null;
  const r = rng(77);
  return <g>{Array.from({ length: 12 }).map((_, i) => {
    const x = 120 + r() * 840, d = r() * 14, w = 30 + r() * 120, hh = 20 + r() * 40, rot0 = r() * 60, spin = (r() - 0.5) * 8;
    const tt = Math.max(0, t - d);
    const y = Math.min(floor - hh, -200 + 0.9 * tt * tt);
    const landed = y >= floor - hh;
    return <g key={i} transform={`translate(${x} ${y}) rotate(${landed ? rot0 : rot0 + spin * tt})`}>
      <rect x={-w / 2} y={-hh / 2} width={w} height={hh} fill={i % 3 ? "#3a3e44" : "#5a4a3a"} stroke="#1a1c20" strokeWidth={3} />
      {i % 3 === 0 ? <rect x={-w / 2} y={-hh / 2} width={w} height={6} fill="#ffd23f" opacity={0.6} /> : null}
    </g>;
  })}</g>;
};

/** Plasma star surface (granulation + prominences), k = intensity. */
export const StarSurface: React.FC<{ f: number; k: number }> = ({ f, k }) => {
  if (k <= 0) return null;
  const r = rng(91);
  return (
    <g opacity={clamp(k)}>
      <rect x={-800} y={-800} width={2700} height={3600} fill="url(#x45-sunsky)" />
      <path d={`M-400,1250 Q540,980 1480,1250 L1480,2600 L-400,2600 Z`} fill="#ff9a1a" />
      {Array.from({ length: 50 }).map((_, i) => { const cx = -200 + r() * 1500, cy = 1180 + r() * 800, rr = 40 + r() * 70; return <path key={i} d={blob(cx, cy, rr, rr * 0.7, i + 5, 7, 0.25)} fill="#ffd25a" stroke="#d8601a" strokeWidth={6} opacity={0.55 + 0.35 * Math.sin(f * 0.15 + i)} />; })}
      {[[260, 1140, 220], [820, 1120, 160]].map(([px, py, pr], i) => <path key={i} d={`M${px - pr},${py + 40} C${px - pr},${py - pr * 1.6 - Math.sin(f * 0.05 + i) * 30} ${px + pr},${py - pr * 1.6} ${px + pr},${py + 40}`} stroke="#ffb02a" strokeWidth={26} fill="none" opacity={0.7} strokeLinecap="round" />)}
      <ellipse cx={540} cy={1150} rx={900} ry={260} fill="url(#x45-glowW)" opacity={0.5} />
    </g>
  );
};

/** Atoms (nucleus + orbits); b = break-apart 0..1 → electrons fly off, nuclei jitter (plasma). */
export const Atoms: React.FC<{ f: number; b: number; k?: number }> = ({ f, b, k = 1 }) => {
  if (k <= 0) return null;
  const pos = [[540, 760], [270, 560], [810, 560], [300, 1000], [790, 1010]];
  return (
    <g opacity={clamp(k)}>
      {pos.map(([x, y], i) => {
        const jx = Math.sin(f * 1.3 + i * 3) * 10 * b, jy = Math.cos(f * 1.1 + i * 5) * 10 * b;
        const sc = i === 0 ? 1.4 : 1;
        return <g key={i} transform={`translate(${x + jx} ${y + jy}) scale(${sc})`}>
          <g opacity={1 - b}>
            <ellipse cx={0} cy={0} rx={110} ry={40} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.6} transform="rotate(30)" />
            <ellipse cx={0} cy={0} rx={110} ry={40} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.6} transform="rotate(-30)" />
          </g>
          {[0, 1].map((e) => {
            const a = f * 0.18 + e * Math.PI + i;
            const ang = e ? -30 : 30;
            const ex0 = Math.cos(a) * 110, ey0 = Math.sin(a) * 40;
            const cr = Math.cos((ang * Math.PI) / 180), sr = Math.sin((ang * Math.PI) / 180);
            let ex = ex0 * cr - ey0 * sr, ey = ex0 * sr + ey0 * cr;
            const fly = b * b * 900;
            const dx = Math.cos(i * 1.7 + e * 2.4), dy = Math.sin(i * 1.7 + e * 2.4);
            ex += dx * fly; ey += dy * fly;
            return <g key={e}>
              {b > 0.05 ? <line x1={ex - dx * 60 * b} y1={ey - dy * 60 * b} x2={ex} y2={ey} stroke="#9fe8ff" strokeWidth={6} opacity={0.6} /> : null}
              <circle cx={ex} cy={ey} r={13} fill="#9fe8ff" />
            </g>;
          })}
          <circle cx={0} cy={0} r={34} fill="url(#x45-glowW)" />
          <circle cx={-8} cy={-6} r={14} fill="#ff6a4a" /><circle cx={8} cy={-4} r={14} fill="#ffffff" /><circle cx={0} cy={9} r={14} fill="#ff6a4a" />
        </g>;
      })}
    </g>
  );
};

/** The ≠ glyph drawn by hand (centre x,y, size s). */
export const NotEq: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 60, c = "#ff5a4a" }) => (
  <g transform={`translate(${x} ${y})`} stroke={c} strokeLinecap="round">
    <line x1={-s} y1={-s * 0.3} x2={s} y2={-s * 0.3} strokeWidth={s * 0.22} />
    <line x1={-s} y1={s * 0.3} x2={s} y2={s * 0.3} strokeWidth={s * 0.22} />
    <line x1={s * 0.45} y1={-s * 0.85} x2={-s * 0.45} y2={s * 0.85} strokeWidth={s * 0.22} />
  </g>
);

/** Canteen prop (centre x,y, rotation). */
export const Canteen: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={46} ry={58} fill="#5a6a4a" stroke="#2a3020" strokeWidth={5} />
    <ellipse cx={-12} cy={-12} rx={14} ry={26} fill="#ffffff" opacity={0.15} />
    <rect x={-12} y={-80} width={24} height={26} rx={4} fill="#8a8f96" stroke="#2a3020" strokeWidth={4} />
    <rect x={-46} y={-6} width={92} height={10} fill="#3a3020" opacity={0.6} />
  </g>
);

/** Hand position helper matching people.tsx Arm geometry (Person at x,y,h; right arm unless left). */
export const handAt = (x: number, y: number, h: number, ang: number, bend: number, left = false) => {
  const s = h / 790;
  const sx = left ? -70 : 70, sy = -596;
  const A = left ? -ang : ang, B = left ? -bend : bend;
  const a1 = (A * Math.PI) / 180;
  const ex = sx + Math.sin(a1) * 135, ey = sy + Math.cos(a1) * 135;
  const a2 = a1 + (B * Math.PI) / 180;
  return { x: x + (ex + Math.sin(a2) * 125) * s, y: y + (ey + Math.cos(a2) * 125) * s };
};

export const Title3: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      <text x={540} y={250} textAnchor="middle" fontFamily={SERIF} fontSize={62} fill="#ffffff" stroke="#000" strokeOpacity={0.6} strokeWidth={8} paintOrder="stroke">TEMPERATURE IMMUNITY</text>
      <g stroke="#000" strokeOpacity={0.5}><NotEq x={540} y={330} s={44} /></g>
      <text x={540} y={445} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill="#ff6a5a" stroke="#000" strokeOpacity={0.6} strokeWidth={8} paintOrder="stroke">INVINCIBILITY</text>
    </g>
  );
};

/** Overlay: right forearm + hand cupped over the mouth (draw after a Person at x,y,h with arm aR=-60,eR=-144). */
export const CoverMouth: React.FC<{ x: number; y: number; h: number; skin?: string; c?: string }> = ({ x, y, h, skin = "#a87650", c = "#8a8f96" }) => {
  const s = h / 790;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M40,-520 L8,-636" stroke={c} strokeWidth={30} strokeLinecap="round" />
      <path d="M40,-520 L8,-636" stroke="#000" strokeOpacity={0.12} strokeWidth={8} strokeLinecap="round" transform="translate(8 0)" />
      <ellipse cx={4} cy={-656} rx={26} ry={22} fill={skin} />
      <path d="M-18,-664 q22,-8 44,0" stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" />
    </g>
  );
};
