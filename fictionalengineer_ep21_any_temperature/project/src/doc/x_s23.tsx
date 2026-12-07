// Ep.21 S2/S3 props: snow crystals, temperature tags, construction (cranes, steel frames), polar camp
// (dome tents, drilling rig, flags), rescue beams, glass test chamber + dial, extreme-climate city.
import React from "react";
import { clamp, rng, lerp } from "../kit/common";
import { SANS, MONO } from "./palette";

export const vis = (f: number, a: number, b: number) => f >= a && f < b;

export const X23Defs: React.FC = () => (
  <>
    <linearGradient id="x-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6d8" stopOpacity={0.75} /><stop offset="1" stopColor="#fff6d8" stopOpacity={0} /></linearGradient>
    <linearGradient id="x-lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c141e" /><stop offset="0.7" stopColor="#1a2634" /><stop offset="1" stopColor="#0a0e14" /></linearGradient>
    <linearGradient id="x-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e1624" /><stop offset="0.65" stopColor="#2a3a52" /><stop offset="1" stopColor="#5a6a82" /></linearGradient>
    <linearGradient id="x-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e2240" /><stop offset="0.45" stopColor="#8a4a5a" /><stop offset="0.8" stopColor="#f2a05a" /><stop offset="1" stopColor="#ffd08a" /></linearGradient>
    <linearGradient id="x-glassC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bfefff" stopOpacity={0.28} /><stop offset="0.5" stopColor="#bfefff" stopOpacity={0.06} /><stop offset="1" stopColor="#bfefff" stopOpacity={0.2} /></linearGradient>
    <linearGradient id="x-tower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8dccb" /><stop offset="0.6" stopColor="#c9b89c" /><stop offset="1" stopColor="#8a7a64" /></linearGradient>
    <radialGradient id="x-lamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fffbe8" stopOpacity={1} /><stop offset="1" stopColor="#fffbe8" stopOpacity={0} /></radialGradient>
    <radialGradient id="x-dome" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#f4fbff" stopOpacity={0.9} /><stop offset="0.6" stopColor="#9fc8dc" stopOpacity={0.55} /><stop offset="1" stopColor="#5a7a90" stopOpacity={0.6} /></radialGradient>
  </>
);

/** Six-armed snow crystal. */
export const Flake: React.FC<{ x: number; y: number; s?: number; rot?: number; op?: number }> = ({ x, y, s = 1, rot = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
    {[0, 60, 120].map((a) => <path key={a} d="M-10,0 L10,0 M-6,-3 L-4,0 L-6,3 M6,-3 L4,0 L6,3" transform={`rotate(${a})`} stroke="#ffffff" strokeWidth={1.6} fill="none" strokeLinecap="round" />)}
    <circle r={1.6} fill="#fff" />
  </g>
);

/** Small pill label (e.g. "+52°C · DESERT SITE"). */
export const Tag: React.FC<{ x: number; y: number; text: string; c?: string; k?: number; a?: "start" | "middle" }> = ({ x, y, text, c = "#ffb25a", k = 1, a = "start" }) => {
  if (k <= 0) return null;
  const w = text.length * 17 + 44, x0 = a === "middle" ? x - w / 2 : x;
  return (
    <g opacity={clamp(k)} transform={`translate(${(1 - clamp(k)) * -20} 0)`}>
      <rect x={x0} y={y - 34} width={w} height={52} rx={26} fill="rgba(8,12,20,0.72)" stroke={c} strokeWidth={2.5} />
      <circle cx={x0 + 24} cy={y - 8} r={7} fill={c} />
      <text x={x0 + 40} y={y} fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={2} fill="#fff">{text}</text>
    </g>
  );
};

/** Tower crane: mast foot at (x,y), height h; jib swings by `swing` (-1..1). */
export const Crane: React.FC<{ x: number; y: number; h: number; swing?: number; c?: string; load?: number }> = ({ x, y, h, swing = 0, c = "#f2b630", load = 0.5 }) => {
  const top = y - h, jib = h * 0.75 * Math.cos(swing * 0.5), tx = x + jib, cj = x - h * 0.22;
  const trolley = x + jib * (0.4 + 0.5 * load);
  return (
    <g>
      <rect x={x - 12} y={top} width={24} height={h} fill={c} />
      {Array.from({ length: Math.floor(h / 36) }).map((_, i) => <path key={i} d={`M${x - 12},${top + i * 36} L${x + 12},${top + i * 36 + 36}`} stroke="#8a6a1a" strokeWidth={3} />)}
      <path d={`M${cj},${top} L${tx},${top} L${tx},${top + 14} L${cj},${top + 14} Z`} fill={c} />
      <path d={`M${x},${top - 60} L${tx * 0.6 + x * 0.4},${top} M${x},${top - 60} L${cj},${top}`} stroke="#8a6a1a" strokeWidth={3} />
      <rect x={x - 8} y={top - 60} width={16} height={60} fill={c} />
      <rect x={cj - 4} y={top + 14} width={50} height={40} fill="#5a5a5a" />
      <rect x={x + 14} y={top + 16} width={34} height={30} fill="#3a4a5a" />
      <line x1={trolley} y1={top + 14} x2={trolley} y2={top + 14 + h * 0.45} stroke="#333" strokeWidth={2} />
      <rect x={trolley - 70} y={top + 14 + h * 0.45} width={140} height={14} fill="#7a4a2a" />
    </g>
  );
};

/** Steel skeleton building under construction (foot at x..x+w, y), progress 0..1 of floors built. */
export const SteelFrame: React.FC<{ x: number; y: number; w: number; floors: number; fh?: number; built?: number; clad?: number; c?: string }> = ({ x, y, w, floors, fh = 70, built = 1, clad = 0.4, c = "#6a3a2a" }) => {
  const n = Math.floor(floors * built), cols = Math.max(3, Math.round(w / 90));
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const yy = y - (i + 1) * fh;
        return <g key={i}>
          {i < n * clad ? <rect x={x} y={yy} width={w} height={fh} fill="#8fb0c4" opacity={0.85} /> : null}
          {i < n * clad ? Array.from({ length: cols }).map((_, j) => <rect key={j} x={x + j * (w / cols) + 6} y={yy + 8} width={w / cols - 12} height={fh - 16} fill={j % 2 ? "#cfe2ee" : "#a8c6d8"} opacity={0.7} />) : null}
          <rect x={x - 4} y={yy} width={w + 8} height={7} fill={c} />
          {Array.from({ length: cols + 1 }).map((_, j) => <rect key={`c${j}`} x={x + j * (w / cols) - 4} y={yy} width={8} height={fh} fill={c} />)}
          {i >= n * clad && i % 2 === 0 ? <path d={`M${x},${yy + fh} L${x + w / cols},${yy} M${x + w - w / cols},${yy} L${x + w},${yy + fh}`} stroke={c} strokeWidth={4} /> : null}
        </g>;
      })}
    </g>
  );
};

/** Orange dome tent. */
export const DomeTent: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#e8622a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={150} ry={18} fill="#9fb4c8" opacity={0.6} />
    <path d="M-140,0 Q-130,-150 0,-160 Q130,-150 140,0 Z" fill={c} />
    <path d="M-140,0 Q-40,-170 60,-150 M140,0 Q40,-170 -60,-150" stroke="#7a2a10" strokeWidth={5} fill="none" opacity={0.6} />
    <path d="M-30,0 Q-20,-80 0,-84 Q20,-80 30,0 Z" fill="#3a1a10" />
    <path d="M-140,0 Q-130,-150 0,-160 Q-60,-120 -90,0 Z" fill="#fff" opacity={0.15} />
    <path d="M-120,-30 Q-60,-70 20,-64 Q100,-60 128,-26" stroke="#fff" strokeWidth={10} fill="none" opacity={0.85} />
  </g>
);

/** Polar drilling rig; drill rotates with f. */
export const DrillRig: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90,0 L-14,-420 L14,-420 L90,0" stroke="#c83a2a" strokeWidth={14} fill="none" />
    {[-320, -220, -120].map((yy) => <path key={yy} d={`M${-90 * (-yy / 420) - 6},${yy + 420 - 420} `} />)}
    {[90, 190, 290].map((yy, i) => { const w = 90 * (1 - (420 - yy) / 420); return <line key={i} x1={-w + 4} y1={-(420 - yy) + 0 - 0} x2={w - 4} y2={-(420 - yy)} stroke="#c83a2a" strokeWidth={8} />; })}
    <rect x={-8} y={-400} width={16} height={420} fill="#5a5a5a" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-8} y1={-380 + ((i * 50 + f * 6) % 400)} x2={8} y2={-370 + ((i * 50 + f * 6) % 400)} stroke="#2a2a2a" strokeWidth={3} />)}
    <rect x={-120} y={-80} width={110} height={80} fill="#3a4a5a" />
    <rect x={-110} y={-70} width={40} height={26} fill="#ffd88a" opacity={0.85} />
    <ellipse cx={0} cy={4} rx={130} ry={16} fill="#8fa4b8" opacity={0.6} />
    <circle cx={0} cy={-424} r={10} fill="#ffef9a" />
  </g>
);

/** Fluttering flag on a pole; foot at (x, y). */
export const Flag: React.FC<{ x: number; y: number; s?: number; f: number; c?: string; wind?: number }> = ({ x, y, s = 1, f, c = "#e83a2a", wind = 1 }) => {
  const w1 = Math.sin(f * 0.5) * 10 * wind, w2 = Math.sin(f * 0.5 + 1.4) * 14 * wind;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1={0} y1={0} x2={0} y2={-200} stroke="#3a3a3a" strokeWidth={5} />
      <path d={`M0,-198 Q35,${-206 + w1} 70,${-196 + w2 * 0.5} Q100,${-190 + w2} 110,${-188 + w2} L108,${-140 + w2} Q70,${-150 + w1} 35,${-148 + w1 * 0.4} Q15,-146 0,-150 Z`} fill={c} />
    </g>
  );
};

/** Light beam from (x,y) at angle ang (deg), length len, half-width w. */
export const Beam: React.FC<{ x: number; y: number; ang: number; len?: number; w?: number; op?: number }> = ({ x, y, ang, len = 900, w = 160, op = 0.55 }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={op} style={{ mixBlendMode: "screen" }}>
    <path d={`M0,-6 L${len},${-w} L${len},${w} L0,6 Z`} fill="url(#x-beam)" />
    <circle r={18} fill="url(#x-lamp)" />
  </g>
);

/** Small tracked snow vehicle (rescue). */
export const SnowCat: React.FC<{ x: number; y: number; s?: number; f: number; lights?: number }> = ({ x, y, s = 1, f, lights = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-60} width={460} height={60} rx={30} fill="#2a2a2a" />
    {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={-190 + i * 63} cy={-30} r={20} fill="#4a4a4a" stroke="#1a1a1a" strokeWidth={4} />)}
    <path d="M-200,-60 L-200,-190 L60,-190 L140,-120 L220,-110 L220,-60 Z" fill="#e8622a" />
    <path d="M-170,-170 L40,-170 L100,-120 L-170,-120 Z" fill="#2a3a4a" />
    <path d="M-200,-190 L60,-190 L70,-180 L-200,-182 Z" fill="#fff" opacity={0.85} />
    <rect x={-60} y={-205} width={80} height={14} rx={6} fill={lights ? (Math.floor(f / 6) % 2 ? "#ff3a2a" : "#3a8aff") : "#555"} />
    <circle cx={214} cy={-86} r={12} fill="#fffbe0" />
  </g>
);

/** Glass test chamber, centre-bottom (x, y), size w×h. temp drives frost / heat tint. */
export const Chamber: React.FC<{ x: number; y: number; w: number; h: number; temp: number; f: number; children?: React.ReactNode }> = ({ x, y, w, h, temp, f, children }) => {
  const cold = clamp(-temp / 60), hot = clamp(temp / 70);
  const x0 = x - w / 2, y0 = y - h;
  const r = rng(4);
  return (
    <g>
      <rect x={x0} y={y0} width={w} height={h} fill={cold > 0 ? "#5ab4ff" : "#ff6a2a"} opacity={0.12 + 0.18 * Math.max(cold, hot)} />
      {children}
      {hot > 0.2 ? Array.from({ length: 6 }).map((_, i) => { const yy = y0 + 80 + ((i * 160 - f * 4) % (h - 120) + (h - 120)) % (h - 120); return <path key={i} d={`M${x0 + 20},${yy} q${w / 4},-14 ${w / 2},0 t${w / 2 - 40},0`} stroke="#ffd0a0" strokeWidth={3} fill="none" opacity={0.35 * hot} />; }) : null}
      {cold > 0.05 ? <g opacity={cold}>
        {Array.from({ length: 34 }).map((_, i) => { const side = i % 4, t = r(); const px = side === 0 ? x0 + 4 + r() * 60 : side === 1 ? x0 + w - 4 - r() * 60 : x0 + t * w, py = side < 2 ? y0 + t * h : side === 2 ? y0 + 4 + r() * 50 : y - 4 - r() * 60; return <path key={i} d={`M${px},${py} l${8 + r() * 18},${-6 + r() * 12} l${-4},${10 + r() * 10} Z`} fill="#eaf8ff" opacity={0.7} />; })}
        <rect x={x0} y={y0} width={w} height={h} fill="#dff4ff" opacity={0.12 * cold} />
      </g> : null}
      <rect x={x0} y={y0} width={w} height={h} fill="url(#x-glassC)" />
      <rect x={x0} y={y0} width={w} height={h} fill="none" stroke="#c8d8e4" strokeWidth={14} />
      <rect x={x0 - 30} y={y} width={w + 60} height={40} fill="#3a4450" />
      <rect x={x0 - 30} y={y0 - 50} width={w + 60} height={50} fill="#3a4450" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={x0 + 20 + i * ((w - 40) / 8)} y={y0 - 38} width={(w - 40) / 8 - 10} height={26} fill={cold > hot ? "#7fd8ff" : "#ff9a5a"} opacity={0.35 + 0.4 * Math.max(cold, hot)} />)}
      <path d={`M${x0 + 40},${y0 + 40} L${x0 + 160},${y0 + 40} L${x0 + 40},${y0 + 360} Z`} fill="#fff" opacity={0.08} />
    </g>
  );
};

/** Analog dial −60…+70 °C. */
export const Dial: React.FC<{ x: number; y: number; r?: number; temp: number }> = ({ x, y, r = 110, temp }) => {
  const a = lerp(-130, 130, (temp + 60) / 130);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 14} fill="#1a222c" stroke="#9aa8b4" strokeWidth={5} />
      <circle r={r} fill="#0e141a" />
      {Array.from({ length: 14 }).map((_, i) => { const t = -60 + i * 10, aa = ((lerp(-130, 130, (t + 60) / 130) - 90) * Math.PI) / 180; return <line key={i} x1={Math.cos(aa) * (r - 6)} y1={Math.sin(aa) * (r - 6)} x2={Math.cos(aa) * (r - (i % 2 ? 16 : 26))} y2={Math.sin(aa) * (r - (i % 2 ? 16 : 26))} stroke={t < 0 ? "#7fd8ff" : t > 37 ? "#ff8a4a" : "#fff"} strokeWidth={4} />; })}
      <text y={r * 0.45} textAnchor="middle" fontFamily={MONO} fontSize={r * 0.26} fontWeight={700} fill={temp < 0 ? "#7fd8ff" : "#ff9a5a"}>{temp > 0 ? "+" : ""}{Math.round(temp)}°</text>
      <text y={-r * 0.38} textAnchor="middle" fontFamily={SANS} fontSize={r * 0.13} fontWeight={800} letterSpacing={2} fill="#9aa8b4">CHAMBER</text>
      <g transform={`rotate(${a})`}><path d={`M-5,0 L0,${-r + 18} L5,0 Z`} fill="#ff4a3a" /></g>
      <circle r={10} fill="#dfe6ec" />
    </g>
  );
};

/** Futuristic extreme-climate desert city at dusk: shaded towers, glass domes, solar canopies, maglev. */
export const FutureCity: React.FC<{ f: number; lit?: number }> = ({ f, lit = 0.7 }) => {
  const r = rng(12);
  const towers = [
    { x: 120, w: 130, h: 900 }, { x: 300, w: 170, h: 1250 }, { x: 520, w: 150, h: 1050 }, { x: 720, w: 190, h: 1400 }, { x: 960, w: 140, h: 980 }, { x: -60, w: 120, h: 700 },
  ];
  return (
    <g>
      <rect x={-800} y={-800} width={2700} height={3600} fill="url(#x-dusk)" />
      <circle cx={540} cy={1180} r={180} fill="#fff0c0" opacity={0.7} />
      <path d="M-800,1240 Q0,1180 700,1230 T1900,1220 L1900,2800 L-800,2800 Z" fill="#c8884a" />
      {/* background domes */}
      {[[-120, 1260, 260], [880, 1270, 300], [400, 1280, 180]].map(([x, y, rr], i) => <g key={i}><path d={`M${x - rr},${y} A${rr},${rr * 0.8} 0 0 1 ${x + rr},${y} Z`} fill="url(#x-dome)" /><path d={`M${x - rr},${y} A${rr},${rr * 0.8} 0 0 1 ${x + rr},${y}`} stroke="#e8f4ff" strokeWidth={3} fill="none" opacity={0.7} />{Array.from({ length: 5 }).map((_, j) => <path key={j} d={`M${x - rr + (j + 1) * rr / 3},${y} Q${x},${y - rr * 1.1} ${x},${y - rr * 0.8}`} stroke="#e8f4ff" strokeWidth={1.5} fill="none" opacity={0.35} />)}</g>)}
      {towers.map((t, i) => (
        <g key={i}>
          <path d={`M${t.x},1300 L${t.x + t.w * 0.12},${1300 - t.h} L${t.x + t.w * 0.88},${1300 - t.h} L${t.x + t.w},1300 Z`} fill="url(#x-tower)" />
          {Array.from({ length: Math.floor(t.h / 38) }).map((_, j) => <rect key={j} x={t.x + t.w * 0.14} y={1300 - t.h + 20 + j * 38} width={t.w * 0.72} height={10} fill={r() < lit ? "#ffd88a" : "#4a3a3a"} opacity={0.85} />)}
          {Array.from({ length: 6 }).map((_, j) => <rect key={`v${j}`} x={t.x + t.w * 0.14 + j * t.w * 0.13} y={1300 - t.h + 10} width={5} height={t.h - 20} fill="#6a5a4a" opacity={0.6} />)}
          <path d={`M${t.x - 40},${1300 - t.h} L${t.x + t.w + 40},${1300 - t.h - 30} L${t.x + t.w + 40},${1300 - t.h - 16} L${t.x - 40},${1300 - t.h + 14} Z`} fill="#2a3a5a" />
          <path d={`M${t.x - 40},${1300 - t.h} L${t.x + t.w + 40},${1300 - t.h - 30}`} stroke="#7fb4ff" strokeWidth={3} opacity={0.8} />
          <circle cx={t.x + t.w / 2} cy={1300 - t.h - 40} r={5} fill="#ff4a3a" opacity={0.6 + 0.4 * Math.sin(f * 0.2 + i)} />
        </g>
      ))}
      {/* maglev line */}
      <path d="M-200,1210 L1300,1150" stroke="#e8eef4" strokeWidth={10} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-150 + i * 170} y={1205 - i * 6.8} width={10} height={120} fill="#c8ccd0" />)}
      <g transform={`translate(${((f * 9) % 2200) - 700} ${1180 - (((f * 9) % 2200) - 500) * 0.04})`}><rect x={0} y={-14} width={360} height={28} rx={14} fill="#f4f6f8" /><rect x={20} y={-8} width={320} height={8} fill="#4ac0ff" /></g>
      {/* foreground solar canopy */}
      <path d="M-200,1500 L1300,1420 L1300,1460 L-200,1545 Z" fill="#1a2a4a" />
      {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={-200 + i * 95} y1={1500 - i * 5.3} x2={-180 + i * 95} y2={1545 - i * 5.3} stroke="#5a8acf" strokeWidth={2} />)}
      {[0, 280, 560, 840].map((x) => <rect key={x} x={x + 60} y={1510 - x * 0.053} width={14} height={500} fill="#3a3a44" />)}
      <rect x={-200} y={1700} width={1500} height={900} fill="#5a3a26" />
      <path d="M-200,1700 L1300,1700" stroke="#ffcf8a" strokeWidth={4} opacity={0.6} />
    </g>
  );
};
