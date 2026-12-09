// Ep.29 S2/S3 props: interior rooms (tinted), keypad + bolt for a metal security door, a street/office cross-
// section for the building exterior, a "SECURITY DRILL" test room, underground bunker and a huge cistern hall.
import React from "react";
import { rng } from "../kit/common";

/** Interior room band between x0..x1 (cross-section convention), floor at fy. */
export const RoomBand: React.FC<{ x0: number; x1: number; fy: number; wall: string; floor?: string; f?: number; lamps?: boolean; seed?: number }> = ({ x0, x1, fy, wall, floor = "#3a3e44", f = 0, lamps = true, seed = 1 }) => {
  const r = rng(seed);
  const w = x1 - x0;
  return (
    <g>
      <rect x={x0} y={-2000} width={w} height={fy + 2000} fill={wall} />
      {lamps ? Array.from({ length: Math.max(1, Math.floor(w / 420)) }).map((_, i) => {
        const lx = x0 + 120 + i * 420;
        return <g key={i}><rect x={lx} y={240} width={220} height={24} rx={8} fill="#eef4fa" opacity={0.9} /><path d={`M${lx},264 L${lx - 120},${fy} L${lx + 340},${fy} L${lx + 220},264 Z`} fill="#fff" opacity={0.04 + 0.01 * Math.sin(f * 0.05 + i)} /></g>;
      }) : null}
      <rect x={x0} y={fy} width={w} height={2000} fill={floor} />
      {Array.from({ length: Math.floor(w / 140) + 1 }).map((_, i) => <line key={`f${i}`} x1={x0 + i * 140} y1={fy} x2={x0 + i * 140 - 160} y2={fy + 600} stroke="#000" strokeOpacity={0.15} strokeWidth={3} />)}
      {Array.from({ length: 3 }).map((_, i) => <rect key={`p${i}`} x={x0 + 60 + r() * Math.max(10, w - 260)} y={fy - 520 - r() * 300} width={140 + r() * 60} height={100 + r() * 60} fill="#000" opacity={0.12} />)}
    </g>
  );
};

/** Keypad + red LED + steel bolt drawn on a metal door band at x (centre), y (keypad centre). */
export const Lockset: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g>
    <rect x={x - 46} y={y - 80} width={92} height={150} rx={10} fill="#1e2328" stroke="#5a626c" strokeWidth={3} />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={x - 32 + (i % 3) * 24} y={y - 40 + Math.floor(i / 3) * 26} width={18} height={18} rx={3} fill="#3a424c" />)}
    <circle cx={x} cy={y - 62} r={8} fill="#ff2a2a" opacity={0.7 + 0.3 * Math.sin(f * 0.3)} />
    <circle cx={x} cy={y - 62} r={20} fill="#ff2a2a" opacity={0.18} />
    <text x={x} y={y + 64} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={14} fill="#ff6a5a">LOCKED</text>
    <rect x={x + 46} y={y + 110} width={110} height={26} rx={5} fill="#8a929c" stroke="#3a424c" strokeWidth={3} />
    <rect x={x + 46} y={y + 110} width={110} height={7} fill="#c8d0d8" opacity={0.6} />
  </g>
);

/** Street + building exterior on the left of x=wall0, office interior on the right of wall1; building rises above. */
export const StreetOffice: React.FC<{ f: number; fy: number; wall0: number; wall1: number }> = ({ f, fy, wall0, wall1 }) => {
  const r = rng(9);
  return (
    <g>
      {/* outdoors */}
      <rect x={-2500} y={-2500} width={wall0 + 2500} height={fy + 2500} fill="#8ab4d8" />
      <rect x={-2500} y={fy - 700} width={wall0 + 2500} height={700} fill="#b8d0e4" />
      {Array.from({ length: 14 }).map((_, i) => { const x = -2400 + i * 180, h = 300 + r() * 500; return x + 140 < wall0 ? <rect key={i} x={x} y={fy - h} width={140} height={h} fill="#7a90a8" opacity={0.6} /> : null; })}
      <rect x={-2500} y={fy} width={wall0 + 2500} height={2000} fill="#6a6e74" />
      <rect x={-2500} y={fy} width={wall0 + 2500} height={20} fill="#9a9ea4" />
      {/* the tower rising above the cross-section */}
      <rect x={wall0 - 40} y={-2500} width={2600} height={2500 + fy - 1100} fill="#c8d4e0" />
      {Array.from({ length: 30 }).map((_, i) => <rect key={`w${i}`} x={wall0 + (i % 6) * 220} y={-2400 + Math.floor(i / 6) * 300} width={170} height={220} fill="#5a7898" opacity={0.75} />)}
      {/* office interior */}
      <rect x={wall1} y={fy - 1100} width={2600} height={1100} fill="#e8dcc4" />
      <rect x={wall1} y={fy - 1100} width={2600} height={60} fill="#c8bca4" />
      {[wall1 + 260, wall1 + 760].map((x, i) => <g key={i}><rect x={x} y={fy - 220} width={300} height={24} fill="#6a4a30" /><rect x={x + 20} y={fy - 196} width={16} height={196} fill="#4a3220" /><rect x={x + 264} y={fy - 196} width={16} height={196} fill="#4a3220" /><rect x={x + 90} y={fy - 330} width={130} height={100} rx={6} fill="#2a2e36" /><rect x={x + 98} y={fy - 322} width={114} height={84} rx={4} fill="#5a8ac8" opacity={0.8} /></g>)}
      <rect x={wall1 + 1300} y={fy - 700} width={180} height={700} fill="#4a6a3a" opacity={0.8} />
      <rect x={wall1} y={fy} width={2600} height={2000} fill="#8a7a64" />
      <path d={`M${wall1 + 200},${fy - 1040} L${wall1 + 100},${fy} L${wall1 + 600},${fy} L${wall1 + 420},${fy - 1040} Z`} fill="#fff8e0" opacity={0.08 + 0.02 * Math.sin(f * 0.04)} />
    </g>
  );
};

/** Sign plate. */
export const Sign: React.FC<{ x: number; y: number; text: string; c?: string; w?: number }> = ({ x, y, text, c = "#ffcf3a", w = 360 }) => (
  <g>
    <rect x={x - w / 2} y={y - 30} width={w} height={60} rx={8} fill="#1a1c20" stroke={c} strokeWidth={3} />
    <text x={x} y={y + 10} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} letterSpacing={3} fill={c}>{text}</text>
  </g>
);

/** Underground bunker/tunnel interior between x0..x1, floor fy (arched ceiling, pipes, work lights). */
export const Bunker: React.FC<{ x0: number; x1: number; fy: number; f: number; tone?: string; seed?: number }> = ({ x0, x1, fy, f, tone = "#2a2622", seed = 4 }) => {
  const r = rng(seed);
  const w = x1 - x0;
  return (
    <g>
      <rect x={x0} y={-2000} width={w} height={fy + 2000} fill="#0e0c0a" />
      <path d={`M${x0},${fy} L${x0},${fy - 700} Q${x0 + w / 2},${fy - 1250} ${x1},${fy - 700} L${x1},${fy} Z`} fill={tone} />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${x0},${fy - 640 + i * 18} Q${x0 + w / 2},${fy - 1180 + i * 18} ${x1},${fy - 640 + i * 18}`} stroke="#3a342c" strokeWidth={6} fill="none" opacity={0.6} />)}
      <rect x={x0} y={fy - 860} width={w} height={20} fill="#5a4a3a" />
      <rect x={x0} y={fy - 820} width={w} height={12} fill="#7a3a2a" />
      {Array.from({ length: Math.max(1, Math.floor(w / 380)) }).map((_, i) => { const lx = x0 + 160 + i * 380; return <g key={`l${i}`}><circle cx={lx} cy={fy - 780} r={12} fill="#ffd890" /><path d={`M${lx - 12},${fy - 770} L${lx - 160},${fy} L${lx + 160},${fy} L${lx + 12},${fy - 770} Z`} fill="#ffd890" opacity={0.07 + 0.02 * Math.sin(f * 0.1 + i)} /></g>; })}
      <rect x={x0} y={fy} width={w} height={2000} fill="#1e1a16" />
      {Array.from({ length: Math.floor(w / 60) }).map((_, i) => <circle key={`d${i}`} cx={x0 + r() * w} cy={fy + 10 + r() * 120} r={2 + r() * 6} fill="#3a342c" />)}
    </g>
  );
};

/** Huge cistern/cavern hall (wide reveal): columns, arches, light shafts, water. */
export const Cistern: React.FC<{ f: number; fy: number }> = ({ f, fy }) => {
  return (
    <g>
      <rect x={-3000} y={-3000} width={7000} height={7000} fill="#0c0a08" />
      {Array.from({ length: 4 }).map((_, row) => {
        const s = 1 - row * 0.2, y = fy - row * 180, op = 1 - row * 0.2;
        return (
          <g key={row} opacity={op}>
            {Array.from({ length: 12 }).map((_, i) => { const x = -1800 + i * 380 * s + row * 90; return (
              <g key={i}>
                <rect x={x} y={y - 1100 * s} width={70 * s} height={1100 * s} fill={row ? "#3a322a" : "#5a4a3a"} />
                <path d={`M${x + 70 * s},${y - 1000 * s} Q${x + 190 * s},${y - 1250 * s} ${x + 380 * s},${y - 1000 * s}`} stroke={row ? "#3a322a" : "#5a4a3a"} strokeWidth={40 * s} fill="none" />
              </g>); })}
          </g>
        );
      })}
      {[-400, 300, 1000].map((x, i) => <path key={i} d={`M${x},-1200 L${x + 160},-1200 L${x + 420},${fy} L${x + 60},${fy} Z`} fill="#ffe8b0" opacity={0.08 + 0.03 * Math.sin(f * 0.04 + i)} />)}
      <rect x={-3000} y={fy} width={7000} height={2000} fill="#1a2a30" />
      {Array.from({ length: 20 }).map((_, i) => <ellipse key={`w${i}`} cx={-1500 + i * 230 + Math.sin(f * 0.05 + i) * 20} cy={fy + 60 + (i % 4) * 70} rx={80} ry={6} fill="#5a8a9a" opacity={0.3} />)}
    </g>
  );
};
