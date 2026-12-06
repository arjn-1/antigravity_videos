// Ep.19 S2/S3 helper props: library desk, book page, cell diagram, equations, city map, face wall,
// exam hall bits, city street, crime board, receipt, room rebuild. Pure SVG, no filters.
import React from "react";
import { rng, clamp, ease } from "../kit/common";
import { SKIN } from "./people";

export const SERIF = "Gloock, Georgia, serif";
export const SANS = "Montserrat, sans-serif";
export const MONO = "'JetBrains Mono', monospace";

/** A textbook page (w×h) with heading, paragraph lines and a small figure; reveal 0..1 draws lines in. */
export const BookPage: React.FC<{ w: number; h: number; reveal?: number; seed?: number; glow?: boolean }> = ({ w, h, reveal = 1, seed = 2, glow }) => {
  const r = rng(seed);
  const rows = Math.floor((h - 120) / 22);
  return (
    <g>
      <rect width={w} height={h} fill={glow ? "#fff8e6" : "#f3ead6"} />
      <text x={30} y={56} fontFamily={SERIF} fontSize={30} fill="#2a1d12">Chapter 7 · Cell Biology</text>
      <rect x={30} y={70} width={w - 60} height={2} fill="#8a6a4a" />
      {Array.from({ length: rows }).map((_, i) => {
        const k = clamp(reveal * rows - i);
        if (k <= 0) return null;
        const yy = 96 + i * 22;
        const inFig = i > 4 && i < 11;
        const lw = (inFig ? w * 0.45 : w - 60) * (0.7 + r() * 0.3) * k;
        return <rect key={i} x={30} y={yy} width={lw} height={8} rx={2} fill={glow ? "#6a4a2a" : "#3a2d22"} opacity={0.7} />;
      })}
      <g transform={`translate(${w * 0.62} ${200})`} opacity={clamp(reveal * 2 - 0.4)}>
        <ellipse cx={0} cy={0} rx={w * 0.17} ry={w * 0.12} fill="#e8c9a0" stroke="#6a4a2a" strokeWidth={3} />
        <circle cx={-10} cy={4} r={w * 0.04} fill="#a86a8a" />
      </g>
    </g>
  );
};

/** Labelled animal-cell diagram drawn in a w×h box; k = labels revealed. */
export const CellDiagram: React.FC<{ w: number; h: number; k?: number; f?: number }> = ({ w, h, k = 1, f = 0 }) => {
  const cx = w * 0.45, cy = h * 0.52;
  const labels: [string, number, number, number, number][] = [
    ["NUCLEUS", cx - 10, cy, w * 0.78, h * 0.2], ["MITOCHONDRION", cx + w * 0.2, cy + h * 0.15, w * 0.78, h * 0.45],
    ["RIBOSOMES", cx - w * 0.22, cy - h * 0.18, w * 0.78, h * 0.7], ["MEMBRANE", cx - w * 0.36, cy + h * 0.1, w * 0.78, h * 0.9],
  ];
  return (
    <g>
      <rect width={w} height={h} fill="#0f2233" />
      <ellipse cx={cx} cy={cy} rx={w * 0.36} ry={h * 0.36} fill="#3a7a7a" stroke="#9ff0e8" strokeWidth={4} />
      <circle cx={cx - 10} cy={cy} r={w * 0.1} fill="#7a4a8a" stroke="#e0b8ff" strokeWidth={3} />
      <circle cx={cx - 14} cy={cy - 4} r={w * 0.035} fill="#c890e8" />
      <ellipse cx={cx + w * 0.2} cy={cy + h * 0.15} rx={w * 0.07} ry={w * 0.035} fill="#e8803a" transform={`rotate(-20 ${cx + w * 0.2} ${cy + h * 0.15})`} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={cx - w * 0.22 + Math.cos(i * 2.3) * 30} cy={cy - h * 0.18 + Math.sin(i * 1.7) * 22} r={4} fill="#ffe8a0" />)}
      {labels.map(([t, ax, ay, lx, ly], i) => {
        const kk = clamp(k * labels.length - i);
        if (kk <= 0) return null;
        return <g key={t} opacity={kk}>
          <path d={`M${ax},${ay} L${lx - 8},${ly - 8}`} stroke="#ffe3a8" strokeWidth={2} />
          <circle cx={ax} cy={ay} r={5} fill="#ffe3a8" />
          <text x={lx} y={ly} fontFamily={SANS} fontWeight={700} fontSize={18} fill="#ffe3a8" textAnchor="middle">{t}</text>
        </g>;
      })}
      {void f}
    </g>
  );
};

/** Hand-written equation card (w×h) */
export const EquationCard: React.FC<{ w: number; h: number; kind: "emc" | "integral" | "wave" }> = ({ w, h, kind }) => (
  <g>
    <rect width={w} height={h} fill="#1a2a20" />
    <rect x={8} y={8} width={w - 16} height={h - 16} fill="none" stroke="#3a5a40" strokeWidth={3} />
    {kind === "emc" ? <text x={w / 2} y={h * 0.62} textAnchor="middle" fontFamily={SERIF} fontSize={h * 0.36} fill="#f4f0e0">E = mc²</text> : null}
    {kind === "integral" ? <g>
      <text x={w * 0.12} y={h * 0.7} fontFamily={SERIF} fontSize={h * 0.62} fill="#f4f0e0">∫</text>
      <text x={w * 0.3} y={h * 0.6} fontFamily={SERIF} fontSize={h * 0.24} fill="#f4f0e0">e^(−x²) dx = √π</text>
      <text x={w * 0.2} y={h * 0.28} fontFamily={SERIF} fontSize={h * 0.13} fill="#c8d8c0">∞</text>
      <text x={w * 0.18} y={h * 0.9} fontFamily={SERIF} fontSize={h * 0.13} fill="#c8d8c0">−∞</text>
    </g> : null}
    {kind === "wave" ? <g>
      <text x={w / 2} y={h * 0.42} textAnchor="middle" fontFamily={SERIF} fontSize={h * 0.2} fill="#f4f0e0">iħ ∂ψ/∂t = Ĥψ</text>
      <path d={Array.from({ length: 40 }).map((_, i) => `${i ? "L" : "M"}${w * 0.1 + i * (w * 0.8) / 39},${h * 0.72 + Math.sin(i * 0.6) * h * 0.1 * Math.exp(-((i - 20) ** 2) / 120)}`).join(" ")} stroke="#9ff0e8" strokeWidth={3} fill="none" />
    </g> : null}
  </g>
);

/** City map seen once: a street grid where streets light up as `lit` goes 0→1. */
export const CityMap: React.FC<{ w: number; h: number; lit: number; seed?: number }> = ({ w, h, lit, seed = 6 }) => {
  const r = rng(seed);
  const streets: { d: string; t: number }[] = [];
  for (let i = 0; i < 9; i++) streets.push({ d: `M0,${(i + 0.5) * h / 9 + (r() - 0.5) * 20} L${w},${(i + 0.5) * h / 9 + (r() - 0.5) * 30}`, t: r() });
  for (let i = 0; i < 7; i++) streets.push({ d: `M${(i + 0.5) * w / 7 + (r() - 0.5) * 20},0 L${(i + 0.5) * w / 7 + (r() - 0.5) * 40},${h}`, t: r() });
  streets.push({ d: `M0,${h} Q${w * 0.4},${h * 0.4} ${w},0`, t: 0.1 });
  return (
    <g>
      <rect width={w} height={h} fill="#e8e0cc" />
      <path d={`M${w * 0.6},0 Q${w * 0.75},${h * 0.5} ${w * 0.55},${h}`} stroke="#8fc0d8" strokeWidth={26} fill="none" />
      <rect x={w * 0.12} y={h * 0.15} width={w * 0.18} height={h * 0.16} fill="#a8c890" />
      {streets.map((s, i) => {
        const on = lit > s.t;
        return <g key={i}><path d={s.d} stroke="#ffffff" strokeWidth={9} fill="none" /><path d={s.d} stroke={on ? "#ffb84a" : "#c8bca4"} strokeWidth={on ? 6 : 3} fill="none" /></g>;
      })}
      <circle cx={w * 0.35} cy={h * 0.55} r={10} fill="#e84a4a" />
    </g>
  );
};

/** Wall of small faces; recognised ones get a glowing tick (k 0..1 fraction recognised). */
export const FaceWall: React.FC<{ w: number; h: number; k: number; cols?: number; f?: number }> = ({ w, h, k, cols = 9, f = 0 }) => {
  const r = rng(12);
  const size = w / cols, rows = Math.ceil(h / size);
  const out: React.ReactNode[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const idx = j * cols + i, t = r();
    const skin = SKIN[Math.floor(r() * SKIN.length)], hair = ["#1b1410", "#3a2a1a", "#6a4a2a", "#c8a060", "#8a8a8a"][Math.floor(r() * 5)];
    const x = i * size + size / 2, y = j * size + size / 2;
    const on = k > t;
    out.push(<g key={idx}>
      <rect x={i * size + 2} y={j * size + 2} width={size - 4} height={size - 4} fill="#1a2030" />
      <circle cx={x} cy={y + size * 0.28} r={size * 0.32} fill="#3a4a6a" />
      <circle cx={x} cy={y - size * 0.05} r={size * 0.22} fill={skin} />
      <path d={`M${x - size * 0.22},${y - size * 0.08} Q${x},${y - size * 0.4} ${x + size * 0.22},${y - size * 0.08}`} fill={hair} />
      {on ? <g><rect x={i * size + 2} y={j * size + 2} width={size - 4} height={size - 4} fill="none" stroke="#7fe8ff" strokeWidth={3} opacity={0.5 + 0.5 * Math.sin(f * 0.3 + idx)} />
        <path d={`M${x + size * 0.1},${y + size * 0.3} l${size * 0.08},${size * 0.08} l${size * 0.16},-${size * 0.2}`} stroke="#7fff9a" strokeWidth={4} fill="none" /></g> : null}
    </g>);
  }
  return <g>{out}</g>;
};

/** Library / study background (bookshelves, warm window). */
export const Library: React.FC<{ f?: number }> = () => {
  const r = rng(21);
  const cols = ["#7a2a2a", "#2a4a6a", "#5a6a2a", "#8a6a2a", "#4a2a5a", "#2a5a5a", "#a84a2a"];
  return (
    <g>
      <rect x={-400} y={-400} width={1900} height={2800} fill="#2a1d16" />
      {Array.from({ length: 9 }).map((_, row) => (
        <g key={row}>
          <rect x={-300} y={row * 190 - 120} width={1700} height={16} fill="#4a3020" />
          {Array.from({ length: 34 }).map((_, i) => {
            const bw = 26 + r() * 22, bh = 120 + r() * 50;
            return <rect key={i} x={-300 + i * 50} y={row * 190 - 120 - bh} width={bw} height={bh} fill={cols[Math.floor(r() * cols.length)]} opacity={0.85} />;
          })}
        </g>
      ))}
      <rect x={-400} y={-400} width={1900} height={2800} fill="#140c08" opacity={0.45} />
    </g>
  );
};

/** A study desk with an open book and lamp, base at (x,y). */
export const StudyDesk: React.FC<{ x: number; y: number; s?: number; pageTurn?: number }> = ({ x, y, s = 1, pageTurn = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-60} rx={520} ry={220} fill="#ffcf7a" opacity={0.14} />
    <rect x={-520} y={0} width={1040} height={36} fill="#6a4428" />
    <rect x={-500} y={36} width={1000} height={600} fill="#4a2e1a" />
    <path d="M-250,0 L-10,-24 L-10,6 L-250,10 Z" fill="#f3ead6" />
    <path d="M10,-24 L250,0 L250,10 L10,6 Z" fill="#efe4cc" />
    {pageTurn > 0 && pageTurn < 1 ? <path d={`M0,-24 Q${120 * Math.cos(pageTurn * Math.PI)},${-80 * Math.sin(pageTurn * Math.PI)} ${240 * Math.cos(pageTurn * Math.PI)},-6 L0,6 Z`} fill="#fff8e6" /> : null}
    <rect x={-6} y={-26} width={12} height={34} fill="#7a2a2a" />
    <g transform="translate(380 0)">
      <rect x={-50} y={-14} width={100} height={14} fill="#2a2a2a" />
      <path d="M0,-14 L-40,-160 L10,-220" stroke="#2a2a2a" strokeWidth={10} fill="none" />
      <path d="M-30,-250 L60,-210 L30,-170 Z" fill="#c9a24a" />
      <circle cx={20} cy={-190} r={120} fill="#ffe0a0" opacity={0.18} />
    </g>
  </g>
);

/** Exam hall: rows of desks receding with students (silhouettes). */
export const ExamHall: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(31);
  return (
    <g>
      <rect x={-400} y={-400} width={1900} height={2800} fill="#c8c0b0" />
      <rect x={-400} y={-400} width={1900} height={900} fill="#a89c88" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-100 + i * 380} y={-200} width={140} height={520} fill="#e8f0f4" opacity={0.8} />)}
      <rect x={-400} y={500} width={1900} height={1800} fill="#8a7458" />
      {Array.from({ length: 5 }).map((_, row) => {
        const y = 560 + row * 120, sc = 0.45 + row * 0.12;
        return Array.from({ length: 6 }).map((_, i) => {
          const x = -40 + i * 230 + (row % 2) * 110;
          return <g key={`${row}-${i}`} transform={`translate(${x} ${y}) scale(${sc})`}>
            <circle cx={0} cy={-120} r={34} fill={SKIN[Math.floor(r() * SKIN.length)]} />
            <path d="M-50,-80 Q0,-100 50,-80 L60,20 L-60,20 Z" fill={["#3a4a6a", "#6a3a3a", "#3a5a4a", "#5a5a5a"][Math.floor(r() * 4)]} />
            <rect x={-90} y={10} width={180} height={18} fill="#5a3a22" />
            <rect x={-40} y={2} width={70} height={10} fill="#f4f0e6" />
          </g>;
        });
      })}
      {void f}
    </g>
  );
};

/** Busy city street: buildings, shopfronts, road. Base y = sidewalk line. */
export const Street: React.FC<{ y: number; seed?: number; scroll?: number }> = ({ y, seed = 3, scroll = 0 }) => {
  const r = rng(seed);
  const cols = ["#c98a6a", "#8a9aa8", "#d8c8a8", "#6a7a8a", "#b86a5a", "#a8b8a0"];
  const signs = ["CAFÉ", "BOOKS", "PHARMACY", "BAKERY", "FLOWERS", "TEA", "MARKET"];
  return (
    <g>
      {Array.from({ length: 12 }).map((_, i) => {
        const w = 220 + r() * 120, h = 600 + r() * 500, x = -400 + i * 260 - scroll;
        const c = cols[Math.floor(r() * cols.length)];
        return <g key={i}>
          <rect x={x} y={y - h} width={w} height={h} fill={c} />
          {Array.from({ length: Math.floor(h / 110) - 2 }).map((_, j) => Array.from({ length: 3 }).map((__, k) => (
            <rect key={`${j}-${k}`} x={x + 20 + k * (w - 40) / 3} y={y - h + 40 + j * 110} width={(w - 40) / 3 - 16} height={70} fill="#2a3a4a" opacity={0.75} />
          )))}
          <rect x={x + 10} y={y - 240} width={w - 20} height={60} fill="#2a2a32" />
          <text x={x + w / 2} y={y - 198} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#ffe3a8">{signs[i % signs.length]}</text>
          <rect x={x + 20} y={y - 170} width={w - 40} height={170} fill="#9fc8d8" opacity={0.6} />
        </g>;
      })}
      <rect x={-500} y={y} width={2200} height={80} fill="#b8b0a4" />
      <rect x={-500} y={y + 80} width={2200} height={1200} fill="#3a3d44" />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-500 + i * 160 - (scroll % 160)} y={y + 300} width={80} height={10} fill="#e8e0c8" />)}
    </g>
  );
};

/** Detective board: photos, notes and red threads. */
export const CrimeBoard: React.FC<{ w: number; h: number; solved: number; f: number }> = ({ w, h, solved, f }) => {
  const pins = [{ x: w * 0.2, y: h * 0.2 }, { x: w * 0.7, y: h * 0.18 }, { x: w * 0.45, y: h * 0.5 }, { x: w * 0.18, y: h * 0.75 }, { x: w * 0.78, y: h * 0.72 }];
  return (
    <g>
      <rect width={w} height={h} fill="#8a6a44" />
      <rect x={14} y={14} width={w - 28} height={h - 28} fill="#a8865a" />
      {Array.from({ length: 80 }).map((_, i) => <circle key={i} cx={(i * 97) % w} cy={(i * 53) % h} r={2} fill="#6a4a2a" opacity={0.4} />)}
      {[[0, 2], [1, 2], [3, 2], [2, 4]].map(([a, b], i) => <path key={i} d={`M${pins[a].x},${pins[a].y} L${pins[b].x},${pins[b].y}`} stroke="#c8202a" strokeWidth={4} opacity={i === 3 ? clamp(solved * 2) : 0.9} />)}
      {pins.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${(i - 2) * 5})`}>
          <rect x={-70} y={-55} width={140} height={110} fill={i === 2 ? "#f4f0e6" : "#e8e0d0"} />
          {i === 2 ? <text x={0} y={10} textAnchor="middle" fontFamily={SERIF} fontSize={30} fill="#2a1d12">?</text>
            : <><rect x={-58} y={-44} width={116} height={64} fill={["#5a6a7a", "#8a6a5a", "#6a7a5a", "#7a5a6a", "#5a5a6a"][i]} /><rect x={-58} y={28} width={80} height={8} fill="#5a4a3a" /></>}
          <circle cx={0} cy={-55} r={9} fill="#e83a3a" />
        </g>
      ))}
      {solved > 0 ? <g transform={`translate(${w / 2} ${h * 0.5}) rotate(-12) scale(${0.6 + 0.4 * ease(clamp(solved))})`} opacity={clamp(solved * 1.5)}>
        <rect x={-190} y={-60} width={380} height={120} fill="none" stroke="#2fbf5a" strokeWidth={12} />
        <text x={0} y={30} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={84} fill="#2fbf5a" letterSpacing={6}>SOLVED</text>
      </g> : null}
      {void f}
    </g>
  );
};

/** Receipt with a time stamp (the tiny detail). */
export const Receipt: React.FC<{ w: number; h: number; hi?: number }> = ({ w, h, hi = 0 }) => (
  <g>
    <rect width={w} height={h} fill="#f6f2e8" />
    <text x={w / 2} y={50} textAnchor="middle" fontFamily={MONO} fontSize={26} fill="#222">CORNER STORE</text>
    {["COFFEE   2.50", "BREAD    3.10", "MATCHES  0.80"].map((t, i) => <text key={i} x={30} y={110 + i * 36} fontFamily={MONO} fontSize={22} fill="#333">{t}</text>)}
    <rect x={20} y={226} width={w - 40} height={2} fill="#333" />
    <text x={30} y={268} fontFamily={MONO} fontSize={22} fill="#333">14 MAR · 21:47</text>
    {hi > 0 ? <ellipse cx={w * 0.55} cy={260} rx={w * 0.36 * clamp(hi * 1.2)} ry={30} fill="none" stroke="#e83a3a" strokeWidth={6} /> : null}
  </g>
);
