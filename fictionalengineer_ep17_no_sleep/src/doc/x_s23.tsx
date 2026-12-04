// Ep.17 S2/S3 helpers: modern night-city props for the "24-hour world".
// Painterly-flat with glow built from layered translucent shapes (no animated filters).
import React from "react";
import { clamp, rng } from "../kit/common";
import { SERIF, SANS, MONO } from "./palette";

export const NEON = { pink: "#ff4f9a", cyan: "#3fe0ff", amber: "#ffb347", lime: "#9dff6a", violet: "#a27bff", red: "#ff4a4a" };
const lerpC = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const c = (sh: number) => Math.round(((pa >> sh) & 255) * (1 - t) + ((pb >> sh) & 255) * t);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
};
/** sky colours for t in 0..1 : 0 = bright afternoon, 0.5 = dusk, 1 = deep night */
export const skyAt = (t: number): [string, string, string] => {
  const day: [string, string, string] = ["#5a9ad0", "#9cc8e8", "#e8eef0"];
  const dusk: [string, string, string] = ["#2a2f5a", "#b8607a", "#ffb070"];
  const night: [string, string, string] = ["#060a18", "#0f1a36", "#2a2a50"];
  if (t < 0.5) { const k = t / 0.5; return [lerpC(day[0], dusk[0], k), lerpC(day[1], dusk[1], k), lerpC(day[2], dusk[2], k)]; }
  const k = (t - 0.5) / 0.5; return [lerpC(dusk[0], night[0], k), lerpC(dusk[1], night[1], k), lerpC(dusk[2], night[2], k)];
};

/** Full-rect time-lapse sky (x,y,w,h), with sun/moon and stars by t. */
export const LapseSky: React.FC<{ id: string; x?: number; y?: number; w?: number; h?: number; t: number }> = ({ id, x = 0, y = 0, w = 1080, h = 1920, t }) => {
  const [a, b, c] = skyAt(clamp(t));
  const r = rng(5);
  const sunY = y + h * (0.15 + 0.8 * clamp(t * 1.4));
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.6" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      {t < 0.72 ? <g><circle cx={x + w * 0.7} cy={sunY} r={w * 0.16} fill="#fff1c8" opacity={0.25} /><circle cx={x + w * 0.7} cy={sunY} r={w * 0.07} fill="#fff6dc" /></g> : null}
      {t > 0.65 ? <g opacity={clamp((t - 0.65) / 0.3)}>
        {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={x + r() * w} cy={y + r() * h * 0.6} r={0.8 + r() * 1.8} fill="#fff" opacity={0.3 + r() * 0.6} />)}
        <circle cx={x + w * 0.25} cy={y + h * 0.18} r={w * 0.045} fill="#f4f0e2" />
      </g> : null}
    </g>
  );
};

/** Analog wall clock. minutes since midnight (can run fast for time-lapse). */
export const Clock: React.FC<{ x: number; y: number; r?: number; mins: number; dark?: boolean; label?: string }> = ({ x, y, r = 90, mins, dark, label }) => {
  const h = ((mins / 60) % 12) / 12 * 360, m = (mins % 60) / 60 * 360;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 10} fill={dark ? "#1a1d24" : "#2b2f38"} />
      <circle r={r} fill={dark ? "#e8e4da" : "#f4f1e8"} />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-3} y={-r + 8} width={6} height={i % 3 ? 10 : 18} fill="#2b2f38" transform={`rotate(${i * 30})`} />)}
      <rect x={-5} y={-r * 0.5} width={10} height={r * 0.55} rx={4} fill="#1b1d22" transform={`rotate(${h})`} />
      <rect x={-3} y={-r * 0.8} width={6} height={r * 0.85} rx={3} fill="#1b1d22" transform={`rotate(${m})`} />
      <circle r={8} fill="#c94a3a" />
      {label ? <text x={0} y={r + 58} textAnchor="middle" fontFamily={MONO} fontSize={r * 0.42} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">{label}</text> : null}
    </g>
  );
};
export const fmtTime = (mins: number) => {
  const m = ((Math.floor(mins) % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mm = m % 60;
  const ap = h < 12 ? "AM" : "PM"; const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(mm).padStart(2, "0")} ${ap}`;
};
/** Digital clock badge. */
export const Digital: React.FC<{ x: number; y: number; mins: number; s?: number; c?: string }> = ({ x, y, mins, s = 1, c = NEON.cyan }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-190} y={-62} width={380} height={110} rx={16} fill="rgba(6,10,18,0.82)" stroke={c} strokeWidth={3} />
    <text x={0} y={22} textAnchor="middle" fontFamily={MONO} fontSize={64} fill={c}>{fmtTime(mins)}</text>
  </g>
);

/** Soft light pool (static radial gradient defined inline). */
export const Glow: React.FC<{ id: string; x: number; y: number; rx: number; ry?: number; c: string; op?: number }> = ({ id, x, y, rx, ry, c, op = 0.6 }) => (
  <g>
    <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={op} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#${id})`} />
  </g>
);

/** Neon sign (fictional brands): a glowing tube text on a dark board. */
export const NeonSign: React.FC<{ x: number; y: number; text: string; c: string; s?: number; f?: number; flick?: number; vertical?: boolean }> = ({ x, y, text, c, s = 1, f = 0, flick = 0 }) => {
  const on = flick && Math.sin(f * 0.9 + flick * 7) > 0.92 ? 0.35 : 1;
  const w = text.length * 38 + 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={on}>
      <rect x={-w / 2 - 20} y={-60} width={w + 40} height={110} rx={14} fill={c} opacity={0.14} />
      <rect x={-w / 2} y={-44} width={w} height={80} rx={10} fill="#0b0d14" stroke={c} strokeWidth={4} />
      <text x={0} y={14} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={46} letterSpacing={3} fill="none" stroke={c} strokeWidth={10} opacity={0.3}>{text}</text>
      <text x={0} y={14} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={46} letterSpacing={3} fill="#fff" stroke={c} strokeWidth={2}>{text}</text>
    </g>
  );
};

/** Night street facade with lit windows and shopfronts, base y. */
export const NightBlock: React.FC<{ x: number; y: number; w: number; h: number; c?: string; seed?: number; lit?: number }> = ({ x, y, w, h, c = "#1c2030", seed = 1, lit = 0.6 }) => {
  const r = rng(seed);
  const cols = Math.floor(w / 70), rows = Math.floor((h - 220) / 80);
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} fill={c} />
      <rect x={x + w * 0.75} y={y - h} width={w * 0.25} height={h} fill="#000" opacity={0.25} />
      {Array.from({ length: cols * rows }).map((_, i) => {
        const cx = i % cols, cy = Math.floor(i / cols);
        const on = r() < lit;
        return <rect key={i} x={x + 18 + cx * 70} y={y - h + 30 + cy * 80} width={40} height={52} fill={on ? (r() < 0.7 ? "#ffd58a" : "#bfe6ff") : "#2a3044"} opacity={on ? 0.9 : 1} />;
      })}
    </g>
  );
};

/** Traffic light trails across a road at screen y (long exposure). */
export const Trails: React.FC<{ y: number; f: number; n?: number; w?: number }> = ({ y, f, n = 10, w = 1080 }) => {
  const r = rng(9);
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const red = i % 2 === 0; const yy = y + (red ? 0 : 40) + r() * 30; const len = 300 + r() * 500;
        const x0 = ((r() * 2000 + f * (red ? 38 : -42)) % 2200 + 2200) % 2200 - 600;
        return <g key={i}><rect x={x0} y={yy} width={len} height={6} rx={3} fill={red ? "#ff4a3a" : "#fff2c8"} opacity={0.85} /><rect x={x0} y={yy - 6} width={len} height={18} rx={9} fill={red ? "#ff4a3a" : "#fff2c8"} opacity={0.15} /></g>;
      })}
    </g>
  );
};

/** Office desk with a monitor (screen glow), base at desk-top y. */
export const MonitorDesk: React.FC<{ x: number; y: number; s?: number; screen?: string; f?: number; seed?: number }> = ({ x, y, s = 1, screen = "#3fa0d0", f = 0, seed = 1 }) => {
  const r = rng(seed);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-150} rx={260} ry={200} fill={screen} opacity={0.12} />
      <rect x={-150} y={-260} width={300} height={190} rx={10} fill="#14171d" />
      <rect x={-140} y={-250} width={280} height={170} rx={6} fill={screen} />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-120} y={-232 + i * 24} width={60 + ((r() * 180 + f * (i + 1) * 2) % 180)} height={9} rx={3} fill="#fff" opacity={0.55} />)}
      <rect x={-12} y={-70} width={24} height={50} fill="#2a2e36" />
      <rect x={-70} y={-24} width={140} height={14} rx={6} fill="#2a2e36" />
      <rect x={-320} y={-10} width={640} height={26} fill="#3a3f4a" />
      <rect x={-320} y={-10} width={640} height={5} fill="#5a606c" />
      <rect x={-300} y={16} width={30} height={260} fill="#2a2e36" /><rect x={270} y={16} width={30} height={260} fill="#2a2e36" />
      <rect x={-150} y={-40} width={170} height={24} rx={4} fill="#20242c" />
    </g>
  );
};

/** Treadmill (side view), base y, belt scroll by f. */
export const Treadmill: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-260,-20 L240,-40 L250,0 L-260,0 Z" fill="#2a2e36" />
    <rect x={-250} y={-46} width={490} height={16} rx={8} fill="#14161b" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-240 + ((i * 42 - f * 12) % 480 + 480) % 480} y={-44} width={4} height={12} fill="#3a3f4a" />)}
    <path d="M200,-40 L240,-380 L270,-380 L236,-36 Z" fill="#3a3f4a" />
    <rect x={150} y={-420} width={170} height={60} rx={10} fill="#1b1e24" />
    <rect x={160} y={-410} width={150} height={40} rx={6} fill="#3fe0ff" opacity={0.8} />
  </g>
);

/** Factory interior: conveyor + articulated robot arms + sparks, base y. */
export const Factory: React.FC<{ f: number; y?: number }> = ({ f, y = 1300 }) => {
  const arm = (x: number, ph: number, c: string) => {
    const a1 = -60 + Math.sin(f * 0.12 + ph) * 25, a2 = 70 + Math.sin(f * 0.12 + ph + 1) * 30;
    const r1 = (a1 * Math.PI) / 180, r2 = ((a1 + a2) * Math.PI) / 180;
    const ex = x + Math.cos(r1) * 260, ey = y - 140 + Math.sin(r1) * 260;
    const hx = ex + Math.cos(r2) * 220, hy = ey + Math.sin(r2) * 220;
    const spark = Math.sin(f * 0.12 + ph + 1) > 0.6;
    return (
      <g key={x}>
        <rect x={x - 70} y={y - 140} width={140} height={140} rx={12} fill="#2a2e36" />
        <path d={`M${x},${y - 140} L${ex},${ey} L${hx},${hy}`} stroke={c} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M${x},${y - 140} L${ex},${ey} L${hx},${hy}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.25} />
        <circle cx={x} cy={y - 140} r={34} fill="#1b1e24" /><circle cx={ex} cy={ey} r={28} fill="#1b1e24" />
        {spark ? <g>{Array.from({ length: 8 }).map((_, k) => <path key={k} d={`M${hx},${hy} l${Math.cos(k + f) * 50},${Math.sin(k * 1.7 + f) * 50}`} stroke="#ffd27a" strokeWidth={4} />)}<circle cx={hx} cy={hy} r={40} fill="#ffd27a" opacity={0.35} /></g> : null}
      </g>
    );
  };
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#151a22" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-100 + i * 240},300 L${80 + i * 240},120`} stroke="#2a3140" strokeWidth={16} />)}
      <rect x={0} y={280} width={1080} height={20} fill="#2a3140" />
      {Array.from({ length: 5 }).map((_, i) => <g key={i}><rect x={60 + i * 220} y={300} width={100} height={20} fill="#fff4d8" opacity={0.9} /><path d={`M${60 + i * 220},320 L${-40 + i * 220},${y} L${260 + i * 220},${y} L${160 + i * 220},320 Z`} fill="#fff4d8" opacity={0.06} /></g>)}
      <rect x={0} y={y} width={1080} height={1920 - y} fill="#1e232c" />
      <rect x={0} y={y - 90} width={1080} height={50} fill="#3a404c" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={((i * 160 + f * 6) % 1280) - 140} y={y - 150} width={110} height={60} rx={6} fill="#c9d4dc" />)}
      {arm(250, 0, "#e8a030")}{arm(780, 2, "#e8a030")}
    </g>
  );
};

/** 24h dial ring (centre x,y), rotating; hours labelled 0–23. */
export const Dial24: React.FC<{ x: number; y: number; r: number; rot: number; op?: number }> = ({ x, y, r, rot, op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <circle r={r} fill="none" stroke={NEON.cyan} strokeWidth={3} opacity={0.7} />
    <circle r={r * 0.86} fill="none" stroke={NEON.cyan} strokeWidth={1.5} opacity={0.4} />
    <g transform={`rotate(${rot})`}>
      {Array.from({ length: 24 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 15})`}>
          <rect x={-2} y={-r} width={4} height={i % 6 ? 16 : 30} fill={NEON.cyan} />
          <text x={0} y={-r * 0.9} textAnchor="middle" fontFamily={MONO} fontSize={r * 0.07} fill="#dff8ff">{String(i).padStart(2, "0")}</text>
        </g>
      ))}
    </g>
    <path d={`M0,${-r - 30} l-16,-30 h32 Z`} fill={NEON.amber} />
  </g>
);

/** Restaurant interior: warm pendant lights, tables of diners (diners are drawn by caller). */
export const RestaurantBG: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect width={1080} height={1920} fill="#2a1a14" />
    <rect x={0} y={0} width={1080} height={900} fill="#3a2418" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 130} y={0} width={60} height={900} fill="#442a1c" />)}
    <rect x={60} y={260} width={420} height={380} rx={10} fill="#0e1424" />
    <rect x={600} y={260} width={420} height={380} rx={10} fill="#0e1424" />
    {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={80 + (i * 73) % 940} cy={300 + ((i * 131) % 320)} r={4} fill="#ffd58a" opacity={0.8} />)}
    <rect x={0} y={900} width={1080} height={1020} fill="#4a2c1c" />
    {[200, 540, 880].map((x, i) => <g key={i}>
      <path d={`M${x},0 V${220 + i * 20}`} stroke="#111" strokeWidth={4} />
      <path d={`M${x - 60},${220 + i * 20} h120 l-30,-50 h-60 Z`} fill="#1b1410" />
      <ellipse cx={x} cy={260 + i * 20} rx={300} ry={260} fill="#ffb347" opacity={0.12 + 0.01 * Math.sin(f * 0.2 + i)} />
      <ellipse cx={x} cy={232 + i * 20} rx={40} ry={14} fill="#ffe0a0" />
    </g>)}
  </g>
);
export const Table: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={220} ry={46} fill="#e8dcc8" />
    <ellipse cx={0} cy={-6} rx={220} ry={42} fill="#f4ecdc" />
    {[-120, 0, 120].map((dx) => <g key={dx}><ellipse cx={dx} cy={-10} rx={38} ry={10} fill="#fff" /><rect x={dx + 44} y={-60} width={10} height={50} fill="#c9e4f0" opacity={0.7} /></g>)}
    <circle cx={30} cy={-24} r={10} fill="#ffcf6a" /><ellipse cx={30} cy={-24} rx={50} ry={26} fill="#ffcf6a" opacity={0.2} />
    <rect x={-14} y={30} width={28} height={300} fill="#2a1a14" />
  </g>
);

/** Cinema: big glowing screen and rows of heads (silhouettes) from behind. */
export const Cinema: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(4);
  return (
    <g>
      <rect width={1080} height={1920} fill="#07080c" />
      <path d="M60,260 L1020,260 L980,860 L100,860 Z" fill="#cfe4ff" opacity={0.9} />
      <path d="M60,260 L1020,260 L980,860 L100,860 Z" fill={`hsl(${(f * 2) % 360},60%,55%)`} opacity={0.35} />
      <g>
        <path d="M100,860 L240,620 L360,720 L520,520 L700,760 L820,640 L980,860 Z" fill="#1a2a4a" opacity={0.85} />
        <circle cx={760} cy={420} r={70} fill="#ffe6a8" opacity={0.9} />
        <g transform={`translate(${260 + (f * 4) % 500} ${380 + Math.sin(f * 0.1) * 20})`}><path d="M-60,0 L40,-14 L70,0 L40,14 Z" fill="#e8eef4" /><path d="M-20,0 l-30,-34 h18 l32,30 Z M-20,0 l-30,34 h18 l32,-30 Z" fill="#c9d4dc" /></g>
      </g>
      <path d="M540,40 L60,260 L1020,260 Z" fill="#cfe4ff" opacity={0.05} />
      <path d="M520,1900 L60,860 L980,860 Z" fill="#cfe4ff" opacity={0.08} />
      {Array.from({ length: 6 }).map((_, row) => (
        <g key={row}>
          <rect x={0} y={1000 + row * 150} width={1080} height={120} fill="#3a1218" />
          {Array.from({ length: 9 + row }).map((__, i) => {
            const cx = 40 + (i + 0.5) * (1000 / (9 + row)) + (r() - 0.5) * 20, cy = 990 + row * 150, rr = 34 + row * 4;
            return <g key={i}><ellipse cx={cx} cy={cy + rr} rx={rr * 1.4} ry={rr * 0.8} fill="#111" /><circle cx={cx} cy={cy} r={rr} fill={r() < 0.3 ? "#2a1a12" : "#14100e"} /><path d={`M${cx - rr * 0.8},${cy - rr * 0.4} a${rr},${rr} 0 0 1 ${rr * 1.6},0`} fill="none" stroke="#cfe4ff" strokeWidth={3} opacity={0.25} /></g>;
          })}
        </g>
      ))}
    </g>
  );
};

/** Stadium at night: floodlight towers, pitch, crowd stands, scoreboard clock. */
export const Stadium: React.FC<{ f: number; mins: number }> = ({ f, mins }) => {
  const r = rng(12);
  return (
    <g>
      <rect width={1080} height={1920} fill="#05070d" />
      {[120, 960].map((x, i) => <g key={i}>
        <rect x={x - 10} y={180} width={20} height={700} fill="#2a2e36" />
        <rect x={x - 90} y={140} width={180} height={80} rx={8} fill="#f4f8ff" />
        <path d={`M${x},220 L${x + (i ? -900 : 900)},1500 L${x + (i ? -400 : 400)},1500 Z`} fill="#eaf2ff" opacity={0.07} />
        <ellipse cx={x} cy={180} rx={220} ry={120} fill="#eaf2ff" opacity={0.18} />
      </g>)}
      <path d="M0,760 Q540,640 1080,760 L1080,1050 L0,1050 Z" fill="#1c2030" />
      {Array.from({ length: 260 }).map((_, i) => <circle key={i} cx={r() * 1080} cy={720 + r() * 320} r={5} fill={["#c94a3a", "#e8e2d6", "#2f5a9a", "#d9a23a"][i % 4]} opacity={0.75 + 0.25 * Math.sin(f * 0.3 + i)} />)}
      <path d="M-200,1960 L280,1040 L800,1040 L1280,1960 Z" fill="#2f7a3a" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${280 + i * 104},1040 L${-200 + i * 296},1960`} stroke="#367f40" strokeWidth={60} opacity={i % 2 ? 0 : 0.6} />)}
      <path d="M280,1040 L800,1040 L1280,1960 L-200,1960 Z" fill="none" stroke="#e8f2e8" strokeWidth={6} />
      <ellipse cx={540} cy={1380} rx={150} ry={70} fill="none" stroke="#e8f2e8" strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => {
        const px = 360 + ((i * 97 + Math.sin(f * 0.05 + i) * 60) % 380), py = 1120 + ((i * 53) % 300);
        const k = 0.5 + (py - 1040) / 900;
        return <g key={i} transform={`translate(${px + (px - 540) * (k - 1)} ${py}) scale(${k})`}><ellipse cx={0} cy={2} rx={14} ry={4} fill="#000" opacity={0.3} /><rect x={-7} y={-34} width={14} height={34} rx={5} fill={i % 2 ? "#e8e2d6" : "#c94a3a"} /><circle cx={0} cy={-42} r={7} fill="#8a5a3a" /></g>;
      })}
      <circle cx={540 + Math.sin(f * 0.07) * 120} cy={1300 + Math.cos(f * 0.05) * 60} r={7} fill="#fff" />
      <rect x={300} y={330} width={480} height={220} rx={14} fill="#0b0d14" stroke="#ffb347" strokeWidth={4} />
      <text x={540} y={392} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={34} letterSpacing={4} fill="#ffb347">NIGHT LEAGUE</text>
      <text x={540} y={470} textAnchor="middle" fontFamily={MONO} fontSize={70} fill="#fff">2 – 1</text>
      <text x={540} y={530} textAnchor="middle" fontFamily={MONO} fontSize={34} fill={NEON.cyan}>{fmtTime(mins)}</text>
    </g>
  );
};

/** Elevated metro train crossing at night. */
export const Metro: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((c) => <g key={c} transform={`translate(${c * 520} 0)`}>
      <path d="M0,-180 H480 Q510,-180 510,-150 V-20 H0 Z" fill="#dfe6ea" />
      <rect x={0} y={-74} width={510} height={14} fill={NEON.cyan} />
      {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={20 + i * 80} y={-160} width={60} height={70} rx={6} fill="#ffe7a8" /><circle cx={50 + i * 80} cy={-138} r={10} fill="#3a2a20" opacity={0.6} /></g>)}
      <ellipse cx={255} cy={-120} rx={320} ry={120} fill="#ffe7a8" opacity={0.08} />
    </g>)}
    <path d="M1540,-170 Q1600,-160 1610,-60 L1610,-20 H1530 V-180 Z" fill="#dfe6ea" />
    <circle cx={1595} cy={-50} r={12} fill="#fff8d8" />
  </g>
);

/** Big headline text with a dark plate (top-third on-screen text). */
export const Headline: React.FC<{ text: string; k: number; y?: number; size?: number; c?: string; sub?: string }> = ({ text, k, y = 300, size = 92, c = "#ffffff", sub }) => {
  if (k <= 0) return null;
  const lines = text.split("\n");
  return (
    <g opacity={clamp(k)} transform={`translate(540 ${y + (1 - clamp(k)) * 30})`}>
      <rect x={-500} y={-size - 30} width={1000} height={lines.length * size * 1.05 + 60 + (sub ? 50 : 0)} rx={18} fill="rgba(4,6,12,0.62)" />
      {lines.map((l, i) => <text key={i} x={0} y={i * size * 1.05} textAnchor="middle" fontFamily={SERIF} fontSize={size} fill={c} letterSpacing={2}>{l}</text>)}
      {sub ? <text x={0} y={(lines.length - 1) * size * 1.05 + 56} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill={NEON.cyan}>{sub}</text> : null}
    </g>
  );
};
