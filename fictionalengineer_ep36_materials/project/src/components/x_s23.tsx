// Ep36 S2/S3 helpers: I-beam, Art Deco gauge, porthole inset, shake, dust, low-poly playground pieces.
import React from "react";
import { CelFace, Expr } from "./cel";
import { DC } from "../styles/ep36/mat";
import { clamp, hash, sm } from "../styles/ep36/kit";

// camera shake from a list of impact frames (decaying)
export const shake = (f: number, hits: [number, number][]) => {
  let x = 0, y = 0;
  hits.forEach(([t, amp]) => {
    const d = f - t;
    if (d >= 0 && d < 24) {
      const k = amp * Math.exp(-d / 6);
      x += Math.sin(d * 2.7 + t) * k;
      y += Math.cos(d * 3.3 + t * 0.7) * k * 1.3;
    }
  });
  return { x, y };
};

// Chrome I-beam seen from the front (flanges top & bottom); centred at (x,y)
export const IBeam: React.FC<{ x: number; y: number; w?: number; rot?: number; id: string; f: number }> = ({ x, y, w = 560, rot = 0, id, f }) => {
  const sh = (Math.sin(f * 0.07) + 1) / 2;
  const h = 84, fl = 20;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <defs>
        <linearGradient id={`${id}-bm`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f9fc" /><stop offset="0.25" stopColor="#9aa5b1" /><stop offset="0.5" stopColor="#3b424b" /><stop offset="0.7" stopColor="#c9d2dc" /><stop offset="1" stopColor="#59626d" />
        </linearGradient>
        <linearGradient id={`${id}-bs`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity={0} /><stop offset={0.3 + sh * 0.3} stopColor="#fff" stopOpacity={0.55} /><stop offset={0.42 + sh * 0.3} stopColor="#fff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#3a414a" stroke="#14171b" strokeWidth={4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={fl} fill={`url(#${id}-bm)`} stroke="#14171b" strokeWidth={3} />
      <rect x={-w / 2} y={h / 2 - fl} width={w} height={fl} fill={`url(#${id}-bm)`} stroke="#14171b" strokeWidth={3} />
      <rect x={-w / 2 + 6} y={-h / 2 + fl} width={w - 12} height={h - 2 * fl} fill="#646d78" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}-bs)`} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-w / 2 + 30 + i * ((w - 60) / 8)} cy={0} r={5} fill="#c9d2dc" stroke="#22272d" strokeWidth={2} />)}
      <text x={0} y={7} textAnchor="middle" fontFamily="Anton" fontSize={22} letterSpacing={4} fill="#d7ae57">2 TONNES</text>
    </g>
  );
};

// Art Deco gauge: semicircle dial, gold ticks, needle 0..1
export const DecoGauge: React.FC<{ x: number; y: number; r?: number; v: number; label: string; value: string; op?: number }> = ({ x, y, r = 120, v, label, value, op = 1 }) => {
  const a = Math.PI + clamp(v) * Math.PI;
  return (
    <g opacity={op} transform={`translate(${x} ${y})`}>
      <path d={`M${-r - 26},30 V${-10} A${r + 26},${r + 26} 0 0,1 ${r + 26},-10 V30 Z`} fill={DC.black} stroke="url(#dc-gold)" strokeWidth={6} />
      <path d={`M${-r - 14},24 V${-10} A${r + 14},${r + 14} 0 0,1 ${r + 14},-10 V24`} fill="none" stroke="url(#dc-gold)" strokeWidth={2} />
      {Array.from({ length: 15 }, (_, i) => {
        const t = Math.PI + (i / 14) * Math.PI, L = i % 2 ? 14 : 26;
        return <path key={i} d={`M${Math.cos(t) * r},${Math.sin(t) * r} L${Math.cos(t) * (r - L)},${Math.sin(t) * (r - L)}`} stroke={i > 11 ? "#e0553a" : "#d7ae57"} strokeWidth={i % 2 ? 3 : 6} />;
      })}
      {[1, 4, 8].map((n, i) => { const t = Math.PI + ((n - 1) / 7) * Math.PI * 0.93; return <text key={n} x={Math.cos(t) * (r - 48)} y={Math.sin(t) * (r - 48) + 10} textAnchor="middle" fontFamily="Anton" fontSize={24} fill={DC.ivory}>×{n}</text>; })}
      <path d={`M${Math.cos(a + 1.57) * 8},${Math.sin(a + 1.57) * 8} L${Math.cos(a) * (r - 8)},${Math.sin(a) * (r - 8)} L${Math.cos(a - 1.57) * 8},${Math.sin(a - 1.57) * 8} Z`} fill="#f7e6a8" stroke="#6d4c18" strokeWidth={2} />
      <circle r={14} fill="url(#dc-gold)" stroke={DC.black} strokeWidth={3} />
      <text x={0} y={-r - 44} textAnchor="middle" fontFamily="Anton" fontSize={30} letterSpacing={6} fill="#f7e6a8">{label}</text>
      <text x={0} y={78} textAnchor="middle" fontFamily="Anton" fontSize={44} letterSpacing={3} fill={DC.ivory} stroke={DC.black} strokeWidth={5} paintOrder="stroke">{value}</text>
    </g>
  );
};

// Round porthole inset with a cel face
export const Porthole: React.FC<{ x: number; y: number; r?: number; f: number; who: "rayan" | "leah"; expr: Expr; expr2?: Expr; mix?: number; k: number; id: string; ring?: string; bg?: string; talk?: number; look?: [number, number] }> = ({ x, y, r = 130, f, who, expr, expr2, mix, k, id, ring = "url(#dc-gold)", bg = "#123f3f", talk, look }) => {
  if (k <= 0.01) return null;
  const s = sm(k);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * s}) translate(${-x} ${-y})`} opacity={s}>
      <clipPath id={`${id}-c`}><circle cx={x} cy={y} r={r} /></clipPath>
      <circle cx={x} cy={y} r={r + 16} fill={DC.black} stroke={ring} strokeWidth={8} />
      <g clipPath={`url(#${id}-c)`}>
        <rect x={x - r} y={y - r} width={r * 2} height={r * 2} fill={bg} />
        <CelFace who={who} f={f} x={x} y={y + 18} s={0.46} expr={expr} expr2={expr2} mix={mix} id={id} talk={talk} look={look} />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={ring} strokeWidth={3} />
    </g>
  );
};

// dust puffs at floor after an impact
export const Dust: React.FC<{ f: number; t: number; x: number; y: number; spread?: number; c?: string; n?: number }> = ({ f, t, x, y, spread = 220, c = "#d9cfb4", n = 10 }) => {
  const d = f - t;
  if (d < 0 || d > 40) return null;
  const k = d / 40;
  return (
    <g opacity={(1 - k) * 0.7}>
      {Array.from({ length: n }, (_, i) => {
        const sd = i % 2 ? 1 : -1, sp = 0.4 + hash(i * 3.1 + t) * 0.6;
        return <ellipse key={i} cx={x + sd * (40 + spread * sp * sm(k * 1.4))} cy={y - 10 - 60 * sp * k} rx={22 + 40 * k * sp} ry={14 + 24 * k * sp} fill={c} />;
      })}
    </g>
  );
};

// spark burst
export const Spark: React.FC<{ f: number; t: number; x: number; y: number; c?: string }> = ({ f, t, x, y, c = "#fff3c4" }) => {
  const d = f - t;
  if (d < 0 || d > 12) return null;
  const k = d / 12;
  return (
    <g opacity={1 - k}>
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + t; const r0 = 10 + 30 * k, r1 = 30 + 80 * k * (0.6 + hash(i + t) * 0.6); return <path key={i} d={`M${x + Math.cos(a) * r0},${y + Math.sin(a) * r0} L${x + Math.cos(a) * r1},${y + Math.sin(a) * r1}`} stroke={c} strokeWidth={5} strokeLinecap="round" />; })}
      <circle cx={x} cy={y} r={20 * (1 - k)} fill="#fff" />
    </g>
  );
};

export const hexBolt = (x: number, y: number, r: number, rot: number) => {
  let d = "";
  for (let i = 0; i < 6; i++) { const a = rot + (i / 6) * Math.PI * 2; d += `${i ? "L" : "M"}${(x + Math.cos(a) * r).toFixed(1)},${(y + Math.sin(a) * r).toFixed(1)} `; }
  return d + "Z";
};

// cracks fanning out from a point on a floor (perspective-flattened)
export const floorCracks = (x: number, y: number, k: number, seed: number) => {
  let d = "";
  for (let i = 0; i < 7; i++) {
    let a = Math.PI + (i / 6) * Math.PI + (hash(seed + i) - 0.5) * 0.4;
    if (i % 2) a = -a;
    let px = x, py = y;
    d += `M${px.toFixed(1)},${py.toFixed(1)} `;
    const L = (60 + hash(seed * 3 + i) * 120) * k;
    for (let s = 0; s < 4; s++) {
      a += (hash(seed + i * 9 + s) - 0.5) * 0.9;
      px += Math.cos(a) * L / 4; py += Math.sin(a) * L / 4 * 0.35;
      d += `L${px.toFixed(1)},${py.toFixed(1)} `;
    }
  }
  return d;
};
