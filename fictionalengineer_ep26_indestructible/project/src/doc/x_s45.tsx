// Ep.26 S4/S5 props: a clean semi-transparent anatomy figure (skin, muscles, skeleton, organs), a microscopic cell
// field with the FICTIONAL protective lattice and a stress wave through it, a bone-bending inset, an empty plain,
// a collapsed underground structure with a pinning beam, an oxygen display and "still needed" icons.
import React from "react";
import { rng, clamp } from "../kit/common";

export const X45Defs: React.FC = () => (
  <>
    <linearGradient id="x5-lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#06121c" /><stop offset="1" stopColor="#0c2230" /></linearGradient>
    <radialGradient id="x5-cell" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#f2b8a8" /><stop offset="0.7" stopColor="#d07a6a" /><stop offset="1" stopColor="#a8584a" /></radialGradient>
    <radialGradient id="x5-nuc" cx="0.4" cy="0.35" r="0.6"><stop offset="0" stopColor="#9a5aa8" /><stop offset="1" stopColor="#5a2a6a" /></radialGradient>
    <linearGradient id="x5-plain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3a44" /><stop offset="0.55" stopColor="#7a6a5a" /><stop offset="1" stopColor="#a08a6a" /></linearGradient>
    <linearGradient id="x5-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a5a46" /><stop offset="1" stopColor="#3a3024" /></linearGradient>
    <linearGradient id="x5-under" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0a0c" /><stop offset="1" stopColor="#1a1814" /></linearGradient>
  </>
);

/**
 * Scientific anatomy figure, front view. (x, y) = feet centre, H = height. Layer weights 0..1: skin, muscle,
 * bone, organ. hi = which part is highlighted ("cells" | "bones" | "organs" | "").
 */
export const Anatomy: React.FC<{ x: number; y: number; H: number; f: number; skin?: number; muscle?: number; bone?: number; organ?: number; hi?: string }> = ({ x, y, H, f, skin = 1, muscle = 1, bone = 1, organ = 1, hi = "" }) => {
  const u = H / 1000; // design in a 1000-tall space, feet at 0
  const pulse = 0.6 + 0.4 * Math.sin(f * 0.25);
  const boneC = hi === "bones" ? "#fff6d8" : "#e8e2d0";
  const orgK = hi === "organs" ? 1 : 0.75;
  return (
    <g transform={`translate(${x} ${y}) scale(${u})`}>
      {/* skin outline */}
      <g opacity={clamp(skin)}>
        <path d="M0,-1000 C-40,-1000 -62,-972 -62,-930 C-62,-890 -44,-866 -26,-858 L-26,-838 C-90,-830 -130,-812 -140,-780 L-176,-560 C-182,-520 -170,-470 -160,-440 L-146,-440 C-148,-480 -146,-520 -136,-560 L-110,-700 L-108,-520 C-112,-470 -100,-440 -92,-420 L-80,-20 L-20,-20 L-8,-400 L8,-400 L20,-20 L80,-20 L92,-420 C100,-440 112,-470 108,-520 L110,-700 L136,-560 C146,-520 148,-480 146,-440 L160,-440 C170,-470 182,-520 176,-560 L140,-780 C130,-812 90,-830 26,-838 L26,-858 C44,-866 62,-890 62,-930 C62,-972 40,-1000 0,-1000 Z" fill="#7fc8e8" fillOpacity={0.12} stroke="#9fdcf4" strokeWidth={3} />
      </g>
      {/* muscles: fibre bands on limbs + torso */}
      <g opacity={0.55 * clamp(muscle)}>
        {[[-125, -760, -150, -470], [125, -760, 150, -470], [-50, -400, -50, -40], [50, -400, 50, -40]].map(([x1, y1, x2, y2], i) => (
          <g key={i}>{[-14, 0, 14].map((o, j) => <line key={j} x1={x1 + o} y1={y1} x2={x2 + o} y2={y2} stroke="#d86a5a" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}</g>
        ))}
        <path d="M-96,-800 C-60,-780 60,-780 96,-800 L88,-560 C40,-540 -40,-540 -88,-560 Z" fill="#c85a4a" opacity={0.35} />
        {[-1, 1].map((sgn, i) => <path key={`c${i}`} d={`M${sgn * 92},-560 L${sgn * 40},-430`} stroke="#e8d8c0" strokeWidth={4} opacity={0.7} />)}
      </g>
      {/* skeleton */}
      <g opacity={clamp(bone)} stroke={boneC} fill="none" strokeLinecap="round">
        <ellipse cx={0} cy={-930} rx={46} ry={56} strokeWidth={8} fill="#e8e2d0" fillOpacity={0.15} />
        <line x1={0} y1={-870} x2={0} y2={-430} strokeWidth={10} strokeDasharray="14 6" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0,${-790 + i * 34} C-60,${-800 + i * 34} -96,${-770 + i * 34} -92,${-740 + i * 34} M0,${-790 + i * 34} C60,${-800 + i * 34} 96,${-770 + i * 34} 92,${-740 + i * 34}`} strokeWidth={5} />)}
        <path d="M-120,-810 L120,-810" strokeWidth={8} />
        <path d="M-70,-430 C-60,-470 60,-470 70,-430 C60,-400 -60,-400 -70,-430 Z" strokeWidth={8} />
        {[[-128, -800, -148, -640, -160, -470], [128, -800, 148, -640, 160, -470]].map(([a, b, c, d, e, g], i) => <path key={`a${i}`} d={`M${a},${b} L${c},${d} L${e},${g}`} strokeWidth={9} />)}
        {[[-48, -420, -52, -220, -50, -30], [48, -420, 52, -220, 50, -30]].map(([a, b, c, d, e, g], i) => <path key={`l${i}`} d={`M${a},${b} L${c},${d} L${e},${g}`} strokeWidth={12} />)}
        {hi === "bones" ? <g opacity={0.35 * pulse}><line x1={-50} y1={-420} x2={-50} y2={-30} stroke="#fff" strokeWidth={30} /><line x1={50} y1={-420} x2={50} y2={-30} stroke="#fff" strokeWidth={30} /></g> : null}
      </g>
      {/* organs */}
      <g opacity={clamp(organ) * orgK}>
        <ellipse cx={0} cy={-940} rx={34} ry={30} fill="#e8a0b8" opacity={0.7} />
        <ellipse cx={-38} cy={-700} rx={34} ry={62} fill="#e88a8a" opacity={0.55} />
        <ellipse cx={38} cy={-700} rx={34} ry={62} fill="#e88a8a" opacity={0.55} />
        <path d="M-6,-690 C-30,-720 -40,-680 -10,-650 L6,-636 C20,-660 34,-690 14,-700 Z" fill="#d83a3a" opacity={0.85 * (0.85 + 0.15 * pulse)} />
        <path d="M-60,-610 C-20,-626 50,-620 62,-590 C40,-570 -20,-570 -60,-584 Z" fill="#a8503a" opacity={0.7} />
        <path d="M-50,-560 C-30,-520 30,-520 50,-560 C40,-500 -40,-500 -50,-560 Z M-40,-520 C-10,-470 20,-470 40,-500" fill="#e8b890" opacity={0.6} stroke="#d8a080" strokeWidth={4} />
        {hi === "organs" ? <circle cx={0} cy={-660} r={150} fill="none" stroke="#ffd98a" strokeWidth={6} strokeDasharray="12 10" strokeDashoffset={-f * 3} /> : null}
      </g>
      {hi === "cells" ? <circle cx={-150} cy={-620} r={40} fill="none" stroke="#ffd98a" strokeWidth={6} /> : null}
    </g>
  );
};

/** Microscopic cell field (fills ±800 around cx,cy). stress = 0..1 wave from the left; lattice = 0..1 visibility. */
export const CellField: React.FC<{ cx: number; cy: number; f: number; lattice: number; stress?: number; press?: number }> = ({ cx, cy, f, lattice, stress = 0, press = 0 }) => {
  const r = rng(45);
  const cells: { x: number; y: number; rr: number }[] = [];
  for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) cells.push({ x: cx - 600 + i * 230 + (j % 2) * 115 + (r() - 0.5) * 30, y: cy - 900 + j * 210 + (r() - 0.5) * 30, rr: 84 + r() * 14 });
  const waveX = cx - 900 + stress * 2200;
  return (
    <g>
      <rect x={cx - 1200} y={cy - 1400} width={2400} height={2800} fill="#2a0e14" />
      {cells.map((c, i) => {
        const near = Math.max(0, 1 - Math.abs(c.x - waveX) / 260) * (stress > 0 && stress < 1 ? 1 : 0);
        const sq = 1 - press * 0.04 * near; // cells keep their shape (tiny, elastic give)
        return (
          <g key={i} transform={`translate(${c.x} ${c.y}) scale(${sq} ${1 / sq})`}>
            <circle r={c.rr} fill="url(#x5-cell)" opacity={0.95} />
            <circle r={c.rr} fill="none" stroke="#ffd8c8" strokeWidth={3} opacity={0.6} />
            <circle cx={-8} cy={-6} r={c.rr * 0.34} fill="url(#x5-nuc)" />
            {Array.from({ length: 4 }).map((_, k) => <circle key={k} cx={Math.cos(k * 1.7 + i) * c.rr * 0.6} cy={Math.sin(k * 1.7 + i) * c.rr * 0.6} r={5} fill="#f8d0c0" opacity={0.7} />)}
          </g>
        );
      })}
      {/* FICTIONAL lattice: links between neighbouring cells */}
      {lattice > 0 ? (
        <g opacity={clamp(lattice)}>
          {cells.map((a, i) => cells.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < 260).map((b, j) => {
            const mx = (a.x + b.x) / 2, near = Math.max(0, 1 - Math.abs(mx - waveX) / 220) * (stress > 0 && stress < 1 ? 1 : 0);
            return <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={near > 0.05 ? "#ffd98a" : "#9fe8ff"} strokeWidth={3 + near * 6} opacity={0.55 + near * 0.45} />;
          }))}
          {cells.map((c, i) => <circle key={`h${i}`} cx={c.x} cy={c.y} r={c.rr + 10} fill="none" stroke="#9fe8ff" strokeWidth={2} strokeDasharray="6 8" opacity={0.6} />)}
        </g>
      ) : null}
    </g>
  );
};

/** Bone under a bending load (inset). load 0..1 arrow press; it barely deflects. */
export const BoneInset: React.FC<{ x: number; y: number; load: number; f: number; k?: number }> = ({ x, y, load, f, k = 1 }) => {
  if (k <= 0) return null;
  const sag = load * 4; // px — a tiny elastic give, no break
  return (
    <g transform={`translate(${x} ${y})`} opacity={clamp(k)}>
      <rect x={-300} y={-170} width={600} height={340} rx={18} fill="rgba(6,14,22,0.85)" stroke="#9fe8ff" strokeWidth={3} />
      <path d={`M-220,0 Q0,${sag} 220,0`} stroke="#efe8d6" strokeWidth={46} fill="none" strokeLinecap="round" />
      <circle cx={-232} cy={-14} r={30} fill="#efe8d6" /><circle cx={-232} cy={14} r={30} fill="#efe8d6" />
      <circle cx={232} cy={-14} r={30} fill="#efe8d6" /><circle cx={232} cy={14} r={30} fill="#efe8d6" />
      <path d={`M-200,0 Q0,${sag} 200,0`} stroke="#9fe8ff" strokeWidth={3} strokeDasharray="8 8" strokeDashoffset={-f * 2} fill="none" opacity={0.8} />
      <g transform={`translate(0 ${-120 + load * 50})`}><path d="M0,0 L0,40 M-18,22 L0,46 L18,22" stroke="#ff7a5a" strokeWidth={8} fill="none" /></g>
      <text x={0} y={-130} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={22} letterSpacing={3} fill="#ff9a7a">HUGE LOAD</text>
      <text x={0} y={120} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} letterSpacing={2} fill="#9fe8ff">BONE: NO FRACTURE</text>
    </g>
  );
};

/** Empty plain at dusk with a horizon at hy. */
export const Plain: React.FC<{ f: number; hy?: number }> = ({ f, hy = 1100 }) => {
  const r = rng(8);
  return (
    <g>
      <rect x={-1400} y={-1400} width={3900} height={hy + 1400} fill="url(#x5-plain)" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={((i * 700 + f * 0.6) % 2800) - 900} cy={300 + i * 160} rx={300} ry={50} fill="#5a5260" opacity={0.6} />)}
      <path d={`M-1400,${hy} L-600,${hy - 60} L-200,${hy - 20} L300,${hy - 90} L900,${hy - 30} L1500,${hy - 70} L2500,${hy} Z`} fill="#4a4040" />
      <rect x={-1400} y={hy} width={3900} height={1800} fill="url(#x5-ground)" />
      {Array.from({ length: 60 }).map((_, i) => { const y = hy + 20 + r() * 900, x = -1200 + r() * 3400; return <ellipse key={i} cx={x} cy={y} rx={8 + (y - hy) * 0.05} ry={3 + (y - hy) * 0.01} fill="#2e261c" opacity={0.6} />; })}
    </g>
  );
};

/** Collapsed underground structure: dark tunnel, broken slabs, rebar, a heavy beam pinning across (x0..x1 at y). */
export const Collapse: React.FC<{ f: number; beamY: number; shake?: number; light?: number }> = ({ f, beamY, shake = 0, light = 1 }) => {
  const r = rng(5);
  const sx = shake * Math.sin(f * 2.3) * 3;
  return (
    <g>
      <rect x={-1200} y={-1200} width={3500} height={4400} fill="url(#x5-under)" />
      <path d="M-200,400 L1280,300 L1280,500 L-200,620 Z" fill="#2a2620" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-100 + r() * 1300},${600 + r() * 700} l${60 + r() * 140},${-20 - r() * 60} l${40 + r() * 80},${80 + r() * 40} l${-120 - r() * 80},${30} Z`} fill={i % 2 ? "#4a443a" : "#3a352e"} stroke="#24201a" strokeWidth={3} />)}
      {Array.from({ length: 8 }).map((_, i) => <line key={`r${i}`} x1={r() * 1080} y1={500 + r() * 400} x2={r() * 1080} y2={600 + r() * 500} stroke="#6a3a24" strokeWidth={5} opacity={0.8} />)}
      {/* debris pile below the beam */}
      <path d={`M-200,${beamY + 30} Q200,${beamY - 40} 540,${beamY + 10} T1280,${beamY - 20} L1280,2200 L-200,2200 Z`} fill="#3e382e" />
      {Array.from({ length: 30 }).map((_, i) => <path key={`p${i}`} d={`M${-100 + r() * 1300},${beamY + 40 + r() * 500} l${20 + r() * 50},${-10 - r() * 30} l${20 + r() * 30},${30} Z`} fill="#58504a" />)}
      {/* heavy concrete beam */}
      <g transform={`translate(${sx} 0) rotate(-6 540 ${beamY})`}>
        <rect x={-120} y={beamY - 70} width={1300} height={140} fill="#6a665c" stroke="#3a3832" strokeWidth={6} />
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-80 + i * 130} cy={beamY - 20 + (i % 3) * 20} r={6} fill="#4a463e" />)}
        <path d={`M1180,${beamY - 70} l40,-20 l-10,60 l20,40 l-50,60`} stroke="#6a3a24" strokeWidth={6} fill="none" />
      </g>
      <ellipse cx={540} cy={beamY - 300} rx={500} ry={420} fill="#c8a870" opacity={0.08 * light} />
    </g>
  );
};

/** Oxygen display: level 0..1, shows % and LOW when below 0.15. */
export const OxygenDisplay: React.FC<{ x: number; y: number; level: number; f: number; k?: number }> = ({ x, y, level, f, k = 1 }) => {
  if (k <= 0) return null;
  const low = level < 0.15;
  const blink = low && Math.floor(f / 8) % 2 === 0;
  const c = low ? "#ff4a3a" : level < 0.4 ? "#ffb02a" : "#5fe0ff";
  return (
    <g transform={`translate(${x} ${y})`} opacity={clamp(k)}>
      <rect x={-260} y={-130} width={520} height={260} rx={18} fill="rgba(6,10,14,0.88)" stroke={c} strokeWidth={4} />
      <text x={-220} y={-80} fontFamily="Montserrat" fontWeight={700} fontSize={26} letterSpacing={4} fill="#cfd8e0">AIR SUPPLY · O₂</text>
      <text x={-220} y={10} fontFamily="Montserrat" fontWeight={800} fontSize={80} fill={c}>{Math.round(level * 21)}%</text>
      <text x={220} y={10} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={44} fill={c} opacity={blink ? 1 : low ? 0.35 : 0}>LOW</text>
      <rect x={-220} y={50} width={440} height={30} rx={8} fill="#1a2028" />
      <rect x={-220} y={50} width={440 * clamp(level)} height={30} rx={8} fill={c} />
      <text x={0} y={112} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={18} letterSpacing={2} fill="#8a96a8">NORMAL AIR ≈ 21% · OXYGEN RUNNING DOWN</text>
    </g>
  );
};

/** "STILL NEEDED" needs icons: oxygen, food, water. k[i] reveal each. */
export const NeedIcons: React.FC<{ x: number; y: number; k: [number, number, number] }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y})`}>
    {[
      { lab: "OXYGEN", draw: <g><circle cx={0} cy={0} r={34} fill="none" stroke="#9fe8ff" strokeWidth={6} /><text x={0} y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={32} fill="#9fe8ff">O₂</text></g> },
      { lab: "FOOD", draw: <g><circle cx={0} cy={4} r={30} fill="#d84a3a" /><path d="M0,-26 q6,-14 16,-16" stroke="#5a8a3a" strokeWidth={6} fill="none" /></g> },
      { lab: "WATER", draw: <path d="M0,-38 C18,-12 30,4 30,16 C30,34 16,44 0,44 C-16,44 -30,34 -30,16 C-30,4 -18,-12 0,-38 Z" fill="#4aa8e8" /> },
    ].map((it, i) => (
      <g key={i} transform={`translate(${(i - 1) * 230} 0) scale(${0.8 + 0.2 * clamp(k[i])})`} opacity={clamp(k[i])}>
        <rect x={-95} y={-70} width={190} height={190} rx={20} fill="rgba(6,10,14,0.8)" stroke="#cfd8e0" strokeWidth={2} />
        {it.draw}
        <text x={0} y={88} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={24} letterSpacing={2} fill="#fff">{it.lab}</text>
      </g>
    ))}
  </g>
);

/** Short caption chip. */
export const Chip: React.FC<{ x: number; y: number; text: string; k: number; c?: string; size?: number }> = ({ x, y, text, k, c = "#9fe8ff", size = 28 }) => {
  if (k <= 0) return null;
  const w = text.length * size * 0.76 + 60;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-size * 1.1} width={w} height={size * 2} rx={12} fill="rgba(6,10,16,0.8)" stroke={c} strokeWidth={2.5} />
      <text x={0} y={size * 0.35} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={size} letterSpacing={2} fill={c}>{text}</text>
    </g>
  );
};
