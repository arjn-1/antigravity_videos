// Ep.31 S2/S3 props: café, cup, speech bubbles, office, chessboard, balcony + flower pot, ticking clock.
import React from "react";
import { clamp, rng } from "../kit/common";

/** Warm café interior with a big window (window shows the street; rain inside window when rainK>0). */
export const Cafe: React.FC<{ t: number; rainK?: number }> = ({ t, rainK = 0 }) => {
  const r = rng(11);
  return (
    <g>
      <rect x={-1000} y={-1000} width={3080} height={3920} fill="#3a2a22" />
      <rect x={-1000} y={-1000} width={3080} height={2620} fill="#5a4032" />
      {/* window */}
      <rect x={90} y={420} width={900} height={760} rx={10} fill="#8fb0c8" />
      <rect x={90} y={880} width={900} height={300} fill="#6a7a86" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={110 + i * 150} y={600 + (i % 3) * 60} width={120} height={300} fill={["#7a8a9a", "#8a96a2", "#6e7e8c"][i % 3]} />)}
      {rainK > 0 ? <g opacity={rainK}>
        <rect x={90} y={420} width={900} height={760} fill="#2a3a4a" opacity={0.45} />
        {Array.from({ length: 60 }).map((_, i) => { const x = 100 + r() * 880, y0 = 420 + ((r() * 760 + t * 22) % 760); return <line key={i} x1={x} y1={y0} x2={x - 6} y2={Math.min(1180, y0 + 34)} stroke="#d8ecff" strokeWidth={3} opacity={0.7} />; })}
      </g> : null}
      <rect x={90} y={420} width={900} height={760} rx={10} fill="none" stroke="#2a1c14" strokeWidth={22} />
      <rect x={530} y={420} width={20} height={760} fill="#2a1c14" />
      {/* hanging lamps */}
      {[300, 780].map((x, i) => <g key={i}><line x1={x} y1={-100} x2={x} y2={280} stroke="#1a1410" strokeWidth={4} /><path d={`M${x - 70},340 L${x - 40},280 L${x + 40},280 L${x + 70},340 Z`} fill="#c9a24a" /><ellipse cx={x} cy={350} rx={120} ry={40} fill="#ffe8a8" opacity={0.25} /></g>)}
      {/* floor */}
      <rect x={-1000} y={1620} width={3080} height={1400} fill="#4a3428" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-200 + i * 200} y1={1620} x2={-600 + i * 300} y2={1920} stroke="#3a281e" strokeWidth={4} />)}
    </g>
  );
};

/** High café table (top at y). */
export const Table: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 560, c = "#7a4e30" }) => (
  <g>
    <rect x={x - 20} y={y} width={40} height={1920 - y} fill="#2a1c14" />
    <ellipse cx={x} cy={y + 6} rx={w / 2} ry={30} fill="#4a2e1a" />
    <ellipse cx={x} cy={y} rx={w / 2} ry={28} fill={c} />
  </g>
);

/** Coffee cup. fall 0..1 tips it off the edge (toward +x), shatter 0..1 = broken pieces on the floor at floorY. */
export const Cup: React.FC<{ x: number; y: number; fall?: number; shatter?: number; floorY?: number; s?: number }> = ({ x, y, fall = 0, shatter = 0, floorY = 1820, s = 1 }) => {
  if (shatter > 0) {
    const r = rng(5);
    return (
      <g>
        <ellipse cx={x + 60} cy={floorY} rx={130 * clamp(shatter * 2)} ry={24 * clamp(shatter * 2)} fill="#5a3418" opacity={0.85} />
        {Array.from({ length: 9 }).map((_, i) => { const a = -Math.PI + r() * Math.PI, d = 20 + 160 * shatter * (0.4 + r()); return <path key={i} d="M0,0 l18,-6 l-4,16 Z" fill="#f4efe6" transform={`translate(${x + 60 + Math.cos(a) * d} ${floorY - 6 + Math.sin(a) * d * 0.25}) rotate(${r() * 360})`} />; })}
      </g>
    );
  }
  const fx = x + 120 * fall, fy = y + (floorY - y) * fall * fall;
  return (
    <g transform={`translate(${fx} ${fy}) rotate(${fall * 120}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={46} ry={10} fill="#e8e2d6" />
      <path d="M-34,-4 L-28,-70 L28,-70 L34,-4 Z" fill="#f4efe6" />
      <path d="M28,-56 q30,4 22,26 q-6,14 -24,10" fill="none" stroke="#f4efe6" strokeWidth={8} />
      <ellipse cx={0} cy={-70} rx={28} ry={7} fill="#5a3418" />
    </g>
  );
};

/** Speech bubble; tail points to (tx,ty). echo=true draws it in the future style (dashed cyan). */
export const Bubble: React.FC<{ x: number; y: number; text: string; k: number; tx: number; ty: number; echo?: boolean; size?: number; w?: number }> = ({ x, y, text, k, tx, ty, echo, size = 46, w }) => {
  if (k <= 0) return null;
  const bw = w ?? Math.max(300, text.length * size * 0.52 + 80), bh = size * 2;
  const fill = echo ? "rgba(20,60,100,0.78)" : "#ffffff", col = echo ? "#dff4ff" : "#1a1a1a";
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * clamp(k)}) translate(${-x} ${-y})`}>
      <path d={`M${x - 40},${y + bh / 2 - 4} L${tx},${ty} L${x + 30},${y + bh / 2 - 4} Z`} fill={fill} stroke={echo ? "#9fe0ff" : "none"} strokeWidth={3} />
      <rect x={x - bw / 2} y={y - bh / 2} width={bw} height={bh} rx={bh / 2} fill={fill} stroke={echo ? "#9fe0ff" : "#1a1a1a"} strokeWidth={echo ? 4 : 3} strokeDasharray={echo ? "14 10" : undefined} />
      <text x={x} y={y + size * 0.36} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={size} fill={col}>{text}</text>
    </g>
  );
};

/** Small "+00:04" future chip. */
export const Chip: React.FC<{ x: number; y: number; text: string; k: number; c?: string }> = ({ x, y, text, k, c = "#9fe0ff" }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      <rect x={x - 110} y={y - 34} width={220} height={60} rx={30} fill="rgba(4,10,20,0.8)" stroke={c} strokeWidth={3} />
      <text x={x} y={y + 9} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={32} fill={c}>{text}</text>
    </g>
  );
};

/** Bold caption/title helper with a stroke for legibility. */
export const Title: React.FC<{ x?: number; y: number; text: string; k: number; size?: number; c?: string; font?: string }> = ({ x = 540, y, text, k, size = 74, c = "#fff", font = "Gloock, Georgia, serif" }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k * 2)} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * clamp(k)}) translate(${-x} ${-y})`}>
      <text x={x} y={y} textAnchor="middle" fontFamily={font} fontSize={size} fill={c} stroke="#0a1018" strokeOpacity={0.75} strokeWidth={10} paintOrder="stroke">{text}</text>
    </g>
  );
};

/** Office meeting room: wall, whiteboard with a chart, long table front. */
export const Office: React.FC = () => (
  <g>
    <rect x={-1000} y={-1000} width={3080} height={3920} fill="#d8dde2" />
    <rect x={-1000} y={1560} width={3080} height={1400} fill="#8a8f96" />
    <rect x={120} y={420} width={840} height={520} rx={10} fill="#fbfcfd" stroke="#6a727a" strokeWidth={10} />
    <path d="M200,860 L200,500 M200,860 L900,860" stroke="#4a525a" strokeWidth={6} fill="none" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={260 + i * 125} y={860 - (90 + i * 55)} width={80} height={90 + i * 55} fill={i === 4 ? "#2a8a5a" : "#5a8ac8"} />)}
    <path d="M300,780 L420,740 L540,690 L670,610 L800,520" stroke="#e8602a" strokeWidth={8} fill="none" />
    <rect x={720} y={180} width={180} height={180} rx={90} fill="#fff" stroke="#4a525a" strokeWidth={8} />
  </g>
);

/** Wall clock with a second hand driven by f. */
export const Clock: React.FC<{ x: number; y: number; r?: number; f: number; k?: number }> = ({ x, y, r = 80, f, k = 1 }) => {
  if (k <= 0) return null;
  const a = (Math.floor(f / 15) * 6) % 360, m = 300 + f * 0.1;
  return (
    <g opacity={clamp(k)}>
      <circle cx={x} cy={y} r={r} fill="#fff" stroke="#2a2a30" strokeWidth={r * 0.1} />
      {Array.from({ length: 12 }).map((_, i) => { const t = (i / 12) * Math.PI * 2; return <line key={i} x1={x + Math.sin(t) * r * 0.78} y1={y - Math.cos(t) * r * 0.78} x2={x + Math.sin(t) * r * 0.9} y2={y - Math.cos(t) * r * 0.9} stroke="#2a2a30" strokeWidth={4} />; })}
      <line x1={x} y1={y} x2={x + Math.sin((m * Math.PI) / 180) * r * 0.6} y2={y - Math.cos((m * Math.PI) / 180) * r * 0.6} stroke="#2a2a30" strokeWidth={7} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + Math.sin((a * Math.PI) / 180) * r * 0.82} y2={y - Math.cos((a * Math.PI) / 180) * r * 0.82} stroke="#d83a2a" strokeWidth={3} />
      <circle cx={x} cy={y} r={6} fill="#d83a2a" />
    </g>
  );
};

/** Chessboard in light perspective; pieces given as [col,row,kind,white]. Top edge at y, width w. */
export type Piece = { c: number; r: number; k: "K" | "Q" | "R" | "N" | "P"; w: boolean };
const PIECE: Record<Piece["k"], string> = { K: "♚", Q: "♛", R: "♜", N: "♞", P: "♟" };
export const boardXY = (x: number, y: number, w: number, c: number, r: number) => {
  const h = w * 0.62, rowH = h / 8, v = (r + 0.5) / 8, sc = 0.75 + 0.25 * v, cx = x + (c + 0.5 - 4) * (w / 8) * sc;
  return { x: cx, y: y + rowH * (r + 0.5) * (0.9 + 0.2 * v), s: sc };
};
export const Chess: React.FC<{ x: number; y: number; w?: number; pieces: Piece[]; echo?: boolean; hi?: [number, number][] }> = ({ x, y, w = 820, pieces, echo, hi = [] }) => {
  const h = w * 0.62;
  return (
    <g>
      {!echo ? <g>
        <path d={`M${x - w * 0.375},${y} L${x + w * 0.375},${y} L${x + w / 2},${y + h} L${x - w / 2},${y + h} Z`} fill="#3a2414" transform={`translate(0 14)`} />
        {Array.from({ length: 64 }).map((_, i) => {
          const c = i % 8, r = Math.floor(i / 8);
          const q = (cc: number, rr: number) => { const v = rr / 8, sc = 0.75 + 0.25 * v; return [x + (cc - 4) * (w / 8) * sc, y + (h / 8) * rr * (0.9 + 0.2 * v)]; };
          const [a1, b1] = q(c, r), [a2, b2] = q(c + 1, r), [a3, b3] = q(c + 1, r + 1), [a4, b4] = q(c, r + 1);
          return <path key={i} d={`M${a1},${b1} L${a2},${b2} L${a3},${b3} L${a4},${b4} Z`} fill={(c + r) % 2 ? "#6a4a2e" : "#e8d4b0"} />;
        })}
      </g> : null}
      {hi.map(([c, r], i) => { const p = boardXY(x, y, w, c, r); return <ellipse key={`h${i}`} cx={p.x} cy={p.y} rx={44 * p.s} ry={22 * p.s} fill="none" stroke="#ffd86a" strokeWidth={6} />; })}
      {pieces.map((p, i) => { const q = boardXY(x, y, w, p.c, p.r); return <text key={i} x={q.x} y={q.y + 8} textAnchor="middle" fontSize={92 * q.s} fill={p.w ? "#fbf6ea" : "#1a1410"} stroke={p.w ? "#2a1c14" : "#c8b48a"} strokeWidth={2.5} fontFamily="DejaVu Sans, sans-serif">{PIECE[p.k]}</text>; })}
    </g>
  );
};

/** Street side: building wall with a balcony; flower pot that falls (fall 0..1) to groundY and smashes. */
export const BalconyStreet: React.FC<{ fall: number; groundY?: number; px?: number; potOnly?: boolean }> = ({ fall, groundY = 1700, px = 640, potOnly }) => {
  const r = rng(9);
  const py = 560 + (groundY - 560) * Math.min(1, fall * fall), smash = fall >= 1;
  return (
    <g>
      {!potOnly ? <g>
      <rect x={-1000} y={-1000} width={3080} height={3920} fill="#c9b8a0" />
      {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={(i % 6) * 190 - 40} y={Math.floor(i / 6) * 120 - 60} width={180} height={110} fill="none" stroke="#b09c82" strokeWidth={4} />)}
      <rect x={430} y={200} width={420} height={330} fill="#4a5a6a" stroke="#6a4a2e" strokeWidth={14} />
      <rect x={400} y={540} width={480} height={24} fill="#6a6058" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={410 + i * 48} y={430} width={8} height={110} fill="#3a3430" />)}
      <rect x={400} y={424} width={480} height={12} fill="#3a3430" />
      <rect x={-1000} y={1640} width={3080} height={1400} fill="#8a8680" />
      <rect x={-1000} y={1640} width={3080} height={14} fill="#6a6660" />
      </g> : null}
      {!smash ? <g transform={`translate(${px} ${py}) rotate(${fall * 200})`}>
        <path d="M-40,-60 L40,-60 L30,0 L-30,0 Z" fill="#c8602a" />
        <ellipse cx={0} cy={-70} rx={46} ry={22} fill="#3a8a3a" /><circle cx={-12} cy={-86} r={12} fill="#e84a6a" /><circle cx={14} cy={-82} r={10} fill="#f4c83a" />
      </g> : <g>
        <ellipse cx={px} cy={groundY} rx={120} ry={20} fill="#5a3a24" opacity={0.8} />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d="M0,0 l26,-8 l-6,22 Z" fill="#c8602a" transform={`translate(${px - 120 + r() * 240} ${groundY - 10 + r() * 20}) rotate(${r() * 360})`} />)}
        <ellipse cx={px + 20} cy={groundY - 16} rx={40} ry={16} fill="#3a8a3a" />
      </g>}
    </g>
  );
};
