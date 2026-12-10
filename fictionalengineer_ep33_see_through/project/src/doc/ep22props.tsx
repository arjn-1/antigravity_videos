// Ep.22 S2/S3 props: bedroom, corridor, forest, cave, nocturnal animals, living room, title text.
// Everything is drawn in normal (moonless-but-legible) colours; scenes then show it through <Dark> or <Sensed>.
import React from "react";
import { rng } from "../kit/common";
import { SERIF, SANS } from "./palette";

export const Title: React.FC<{ k: number; text: string; sub?: string; y?: number; c?: string }> = ({ k, text, sub, y = 250, c = "#e8f6ff" }) =>
  k > 0 ? (
    <g opacity={k} transform={`translate(540 ${y + (1 - k) * 20})`}>
      {sub ? <text x={0} y={-74} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={8} fill="#9fe8ff" stroke="#000" strokeOpacity={0.6} strokeWidth={5} paintOrder="stroke">{sub}</text> : null}
      {text.split("\n").map((l, i) => (
        <text key={i} x={0} y={i * 92} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill={c} stroke="#000" strokeOpacity={0.6} strokeWidth={8} paintOrder="stroke">{l}</text>
      ))}
    </g>
  ) : null;

export const Label: React.FC<{ x: number; y: number; text: string; c?: string; k?: number; s?: number }> = ({ x, y, text, c = "#cfefff", k = 1, s = 30 }) =>
  k > 0 ? (
    <g opacity={k}>
      <rect x={x - text.length * s * 0.36 - 20} y={y - s - 8} width={text.length * s * 0.72 + 40} height={s + 26} rx={8} fill="rgba(4,8,16,0.72)" stroke={c} strokeWidth={2} />
      <text x={x} y={y + 2} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={s} letterSpacing={3} fill={c}>{text}</text>
    </g>
  ) : null;

/** A bedroom seen from the doorway (fills 1080x1920). */
export const Bedroom: React.FC<{ f: number }> = ({ f }) => {
  const hm = (f * 0.05) % (Math.PI * 2), hh = hm / 12 + 1.2;
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={1300} fill="#5a6270" />
      <rect x={-200} y={1100} width={1480} height={1100} fill="#6a5a48" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-200} x2={1280} y1={1140 + i * 90} y2={1140 + i * 90} stroke="#5a4a3a" strokeWidth={3} />)}
      {/* window with curtains */}
      <rect x={640} y={320} width={300} height={420} fill="#2a3448" stroke="#8a8a90" strokeWidth={10} />
      <line x1={790} x2={790} y1={320} y2={740} stroke="#8a8a90" strokeWidth={8} />
      <path d={`M620,300 q30,${220 + Math.sin(f * 0.05) * 10} 0,460 l70,0 q-20,-230 10,-460 Z`} fill="#6a4a5a" />
      <path d={`M960,300 q-30,${220 + Math.sin(f * 0.05 + 1) * 10} 0,460 l-70,0 q20,-230 -10,-460 Z`} fill="#6a4a5a" />
      {/* door */}
      <rect x={60} y={430} width={250} height={680} fill="#7a5a40" />
      <rect x={80} y={450} width={210} height={300} fill="none" stroke="#5a4030" strokeWidth={6} />
      <rect x={80} y={780} width={210} height={300} fill="none" stroke="#5a4030" strokeWidth={6} />
      <circle cx={280} cy={780} r={12} fill="#c8a860" />
      {/* clock */}
      <circle cx={470} cy={420} r={80} fill="#e8e4dc" stroke="#3a3030" strokeWidth={8} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={470 + Math.sin(i / 12 * 6.283) * 62} y1={420 - Math.cos(i / 12 * 6.283) * 62} x2={470 + Math.sin(i / 12 * 6.283) * 72} y2={420 - Math.cos(i / 12 * 6.283) * 72} stroke="#3a3030" strokeWidth={4} />)}
      <line x1={470} y1={420} x2={470 + Math.sin(hh) * 38} y2={420 - Math.cos(hh) * 38} stroke="#1a1414" strokeWidth={8} strokeLinecap="round" />
      <line x1={470} y1={420} x2={470 + Math.sin(hm) * 60} y2={420 - Math.cos(hm) * 60} stroke="#1a1414" strokeWidth={5} strokeLinecap="round" />
      <line x1={470} y1={420} x2={470 + Math.sin(f * 0.21) * 64} y2={420 - Math.cos(f * 0.21) * 64} stroke="#a02a2a" strokeWidth={2} />
      {/* bed */}
      <rect x={420} y={880} width={700} height={70} rx={10} fill="#4a3a30" />
      <rect x={430} y={800} width={680} height={110} rx={20} fill="#c8c8d0" />
      <path d="M520,830 q300,-40 600,10 l0,80 l-600,0 Z" fill="#5a6a8a" />
      <rect x={450} y={770} width={150} height={60} rx={20} fill="#e8e8ee" />
      <rect x={1080} y={640} width={60} height={310} fill="#4a3a30" />
      {/* bedside table with mug, book, phone */}
      <rect x={300} y={980} width={220} height={20} fill="#6a4a34" />
      <rect x={315} y={1000} width={190} height={170} fill="#5a3e2c" />
      <rect x={340} y={1060} width={140} height={6} fill="#3a2a20" />
      <path d="M340,980 l10,-60 l50,0 l10,60 Z" fill="#d8d0c0" />
      <path d="M410,935 q24,0 20,24 q-4,12 -16,10" stroke="#d8d0c0" strokeWidth={7} fill="none" />
      <rect x={420} y={962} width={80} height={18} fill="#8a2a2a" />
      <rect x={428} y={950} width={64} height={12} fill="#2a4a6a" />
      <rect x={455} y={940} width={44} height={10} rx={2} fill="#111" />
      {/* rug */}
      <ellipse cx={600} cy={1400} rx={380} ry={110} fill="#7a4a4a" />
      <ellipse cx={600} cy={1400} rx={320} ry={80} fill="none" stroke="#a87a5a" strokeWidth={6} />
      {/* slippers */}
      <ellipse cx={760} cy={1250} rx={34} ry={16} fill="#3a5a7a" /><ellipse cx={820} cy={1262} rx={34} ry={16} fill="#3a5a7a" />
    </g>
  );
};

/** One-point-perspective corridor, vanishing point (vx,vy); full 1080x1920. `scroll` moves the doors toward camera. */
export const Corridor: React.FC<{ vx?: number; vy?: number; scroll?: number; w?: number }> = ({ vx = 540, vy = 820, scroll = 0, w = 1080 }) => {
  const L = -400, R = w + 400, T = -300, B = 2300;
  const k = (z: number) => 1 / z;
  const doors = Array.from({ length: 7 }).map((_, i) => {
    let z = 1 + ((i * 1.2 - scroll) % 8.4 + 8.4) % 8.4;
    return z;
  }).sort((a, b) => b - a);
  const P = (x: number, y: number, z: number) => [vx + (x - vx) * k(z), vy + (y - vy) * k(z)];
  return (
    <g>
      <path d={`M${L},${T} L${R},${T} L${vx + 90},${vy - 140} L${vx - 90},${vy - 140} Z`} fill="#6a6a70" />
      <path d={`M${L},${B} L${R},${B} L${vx + 90},${vy + 160} L${vx - 90},${vy + 160} Z`} fill="#5a4e44" />
      <path d={`M${L},${T} L${vx - 90},${vy - 140} L${vx - 90},${vy + 160} L${L},${B} Z`} fill="#8a8478" />
      <path d={`M${R},${T} L${vx + 90},${vy - 140} L${vx + 90},${vy + 160} L${R},${B} Z`} fill="#7a7468" />
      <rect x={vx - 90} y={vy - 140} width={180} height={300} fill="#3a3a40" />
      {Array.from({ length: 10 }).map((_, i) => { const z = 1 + ((i * 0.9 - scroll * 0.8) % 9 + 9) % 9; const [x1, y1] = P(L, B, z), [x2] = P(R, B, z); return <line key={i} x1={x1} x2={x2} y1={y1} y2={y1} stroke="#4a4038" strokeWidth={6 / z} />; })}
      {doors.map((z, i) => {
        const side = i % 2 ? 1 : -1, xw = side < 0 ? L : R;
        const [ax, ay] = P(xw, 200, z), [bx, by] = P(xw, 1900, z), [cx2] = P(xw, 200, z + 0.5);
        if (z < 1.05) return null;
        const dx = side < 0 ? 0 : 0;
        void dx;
        return (
          <g key={i}>
            <path d={`M${ax},${ay} L${cx2},${P(xw, 200, z + 0.5)[1]} L${cx2},${P(xw, 1900, z + 0.5)[1]} L${bx},${by} Z`} fill="#6a4a34" />
            <circle cx={ax + (cx2 - ax) * 0.85} cy={(ay + by) / 2} r={10 / z} fill="#c8a860" />
            {i % 3 === 0 ? <rect x={P(xw, 0, z + 0.9)[0] - 20 / z} y={P(xw, 700, z + 0.9)[1]} width={40 / z} height={60 / z} fill="#c8c0a8" /> : null}
          </g>
        );
      })}
      {Array.from({ length: 4 }).map((_, i) => { const z = 1.2 + ((i * 2 - scroll) % 8 + 8) % 8; const [x, y] = P(vx, T + 60, z); return <rect key={`l${i}`} x={x - 90 / z} y={y} width={180 / z} height={18 / z} fill="#d8d8dc" />; })}
    </g>
  );
};

/** Dense night forest: layered trunks, swaying branches, roots and undergrowth. */
export const Forest: React.FC<{ f: number; pan?: number }> = ({ f, pan = 0 }) => {
  const r = rng(31);
  const layer = (n: number, y: number, h: number, w: number, c: string, sp: number, seed: number) => {
    const rr = rng(seed);
    return Array.from({ length: n }).map((_, i) => {
      const x = ((i * (1500 / n) + rr() * 80 - pan * sp) % 1600 + 1600) % 1600 - 260;
      const sway = Math.sin(f * 0.04 + i) * 14 * sp;
      return (
        <g key={`${seed}-${i}`}>
          <path d={`M${x - w / 2},${y} L${x - w * 0.3 + sway * 0.3},${y - h} L${x + w * 0.3 + sway * 0.3},${y - h} L${x + w / 2},${y} Z`} fill={c} />
          <path d={`M${x},${y - h * 0.6} q${60 + sway},-80 ${160 + sway * 2},-120`} stroke={c} strokeWidth={w * 0.25} fill="none" strokeLinecap="round" />
          <path d={`M${x},${y - h * 0.45} q${-50 + sway},-60 ${-140 + sway * 2},-90`} stroke={c} strokeWidth={w * 0.2} fill="none" strokeLinecap="round" />
          <ellipse cx={x + sway * 2} cy={y - h} rx={w * 2.6} ry={w * 1.7} fill={c} opacity={0.9} />
        </g>
      );
    });
  };
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#3a4a52" />
      {layer(9, 1180, 1300, 40, "#4a5a5e", 0.3, 2)}
      {layer(7, 1260, 1500, 70, "#3c4a48", 0.6, 3)}
      <rect x={-300} y={1150} width={1680} height={1100} fill="#4a4a3a" />
      {Array.from({ length: 26 }).map((_, i) => <ellipse key={i} cx={r() * 1300 - 100} cy={1200 + r() * 700} rx={60 + r() * 90} ry={18 + r() * 20} fill="#3e4a32" />)}
      {layer(4, 1900, 2200, 120, "#2e3a34", 1.0, 4)}
      {/* roots crossing the path */}
      {[1520, 1700].map((y, i) => <path key={i} d={`M-100,${y} q300,-60 520,10 t640,-20`} stroke="#4e3a2a" strokeWidth={26 - i * 6} fill="none" strokeLinecap="round" />)}
      <path d={`M240,1640 q120,-40 260,20`} stroke="#5a4430" strokeWidth={18} fill="none" strokeLinecap="round" />
      {/* ferns */}
      {Array.from({ length: 10 }).map((_, i) => { const x = r() * 1100, y = 1300 + r() * 600, s = Math.sin(f * 0.06 + i) * 8; return <g key={`fe${i}`}>{[-50, -20, 10, 40].map((a, j) => <path key={j} d={`M${x},${y} q${a + s},-60 ${a * 2 + s},-110`} stroke="#4a6a3a" strokeWidth={8} fill="none" />)}</g>; })}
    </g>
  );
};

/** Fireflies / insects (bright points), drawn OUTSIDE darkness so they glow. */
export const Fireflies: React.FC<{ f: number; n?: number; seed?: number }> = ({ f, n = 24, seed = 7 }) => {
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => { const x = r() * 1080 + Math.sin(f * 0.03 + i) * 60, y = 500 + r() * 1100 + Math.cos(f * 0.025 + i * 2) * 50, b = 0.5 + 0.5 * Math.sin(f * 0.2 + i * 3); return <g key={i}><circle cx={x} cy={y} r={14} fill="#e8ff9a" opacity={0.25 * b} /><circle cx={x} cy={y} r={4} fill="#f8ffd0" opacity={b} /></g>; })}</g>;
};

/** Unlit cave: jagged walls narrowing to a passage, stalactites, dripping water, a pool. */
export const Cave: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(41);
  const drips = [380, 610, 760];
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#5a524a" />
      <path d="M380,900 q160,-120 320,0 l40,500 l-400,0 Z" fill="#2a2420" />
      <path d="M-300,-300 L1380,-300 L1380,500 L900,640 L820,900 L700,760 L560,820 L420,700 L300,900 L180,600 L-300,520 Z" fill="#6a6056" />
      <path d="M-300,500 L180,600 L300,900 L340,1500 L-300,2220 Z" fill="#7a6e60" />
      <path d="M1380,480 L900,640 L820,900 L760,1500 L1380,2220 Z" fill="#6e6458" />
      <path d="M-300,2220 L340,1500 L760,1500 L1380,2220 Z" fill="#5e564c" />
      {Array.from({ length: 14 }).map((_, i) => { const x = -100 + i * 100 + r() * 40, l = 80 + r() * 200; return <path key={i} d={`M${x - 24},${-40} L${x},${l} L${x + 24},${-40} Z`} fill="#7e7466" />; })}
      {Array.from({ length: 18 }).map((_, i) => { const x = r() * 1080, y = 1500 + r() * 600; return <ellipse key={`b${i}`} cx={x} cy={y} rx={30 + r() * 60} ry={14 + r() * 20} fill="#4e463e" />; })}
      <ellipse cx={560} cy={1600} rx={260} ry={46} fill="#3a4a58" />
      {drips.map((x, i) => {
        const u = ((f + i * 23) % 50) / 50;
        return <g key={i}><circle cx={x} cy={200 + u * 1380} r={6} fill="#bfd8e8" opacity={u < 0.98 ? 0.9 : 0} />{u < 0.2 ? <ellipse cx={x} cy={1600} rx={20 + u * 300} ry={4 + u * 40} fill="none" stroke="#bfd8e8" strokeWidth={3} opacity={1 - u * 5} /> : null}</g>;
      })}
    </g>
  );
};

export const Owl: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => {
  const turn = Math.sin(f * 0.04) * 10, blink = (f % 90) < 4 ? 0.1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-200,40 L220,30" stroke="#4e3a2a" strokeWidth={26} strokeLinecap="round" />
      <ellipse cx={0} cy={-60} rx={60} ry={95} fill="#8a7458" />
      <ellipse cx={0} cy={-40} rx={40} ry={70} fill="#b8a080" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-20 + (i % 3) * 20},${-60 + Math.floor(i / 3) * 30} l6,8 l6,-8`} stroke="#6a5440" strokeWidth={3} fill="none" />)}
      <g transform={`rotate(${turn} 0 -160)`}>
        <ellipse cx={0} cy={-160} rx={62} ry={54} fill="#8a7458" />
        <path d="M-50,-200 l-14,-30 l34,16 Z M50,-200 l14,-30 l-34,16 Z" fill="#6a5440" />
        <ellipse cx={-24} cy={-162} rx={24} ry={24} fill="#e8d8b0" />
        <ellipse cx={24} cy={-162} rx={24} ry={24} fill="#e8d8b0" />
        <ellipse cx={-24} cy={-162} rx={14} ry={14 * blink} fill="#f2a020" />
        <ellipse cx={24} cy={-162} rx={14} ry={14 * blink} fill="#f2a020" />
        <circle cx={-24} cy={-162} r={7 * blink} fill="#111" /><circle cx={24} cy={-162} r={7 * blink} fill="#111" />
        <path d="M-6,-146 l6,16 l6,-16 Z" fill="#3a2a1a" />
      </g>
      <path d="M-14,30 l-6,14 M0,30 l0,14 M14,30 l6,14" stroke="#c8a040" strokeWidth={5} />
    </g>
  );
};

export const Deer: React.FC<{ x: number; y: number; s?: number; walk: number }> = ({ x, y, s = 1, walk }) => {
  const l = Math.sin(walk) * 16;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-80, l], [-50, -l], [70, -l], [100, l]].map(([lx, a], i) => <path key={i} d={`M${lx},-150 l${a * 0.5},80 l${-a * 0.2},70`} stroke="#7a5a3a" strokeWidth={14} strokeLinecap="round" fill="none" />)}
      <ellipse cx={10} cy={-180} rx={130} ry={56} fill="#9a7048" />
      <ellipse cx={10} cy={-160} rx={110} ry={30} fill="#c8a888" opacity={0.5} />
      <path d="M110,-200 L170,-300 L200,-290 L150,-190 Z" fill="#9a7048" />
      <ellipse cx={200} cy={-300} rx={44} ry={24} fill="#9a7048" transform="rotate(20 200 -300)" />
      <circle cx={232} cy={-292} r={6} fill="#111" />
      <path d="M180,-322 l-10,-40 M190,-325 l10,-46 M170,-360 l-20,-14 M200,-370 l20,-12" stroke="#6a5038" strokeWidth={6} strokeLinecap="round" />
      <path d="M190,-318 l-20,-18 l14,-4 Z" fill="#7a5a3a" />
      <path d="M-120,-190 q-20,-10 -14,-30" stroke="#e8e0d0" strokeWidth={14} strokeLinecap="round" fill="none" />
    </g>
  );
};

export const Fox: React.FC<{ x: number; y: number; s?: number; walk: number }> = ({ x, y, s = 1, walk }) => {
  const l = Math.sin(walk) * 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-50, l], [-30, -l], [40, -l], [60, l]].map(([lx, a], i) => <path key={i} d={`M${lx},-60 l${a * 0.5},60`} stroke="#3a2a20" strokeWidth={10} strokeLinecap="round" />)}
      <path d="M-70,-80 q-100,-10 -150,30 q60,10 150,0 Z" fill="#c8682a" />
      <path d="M-210,-52 q-14,6 -10,14 q14,-4 20,-10 Z" fill="#f0e8e0" />
      <ellipse cx={0} cy={-80} rx={80} ry={34} fill="#c8682a" />
      <path d="M60,-90 l60,-20 l30,20 l-30,16 l-60,10 Z" fill="#c8682a" />
      <path d="M90,-108 l6,-30 l14,24 Z M112,-104 l12,-28 l8,26 Z" fill="#a8521e" />
      <path d="M150,-90 l-30,12 l10,6 Z" fill="#f0e8e0" />
      <circle cx={122} cy={-96} r={4} fill="#111" />
    </g>
  );
};

/** Living room in one-point perspective (POV), `walk` moves us forward. */
export const LivingRoom: React.FC<{ f: number; walk: number }> = ({ f, walk }) => {
  const z = 1 + walk * 0.5;
  return (
    <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
      <rect x={-300} y={-300} width={1680} height={1300} fill="#5e5a54" />
      <rect x={-300} y={1000} width={1680} height={1300} fill="#5a4636" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={540} y1={980} x2={-1200 + i * 320} y2={2400} stroke="#4a3a2c" strokeWidth={3} />)}
      {/* bookcase */}
      <rect x={-60} y={300} width={260} height={720} fill="#5a3e2a" />
      {Array.from({ length: 4 }).map((_, j) => <g key={j}><rect x={-50} y={320 + j * 175} width={240} height={10} fill="#3a2a1e" />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-40 + i * 28} y={240 + j * 175 + 100 - (i % 3) * 12} width={22} height={70 + (i % 3) * 12} fill={["#8a3a3a", "#3a5a7a", "#6a7a3a", "#c8a860"][i % 4]} />)}</g>)}
      {/* picture & lamp */}
      <rect x={430} y={420} width={240} height={170} fill="#3a4a5a" stroke="#b8a070" strokeWidth={10} />
      <path d="M440,580 l80,-80 l60,50 l40,-30 l50,60 Z" fill="#6a7a6a" />
      <path d="M860,620 l-50,0 l20,-90 l40,0 Z" fill="#d8ccb0" />
      <line x1={835} y1={620} x2={835} y2={1010} stroke="#3a3430" strokeWidth={8} />
      {/* sofa */}
      <rect x={300} y={830} width={520} height={190} rx={30} fill="#5a6a7a" />
      <rect x={320} y={760} width={480} height={110} rx={30} fill="#64748a" />
      <rect x={280} y={820} width={60} height={200} rx={20} fill="#4e5e6e" /><rect x={780} y={820} width={60} height={200} rx={20} fill="#4e5e6e" />
      <rect x={380} y={790} width={90} height={70} rx={16} fill="#c8a860" transform="rotate(-8 425 825)" />
      {/* coffee table + toy on floor */}
      <path d="M320,1220 L800,1220 L860,1300 L260,1300 Z" fill="#6a4a34" />
      <rect x={290} y={1300} width={20} height={80} fill="#4a3424" /><rect x={810} y={1300} width={20} height={80} fill="#4a3424" />
      <rect x={480} y={1180} width={90} height={40} rx={4} fill="#3a3a40" />
      <circle cx={700} cy={1200} r={22} fill="#c8c0b0" />
      <rect x={140} y={1620} width={120} height={70} rx={10} fill="#c83a3a" transform={`rotate(${Math.sin(f * 0.01) * 2} 200 1655)`} />
      <circle cx={940} cy={1560} r={46} fill="#3a7ac8" />
      {/* plant */}
      <rect x={930} y={900} width={90} height={120} fill="#8a5a3a" />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M975,900 q${(i - 3) * 30 + Math.sin(f * 0.05 + i) * 6},-120 ${(i - 3) * 60},-220`} stroke="#4a7a4a" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    </g>
  );
};
