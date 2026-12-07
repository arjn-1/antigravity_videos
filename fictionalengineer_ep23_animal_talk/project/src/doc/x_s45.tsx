// Ep.23 S4/S5 props: dolphin, lioness, zebra, brown bear (+cub), tall grass, dusk savanna, meadow, titles.
// Natural anatomy, no human faces. No SVG filters.
import React from "react";
import { rng, clamp, ease } from "../kit/common";

export const Title: React.FC<{ k: number; text: string; sub?: string; y?: number; c?: string; size?: number }> = ({ k, text, sub, y = 250, c = "#ffffff", size = 76 }) => {
  if (k <= 0) return null;
  const kk = ease(clamp(k));
  return (
    <g opacity={kk} transform={`translate(540 ${y}) scale(${0.92 + 0.08 * kk})`}>
      {sub ? <text x={0} y={-80} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={26} letterSpacing={6} fill="#9fe8ff">{sub}</text> : null}
      {text.split("\n").map((t, i) => (
        <text key={i} x={0} y={i * size * 1.1} textAnchor="middle" fontFamily="Gloock" fontSize={size} fill={c} stroke="#000" strokeOpacity={0.55} strokeWidth={9} paintOrder="stroke">{t}</text>
      ))}
    </g>
  );
};

export const Caption: React.FC<{ x?: number; y: number; text: string; k: number; c?: string; size?: number }> = ({ x = 540, y, text, k, c = "#cfefff", size = 24 }) => {
  if (k <= 0) return null;
  const w = text.length * size * 0.62 + 50;
  return (
    <g opacity={clamp(k)}>
      <rect x={x - w / 2} y={y - size - 8} width={w} height={size + 26} rx={8} fill="rgba(4,10,18,0.7)" />
      <text x={x} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={size} letterSpacing={2} fill={c}>{text}</text>
    </g>
  );
};

/**
 * Bottlenose dolphin in profile facing right; centre (x,y), length ~ 520*s. beat = fluke phase; pitch deg;
 * yaw 0..1 squashes the body (turning toward camera); calf = smaller/paler.
 */
export const Dolphin: React.FC<{ x: number; y: number; s?: number; beat?: number; pitch?: number; flip?: boolean; yaw?: number; calf?: boolean; mouth?: number }> = ({ x, y, s = 1, beat = 0, pitch = 0, flip, yaw = 0, calf, mouth = 0 }) => {
  const b = Math.sin(beat);
  const top = calf ? "#7a8c9c" : "#5a6a7a", mid = calf ? "#9aaab8" : "#7e8e9e", belly = "#dfe6ea";
  const sx = (flip ? -1 : 1) * (1 - 0.55 * clamp(yaw));
  return (
    <g transform={`translate(${x} ${y}) rotate(${pitch}) scale(${sx * s} ${s})`}>
      {/* fluke + peduncle */}
      <g transform={`translate(-200 0) rotate(${b * 14})`}>
        <path d="M0,-14 C-40,-12 -70,-6 -90,0 C-70,6 -40,12 0,14 Z" fill={top} />
        <path d={`M-84,0 C-110,${-30 - b * 10} -140,${-54 - b * 12} -150,${-50 - b * 12} C-140,-24 -130,-8 -92,0 C-130,8 -140,24 -150,${50 - b * 12} C-140,${54 - b * 12} -110,${30 - b * 10} -84,0 Z`} fill={top} />
      </g>
      {/* body */}
      <path d="M-210,-6 C-150,-40 -40,-72 60,-70 C140,-68 190,-48 222,-24 C236,-14 250,-10 290,-8 C300,-6 300,4 290,6 C250,10 230,12 214,18 C170,46 60,58 -40,50 C-120,44 -180,26 -210,8 Z" fill={mid} />
      <path d="M-210,-6 C-150,-40 -40,-72 60,-70 C140,-68 190,-48 222,-24 C180,-30 120,-36 40,-30 C-60,-24 -150,-10 -210,-2 Z" fill={top} />
      <path d="M-160,22 C-60,40 80,44 200,20 C170,46 60,58 -40,50 C-110,44 -150,32 -160,22 Z" fill={belly} />
      {/* melon highlight + beak line */}
      <path d="M170,-56 C200,-48 220,-34 230,-20" stroke="#c8d4dc" strokeWidth={5} fill="none" opacity={0.6} />
      <path d={`M232,${2 + mouth * 3} C250,${4 + mouth * 5} 275,${3 + mouth * 4} 292,2`} stroke="#3a4652" strokeWidth={3} fill="none" />
      {/* eye */}
      <ellipse cx={196} cy={-14} rx={7} ry={6} fill="#151a20" />
      <circle cx={198} cy={-16} r={2} fill="#fff" opacity={0.8} />
      {/* dorsal fin */}
      <path d="M-10,-66 C0,-110 20,-140 60,-150 C40,-120 46,-90 70,-68 Z" fill={top} />
      {/* pectoral fin */}
      <path d={`M90,24 C70,${60 + b * 6} 50,${84 + b * 8} 30,${92 + b * 8} C44,70 56,48 66,30 Z`} fill={top} />
      {/* blowhole */}
      <ellipse cx={120} cy={-66} rx={8} ry={3} fill="#3a4652" />
    </g>
  );
};

/** Lioness crouched low (stalking) facing right; feet at (x,y), length ~ 460*s. creep = phase; stare (eyes glint). */
export const Lioness: React.FC<{ x: number; y: number; s?: number; creep?: number; flip?: boolean; low?: number; breath?: number }> = ({ x, y, s = 1, creep = 0, flip, low = 1, breath = 0 }) => {
  const c = "#c8984e", d = "#a8763a", l = "#e8c88e";
  const sh = Math.sin(creep) * 10;
  const drop = 30 * low;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={240} ry={16} fill="#000" opacity={0.2} />
      {/* tail */}
      <path d={`M-200,${-100 + drop} C-260,${-80 + drop} -300,${-30} -290,${-10 + Math.sin(creep * 0.5) * 10}`} stroke={d} strokeWidth={14} fill="none" strokeLinecap="round" />
      <ellipse cx={-290} cy={-8 + Math.sin(creep * 0.5) * 10} rx={12} ry={16} fill="#3a2a1a" />
      {/* hind legs (folded) */}
      <path d={`M-200,${-120 + drop} C-240,-60 -220,-10 -180,0 L-140,0 C-150,-30 -150,-70 -130,${-100 + drop} Z`} fill={d} />
      {/* body low */}
      <path d={`M-220,${-110 + drop} C-200,${-190 + drop - breath * 4} 60,${-200 + drop} 140,${-160 + drop} C170,${-140 + drop} 170,${-90 + drop} 140,${-80 + drop} C40,${-70 + drop} -160,${-70 + drop} -220,${-110 + drop} Z`} fill={c} />
      <path d={`M-180,${-90 + drop} C-80,${-74 + drop} 60,${-76 + drop} 130,${-90 + drop}`} stroke={l} strokeWidth={14} fill="none" opacity={0.6} />
      {/* front legs, one lifted in a slow step */}
      <path d={`M90,${-100 + drop} L${100 + sh},${-20} L${110 + sh},0 L${140 + sh},0 L${130 + sh},-24 L130,${-110 + drop} Z`} fill={d} />
      <path d={`M140,${-110 + drop} L${160 - sh},-24 L${158 - sh},0 L${190 - sh},0 L${184 - sh},-30 L170,${-120 + drop} Z`} fill={c} />
      {/* head, low and forward */}
      <g transform={`translate(190 ${-150 + drop})`}>
        <path d="M-50,10 C-50,-40 0,-60 40,-54 C80,-48 104,-20 106,4 C108,26 90,40 60,42 C20,44 -40,40 -50,10 Z" fill={c} />
        <path d="M60,10 C80,10 100,14 106,4 C104,26 90,40 62,40 Z" fill={l} />
        <ellipse cx={100} cy={-2} rx={9} ry={7} fill="#3a2420" />
        <path d="M-10,-48 C-14,-70 6,-76 14,-56 Z" fill={d} />
        <ellipse cx={46} cy={-24} rx={9} ry={6} fill="#d8a020" />
        <ellipse cx={47} cy={-24} rx={3} ry={5} fill="#120a04" />
        <circle cx={44} cy={-27} r={2} fill="#fff" />
        <path d="M34,-34 C44,-38 56,-36 62,-30" stroke="#6a4a2a" strokeWidth={3} fill="none" />
      </g>
    </g>
  );
};

/** Plains zebra in profile facing right; feet at (x,y), ~ 400*s long. graze 0..1 lowers the head; walk phase; alert lifts head. */
export const Zebra: React.FC<{ x: number; y: number; s?: number; graze?: number; walk?: number; flip?: boolean; id: string }> = ({ x, y, s = 1, graze = 0, walk, flip, id }) => {
  const w = walk ?? 0, mv = walk !== undefined;
  const g = clamp(graze);
  const leg = (bx: number, ph: number) => {
    const a = mv ? Math.sin(w + ph) * 20 : 0;
    return <g transform={`translate(${bx} -160) rotate(${a})`}><path d="M-12,0 L12,0 L9,150 L-9,150 Z" fill="#f2f0ea" />{[30, 60, 90, 118].map((t) => <rect key={t} x={-12} y={t} width={24} height={9} fill="#151515" />)}<rect x={-10} y={146} width={20} height={14} fill="#151515" /></g>;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={190} ry={12} fill="#000" opacity={0.2} />
      {leg(-120, Math.PI)}{leg(100, 0)}
      <clipPath id={`zb-${id}`}><path d="M-170,-210 C-170,-280 -60,-290 60,-280 C140,-274 170,-240 160,-190 C150,-150 100,-150 40,-150 L-120,-150 C-160,-150 -170,-170 -170,-210 Z" /></clipPath>
      <path d="M-170,-210 C-170,-280 -60,-290 60,-280 C140,-274 170,-240 160,-190 C150,-150 100,-150 40,-150 L-120,-150 C-160,-150 -170,-170 -170,-210 Z" fill="#f2f0ea" />
      <g clipPath={`url(#zb-${id})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-180 + i * 30},-300 q${i % 2 ? 14 : -10},70 ${-4 + (i % 3) * 6},160`} stroke="#151515" strokeWidth={13} fill="none" />)}</g>
      <path d="M-170,-220 q-30,20 -30,70" stroke="#151515" strokeWidth={8} fill="none" />
      {leg(-150, Math.PI * 0.2)}{leg(130, Math.PI * 1.2)}
      {/* neck + head */}
      <g transform={`translate(120 -250) rotate(${g * 70 - 10})`}>
        <path d="M-30,30 C-20,-40 20,-90 70,-110 L100,-80 C80,-50 50,0 40,40 Z" fill="#f2f0ea" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-20 + i * 18},${20 - i * 30} l${40},-20`} stroke="#151515" strokeWidth={10} />)}
        <path d="M60,-120 C90,-140 150,-120 170,-90 C180,-70 160,-60 140,-64 C110,-70 80,-80 64,-90 Z" fill="#f2f0ea" />
        <path d="M150,-96 C162,-90 172,-80 170,-90 C168,-70 150,-62 140,-66 Z" fill="#1a1a1a" />
        <circle cx={104} cy={-112} r={5} fill="#111" />
        <path d="M66,-122 l-6,-30 l18,24 Z" fill="#f2f0ea" stroke="#151515" strokeWidth={2} />
        <path d="M-24,0 C-10,-60 30,-100 66,-118" stroke="#151515" strokeWidth={10} fill="none" />
      </g>
    </g>
  );
};

/** Brown bear. stand 0..1 rises from four legs to an upright warning stance; facing right; feet at (x,y). huff opens mouth. cub = small. */
export const Bear: React.FC<{ x: number; y: number; s?: number; stand?: number; walk?: number; huff?: number; flip?: boolean; cub?: boolean }> = ({ x, y, s = 1, stand = 0, walk, huff = 0, flip, cub }) => {
  const st = ease(clamp(stand));
  const c = cub ? "#7a5432" : "#6a4426", d = cub ? "#5a3a20" : "#4a2e18", l = "#8a6038";
  const w = walk ?? 0, mv = walk !== undefined;
  const leg = (bx: number, ph: number, len = 140) => <g transform={`translate(${bx} ${-len}) rotate(${mv ? Math.sin(w + ph) * 18 : 0})`}><path d={`M-30,0 L30,0 L26,${len} L-28,${len} Z`} fill={d} /><ellipse cx={4} cy={len} rx={34} ry={12} fill="#2a1a0e" /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s * (cub ? 0.38 : 1)} ${s * (cub ? 0.38 : 1)})`}>
      <ellipse cx={0} cy={4} rx={230} ry={16} fill="#000" opacity={0.22} />
      {/* hind legs stay planted */}
      {leg(-120, Math.PI)}{leg(-60, 0)}
      {/* torso rotates up around the hips */}
      <g transform={`translate(-90 -150) rotate(${-st * 72})`}>
        <path d={`M-90,10 C-110,-80 -40,-130 60,-130 C170,-130 260,-110 280,-40 C290,10 250,40 200,40 L-40,40 C-80,40 -90,30 -90,10 Z`} fill={c} />
        <path d="M100,-128 C150,-150 200,-140 230,-110" stroke={l} strokeWidth={18} fill="none" opacity={0.5} />
        {/* front legs: hang when standing, support when on four */}
        <g transform={`translate(200 20) rotate(${st * 60})`}><path d={`M-30,0 L30,0 L26,${150 - st * 40} L-28,${150 - st * 40} Z`} fill={d} /><path d={`M-30,${150 - st * 40} l60,0 l10,16 l-80,0 Z`} fill="#2a1a0e" />{st > 0.5 ? [0, 1, 2, 3].map((i) => <path key={i} d={`M${-24 + i * 16},${166 - st * 40} l4,18`} stroke="#e8dcc8" strokeWidth={4} />) : null}</g>
        <g transform={`translate(130 20) rotate(${st * 50})`}><path d={`M-28,0 L28,0 L24,${150 - st * 40} L-26,${150 - st * 40} Z`} fill={c} /></g>
        {/* head */}
        <g transform={`translate(280 -70) rotate(${st * 60})`}>
          <path d="M-40,0 C-40,-60 20,-80 70,-60 C110,-44 130,-10 130,10 C130,40 100,50 60,48 C10,46 -40,40 -40,0 Z" fill={c} />
          <path d="M-20,-60 C-34,-90 0,-100 6,-70 Z M30,-74 C30,-104 64,-100 56,-70 Z" fill={d} />
          <path d={`M90,20 C110,${24 + huff * 20} 130,${20 + huff * 22} 132,10`} stroke="#2a1a0e" strokeWidth={6} fill={huff > 0.2 ? "#5a1a1a" : "none"} />
          <ellipse cx={128} cy={4} rx={12} ry={10} fill="#1a0e08" />
          <circle cx={62} cy={-24} r={6} fill="#120a04" />
          <circle cx={64} cy={-26} r={2} fill="#fff" opacity={0.8} />
        </g>
      </g>
    </g>
  );
};

/** Tall savanna grass blades, swaying; drawn in front as a strip from y0 down. */
export const TallGrass: React.FC<{ f: number; y0: number; n?: number; h?: number; c?: string; seed?: number; x0?: number; x1?: number }> = ({ f, y0, n = 120, h = 260, c = "#b8904a", seed = 5, x0 = -100, x1 = 1180 }) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + r() * (x1 - x0), hh = h * (0.6 + r() * 0.6), sw = Math.sin(f * 0.05 + x * 0.01) * 18 + (r() - 0.5) * 20;
        const yb = y0 + r() * 120;
        return <path key={i} d={`M${x - 5},${yb} Q${x + sw * 0.4},${yb - hh * 0.5} ${x + sw},${yb - hh} Q${x + sw * 0.4 + 3},${yb - hh * 0.5} ${x + 5},${yb} Z`} fill={i % 3 ? c : "#9a7438"} />;
      })}
    </g>
  );
};

/** Dusk savanna backdrop: deep amber sky, low sun, acacia silhouettes, grassland; horizon at y. */
export const DuskSavanna: React.FC<{ f: number; y?: number; dark?: number }> = ({ f, y = 1000, dark = 0 }) => {
  const r = rng(8);
  return (
    <g>
      <defs>
        <linearGradient id="ds-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1e2e" /><stop offset="0.6" stopColor="#a8542a" /><stop offset="1" stopColor="#f0a050" /></linearGradient>
        <linearGradient id="ds-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a6a34" /><stop offset="1" stopColor="#4a3a1e" /></linearGradient>
      </defs>
      <rect x={-600} y={-600} width={2300} height={y + 600} fill="url(#ds-sky)" />
      <circle cx={760} cy={y - 60} r={90} fill="#ffd890" opacity={0.85} />
      <circle cx={760} cy={y - 60} r={220} fill="#ffb060" opacity={0.15} />
      {[[-40, 0.9], [320, 0.6], [940, 0.75]].map(([ax, sc], i) => (
        <g key={i} transform={`translate(${ax} ${y + 4}) scale(${sc})`}>
          <path d="M-8,0 L-6,-160 L-40,-220 M-6,-160 L30,-230" stroke="#2a1a14" strokeWidth={14} fill="none" />
          <ellipse cx={-10} cy={-236} rx={150} ry={34} fill="#2a1e16" />
        </g>
      ))}
      <rect x={-600} y={y} width={2300} height={2000} fill="url(#ds-gr)" />
      {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={r() * 1200 - 60} cy={y + 20 + r() * 900} rx={40 + r() * 80} ry={6 + r() * 8} fill="#6a5028" opacity={0.6} />)}
      <rect x={-600} y={-600} width={2300} height={3200} fill="#0a0810" opacity={dark} />
      <HazeDust f={f} y={y} />
    </g>
  );
};

const HazeDust: React.FC<{ f: number; y: number }> = ({ f, y }) => {
  const r = rng(12);
  return <g opacity={0.5}>{Array.from({ length: 30 }).map((_, i) => { const x = ((r() * 1300 + f * (0.4 + r())) % 1300) - 100, yy = y - 200 + r() * 500; return <circle key={i} cx={x} cy={yy} r={1.5 + r() * 2.5} fill="#ffd8a0" opacity={0.4 + r() * 0.4} />; })}</g>;
};

/** Green meadow at a forest edge (overcast, slightly moody). Horizon y. */
export const Meadow: React.FC<{ f: number; y?: number }> = ({ f, y = 1050 }) => {
  const r = rng(17);
  return (
    <g>
      <defs><linearGradient id="md-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a6a78" /><stop offset="1" stopColor="#a8b4b0" /></linearGradient></defs>
      <rect x={-600} y={-600} width={2300} height={y + 600} fill="url(#md-sky)" />
      {Array.from({ length: 16 }).map((_, i) => { const x = -100 + i * 85, h = 260 + r() * 200, sw = Math.sin(f * 0.03 + i) * 6; return <g key={i}><rect x={x - 8} y={y - h * 0.4} width={16} height={h * 0.4} fill="#2a2a22" /><path d={`M${x - 70 + sw},${y - h * 0.3} L${x + sw},${y - h} L${x + 70 + sw},${y - h * 0.3} Z`} fill={i % 2 ? "#2e4a36" : "#365a40"} /></g>; })}
      <rect x={-600} y={y} width={2300} height={2000} fill="#5a7a44" />
      {Array.from({ length: 60 }).map((_, i) => { const x = r() * 1200 - 60, yy = y + 30 + r() * 900, sw = Math.sin(f * 0.05 + i) * 5; return <path key={i} d={`M${x},${yy} q${sw},-24 ${sw * 2},-40 M${x + 8},${yy} q${sw},-20 ${sw * 2 + 10},-34`} stroke="#3e5e30" strokeWidth={4} fill="none" />; })}
    </g>
  );
};
