// Ep.24 S4/S5 props: a big stationary machine with an open maintenance panel (gears, cables, circuit traces),
// a rough landscape in metres (hills, forest, ravine) with a far-off rescue team, a room with a storage cubby,
// and scientific visuals (blueprint grid, square vs cube growth, shipping container, stress lines, wind, heat arrows).
import React from "react";
import { rng, clamp } from "../kit/common";

/** A gear with teeth. r outer radius (px), rot degrees. */
export const Gear: React.FC<{ x: number; y: number; r: number; rot: number; teeth?: number; c?: string; c2?: string }> = ({ x, y, r, rot, teeth = 14, c = "#9aa2ac", c2 = "#5a626c" }) => {
  const t = r * 0.16;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2, a1 = a0 + (Math.PI / teeth) * 0.55, a2 = a0 + (Math.PI / teeth) * 1.0, a3 = a0 + (Math.PI / teeth) * 1.45;
    const P = (a: number, rr: number) => `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
    d += `${i ? "L" : "M"}${P(a0, r - t)} L${P(a1, r)} L${P(a2, r)} L${P(a3, r - t)} `;
  }
  d += "Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={d} fill={c} stroke={c2} strokeWidth={Math.max(0.3, r * 0.02)} />
      <circle r={r * 0.62} fill={c2} opacity={0.35} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos((i / 5) * Math.PI * 2) * r * 0.48} cy={Math.sin((i / 5) * Math.PI * 2) * r * 0.48} r={r * 0.12} fill="#2a2e34" />)}
      <circle r={r * 0.18} fill="#d8dde2" stroke={c2} strokeWidth={Math.max(0.2, r * 0.02)} />
      <path d={`M${-r * 0.5},${-r * 0.55} A${r * 0.75},${r * 0.75} 0 0 1 ${r * 0.55},${-r * 0.5}`} stroke="#fff" strokeWidth={Math.max(0.3, r * 0.03)} fill="none" opacity={0.35} />
    </g>
  );
};

/** The machine room: a 2.5 m tall industrial cabinet with an open maintenance panel. Floor at y=1700, 4 px/cm. */
export const MACHINE = { panelX0: 380, panelX1: 640, panelY0: 1080, panelY1: 1460, ledge: 1460 };
export const MachineRoom: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(45);
  const { panelX0: x0, panelX1: x1, panelY0: y0, panelY1: y1 } = MACHINE;
  return (
    <g>
      <rect x={-1500} y={-1500} width={4000} height={3200} fill="#2a3038" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-1500 + i * 360} y={-1500} width={6} height={3200} fill="#232830" />)}
      <rect x={-1500} y={1700} width={4000} height={1500} fill="#4a4e54" />
      <rect x={-1500} y={1700} width={4000} height={8} fill="#f2c230" opacity={0.6} />
      {/* cabinet */}
      <rect x={260} y={700} width={600} height={1000} rx={10} fill="#5a6a74" />
      <rect x={260} y={700} width={600} height={40} fill="#4a5862" />
      <rect x={700} y={800} width={120} height={70} rx={6} fill="#1a1e22" />
      <rect x={712} y={812} width={96} height={46} fill="#2a8a5a" opacity={0.6 + 0.3 * Math.sin(f * 0.2)} />
      {[0, 1, 2].map((i) => <circle key={i} cx={720 + i * 30} cy={900} r={8} fill={["#e84a3a", "#f2c230", "#3ae87a"][i]} opacity={i === Math.floor(f / 10) % 3 ? 1 : 0.35} />)}
      {/* open panel: dark interior with a circuit board backplane */}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#14181c" />
      <rect x={x0 + 8} y={y0 + 8} width={x1 - x0 - 16} height={y1 - y0 - 80} fill="#123a2a" />
      {Array.from({ length: 40 }).map((_, i) => { const yy = y0 + 20 + r() * (y1 - y0 - 120), xx = x0 + 14 + r() * (x1 - x0 - 60); return <path key={i} d={`M${xx},${yy} h${10 + r() * 40} v${(r() - 0.5) * 30} h${10 + r() * 30}`} stroke="#c8a84a" strokeWidth={0.6} fill="none" opacity={0.7} />; })}
      {Array.from({ length: 10 }).map((_, i) => <rect key={`c${i}`} x={x0 + 20 + r() * (x1 - x0 - 50)} y={y0 + 30 + r() * (y1 - y0 - 140)} width={6 + r() * 8} height={4 + r() * 6} fill="#1a1a1a" />)}
      {/* gears (2–10 cm radius) */}
      <Gear x={x0 + 70} y={y0 + 230} r={40} rot={f * 2} teeth={18} />
      <Gear x={x0 + 70 + 40 + 22} y={y0 + 230 - 8} r={24} rot={-f * 3.3 + 8} teeth={12} c="#c8a24a" c2="#7a5a20" />
      <Gear x={x0 + 180} y={y0 + 150} r={16} rot={f * 5} teeth={10} />
      <Gear x={x0 + 200} y={y0 + 290} r={30} rot={-f * 2.6} teeth={14} c="#b8bec6" />
      <Gear x={x0 + 120} y={y0 + 90} r={12} rot={-f * 6} teeth={9} c="#c8a24a" c2="#7a5a20" />
      {/* low gears along the ledge she walks between */}
      <Gear x={x0 + 105} y={y1 - 20} r={16} rot={-f * 5} teeth={11} c="#c8a24a" c2="#7a5a20" />
      <Gear x={x0 + 130} y={y1 - 44} r={11} rot={f * 7.2} teeth={9} />
      <Gear x={x0 + 185} y={y1 - 26} r={22} rot={f * 3.6} teeth={13} />
      <Gear x={x0 + 40} y={y1 - 50} r={14} rot={f * 5.5} teeth={10} c="#b8bec6" />
      {/* cables */}
      {[["#e84a3a", 0], ["#3a7ad8", 14], ["#f2c230", 28], ["#2a2a2a", 42]].map(([c, o], i) => (
        <path key={i} d={`M${x0 + 10},${y0 + 40 + (o as number)} C${x0 + 120},${y0 + 80 + (o as number)} ${x0 + 90},${y1 - 120} ${x1 - 20},${y1 - 60 - (o as number) * 0.4}`} stroke={c as string} strokeWidth={2.4} fill="none" />
      ))}
      {/* ledge at panel bottom */}
      <rect x={x0} y={y1 - 4} width={x1 - x0} height={10} fill="#8a949c" />
      <rect x={x0 - 30} y={y0 - 30} width={8} height={y1 - y0 + 60} fill="#4a5862" />
      {/* hinged panel door swung open */}
      <path d={`M${x1},${y0} L${x1 + 140},${y0 - 40} L${x1 + 140},${y1 + 40} L${x1},${y1} Z`} fill="#6a7a84" />
      {/* tiny dust in the work light */}
      {Array.from({ length: 30 }).map((_, i) => <circle key={`d${i}`} cx={x0 + ((r() * (x1 - x0) + f * 0.3) % (x1 - x0))} cy={y0 + r() * (y1 - y0)} r={0.6} fill="#fff" opacity={0.5} />)}
    </g>
  );
};

/** Rough landscape in metres: ground line y, pxm px per metre. Hills, forest, a ravine, a far-off rescue camp. */
export const RoughLand: React.FC<{ f: number; y: number; pxm?: number; flare?: number; spotted?: number }> = ({ f, y, pxm = 18, flare = 0, spotted = 0 }) => {
  const r = rng(77);
  const rescueX = 1500, rescueY = y - 60;
  return (
    <g>
      <defs>
        <linearGradient id="rl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a8ab0" /><stop offset="1" stopColor="#d8d4c4" /></linearGradient>
      </defs>
      <rect x={-4000} y={-4000} width={9000} height={y + 4000} fill="url(#rl-sky)" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={((i * 900 + f * 0.5) % 4000) - 1500} cy={y - 1400 - i * 260} rx={340} ry={70} fill="#fff" opacity={0.55} />)}
      <path d={`M-4000,${y - 120} Q-2500,${y - 620} -1200,${y - 260} T1200,${y - 380} T3600,${y - 200} L5000,${y} L-4000,${y} Z`} fill="#7a8a9a" opacity={0.7} />
      <path d={`M-4000,${y - 40} Q-1800,${y - 320} 0,${y - 100} T3000,${y - 160} L5000,${y} L-4000,${y} Z`} fill="#5a7a4a" />
      {/* forest belts */}
      {Array.from({ length: 90 }).map((_, i) => { const x = -3500 + i * 60 + r() * 30, h = (10 + r() * 8) * pxm; const yy = y - 20 + (i % 3) * 8; return <g key={i}><rect x={x - 0.25 * pxm} y={yy - h * 0.25} width={0.5 * pxm} height={h * 0.25} fill="#3a2a1a" /><path d={`M${x - 3 * pxm},${yy - h * 0.2} L${x},${yy - h} L${x + 3 * pxm},${yy - h * 0.2} Z`} fill={i % 2 ? "#2a5a32" : "#24502c"} /></g>; })}
      <rect x={-4000} y={y} width={9000} height={4000} fill="#6a7a48" />
      {/* the ravine cutting across the foreground */}
      <path d={`M-4000,${y + 260} C-1500,${y + 200} -300,${y + 340} 300,${y + 300} C900,${y + 260} 2000,${y + 380} 5000,${y + 300} L5000,${y + 420} C2000,${y + 500} 900,${y + 380} 300,${y + 430} C-300,${y + 470} -1500,${y + 330} -4000,${y + 390} Z`} fill="#2a2420" />
      {Array.from({ length: 30 }).map((_, i) => <ellipse key={`rk${i}`} cx={-2000 + r() * 4600} cy={y + 30 + r() * 200} rx={(1 + r() * 2) * pxm} ry={(0.6 + r()) * pxm} fill="#8a8478" />)}
      {/* rescue team far away: tent, truck, people */}
      <g transform={`translate(${rescueX} ${rescueY})`}>
        <path d="M-60,0 L-30,-36 L0,0 Z" fill="#e8642a" />
        <rect x={20} y={-26} width={70} height={26} rx={4} fill="#d8d8d0" /><rect x={70} y={-38} width={22} height={16} fill="#3a4a5a" />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-90 - i * 22} 0)`}><rect x={-4} y={-28} width={8} height={18} fill="#f2a22a" /><circle cx={0} cy={-33} r={5} fill="#c89a74" /><rect x={-4} y={-10} width={3} height={10} fill="#2a2a30" /><rect x={1} y={-10} width={3} height={10} fill="#2a2a30" /></g>)}
        {spotted > 0 ? <g opacity={clamp(spotted)}>
          {[0, 1, 2].map((i) => { const u = ((f * 0.05 + i / 3) % 1); return <path key={i} d={`M${-110 + 0},${-60} m${-20 - u * 40},0 a${20 + u * 40},${20 + u * 40} 0 0 1 ${40 + u * 80},0`} stroke="#fff" strokeWidth={3} fill="none" opacity={1 - u} />; })}
        </g> : null}
      </g>
      {flare > 0 ? null : null}
    </g>
  );
};

/** Small room with a wall shelf of storage cubbies; floor y=1700, 4 px/cm. Cubby opening (30×30 cm) at CUBBY. */
export const CUBBY = { x0: 420, x1: 540, y0: 1260, y1: 1380 };
export const CubbyRoom: React.FC<{ f: number }> = ({ f }) => {
  const { x0, x1, y0, y1 } = CUBBY;
  return (
    <g>
      <rect x={-1500} y={-1500} width={4000} height={3200} fill="#dcd4c8" />
      <rect x={-1500} y={1700} width={4000} height={1500} fill="#b08a64" />
      {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={-1500 + i * 200} y1={1700} x2={-1500 + i * 200} y2={3200} stroke="#8a6a4a" strokeWidth={2} opacity={0.5} />)}
      {/* shelf unit 2 × 3 cubbies */}
      <rect x={290} y={1120} width={520} height={580} fill="#e8e2d8" stroke="#bfb6a8" strokeWidth={4} />
      {[0, 1, 2].map((row) => [0, 1, 2].map((col) => {
        const cx0 = 300 + col * 170 + (col === 0 ? 0 : 0), cy0 = 1130 + row * 190;
        const isTarget = cx0 + 120 > x0 && cx0 < x1 && cy0 < y1 && cy0 + 120 > y0;
        return (
          <g key={`${row}-${col}`}>
            <rect x={cx0 + (isTarget ? x0 - cx0 : 0)} y={cy0 + (isTarget ? y0 - cy0 : 0)} width={120} height={120} fill="#5a4a3a" />
            {!isTarget ? <rect x={cx0 + 10} y={cy0 + 30} width={100} height={90} rx={6} fill={["#7a9ab8", "#c8964a", "#8ab07a"][(row + col) % 3]} /> : null}
          </g>
        );
      }))}
      {/* inside the target cubby: a few small boxes and a lamp glow */}
      <rect x={x0 + 70} y={y1 - 26} width={40} height={26} fill="#c8964a" />
      <rect x={x0 + 84} y={y1 - 40} width={22} height={14} fill="#8ab07a" />
      <circle cx={x0 + 40} cy={y0 + 20} r={40} fill="#fff2c8" opacity={0.15 + 0.03 * Math.sin(f * 0.1)} />
      <rect x={x0} y={y1} width={x1 - x0} height={6} fill="#a89a88" />
      <rect x={880} y={1260} width={200} height={440} fill="#7a5a3a" /><rect x={896} y={1280} width={168} height={400} fill="#8a6a48" /><circle cx={1040} cy={1480} r={6} fill="#d8b46a" />
    </g>
  );
};

/** Blueprint grid background. */
export const Blueprint: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-1000} y={-1000} width={3100} height={3920} fill="#0c1a2c" />
    {Array.from({ length: 60 }).map((_, i) => <line key={i} x1={-1000 + i * 60} y1={-1000} x2={-1000 + i * 60} y2={2920} stroke="#1e3a5a" strokeWidth={i % 5 ? 1 : 2} />)}
    {Array.from({ length: 70 }).map((_, i) => <line key={`h${i}`} x1={-1000} y1={-1000 + i * 60} x2={2100} y2={-1000 + i * 60} stroke="#1e3a5a" strokeWidth={i % 5 ? 1 : 2} />)}
    <rect x={-1000} y={((f * 6) % 3920) - 1000} width={3100} height={3} fill="#7fd0ff" opacity={0.25} />
  </g>
);

/** A square of n×n unit cells (side n*u), bottom-left at (x,y). */
export const SquareGrid: React.FC<{ x: number; y: number; n: number; u: number; c?: string }> = ({ x, y, n, u, c = "#7fe8ff" }) => {
  const s = n * u, k = Math.max(1, Math.round(n));
  return (
    <g>
      <rect x={x} y={y - s} width={s} height={s} fill={c} fillOpacity={0.18} stroke={c} strokeWidth={3} />
      {Array.from({ length: k - 1 }).map((_, i) => <g key={i}><line x1={x + ((i + 1) * s) / k} y1={y - s} x2={x + ((i + 1) * s) / k} y2={y} stroke={c} strokeWidth={1} opacity={0.6} /><line x1={x} y1={y - ((i + 1) * s) / k} x2={x + s} y2={y - ((i + 1) * s) / k} stroke={c} strokeWidth={1} opacity={0.6} /></g>)}
    </g>
  );
};

/** An isometric cube of n×n×n unit cells (edge n*u), front-bottom corner at (x,y). */
export const CubeGrid: React.FC<{ x: number; y: number; n: number; u: number; c?: string }> = ({ x, y, n, u, c = "#ffb04a" }) => {
  const s = n * u, k = Math.max(1, Math.round(n));
  const cx = Math.cos(Math.PI / 6), sy = 0.5;
  const P = (a: number, b: number, h: number) => [x + (a - b) * cx, y - (a + b) * sy - h] as const;
  const poly = (pts: (readonly [number, number])[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ") + "Z";
  const lines: React.ReactNode[] = [];
  for (let i = 1; i < k; i++) {
    const t = (i * s) / k;
    // left face (a=0 plane? use b axis): face spanned by b and h at a=0
    let p1 = P(0, t, 0), p2 = P(0, t, s); lines.push(<line key={`l1${i}`} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} />);
    p1 = P(0, 0, t); p2 = P(0, s, t); lines.push(<line key={`l2${i}`} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} />);
    p1 = P(t, 0, 0); p2 = P(t, 0, s); lines.push(<line key={`r1${i}`} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} />);
    p1 = P(0, 0, t); p2 = P(s, 0, t); lines.push(<line key={`r2${i}`} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} />);
    p1 = P(t, 0, s); p2 = P(t, s, s); lines.push(<line key={`t1${i}`} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} />);
    p1 = P(0, t, s); p2 = P(s, t, s); lines.push(<line key={`t2${i}`} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} />);
  }
  return (
    <g>
      <path d={poly([P(0, 0, 0), P(0, s, 0), P(0, s, s), P(0, 0, s)])} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={3} />
      <path d={poly([P(0, 0, 0), P(s, 0, 0), P(s, 0, s), P(0, 0, s)])} fill={c} fillOpacity={0.32} stroke={c} strokeWidth={3} />
      <path d={poly([P(0, 0, s), P(s, 0, s), P(s, s, s), P(0, s, s)])} fill={c} fillOpacity={0.45} stroke={c} strokeWidth={3} />
      <g stroke={c} strokeWidth={1} opacity={0.6}>{lines}</g>
    </g>
  );
};

/** A 12 m shipping container (pxm px per metre), bottom-centre at (x,y). */
export const Container: React.FC<{ x: number; y: number; pxm: number; c?: string; rot?: number }> = ({ x, y, pxm, c = "#c8562a", rot = 0 }) => {
  const w = 12 * pxm, h = 2.6 * pxm;
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={c} stroke="#5a2a14" strokeWidth={2} />
      {Array.from({ length: 24 }).map((_, i) => <line key={i} x1={x - w / 2 + (i + 0.5) * (w / 24)} y1={y - h + 3} x2={x - w / 2 + (i + 0.5) * (w / 24)} y2={y - 3} stroke="#8a3a1a" strokeWidth={2} />)}
      <rect x={x - w / 2} y={y - h} width={w} height={4} fill="#e8784a" />
    </g>
  );
};

/** Pulsing red stress lines over a front-facing Person (feet x,y, height h): legs + spine. */
export const Stress: React.FC<{ x: number; y: number; h: number; f: number; k?: number }> = ({ x, y, h, f, k = 1 }) => {
  if (k <= 0) return null;
  const p = 0.55 + 0.45 * Math.sin(f * 0.35);
  const w = Math.max(2, h * 0.012);
  return (
    <g opacity={clamp(k) * p}>
      <path d={`M${x - h * 0.045},${y - h * 0.47} L${x - h * 0.05},${y - h * 0.02}`} stroke="#ff3a2a" strokeWidth={w * 2.4} strokeLinecap="round" opacity={0.35} />
      <path d={`M${x + h * 0.045},${y - h * 0.47} L${x + h * 0.05},${y - h * 0.02}`} stroke="#ff3a2a" strokeWidth={w * 2.4} strokeLinecap="round" opacity={0.35} />
      <path d={`M${x - h * 0.045},${y - h * 0.47} L${x - h * 0.05},${y - h * 0.02} M${x + h * 0.045},${y - h * 0.47} L${x + h * 0.05},${y - h * 0.02} M${x},${y - h * 0.8} L${x},${y - h * 0.48}`} stroke="#ff6a4a" strokeWidth={w} strokeLinecap="round" fill="none" />
      {[0.25, 0.45, 0.6, 0.75].map((v, i) => <circle key={i} cx={x + (i % 2 ? 1 : -1) * h * 0.05 * (v < 0.48 ? 1 : 0)} cy={y - h * v} r={w * 2.2} fill="#ffb04a" opacity={0.7} />)}
    </g>
  );
};

/** Wind streaks blowing right; k intensity. */
export const Wind: React.FC<{ f: number; k?: number; y0?: number; y1?: number }> = ({ f, k = 1, y0 = 0, y1 = 1920 }) => {
  if (k <= 0) return null;
  const r = rng(12);
  return <g opacity={clamp(k)}>{Array.from({ length: 50 }).map((_, i) => { const y = y0 + r() * (y1 - y0), sp = 30 + r() * 30, x = ((r() * 1500 + f * sp) % 1700) - 300, l = 80 + r() * 200; return <path key={i} d={`M${x},${y} q${l / 2},${-6 + r() * 12} ${l},0`} stroke="#eaf6ff" strokeWidth={2 + r() * 3} fill="none" opacity={0.25 + r() * 0.4} strokeLinecap="round" />; })}</g>;
};

/** Heat-loss arrows radiating from a body (centre x, feet y, height h). */
export const HeatArrows: React.FC<{ x: number; y: number; h: number; f: number; k?: number; n?: number }> = ({ x, y, h, f, k = 1, n = 12 }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2, u = ((f * 0.03 + i * 0.13) % 1);
        const cx = x + Math.cos(a) * h * (0.32 + u * 0.4), cy = y - h * 0.5 + Math.sin(a) * h * (0.55 + u * 0.4);
        const dx = Math.cos(a) * h * 0.1, dy = Math.sin(a) * h * 0.1;
        return <g key={i} opacity={1 - u}><line x1={cx} y1={cy} x2={cx + dx} y2={cy + dy} stroke="#ff8a3a" strokeWidth={h * 0.02} strokeLinecap="round" /><circle cx={cx + dx} cy={cy + dy} r={h * 0.018} fill="#ffb04a" /></g>;
      })}
    </g>
  );
};

/** Plain label (top-third / bottom band captions). */
export const Cap: React.FC<{ x: number; y: number; text: string; k?: number; c?: string; size?: number; w?: number }> = ({ x, y, text, k = 1, c = "#bfeaff", size = 34, w }) => {
  if (k <= 0) return null;
  const W = w ?? text.length * size * 0.62 + 60;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-W / 2} y={-size * 1.05} width={W} height={size * 1.6} rx={12} fill="rgba(6,12,22,0.78)" stroke={c} strokeWidth={2} />
      <text x={0} y={size * 0.12} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={size} fill={c}>{text}</text>
    </g>
  );
};
