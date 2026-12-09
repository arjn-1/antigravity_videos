// Ep.22 night kit (vertical 1080x1920): a modern city whose lights switch off building by building, darkness
// overlays, the FICTIONAL active-infrared "sight" (pulse rings, returning echoes, a cool grey-blue sensed view —
// deliberately NOT a green military filter), a first-person HUD frame, and rain / fog / dust / signal noise.
// Only static SVG filters (one colour matrix); nothing animated inside a filter.
import React from "react";
import { rng, clamp } from "../kit/common";

export const NightDefs: React.FC = () => (
  <>
    <linearGradient id="n-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#04060c" /><stop offset="0.6" stopColor="#0c1428" /><stop offset="1" stopColor="#1a2440" /></linearGradient>
    <linearGradient id="n-glowsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0f1e" stopOpacity={0} /><stop offset="1" stopColor="#ff9a4a" stopOpacity={0.35} /></linearGradient>
    <radialGradient id="n-lamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd9a0" stopOpacity={0.9} /><stop offset="1" stopColor="#ffb060" stopOpacity={0} /></radialGradient>
    <radialGradient id="n-irglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff4a3a" stopOpacity={0.55} /><stop offset="1" stopColor="#ff4a3a" stopOpacity={0} /></radialGradient>
    <linearGradient id="n-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity={0.55} /><stop offset="1" stopColor="#ffffff" stopOpacity={0} /></linearGradient>
    <radialGradient id="n-vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.85} /></radialGradient>
    {/* sensed view: luminance → cool silver-blue with lifted shadows */}
    <filter id="n-ir" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.55 1.00 0.25 0 0.12  0.62 1.12 0.28 0 0.16  0.72 1.30 0.32 0 0.22  0 0 0 1 0" />
    </filter>
  </>
);

/** Building data for a skyline, reused by NightCity so the same city returns in Scene 6. */
const BUILD = (() => {
  const r = rng(22);
  const out: { x: number; w: number; h: number; c: string; off: number }[] = [];
  let x = -120;
  while (x < 1200) {
    const w = 90 + r() * 120, h = 380 + r() * 760;
    out.push({ x, w, h, c: ["#121a2c", "#0f1626", "#161f34", "#1a2238"][Math.floor(r() * 4)], off: r() });
    x += w + 8 + r() * 20;
  }
  return out;
})();

/**
 * Night skyline seen from above/afar. lights: 1 all on … 0 all off; the buildings go dark one by one in a
 * random order (each has its own threshold), so animating lights 1→0 is the blackout.
 * baseY = street level.
 */
export const NightCity: React.FC<{ f: number; lights: number; baseY?: number; cars?: boolean; near?: boolean }> = ({ f, lights, baseY = 1250, cars = true, near }) => {
  const r = rng(5);
  return (
    <g>
      <rect x={-600} y={-600} width={2300} height={3200} fill="url(#n-sky)" />
      <rect x={-600} y={baseY - 900} width={2300} height={900} fill="url(#n-glowsky)" opacity={lights} />
      {Array.from({ length: 70 }).map((_, i) => <circle key={i} cx={r() * 1080} cy={r() * (baseY - 900)} r={0.8 + r() * 1.6} fill="#fff" opacity={(0.15 + 0.5 * r()) * (1.2 - lights)} />)}
      {/* far layer */}
      {BUILD.map((b, i) => <rect key={`f${i}`} x={b.x * 0.9 + 60} y={baseY - b.h * 0.65 - 60} width={b.w * 0.8} height={b.h * 0.65 + 60} fill="#0a1020" />)}
      {BUILD.map((b, i) => {
        const on = lights > b.off * 0.95 ? 1 : 0;
        const cols = Math.max(2, Math.floor(b.w / 26)), rows = Math.floor(b.h / 34);
        const rr = rng(100 + i);
        return (
          <g key={i}>
            <rect x={b.x} y={baseY - b.h} width={b.w} height={b.h} fill={b.c} />
            <rect x={b.x} y={baseY - b.h} width={6} height={b.h} fill="#000" opacity={0.25} />
            {on ? Array.from({ length: rows }).map((_, j) => Array.from({ length: cols }).map((__, k) => {
              const lit = rr() < 0.62;
              return lit ? <rect key={`${j}-${k}`} x={b.x + 10 + k * ((b.w - 20) / cols)} y={baseY - b.h + 18 + j * 34} width={(b.w - 20) / cols - 8} height={18} fill={rr() < 0.8 ? "#ffd58a" : "#bfe4ff"} opacity={0.75 + 0.25 * rr()} /> : null;
            })) : null}
            {i % 4 === 1 && on ? <circle cx={b.x + b.w / 2} cy={baseY - b.h - 10} r={5} fill="#ff3a3a" opacity={Math.sin(f * 0.15 + i) > 0 ? 1 : 0.2} /> : null}
          </g>
        );
      })}
      {/* street */}
      <rect x={-600} y={baseY} width={2300} height={1600} fill="#06080e" />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = -40 + i * 140, on = lights > 0.08 + (i % 5) * 0.03;
        return (
          <g key={`l${i}`}>
            <rect x={x} y={baseY - 120} width={4} height={140} fill="#1a1e28" />
            {on ? <><circle cx={x + 2} cy={baseY - 122} r={60} fill="url(#n-lamp)" /><circle cx={x + 2} cy={baseY - 122} r={6} fill="#fff4d8" /></> : null}
          </g>
        );
      })}
      {cars ? Array.from({ length: 6 }).map((_, i) => {
        const moving = lights > 0.3;
        const x = ((i * 230 + (moving ? f * (3 + i % 3) : 0)) % 1400) - 160, y = baseY + 30 + (i % 2) * 40;
        return (
          <g key={`c${i}`}>
            <rect x={x} y={y} width={near ? 120 : 70} height={near ? 34 : 20} rx={6} fill="#10131a" />
            <circle cx={x + (near ? 116 : 68)} cy={y + 10} r={4} fill="#fff6d8" />
            <path d={`M${x + (near ? 118 : 70)},${y + 10} l160,-26 l0,52 Z`} fill="url(#n-beam)" opacity={0.6} />
            <circle cx={x + 2} cy={y + 10} r={3.5} fill="#ff3030" />
          </g>
        );
      }) : null}
    </g>
  );
};

/** Darkness over a scene: k 0..1 (≈ 0.94 = "pitch black but shapes barely there"). */
export const Dark: React.FC<{ k: number }> = ({ k }) => (k > 0 ? <rect x={-600} y={-600} width={2300} height={3200} fill="#010204" opacity={clamp(k)} /> : null);

/**
 * The FICTIONAL sensed view: wraps a normally-drawn scene and shows it as the infrared picture (cool silver-blue,
 * edge-lit). Pair with <Dark> outside it for the unaided view. k = how much of the sensed view is revealed (wipe
 * from the eye as a growing circle when cx/cy are given).
 */
export const Sensed: React.FC<{ k: number; id: string; cx?: number; cy?: number; children: React.ReactNode }> = ({ k, id, cx = 540, cy = 960, children }) => {
  if (k <= 0) return null;
  const R = 2400 * clamp(k);
  return (
    <g>
      <clipPath id={`sn-${id}`}><circle cx={cx} cy={cy} r={R} /></clipPath>
      <g clipPath={`url(#sn-${id})`}>
        <g filter="url(#n-ir)">{children}</g>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#0a1830" opacity={0.25} style={{ mixBlendMode: "multiply" }} />
        {k < 1 ? <circle cx={cx} cy={cy} r={R} fill="none" stroke="#bfe8ff" strokeWidth={6} opacity={0.7} /> : null}
      </g>
    </g>
  );
};

/** Infrared pulses leaving a point as expanding thin rings (deep red → invisible), every `period` frames. */
export const IRPulse: React.FC<{ x: number; y: number; f: number; period?: number; maxR?: number; k?: number; c?: string }> = ({ x, y, f, period = 24, maxR = 900, k = 1, c = "#ff6a5a" }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      {[0, 1, 2].map((i) => {
        const u = ((f + i * (period / 3) * 3) % (period * 3)) / (period * 3);
        return <circle key={i} cx={x} cy={y} r={20 + u * maxR} fill="none" stroke={c} strokeWidth={3 + 6 * (1 - u)} opacity={0.55 * (1 - u)} />;
      })}
    </g>
  );
};

/** Returning echoes: short bright arcs travelling from target points back to the eye. */
export const Echoes: React.FC<{ to: { x: number; y: number }; from: { x: number; y: number }[]; f: number; k?: number }> = ({ to, from, f, k = 1 }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      {from.map((p, i) => {
        const u = ((f * 0.025 + i * 0.29) % 1);
        const x = p.x + (to.x - p.x) * u, y = p.y + (to.y - p.y) * u;
        return (
          <g key={i}>
            <line x1={p.x} y1={p.y} x2={to.x} y2={to.y} stroke="#9fe8ff" strokeWidth={1.5} opacity={0.18} strokeDasharray="6 10" />
            <circle cx={p.x} cy={p.y} r={10 + 6 * Math.sin(f * 0.2 + i)} fill="none" stroke="#9fe8ff" strokeWidth={2} opacity={0.6} />
            <circle cx={x} cy={y} r={6} fill="#dff6ff" />
            <circle cx={x} cy={y} r={16} fill="#9fe8ff" opacity={0.3} />
          </g>
        );
      })}
    </g>
  );
};

/** First-person HUD for the sensed view: corner brackets, a slow scan sweep, depth ticks and a fictional label. */
export const POVFrame: React.FC<{ f: number; k?: number; label?: string; noise?: number }> = ({ f, k = 1, label = "INFRARED SENSING · FICTIONAL", noise = 0 }) => {
  if (k <= 0) return null;
  const sy = ((f * 9) % 2200) - 140;
  const c = "#cfefff";
  return (
    <g opacity={clamp(k)}>
      <rect x={-600} y={-600} width={2300} height={3200} fill="url(#n-vig)" />
      <rect x={-20} y={sy} width={1120} height={120} fill={c} opacity={0.05} />
      <line x1={-20} y1={sy + 120} x2={1100} y2={sy + 120} stroke={c} strokeWidth={2} opacity={0.25} />
      {[[60, 180, 1, 1], [1020, 180, -1, 1], [60, 1760, 1, -1], [1020, 1760, -1, -1]].map(([x, y, sx, syy], i) => (
        <path key={i} d={`M${x},${y + syy * 70} L${x},${y} L${x + sx * 70},${y}`} stroke={c} strokeWidth={4} fill="none" opacity={0.8} />
      ))}
      <text x={540} y={160} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={26} letterSpacing={5} fill={c} opacity={0.9}>{label}</text>
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={1000} x2={i % 2 ? 1015 : 1030} y1={700 + i * 40} y2={700 + i * 40} stroke={c} strokeWidth={2} opacity={0.6} />)}
      {noise > 0 ? <Static f={f} k={noise} /> : null}
    </g>
  );
};

/** Signal noise: flickering horizontal blocks and specks (fog/rain/crowd confusing the sensing). */
export const Static: React.FC<{ f: number; k: number; seed?: number }> = ({ f, k, seed = 1 }) => {
  if (k <= 0) return null;
  const r = rng(seed + Math.floor(f / 2));
  return (
    <g opacity={clamp(k)}>
      {Array.from({ length: 26 }).map((_, i) => <rect key={i} x={r() * 1080 - 100} y={r() * 1920} width={80 + r() * 400} height={2 + r() * 10} fill="#dff4ff" opacity={0.08 + r() * 0.25} />)}
      {Array.from({ length: 160 }).map((_, i) => <rect key={`s${i}`} x={r() * 1080} y={r() * 1920} width={3} height={3} fill="#fff" opacity={r() * 0.6} />)}
    </g>
  );
};

/** Heavy rain streaks. */
export const Rain: React.FC<{ f: number; n?: number; op?: number; seed?: number }> = ({ f, n = 180, op = 0.6, seed = 4 }) => {
  const r = rng(seed);
  return <g opacity={op}>{Array.from({ length: n }).map((_, i) => { const x = r() * 1300 - 100, sp = 40 + r() * 30, y = ((r() * 2000 + f * sp) % 2100) - 100; return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 50 + r() * 40} stroke="#cfe0f0" strokeWidth={2} opacity={0.35 + r() * 0.4} />; })}</g>;
};

/** Drifting fog / dust banks. c = colour, k = density. */
export const Fog: React.FC<{ f: number; k?: number; c?: string; y0?: number; y1?: number }> = ({ f, k = 0.6, c = "#9aa8b8", y0 = 300, y1 = 1900 }) => (
  <g opacity={clamp(k)}>
    {Array.from({ length: 9 }).map((_, i) => {
      const y = y0 + ((y1 - y0) * i) / 8, x = ((i * 310 + f * (0.8 + (i % 3) * 0.5)) % 1800) - 600;
      return <ellipse key={i} cx={x} cy={y} rx={700} ry={160} fill={c} opacity={0.22} />;
    })}
  </g>
);

/** Floating dust motes (caves). */
export const Motes: React.FC<{ f: number; n?: number; c?: string; op?: number }> = ({ f, n = 60, c = "#e8dcc8", op = 0.6 }) => {
  const r = rng(13);
  return <g opacity={op}>{Array.from({ length: n }).map((_, i) => { const x = (r() * 1080 + Math.sin(f * 0.02 + i) * 30), y = ((r() * 1920 - f * (0.3 + r() * 0.6)) % 1920 + 1920) % 1920; return <circle key={i} cx={x} cy={y} r={1.5 + r() * 3} fill={c} opacity={0.3 + 0.5 * r()} />; })}</g>;
};

/** A phone flashlight held at (x,y) pointing at angle ang (deg, 0 = right). */
export const PhoneLight: React.FC<{ x: number; y: number; ang: number; len?: number; op?: number }> = ({ x, y, ang, len = 520, op = 0.5 }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={op}>
    <path d={`M0,0 L${len},${-len * 0.28} L${len},${len * 0.28} Z`} fill="url(#n-beam)" />
    <rect x={-10} y={-16} width={18} height={32} rx={3} fill="#0a0c10" />
    <circle cx={4} cy={-8} r={4} fill="#ffffff" />
  </g>
);

/** Fictional infrared emitter glow around an eye (x,y) — a faint deep-red halo that pulses. */
export const IRHalo: React.FC<{ x: number; y: number; R: number; f: number; k?: number }> = ({ x, y, R, f, k = 1 }) =>
  k > 0 ? <circle cx={x} cy={y} r={R * (1.1 + 0.08 * Math.sin(f * 0.25))} fill="url(#n-irglow)" opacity={clamp(k)} /> : null;
