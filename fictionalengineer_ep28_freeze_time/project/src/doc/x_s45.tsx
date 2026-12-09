// Ep.28 S4/S5 props: blueprint backdrop, schematic head profile (eye + nose + lungs), labels, wristwatch,
// a side-view car, a curb, a simple sitting pose helper.
import React from "react";
import { clamp, rng } from "../kit/common";

export const Blueprint: React.FC<{ f: number; c?: string }> = ({ f, c = "#081624" }) => (
  <g>
    <rect x={-1000} y={-1000} width={3080} height={3920} fill={c} />
    {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={-200 + i * 60} y1={-200} x2={-200 + i * 60} y2={2200} stroke="#1a3a5a" strokeWidth={1} opacity={0.5} />)}
    {Array.from({ length: 44 }).map((_, i) => <line key={`h${i}`} x1={-200} y1={-200 + i * 60} x2={1400} y2={-200 + i * 60} stroke="#1a3a5a" strokeWidth={1} opacity={0.5} />)}
    <rect x={-1000} y={-1000} width={3080} height={3920} fill="#3a8aff" opacity={0.02 + 0.01 * Math.sin(f * 0.05)} />
  </g>
);

/** Clean label pill. */
export const Tag: React.FC<{ x: number; y: number; text: string; k?: number; c?: string; size?: number; sub?: string }> = ({ x, y, text, k = 1, c = "#7fd0ff", size = 34, sub }) => {
  if (k <= 0) return null;
  const w = text.length * size * 0.62 + 60;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.5 + (sub ? size * 0.9 : 0)} rx={14} fill="rgba(6,12,22,0.82)" stroke={c} strokeWidth={3} />
      <text x={0} y={size * 0.2} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={size} fill={c} letterSpacing={2}>{text}</text>
      {sub ? <text x={0} y={size * 1.05} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={size * 0.55} fill="#cfe0ee">{sub}</text> : null}
    </g>
  );
};

/** Schematic head + torso profile facing left, outline style. Eye at (x+EYE), nose tip, lungs in chest. */
export const PROFILE = { eye: [-70, -40], nose: [-128, 10], lungs: [10, 420] };
export const Profile: React.FC<{ x: number; y: number; s?: number; eyeLit?: number; lungFill?: number }> = ({ x, y, s = 1, eyeLit = 0, lungFill = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M40,-200 C-60,-210 -110,-140 -110,-60 C-110,-30 -112,-10 -130,10 C-120,22 -108,24 -104,34 C-110,52 -100,64 -98,80 C-96,110 -70,130 -30,130 L-20,190 C-120,210 -200,260 -210,400 L-210,640 L250,640 L250,400 C240,260 160,210 70,190 L70,120 C130,90 160,20 160,-60 C160,-150 120,-198 40,-200 Z"
      fill="#0e2236" stroke="#7fd0ff" strokeWidth={4} />
    {/* eye */}
    <ellipse cx={-70} cy={-40} rx={20} ry={13} fill={eyeLit > 0.5 ? "#dff4ff" : "#0a1420"} stroke="#7fd0ff" strokeWidth={3} />
    <circle cx={-76} cy={-40} r={7} fill={eyeLit > 0.5 ? "#1a3a5a" : "#000"} />
    {eyeLit > 0 ? <circle cx={-70} cy={-40} r={40} fill="#fff6c8" opacity={0.25 * clamp(eyeLit)} /> : null}
    {/* airway + lungs */}
    <path d="M-110,20 C-80,30 -40,40 -10,80 L-10,300" stroke="#7fd0ff" strokeWidth={3} fill="none" strokeDasharray="8 8" opacity={0.7} />
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <path d={`M-10,300 C${-10 + sd * 40},300 ${-10 + sd * 120},330 ${-10 + sd * 120},430 C${-10 + sd * 120},520 ${-10 + sd * 60},540 ${-10 + sd * 20},520 L-10,320 Z`} fill="#0e2236" stroke="#7fd0ff" strokeWidth={3} />
        <path d={`M-10,300 C${-10 + sd * 40},300 ${-10 + sd * 120},330 ${-10 + sd * 120},430 C${-10 + sd * 120},520 ${-10 + sd * 60},540 ${-10 + sd * 20},520 L-10,320 Z`} fill="#ff8a9a" opacity={0.55 * clamp(lungFill)} />
      </g>
    ))}
  </g>
);

/** Wristwatch close-up: hands spin with `minutes`. */
export const Watch: React.FC<{ x: number; y: number; r: number; minutes: number }> = ({ x, y, r, minutes }) => {
  const mA = (minutes % 60) / 60 * 360, hA = (minutes / 720) * 360;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-r * 0.55} y={-r * 1.9} width={r * 1.1} height={r * 3.8} rx={r * 0.2} fill="#3a2a22" />
      <circle cx={0} cy={0} r={r * 1.08} fill="#c8ccd2" />
      <circle cx={0} cy={0} r={r} fill="#f4f2ec" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-r * 0.82} x2={0} y2={-r * (i % 3 ? 0.9 : 0.95)} stroke="#2a2a2a" strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke="#1a1a1a" strokeWidth={9} strokeLinecap="round" transform={`rotate(${hA})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke="#1a1a1a" strokeWidth={5} strokeLinecap="round" transform={`rotate(${mA})`} />
      <circle cx={0} cy={0} r={8} fill="#c81e1e" />
    </g>
  );
};

/** Side-view car (facing left), wheels on y. */
export const CarSide: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#2a5ac8" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-300,-40 C-300,-90 -260,-100 -200,-104 L-120,-180 C-60,-200 80,-200 140,-176 L230,-110 C290,-100 310,-80 310,-40 L310,-10 L-300,-10 Z" fill={c} />
    <path d="M-110,-170 L-30,-184 L-30,-112 L-180,-110 Z M-10,-186 C60,-188 110,-180 150,-160 L210,-112 L-10,-112 Z" fill="#1a2a3a" opacity={0.85} />
    <path d="M-110,-170 L-30,-184" stroke="#fff" strokeWidth={4} opacity={0.4} />
    {[-190, 200].map((wx, i) => <g key={i}><circle cx={wx} cy={-10} r={62} fill="#111" /><circle cx={wx} cy={-10} r={32} fill="#9aa2aa" /></g>)}
    <rect x={-300} y={-70} width={28} height={16} rx={4} fill="#fff6d8" />
    <rect x={290} y={-74} width={22} height={18} rx={4} fill="#c81e1e" />
  </g>
);

/** Rain beads suspended (fixed) inside a region — cheap frozen rain. */
export const Beads: React.FC<{ n?: number; seed?: number; x0?: number; y0?: number; w?: number; h?: number; r?: number; op?: number }> = ({ n = 120, seed = 9, x0 = -100, y0 = -100, w = 1300, h = 2100, r = 4, op = 0.8 }) => {
  const R = rng(seed);
  return <g opacity={op}>{Array.from({ length: n }).map((_, i) => { const x = x0 + R() * w, y = y0 + R() * h, rr = r * (0.6 + R() * 0.8); return <g key={i}><circle cx={x} cy={y} r={rr} fill="url(#t-drop)" /><circle cx={x - rr * 0.3} cy={y - rr * 0.3} r={rr * 0.3} fill="#fff" /></g>; })}</g>;
};
