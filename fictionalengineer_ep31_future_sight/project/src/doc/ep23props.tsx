// Ep.23 S2/S3 props: living room set, sofa, glass, cat, parrot, leash, wolf, honeybee + honeycomb, savanna and
// forest-ridge backdrops. Painterly-realistic, natural anatomy (no human faces on animals). Vertical 1080x1920.
import React from "react";
import { rng, clamp } from "../kit/common";

export const X23Defs: React.FC = () => (
  <>
    <linearGradient id="x-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9d8bf" /><stop offset="1" stopColor="#cdb89a" /></linearGradient>
    <linearGradient id="x-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9a6a42" /><stop offset="1" stopColor="#6a4428" /></linearGradient>
    <linearGradient id="x-sofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a6a7a" /><stop offset="1" stopColor="#2e4654" /></linearGradient>
    <linearGradient id="x-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe2f4" /><stop offset="1" stopColor="#e8f4e0" /></linearGradient>
    <linearGradient id="x-tabby" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a8278" /><stop offset="1" stopColor="#5e574e" /></linearGradient>
    <linearGradient id="x-sav" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c46a" /><stop offset="0.55" stopColor="#ffe2a8" /><stop offset="1" stopColor="#f3d9a0" /></linearGradient>
    <linearGradient id="x-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9a752" /><stop offset="1" stopColor="#a0702e" /></linearGradient>
    <linearGradient id="x-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e2240" /><stop offset="0.55" stopColor="#7a4a6a" /><stop offset="1" stopColor="#f09a5a" /></linearGradient>
    <linearGradient id="x-comb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2b440" /><stop offset="1" stopColor="#b87414" /></linearGradient>
    <radialGradient id="x-sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff8e0" /><stop offset="0.35" stopColor="#ffe8a8" stopOpacity={0.8} /><stop offset="1" stopColor="#ffd08a" stopOpacity={0} /></radialGradient>
    <radialGradient id="x-lamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff2d0" stopOpacity={0.7} /><stop offset="1" stopColor="#fff2d0" stopOpacity={0} /></radialGradient>
  </>
);

/** Warm living room: wall, window with garden, front door at doorX, wooden floor from floorY. */
export const Room: React.FC<{ f: number; floorY?: number; doorX?: number; winX?: number; stranger?: number }> = ({ f, floorY = 1250, doorX = 820, winX = 160, stranger = 0 }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={floorY + 400} fill="url(#x-wall)" />
    <rect x={-400} y={floorY - 30} width={1900} height={30} fill="#b89a78" />
    <rect x={-400} y={floorY} width={1900} height={1400} fill="url(#x-floor)" />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-400 + i * 160} y1={floorY} x2={-900 + i * 240} y2={floorY + 1400} stroke="#5a3a22" strokeWidth={3} opacity={0.4} />)}
    {/* window with garden + optional stranger silhouette */}
    <g transform={`translate(${winX} ${floorY - 820})`}>
      <rect x={-10} y={-10} width={340} height={460} fill="#f4ece0" />
      <rect x={0} y={0} width={320} height={440} fill="url(#x-win)" />
      <path d="M0,300 C80,260 160,290 320,270 L320,440 L0,440 Z" fill="#7aa86a" />
      <circle cx={70} cy={250} r={70} fill="#5a8a4a" /><circle cx={260} cy={230} r={60} fill="#4e7e40" />
      {stranger > 0 ? <g opacity={clamp(stranger)} transform={`translate(${200 + (1 - clamp(stranger)) * 140} 0)`}>
        <ellipse cx={0} cy={210} rx={34} ry={42} fill="#2a2a34" />
        <path d="M-70,440 C-70,320 -40,270 0,265 C40,270 70,320 70,440 Z" fill="#2a2a34" />
      </g> : null}
      <rect x={155} y={0} width={10} height={440} fill="#f4ece0" /><rect x={0} y={215} width={320} height={10} fill="#f4ece0" />
    </g>
    {/* door */}
    <g transform={`translate(${doorX} ${floorY})`}>
      <rect x={-130} y={-720} width={260} height={720} fill="#f4ece0" />
      <rect x={-112} y={-704} width={224} height={704} fill="#7a4a2a" />
      <rect x={-90} y={-670} width={180} height={280} fill="#6a3e22" /><rect x={-90} y={-360} width={180} height={300} fill="#6a3e22" />
      <circle cx={80} cy={-360} r={12} fill="#d8b060" />
    </g>
    {/* floor lamp glow */}
    <circle cx={540} cy={floorY - 700} r={420} fill="url(#x-lamp)" opacity={0.5 + 0.03 * Math.sin(f * 0.1)} />
  </g>
);

/** Three-seat sofa; seat top at y, centred at x. */
export const Sofa: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 760 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-260} width={w} height={220} rx={40} fill="url(#x-sofa)" />
    <rect x={-w / 2 - 50} y={-150} width={110} height={260} rx={40} fill="#3a5868" />
    <rect x={w / 2 - 60} y={-150} width={110} height={260} rx={40} fill="#3a5868" />
    <rect x={-w / 2 + 40} y={-40} width={w - 80} height={110} rx={24} fill="#4e7080" />
    <line x1={0} y1={-30} x2={0} y2={70} stroke="#2e4654" strokeWidth={4} />
    <rect x={-w / 2 - 30} y={100} width={w + 60} height={30} rx={10} fill="#2a3e4a" />
    <rect x={-w / 2} y={130} width={18} height={40} fill="#3a2a1a" /><rect x={w / 2 - 18} y={130} width={18} height={40} fill="#3a2a1a" />
  </g>
);

/** Glass of water standing (base at x,y), tipping by `tip` degrees. */
export const Glass: React.FC<{ x: number; y: number; tip?: number; s?: number }> = ({ x, y, tip = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tip}) scale(${s})`}>
    <path d="M-30,0 L-36,-110 L36,-110 L30,0 Z" fill="#dff2fa" opacity={0.55} stroke="#ffffff" strokeWidth={3} />
    <path d="M-31,-6 L-34,-70 L34,-70 L31,-6 Z" fill="#9fd4ee" opacity={0.6} />
    <line x1={-22} y1={-100} x2={-26} y2={-20} stroke="#fff" strokeWidth={5} opacity={0.7} />
  </g>
);

/**
 * Grey tabby cat in profile facing right; feet at (x,y), s scale (s=1 ≈ 300px long, 260px tall sitting).
 * pose sit | crouch (tense, low) | stand; reach 0..1 lifts the front paw forward (pushing); ears 0 forward … 1 flattened;
 * tail = phase (lash speed set by caller); look = head tilt deg; flip faces left.
 */
export const Cat: React.FC<{ x: number; y: number; s?: number; pose?: "sit" | "crouch" | "stand"; reach?: number; ears?: number; tail?: number; look?: number; flip?: boolean; puff?: number }> = ({ x, y, s = 1, pose = "sit", reach = 0, ears = 0, tail = 0, look = 0, flip, puff = 0 }) => {
  const sit = pose === "sit", cr = pose === "crouch";
  const headX = sit ? 70 : cr ? 140 : 130, headY = sit ? -230 : cr ? -120 : -170;
  const ea = ears * 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={150} ry={12} fill="#000" opacity={0.2} />
      {/* tail */}
      <path d={sit
        ? `M-90,-30 C-170,-20 -190,${-60 + Math.sin(tail) * 30} -150,${-120 + Math.sin(tail) * 40}`
        : `M-120,${cr ? -70 : -120} C-200,${-110 + Math.sin(tail) * 40} -230,${-160 + Math.sin(tail * 1.3) * 60} -210,${-220 + Math.sin(tail) * 50}`}
        stroke="url(#x-tabby)" strokeWidth={22 + puff * 18} fill="none" strokeLinecap="round" />
      {sit ? (
        <g>
          <ellipse cx={-40} cy={-70} rx={90} ry={72} fill="url(#x-tabby)" />
          <path d="M-90,-80 C-80,-190 40,-250 90,-210 C120,-180 110,-90 80,-30 L-40,-10 Z" fill="url(#x-tabby)" />
          <path d="M50,-200 C80,-150 80,-80 60,-10" stroke="#e8e0d4" strokeWidth={26} fill="none" opacity={0.55} />
          {/* front legs; right one reaches forward */}
          <path d="M40,-80 L34,0 L58,0 L62,-80 Z" fill="#6a6258" />
          <g transform={`rotate(${-reach * 70} 74 -90)`}><path d="M66,-90 L70,0 L94,0 L90,-90 Z" fill="url(#x-tabby)" /><ellipse cx={84} cy={0} rx={16} ry={8} fill="#d8d0c4" /></g>
          <ellipse cx={-90} cy={-6} rx={50} ry={12} fill="#5a534a" />
        </g>
      ) : (
        <g>
          {[[-90, 0], [100, 1]].map(([bx, i]) => <path key={`b${i}`} d={`M${bx - 14},${cr ? -60 : -110} L${bx - 10},0 L${bx + 12},0 L${bx + 14},${cr ? -60 : -110} Z`} fill="#5e574e" />)}
          <path d={`M-140,${cr ? -70 : -130} C-140,${cr ? -150 : -(200 + puff * 30)} 40,${cr ? -160 : -(210 + puff * 40)} 140,${cr ? -100 : -150} C150,${cr ? -60 : -110} 60,${cr ? -40 : -90} 0,${cr ? -40 : -90} C-80,${cr ? -40 : -90} -140,${cr ? -40 : -96} -140,${cr ? -70 : -130} Z`} fill="url(#x-tabby)" />
          {[[-110, 0], [80, 1]].map(([bx, i]) => <path key={`f${i}`} d={`M${bx - 14},${cr ? -60 : -110} L${bx - 10},0 L${bx + 12},0 L${bx + 14},${cr ? -60 : -110} Z`} fill="url(#x-tabby)" />)}
          {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-100 + i * 45},${cr ? -140 : -195} q6,24 0,44`} stroke="#3e3830" strokeWidth={8} fill="none" opacity={0.5} />)}
        </g>
      )}
      {/* head */}
      <g transform={`translate(${headX} ${headY}) rotate(${look})`}>
        <g transform={`rotate(${-ea} -20 -40)`}><path d="M-40,-40 L-30,-100 L0,-56 Z" fill="#6a6258" /><path d="M-32,-50 L-28,-86 L-10,-58 Z" fill="#c89a8a" /></g>
        <g transform={`rotate(${-ea * 0.8} 30 -44)`}><path d="M10,-56 L40,-104 L52,-46 Z" fill="url(#x-tabby)" /><path d="M20,-56 L38,-88 L44,-52 Z" fill="#c89a8a" /></g>
        <ellipse cx={10} cy={-10} rx={72} ry={60} fill="url(#x-tabby)" />
        <path d="M30,0 C60,6 80,10 86,20 C80,36 50,40 30,34 Z" fill="#e8e0d4" />
        <path d="M-20,-60 q10,20 0,34 M0,-64 q8,20 0,36 M20,-60 q6,18 -2,32" stroke="#3e3830" strokeWidth={5} fill="none" opacity={0.6} />
        <path d="M80,16 l8,-4 l0,8 Z" fill="#c87a7a" />
        <ellipse cx={46} cy={-20} rx={13} ry={12} fill="#c8b040" />
        <ellipse cx={48} cy={-20} rx={cr ? 6 : 3.5} ry={11} fill="#14100c" />
        <circle cx={44} cy={-24} r={3} fill="#fff" opacity={0.8} />
        {[0, 1, 2].map((i) => <line key={i} x1={70} y1={22 + i * 6} x2={140} y2={14 + i * 12} stroke="#f4f0e8" strokeWidth={1.6} opacity={0.8} />)}
      </g>
    </g>
  );
};

/** Green Amazon-type parrot perched, facing right; feet at (x,y), s scale (~170px tall). tilt = head tilt deg; beak 0..1 open; flap 0..1. */
export const Parrot: React.FC<{ x: number; y: number; s?: number; tilt?: number; beak?: number; flap?: number; flip?: boolean }> = ({ x, y, s = 1, tilt = 0, beak = 0, flap = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-20,-40 L-60,60 L-36,62 L-6,-30 Z" fill="#3a8a3a" />
    <path d="M-40,40 L-56,64 L-44,66 Z" fill="#d83a2a" />
    <ellipse cx={0} cy={-80} rx={48} ry={74} fill="#4aa84a" />
    <path d="M-30,-120 C-60,-80 -60,-20 -30,10 C-10,-30 -10,-90 -30,-120 Z" fill="#2e7a34" transform={`rotate(${-flap * 60} -30 -110)`} />
    <path d="M-24,-60 C-40,-40 -40,-10 -26,6" stroke="#d83a2a" strokeWidth={6} fill="none" opacity={0.8} />
    <path d="M-10,-6 L-14,6 M10,-6 L12,6" stroke="#6a6a6a" strokeWidth={6} strokeLinecap="round" />
    <g transform={`translate(10 -160) rotate(${tilt})`}>
      <circle cx={0} cy={0} r={40} fill="#5abe4a" />
      <path d="M-20,-36 C0,-44 30,-36 36,-16 C20,-24 0,-26 -20,-20 Z" fill="#f2d23a" />
      <circle cx={14} cy={-4} r={11} fill="#f4f0e0" /><circle cx={16} cy={-4} r={6} fill="#1a1410" /><circle cx={14} cy={-7} r={2} fill="#fff" />
      <path d="M32,-8 C56,-8 62,12 50,28 C46,18 40,12 32,10 Z" fill="#3a3632" />
      <path d={`M34,12 C44,${16 + beak * 12} 46,${22 + beak * 12} 40,${28 + beak * 10} C36,${22 + beak * 8} 34,${18 + beak * 6} 30,14 Z`} fill="#2a2622" />
    </g>
  </g>
);

/** Leash: a red lead with a loop, held at (x,y) (dog's mouth), trailing to the right/left by len. */
export const Leash: React.FC<{ x: number; y: number; f: number; len?: number; dir?: number }> = ({ x, y, f, len = 220, dir = -1 }) => (
  <g>
    <path d={`M${x},${y} C${x + dir * 60},${y + 60 + Math.sin(f * 0.4) * 20} ${x + dir * 120},${y + 120} ${x + dir * len},${y + 140 + Math.sin(f * 0.3) * 14}`} stroke="#c8302a" strokeWidth={9} fill="none" strokeLinecap="round" />
    <ellipse cx={x + dir * len} cy={y + 150 + Math.sin(f * 0.3) * 14} rx={30} ry={18} fill="none" stroke="#c8302a" strokeWidth={9} />
    <rect x={x - 8} y={y - 6} width={16} height={14} rx={3} fill="#b8b8b8" />
  </g>
);

/** Grey wolf in profile facing right. feet at (x,y), s scale (~420 long). howl 0..1 raises head; walk phase optional; dark = silhouette tone. */
export const Wolf: React.FC<{ x: number; y: number; s?: number; howl?: number; walk?: number; flip?: boolean; dark?: number }> = ({ x, y, s = 1, howl = 0, walk, flip, dark = 0 }) => {
  const h = clamp(howl), w = walk ?? 0, mv = walk !== undefined;
  const fur = dark > 0.5 ? "#1e1a24" : "#7a7670", furD = dark > 0.5 ? "#141018" : "#4e4a46", belly = dark > 0.5 ? "#2a2630" : "#c8c0b4";
  const leg = (bx: number, ph: number) => <g transform={`translate(${bx} -150) rotate(${mv ? Math.sin(w + ph) * 24 : 0})`}><path d="M-14,0 L14,0 L10,150 L-12,150 Z" fill={furD} /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={190} ry={12} fill="#000" opacity={0.25} />
      {leg(-120, Math.PI)}{leg(110, 0)}
      <path d="M-200,-170 C-260,-160 -280,-120 -300,-70 C-260,-100 -230,-130 -190,-140 Z" fill={furD} />
      <path d={`M-200,-150 C-200,-220 -40,-240 90,-${220 + h * 30} C150,-200 160,-140 120,-110 C60,-96 -120,-96 -190,-110 Z`} fill={fur} />
      <path d="M-170,-112 C-80,-100 40,-100 110,-118" stroke={belly} strokeWidth={14} fill="none" opacity={0.6} />
      {leg(-150, Math.PI * 0.2)}{leg(130, Math.PI * 1.2)}
      {/* head: rises toward the sky while howling */}
      <g transform={`translate(120 -210) rotate(${-h * 55})`}>
        <path d="M-40,30 C-40,-30 10,-60 50,-50 L70,-20 C110,-14 140,-4 150,8 C140,22 100,30 60,30 Z" fill={fur} />
        <path d="M0,-54 L14,-100 L34,-50 Z" fill={furD} />
        <path d={`M60,26 C${90 + h * 6},${34 + h * 14} 120,${30 + h * 16} 146,${14 + h * 14}`} stroke={furD} strokeWidth={6} fill="none" />
        <circle cx={150} cy={6} r={8} fill="#0a0808" />
        <ellipse cx={58} cy={-20} rx={7} ry={5} fill={dark > 0.5 ? "#c8a050" : "#d8b048"} />
        <circle cx={59} cy={-21} r={2.5} fill="#0a0808" />
        <path d="M60,20 C90,26 120,28 140,22" stroke={belly} strokeWidth={8} fill="none" opacity={0.5} />
      </g>
    </g>
  );
};

/** Honeybee seen from above, head pointing along +x; s scale (~140 long at s=1); wag = waggle phase; buzz = wing blur phase. */
export const Bee: React.FC<{ x: number; y: number; s?: number; rot?: number; wag?: number; buzz?: number }> = ({ x, y, s = 1, rot = 0, wag = 0, buzz = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot + Math.sin(wag) * 14}) scale(${s})`}>
    <g opacity={0.45}>
      <ellipse cx={-6} cy={-34} rx={40} ry={16} fill="#eef6ff" transform={`rotate(${-20 + Math.sin(buzz) * 20} -6 -10)`} />
      <ellipse cx={-6} cy={34} rx={40} ry={16} fill="#eef6ff" transform={`rotate(${20 - Math.sin(buzz) * 20} -6 10)`} />
    </g>
    <ellipse cx={-40} cy={0} rx={42} ry={24} fill="#e8a428" />
    {[-60, -42, -24].map((bx, i) => <rect key={i} x={bx} y={-22} width={9} height={44} rx={4} fill="#2a1a0a" />)}
    <ellipse cx={10} cy={0} rx={22} ry={18} fill="#6a4a1a" />
    <ellipse cx={40} cy={0} rx={16} ry={15} fill="#2a1a0a" />
    <ellipse cx={42} cy={-10} rx={6} ry={8} fill="#1a1006" /><ellipse cx={42} cy={10} rx={6} ry={8} fill="#1a1006" />
    <path d="M52,-6 q20,-14 30,-10 M52,6 q20,14 30,10" stroke="#1a1006" strokeWidth={3} fill="none" />
    {[-1, 1].map((sd) => [0, 1, 2].map((i) => <path key={`${sd}${i}`} d={`M${4 + i * 8},${sd * 14} l${-10 + i * 6},${sd * 26}`} stroke="#2a1a0a" strokeWidth={3} />))}
  </g>
);

/** Honeycomb texture filling the frame (hex cells of radius r), some capped, some with honey shine. */
export const Comb: React.FC<{ r?: number; ox?: number; oy?: number }> = ({ r = 54, ox = 0, oy = 0 }) => {
  const rr = rng(7);
  const cells: React.ReactNode[] = [];
  const dx = r * Math.sqrt(3), dy = r * 1.5;
  for (let j = -2; j < 1920 / dy + 3; j++) for (let i = -2; i < 1080 / dx + 3; i++) {
    const cx = ox + i * dx + (j % 2 ? dx / 2 : 0), cy = oy + j * dy;
    const pts = Array.from({ length: 6 }).map((_, k) => `${cx + r * 0.94 * Math.cos((Math.PI / 3) * k + Math.PI / 6)},${cy + r * 0.94 * Math.sin((Math.PI / 3) * k + Math.PI / 6)}`).join(" ");
    const v = rr();
    cells.push(<polygon key={`${i}-${j}`} points={pts} fill={v < 0.35 ? "#f6d27a" : v < 0.7 ? "#c8861e" : "#8a5410"} stroke="#e8a830" strokeWidth={5} />);
    if (v > 0.7 && v < 0.85) cells.push(<ellipse key={`h${i}-${j}`} cx={cx - r * 0.25} cy={cy - r * 0.3} rx={r * 0.25} ry={r * 0.12} fill="#fff6c8" opacity={0.6} />);
  }
  return <g>{cells}</g>;
};

/** Golden savanna backdrop with acacia trees; pan = horizontal parallax offset (px, grows while tracking). */
export const Savanna: React.FC<{ f: number; pan?: number; horizon?: number }> = ({ f, pan = 0, horizon = 1050 }) => {
  const r = rng(11);
  const acacia = (x: number, y: number, s: number, key: string) => (
    <g key={key} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-6,0 L-4,-150 L-40,-200 M-4,-150 L30,-210 M-4,-120 L-20,-170" stroke="#4a3420" strokeWidth={12} fill="none" strokeLinecap="round" />
      <ellipse cx={-10} cy={-220} rx={150} ry={34} fill="#5a6a2a" /><ellipse cx={30} cy={-236} rx={90} ry={24} fill="#6a7a34" />
    </g>
  );
  const wrap = (x: number, w: number) => ((x % w) + w) % w - 200;
  return (
    <g>
      <rect x={-400} y={-400} width={1900} height={horizon + 400} fill="url(#x-sav)" />
      <circle cx={760} cy={horizon - 260} r={300} fill="url(#x-sun)" />
      <path d={`M-400,${horizon - 40} Q200,${horizon - 90} 700,${horizon - 50} T1500,${horizon - 60} L1500,${horizon + 20} L-400,${horizon + 20} Z`} fill="#c8a070" opacity={0.6} />
      {[0, 1, 2, 3].map((i) => acacia(wrap(i * 420 - pan * 0.25, 1700), horizon + 10, 0.55 + (i % 2) * 0.15, `a${i}`))}
      <rect x={-400} y={horizon} width={1900} height={1400} fill="url(#x-grass)" />
      {Array.from({ length: 120 }).map((_, i) => {
        const gx = wrap(r() * 1700 - pan * (0.6 + r() * 0.6), 1700), gy = horizon + 20 + r() * 900, hh = 20 + (gy - horizon) * 0.08;
        return <path key={i} d={`M${gx},${gy} q${4 + Math.sin(f * 0.08 + i) * 6},${-hh * 0.6} ${8 + Math.sin(f * 0.08 + i) * 10},${-hh}`} stroke={i % 3 ? "#e8bc6a" : "#b8843a"} strokeWidth={3} fill="none" />;
      })}
    </g>
  );
};

/** Forest ridge at dusk: layered pine silhouettes, a rocky ridge in front at ridgeY, rising moon. */
export const Ridge: React.FC<{ f: number; ridgeY?: number; far?: boolean }> = ({ f, ridgeY = 1180, far }) => {
  const r = rng(19);
  const pines = (y: number, c: string, sc: number, n: number, seed: number, key: string) => {
    const rr = rng(seed);
    return <g key={key}>{Array.from({ length: n }).map((_, i) => { const x = -100 + i * (1300 / n) + rr() * 40, h = (180 + rr() * 140) * sc; return <path key={i} d={`M${x},${y} L${x + h * 0.22},${y} L${x},${y - h} L${x - h * 0.22},${y} Z`} fill={c} />; })}<rect x={-400} y={y - 2} width={1900} height={1200} fill={c} /></g>;
  };
  void r;
  return (
    <g>
      <rect x={-400} y={-400} width={1900} height={2800} fill="url(#x-dusk)" />
      <circle cx={300} cy={560 - f * 0.2} r={70} fill="#f6ecd8" opacity={0.95} />
      <circle cx={300} cy={560 - f * 0.2} r={160} fill="#f6ecd8" opacity={0.08} />
      {pines(ridgeY - 260, "#3a2a44", 0.6, 22, 3, "p1")}
      {pines(ridgeY - 120, "#2a1e34", 0.85, 16, 5, "p2")}
      {far ? null : <path d={`M-400,${ridgeY} L80,${ridgeY - 70} L260,${ridgeY - 120} L470,${ridgeY - 90} L640,${ridgeY - 20} L1500,${ridgeY + 30} L1500,2400 L-400,2400 Z`} fill="#16101e" />}
    </g>
  );
};
