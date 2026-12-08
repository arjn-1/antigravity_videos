// Ep.26 S2/S3 helpers: gear overlays for the protagonist (dive helmet + air tank, sealed space helmet + O2 pack),
// a whale, a spacecraft, Earth's limb + stars, a collapsed-building disaster zone, hi-vis rescuers, steel beams
// catching firelight, frost crystals, and a small label pill.
import React from "react";
import { rng, clamp } from "../kit/common";
import { Person } from "./people";

/** Overlay drawn in the SAME place/size as a Person (x feet-centre, y feet, h height). kind: dive | space. */
export const Gear: React.FC<{ x: number; y: number; h: number; kind: "dive" | "space"; rot?: number; f?: number }> = ({ x, y, h, kind, rot = 0, f = 0 }) => {
  const s = h / 790;
  const space = kind === "space";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* tank / pack on the back (visible at the side) */}
      <rect x={52} y={-640} width={56} height={230} rx={24} fill={space ? "#dfe4ea" : "#e8c02a"} stroke="#3a3a3a" strokeWidth={4} />
      <rect x={60} y={-660} width={40} height={24} rx={6} fill="#5a5e66" />
      {/* hose to helmet */}
      <path d="M80,-650 C90,-700 60,-720 40,-700" stroke="#2a2a2a" strokeWidth={10} fill="none" />
      {/* helmet */}
      <circle cx={0} cy={-692} r={78} fill={space ? "#e8ecf0" : "#3a4048"} />
      <ellipse cx={0} cy={-692} rx={60} ry={64} fill="#9fd8f0" opacity={space ? 0.28 : 0.22} />
      <path d="M-40,-736 Q-10,-752 24,-742" stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
      <rect x={-70} y={-624} width={140} height={22} rx={10} fill={space ? "#c8ccd2" : "#2a2e34"} />
      {space ? <circle cx={-60} cy={-560} r={10} fill={Math.sin(f * 0.2) > 0 ? "#5fe07a" : "#2a6a3a"} /> : null}
    </g>
  );
};

/** Humpback-like whale swimming right (x centre, y centre, s scale ~1 → 900px long). */
export const Whale: React.FC<{ x: number; y: number; s?: number; f: number; flip?: boolean }> = ({ x, y, s = 1, f, flip }) => {
  const tail = Math.sin(f * 0.08) * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-450,0 C-380,-120 -100,-170 150,-130 C320,-100 430,-40 460,10 C420,60 300,90 150,95 C-100,110 -350,80 -450,0 Z" fill="#2a3a4a" />
      <path d="M-420,20 C-300,70 0,105 150,92 C300,85 420,50 455,18 C380,40 200,60 0,62 C-200,62 -350,40 -420,20 Z" fill="#c8d4dc" opacity={0.55} />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${120 - i * 40},60 L${90 - i * 40},100`} stroke="#8a9aa8" strokeWidth={5} opacity={0.6} />)}
      <circle cx={330} cy={-20} r={10} fill="#0a1218" />
      <path d={`M-60,40 C-40,120 20,190 80,210 C40,150 30,100 30,50 Z`} fill="#3a4a5a" />
      <g transform={`translate(-440 0) rotate(${tail})`}><path d="M0,0 C-60,-40 -150,-110 -210,-90 C-160,-50 -110,-10 -90,0 C-110,10 -160,50 -210,90 C-150,110 -60,40 0,0 Z" fill="#2a3a4a" /></g>
    </g>
  );
};

/** Earth limb + atmosphere glow at the bottom of the frame, stars above. */
export const EarthLimb: React.FC<{ f: number; cy?: number; R?: number }> = ({ f, cy = 3300, R = 2400 }) => {
  const r = rng(77);
  return (
    <g>
      <rect x={-1500} y={-1500} width={4100} height={5000} fill="#02030a" />
      {Array.from({ length: 160 }).map((_, i) => <circle key={i} cx={-500 + r() * 2100} cy={-500 + r() * 2600} r={0.8 + r() * 2} fill="#fff" opacity={0.4 + 0.6 * r()} />)}
      <circle cx={540} cy={cy} r={R + 40} fill="#5ab8ff" opacity={0.25} />
      <circle cx={540} cy={cy} r={R + 14} fill="#8fd8ff" opacity={0.35} />
      <circle cx={540} cy={cy} r={R} fill="#1a4a8a" />
      <g transform={`rotate(${f * 0.05} 540 ${cy})`}>
        {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2; const px = 540 + Math.cos(a) * R * 0.9, py = cy + Math.sin(a) * R * 0.9; return <ellipse key={i} cx={px} cy={py} rx={260} ry={120} fill="#3a7a4a" opacity={0.4} transform={`rotate(${(a * 180) / Math.PI} ${px} ${py})`} />; })}
        {Array.from({ length: 18 }).map((_, i) => { const a = (i / 18) * Math.PI * 2 + 0.3; const px = 540 + Math.cos(a) * R * 0.97, py = cy + Math.sin(a) * R * 0.97; return <ellipse key={`c${i}`} cx={px} cy={py} rx={200} ry={40} fill="#ffffff" opacity={0.55} transform={`rotate(${(a * 180) / Math.PI + 90} ${px} ${py})`} />; })}
      </g>
    </g>
  );
};

/** Spacecraft module with solar arrays; (x,y) centre, s scale. */
export const Spacecraft: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((d) => (
      <g key={d}>
        <rect x={d > 0 ? 260 : -760} y={-14} width={500} height={28} fill="#8a8e96" />
        {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={(d > 0 ? 290 : -740) + i * 92} y={-120} width={84} height={240} fill="#1e3a6a" stroke="#c8ccd2" strokeWidth={4} />)}
      </g>
    ))}
    <rect x={-260} y={-110} width={520} height={220} rx={40} fill="#e8eaee" stroke="#9aa0a8" strokeWidth={6} />
    {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={-200 + i * 100} y1={-110} x2={-200 + i * 100} y2={110} stroke="#b8bcc4" strokeWidth={4} />)}
    <circle cx={-150} cy={0} r={34} fill="#2a3a5a" stroke="#9aa0a8" strokeWidth={6} />
    <rect x={180} y={-60} width={60} height={120} rx={10} fill="#c8ccd2" stroke="#8a8e96" strokeWidth={4} />
    <rect x={120} y={110} width={30} height={50} fill="#d8a82a" />
  </g>
);

/** Collapsed building / disaster zone (ground at y). */
export const Rubble: React.FC<{ f: number; y?: number; pan?: number }> = ({ f, y = 1600, pan = 0 }) => {
  const r = rng(41);
  return (
    <g transform={`translate(${-pan} 0)`}>
      <rect x={-1600} y={-1600} width={4400} height={y + 1600} fill="#3a3632" />
      {/* broken building shells */}
      {[-700, -200, 500, 1100, 1600].map((x, i) => (
        <g key={i}>
          <path d={`M${x},${y} L${x},${y - 700 - i * 60} L${x + 120},${y - 760 - i * 40} L${x + 200},${y - 600} L${x + 320},${y - 680} L${x + 380},${y} Z`} fill={i % 2 ? "#4a4640" : "#55504a"} />
          {Array.from({ length: 4 }).map((_, j) => <rect key={j} x={x + 40 + (j % 2) * 160} y={y - 560 + Math.floor(j / 2) * 200} width={90} height={110} fill="#1e1c1a" />)}
          {Array.from({ length: 5 }).map((_, j) => <line key={`r${j}`} x1={x + 200 + j * 20} y1={y - 600} x2={x + 210 + j * 24} y2={y - 680 - j * 10} stroke="#6a3a22" strokeWidth={4} />)}
        </g>
      ))}
      {/* tilted slabs + rubble on the ground */}
      {Array.from({ length: 10 }).map((_, i) => <rect key={`s${i}`} x={-1200 + i * 320 + r() * 80} y={y - 80 - r() * 60} width={220 + r() * 120} height={40 + r() * 30} fill="#6a6660" transform={`rotate(${-20 + r() * 40} ${-1100 + i * 320} ${y - 60})`} />)}
      <rect x={-1600} y={y} width={4400} height={1600} fill="#2e2c28" />
      {Array.from({ length: 50 }).map((_, i) => <path key={`p${i}`} d={`M${-1200 + r() * 3600},${y + 10 + r() * 500} l${14 + r() * 30},-${10 + r() * 16} l${16 + r() * 20},${12} Z`} fill={i % 2 ? "#6a6660" : "#4a4640"} />)}
      {/* smoke columns */}
      {[-400, 700, 1400].map((x, i) => Array.from({ length: 6 }).map((_, j) => { const yy = y - 300 - ((f * (1.2 + i * 0.3) + j * 160) % 1000); return <circle key={`m${i}-${j}`} cx={x + Math.sin(f * 0.02 + j) * 60 + j * 20} cy={yy} r={120 + j * 30} fill="#2a2826" opacity={0.35} />; }))}
    </g>
  );
};

/** A rescuer in hi-vis (small, standing, optional flashlight). */
export const Rescuer: React.FC<{ x: number; y: number; h: number; f: number; light?: boolean; flip?: boolean }> = ({ x, y, h, f, light, flip }) => (
  <g>
    <Person outfit="worker" x={x} y={y} h={h} c="#ff8a1a" c2="#1e2a44" skin="#a8764e" hair="#1a1410" head="cap" headC="#f2d22a" t={f} flip={flip} />
    <rect x={x - h * 0.09} y={y - h * 0.62} width={h * 0.18} height={h * 0.03} fill="#e8f0f0" opacity={0.9} />
    {light ? <path d={`M${x + (flip ? -1 : 1) * h * 0.12},${y - h * 0.55} l${(flip ? -1 : 1) * h * 1.2},${-h * 0.15} l0,${h * 0.35} Z`} fill="#fff6d8" opacity={0.18} /> : null}
  </g>
);

/** Frost crystals scattered over a region (ice on surroundings). */
export const Frost: React.FC<{ x0: number; y0: number; x1: number; y1: number; n?: number; k?: number }> = ({ x0, y0, x1, y1, n = 40, k = 1 }) => {
  const r = rng(19);
  return <g opacity={clamp(k)}>{Array.from({ length: n }).map((_, i) => { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), s = 6 + r() * 14; return <g key={i} stroke="#eaf6ff" strokeWidth={2} opacity={0.8}><line x1={x - s} y1={y} x2={x + s} y2={y} /><line x1={x - s * 0.5} y1={y - s * 0.87} x2={x + s * 0.5} y2={y + s * 0.87} /><line x1={x - s * 0.5} y1={y + s * 0.87} x2={x + s * 0.5} y2={y - s * 0.87} /></g>; })}</g>;
};

/** Small label pill at screen position. */
export const Pill: React.FC<{ x: number; y: number; text: string; k?: number; c?: string; w?: number }> = ({ x, y, text, k = 1, c = "#7fe8ff", w }) => {
  if (k <= 0) return null;
  const W = w ?? text.length * 17 + 60;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-W / 2} y={-30} width={W} height={60} rx={30} fill="rgba(6,10,16,0.75)" stroke={c} strokeWidth={2.5} />
      <text x={0} y={9} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} letterSpacing={2} fill="#fff">{text}</text>
    </g>
  );
};

/** Steel beam catching firelight (diagonal), for reflections in the fire shot. */
export const LitBeam: React.FC<{ x1: number; y1: number; x2: number; y2: number; f: number; w?: number }> = ({ x1, y1, x2, y2, f, w = 40 }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2a2420" strokeWidth={w} />
    <line x1={x1} y1={y1 + w * 0.3} x2={x2} y2={y2 + w * 0.3} stroke="#ffb05a" strokeWidth={w * 0.18} opacity={0.5 + 0.4 * Math.abs(Math.sin(f * 0.35))} />
  </g>
);
