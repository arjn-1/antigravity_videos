// Paper-cut objects for the episode. Each is plain SVG meant to sit inside a <Card>.
import React from "react";
import { PU, blob, crackPath, edge, hash, mixColor } from "./kit";

// ---------- Earth ----------
const LANDS = [
  { u: 0.02, lat: -0.45, s: 0.34, seed: 3 },
  { u: 0.16, lat: 0.32, s: 0.42, seed: 7 },
  { u: 0.4, lat: -0.15, s: 0.3, seed: 11 },
  { u: 0.55, lat: 0.5, s: 0.26, seed: 5 },
  { u: 0.7, lat: -0.42, s: 0.38, seed: 9 },
  { u: 0.86, lat: 0.18, s: 0.28, seed: 13 },
  { u: 0.3, lat: 0.78, s: 0.22, seed: 17 },
];

const landPaths = (cx: number, cy: number, r: number, rot: number) =>
  LANDS.map((l) => {
    const th = (l.u + rot) * Math.PI * 2;
    const c = Math.cos(th);
    if (c < -0.05) return null;
    const x = cx + r * 0.95 * Math.sin(th) * Math.cos(l.lat * 1.1);
    const y = cy + r * 0.92 * Math.sin(l.lat * 1.1);
    return { d: blob(x, y, r * l.s, l.seed, 9, 0.5, Math.max(0.18, c), 0.9), seed: l.seed, x, y, c };
  }).filter(Boolean) as { d: string; seed: number; x: number; y: number; c: number }[];

export const GlobeSeabed: React.FC<{ cx: number; cy: number; r: number; id: string; rot?: number; dry?: number }> = ({ cx, cy, r, id, rot = 0, dry = 1 }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={PU.mud} {...edge} strokeWidth={16} />
    <clipPath id={`${id}-c`}><circle cx={cx} cy={cy} r={r - 4} /></clipPath>
    <g clipPath={`url(#${id}-c)`}>
      {Array.from({ length: 7 }, (_, i) => {
        const th = (i / 7 + rot * 1.0) * Math.PI * 2;
        const c = Math.cos(th);
        if (c < -0.1) return null;
        const x = cx + r * 0.8 * Math.sin(th);
        const y = cy + (hash(i * 3) - 0.5) * r * 1.3;
        return <path key={i} d={blob(x, y, r * (0.2 + 0.18 * hash(i)), 40 + i, 8, 0.45, Math.max(0.2, c), 0.85)} fill={i % 2 ? PU.rock : PU.mudD} />;
      })}
      {/* dashed ridge folds across the dry ocean floor */}
      {[-0.55, -0.2, 0.15, 0.5].map((k, i) => (
        <path key={i} d={`M${cx - r},${cy + k * r} Q${cx},${cy + k * r - 40 + i * 18} ${cx + r},${cy + k * r + 10}`} fill="none" stroke={PU.sand} strokeWidth={4} strokeDasharray="14 10" opacity={0.55} />
      ))}
      {dry > 0.01 ? Array.from({ length: 9 }, (_, i) => (
        <path key={`k${i}`} d={crackPath(cx - r * 0.7 + (i % 3) * r * 0.6, cy - r * 0.6 + Math.floor(i / 3) * r * 0.55, r * 0.5 * dry, hash(i) * 6, i + 3, 5)} fill="none" stroke="#3b2717" strokeWidth={4} strokeLinecap="round" opacity={0.75} />
      )) : null}
      <circle cx={cx + r * 0.35} cy={cy + r * 0.25} r={r * 1.05} fill="#000" opacity={0.16} />
    </g>
  </g>
);

// One of four pieces of the paper ocean (quadrants), so they can peel away separately.
export const GlobeOcean: React.FC<{ cx: number; cy: number; r: number; id: string; piece: number; t?: number }> = ({ cx, cy, r, id, piece, t = 0 }) => {
  const a0 = (piece * Math.PI) / 2 - Math.PI / 2;
  const a1 = a0 + Math.PI / 2;
  const R = r + 8;
  const wedge = `M${cx},${cy} L${cx + Math.cos(a0) * R * 1.5},${cy + Math.sin(a0) * R * 1.5} L${cx + Math.cos((a0 + a1) / 2) * R * 2},${cy + Math.sin((a0 + a1) / 2) * R * 2} L${cx + Math.cos(a1) * R * 1.5},${cy + Math.sin(a1) * R * 1.5} Z`;
  return (
    <g>
      <clipPath id={`${id}-w${piece}`}><path d={wedge} /></clipPath>
      <g clipPath={`url(#${id}-w${piece})`}>
        <circle cx={cx} cy={cy} r={r + 6} fill={PU.card} />
        <circle cx={cx} cy={cy} r={r - 4} fill={PU.ocean} />
        <clipPath id={`${id}-oc${piece}`}><circle cx={cx} cy={cy} r={r - 4} /></clipPath>
        <g clipPath={`url(#${id}-oc${piece})`}>
          {Array.from({ length: 9 }, (_, i) => {
            const y = cy - r + 40 + i * (r / 4.5);
            const ph = t * 0.08 + i;
            let d = `M${cx - r},${y} `;
            for (let x = cx - r; x <= cx + r; x += 20) d += `L${x},${(y + Math.sin(x / 38 + ph) * 7).toFixed(1)} `;
            return <path key={i} d={d} fill="none" stroke={i % 2 ? PU.oceanL : PU.turq} strokeWidth={7} strokeLinecap="round" opacity={0.75} />;
          })}
          <circle cx={cx - r * 0.35} cy={cy - r * 0.4} r={r * 0.45} fill="#fff" opacity={0.1} />
          <circle cx={cx + r * 0.35} cy={cy + r * 0.3} r={r * 1.05} fill="#000" opacity={0.18} />
        </g>
        {/* cut line between pieces */}
        <path d={`M${cx},${cy} L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r}`} stroke={PU.card} strokeWidth={5} />
      </g>
    </g>
  );
};

export const GlobeLand: React.FC<{ cx: number; cy: number; r: number; id: string; rot?: number; dry?: number }> = ({ cx, cy, r, id, rot = 0, dry = 0 }) => {
  const lands = landPaths(cx, cy, r, rot);
  const green = mixColor(PU.leaf, PU.dryGrass, dry);
  const greenD = mixColor(PU.leafD, PU.mudD, dry);
  return (
    <g>
      <clipPath id={`${id}-lc`}><circle cx={cx} cy={cy} r={r - 2} /></clipPath>
      <g clipPath={`url(#${id}-lc)`}>
        {lands.map((l) => <path key={`e${l.seed}`} d={l.d} fill={PU.card} stroke={PU.card} strokeWidth={14} strokeLinejoin="round" />)}
        {lands.map((l) => (
          <g key={l.seed}>
            <path d={l.d} fill={green} />
            <path d={blob(l.x + 10, l.y + 10, 40 * l.c + 10, l.seed + 50, 7, 0.4)} fill={greenD} opacity={0.8} />
          </g>
        ))}
      </g>
    </g>
  );
};

// ---------- sky ----------
export const Cloud: React.FC<{ cx: number; cy: number; s?: number; fill?: string; shade?: string }> = ({ cx, cy, s = 1, fill = "#ffffff", shade = "#d9e6ee" }) => {
  const C = [[-70, 10, 48], [-20, -22, 62], [45, -8, 52], [88, 18, 38], [10, 22, 50], [-100, 28, 30]];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {C.map(([x, y, r], i) => <circle key={`o${i}`} cx={x} cy={y} r={r + 7} fill={PU.card} />)}
      {C.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={fill} />)}
      <path d="M-128,40 Q0,58 124,40 L124,60 L-128,60 Z" fill={shade} opacity={0.0} />
      {C.slice(0, 5).map(([x, y, r], i) => <circle key={`s${i}`} cx={x + 6} cy={y + 10} r={r * 0.75} fill={shade} opacity={0.55} />)}
      {C.map(([x, y, r], i) => <circle key={`h${i}`} cx={x - 6} cy={y - 8} r={r * 0.6} fill={fill} />)}
    </g>
  );
};

export const Sun: React.FC<{ cx: number; cy: number; r: number; heat?: number; spin?: number }> = ({ cx, cy, r, heat = 0, spin = 0 }) => {
  const core = mixColor(PU.sun, "#ff7b2e", heat);
  const ray = mixColor("#ffe08a", PU.red, heat);
  return (
    <g>
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2 + spin;
        const r1 = r * 1.12, r2 = r * (1.5 + 0.12 * (i % 2)) + heat * r * 0.25;
        return <path key={i} d={`M${cx + Math.cos(a - 0.1) * r1},${cy + Math.sin(a - 0.1) * r1} L${cx + Math.cos(a) * r2},${cy + Math.sin(a) * r2} L${cx + Math.cos(a + 0.1) * r1},${cy + Math.sin(a + 0.1) * r1} Z`} fill={ray} {...edge} strokeWidth={6} />;
      })}
      <circle cx={cx} cy={cy} r={r} fill={core} {...edge} />
      <circle cx={cx} cy={cy} r={r * 0.72} fill={mixColor("#ffe7a0", "#ffb347", heat)} />
    </g>
  );
};

// ---------- sea life ----------
export const Fish: React.FC<{ x: number; y: number; s?: number; color: string; stripe?: string; flip?: boolean; rot?: number; dead?: number }> = ({ x, y, s = 1, color, stripe = PU.card, flip, rot = 0, dead = 0 }) => {
  const c = mixColor(color, "#8f8a80", dead * 0.65);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-60,0 C-40,-34 20,-36 46,0 C20,36 -40,34 -60,0 Z M40,0 L78,-30 L70,0 L78,30 Z" fill={c} {...edge} strokeWidth={9} />
      <path d="M-14,-28 C-6,-8 -6,8 -14,28" fill="none" stroke={stripe} strokeWidth={8} />
      <path d="M8,-24 C14,-8 14,8 8,24" fill="none" stroke={stripe} strokeWidth={6} opacity={0.8} />
      {dead > 0.5 ? (
        <path d="M-46,-12 l10,10 M-36,-12 l-10,10" stroke={PU.ink} strokeWidth={4} strokeLinecap="round" />
      ) : <circle cx={-40} cy={-5} r={6} fill={PU.ink} />}
    </g>
  );
};

export const WHALE = "M-330,10 C-330,-80 -190,-128 -10,-118 C150,-108 250,-70 318,-26 C340,-60 372,-92 410,-98 C426,-100 430,-86 418,-72 C398,-48 380,-22 376,2 C384,26 404,52 420,72 C430,86 424,98 408,96 C370,90 340,60 318,30 C250,72 130,100 -10,100 C-190,104 -330,92 -330,10 Z";
export const Whale: React.FC<{ x: number; y: number; s?: number; rot?: number; dead?: number }> = ({ x, y, s = 1, rot = 0, dead = 0 }) => {
  const body = mixColor(PU.whale, "#5d5a57", dead * 0.7);
  const belly = mixColor(PU.whaleL, "#9a948c", dead * 0.7);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={WHALE} fill={body} {...edge} strokeWidth={14} />
      <path d="M-322,30 C-250,96 -60,104 120,80 C60,60 -150,60 -322,30 Z" fill={belly} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-280 + i * 22},${46 + i * 6} C-180,${70 + i * 5} -40,${74 + i * 3} 60,${66 + i * 2}`} fill="none" stroke={body} strokeWidth={4} opacity={0.6} />)}
      <path d="M-120,40 C-100,90 -60,130 -20,138 C-30,100 -50,70 -80,40 Z" fill={body} {...edge} strokeWidth={9} />
      {dead > 0.5 ? <path d="M-262,-18 l18,14 M-244,-18 l-18,14" stroke={PU.card} strokeWidth={6} strokeLinecap="round" /> : <circle cx={-252} cy={-8} r={10} fill={PU.card} />}
      <path d="M-170,-104 C-120,-120 -40,-122 40,-112" fill="none" stroke={belly} strokeWidth={5} strokeDasharray="14 10" opacity={0.7} />
    </g>
  );
};

export const Shark: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; dead?: number }> = ({ x, y, s = 1, rot = 0, flip, dead = 0 }) => {
  const c = mixColor(PU.shark, "#7d7770", dead * 0.6);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-20,-44 L34,-120 L62,-38 Z" fill={c} {...edge} strokeWidth={10} />
      <path d="M-240,0 C-170,-56 0,-62 150,-30 L200,-20 L268,-84 L256,2 L268,80 L196,18 C130,40 0,54 -130,42 C-190,36 -240,18 -240,0 Z" fill={c} {...edge} strokeWidth={10} />
      <path d="M-236,8 C-170,40 -40,48 120,24 C40,10 -120,6 -236,8 Z" fill={PU.sharkL} />
      <path d="M-40,30 L10,88 L30,34 Z" fill={c} {...edge} strokeWidth={8} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-150 + i * 14},-14 l-6,24`} stroke={PU.ink} strokeWidth={4} strokeLinecap="round" />)}
      {dead > 0.5 ? <path d="M-196,-22 l12,12 M-184,-22 l-12,12" stroke={PU.ink} strokeWidth={4} strokeLinecap="round" /> : <circle cx={-190} cy={-16} r={7} fill={PU.ink} />}
    </g>
  );
};

// Branching coral as thick die-cut strokes. wilt: 0 alive → 1 bleached and drooping.
export const Coral: React.FC<{ x: number; y: number; s?: number; color: string; seed: number; wilt?: number }> = ({ x, y, s = 1, color, seed, wilt = 0 }) => {
  const segs: string[] = [];
  const grow = (px: number, py: number, ang: number, len: number, depth: number, k: number) => {
    const droop = wilt * 0.5 * (4 - depth);
    const a = ang + droop * (ang < -Math.PI / 2 ? -1 : 1) * 0.6;
    const nx = px + Math.cos(a) * len, ny = py + Math.sin(a) * len;
    segs.push(`M${px.toFixed(1)},${py.toFixed(1)} Q${(px + Math.cos(a - 0.3) * len * 0.5).toFixed(1)},${(py + Math.sin(a - 0.3) * len * 0.5).toFixed(1)} ${nx.toFixed(1)},${ny.toFixed(1)}`);
    if (depth >= 3) return;
    const n = 2 + (hash(seed + k) > 0.6 ? 1 : 0);
    for (let i = 0; i < n; i++) grow(nx, ny, a + (i - (n - 1) / 2) * 0.7 + (hash(seed * 7 + k * 3 + i) - 0.5) * 0.4, len * 0.72, depth + 1, k * 3 + i + 1);
  };
  grow(0, 0, -Math.PI / 2, 110, 0, 1);
  const d = segs.join(" ");
  const c = mixColor(color, "#d8d2c4", wilt);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={d} fill="none" stroke={PU.card} strokeWidth={40} strokeLinecap="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={26} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={6} strokeLinecap="round" strokeDasharray="3 16" />
    </g>
  );
};

export const BrainCoral: React.FC<{ x: number; y: number; s?: number; color: string; wilt?: number }> = ({ x, y, s = 1, color, wilt = 0 }) => {
  const c = mixColor(color, "#cfc8ba", wilt);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-110,0 C-110,-90 110,-90 110,0 Z" fill={c} {...edge} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-80 + i * 10},-8 C${-60 + i * 10},${-60 + i * 14} ${60 - i * 10},${-60 + i * 14} ${80 - i * 10},-8`} fill="none" stroke={mixColor(c, "#000000", 0.2)} strokeWidth={6} strokeDasharray="20 8" />)}
    </g>
  );
};

export const Seaweed: React.FC<{ x: number; y: number; h: number; t: number; seed: number; color?: string; wilt?: number }> = ({ x, y, h, t, seed, color = PU.leaf, wilt = 0 }) => {
  let d = `M${x},${y} `;
  const n = 6;
  for (let i = 1; i <= n; i++) {
    const k = i / n;
    const sway = Math.sin(t * 0.06 + seed + k * 3) * 26 * k * (1 - wilt);
    const flop = wilt * k * k * 160 * (seed % 2 ? 1 : -1);
    d += `L${(x + sway + flop).toFixed(1)},${(y - h * k * (1 - wilt * 0.55)).toFixed(1)} `;
  }
  const c = mixColor(color, "#8c7a52", wilt);
  return (
    <g>
      <path d={d} fill="none" stroke={PU.card} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

// ---------- land ----------
export const Tree: React.FC<{ x: number; y: number; s?: number; bend?: number; dry?: number; seed?: number }> = ({ x, y, s = 1, bend = 0, dry = 0, seed = 1 }) => {
  const leaf = mixColor(PU.leafL, PU.orange, dry);
  const leafD = mixColor(PU.leafD, "#a5592a", dry);
  const sag = 1 - dry * 0.35;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) skewX(${bend})`}>
      <path d="M-14,0 L-10,-150 Q0,-170 10,-150 L14,0 Z" fill="#8a5a36" {...edge} strokeWidth={9} />
      <g transform={`translate(0 ${-170 + dry * 30}) scale(${1 - dry * 0.15} ${sag})`}>
        <path d={blob(0, -70, 110, seed, 10, 0.25)} fill={leaf} {...edge} />
        <path d={blob(18, -50, 64, seed + 9, 8, 0.3)} fill={leafD} opacity={0.75} />
      </g>
    </g>
  );
};

export const Human: React.FC<{ x: number; y: number; s?: number; wave?: number }> = ({ x, y, s = 1, wave = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* a solid paper figure: rounded body, separate head disc, legs as card tabs */}
    <path d="M-22,0 L-18,-70 L-4,-70 L-2,0 Z M22,0 L18,-70 L4,-70 L2,0 Z" fill={PU.ink} {...edge} strokeWidth={8} />
    <path d="M-34,-64 C-36,-120 -24,-142 0,-142 C24,-142 36,-120 34,-64 Z" fill={PU.red} {...edge} strokeWidth={8} />
    <g transform={`rotate(${-20 - wave * 30} 28 -128)`}>
      <path d="M26,-130 L60,-96 L52,-88 L22,-118 Z" fill={PU.red} {...edge} strokeWidth={7} />
    </g>
    <path d="M-26,-130 L-50,-86 L-40,-82 L-18,-118 Z" fill={PU.red} {...edge} strokeWidth={7} />
    <circle cx={0} cy={-168} r={26} fill="#e0a57a" {...edge} strokeWidth={8} />
    <path d="M-26,-172 C-24,-200 24,-200 26,-172 C14,-182 -14,-182 -26,-172 Z" fill={PU.ink} />
  </g>
);

export const Drop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0,-34 C14,-12 22,2 22,12 C22,26 11,34 0,34 C-11,34 -22,26 -22,12 C-22,2 -14,-12 0,-34 Z" fill={PU.oceanL} {...edge} strokeWidth={7} />
);

export const Bubble: React.FC<{ x: number; y: number; r: number; label?: string }> = ({ x, y, r, label }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#dff6ff" {...edge} strokeWidth={8} />
    <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.22} fill="#fff" />
    {label ? (
      <text x={x} y={y + r * 0.3} fontFamily="Lilita One" fontSize={r * 0.85} textAnchor="middle" fill={PU.oceanD}>
        O<tspan fontSize={r * 0.5} dy={r * 0.15}>2</tspan>
      </text>
    ) : null}
  </g>
);

export const Stars: React.FC<{ n?: number; t?: number; w?: number; h?: number }> = ({ n = 70, t = 0, w = 1080, h = 1920 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = hash(i * 2.1) * w, y = hash(i * 3.7 + 1) * h;
      const r = 3 + hash(i * 5.3) * 6;
      const tw = 0.5 + 0.5 * Math.sin(t * 0.1 + i);
      if (i % 5 === 0) {
        const R = r * 2.2;
        return <path key={i} d={`M${x},${y - R} L${x + R * 0.3},${y - R * 0.3} L${x + R},${y} L${x + R * 0.3},${y + R * 0.3} L${x},${y + R} L${x - R * 0.3},${y + R * 0.3} L${x - R},${y} L${x - R * 0.3},${y - R * 0.3} Z`} fill={PU.card} opacity={0.5 + 0.4 * tw} />;
      }
      return <circle key={i} cx={x} cy={y} r={r * 0.6} fill={PU.card} opacity={0.25 + 0.4 * tw} />;
    })}
  </g>
);
