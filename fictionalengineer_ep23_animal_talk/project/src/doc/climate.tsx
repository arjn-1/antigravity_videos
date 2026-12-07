// Ep.21 climate kit (vertical 1080x1920 world): scorching desert, blizzard, lava field, heat haze, blowing
// sand, snowfall, a stable body-temperature gauge, thermal-camera look and the FICTIONAL thermal shield.
// Cheap to render: no SVG filters; heat "distortion" is faked with drifting translucent wavy bands.
import React from "react";
import { rng, clamp } from "../kit/common";

export const ClimateDefs: React.FC = () => (
  <>
    <linearGradient id="c-dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2a24a" /><stop offset="0.5" stopColor="#ffd28a" /><stop offset="1" stopColor="#fff0c8" /></linearGradient>
    <linearGradient id="c-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8b46a" /><stop offset="1" stopColor="#b8783a" /></linearGradient>
    <linearGradient id="c-ssky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a6a80" /><stop offset="0.6" stopColor="#a8b8c8" /><stop offset="1" stopColor="#dfe8f0" /></linearGradient>
    <linearGradient id="c-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f6fa" /><stop offset="1" stopColor="#c8d6e4" /></linearGradient>
    <linearGradient id="c-lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a0e10" /><stop offset="0.6" stopColor="#5a1e14" /><stop offset="1" stopColor="#c84a1a" /></linearGradient>
    <radialGradient id="c-sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#fff4c0" /><stop offset="1" stopColor="#ffd08a" stopOpacity={0} /></radialGradient>
    <radialGradient id="c-lavaglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffb040" stopOpacity={0.8} /><stop offset="1" stopColor="#ff4a1a" stopOpacity={0} /></radialGradient>
    <radialGradient id="c-shield" cx="0.5" cy="0.5" r="0.5"><stop offset="0.75" stopColor="#7fe8ff" stopOpacity={0} /><stop offset="0.93" stopColor="#7fe8ff" stopOpacity={0.35} /><stop offset="1" stopColor="#ffffff" stopOpacity={0.7} /></radialGradient>
  </>
);

/** Scorching desert (draws a full 1080x1920 world with some margin). */
export const Desert: React.FC<{ f: number; sunY?: number }> = ({ f, sunY = 320 }) => {
  const r = rng(3);
  return (
    <g>
      <rect x={-800} y={-800} width={2700} height={3600} fill="url(#c-dsky)" />
      <circle cx={760} cy={sunY} r={260} fill="url(#c-sun)" />
      <path d={`M-800,1150 Q-200,1040 300,1110 T1300,1080 T2200,1120 L2200,2800 L-800,2800 Z`} fill="#d99a54" opacity={0.7} />
      <path d={`M-800,1250 Q0,1150 600,1230 T1900,1200 L1900,2800 L-800,2800 Z`} fill="url(#c-sand)" />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-400 + i * 260},${1380 + (i % 3) * 120} q120,-30 240,0`} stroke="#c8884a" strokeWidth={5} fill="none" opacity={0.6} />)}
      {Array.from({ length: 6 }).map((_, i) => { const x = -200 + r() * 1500, y = 1500 + r() * 400; return <g key={i}><ellipse cx={x} cy={y} rx={30 + r() * 30} ry={14} fill="#9a6a3a" /></g>; })}
      <HeatHaze f={f} y0={900} y1={1400} />
    </g>
  );
};

/** Drifting translucent wavy bands that read as heat shimmer. */
export const HeatHaze: React.FC<{ f: number; y0?: number; y1?: number; op?: number }> = ({ f, y0 = 900, y1 = 1400, op = 0.1 }) => (
  <g opacity={op} style={{ mixBlendMode: "screen" }}>
    {Array.from({ length: 12 }).map((_, i) => {
      const y = y0 + ((i * 47 - f * 1.5) % (y1 - y0) + (y1 - y0)) % (y1 - y0);
      let d = `M-200,${y}`;
      for (let x = -200; x <= 1300; x += 60) d += ` Q${x + 30},${y + Math.sin(f * 0.2 + x * 0.03 + i) * 8} ${x + 60},${y}`;
      return <path key={i} d={d} stroke="#fff6e0" strokeWidth={3} fill="none" opacity={0.6 + 0.4 * Math.sin(f * 0.07 + i)} />;
    })}
  </g>
);

/** Blowing sand / dust streaks. */
export const Sand: React.FC<{ f: number; n?: number; op?: number }> = ({ f, n = 60, op = 0.6 }) => {
  const r = rng(9);
  return <g opacity={op}>{Array.from({ length: n }).map((_, i) => { const y = r() * 1920, sp = 8 + r() * 14, x = ((r() * 1400 + f * sp) % 1500) - 200; return <rect key={i} x={x} y={y} width={20 + r() * 40} height={2 + r() * 2} fill="#f2d29a" opacity={0.5 + r() * 0.4} />; })}</g>;
};

/** Blizzard landscape: snowy mountains, wind-carved ground. */
export const Snowscape: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-800} y={-800} width={2700} height={3600} fill="url(#c-ssky)" />
    <path d="M-800,1100 L-300,620 L60,900 L420,540 L820,980 L1150,700 L1900,1100 L1900,2800 L-800,2800 Z" fill="#cfdbe8" />
    <path d="M-300,620 L-180,740 L-260,730 L-360,700 Z M420,540 L520,660 L430,640 L330,650 Z M1150,700 L1240,800 L1160,790 L1080,790 Z" fill="#ffffff" />
    <path d="M-800,1250 Q0,1180 600,1240 T1900,1220 L1900,2800 L-800,2800 Z" fill="url(#c-snow)" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-300 + i * 220},${1380 + (i % 3) * 140} q110,-26 220,0`} stroke="#b8c8d8" strokeWidth={5} fill="none" opacity={0.7} />)}
    <rect x={-800} y={-800} width={2700} height={3600} fill="#e8f0f8" opacity={0.18 + 0.06 * Math.sin(f * 0.1)} />
  </g>
);

/** Snowfall; storm = sideways speed 0..1. */
export const Snow: React.FC<{ f: number; n?: number; storm?: number; op?: number; seed?: number }> = ({ f, n = 140, storm = 0.6, op = 0.9, seed = 5 }) => {
  const r = rng(seed);
  return <g opacity={op}>{Array.from({ length: n }).map((_, i) => {
    const sz = 2 + r() * 6, vy = 3 + r() * 5, vx = storm * (8 + r() * 14);
    const x = ((r() * 1400 + f * vx) % 1500) - 200, y = ((r() * 2100 + f * vy) % 2100) - 100;
    return storm > 0.5 && r() < 0.4 ? <rect key={i} x={x} y={y} width={sz * 5} height={sz * 0.6} fill="#fff" opacity={0.7} transform={`rotate(12 ${x} ${y})`} /> : <circle key={i} cx={x} cy={y} r={sz} fill="#fff" opacity={0.85} />;
  })}</g>;
};

/** Volcanic lava field with flowing glowing rivers. */
export const LavaField: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(7);
  return (
    <g>
      <rect x={-800} y={-800} width={2700} height={3600} fill="url(#c-lsky)" />
      <path d="M-300,1000 L200,560 L340,600 L460,520 L900,1000 Z" fill="#2a1a16" />
      <path d="M420,560 q20,-120 60,-200 q40,80 30,200 Z" fill="#ff8a2a" opacity={0.25 + 0.1 * Math.sin(f * 0.2)} />
      <rect x={-800} y={1000} width={2700} height={1800} fill="#1e1412" />
      {Array.from({ length: 5 }).map((_, i) => {
        const y = 1150 + i * 170;
        let d = `M-300,${y}`;
        for (let x = -300; x <= 1400; x += 100) d += ` Q${x + 50},${y + Math.sin(x * 0.01 + i + f * 0.03) * 40} ${x + 100},${y + Math.sin(i) * 10}`;
        return <g key={i}><path d={d} stroke="#ff5a1a" strokeWidth={46 - i * 4} fill="none" opacity={0.9} /><path d={d} stroke="#ffc85a" strokeWidth={14} fill="none" strokeDasharray="40 60" strokeDashoffset={-f * 3} opacity={0.9} /></g>;
      })}
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${r() * 1200 - 60},${1080 + r() * 800} l${20 + r() * 40},-6 l${10 + r() * 30},18 Z`} fill="#2a1e1a" />)}
      <rect x={-800} y={900} width={2700} height={1900} fill="url(#c-lavaglow)" opacity={0.4} />
      {Array.from({ length: 40 }).map((_, i) => { const x = r() * 1100, y = 1700 - ((f * (2 + r() * 3) + r() * 1400) % 1500); return <circle key={`e${i}`} cx={x + Math.sin(f * 0.05 + i) * 20} cy={y} r={2 + r() * 3} fill="#ffb040" opacity={0.8} />; })}
      <HeatHaze f={f} y0={700} y1={1300} op={0.2} />
    </g>
  );
};

/** Body-temperature readout that stays at 37.0 °C while the outside reading swings. */
export const TempGauge: React.FC<{ x: number; y: number; outside: number; s?: number; k?: number }> = ({ x, y, outside, s = 1, k = 1 }) => {
  if (k <= 0) return null;
  const hot = outside > 37, c = hot ? "#ff7a3a" : "#6fd4ff";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={clamp(k)}>
      <rect x={-200} y={-110} width={400} height={220} rx={22} fill="rgba(8,12,20,0.75)" stroke="#9fe8ff" strokeWidth={3} />
      <text x={0} y={-62} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={24} letterSpacing={5} fill="#9fe8ff">BODY TEMP</text>
      <text x={0} y={22} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={84} fill="#ffffff">37.0°C</text>
      <text x={0} y={80} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={26} letterSpacing={2} fill={c}>OUTSIDE {outside > 0 ? "+" : ""}{Math.round(outside)}°C</text>
    </g>
  );
};

/** Thermal-camera false-colour overlay (blend over a scene) with a warm body silhouette stamp. */
export const ThermalOverlay: React.FC<{ k: number; bodyX?: number; bodyY?: number; bodyH?: number }> = ({ k, bodyX = 540, bodyY = 1500, bodyH = 900 }) => {
  if (k <= 0) return null;
  const w = bodyH * 0.24;
  return (
    <g opacity={clamp(k)}>
      <rect x={-200} y={-200} width={1480} height={2320} fill="#1a0a4a" opacity={0.75} style={{ mixBlendMode: "multiply" }} />
      <rect x={-200} y={-200} width={1480} height={2320} fill="#3a1aa8" opacity={0.25} style={{ mixBlendMode: "screen" }} />
      <ellipse cx={bodyX} cy={bodyY - bodyH * 0.55} rx={w} ry={bodyH * 0.55} fill="#ffb02a" opacity={0.65} />
      <ellipse cx={bodyX} cy={bodyY - bodyH * 0.6} rx={w * 0.6} ry={bodyH * 0.42} fill="#ff4a2a" opacity={0.7} />
      <ellipse cx={bodyX} cy={bodyY - bodyH * 0.87} rx={w * 0.38} ry={bodyH * 0.07} fill="#ffffff" opacity={0.6} />
    </g>
  );
};

/** The FICTIONAL thermal shield: a subtle glowing envelope around a body (centre x, feet y, height h). */
export const Shield: React.FC<{ x: number; y: number; h: number; f: number; k?: number; hot?: boolean }> = ({ x, y, h, f, k = 1, hot }) => {
  if (k <= 0) return null;
  const rx = h * 0.36, ry = h * 0.6, cy = y - h * 0.5;
  return (
    <g opacity={clamp(k) * (0.75 + 0.25 * Math.sin(f * 0.15))}>
      <ellipse cx={x} cy={cy} rx={rx} ry={ry} fill="url(#c-shield)" />
      <ellipse cx={x} cy={cy} rx={rx} ry={ry} fill="none" stroke={hot ? "#ffd08a" : "#bff4ff"} strokeWidth={3} strokeDasharray="10 14" strokeDashoffset={-f * 2} opacity={0.7} />
    </g>
  );
};
