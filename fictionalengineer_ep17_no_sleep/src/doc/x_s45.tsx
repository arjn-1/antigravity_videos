// Ep.17 S4/S5 helper props: night street with fictional neon billboards, glowing screens,
// notification bubbles, a giant clock, a week calendar, a dinner table, a window, and a
// stylised side-view human brain with neural pathways.
import React from "react";
import { D, SANS, SERIF } from "./palette";
import { rng, clamp, ease } from "../kit/common";

export const NeonDefs: React.FC = () => (
  <>
    <radialGradient id="x45-glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#fff" stopOpacity={0.55} /><stop offset="1" stopColor="#fff" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="x45-screen" cx="0.5" cy="0.5" r="0.6">
      <stop offset="0" stopColor="#8fd8ff" stopOpacity={0.5} /><stop offset="1" stopColor="#8fd8ff" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="x45-night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#05060d" /><stop offset="0.6" stopColor="#141029" /><stop offset="1" stopColor="#2a1838" />
    </linearGradient>
    <linearGradient id="x45-street" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#1c1a24" /><stop offset="1" stopColor="#0a0a10" />
    </linearGradient>
    <linearGradient id="x45-room" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#0c1018" /><stop offset="1" stopColor="#1a1f2a" />
    </linearGradient>
    <linearGradient id="x45-dawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2a3550" /><stop offset="0.55" stopColor="#c98a5a" /><stop offset="1" stopColor="#f2c98a" />
    </linearGradient>
    <radialGradient id="x45-brainbg" cx="0.5" cy="0.45" r="0.6">
      <stop offset="0" stopColor="#14233a" /><stop offset="1" stopColor="#04070d" />
    </radialGradient>
  </>
);

/** Neon billboard (fictional brand). Centre-top at (x,y). */
export const Billboard: React.FC<{ x: number; y: number; w: number; h: number; c: string; text: string; sub?: string; f: number; flick?: number }> = ({ x, y, w, h, c, text, sub, f, flick = 0 }) => {
  const on = 0.85 + 0.15 * Math.sin(f * 0.3 + flick * 7);
  return (
    <g>
      <ellipse cx={x} cy={y + h / 2} rx={w * 0.9} ry={h * 1.1} fill={c} opacity={0.18 * on} />
      <rect x={x - w / 2} y={y} width={w} height={h} rx={10} fill="#0b0b12" stroke={c} strokeWidth={6} opacity={on} />
      <rect x={x - w / 2 + 12} y={y + 12} width={w - 24} height={h - 24} rx={6} fill={c} opacity={0.22 * on} />
      <text x={x} y={y + h * (sub ? 0.52 : 0.62)} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={Math.min(h * 0.36, w / text.length * 1.5)} fill="#fff" stroke={c} strokeWidth={3} paintOrder="stroke" opacity={on}>{text}</text>
      {sub ? <text x={x} y={y + h * 0.8} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={h * 0.13} letterSpacing={4} fill={c} opacity={on}>{sub}</text> : null}
    </g>
  );
};

/** Night street block: towers with lit windows. Base y. */
export const NightTowers: React.FC<{ y: number; seed?: number; s?: number; f?: number; x0?: number; x1?: number; dim?: number }> = ({ y, seed = 3, s = 1, f = 0, x0 = -400, x1 = 1500, dim = 1 }) => {
  const r = rng(seed);
  const items: React.ReactNode[] = [];
  let x = x0;
  while (x < x1) {
    const w = (140 + r() * 160) * s, h = (500 + r() * 900) * s;
    const col = ["#1a1d2c", "#20182a", "#151c26", "#241f30"][Math.floor(r() * 4)];
    const wins: React.ReactNode[] = [];
    for (let yy = y - h + 30; yy < y - 40; yy += 34 * s) for (let xx = x + 14; xx < x + w - 24; xx += 30 * s) {
      const v = r();
      if (v < 0.62 * dim) wins.push(<rect key={`${xx}-${yy}`} x={xx} y={yy} width={16 * s} height={18 * s} fill={v < 0.15 ? "#9fd8ff" : "#ffd98a"} opacity={0.55 + 0.4 * Math.sin(f * 0.02 + xx + yy) * (v < 0.05 ? 1 : 0)} />);
    }
    items.push(<g key={x}><rect x={x} y={y - h} width={w} height={h} fill={col} />{wins}</g>);
    x += w + 8 * s;
  }
  return <g>{items}</g>;
};

/** Glowing monitor (x,y = centre). */
export const Screen: React.FC<{ x: number; y: number; w: number; h: number; f: number; seed?: number; c?: string; stand?: boolean }> = ({ x, y, w, h, f, seed = 1, c = "#5ec8ff", stand = true }) => {
  const r = rng(seed);
  return (
    <g>
      <ellipse cx={x} cy={y} rx={w * 1.1} ry={h * 1.1} fill="url(#x45-screen)" opacity={0.6} />
      {stand ? <path d={`M${x - 20},${y + h / 2} h40 l10,${h * 0.35} h-60 Z`} fill="#22262e" /> : null}
      <rect x={x - w / 2 - 8} y={y - h / 2 - 8} width={w + 16} height={h + 16} rx={8} fill="#15181f" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={4} fill="#0c1a2a" />
      {Array.from({ length: 7 }).map((_, i) => {
        const ww = (0.3 + r() * 0.6) * w;
        const yy = y - h / 2 + 18 + ((i * h) / 7 + f * 0.6 * (1 + seed * 0.2)) % (h - 30);
        return <rect key={i} x={x - w / 2 + 14} y={yy} width={ww - 28} height={8} rx={3} fill={i % 3 === 0 ? c : "#7a8fa8"} opacity={0.75} />;
      })}
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={4} fill="none" stroke={c} strokeOpacity={0.35} strokeWidth={2} />
    </g>
  );
};

/** Phone-style notification bubble. k = pop progress 0..1. */
export const Notif: React.FC<{ x: number; y: number; w?: number; title: string; sub?: string; k: number; c?: string }> = ({ x, y, w = 560, title, sub, k, c = "#e84a5f" }) => {
  if (k <= 0) return null;
  const s = 0.8 + 0.2 * ease(clamp(k));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={clamp(k * 2)}>
      <rect x={-w / 2 + 4} y={8} width={w} height={110} rx={26} fill="#000" opacity={0.35} />
      <rect x={-w / 2} y={0} width={w} height={110} rx={26} fill="rgba(245,246,250,0.94)" />
      <rect x={-w / 2 + 20} y={22} width={66} height={66} rx={16} fill={c} />
      <text x={-w / 2 + 53} y={68} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill="#fff">!</text>
      <text x={-w / 2 + 106} y={50} fontFamily={SANS} fontWeight={800} fontSize={30} fill="#111">{title}</text>
      {sub ? <text x={-w / 2 + 106} y={88} fontFamily={SANS} fontWeight={500} fontSize={24} fill="#555">{sub}</text> : null}
    </g>
  );
};

/** Giant clock face; hands spin with `spin` (hours). */
export const BigClock: React.FC<{ x: number; y: number; r: number; spin: number; c?: string }> = ({ x, y, r, spin, c = "#f2ecd8" }) => {
  const hA = (spin % 12) * 30, mA = (spin % 1) * 360;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.08} fill="#111318" />
      <circle r={r} fill="#1d2129" stroke={c} strokeWidth={r * 0.03} />
      {Array.from({ length: 60 }).map((_, i) => {
        const a = (i * 6 * Math.PI) / 180, l = i % 5 === 0 ? r * 0.12 : r * 0.05;
        return <line key={i} x1={Math.sin(a) * (r * 0.92)} y1={-Math.cos(a) * (r * 0.92)} x2={Math.sin(a) * (r * 0.92 - l)} y2={-Math.cos(a) * (r * 0.92 - l)} stroke={c} strokeWidth={i % 5 === 0 ? r * 0.025 : r * 0.01} />;
      })}
      {[12, 3, 6, 9].map((n, i) => <text key={n} x={Math.sin((i * Math.PI) / 2) * r * 0.66} y={-Math.cos((i * Math.PI) / 2) * r * 0.66 + r * 0.07} textAnchor="middle" fontFamily={SERIF} fontSize={r * 0.2} fill={c}>{n}</text>)}
      <line x1={0} y1={0} x2={Math.sin((hA * Math.PI) / 180) * r * 0.5} y2={-Math.cos((hA * Math.PI) / 180) * r * 0.5} stroke={c} strokeWidth={r * 0.05} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin((mA * Math.PI) / 180) * r * 0.8} y2={-Math.cos((mA * Math.PI) / 180) * r * 0.8} stroke="#e84a5f" strokeWidth={r * 0.025} strokeLinecap="round" />
      <circle r={r * 0.05} fill={c} />
    </g>
  );
};

/** Week strip. flip: 0..1 turns SAT/SUN into WORK days. */
export const WeekStrip: React.FC<{ x: number; y: number; w: number; flip: number }> = ({ x, y, w, flip }) => {
  const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const cw = w / 7;
  return (
    <g>
      {days.map((d, i) => {
        const we = i >= 5;
        const k = we ? clamp(flip * 2 - (i - 5) * 0.5) : 0;
        const sx = we ? Math.abs(Math.cos(k * Math.PI)) : 1;
        const flipped = k > 0.5;
        const fill = we ? (flipped ? "#3a3f4e" : "#2f9f8f") : "#3a3f4e";
        const cx = x + i * cw + cw / 2;
        return (
          <g key={d} transform={`translate(${cx} ${y}) scale(${Math.max(0.02, sx)} 1)`}>
            <rect x={-cw / 2 + 6} y={0} width={cw - 12} height={170} rx={14} fill={fill} />
            <text x={0} y={60} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#fff">{d}</text>
            <text x={0} y={128} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill={we && !flipped ? "#dffaf5" : "#9aa3b5"}>{we ? (flipped ? "WORK" : "REST") : "WORK"}</text>
          </g>
        );
      })}
    </g>
  );
};

/** Dining table seen from the front, with chairs. Base y = floor. */
export const Table: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    <rect x={x - w / 2} y={y - 330} width={w} height={34} rx={6} fill="#6a4428" />
    <rect x={x - w / 2 + 30} y={y - 296} width={22} height={296} fill="#4a2e1a" />
    <rect x={x + w / 2 - 52} y={y - 296} width={22} height={296} fill="#4a2e1a" />
    <path d={`M${x - w / 2},${y - 330} L${x - w / 2 + 40},${y - 360} L${x + w / 2 - 40},${y - 360} L${x + w / 2},${y - 330} Z`} fill="#7a5232" />
  </g>
);
export const Chair: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-480} width={120} height={230} rx={12} fill="#5a3a24" />
    <rect x={-70} y={-270} width={140} height={26} rx={6} fill="#6a4428" />
    <rect x={-60} y={-250} width={16} height={250} fill="#4a2e1a" /><rect x={44} y={-250} width={16} height={250} fill="#4a2e1a" />
  </g>
);

/** Window frame with a sky behind (sky drawn by caller via fill). */
export const WindowFrame: React.FC<{ x: number; y: number; w: number; h: number; fill: string }> = ({ x, y, w, h, fill }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={fill} />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#2a2420" strokeWidth={28} />
    <rect x={x + w / 2 - 8} y={y} width={16} height={h} fill="#2a2420" />
    <rect x={x} y={y + h * 0.48} width={w} height={16} fill="#2a2420" />
    <rect x={x - 40} y={y + h} width={w + 80} height={30} fill="#3a322c" />
  </g>
);

// ------------------------------------------------------------------ the brain
/** Outline of a stylised left-hemisphere brain (front = left), local box ~ 900 x 640, origin at centre. */
export const BRAIN = "M-420,40 C-460,-80 -400,-230 -260,-280 C-170,-330 -40,-330 60,-310 C180,-300 300,-250 370,-160 C430,-80 440,10 400,80 C380,130 330,150 290,150 C260,160 220,150 190,140 C150,170 90,175 40,160 C-20,190 -90,200 -150,180 C-230,190 -330,160 -390,110 C-410,90 -420,60 -420,40 Z";
export const CEREBELLUM = "M210,140 C250,140 330,150 360,180 C380,220 350,260 290,262 C230,264 180,240 170,205 C165,175 180,148 210,140 Z";
export const STEM = "M150,180 C170,230 175,300 165,370 L120,370 C125,300 120,240 100,190 Z";
const GYRI = [
  "M-380,0 C-330,-60 -360,-150 -280,-200", "M-300,60 C-250,0 -280,-90 -210,-150 C-170,-190 -120,-230 -60,-250",
  "M-200,100 C-160,40 -180,-40 -120,-100 C-80,-140 -20,-170 40,-190", "M-80,-280 C-60,-220 -20,-180 -40,-110 C-50,-60 -10,-20 -30,40",
  "M40,-300 C60,-230 30,-180 60,-120 C80,-80 60,-30 80,20", "M160,-270 C150,-200 200,-160 180,-90 C170,-40 200,0 190,60",
  "M280,-200 C260,-150 310,-100 290,-40 C280,0 320,40 300,100", "M-240,140 C-180,110 -120,130 -60,110 C0,90 60,110 120,100",
  "M-120,-60 C-60,-40 0,-70 60,-50 C120,-30 180,-60 240,-40", "M-330,-120 C-260,-110 -230,-60 -170,-50",
];
export const SULCUS_CENTRAL = "M60,-305 C40,-220 80,-170 50,-90 C30,-30 70,20 40,90";
export const SULCUS_LATERAL = "M-260,90 C-150,30 -40,40 60,10 C120,-10 170,0 220,20";
export const LOBES: { name: string; x: number; y: number; c: string; path: string }[] = [
  { name: "FRONTAL", x: -250, y: -110, c: "#7fb3ff", path: "M-420,40 C-460,-80 -400,-230 -260,-280 C-170,-330 -40,-330 60,-310 C40,-220 80,-170 50,-90 C30,-30 70,20 40,30 C-40,40 -150,30 -260,90 C-330,100 -400,80 -420,40 Z" },
  { name: "PARIETAL", x: 180, y: -180, c: "#ffd36f", path: "M60,-310 C180,-300 300,-250 370,-160 C330,-110 300,-70 280,-30 C220,10 150,0 40,30 C70,20 30,-30 50,-90 C80,-170 40,-220 60,-310 Z" },
  { name: "TEMPORAL", x: -60, y: 110, c: "#8ff0c0", path: "M-260,90 C-150,30 -40,40 40,30 C150,0 220,10 280,-30 C260,40 240,100 190,140 C150,170 90,175 40,160 C-20,190 -90,200 -150,180 C-230,190 -330,160 -390,110 C-330,100 -300,95 -260,90 Z" },
  { name: "OCCIPITAL", x: 340, y: 20, c: "#ff9fd0", path: "M370,-160 C430,-80 440,10 400,80 C380,130 330,150 290,150 C260,160 220,150 190,140 C240,100 260,40 280,-30 C300,-70 330,-110 370,-160 Z" },
];

/** Neural pathway nodes (deterministic). */
export const NODES = (() => {
  const r = rng(41); const out: { x: number; y: number }[] = [];
  while (out.length < 46) {
    const x = -400 + r() * 800, y = -300 + r() * 450;
    const nx = x / 430, ny = (y + 70) / 260;
    if (nx * nx + ny * ny < 0.85) out.push({ x, y });
  }
  return out;
})();
export const EDGES = (() => {
  const e: [number, number][] = [];
  NODES.forEach((a, i) => {
    const near = NODES.map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) })).filter((o) => o.j !== i).sort((p, q) => p.d - q.d).slice(0, 2);
    near.forEach((o) => { if (i < o.j) e.push([i, o.j]); });
  });
  return e;
})();

/** Full brain: lobes (tint 0..1), gyri, cerebellum, stem, neural firing. */
export const Brain: React.FC<{ x: number; y: number; s: number; f: number; tint?: number; fire?: number; alt?: number; glowHippo?: number; lobeLabels?: number }> = ({ x, y, s, f, tint = 0, fire = 1, alt = 0, glowHippo = 0, lobeLabels = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={560} ry={420} fill={alt > 0 ? "#2fd0c0" : "#5aa8ff"} opacity={0.08 + 0.05 * Math.sin(f * 0.05)} />
    <path d={BRAIN} fill="#e8b8b0" />
    {LOBES.map((l) => <path key={l.name} d={l.path} fill={l.c} opacity={0.35 * tint} />)}
    <path d={BRAIN} fill="none" stroke="#a8706a" strokeWidth={8} />
    {GYRI.map((g, i) => <path key={i} d={g} fill="none" stroke="#b97f78" strokeWidth={9} strokeLinecap="round" opacity={0.75} />)}
    <path d={SULCUS_CENTRAL} fill="none" stroke="#8a5450" strokeWidth={12} strokeLinecap="round" />
    <path d={SULCUS_LATERAL} fill="none" stroke="#8a5450" strokeWidth={12} strokeLinecap="round" />
    <path d={STEM} fill="#d9a89f" stroke="#a8706a" strokeWidth={6} />
    <path d={CEREBELLUM} fill="#dca59c" stroke="#a8706a" strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${185 + i * 4},${175 + i * 16} C${250},${160 + i * 18} ${320},${175 + i * 16} ${350},${195 + i * 14}`} fill="none" stroke="#b97f78" strokeWidth={5} />)}
    {/* hippocampus (deep, shown as a glowing seahorse curve) */}
    {glowHippo > 0 ? <g opacity={glowHippo}>
      <ellipse cx={-10} cy={70} rx={150} ry={70} fill="#ffd36f" opacity={0.25} />
      <path d="M-120,60 C-60,110 40,110 90,60 C110,40 100,20 80,30" fill="none" stroke="#ffe7a0" strokeWidth={22} strokeLinecap="round" />
    </g> : null}
    {/* neural network */}
    <g opacity={fire}>
      {EDGES.map(([a, b], i) => {
        const A = NODES[a], B = NODES[b];
        const p = ((f * 0.04 + i * 0.37) % 1);
        const c = alt > 0 ? "#3ff0d8" : "#7fd8ff";
        return <g key={i}>
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={c} strokeWidth={3} opacity={0.35} />
          <circle cx={A.x + (B.x - A.x) * p} cy={A.y + (B.y - A.y) * p} r={7} fill="#fff" opacity={0.9 * Math.sin(p * Math.PI)} />
        </g>;
      })}
      {NODES.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={6 + 4 * Math.max(0, Math.sin(f * 0.15 + i))} fill={alt > 0 ? "#3ff0d8" : "#a8e4ff"} opacity={0.85} />)}
    </g>
    {lobeLabels > 0 ? <g opacity={lobeLabels}>
      {LOBES.map((l) => <text key={l.name} x={l.x} y={l.y} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={3} fill="#0d1420" stroke="#fff" strokeWidth={6} paintOrder="stroke">{l.name}</text>)}
      <text x={290} y={320} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={2} fill="#0d1420" stroke="#fff" strokeWidth={6} paintOrder="stroke">CEREBELLUM</text>
    </g> : null}
  </g>
);

/** Science label card with a line pointing to (px,py). */
export const Callout: React.FC<{ x: number; y: number; px: number; py: number; title: string; sub?: string; k: number; c?: string }> = ({ x, y, px, py, title, sub, k, c = "#7fd8ff" }) => {
  if (k <= 0) return null;
  const kk = ease(clamp(k));
  return (
    <g opacity={kk}>
      <line x1={px} y1={py} x2={px + (x - px) * kk} y2={py + (y - py) * kk} stroke={c} strokeWidth={4} />
      <circle cx={px} cy={py} r={10} fill={c} />
      <g transform={`translate(${x} ${y})`}>
        <rect x={-190} y={-44} width={380} height={sub ? 112 : 80} rx={14} fill="rgba(6,12,22,0.88)" stroke={c} strokeWidth={3} />
        <text x={0} y={8} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} letterSpacing={2} fill="#fff">{title}</text>
        {sub ? <text x={0} y={50} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill={c}>{sub}</text> : null}
      </g>
    </g>
  );
};
