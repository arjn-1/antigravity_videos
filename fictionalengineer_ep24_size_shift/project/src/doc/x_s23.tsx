// Ep.24 S2/S3 helpers: soft out-of-focus foreground blobs (macro depth feel, no blur filters), a screen-space
// sunlight shaft, a perspective-correct distant skyline (horizon at camera eye level) and the near field around the
// concrete pad in metres, plus birds.
import React from "react";
import { rng, clamp } from "../kit/common";

export const X23Defs: React.FC = () => (
  <>
    <radialGradient id="x23-bok" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffffff" stopOpacity={0.55} /><stop offset="0.7" stopColor="#ffffff" stopOpacity={0.25} /><stop offset="1" stopColor="#ffffff" stopOpacity={0} /></radialGradient>
    <radialGradient id="x23-dof" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#5a3418" stopOpacity={0.8} /><stop offset="0.6" stopColor="#5a3418" stopOpacity={0.45} /><stop offset="1" stopColor="#5a3418" stopOpacity={0} /></radialGradient>
    <linearGradient id="x23-shaft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff4d0" stopOpacity={0.45} /><stop offset="1" stopColor="#fff4d0" stopOpacity={0} /></linearGradient>
    <linearGradient id="x23-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a86c8" /><stop offset="0.65" stopColor="#a8d0ec" /><stop offset="1" stopColor="#f0e6cc" /></linearGradient>
    <linearGradient id="x23-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8eef2" stopOpacity={0} /><stop offset="1" stopColor="#e8eef2" stopOpacity={0.55} /></linearGradient>
  </>
);

/** Out-of-focus foreground: big soft brown blobs + bokeh discs (screen space). */
export const SoftFG: React.FC<{ f: number; seed?: number; k?: number }> = ({ f, seed = 3, k = 1 }) => {
  const r = rng(seed);
  return (
    <g opacity={k}>
      {Array.from({ length: 3 }).map((_, i) => <ellipse key={i} cx={(i === 1 ? 1080 : 0) + (r() - 0.5) * 200 + Math.sin(f * 0.01 + i) * 20} cy={1700 + r() * 300} rx={360 + r() * 200} ry={260 + r() * 120} fill="url(#x23-dof)" />)}
      {Array.from({ length: 9 }).map((_, i) => <circle key={`b${i}`} cx={r() * 1080 + Math.sin(f * 0.008 + i) * 40} cy={r() * 900} r={30 + r() * 70} fill="url(#x23-bok)" opacity={0.35} />)}
    </g>
  );
};

/** Screen-space diagonal sunlight shaft. */
export const ShaftS: React.FC<{ f: number; x?: number; op?: number }> = ({ f, x = 180, op = 1 }) => (
  <g opacity={op * (0.85 + 0.15 * Math.sin(f * 0.03))} style={{ mixBlendMode: "screen" }}>
    <path d={`M${x},-100 L${x + 380},-100 L${x + 1100},2000 L${x + 420},2000 Z`} fill="url(#x23-shaft)" />
  </g>
);

const CITY = (() => {
  const r = rng(41);
  return Array.from({ length: 46 }).map(() => ({ X: (r() - 0.5) * 2600, D: 1500 + r() * 1300, H: 40 + r() * 200 * (r() < 0.25 ? 1.3 : 1), Wm: 25 + r() * 45, c: r() }));
})();

/**
 * Distant city + sky drawn in SCREEN space with a pinhole model: horizon at screen y `hy` (camera eye level),
 * camera height `eye` metres. A building of height H at distance D: base at hy + eye/D·F, top at hy − (H−eye)/D·F.
 */
export const FarCity: React.FC<{ f: number; hy: number; eye: number; F?: number }> = ({ f, hy, eye, F = 1700 }) => (
  <g>
    <rect x={-50} y={-50} width={1180} height={2020} fill="url(#x23-sky)" />
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 380 + f * (0.4 + i * 0.1)) % 1600) - 260} cy={hy - 520 - i * 150} rx={170 + i * 30} ry={42} fill="#fff" opacity={0.75} />)}
    {/* far fields below the horizon */}
    <rect x={-50} y={hy} width={1180} height={2020} fill="#8ab46a" />
    {[...CITY].sort((a, b) => b.D - a.D).map((b, i) => {
      const s = F / b.D, x = 540 + b.X * s, w = b.Wm * s, top = hy - (b.H - eye) * s, base = hy + eye * s;
      const fl = Math.max(4, 10 * s * 0.4);
      return (
        <g key={i}>
          <rect x={x} y={top} width={w} height={base - top} fill={b.c < 0.33 ? "#7f90a8" : b.c < 0.66 ? "#93a3b8" : "#a9b6c6"} />
          <rect x={x} y={top} width={w * 0.22} height={base - top} fill="#000" opacity={0.08} />
          {Array.from({ length: Math.floor((base - top) / fl / 2) }).map((_, j) => <rect key={j} x={x + 2} y={top + 4 + j * fl * 2} width={Math.max(1, w - 4)} height={Math.max(0.8, fl * 0.5)} fill="#cfdcea" opacity={0.55} />)}
        </g>
      );
    })}
    <rect x={-50} y={hy - 60} width={1180} height={60 + Math.max(10, eye * 1700 / 1500 + 10)} fill="url(#x23-haze)" />
  </g>
);

/**
 * Near field in world px (pxm px per metre), ground at gy: grass, the reinforced concrete pad centred on x=cx,
 * a house, trees, a road in front with small moving cars, light poles. Draws NO sky (FarCity does that).
 */
export const NearField: React.FC<{ f: number; gy: number; cx?: number; pxm?: number }> = ({ f, gy, cx = 540, pxm = 18 }) => {
  const r = rng(12);
  const M = pxm;
  return (
    <g>
      <rect x={-4000} y={gy} width={9000} height={4000} fill="#7aaa52" />
      {Array.from({ length: 160 }).map((_, i) => { const x = -2400 + r() * 5800, y = gy + 4 + r() * 900; return <path key={i} d={`M${x},${y} l${1 + Math.sin(f * 0.05 + i)},-${0.25 * M}`} stroke="#5a8a3a" strokeWidth={Math.max(0.6, M * 0.05)} />; })}
      {/* concrete pad 50 m wide, seen slightly from above */}
      <path d={`M${cx - 25 * M},${gy + 2} L${cx + 25 * M},${gy + 2} L${cx + 32 * M},${gy + 22 * M} L${cx - 32 * M},${gy + 22 * M} Z`} fill="#bdb8ac" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={cx - 25 * M + i * 6.25 * M} y1={gy + 2} x2={cx - 32 * M + i * 8 * M} y2={gy + 22 * M} stroke="#a8a396" strokeWidth={Math.max(0.5, M * 0.06)} />)}
      <line x1={cx - 28 * M} y1={gy + 10 * M} x2={cx + 28 * M} y2={gy + 10 * M} stroke="#a8a396" strokeWidth={Math.max(0.5, M * 0.06)} />
      {/* yellow safety border */}
      <path d={`M${cx - 25 * M},${gy + 2} L${cx + 25 * M},${gy + 2}`} stroke="#e8c23a" strokeWidth={Math.max(0.6, M * 0.07)} strokeDasharray={`${M * 0.6} ${M * 0.6}`} />
      {/* house 10 m wide, 6 m walls, 9 m ridge — 36 m left of centre */}
      <g transform={`translate(${cx - 31 * M} ${gy})`}>
        <rect x={0} y={-6 * M} width={10 * M} height={6 * M} fill="#e8dcc4" />
        <path d={`M${-0.8 * M},${-6 * M} L${5 * M},${-9 * M} L${10.8 * M},${-6 * M} Z`} fill="#9a3e2c" />
        <rect x={1.5 * M} y={-4.2 * M} width={1.8 * M} height={1.6 * M} fill="#8ab4d0" /><rect x={6.5 * M} y={-4.2 * M} width={1.8 * M} height={1.6 * M} fill="#8ab4d0" />
        <rect x={4.3 * M} y={-2.6 * M} width={1.4 * M} height={2.6 * M} fill="#6a4a34" />
      </g>
      {/* trees ~12 m */}
      {[[-17, 12], [-14.5, 10], [15, 12.5], [18, 11], [21, 13]].map(([d, h], i) => (
        <g key={i} transform={`translate(${cx + d * M} ${gy}) rotate(${Math.sin(f * 0.03 + i) * 0.8})`}>
          <rect x={-0.35 * M} y={-h * 0.45 * M} width={0.7 * M} height={h * 0.45 * M} fill="#4a3424" />
          <ellipse cx={0} cy={-h * 0.65 * M} rx={h * 0.3 * M} ry={h * 0.36 * M} fill={i % 2 ? "#3e7a3a" : "#356e33"} />
          <ellipse cx={-h * 0.08 * M} cy={-h * 0.75 * M} rx={h * 0.16 * M} ry={h * 0.18 * M} fill="#4e8e44" opacity={0.7} />
        </g>
      ))}
      {/* light poles 8 m */}
      {[-24, 24].map((d, i) => <g key={i}><rect x={cx + d * M - 0.1 * M} y={gy - 8 * M} width={0.2 * M} height={8 * M} fill="#5a5e66" /><rect x={cx + d * M - 0.6 * M} y={gy - 8.2 * M} width={1.2 * M} height={0.3 * M} fill="#5a5e66" /></g>)}
      {/* road in front (nearer the camera), 8 m wide, cars 4.5 m */}
      <rect x={-4000} y={gy + 26 * M} width={9000} height={8 * M} fill="#4a4c52" />
      <line x1={-4000} y1={gy + 30 * M} x2={5000} y2={gy + 30 * M} stroke="#e8e4d0" strokeWidth={Math.max(0.5, M * 0.15)} strokeDasharray={`${3 * M} ${3 * M}`} />
      {Array.from({ length: 8 }).map((_, i) => {
        const lane = i % 2, dirn = lane ? -1 : 1, sp = (0.9 + (i % 3) * 0.2) * M * 0.5;
        const span = 260 * M, x = ((((i * 37 * M) + dirn * f * sp) % span) + span) % span + cx - 130 * M;
        const y = gy + (lane ? 27.5 : 31) * M;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x={0} y={0} width={4.5 * M} height={1.5 * M} rx={0.4 * M} fill={["#c83a3a", "#3a6ac8", "#efefef", "#2a2a2e", "#e8b42a"][i % 5]} />
            <rect x={1.1 * M} y={0.15 * M} width={2.2 * M} height={0.5 * M} fill="#9ec4dc" opacity={0.85} />
            <circle cx={1 * M} cy={1.5 * M} r={0.38 * M} fill="#111" /><circle cx={3.5 * M} cy={1.5 * M} r={0.38 * M} fill="#111" />
          </g>
        );
      })}
    </g>
  );
};

/** A small flock of birds crossing at world y (wing flaps); s = bird size px. */
export const Flock: React.FC<{ f: number; x0: number; y: number; s: number; n?: number; dir?: number; sp?: number }> = ({ f, x0, y, s, n = 6, dir = 1, sp = 1 }) => {
  const r = rng(9);
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + dir * f * sp + (r() - 0.5) * s * 14 - i * s * 2.2 * dir, yy = y + (r() - 0.5) * s * 8 + Math.sin(f * 0.1 + i) * s * 0.4;
        const w = Math.sin(f * 0.45 + i * 1.7) * s * 0.6;
        return <path key={i} d={`M${x - s},${yy + w} Q${x - s * 0.45},${yy - s * 0.25} ${x},${yy} Q${x + s * 0.45},${yy - s * 0.25} ${x + s},${yy + w}`} stroke="#2a2a30" strokeWidth={Math.max(0.6, s * 0.14)} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

export const clampU = clamp;
