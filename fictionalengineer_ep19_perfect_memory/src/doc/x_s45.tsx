// Ep.19 S4/S5 helpers: the dim night room, memory-fragment vignettes (drawn in a local w×h box for MemFrame),
// the concert ticket that triggers recall, and a stylised side-view brain with lobes, gyri, hippocampus and a neural net.
import React from "react";
import { Person, CAST } from "./people";
import { rng, clamp } from "../kit/common";

// ---------------------------------------------------------------- room
export const NightRoom: React.FC<{ f: number; lampK?: number }> = ({ f, lampK = 1 }) => {
  const r = rng(4);
  return (
    <g>
      <rect x={-600} y={-600} width={2300} height={3200} fill="#121a2a" />
      {/* window with rain */}
      <rect x={640} y={330} width={380} height={560} rx={8} fill="#0a1222" stroke="#2a3448" strokeWidth={18} />
      <path d="M830,330 V890 M640,610 H1020" stroke="#2a3448" strokeWidth={10} />
      {Array.from({ length: 40 }).map((_, i) => {
        const x = 650 + r() * 360, y0 = 340 + ((r() * 540 + f * (8 + r() * 6)) % 540);
        return <path key={i} d={`M${x},${y0} l-4,22`} stroke="#6a84a8" strokeWidth={2} opacity={0.5} />;
      })}
      {Array.from({ length: 14 }).map((_, i) => <rect key={`c${i}`} x={660 + r() * 340} y={760 + r() * 110} width={8} height={10} fill="#ffd98a" opacity={0.35} />)}
      {/* lamp glow pool */}
      <ellipse cx={210} cy={1060} rx={520} ry={420} fill="#ffc27a" opacity={0.16 * lampK} />
      <ellipse cx={210} cy={1060} rx={260} ry={220} fill="#ffd9a0" opacity={0.14 * lampK} />
      {/* floor */}
      <rect x={-600} y={1520} width={2300} height={1100} fill="#0d1320" />
    </g>
  );
};

/** A floor/side-table lamp with shade, glow strength k. */
export const TableLamp: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-80} y={0} width={160} height={260} fill="#2a2018" />
    <rect x={-90} y={-12} width={180} height={16} fill="#3a2e22" />
    <rect x={-8} y={-160} width={16} height={150} fill="#a88a4a" />
    <path d="M-80,-160 L80,-160 L56,-270 L-56,-270 Z" fill="#f2d8a8" opacity={0.6 + 0.4 * k} />
    <ellipse cx={0} cy={-150} rx={120} ry={30} fill="#fff0c8" opacity={0.25 * k} />
  </g>
);

/** Sofa back + seat in front of which she sits (covers her lower body). */
export const Sofa: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={40} y={y - 360} width={1000} height={320} rx={70} fill="#2a3550" />
    <rect x={-20} y={y - 120} width={1120} height={260} rx={60} fill="#33405e" />
    <rect x={-40} y={y - 300} width={140} height={420} rx={60} fill="#3a4868" />
    <rect x={980} y={y - 300} width={140} height={420} rx={60} fill="#3a4868" />
    <rect x={-60} y={y + 120} width={1200} height={500} fill="#0d1320" />
  </g>
);

/** The old concert ticket that triggers the first memory. */
export const Ticket: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number }> = ({ x, y, s = 1, rot = -8, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 ? <ellipse cx={0} cy={0} rx={220} ry={120} fill="#ffd98a" opacity={0.35 * glow} /> : null}
    <path d="M-140,-60 H140 V-16 a16,16 0 0 0 0,32 V60 H-140 V16 a16,16 0 0 0 0,-32 Z" fill="#e8d8b0" />
    <path d="M70,-60 V60" stroke="#8a7a5a" strokeWidth={3} strokeDasharray="8 6" />
    <rect x={-124} y={-46} width={180} height={18} fill="#a8483a" />
    <text x={-34} y={0} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={22} fill="#2a2018">LIVE · ROW 12</text>
    <text x={-34} y={32} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={16} fill="#5a4a38">ADMIT ONE</text>
    <text x={105} y={8} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={18} fill="#a8483a" transform="rotate(-90 105 0)">2019</text>
  </g>
);

// ---------------------------------------------------------------- memory vignettes (local box 0..w, 0..h)
const RoomBg: React.FC<{ w: number; h: number; c: string; c2: string }> = ({ w, h, c, c2 }) => (
  <g><rect width={w} height={h} fill={c} /><rect y={h * 0.72} width={w} height={h * 0.28} fill={c2} /></g>
);
/** An awkward conversation: two people, one cringing with a hand on her face. */
export const VAwkward: React.FC<{ w: number; h: number; f: number }> = ({ w, h, f }) => (
  <g>
    <RoomBg w={w} h={h} c="#4a5a72" c2="#2a3446" />
    <rect x={w * 0.62} y={h * 0.2} width={w * 0.22} height={h * 0.3} fill="#6a7a92" />
    <Person {...CAST.memo} x={w * 0.34} y={h * 0.98} h={h * 0.95} aL={150} eL={-110} mood="worried" t={f} />
    <Person outfit="suitM" skin="#c98f66" hair="#3a2a1a" c="#3a3a46" c2="#2a2a30" x={w * 0.72} y={h * 0.98} h={h * 0.95} talk t={f} facing={-0.5} />
    <text x={w * 0.75} y={h * 0.16} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={h * 0.12} fill="#fff" opacity={0.8}>…?</text>
  </g>
);
/** A painful argument: two dark silhouettes, raised hands (no violence), red-tinged light. */
export const VArgument: React.FC<{ w: number; h: number; f: number }> = ({ w, h, f }) => (
  <g>
    <RoomBg w={w} h={h} c="#5a2a30" c2="#2a1418" />
    <ellipse cx={w * 0.5} cy={h * 0.35} rx={w * 0.4} ry={h * 0.3} fill="#a8484a" opacity={0.4} />
    <g opacity={0.92}>
      <Person outfit="modern" skin="#1a1216" hair="#1a1216" c="#1a1216" c2="#1a1216" x={w * 0.3} y={h * 0.98} h={h * 0.95} aR={70 + Math.sin(f * 0.3) * 15} eR={40} facing={0.4} />
      <Person outfit="modern" skin="#1a1216" hair="#1a1216" c="#1a1216" c2="#1a1216" hairLong x={w * 0.7} y={h * 0.98} h={h * 0.95} aL={60 + Math.cos(f * 0.3) * 15} eL={40} facing={-0.4} />
    </g>
    <path d={`M${w * 0.46},${h * 0.22} l${w * 0.04},${h * 0.06} l-${w * 0.03},${h * 0.02} l${w * 0.05},${h * 0.07}`} stroke="#ffd0c0" strokeWidth={5} fill="none" opacity={0.7} />
  </g>
);
/** A personal failure: a crumpled exam paper with a red F / a rejection stamp on a desk. */
export const VFailure: React.FC<{ w: number; h: number; f: number }> = ({ w, h }) => (
  <g>
    <rect width={w} height={h} fill="#3a3028" />
    <g transform={`translate(${w * 0.5} ${h * 0.5}) rotate(-7)`}>
      <path d={`M${-w * 0.32},${-h * 0.36} L${w * 0.3},${-h * 0.4} L${w * 0.33},${h * 0.36} L${-w * 0.3},${h * 0.4} Z`} fill="#e8e0cc" />
      <path d={`M${-w * 0.2},${-h * 0.36} L${-w * 0.1},${h * 0.38} M${w * 0.05},${-h * 0.38} L${w * 0.18},${h * 0.37} M${-w * 0.3},${-h * 0.02} L${w * 0.32},${h * 0.04}`} stroke="#bfb49c" strokeWidth={3} />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-w * 0.24} y={-h * 0.26 + i * h * 0.075} width={w * (0.28 + (i % 3) * 0.06)} height={6} fill="#8a8270" />)}
      <circle cx={w * 0.17} cy={-h * 0.18} r={h * 0.15} fill="none" stroke="#c8282a" strokeWidth={7} />
      <text x={w * 0.17} y={-h * 0.11} textAnchor="middle" fontFamily="Georgia, serif" fontSize={h * 0.22} fill="#c8282a">F</text>
      <g transform={`translate(${w * 0.02} ${h * 0.22}) rotate(-12)`}>
        <rect x={-w * 0.2} y={-h * 0.07} width={w * 0.4} height={h * 0.13} fill="none" stroke="#c8282a" strokeWidth={5} />
        <text x={0} y={h * 0.03} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={h * 0.08} fill="#c8282a">REJECTED</text>
      </g>
    </g>
  </g>
);
/** Heartbreak: a figure walking away in the rain under a streetlamp, another standing still. */
export const VHeartbreak: React.FC<{ w: number; h: number; f: number }> = ({ w, h, f }) => {
  const r = rng(9);
  return (
    <g>
      <rect width={w} height={h} fill="#1e2a3e" />
      <rect y={h * 0.78} width={w} height={h * 0.22} fill="#141c2a" />
      <ellipse cx={w * 0.8} cy={h * 0.25} rx={w * 0.25} ry={h * 0.3} fill="#ffd98a" opacity={0.18} />
      <rect x={w * 0.8} y={h * 0.18} width={6} height={h * 0.62} fill="#3a4250" />
      <Person {...CAST.memo} x={w * 0.25} y={h * 0.97} h={h * 0.78} mood="worried" t={f} />
      <Person outfit="modern" skin="#8a5a3a" hair="#1a1410" c="#2a2a34" c2="#1a1a22" x={w * 0.72 + (f % 300) * 0.2} y={h * 0.9} h={h * 0.6} walk={f * 0.2} op={0.8} />
      {Array.from({ length: 40 }).map((_, i) => { const x = r() * w, y = (r() * h + f * 9) % h; return <path key={i} d={`M${x},${y} l-3,${h * 0.06}`} stroke="#9fb8d8" strokeWidth={2} opacity={0.5} />; })}
    </g>
  );
};
/** "Yesterday": a spilled coffee over a laptop at work, sharp and bright. */
export const VYesterday: React.FC<{ w: number; h: number; f: number }> = ({ w, h, f }) => (
  <g>
    <rect width={w} height={h} fill="#d8d0c0" />
    <rect y={h * 0.62} width={w} height={h * 0.38} fill="#8a6a4a" />
    <g transform={`translate(${w * 0.42} ${h * 0.62})`}>
      <path d={`M${-w * 0.22},0 L${-w * 0.18},${-h * 0.36} L${w * 0.18},${-h * 0.36} L${w * 0.22},0 Z`} fill="#2a2e38" />
      <rect x={-w * 0.17} y={-h * 0.33} width={w * 0.34} height={h * 0.3} fill="#5a8ab8" />
      <rect x={-w * 0.26} y={0} width={w * 0.52} height={h * 0.04} fill="#3a3e48" />
    </g>
    <g transform={`translate(${w * 0.75} ${h * 0.6}) rotate(80)`}><rect x={-30} y={-40} width={60} height={80} rx={8} fill="#f2f2f2" /></g>
    <path d={`M${w * 0.7},${h * 0.64} Q${w * 0.55},${h * 0.7} ${w * 0.4},${h * 0.66} Q${w * 0.5},${h * 0.76} ${w * 0.72},${h * 0.72} Z`} fill="#5a3a1e" opacity={0.85} />
    <Person {...CAST.memo} x={w * 0.85} y={h * 1.25} h={h * 1.1} aL={110} eL={-40} mood="worried" t={f} facing={-0.5} />
  </g>
);
/** A neat "learning" tile for the organised side (formula / map / page). */
export const VLearn: React.FC<{ w: number; h: number; kind: number }> = ({ w, h, kind }) => (
  <g>
    <rect width={w} height={h} fill="#f2ead8" />
    {kind % 3 === 0 ? <text x={w / 2} y={h * 0.6} textAnchor="middle" fontFamily="Georgia, serif" fontSize={h * 0.3} fill="#2a3a5a">E=mc²</text> : null}
    {kind % 3 === 1 ? <g stroke="#4a6a8a" strokeWidth={3} fill="none"><path d={`M0,${h * 0.3} H${w} M0,${h * 0.7} H${w} M${w * 0.3},0 V${h} M${w * 0.7},0 V${h}`} /><circle cx={w * 0.7} cy={h * 0.3} r={8} fill="#c8282a" stroke="none" /></g> : null}
    {kind % 3 === 2 ? Array.from({ length: 6 }).map((_, i) => <rect key={i} x={w * 0.1} y={h * 0.15 + i * h * 0.12} width={w * (0.6 + (i % 2) * 0.2)} height={5} fill="#6a6250" />) : null}
  </g>
);

// ---------------------------------------------------------------- brain
const BRAIN = "M-330,40 C-370,-120 -260,-300 -50,-315 C150,-330 330,-240 352,-70 C362,30 300,100 210,118 C130,170 10,168 -80,140 C-200,152 -318,128 -330,40 Z";
/** Stylised side-view brain (frontal lobe to the LEFT). k = network activity 0..1; hippo = hippocampus glow. */
export const Brain: React.FC<{ f: number; k?: number; hippo?: number; s?: number; noise?: number }> = ({ f, k = 1, hippo = 0, s = 1, noise = 0 }) => {
  const r = rng(12);
  const nodes = Array.from({ length: 46 }).map(() => {
    let x = 0, y = 0;
    for (let t = 0; t < 20; t++) { x = -300 + r() * 620; y = -290 + r() * 400; if ((x / 340) ** 2 + ((y + 90) / 220) ** 2 < 0.95) break; }
    return { x, y };
  });
  const links: [number, number][] = [];
  nodes.forEach((a, i) => nodes.forEach((b, j) => { if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 130) links.push([i, j]); }));
  const gyri = Array.from({ length: 16 }).map((_, i) => {
    const x0 = -300 + i * 40 + r() * 20, y0 = -260 + r() * 60;
    let d = `M${x0},${y0}`;
    for (let j = 1; j < 6; j++) d += ` Q${x0 + (r() - 0.5) * 90},${y0 + j * 60 - 30} ${x0 + (r() - 0.5) * 60},${y0 + j * 60}`;
    return d;
  });
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={-80} rx={470} ry={360} fill="#ff9ab0" opacity={0.08 + 0.08 * k} />
      {/* brainstem + cerebellum */}
      <path d="M110,120 C120,200 100,280 80,360 L140,360 C160,280 170,200 170,120 Z" fill="#c98a8a" />
      <ellipse cx={240} cy={150} rx={118} ry={74} fill="#d8909a" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${140 + i * 6},${110 + i * 16} Q240,${100 + i * 18} ${350 - i * 6},${120 + i * 14}`} stroke="#a8606a" strokeWidth={3} fill="none" />)}
      {/* cerebrum with lobes */}
      <clipPath id="x45-brain"><path d={BRAIN} /></clipPath>
      <path d={BRAIN} fill="#e8a8b0" />
      <g clipPath="url(#x45-brain)">
        <rect x={-400} y={-400} width={300} height={600} fill="#f0b4b8" />
        <rect x={-100} y={-400} width={260} height={230} fill="#e8a0b0" />
        <rect x={160} y={-400} width={260} height={600} fill="#dc98a8" />
        <path d="M-260,40 Q-60,-40 160,30 L160,200 L-260,200 Z" fill="#d898a4" />
        {gyri.map((d, i) => <path key={i} d={d} stroke="#b86a7a" strokeWidth={5} fill="none" opacity={0.65} />)}
        <path d="M-60,-300 Q-40,-120 -10,-40" stroke="#9a4a5a" strokeWidth={8} fill="none" />
        <path d="M-260,20 Q-60,-60 170,0" stroke="#9a4a5a" strokeWidth={8} fill="none" />
        <rect x={-400} y={-400} width={800} height={600} fill="#000" opacity={0.08} />
        <path d="M-330,40 C-370,-120 -260,-300 -50,-315 C80,-325 200,-290 280,-220" stroke="#fff" strokeWidth={20} fill="none" opacity={0.12} />
      </g>
      {/* hippocampus */}
      {hippo > 0 ? <g>
        <ellipse cx={40} cy={60} rx={110} ry={60} fill="#ffe08a" opacity={0.35 * hippo} />
        <path d="M-30,70 Q20,30 80,50 Q120,64 110,90" stroke="#ffd060" strokeWidth={16} fill="none" strokeLinecap="round" opacity={hippo} />
      </g> : null}
      {/* neural network */}
      <g opacity={k}>
        {links.map(([i, j], n) => {
          const on = 0.5 + 0.5 * Math.sin(f * 0.12 + n * 1.3);
          return <path key={n} d={`M${nodes[i].x},${nodes[i].y} L${nodes[j].x},${nodes[j].y}`} stroke="#fff6d0" strokeWidth={2 + on * 2} opacity={0.15 + on * 0.5} />;
        })}
        {nodes.map((p, i) => {
          const jx = noise * Math.sin(f * 0.9 + i) * 6;
          return <g key={i}><circle cx={p.x + jx} cy={p.y} r={14} fill="#fff2b0" opacity={0.2 + 0.3 * Math.abs(Math.sin(f * 0.1 + i))} /><circle cx={p.x + jx} cy={p.y} r={5} fill="#fff" /></g>;
        })}
      </g>
    </g>
  );
};

export const clampK = clamp;
