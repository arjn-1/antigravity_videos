// Helpers for Ep37 S2/S3: Kai side-walker (adapted from the ep35 Walker), frozen driver, mall, fountain, hoop, square objects,
// Memphis mini-city and whiteboard strokes with a following marker pen.
import React from "react";
import { CelProfile, LOOK } from "./cel";
import { hash, lerp, clamp } from "../styles/ep37/kit";
import { MM, WB } from "../styles/ep37/time";

const INK = "#141820";
const seg = (x0: number, y0: number, a: number, len: number) => [x0 + Math.sin(a) * len, y0 + Math.cos(a) * len] as const;

// Kai walking in profile. phase = walk cycle (radians). Feet at (x,y), height h.
export const KaiWalker: React.FC<{ x: number; y: number; h?: number; phase?: number; dir?: 1 | -1; stride?: number; reach?: number; f: number; expr?: any; look?: [number, number]; id: string; headTilt?: number }> = (p) => {
  const H = p.h ?? 520, s = H / 1800, dir = p.dir ?? 1, ph = p.phase ?? 0, st = p.stride ?? 1;
  const L = LOOK.kai;
  const coat = L.jacket, coatS = L.jacketS, legs = "#3a3c42", shoe = "#f1f1ee", skin = L.skin;
  const leg = (off: number) => {
    const a = Math.sin(ph + off) * 0.45 * st;
    const knee = Math.max(0, -Math.cos(ph + off)) * 0.6 * st + 0.05;
    const [kx, ky] = seg(0, -900, a, 440);
    const [fx, fy] = seg(kx, ky, a - knee, 430);
    return { d: `M0,-900 L${kx.toFixed(1)},${ky.toFixed(1)} L${fx.toFixed(1)},${Math.min(-30, fy).toFixed(1)}`, foot: [fx, Math.min(-30, fy)] as const };
  };
  const arm = (off: number, reach = 0) => {
    const a = -Math.sin(ph + off) * 0.4 * st - reach * 1.4;
    const [ex, ey] = seg(0, -1420, a, 300);
    const [hx, hy] = seg(ex, ey, a - 0.25 - reach * 0.2, 280);
    return { d: `M0,-1420 L${ex.toFixed(1)},${ey.toFixed(1)} L${hx.toFixed(1)},${hy.toFixed(1)}`, hand: [hx, hy] as const };
  };
  const bob = Math.abs(Math.sin(ph)) * 18 * st;
  const L1 = leg(0), L2 = leg(Math.PI);
  const A1 = arm(Math.PI, p.reach ?? 0), A2 = arm(0);
  const limb = (d: string, w: number, c: string) => (
    <g><path d={d} fill="none" stroke={INK} strokeWidth={w + 16} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></g>
  );
  const footEl = (q: readonly [number, number]) => (
    <g><ellipse cx={q[0] + 50} cy={q[1] + 10} rx={95} ry={42} fill={shoe} stroke={INK} strokeWidth={12} /><path d={`M${q[0] - 40},${q[1] + 40} H${q[0] + 140}`} stroke="#111" strokeWidth={16} strokeLinecap="round" /></g>
  );
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${dir * s} ${s})`}>
      <ellipse cx={0} cy={0} rx={330} ry={50} fill="#000" opacity={0.3} />
      <g transform={`translate(0 ${-bob})`}>
        {limb(L2.d, 150, "#2c2e33")}{footEl(L2.foot)}
        {limb(A2.d, 120, coatS)}
        <path d="M-170,-1460 C-200,-1300 -190,-1050 -170,-880 L170,-880 C190,-1050 200,-1300 170,-1460 Q0,-1520 -170,-1460 Z" fill={coat} stroke={INK} strokeWidth={14} />
        <path d="M-180,-930 H180 L176,-870 H-176 Z" fill={coatS} stroke={INK} strokeWidth={8} />
        <path d="M60,-1470 L120,-930 L170,-930 C190,-1050 200,-1300 170,-1460 Z" fill={coatS} opacity={0.5} />
        <path d="M40,-1470 L60,-1200 L100,-1460 Z" fill={L.tee} stroke={INK} strokeWidth={8} />
        {limb(L1.d, 150, legs)}{footEl(L1.foot)}
        {limb(A1.d, 120, coat)}
        <circle cx={A1.hand[0]} cy={A1.hand[1]} r={60} fill={skin} stroke={INK} strokeWidth={10} />
        <rect x={A1.hand[0] - 40} y={A1.hand[1] - 100} width={80} height={34} rx={8} fill="#0d0e11" stroke="#3a3d44" strokeWidth={5} transform={`rotate(${-((p.reach ?? 0) * 60)} ${A1.hand[0]} ${A1.hand[1]})`} />
        <g transform={`translate(-10 -1620) scale(1.05) rotate(${p.headTilt ?? 0})`}>
          <clipPath id={`wk-${p.id}`}><rect x={-260} y={-320} width={520} height={460} /></clipPath>
          <g clipPath={`url(#wk-${p.id})`}><CelProfile who="kai" f={p.f} x={0} y={0} s={1} expr={p.expr} look={p.look} id={p.id} /></g>
        </g>
      </g>
    </g>
  );
};

// Frozen driver silhouette inside the Car window (Car local frame: facing right, window between x -134..148, y -200..-124)
export const Driver: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <clipPath id={`drv${Math.round(x)}`}><path d="M-80,-180 C-54,-200 50,-200 88,-182 L148,-124 L-134,-124 Z" /></clipPath>
    <g clipPath={`url(#drv${Math.round(x)})`}>
      <path d="M-40,-124 L-36,-150 C-34,-166 10,-168 16,-150 L22,-124 Z" fill="#2c2f38" />
      <ellipse cx={-10} cy={-168} rx={20} ry={24} fill="#b98463" />
      <path d="M-30,-176 C-30,-200 14,-200 12,-172 C2,-184 -18,-186 -30,-176 Z" fill="#1d140e" />
      <path d="M12,-140 L60,-150" stroke="#b98463" strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={66} cy={-146} rx={6} ry={20} fill="none" stroke="#0d0f12" strokeWidth={6} />
    </g>
    <path d="M-80,-180 C-54,-200 50,-200 88,-182 L148,-124 L-134,-124 Z" fill="#9fc3e6" opacity={0.12} />
  </g>
);

// Interior mall: floors, shop fronts, escalator. Static.
export const Mall: React.FC<{ px?: number }> = ({ px = 0 }) => (
  <g>
    <defs>
      <linearGradient id="mall-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2230" /><stop offset="1" stopColor="#4a3a3a" /></linearGradient>
      <radialGradient id="mall-light" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff0cf" stopOpacity={0.5} /><stop offset="1" stopColor="#fff0cf" stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#mall-bg)" />
    <g transform={`translate(${px} 0)`}>
      {/* skylight */}
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-200 + i * 180},0 L${-140 + i * 180},180`} stroke="#6a7fa8" strokeWidth={6} opacity={0.5} />)}
      <rect x={-300} y={0} width={1800} height={180} fill="#9fb8e0" opacity={0.18} />
      {[420, 860, 1300].map((y, k) => (
        <g key={k}>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i} transform={`translate(${-260 + i * 300} ${y - 300})`}>
              <rect width={270} height={290} fill="#1c1820" />
              <rect x={12} y={60} width={246} height={220} fill={["#ffd9a0", "#bfe4ff", "#ffb9c9", "#d9f2c0"][(i + k) % 4]} opacity={0.55} />
              <rect x={0} y={10} width={270} height={40} fill={["#c0392b", "#1f6f8b", "#d9a441", "#6a4c8c"][(i + k * 2) % 4]} />
              <text x={135} y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={22} fill="#fff">{["CAFÉ", "SHOES", "BOOKS", "TECH", "GIFTS", "MUSIC"][(i + k) % 6]}</text>
            </g>
          ))}
          <rect x={-300} y={y} width={1800} height={26} fill="#8a7a6a" />
          <rect x={-300} y={y - 70} width={1800} height={8} fill="#cfd8e4" opacity={0.6} />
          {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-300 + i * 60} y={y - 70} width={4} height={70} fill="#cfd8e4" opacity={0.5} />)}
          {[0, 1, 2].map((i) => <ellipse key={i} cx={100 + i * 440} cy={y - 360} rx={220} ry={120} fill="url(#mall-light)" />)}
        </g>
      ))}
      <rect x={-300} y={1326} width={1800} height={600} fill="#5a4a44" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-300 + i * 170},1326 L${-700 + i * 260},1920`} stroke="#6a5a52" strokeWidth={4} />)}
    </g>
  </g>
);
// Escalator band from (x0,y0) to (x1,y1)
export const Escalator: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => (
  <g>
    <path d={`M${x0},${y0} L${x1},${y1} L${x1},${y1 + 90} L${x0},${y0 + 90} Z`} fill="#3a3f48" stroke="#111" strokeWidth={4} />
    {Array.from({ length: 16 }, (_, i) => { const t = i / 16; const x = lerp(x0, x1, t), y = lerp(y0, y1, t); return <path key={i} d={`M${x},${y + 10} l40,0`} stroke="#9aa3b0" strokeWidth={4} />; })}
    <path d={`M${x0},${y0 - 60} L${x1},${y1 - 60}`} stroke="#111" strokeWidth={14} strokeLinecap="round" />
    <path d={`M${x0},${y0 - 60} L${x1},${y1 - 60} L${x1},${y1} L${x0},${y0} Z`} fill="#bfe4ff" opacity={0.15} />
  </g>
);

// Frozen fountain: water arcs as frozen bead chains + glints.
export const Fountain: React.FC<{ cx: number; cy: number; s?: number; f: number; touch?: (x: number, y: number) => [number, number] }> = ({ cx, cy, s = 1, f, touch }) => {
  const arcs = [-1, -0.5, 0, 0.5, 1];
  return (
    <g>
      <ellipse cx={cx} cy={cy + 40 * s} rx={420 * s} ry={70 * s} fill="#2b3a4d" stroke="#8aa0b8" strokeWidth={6} />
      <ellipse cx={cx} cy={cy + 30 * s} rx={380 * s} ry={54 * s} fill="#3f6f9a" opacity={0.7} />
      <rect x={cx - 30 * s} y={cy - 160 * s} width={60 * s} height={190 * s} fill="#8aa0b8" />
      <ellipse cx={cx} cy={cy - 160 * s} rx={110 * s} ry={22 * s} fill="#a7b8cc" />
      {arcs.map((a, k) => Array.from({ length: 26 }, (_, i) => {
        const t = i / 25;
        let x = cx + a * 360 * s * t, y = cy - 170 * s - (Math.sin(Math.PI * t) * (a === 0 ? 420 : 300) * s) + t * 200 * s;
        if (a === 0) { x = cx + (hash(i) - 0.5) * 30 * s; y = cy - 170 * s - t * 480 * s; }
        if (touch) { const d = touch(x, y); x += d[0]; y += d[1]; }
        const r = (5 + hash(i * 3 + k) * 5) * s;
        const tw = 0.5 + 0.5 * Math.sin(f * 0.2 + i + k * 3);
        return <g key={`${k}-${i}`}><ellipse cx={x} cy={y} rx={r} ry={r * 1.25} fill="#d8efff" opacity={0.85} /><circle cx={x - r * 0.3} cy={y - r * 0.4} r={r * 0.35} fill="#fff" opacity={0.6 + 0.4 * tw} /></g>;
      }))}
    </g>
  );
};

// Basketball hoop + court lines (side view)
export const Hoop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={0} width={20} height={720} fill="#2a2f38" />
    <rect x={-150} y={-120} width={180} height={130} fill="#eef2f6" stroke="#c0392b" strokeWidth={8} />
    <rect x={-100} y={-60} width={80} height={60} fill="none" stroke="#c0392b" strokeWidth={6} />
    <ellipse cx={-180} cy={0} rx={60} ry={12} fill="none" stroke="#ff6a2a" strokeWidth={8} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-230 + i * 20},4 L${-210 + i * 12},70`} stroke="#eef2f6" strokeWidth={3} />)}
  </g>
);
export const Ball: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 46, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} fill="#e8722a" stroke="#3a1a08" strokeWidth={4} />
    <path d={`M${-r},0 H${r} M0,${-r} V${r} M${-r * 0.7},${-r * 0.7} Q0,0 ${-r * 0.7},${r * 0.7} M${r * 0.7},${-r * 0.7} Q0,0 ${r * 0.7},${r * 0.7}`} stroke="#3a1a08" strokeWidth={3} fill="none" />
    <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.22} ry={r * 0.14} fill="#fff" opacity={0.35} />
  </g>
);

// Suspended square objects
export const Balloon: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,60 C-4,90 6,120 0,160" stroke="#ddd" strokeWidth={2} fill="none" />
    <ellipse cx={0} cy={0} rx={44} ry={56} fill={c} />
    <ellipse cx={-14} cy={-20} rx={10} ry={16} fill="#fff" opacity={0.45} />
    <path d="M-6,56 L6,56 L0,64 Z" fill={c} />
  </g>
);
export const Leaf: React.FC<{ x: number; y: number; r: number; c: string }> = ({ x, y, r, c }) => (
  <path d="M0,-18 Q14,-4 0,18 Q-14,-4 0,-18 Z M0,-18 V18" transform={`translate(${x} ${y}) rotate(${r})`} fill={c} stroke="#5a3a1a" strokeWidth={1.5} />
);
export const Sheet: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) skewX(14)`}><rect x={-34} y={-44} width={68} height={88} fill="#f4f1ea" stroke="#aaa" strokeWidth={2} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-24,${-28 + i * 16} H24`} stroke="#bbb" strokeWidth={2} />)}</g>
);

// Polyline helpers for the whiteboard: stroke reveal + pen point at the head
export type PL = [number, number][];
const plLen = (p: PL) => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
export const plAt = (p: PL, u: number): [number, number] => {
  const L = plLen(p) * clamp(u);
  let acc = 0;
  for (let i = 1; i < p.length; i++) {
    const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (acc + d >= L) { const t = (L - acc) / (d || 1); return [lerp(p[i - 1][0], p[i][0], t), lerp(p[i - 1][1], p[i][1], t)]; }
    acc += d;
  }
  return p[p.length - 1];
};
export const plD = (p: PL) => p.map((q, i) => `${i ? "L" : "M"}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
export const circlePL = (cx: number, cy: number, r: number, n = 48, a0 = -Math.PI / 2): PL => Array.from({ length: n + 1 }, (_, i) => [cx + Math.cos(a0 + (i / n) * Math.PI * 2) * r, cy + Math.sin(a0 + (i / n) * Math.PI * 2) * r]);
export { MM, WB };
