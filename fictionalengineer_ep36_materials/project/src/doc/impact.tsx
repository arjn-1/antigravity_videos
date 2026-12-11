// Ep.26 destruction kit (vertical 1080x1920): an abandoned industrial testing hall, a rushing dust/debris wave,
// slow-motion concrete chunks (with a time-scale param for slo-mo), flames + embers + heat shimmer, a dust burst,
// a rough concrete close-up surface, the "PHYSICAL DAMAGE: ZERO" readout, and a shockwave ring. No gore, ever.
import React from "react";
import { rng, clamp } from "../kit/common";

export const ImpactDefs: React.FC = () => (
  <>
    <linearGradient id="i-hall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2e34" /><stop offset="0.6" stopColor="#3e4248" /><stop offset="1" stopColor="#5a5850" /></linearGradient>
    <linearGradient id="i-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4840" /><stop offset="1" stopColor="#2a2824" /></linearGradient>
    <radialGradient id="i-dust" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#b8a890" stopOpacity={0.85} /><stop offset="0.6" stopColor="#9a8c78" stopOpacity={0.5} /><stop offset="1" stopColor="#8a7c68" stopOpacity={0} /></radialGradient>
    <radialGradient id="i-fire" cx="0.5" cy="0.8" r="0.7"><stop offset="0" stopColor="#fff4c0" /><stop offset="0.3" stopColor="#ffb02a" /><stop offset="0.7" stopColor="#e8501a" stopOpacity={0.8} /><stop offset="1" stopColor="#8a1a0a" stopOpacity={0} /></radialGradient>
    <radialGradient id="i-firelight" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff9a3a" stopOpacity={0.55} /><stop offset="1" stopColor="#ff6a1a" stopOpacity={0} /></radialGradient>
    <linearGradient id="i-shaft" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#fff2d0" stopOpacity={0.35} /><stop offset="1" stopColor="#fff2d0" stopOpacity={0} /></linearGradient>
  </>
);

/** Huge abandoned test hall: steel columns, roof trusses, broken skylights with light shafts, a test rig far away. */
export const TestHall: React.FC<{ f: number; floorY?: number }> = ({ f, floorY = 1500 }) => {
  const r = rng(26);
  return (
    <g>
      <rect x={-1400} y={-1400} width={3900} height={floorY + 1400} fill="url(#i-hall)" />
      {/* roof trusses */}
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-1200 + i * 400},120 L${-1000 + i * 400},320 L${-800 + i * 400},120`} stroke="#1a1c20" strokeWidth={12} fill="none" />)}
      <rect x={-1400} y={100} width={3900} height={30} fill="#1a1c20" />
      {/* skylights + shafts */}
      {[-200, 400, 1000].map((x, i) => <g key={i}><rect x={x} y={130} width={180} height={50} fill="#cfd8e0" opacity={0.6} /><path d={`M${x},180 L${x + 180},180 L${x + 420},${floorY} L${x + 120},${floorY} Z`} fill="url(#i-shaft)" opacity={0.7 + 0.1 * Math.sin(f * 0.03 + i)} /></g>)}
      {/* columns */}
      {Array.from({ length: 8 }).map((_, i) => { const x = -1100 + i * 420; return <g key={`c${i}`}><rect x={x} y={130} width={50} height={floorY - 130} fill="#24272c" /><rect x={x + 8} y={130} width={8} height={floorY - 130} fill="#34383e" /></g>; })}
      {/* distant test rig (crane + block) */}
      <rect x={740} y={floorY - 520} width={20} height={520} fill="#1e2024" /><rect x={600} y={floorY - 540} width={320} height={18} fill="#1e2024" />
      <line x1={660} y1={floorY - 522} x2={660} y2={floorY - 300} stroke="#111" strokeWidth={3} />
      <rect x={-1400} y={floorY} width={3900} height={1600} fill="url(#i-floor)" />
      {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={-1000 + r() * 3000} cy={floorY + 20 + r() * 600} rx={20 + r() * 60} ry={4 + r() * 8} fill="#24221e" opacity={0.5} />)}
      {Array.from({ length: 24 }).map((_, i) => <path key={`d${i}`} d={`M${-900 + r() * 2800},${floorY + 10 + r() * 400} l${10 + r() * 20},-${6 + r() * 10} l${10 + r() * 16},${8} Z`} fill="#6a665c" />)}
    </g>
  );
};

/** A rushing dust/debris wave: front at x = frontX moving across; y0..y1 vertical extent; k density. */
export const DustWave: React.FC<{ f: number; frontX: number; y0?: number; y1?: number; k?: number; dir?: 1 | -1 }> = ({ f, frontX, y0 = 600, y1 = 1900, k = 1, dir = -1 }) => {
  const r = rng(11);
  return (
    <g opacity={clamp(k)}>
      {Array.from({ length: 26 }).map((_, i) => {
        const x = frontX - dir * (r() * 1600) + Math.sin(f * 0.05 + i) * 30, y = y0 + r() * (y1 - y0), R = 160 + r() * 260;
        return <circle key={i} cx={x} cy={y} r={R} fill="url(#i-dust)" />;
      })}
      {Array.from({ length: 40 }).map((_, i) => { const x = frontX - dir * (r() * 900) + dir * (f % 30) * 4, y = y0 + r() * (y1 - y0); return <rect key={`p${i}`} x={x} y={y} width={6 + r() * 14} height={5 + r() * 10} fill="#5a544a" transform={`rotate(${r() * 360 + f * 4} ${x} ${y})`} />; })}
    </g>
  );
};

/** Slow-motion concrete chunks flying from (ox,oy) along random directions; t = elapsed (scale time for slo-mo). */
export const Chunks: React.FC<{ ox: number; oy: number; t: number; n?: number; spread?: number; size?: number; seed?: number; g?: number }> = ({ ox, oy, t, n = 18, spread = 900, size = 40, seed = 3, g = 0.6 }) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const a = -Math.PI * (0.1 + r() * 0.8), v = spread * (0.3 + r() * 0.7) / 30;
        const x = ox + Math.cos(a) * v * t * (r() < 0.5 ? -1 : 1), y = oy + Math.sin(a) * v * t + g * t * t * 0.5;
        const s = size * (0.4 + r());
        return <path key={i} d={`M${-s / 2},${-s / 3} L${s / 3},${-s / 2} L${s / 2},${s / 4} L${-s / 6},${s / 2} Z`} fill={i % 3 ? "#7a766c" : "#5a564e"} stroke="#3a3832" strokeWidth={2} transform={`translate(${x} ${y}) rotate(${r() * 360 + t * (r() * 6 - 3)})`} />;
      })}
    </g>
  );
};

/** A big dust burst (impact on ground) at (x,y); u = 0..1 progress. */
export const DustBurst: React.FC<{ x: number; y: number; u: number; s?: number }> = ({ x, y, u, s = 1 }) => {
  if (u <= 0 || u >= 1.4) return null;
  const r = rng(7);
  return (
    <g opacity={clamp(1.3 - u)}>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = Math.PI + (i / 15) * Math.PI, d = (200 + r() * 400) * s * Math.min(1, u * 1.3);
        return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d * 0.45} r={(120 + r() * 160) * s * (0.5 + u)} fill="url(#i-dust)" />;
      })}
    </g>
  );
};

/** Shockwave ring on the ground. */
export const Shockwave: React.FC<{ x: number; y: number; u: number; R?: number }> = ({ x, y, u, R = 900 }) =>
  u > 0 && u < 1 ? <ellipse cx={x} cy={y} rx={R * u} ry={R * u * 0.22} fill="none" stroke="#e8dcc8" strokeWidth={10 * (1 - u)} opacity={0.8 * (1 - u)} /> : null;

/** Flames (a fire wall) along the ground from x0..x1 at y, height h. */
export const Flames: React.FC<{ f: number; x0: number; x1: number; y: number; h: number; n?: number; seed?: number }> = ({ f, x0, x1, y, h, n = 14, seed = 2 }) => {
  const r = rng(seed);
  return (
    <g style={{ mixBlendMode: "screen" }}>
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + (i / (n - 1)) * (x1 - x0) + (r() - 0.5) * 40, hh = h * (0.6 + r() * 0.6) * (0.85 + 0.15 * Math.sin(f * 0.4 + i * 1.7)), w = (x1 - x0) / n * 1.6;
        const sw = Math.sin(f * 0.3 + i) * w * 0.25;
        return <path key={i} d={`M${x - w / 2},${y} C${x - w / 2},${y - hh * 0.4} ${x + sw - w * 0.2},${y - hh * 0.7} ${x + sw},${y - hh} C${x + sw + w * 0.2},${y - hh * 0.7} ${x + w / 2},${y - hh * 0.4} ${x + w / 2},${y} Z`} fill="url(#i-fire)" opacity={0.85} />;
      })}
    </g>
  );
};

/** Rising embers. */
export const Embers: React.FC<{ f: number; n?: number; x0?: number; x1?: number; y?: number }> = ({ f, n = 50, x0 = -100, x1 = 1180, y = 1900 }) => {
  const r = rng(17);
  return <g style={{ mixBlendMode: "screen" }}>{Array.from({ length: n }).map((_, i) => { const sp = 2 + r() * 5, x = x0 + r() * (x1 - x0) + Math.sin(f * 0.05 + i) * 30, yy = y - ((f * sp + r() * 2000) % 2000); return <circle key={i} cx={x} cy={yy} r={2 + r() * 3} fill={r() < 0.5 ? "#ffcf6a" : "#ff8a2a"} opacity={0.9} />; })}</g>;
};

/** Rough damaged concrete surface (close-up), filling a rect. */
export const Concrete: React.FC<{ x: number; y: number; w: number; h: number; seed?: number }> = ({ x, y, w, h, seed = 4 }) => {
  const r = rng(seed);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#8a867c" />
      {Array.from({ length: 220 }).map((_, i) => <circle key={i} cx={x + r() * w} cy={y + r() * h} r={2 + r() * 8} fill={r() < 0.5 ? "#6a665c" : "#a29e94"} opacity={0.7} />)}
      {Array.from({ length: 6 }).map((_, i) => { let px = x + r() * w, py = y + r() * h; let d = `M${px},${py}`; for (let k = 0; k < 6; k++) { px += (r() - 0.5) * 160; py += 40 + r() * 80; d += ` L${px},${py}`; } return <path key={`k${i}`} d={d} stroke="#3a3832" strokeWidth={4} fill="none" />; })}
      {Array.from({ length: 8 }).map((_, i) => <rect key={`r${i}`} x={x + r() * w} y={y + r() * h} width={6} height={40 + r() * 80} fill="#5a3a2a" transform={`rotate(${r() * 180} ${x + w / 2} ${y + h / 2})`} opacity={0.6} />)}
    </g>
  );
};

/** "PHYSICAL DAMAGE: ZERO" style readout. */
export const DamageReadout: React.FC<{ x: number; y: number; k: number; label?: string; value?: string; c?: string }> = ({ x, y, k, label = "PHYSICAL DAMAGE", value = "ZERO", c = "#7fe8ff" }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-310} y={-50} width={620} height={100} rx={14} fill="rgba(6,10,16,0.75)" stroke={c} strokeWidth={3} />
      <circle cx={-280} cy={0} r={10} fill={c} />
      <text x={-258} y={12} fontFamily="Montserrat" fontWeight={700} fontSize={30} letterSpacing={4} fill="#dfe8f0">{label}:</text>
      <text x={290} y={13} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={40} fill={c}>{value}</text>
    </g>
  );
};
