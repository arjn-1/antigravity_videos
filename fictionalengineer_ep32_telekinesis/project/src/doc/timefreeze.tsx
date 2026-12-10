// Ep.28 time-freeze kit (vertical 1080x1920).
// Everything in the outside world is drawn from a WORLD CLOCK `t` (frames) instead of the video frame `f`:
// while time runs, t = f; at the freeze, t stops; on restart it continues. So a car, a bird's wing, a raindrop or
// a fountain arc freezes EXACTLY in its current shape. Only things inside her time field use `f`.
// Contents: worldClock(), CityIntersection (cars, cyclist, pedestrians, traffic light, birds, puddle splash, rain),
// Rain (positions from t), Raindrop (big macro drop), Fountain (droplet-chain arcs from t), TimeRipple,
// TimeField (her local bubble), FreezeTint (subtle cool desaturation + silence feel, NOT a blue wash).
import React from "react";
import { rng, clamp } from "../kit/common";
import { Person } from "./people";

/** World clock: runs with f, stops at `stop`, resumes at `resume` (frames), continuing from where it stopped. */
export const worldClock = (f: number, stop: number, resume = Infinity, slowIn = 10) => {
  if (f < stop - slowIn) return f;
  if (f < stop) { const u = (f - (stop - slowIn)) / slowIn; return stop - slowIn + slowIn * (u - u * u / 2); }   // eases to a halt
  const frozenAt = stop - slowIn / 2;
  if (f < resume) return frozenAt;
  return frozenAt + (f - resume);
};

export const TimeDefs: React.FC = () => (
  <>
    <linearGradient id="t-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a6a7e" /><stop offset="1" stopColor="#a8b4c0" /></linearGradient>
    <linearGradient id="t-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3e44" /><stop offset="1" stopColor="#24272c" /></linearGradient>
    <radialGradient id="t-drop" cx="0.35" cy="0.3" r="0.7"><stop offset="0" stopColor="#ffffff" stopOpacity={0.95} /><stop offset="0.35" stopColor="#d8ecf8" stopOpacity={0.45} /><stop offset="1" stopColor="#8ab0c8" stopOpacity={0.35} /></radialGradient>
    <radialGradient id="t-field" cx="0.5" cy="0.5" r="0.5"><stop offset="0.7" stopColor="#bfe6ff" stopOpacity={0} /><stop offset="0.94" stopColor="#bfe6ff" stopOpacity={0.3} /><stop offset="1" stopColor="#ffffff" stopOpacity={0} /></radialGradient>
    <radialGradient id="t-lamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff3a2a" stopOpacity={0.9} /><stop offset="1" stopColor="#ff3a2a" stopOpacity={0} /></radialGradient>
  </>
);

/** Falling rain driven by world time t. Streaks while moving; when `frozen`, drawn as round beads (suspended). */
export const Rain: React.FC<{ t: number; frozen?: number; n?: number; seed?: number; op?: number; x0?: number; w?: number; y0?: number; h?: number }> = ({ t, frozen = 0, n = 160, seed = 3, op = 0.7, x0 = -100, w = 1300, y0 = -100, h = 2100 }) => {
  const r = rng(seed);
  return (
    <g opacity={op}>
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + r() * w, sp = 26 + r() * 14, y = y0 + ((r() * h + t * sp) % h), sz = 2 + r() * 3;
        const len = (1 - frozen) * (30 + r() * 30);
        return frozen > 0.5
          ? <g key={i}><circle cx={x} cy={y} r={sz} fill="url(#t-drop)" /><circle cx={x - sz * 0.3} cy={y - sz * 0.3} r={sz * 0.3} fill="#fff" /></g>
          : <line key={i} x1={x} y1={y} x2={x - len * 0.15} y2={y - len} stroke="#d8e6f0" strokeWidth={sz * 0.6} strokeLinecap="round" opacity={0.7} />;
      })}
    </g>
  );
};

/** A big macro raindrop (slightly elongated) at (x,y), radius r. */
export const Raindrop: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r} ry={r * 1.08} fill="url(#t-drop)" stroke="#cfe6f4" strokeWidth={Math.max(1, r * 0.03)} />
    <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.22} ry={r * 0.14} fill="#fff" opacity={0.9} />
    <ellipse cx={x + r * 0.2} cy={y + r * 0.35} rx={r * 0.5} ry={r * 0.2} fill="#fff" opacity={0.18} />
  </g>
);

/** Fountain: a basin at (x,y) with water arcs made of droplet chains, animated by world time t. s = scale. */
export const Fountain: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const arcs = 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={300} ry={60} fill="#8a8a84" />
      <ellipse cx={0} cy={-8} rx={280} ry={50} fill="#4a7a9a" />
      <rect x={-30} y={-180} width={60} height={175} fill="#9a9a94" />
      <ellipse cx={0} cy={-180} rx={90} ry={20} fill="#8a8a84" />
      {Array.from({ length: arcs }).map((_, a) => {
        const dir = a % 2 ? 1 : -1, spread = 60 + (a >> 1) * 55;
        return Array.from({ length: 22 }).map((__, k) => {
          const ph = ((t * 0.035 + k / 22 + a * 0.13) % 1);
          const px = dir * spread * ph * 1.6, py = -180 - 260 * (ph * 2 - ph * ph * 2) * (1 - (a >> 1) * 0.12) + 180 * ph * ph;
          return <circle key={`${a}-${k}`} cx={px} cy={py} r={5 - ph * 2} fill="url(#t-drop)" />;
        });
      })}
      {Array.from({ length: 30 }).map((_, i) => { const a = (i / 30) * Math.PI * 2, ph = (t * 0.05 + i * 0.37) % 1; return <circle key={`s${i}`} cx={Math.cos(a) * 200} cy={-8 + Math.sin(a) * 34 - 30 * Math.sin(Math.PI * ph)} r={3} fill="#dff0fa" opacity={0.8} />; })}
    </g>
  );
};

/** A small bird in flight at (x,y); wing phase from world time t. */
export const Bird: React.FC<{ x: number; y: number; t: number; s?: number; dir?: number }> = ({ x, y, t, s = 1, dir = 1 }) => {
  const w = Math.sin(t * 0.55) * 22;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      <ellipse cx={0} cy={0} rx={22} ry={8} fill="#2a2a30" />
      <circle cx={20} cy={-4} r={7} fill="#2a2a30" /><path d="M26,-4 l8,2 l-8,2 Z" fill="#d8a02a" />
      <path d={`M-4,-2 Q-20,${-20 - w} -40,${-10 - w * 1.4}`} stroke="#2a2a30" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M2,-2 Q-6,${-24 - w} -22,${-18 - w * 1.5}`} stroke="#3a3a40" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M-22,0 l-14,-4 l0,8 Z" fill="#2a2a30" />
    </g>
  );
};

/** Expanding time ripple centred at (x,y); u 0..1. */
export const TimeRipple: React.FC<{ x: number; y: number; u: number; R?: number }> = ({ x, y, u, R = 1800 }) => {
  if (u <= 0 || u >= 1) return null;
  const rr = R * u;
  return (
    <g>
      <circle cx={x} cy={y} r={rr} fill="none" stroke="#dff2ff" strokeWidth={14 * (1 - u) + 2} opacity={0.75 * (1 - u)} />
      <circle cx={x} cy={y} r={rr * 0.96} fill="none" stroke="#7fc8ff" strokeWidth={30 * (1 - u)} opacity={0.25 * (1 - u)} />
      <circle cx={x} cy={y} r={rr * 0.9} fill="none" stroke="#c0c8d0" strokeWidth={4} opacity={0.4 * (1 - u)} strokeDasharray="6 18" />
    </g>
  );
};

/** Her local time field: a faint bubble around (x, feet y) of height h. f drives its shimmer. */
export const TimeField: React.FC<{ x: number; y: number; h: number; f: number; k?: number; R?: number }> = ({ x, y, h, f, k = 1, R }) => {
  if (k <= 0) return null;
  const rx = R ?? h * 0.5, ry = R ?? h * 0.62;
  return (
    <g opacity={clamp(k)}>
      <ellipse cx={x} cy={y - h * 0.5} rx={rx} ry={ry} fill="url(#t-field)" />
      <ellipse cx={x} cy={y - h * 0.5} rx={rx} ry={ry} fill="none" stroke="#dff2ff" strokeWidth={2} strokeDasharray="4 12" strokeDashoffset={-f * 1.5} opacity={0.6} />
      {Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2 + f * 0.02; return <circle key={i} cx={x + Math.cos(a) * rx} cy={y - h * 0.5 + Math.sin(a) * ry} r={3} fill="#fff" opacity={0.7} />; })}
    </g>
  );
};

/** Cool "stopped" grade for the frozen world: slight desaturating veil (k 0..1). Not a blue wash. */
export const FreezeTint: React.FC<{ k: number }> = ({ k }) => (k > 0 ? <rect x={-1000} y={-1000} width={3080} height={3920} fill="#c8d0d8" opacity={0.12 * clamp(k)} style={{ mixBlendMode: "saturation" }} /> : null);

const CARS = [
  { lane: 0, c: "#c83a3a", sp: 9, off: 0 }, { lane: 0, c: "#e8e8e8", sp: 9, off: 520 }, { lane: 1, c: "#2a5ac8", sp: -8, off: 200 },
  { lane: 1, c: "#2a2a2a", sp: -8, off: 760 }, { lane: 0, c: "#e8b02a", sp: 9, off: 1040 },
];
/**
 * Busy city intersection (street level), all motion from world time t. horizon/street at y=hy.
 * walkers: pedestrians on the crossing; cyclist; birds; puddle splash near (splX, hy+300).
 */
export const CityIntersection: React.FC<{ t: number; frozen?: number; hy?: number; rain?: boolean }> = ({ t, frozen = 0, hy = 1150, rain = true }) => {
  const r = rng(28);
  const peds = [
    { x0: 120, sp: 1.6, c: "#3a4a6a", skin: "#c89a74", hair: "#3a2a1a" }, { x0: 620, sp: -1.4, c: "#8a3a3a", skin: "#7a4e30", hair: "#1a1410" },
    { x0: 380, sp: 1.2, c: "#4a6a4a", skin: "#e0b48c", hair: "#8a6a3a" }, { x0: 880, sp: -1.7, c: "#6a5a8a", skin: "#a87650", hair: "#1a1410" },
  ];
  const cyc = ((t * 7) % 1600) - 300;
  const splU = (t % 40) / 40;
  return (
    <g>
      <rect x={-1000} y={-1000} width={3080} height={hy + 1000} fill="url(#t-sky)" />
      {/* buildings */}
      {Array.from({ length: 12 }).map((_, i) => { const w = 120 + r() * 140, h = 500 + r() * 700, x = -400 + i * 170; return (
        <g key={i}><rect x={x} y={hy - h} width={w} height={h} fill={["#5a6270", "#4a525e", "#6a7280", "#545c68"][i % 4]} />
          {Array.from({ length: Math.floor(h / 60) }).map((_, j) => <rect key={j} x={x + 14} y={hy - h + 20 + j * 60} width={w - 28} height={26} fill="#a8b8c8" opacity={0.45} />)}</g>); })}
      {/* sidewalk + road */}
      <rect x={-1000} y={hy} width={3080} height={60} fill="#7a7a76" />
      <rect x={-1000} y={hy + 60} width={3080} height={1400} fill="url(#t-road)" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={300 + i * 52} y={hy + 300} width={34} height={500} fill="#e8e8e4" opacity={0.75} />)}
      {Array.from({ length: 8 }).map((_, i) => <rect key={`d${i}`} x={-400 + i * 260} y={hy + 210} width={130} height={10} fill="#e8d88a" opacity={0.7} />)}
      {/* traffic light (red) */}
      <rect x={140} y={hy - 420} width={14} height={420} fill="#2a2a2a" /><rect x={118} y={hy - 520} width={58} height={150} rx={10} fill="#1a1a1a" />
      <circle cx={147} cy={hy - 490} r={18} fill="#ff3a2a" /><circle cx={147} cy={hy - 490} r={50} fill="url(#t-lamp)" />
      <circle cx={147} cy={hy - 445} r={16} fill="#3a3a2a" /><circle cx={147} cy={hy - 400} r={16} fill="#2a3a2a" />
      {/* cars */}
      {CARS.map((c, i) => { const y = hy + 110 + c.lane * 140; const x = ((c.off + t * c.sp) % 1800 + 1800) % 1800 - 400; return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x={0} y={0} width={260} height={70} rx={16} fill={c.c} /><path d="M50,0 L80,-46 L190,-46 L220,0 Z" fill={c.c} />
          <path d="M88,-40 L180,-40 L204,-4 L66,-4 Z" fill="#2a3a4a" opacity={0.85} />
          <circle cx={60} cy={72} r={24} fill="#111" /><circle cx={200} cy={72} r={24} fill="#111" />
          <rect x={c.sp > 0 ? 246 : 0} y={18} width={14} height={14} rx={3} fill="#fff6d8" />
          {frozen < 0.5 ? <rect x={c.sp > 0 ? -60 : 260} y={30} width={60} height={6} fill="#fff" opacity={0.15} /> : null}
        </g>); })}
      {/* puddle + splash from world time */}
      <ellipse cx={760} cy={hy + 520} rx={120} ry={22} fill="#5a6a7a" opacity={0.7} />
      {Array.from({ length: 12 }).map((_, i) => { const a = Math.PI + (i / 11) * Math.PI, d = 30 + 90 * splU; return <circle key={`p${i}`} cx={760 + Math.cos(a) * d} cy={hy + 516 + Math.sin(a) * d * 0.9 + 140 * splU * splU} r={5 - 3 * splU} fill="url(#t-drop)" />; })}
      {/* pedestrians on the crossing */}
      {peds.map((p, i) => { const x = ((p.x0 + t * p.sp) % 1200 + 1200) % 1200 - 60; return <Person key={i} outfit="modern" x={x} y={hy + 420 + (i % 2) * 140} h={330} c={p.c} c2="#2a2a30" skin={p.skin} hair={p.hair} walk={t * 0.22} t={t} flip={p.sp < 0} mood="neutral" />; })}
      {/* cyclist */}
      <g transform={`translate(${cyc} ${hy + 330})`}>
        <circle cx={0} cy={0} r={46} fill="none" stroke="#1a1a1a" strokeWidth={6} /><circle cx={150} cy={0} r={46} fill="none" stroke="#1a1a1a" strokeWidth={6} />
        <g transform={`rotate(${t * 12} 0 0)`}><line x1={-46} y1={0} x2={46} y2={0} stroke="#555" strokeWidth={2} /></g>
        <g transform={`rotate(${t * 12} 150 0)`}><line x1={104} y1={0} x2={196} y2={0} stroke="#555" strokeWidth={2} /></g>
        <path d="M0,0 L70,-60 L150,0 M70,-60 L60,0 M70,-60 L130,-70" stroke="#2a8a5a" strokeWidth={8} fill="none" />
        <Person outfit="modern" x={78} y={30} h={260} c="#e8a02a" c2="#2a2a30" skin="#c8a07a" hair="#2a1a10" t={t} mood="neutral" aR={60} aL={60} />
      </g>
      {/* birds */}
      {Array.from({ length: 6 }).map((_, i) => <Bird key={`b${i}`} x={((i * 260 + t * (5 + i % 3)) % 1800) - 300} y={300 + (i % 3) * 120 + Math.sin(t * 0.05 + i) * 30} t={t + i * 7} s={0.9 + (i % 2) * 0.3} />)}
      {rain ? <Rain t={t} frozen={frozen} n={170} /> : null}
    </g>
  );
};
