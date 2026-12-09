// Ep.28 S2/S3 props: suspended car mid-turn with frozen tyre spray, analog clock + wristwatch dials,
// notebook with writing, cardboard box stack, frozen paper sheets, a plaza seen from above.
import React from "react";
import { rng } from "../kit/common";

/** A car seen 3/4, rotated mid-turn, with a frozen fan of spray from its rear tyre. */
export const TurningCar: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string }> = ({ x, y, s = 1, rot = -8, c = "#c83a3a" }) => {
  const r = rng(41);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {Array.from({ length: 46 }).map((_, i) => {
        const a = Math.PI * (0.95 + r() * 0.45), d = 30 + r() * 220;
        return <circle key={i} cx={40 + Math.cos(a) * d} cy={70 + Math.sin(a) * d * 0.55 - r() * 30} r={2 + r() * 4} fill="url(#t-drop)" />;
      })}
      <ellipse cx={130} cy={100} rx={160} ry={14} fill="#000" opacity={0.25} />
      <rect x={0} y={0} width={260} height={70} rx={16} fill={c} />
      <path d="M50,0 L80,-46 L190,-46 L220,0 Z" fill={c} />
      <path d="M88,-40 L180,-40 L204,-4 L66,-4 Z" fill="#2a3a4a" opacity={0.85} />
      <path d="M92,-36 L130,-36 L110,-6 L74,-6 Z" fill="#fff" opacity={0.18} />
      <circle cx={60} cy={72} r={24} fill="#111" /><circle cx={200} cy={72} r={24} fill="#111" />
      <circle cx={60} cy={72} r={10} fill="#8a8a8a" /><circle cx={200} cy={72} r={10} fill="#8a8a8a" />
      <rect x={246} y={18} width={14} height={14} rx={3} fill="#fff6d8" />
      <rect x={0} y={20} width={10} height={14} rx={3} fill="#ff3a2a" />
    </g>
  );
};

/** Analog clock face. sec / min / hr as fractions of a turn (0..1). */
export const Dial: React.FC<{ x: number; y: number; R: number; hr: number; min: number; sec: number; rim?: string; face?: string; label?: string; sub?: string; accent?: string }> = ({ x, y, R, hr, min, sec, rim = "#c8ccd2", face = "#f4f2ec", label, sub, accent = "#e8402a" }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={R + 14} fill={rim} />
    <circle r={R} fill={face} />
    {Array.from({ length: 60 }).map((_, i) => { const a = (i / 60) * Math.PI * 2, L = i % 5 === 0 ? 0.14 : 0.06; return <line key={i} x1={Math.sin(a) * R * 0.92} y1={-Math.cos(a) * R * 0.92} x2={Math.sin(a) * R * (0.92 - L)} y2={-Math.cos(a) * R * (0.92 - L)} stroke="#2a2a30" strokeWidth={i % 5 === 0 ? 5 : 2} />; })}
    <line x1={0} y1={0} x2={Math.sin(hr * Math.PI * 2) * R * 0.5} y2={-Math.cos(hr * Math.PI * 2) * R * 0.5} stroke="#1a1a20" strokeWidth={10} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin(min * Math.PI * 2) * R * 0.75} y2={-Math.cos(min * Math.PI * 2) * R * 0.75} stroke="#1a1a20" strokeWidth={6} strokeLinecap="round" />
    <line x1={-Math.sin(sec * Math.PI * 2) * R * 0.15} y1={Math.cos(sec * Math.PI * 2) * R * 0.15} x2={Math.sin(sec * Math.PI * 2) * R * 0.85} y2={-Math.cos(sec * Math.PI * 2) * R * 0.85} stroke={accent} strokeWidth={3} strokeLinecap="round" />
    <circle r={8} fill={accent} />
    {label ? <text x={0} y={R + 74} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={40} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={5} paintOrder="stroke">{label}</text> : null}
    {sub ? <text x={0} y={R + 116} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={26} letterSpacing={3} fill="#cfe2f0">{sub}</text> : null}
  </g>
);

/** Open notebook at (x,y), scale s; p = writing progress 0..1 (lines appear); pen follows the current line. */
export const Notebook: React.FC<{ x: number; y: number; s?: number; p: number; f: number; skin?: string }> = ({ x, y, s = 1, p, f, skin = "#b07a56" }) => {
  const lines = 7, cur = Math.min(lines - 1, Math.floor(p * lines)), lp = (p * lines) % 1;
  const px = -150 + 300 * lp, py = -110 + cur * 36;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-190} y={-150} width={380} height={300} rx={10} fill="#3a2a22" />
      <rect x={-180} y={-142} width={180} height={284} fill="#f6f2e6" /><rect x={0} y={-142} width={180} height={284} fill="#fbf8ee" />
      <line x1={0} y1={-142} x2={0} y2={142} stroke="#c8c0a8" strokeWidth={3} />
      {Array.from({ length: lines }).map((_, i) => {
        const w = i < cur ? 300 : i === cur ? 300 * lp : 0;
        let d = ""; for (let k = 0; k <= w; k += 12) d += `${k ? "L" : "M"}${-150 + k},${-110 + i * 36 + Math.sin(k * 0.4 + i) * 3}`;
        return <g key={i}><line x1={-170} y1={-100 + i * 36} x2={170} y2={-100 + i * 36} stroke="#bcd0e0" strokeWidth={1.5} />{w > 2 ? <path d={d} stroke="#1a2a5a" strokeWidth={3} fill="none" /> : null}</g>;
      })}
      <g transform={`translate(${px} ${py + Math.sin(f * 0.9) * 3}) rotate(-35)`}>
        <rect x={-4} y={-90} width={10} height={90} rx={3} fill="#2a2a30" /><path d="M-4,0 L6,0 L1,10 Z" fill="#c8a03a" />
        <ellipse cx={20} cy={-40} rx={34} ry={26} fill={skin} />
      </g>
    </g>
  );
};

/** A cardboard box. */
export const Box: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; tone?: number }> = ({ x, y, w, h, rot = 0, tone = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={tone ? "#b8864a" : "#c8965a"} stroke="#7a5228" strokeWidth={3} />
    <rect x={-w / 2} y={-6} width={w} height={12} fill="#d8b47a" opacity={0.8} />
    <line x1={0} y1={-h / 2} x2={0} y2={h / 2} stroke="#7a5228" strokeWidth={2} opacity={0.6} />
  </g>
);

/** A sheet of paper. */
export const Sheet: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-30} y={-40} width={60} height={80} fill="#f4f4f0" stroke="#c8c8c0" strokeWidth={1.5} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-20} y1={-26 + i * 14} x2={18} y2={-26 + i * 14} stroke="#9aa" strokeWidth={2} />)}
  </g>
);

/** Plaza seen from high above: paving, trees, benches, tiny frozen people (dots with shadows), fountain centre left to caller. */
export const PlazaTop: React.FC<{ cx: number; cy: number }> = ({ cx, cy }) => {
  const r = rng(77);
  return (
    <g>
      <rect x={-2000} y={-2000} width={5080} height={5920} fill="#5a5e62" />
      {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={cx} cy={cy} r={180 + i * 90} fill="none" stroke="#6a6e72" strokeWidth={6} />)}
      {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2, d = 900 + r() * 200; return <g key={`t${i}`}><circle cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} r={110} fill="#3e5a3a" /><circle cx={cx + Math.cos(a) * d - 25} cy={cy + Math.sin(a) * d - 25} r={70} fill="#4e6e46" /></g>; })}
      {Array.from({ length: 60 }).map((_, i) => { const a = r() * Math.PI * 2, d = 380 + r() * 600, px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d; return <g key={`p${i}`}><ellipse cx={px + 10} cy={py + 14} rx={14} ry={7} fill="#000" opacity={0.3} /><circle cx={px} cy={py} r={13} fill={["#7a1e2a", "#3a4a6a", "#4a6a4a", "#8a6a3a", "#5a5a7a"][i % 5]} /><circle cx={px} cy={py} r={7} fill={["#2a1a10", "#5a3a1a", "#1a1410"][i % 3]} /></g>; })}
    </g>
  );
};
