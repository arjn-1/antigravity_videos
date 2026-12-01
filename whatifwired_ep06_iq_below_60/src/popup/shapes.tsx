// Paper-cut objects for Episode 03 (Earth, sky, trees, flowers and food carried over from Episodes 01–02). Each is plain SVG meant to sit inside a <Card>.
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

// The whole Earth: paper ocean, green land, little forests. damage: 0 healthy → 1 brown and cracked.
export const Earth: React.FC<{ cx: number; cy: number; r: number; id: string; rot?: number; damage?: number }> = ({ cx, cy, r, id, rot = 0, damage = 0 }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={mixColor(PU.ocean, "#4f7f93", damage * 0.6)} {...edge} strokeWidth={16} />
    <clipPath id={`${id}-oc`}><circle cx={cx} cy={cy} r={r - 4} /></clipPath>
    <g clipPath={`url(#${id}-oc)`}>
      {Array.from({ length: 7 }, (_, i) => {
        const y = cy - r + 50 + i * (r / 3.6);
        let d = `M${cx - r},${y} `;
        for (let x = cx - r; x <= cx + r; x += 24) d += `L${x},${(y + Math.sin(x / 40 + i + rot * 20) * 6).toFixed(1)} `;
        return <path key={i} d={d} fill="none" stroke={PU.oceanL} strokeWidth={6} strokeLinecap="round" opacity={0.6} />;
      })}
    </g>
    <GlobeLand cx={cx} cy={cy} r={r} id={id} rot={rot} dry={damage * 0.85} />
    <g clipPath={`url(#${id}-oc)`}>
      {damage > 0.05 ? Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={crackPath(cx - r * 0.7 + (i % 3) * r * 0.6, cy - r * 0.55 + Math.floor(i / 3) * r * 0.5, r * 0.45 * damage, hash(i + 4) * 6, i + 9, 5)} fill="none" stroke="#4a2c14" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
      )) : null}
      <circle cx={cx + r * 0.35} cy={cy + r * 0.3} r={r * 1.05} fill="#000" opacity={0.16} />
      <circle cx={cx - r * 0.35} cy={cy - r * 0.4} r={r * 0.42} fill="#fff" opacity={0.1} />
    </g>
  </g>
);

// ---------- flowers & plants ----------
export const Flower: React.FC<{ x: number; y: number; h?: number; s?: number; color: string; center?: string; wilt?: number; sway?: number; petals?: number }> = ({ x, y, h = 220, s = 1, color, center = PU.yellow, wilt = 0, sway = 0, petals = 6 }) => {
  const c = mixColor(color, "#b5a58a", wilt * 0.7);
  const top = { x: sway * 0.5 + wilt * 40, y: -h * (1 - wilt * 0.15) };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0,0 Q${sway * 0.3},${-h * 0.5} ${top.x},${top.y}`} fill="none" stroke={PU.card} strokeWidth={22} strokeLinecap="round" />
      <path d={`M0,0 Q${sway * 0.3},${-h * 0.5} ${top.x},${top.y}`} fill="none" stroke={mixColor(PU.leafD, "#8a7a4a", wilt)} strokeWidth={12} strokeLinecap="round" />
      <path d={`M0,${-h * 0.35} C30,${-h * 0.45} 70,${-h * 0.42} 86,${-h * 0.34} C60,${-h * 0.28} 26,${-h * 0.28} 0,${-h * 0.35} Z`} fill={mixColor(PU.leaf, "#9c8a50", wilt)} {...edge} strokeWidth={7} />
      <g transform={`translate(${top.x} ${top.y}) rotate(${wilt * 70 + sway * 0.2})`}>
        {Array.from({ length: petals }, (_, i) => (
          <ellipse key={`e${i}`} cx={0} cy={-42} rx={26} ry={44} transform={`rotate(${(i * 360) / petals})`} fill={PU.card} />
        ))}
        {Array.from({ length: petals }, (_, i) => (
          <ellipse key={i} cx={0} cy={-40} rx={20} ry={37} transform={`rotate(${(i * 360) / petals})`} fill={c} />
        ))}
        <circle r={26} fill={center} stroke={PU.card} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos(i * 1.3) * 12} cy={Math.sin(i * 1.3) * 12} r={3.5} fill={PU.ink} opacity={0.4} />)}
      </g>
    </g>
  );
};

export const Leaf: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string }> = ({ x, y, s = 1, rot = 0, color = PU.orange }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-40,0 C-20,-26 20,-26 40,0 C20,26 -20,26 -40,0 Z" fill={color} {...edge} strokeWidth={6} />
    <path d="M-36,0 L36,0" stroke={mixColor(color, "#000000", 0.3)} strokeWidth={3} />
  </g>
);

// ---------- the dinner table ----------
export const Food: React.FC<{ kind: string; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => {
  const g = (c: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`}>{c}</g>;
  switch (kind) {
    case "apple": return g(<><circle r={34} fill={PU.red} {...edge} strokeWidth={8} /><path d="M0,-32 l6,-18" stroke="#5a3a1a" strokeWidth={6} strokeLinecap="round" /><path d="M6,-44 c14,-10 26,-4 28,2 c-12,6 -22,4 -28,-2 Z" fill={PU.leaf} /><circle cx={-12} cy={-10} r={8} fill="#fff" opacity={0.45} /></>);
    case "strawberry": return g(<><path d="M0,-30 C30,-30 30,10 0,34 C-30,10 -30,-30 0,-30 Z" fill="#e0384a" {...edge} strokeWidth={8} /><path d="M-18,-30 L0,-40 L18,-30 L0,-22 Z" fill={PU.leaf} />{[[-8, -6], [8, 0], [-4, 14], [10, -16], [-12, 6]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={2.5} fill="#ffe08a" />)}</>);
    case "cherries": return g(<><path d="M-16,0 Q-4,-40 14,-56 Q10,-30 18,4" fill="none" stroke="#5a3a1a" strokeWidth={5} /><circle cx={-16} cy={8} r={18} fill="#b0182a" {...edge} strokeWidth={7} /><circle cx={20} cy={10} r={18} fill="#b0182a" {...edge} strokeWidth={7} /></>);
    case "tomato": return g(<><circle r={32} fill="#e8442e" {...edge} strokeWidth={8} /><path d="M-16,-26 L0,-34 L16,-26 L4,-22 L0,-30 L-4,-22 Z" fill={PU.leafD} /></>);
    case "almonds": return g(<>{[[-24, 6], [0, -6], [24, 6], [-10, 16], [14, 18]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={12} ry={18} transform={`rotate(${i * 30} ${a} ${b})`} fill="#c58a4e" stroke={PU.card} strokeWidth={5} />)}</>);
    case "pumpkin": return g(<><ellipse rx={46} ry={34} fill={PU.orange} {...edge} strokeWidth={8} /><path d="M-16,-30 Q-22,0 -16,30 M16,-30 Q22,0 16,30" fill="none" stroke="#c06420" strokeWidth={4} /><path d="M0,-32 l4,-16" stroke={PU.leafD} strokeWidth={8} strokeLinecap="round" /></>);
    case "bread": return g(<><path d="M-60,14 C-66,-24 -30,-36 0,-36 C30,-36 66,-24 60,14 Z" fill="#d99a52" {...edge} strokeWidth={8} />{[-24, 0, 24].map((a) => <path key={a} d={`M${a - 8},-20 l14,14`} stroke="#a8682a" strokeWidth={5} strokeLinecap="round" />)}</>);
    case "egg": return g(<><path d="M-44,4 C-50,-24 -20,-34 0,-30 C30,-36 52,-16 44,8 C36,30 -36,30 -44,4 Z" fill="#ffffff" {...edge} strokeWidth={8} /><circle cx={0} cy={-2} r={16} fill={PU.yellow} stroke="#f2a93b" strokeWidth={3} /></>);
    case "milk": return g(<><path d="M-24,-50 L24,-50 L20,40 L-20,40 Z" fill="#eaf4fb" {...edge} strokeWidth={8} /><path d="M-22,-20 L22,-20 L20,40 L-20,40 Z" fill="#ffffff" /><path d="M-14,-40 v50" stroke="#fff" strokeWidth={5} opacity={0.7} /></>);
    case "banana": return g(<><path d="M-50,-10 C-30,30 30,30 50,-14 C40,10 -30,14 -50,-10 Z" fill="#f4d24a" {...edge} strokeWidth={7} /><path d="M46,-14 l8,-8" stroke="#6b4a2e" strokeWidth={6} strokeLinecap="round" /></>);
    case "rice": return g(<><path d="M-50,-6 C-50,30 50,30 50,-6 Z" fill="#7aa6c9" {...edge} strokeWidth={8} /><path d="M-46,-6 C-40,-34 40,-34 46,-6 Z" fill="#fbfaf2" stroke={PU.card} strokeWidth={4} /></>);
    default: return null;
  }
};


// ---------- the photosynthesizing person (one character, used in every scene) ----------
const SKIN = "#e0a57a";
const SKIN_GREEN = "#5fbf6a";
export type Pose = { aL?: number; aR?: number; bL?: number; bR?: number };
// green: skin 0 → 1 leafy green. leaves: 0 → 1 leaf growth on arms, shoulders and head. glow: halo.
// tired: 0 → 1 droop and sleepy eyes. sit: bent legs. Arms: a = shoulder angle (0 down, 180 up), b = elbow bend.
export const Person: React.FC<{
  x: number; y: number; s?: number; green?: number; leaves?: number; glow?: number; tired?: number; sit?: boolean;
  pose?: Pose; smile?: number; shirt?: string; hand?: React.ReactNode; wink?: boolean; mouthOpen?: number; skinTone?: string; hair?: string; pants?: string;
}> = ({ x, y, s = 1, green = 0, leaves = 0, glow = 0, tired = 0, sit = false, pose = {}, smile = 1, shirt = PU.orange, hand, mouthOpen = 0, skinTone = SKIN, hair = "#3a2a1e", pants = "#3e5a8a" }) => {
  const skin = mixColor(skinTone, SKIN_GREEN, green);
  const skinD = mixColor("#c4865c", "#3f9b58", green);
  const { aL = 12, aR = 12, bL = 0, bR = 0 } = pose;
  const droop = tired * 14;
  const legH = 120;
  const off = sit ? 60 : 0;
  const arm = (side: number, a: number, b: number) => {
    const rot = side < 0 ? a : -a;
    const bend = side < 0 ? b : -b;
    return (
      <g transform={`translate(${side * 52} ${-232 + droop}) rotate(${rot})`}>
        <rect x={-15} y={-6} width={30} height={64} rx={15} fill={shirt} {...edge} strokeWidth={7} />
        <g transform={`translate(0 52) rotate(${bend})`}>
          <rect x={-13} y={-4} width={26} height={64} rx={13} fill={skin} {...edge} strokeWidth={7} />
          <circle cx={0} cy={64} r={16} fill={skin} {...edge} strokeWidth={6} />
          {leaves > 0.02 ? [12, 38].map((ly, i) => (
            <path key={i} transform={`translate(${side * 12} ${ly}) rotate(${side * (60 + i * 10)}) scale(${leaves})`} d="M0,0 C8,-16 30,-18 40,-6 C28,6 10,8 0,0 Z" fill={PU.leafL} stroke={PU.card} strokeWidth={4} />
          )) : null}
          {side > 0 && hand ? <g transform="translate(0 64)">{hand}</g> : null}
        </g>
        {leaves > 0.02 ? (
          <path transform={`translate(${side * 14} 24) rotate(${side * 70}) scale(${leaves})`} d="M0,0 C8,-16 30,-18 40,-6 C28,6 10,8 0,0 Z" fill={PU.leaf} stroke={PU.card} strokeWidth={4} />
        ) : null}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0.01 ? (
        <g opacity={glow}>
          <circle cx={0} cy={-190} r={190} fill="#d9ff7a" opacity={0.18} />
          <circle cx={0} cy={-190} r={140} fill="#e9ff9a" opacity={0.22} />
        </g>
      ) : null}
      {/* legs */}
      {sit ? (
        <path d="M-50,0 L-50,-60 L50,-60 L50,0 Z M-56,0 h44 v14 h-44 Z M12,0 h44 v14 h-44 Z" fill={pants} {...edge} strokeWidth={8} />
      ) : (
        <>
          <rect x={-40} y={-legH} width={34} height={legH} rx={14} fill={pants} {...edge} strokeWidth={8} />
          <rect x={6} y={-legH} width={34} height={legH} rx={14} fill={pants} {...edge} strokeWidth={8} />
          <path d="M-46,0 h40 v-14 h-34 Z M6,0 h40 l-6,-14 h-34 Z" fill={PU.ink} />
        </>
      )}
      <g transform={`translate(0 ${off})`}>
      {arm(-1, aL, bL)}
      {/* torso */}
      <g>
        <path d={`M-54,${-legH + 4} C-60,${-180} -62,${-232 + droop} -40,${-244 + droop} L40,${-244 + droop} C62,${-232 + droop} 60,-180 54,${-legH + 4} Z`} fill={shirt} {...edge} strokeWidth={9} />
        <path d={`M-20,${-244 + droop} Q0,${-226 + droop} 20,${-244 + droop}`} fill={skinD} />
        {leaves > 0.02 ? [-1, 1].map((sd) => (
          <path key={sd} transform={`translate(${sd * 44} ${-246 + droop}) rotate(${sd * -40}) scale(${leaves * 1.2})`} d="M0,0 C8,-16 30,-18 40,-6 C28,6 10,8 0,0 Z" fill={PU.leafL} stroke={PU.card} strokeWidth={4} />
        )) : null}
      </g>
      {arm(1, aR, bR)}
      {/* head */}
      <g transform={`translate(0 ${droop}) rotate(${tired * 8} 0 -250)`}>
        <rect x={-14} y={-262} width={28} height={24} fill={skin} />
        <circle cx={0} cy={-300} r={50} fill={skin} {...edge} strokeWidth={9} />
        <path d="M-50,-306 C-52,-352 52,-352 50,-306 C40,-330 -40,-330 -50,-306 Z" fill={hair} />
        {tired > 0.5 ? (
          <path d="M-26,-300 h14 M12,-300 h14" stroke={PU.ink} strokeWidth={5} strokeLinecap="round" />
        ) : (
          <><circle cx={-18} cy={-300} r={6} fill={PU.ink} /><circle cx={18} cy={-300} r={6} fill={PU.ink} /></>
        )}
        <circle cx={-30} cy={-284} r={8} fill="#ff8a8a" opacity={0.35} /><circle cx={30} cy={-284} r={8} fill="#ff8a8a" opacity={0.35} />
        {mouthOpen > 0.1 ? <ellipse cx={0} cy={-276} rx={10} ry={8 * mouthOpen} fill="#7a2a22" /> :
          <path d={smile >= 0 ? `M-14,-280 Q0,${-280 + 12 * smile} 14,-280` : `M-14,-272 Q0,${-272 + 10 * smile} 14,-272`} fill="none" stroke={PU.ink} strokeWidth={4} strokeLinecap="round" />}
        {leaves > 0.02 ? (
          <g transform={`translate(0 -350) scale(${leaves})`}>
            <path d="M0,0 V-26" stroke={PU.leafD} strokeWidth={5} />
            <path d="M0,-22 C-6,-40 -30,-42 -36,-30 C-24,-20 -8,-20 0,-22 Z" fill={PU.leafL} stroke={PU.card} strokeWidth={4} />
            <path d="M0,-22 C6,-40 30,-42 36,-30 C24,-20 8,-20 0,-22 Z" fill={PU.leaf} stroke={PU.card} strokeWidth={4} />
          </g>
        ) : null}
      </g>
      </g>
    </g>
  );
};

// golden sunlight beams from (sx, sy) towards a target
export const Beams: React.FC<{ sx: number; sy: number; tx: number; ty: number; k?: number; n?: number; spread?: number; t?: number }> = ({ sx, sy, tx, ty, k = 1, n = 5, spread = 160, t = 0 }) => (
  <g opacity={k}>
    {Array.from({ length: n }, (_, i) => {
      const off = (i - (n - 1) / 2) * (spread / Math.max(1, n - 1));
      const ex = tx + off, ey = ty;
      const w = 22 + 6 * Math.sin(t * 0.2 + i);
      return <path key={i} d={`M${sx - 8},${sy} L${sx + 8},${sy} L${ex + w / 2},${ey} L${ex - w / 2},${ey} Z`} fill="#ffe27a" opacity={0.35 + 0.15 * Math.sin(t * 0.15 + i)} />;
    })}
  </g>
);

export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; color?: string; k?: number; w?: number }> = ({ x1, y1, x2, y2, color = PU.yellow, k = 1, w = 22 }) => {
  const ex = x1 + (x2 - x1) * k, ey = y1 + (y2 - y1) * k;
  const a = Math.atan2(ey - y1, ex - x1);
  const hx = ex - Math.cos(a) * 30, hy = ey - Math.sin(a) * 30;
  const nx = -Math.sin(a), ny = Math.cos(a);
  return k <= 0.02 ? null : (
    <g>
      <path d={`M${x1},${y1} L${hx},${hy}`} stroke={PU.card} strokeWidth={w + 12} strokeLinecap="round" />
      <path d={`M${hx + nx * (w + 12)},${hy + ny * (w + 12)} L${ex},${ey} L${hx - nx * (w + 12)},${hy - ny * (w + 12)} Z`} fill={PU.card} stroke={PU.card} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M${x1},${y1} L${hx},${hy}`} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${hx + nx * (w + 6)},${hy + ny * (w + 6)} L${ex - Math.cos(a) * 4},${ey - Math.sin(a) * 4} L${hx - nx * (w + 6)},${hy - ny * (w + 6)} Z`} fill={color} />
    </g>
  );
};

// energy meter: a paper battery
export const Meter: React.FC<{ x: number; y: number; s?: number; level: number; label?: string }> = ({ x, y, s = 1, level, label = "ENERGY" }) => {
  const c = level < 0.3 ? PU.red : level < 0.6 ? PU.yellow : PU.leafL;
  const lv = Math.max(0, Math.min(1, level));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-30} y={-20} width={60} height={22} rx={6} fill={PU.ink} />
      <rect x={-70} y={0} width={140} height={340} rx={20} fill={PU.card} stroke={PU.ink} strokeWidth={8} />
      <rect x={-54} y={16 + 308 * (1 - lv)} width={108} height={308 * lv} rx={10} fill={c} />
      {[1, 2, 3].map((i) => <path key={i} d={`M-54,${16 + i * 77} h108`} stroke={PU.card} strokeWidth={6} opacity={0.8} />)}
      <path d="M8,120 L-22,180 L2,180 L-10,236 L28,166 L4,166 Z" fill={PU.ink} opacity={0.75} />
      <text x={0} y={400} textAnchor="middle" fontFamily="Lilita One" fontSize={44} fill={PU.card} stroke={PU.ink} strokeWidth={10} paintOrder="stroke">{label}</text>
    </g>
  );
};

export const Bar: React.FC<{ x: number; y: number; h: number; w?: number; color: string; label: string; k?: number }> = ({ x, y, h, w = 150, color, label, k = 1 }) => (
  <g>
    <rect x={x - w / 2} y={y - h * k} width={w} height={h * k} rx={12} fill={color} {...edge} />
    <text x={x} y={y - h * k - 28} textAnchor="middle" fontFamily="Lilita One" fontSize={64} fill={PU.card} stroke={PU.ink} strokeWidth={12} paintOrder="stroke">{label}</text>
  </g>
);

// magnifier showing the leaf-like structures (chloroplast-style ovals) in the skin
export const Magnifier: React.FC<{ x: number; y: number; r?: number; t?: number }> = ({ x, y, r = 150, t = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${r * 0.7},${r * 0.7} L${r * 1.25},${r * 1.25}`} stroke="#6b4428" strokeWidth={36} strokeLinecap="round" />
    <circle r={r + 14} fill={PU.ink} />
    <circle r={r} fill="#cfeec2" />
    {Array.from({ length: 7 }, (_, i) => {
      const cx = (i % 3 - 1) * r * 0.55 + (Math.floor(i / 3) % 2) * r * 0.27;
      const cy = (Math.floor(i / 3) - 1) * r * 0.55;
      return (
        <g key={i} transform={`translate(${cx} ${cy}) rotate(${i * 25 + Math.sin(t * 0.1 + i) * 6})`}>
          <ellipse rx={r * 0.26} ry={r * 0.15} fill={PU.leaf} stroke={PU.card} strokeWidth={4} />
          {[-1, 0, 1].map((j) => <rect key={j} x={j * r * 0.09 - 5} y={-r * 0.08} width={10} height={r * 0.16} rx={3} fill={PU.leafD} />)}
        </g>
      );
    })}
    <circle r={r} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={10} strokeDasharray="60 400" transform="rotate(-140)" />
  </g>
);

export const Badge: React.FC<{ x: number; y: number; r?: number; children: React.ReactNode; slash?: number; fill?: string }> = ({ x, y, r = 110, children, slash = 0, fill = "#e9f4e4" }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 14} fill={PU.card} {...edge} />
    <circle r={r} fill={fill} />
    {children}
    {slash > 0 ? (
      <g transform="rotate(-40)">
        <rect x={-r - 10} y={-16} width={(2 * r + 20) * slash} height={32} rx={10} fill={PU.card} />
        <rect x={-r - 6} y={-11} width={(2 * r + 12) * slash} height={22} rx={8} fill={PU.red} />
      </g>
    ) : null}
  </g>
);

export const Icon: React.FC<{ kind: string; s?: number }> = ({ kind, s = 1 }) => {
  const g = (c: React.ReactNode) => <g transform={`scale(${s})`}>{c}</g>;
  switch (kind) {
    case "pan": return g(<><circle cx={-12} cy={0} r={46} fill="#4a4f58" {...edge} strokeWidth={7} /><rect x={30} y={-10} width={70} height={20} rx={8} fill="#6b4428" stroke={PU.card} strokeWidth={6} /><circle cx={-12} cy={0} r={22} fill="#fff" /><circle cx={-12} cy={0} r={10} fill={PU.yellow} /></>);
    case "cart": return g(<><path d="M-70,-50 h22 l18,70 h74 l18,-52 h-104" fill="none" stroke={PU.ink} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" /><circle cx={-20} cy={40} r={11} fill={PU.ink} /><circle cx={40} cy={40} r={11} fill={PU.ink} /><rect x={-36} y={-40} width={30} height={30} rx={4} fill={PU.red} /><circle cx={20} cy={-24} r={16} fill={PU.leafL} /></>);
    case "breakfast": return g(<><ellipse rx={70} ry={24} cy={20} fill={PU.card} stroke="#d8cfba" strokeWidth={5} /><path d="M-44,10 C-50,-18 -20,-28 0,-24 C30,-30 52,-10 44,14 C36,30 -36,30 -44,10 Z" fill="#fff" stroke={PU.card} strokeWidth={4} /><circle cx={0} cy={2} r={15} fill={PU.yellow} /></>);
    case "brain": return g(<><path d="M-60,10 C-74,-30 -40,-60 -10,-50 C10,-70 50,-60 56,-30 C80,-20 76,24 50,30 C40,50 -40,50 -50,30 C-66,28 -70,20 -60,10 Z" fill="#f2a7c8" {...edge} strokeWidth={8} /><path d="M-30,-30 q14,10 0,24 q-14,12 4,26 M10,-40 q-10,16 6,26 q16,10 0,28 M40,-16 q-14,8 0,20" fill="none" stroke="#d0709a" strokeWidth={6} strokeLinecap="round" /></>);
    case "muscle": return g(<><path d="M-70,40 C-74,10 -60,-10 -40,-14 C-30,-50 -6,-66 14,-56 C34,-46 30,-24 14,-20 C36,-14 60,0 62,26 C64,46 40,56 10,52 C-20,50 -50,56 -70,40 Z" fill={SKIN_GREEN} {...edge} strokeWidth={8} /><path d="M-20,10 q24,-24 50,-2" fill="none" stroke="#3f9b58" strokeWidth={6} strokeLinecap="round" /></>);
    case "flame": return g(<><path d="M0,-50 C24,-20 36,0 28,24 C22,42 -22,42 -28,24 C-36,0 -14,-14 -6,-30 C0,-14 6,-8 10,-6 C10,-24 6,-36 0,-50 Z" fill={PU.orange} stroke={PU.card} strokeWidth={6} /><path d="M0,-6 C10,8 14,18 8,28 C2,34 -10,32 -12,22 C-14,12 -6,6 0,-6 Z" fill={PU.yellow} /></>);
    case "co2": return g(<><circle r={40} fill="#c7cdd4" {...edge} strokeWidth={7} /><text y={13} textAnchor="middle" fontFamily="Lilita One" fontSize={34} fill={PU.ink}>CO<tspan fontSize={20} dy={6}>2</tspan></text></>);
    case "drop": return g(<path d="M0,-40 C16,-14 26,2 26,14 C26,30 13,40 0,40 C-13,40 -26,30 -26,14 C-26,2 -16,-14 0,-40 Z" fill={PU.oceanL} {...edge} strokeWidth={7} />);
    case "sugar": return g(<><path d="M-30,-20 L0,-36 L30,-20 L0,-4 Z" fill="#ffffff" stroke={PU.card} strokeWidth={4} /><path d="M-30,-20 L0,-4 L0,32 L-30,16 Z" fill="#e8e2d4" stroke={PU.card} strokeWidth={4} /><path d="M30,-20 L0,-4 L0,32 L30,16 Z" fill="#d6cfbf" stroke={PU.card} strokeWidth={4} /></>);
    case "spark": return g(<path d="M0,-30 L7,-7 L30,0 L7,7 L0,30 L-7,7 L-30,0 L-7,-7 Z" fill="#fff6b0" stroke={PU.card} strokeWidth={4} />);
    default: return null;
  }
};

// a small potted plant with a face (it winks in the last scene)
export const PotPlant: React.FC<{ x: number; y: number; s?: number; wink?: number; happy?: number }> = ({ x, y, s = 1, wink = 0, happy = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,-80 C-10,-140 -60,-170 -90,-150 C-70,-120 -30,-100 0,-80 Z" fill={PU.leafL} {...edge} strokeWidth={7} />
    <path d="M0,-80 C10,-150 70,-180 96,-150 C70,-120 30,-100 0,-80 Z" fill={PU.leaf} {...edge} strokeWidth={7} />
    <path d="M0,-80 C-4,-150 4,-190 0,-210 C30,-180 20,-120 0,-80 Z" fill={PU.leafL} {...edge} strokeWidth={6} />
    <path d="M-60,-80 L60,-80 L44,0 L-44,0 Z" fill={PU.coralO} {...edge} />
    <rect x={-66} y={-92} width={132} height={22} rx={6} fill="#d8603a" stroke={PU.card} strokeWidth={6} />
    <circle cx={-18} cy={-48} r={6} fill={PU.ink} />
    {wink > 0.5 ? <path d="M10,-48 q8,-6 16,0" stroke={PU.ink} strokeWidth={5} fill="none" strokeLinecap="round" /> : <circle cx={18} cy={-48} r={6} fill={PU.ink} />}
    <path d={`M-12,-30 Q0,${-30 + 10 * happy} 12,-30`} stroke={PU.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

// ---------- city ----------
export const Building: React.FC<{ x: number; w: number; h: number; color: string; base?: number; sign?: string; signColor?: string; seed?: number; lit?: number }> = ({ x, w, h, color, base = 1100, sign, signColor = PU.red, seed = 1, lit = 0.5 }) => {
  const cols = Math.max(2, Math.floor(w / 60)), rows = Math.max(2, Math.floor((h - (sign ? 120 : 40)) / 70));
  return (
    <g>
      <rect x={x} y={base - h} width={w} height={h} fill={color} {...edge} />
      {Array.from({ length: cols * rows }, (_, i) => {
        const cx = x + 22 + (i % cols) * ((w - 44) / Math.max(1, cols - 1)) - 16;
        const cy = base - h + 30 + Math.floor(i / cols) * 70;
        return <rect key={i} x={cx} y={cy} width={32} height={42} rx={4} fill={hash(i * 3 + seed) < lit ? "#ffe9a0" : "#9fc7e0"} stroke={PU.card} strokeWidth={4} />;
      })}
      {sign ? (
        <g>
          <rect x={x + 16} y={base - 120} width={w - 32} height={48} rx={8} fill={signColor} stroke={PU.card} strokeWidth={6} />
          <text x={x + w / 2} y={base - 84} textAnchor="middle" fontFamily="Lilita One" fontSize={36} fill={PU.card}>{sign}</text>
          <rect x={x + w / 2 - 40} y={base - 64} width={80} height={64} fill="#5a4030" stroke={PU.card} strokeWidth={5} />
        </g>
      ) : null}
    </g>
  );
};

// ======================= Episode 04: the aliens (original designs) =======================
const AL = { hull: "#2a2350", hullL: "#3f3678", hullD: "#1a1535", cyan: "#3fe0ff", violet: "#9b6bff", glow: "#bff6ff" };

// The mothership: a long faceted crystal hull with a glowing equator ring, moving rows of lights,
// and a central iris that can open. Drawn centred on (0,0), about 1000 x 360 at s = 1.
export const Mothership: React.FC<{ x: number; y: number; s?: number; t?: number; open?: number; shield?: number; dim?: number }> = ({ x, y, s = 1, t = 0, open = 0, shield = 0, dim = 0 }) => {
  const lights = Array.from({ length: 22 }, (_, i) => {
    const p = ((i / 22 + t * 0.004) % 1);
    return { x: -440 + p * 880, on: Math.sin(t * 0.3 + i * 1.7) > -0.2 };
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {shield > 0 ? (
        <g opacity={shield}>
          <ellipse rx={600} ry={300} fill={AL.cyan} opacity={0.08} />
          {Array.from({ length: 30 }, (_, i) => {
            const a = (i / 30) * Math.PI * 2;
            const hx = Math.cos(a) * 560, hy = Math.sin(a) * 270;
            return <path key={i} d={`M${hx - 30},${hy} l15,-26 h30 l15,26 l-15,26 h-30 Z`} fill="none" stroke={AL.cyan} strokeWidth={4} opacity={0.5 + 0.4 * Math.sin(t * 0.2 + i)} />;
          })}
          <ellipse rx={600} ry={300} fill="none" stroke={AL.glow} strokeWidth={6} opacity={0.6} />
        </g>
      ) : null}
      {/* hull facets */}
      <path d="M-520,0 L-300,-150 L-80,-190 L80,-190 L300,-150 L520,0 L300,150 L80,190 L-80,190 L-300,150 Z" fill={AL.hull} stroke={PU.card} strokeWidth={14} strokeLinejoin="round" />
      <path d="M-520,0 L-300,-150 L-80,-190 L-120,0 Z" fill={AL.hullL} />
      <path d="M520,0 L300,-150 L80,-190 L120,0 Z" fill={AL.hullD} />
      <path d="M-80,-190 L80,-190 L120,0 L-120,0 Z" fill="#332b62" />
      <path d="M-520,0 L-300,150 L-80,190 L-120,0 Z" fill={AL.hullD} />
      <path d="M520,0 L300,150 L80,190 L120,0 Z" fill="#14102a" />
      {/* geometric engraving */}
      {[-300, -180, 180, 300].map((gx, i) => <path key={i} d={`M${gx},-120 l30,52 l-30,52 l-30,-52 Z`} fill="none" stroke={AL.violet} strokeWidth={4} opacity={0.8} />)}
      {/* glowing equator ring */}
      <path d="M-510,0 L510,0" stroke={AL.cyan} strokeWidth={18} strokeLinecap="round" opacity={0.95 - dim * 0.5} />
      <path d="M-510,0 L510,0" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.8 - dim * 0.4} />
      {lights.map((l, i) => <circle key={i} cx={l.x} cy={i % 2 ? -36 : 36} r={7} fill={i % 3 ? AL.cyan : AL.violet} opacity={l.on ? 1 : 0.25} />)}
      {/* central iris */}
      <circle cy={130} r={70} fill="#0d0a1c" stroke={PU.card} strokeWidth={8} />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} transform={`translate(0 130) rotate(${i * 60 + open * 40})`} d={`M0,0 L${70 * (1 - open * 0.7)},-10 L${62 * (1 - open * 0.7)},30 Z`} fill="#3a3070" stroke={AL.violet} strokeWidth={3} />
      ))}
      {open > 0 ? <circle cy={130} r={56 * open} fill={AL.glow} opacity={0.9} /> : null}
      {open > 0 ? <circle cy={130} r={90 * open} fill={AL.cyan} opacity={0.25} /> : null}
    </g>
  );
};

// A smaller escort ship: an arrowhead with a cyan core.
export const Escort: React.FC<{ x: number; y: number; s?: number; t?: number; rot?: number }> = ({ x, y, s = 1, t = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0,-70 L110,40 L40,22 L0,60 L-40,22 L-110,40 Z" fill={AL.hull} stroke={PU.card} strokeWidth={10} strokeLinejoin="round" />
    <path d="M0,-70 L40,22 L0,60 Z" fill={AL.hullD} />
    <path d="M0,-70 L-40,22 L0,60 Z" fill={AL.hullL} />
    <circle cy={8} r={16} fill={AL.cyan} opacity={0.7 + 0.3 * Math.sin(t * 0.4)} />
    <circle cy={8} r={7} fill="#fff" />
    <circle cx={-80} cy={30} r={5} fill={AL.violet} /><circle cx={80} cy={30} r={5} fill={AL.violet} />
  </g>
);

// The alien envoy: tall, slender, with a hexagonal head and three glowing eyes.
export const Alien: React.FC<{ x: number; y: number; s?: number; t?: number; glow?: number }> = ({ x, y, s = 1, t = 0, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-26,0 L-18,-150 L-6,-150 L-8,0 Z M26,0 L18,-150 L6,-150 L8,0 Z" fill="#5a4fa0" stroke={PU.card} strokeWidth={6} />
    <path d="M-40,-140 C-46,-220 -30,-270 0,-276 C30,-270 46,-220 40,-140 Z" fill="#6a5fb8" stroke={PU.card} strokeWidth={7} />
    <path d="M-10,-150 L0,-250 L10,-150 Z" fill={AL.cyan} opacity={0.6} />
    <path d="M-40,-250 L-74,-160 L-64,-154 L-34,-226 Z M40,-250 L74,-160 L64,-154 L34,-226 Z" fill="#5a4fa0" stroke={PU.card} strokeWidth={5} />
    <path d="M0,-380 L52,-350 L52,-290 L0,-262 L-52,-290 L-52,-350 Z" fill="#7a6fd0" stroke={PU.card} strokeWidth={8} strokeLinejoin="round" />
    {[[-22, -330], [22, -330], [0, -300]].map(([ex, ey], i) => (
      <g key={i}>
        <circle cx={ex} cy={ey} r={13} fill={AL.glow} opacity={glow} />
        <circle cx={ex} cy={ey} r={6} fill={AL.cyan} />
      </g>
    ))}
    <path d="M-52,-350 L-74,-372 M52,-350 L74,-372" stroke={AL.violet} strokeWidth={6} strokeLinecap="round" />
  </g>
);

export const Moon: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill="#c9c4b8" {...edge} />
    {[[-0.3, -0.25, 0.22], [0.3, 0.1, 0.16], [-0.1, 0.35, 0.12], [0.25, -0.4, 0.1]].map(([dx, dy, rr], i) => (
      <circle key={i} cx={cx + dx * r} cy={cy + dy * r} r={rr * r} fill="#a8a296" />
    ))}
    <circle cx={cx + r * 0.3} cy={cy + r * 0.25} r={r} fill="#000" opacity={0.15} />
  </g>
);

export const Car: React.FC<{ x: number; y: number; s?: number; color?: string; flip?: boolean }> = ({ x, y, s = 1, color = PU.red, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-60,0 L-60,-26 L-36,-30 L-20,-52 L26,-52 L44,-30 L62,-26 L62,0 Z" fill={color} {...edge} strokeWidth={7} />
    <path d="M-14,-46 L20,-46 L32,-30 L-26,-30 Z" fill="#bfe6f5" />
    <circle cx={-34} cy={0} r={13} fill={PU.ink} stroke={PU.card} strokeWidth={4} /><circle cx={36} cy={0} r={13} fill={PU.ink} stroke={PU.card} strokeWidth={4} />
    <circle cx={58} cy={-16} r={5} fill={PU.yellow} />
  </g>
);

export const TVScreen: React.FC<{ x: number; y: number; s?: number; t?: number; text?: string }> = ({ x, y, s = 1, t = 0, text = "EMERGENCY" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-100} width={300} height={200} rx={18} fill="#222" {...edge} />
    <rect x={-128} y={-80} width={256} height={150} rx={8} fill={Math.floor(t / 8) % 2 ? "#c0302a" : "#e8442e"} />
    <path d="M-60,-40 L0,-74 L60,-40 Z" fill={PU.yellow} stroke={PU.ink} strokeWidth={4} />
    <text x={0} y={-46} textAnchor="middle" fontFamily="Lilita One" fontSize={28} fill={PU.ink}>!</text>
    <rect x={-128} y={30} width={256} height={40} fill={PU.ink} />
    <text x={0} y={60} textAnchor="middle" fontFamily="Lilita One" fontSize={30} fill={PU.yellow}>{text}</text>
    <text x={0} y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={22} fill="#fff">BREAKING NEWS</text>
    <rect x={-40} y={100} width={80} height={30} fill="#333" stroke={PU.card} strokeWidth={5} />
  </g>
);

export const Warning: React.FC<{ x: number; y: number; s?: number; pulse?: number }> = ({ x, y, s = 1, pulse = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.04 * pulse)})`}>
    <path d="M0,-150 L170,130 L-170,130 Z" fill={PU.yellow} stroke={PU.card} strokeWidth={18} strokeLinejoin="round" />
    <path d="M0,-110 L132,106 L-132,106 Z" fill="none" stroke={PU.ink} strokeWidth={14} strokeLinejoin="round" />
    <rect x={-14} y={-50} width={28} height={100} rx={12} fill={PU.ink} />
    <circle cy={82} r={16} fill={PU.ink} />
  </g>
);

export const Monitor: React.FC<{ x: number; y: number; s?: number; t?: number; kind?: "wave" | "radar" | "pulse" }> = ({ x, y, s = 1, t = 0, kind = "wave" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-90} width={240} height={170} rx={14} fill="#2a2f38" {...edge} />
    <rect x={-102} y={-72} width={204} height={134} rx={6} fill="#071a1a" />
    {kind === "wave" ? (
      <path d={Array.from({ length: 41 }, (_, i) => `${i ? "L" : "M"}${-96 + i * 4.8},${(Math.sin(i * 0.5 + t * 0.3) * 30 * Math.sin(i * 0.08 + t * 0.05)).toFixed(1) - 5}`).join(" ")} fill="none" stroke={AL.cyan} strokeWidth={4} />
    ) : kind === "radar" ? (
      <g>
        {[20, 40, 60].map((r) => <circle key={r} r={r} cy={-5} fill="none" stroke="#2f8f6a" strokeWidth={3} />)}
        <path d={`M0,-5 L${Math.cos(t * 0.15) * 60},${-5 + Math.sin(t * 0.15) * 60}`} stroke="#6fffb0" strokeWidth={4} />
        <circle cx={30} cy={-30} r={6} fill={PU.red} opacity={0.5 + 0.5 * Math.sin(t * 0.4)} />
      </g>
    ) : (
      <path d="M-96,-5 h50 l10,-36 l14,64 l12,-46 l8,18 h98" fill="none" stroke="#6fffb0" strokeWidth={4} />
    )}
    <rect x={-20} y={80} width={40} height={30} fill="#3a3f48" stroke={PU.card} strokeWidth={4} />
  </g>
);

export const Satellite: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-110} y={-22} width={70} height={44} fill="#3f6fb8" stroke={PU.card} strokeWidth={6} />
    <rect x={40} y={-22} width={70} height={44} fill="#3f6fb8" stroke={PU.card} strokeWidth={6} />
    {[-92, -74, -56, 58, 76, 94].map((gx) => <path key={gx} d={`M${gx},-22 v44`} stroke="#8fb8e8" strokeWidth={3} />)}
    <rect x={-30} y={-30} width={60} height={60} rx={8} fill="#d8c070" {...edge} strokeWidth={6} />
    <path d="M0,-30 v-30 M-14,-60 h28" stroke={PU.card} strokeWidth={5} />
  </g>
);

export const RadarDish: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30,0 L-10,-80 L10,-80 L30,0 Z" fill="#9aa4b0" {...edge} strokeWidth={7} />
    <g transform={`translate(0 -90) rotate(${rot})`}>
      <path d="M-80,-10 C-60,50 60,50 80,-10 Z" fill="#e8ecf0" {...edge} strokeWidth={7} />
      <path d="M0,20 L0,-50" stroke={PU.ink} strokeWidth={5} /><circle cy={-52} r={8} fill={PU.red} />
    </g>
  </g>
);

export const Flag: React.FC<{ x: number; y: number; s?: number; colors: string[]; wave?: number }> = ({ x, y, s = 1, colors, wave = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,0 V-150" stroke={PU.ink} strokeWidth={8} />
    {colors.map((c, i) => (
      <path key={i} d={`M4,${-150 + i * 22} C30,${-156 + i * 22 + wave * 6} 60,${-144 + i * 22 - wave * 6} 90,${-150 + i * 22} V${-128 + i * 22} C60,${-122 + i * 22 - wave * 6} 30,${-134 + i * 22 + wave * 6} 4,${-128 + i * 22} Z`} fill={c} stroke={PU.card} strokeWidth={3} />
    ))}
  </g>
);

export const Soldier: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#5a6a3a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-24} y={-70} width={20} height={70} rx={8} fill={color} {...edge} strokeWidth={6} />
    <rect x={4} y={-70} width={20} height={70} rx={8} fill={color} {...edge} strokeWidth={6} />
    <path d="M-34,-66 C-36,-120 -24,-140 0,-140 C24,-140 36,-120 34,-66 Z" fill={color} {...edge} strokeWidth={7} />
    <circle cy={-160} r={22} fill="#d99a6c" {...edge} strokeWidth={6} />
    <path d="M-26,-164 C-26,-196 26,-196 26,-164 Z" fill={mixColor(color, "#000000", 0.25)} stroke={PU.card} strokeWidth={5} />
  </g>
);

export const SolarSystem: React.FC<{ cx: number; cy: number; s?: number; t?: number }> = ({ cx, cy, s = 1, t = 0 }) => {
  const P = [[90, 8, "#b8a890"], [140, 12, "#e8c47a"], [195, 14, PU.ocean], [250, 11, "#d0603a"], [330, 30, "#d8a86a"], [410, 24, "#e8d49a"], [470, 18, "#8fd0e0"], [520, 17, "#4f6fd0"]];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {P.map(([r], i) => <ellipse key={`o${i}`} rx={r as number} ry={(r as number) * 0.42} fill="none" stroke={PU.card} strokeWidth={3} strokeDasharray="8 10" opacity={0.5} />)}
      <circle r={50} fill={PU.sun} {...edge} />
      {P.map(([r, pr, c], i) => {
        const a = t * 0.01 * (1.5 - i * 0.15) + i * 1.7;
        return <circle key={i} cx={Math.cos(a) * (r as number)} cy={Math.sin(a) * (r as number) * 0.42} r={pr as number} fill={c as string} stroke={PU.card} strokeWidth={4} />;
      })}
    </g>
  );
};

// ======================= Episode 05: one world =======================
// A diverse cast: skin tones, hair and clothes vary; no costumes or stereotypes.
export const CAST = [
  { skinTone: "#f1c9a5", hair: "#c9a050", shirt: "#3f8ec9", pants: "#3e4a6a" },
  { skinTone: "#8d5a3b", hair: "#1e1410", shirt: PU.orange, pants: "#2f3a4a" },
  { skinTone: "#c68c5d", hair: "#2a1a10", shirt: PU.leaf, pants: "#5a4a3a" },
  { skinTone: "#e0b08a", hair: "#1a1a1a", shirt: "#8e6bd1", pants: "#3e5a8a" },
  { skinTone: "#5a3a26", hair: "#120c08", shirt: PU.yellow, pants: "#3a3a48" },
  { skinTone: "#d99a6c", hair: "#6b3a1e", shirt: PU.red, pants: "#2f4a5a" },
  { skinTone: "#a8703f", hair: "#3a2a1e", shirt: PU.turq, pants: "#4a3a5a" },
  { skinTone: "#f5d6b8", hair: "#8a8a8a", shirt: "#e0a43a", pants: "#3e5a6a" },
];

// The paper globe made of regions. borders: 1 = visible paper-cut border strips, 0 = peeled away.
// unify: 0 = each region its own colour, 1 = one shared colour. glow adds a halo.
// split: pulls regions slightly apart (autonomous regions) while thin links keep them joined.
const REGIONS = [
  { u: 0.02, lat: -0.42, s: 0.36, seed: 3, c: PU.red },
  { u: 0.16, lat: 0.3, s: 0.44, seed: 7, c: PU.orange },
  { u: 0.4, lat: -0.15, s: 0.32, seed: 11, c: "#8e6bd1" },
  { u: 0.55, lat: 0.5, s: 0.28, seed: 5, c: PU.yellow },
  { u: 0.7, lat: -0.4, s: 0.4, seed: 9, c: PU.leaf },
  { u: 0.86, lat: 0.18, s: 0.3, seed: 13, c: PU.turq },
  { u: 0.3, lat: 0.78, s: 0.24, seed: 17, c: PU.coralP },
];
export const WorldGlobe: React.FC<{ cx: number; cy: number; r: number; id: string; rot?: number; borders?: number; unify?: number; glow?: number; split?: number; t?: number; unified?: string }> = ({ cx, cy, r, id, rot = 0, borders = 1, unify = 0, glow = 0, split = 0, t = 0, unified = PU.leafL }) => {
  const regs = REGIONS.map((l, i) => {
    const th = (l.u + rot) * Math.PI * 2;
    const c = Math.cos(th);
    if (c < -0.05) return null;
    const x = cx + r * 0.95 * Math.sin(th) * Math.cos(l.lat * 1.1);
    const y = cy + r * 0.92 * Math.sin(l.lat * 1.1);
    const dx = (x - cx) * 0.12 * split, dy = (y - cy) * 0.12 * split;
    return { i, x: x + dx, y: y + dy, c, d: blob(x + dx, y + dy, r * l.s * 1.25, l.seed, 9, 0.5, Math.max(0.18, c), 0.9), col: mixColor(l.c, unified, unify) };
  }).filter(Boolean) as { i: number; x: number; y: number; c: number; d: string; col: string }[];
  return (
    <g>
      {glow > 0 ? <circle cx={cx} cy={cy} r={r * 1.25} fill="#fff3b0" opacity={0.25 * glow} /> : null}
      {glow > 0 ? <circle cx={cx} cy={cy} r={r * 1.12} fill="#fff8d0" opacity={0.25 * glow} /> : null}
      <circle cx={cx} cy={cy} r={r} fill={PU.ocean} {...edge} strokeWidth={16} />
      <clipPath id={`${id}-c`}><circle cx={cx} cy={cy} r={r - 4} /></clipPath>
      <g clipPath={`url(#${id}-c)`}>
        {Array.from({ length: 7 }, (_, i) => {
          const y = cy - r + 50 + i * (r / 3.6);
          let d = `M${cx - r},${y} `;
          for (let x = cx - r; x <= cx + r; x += 24) d += `L${x},${(y + Math.sin(x / 40 + i + t * 0.05) * 6).toFixed(1)} `;
          return <path key={i} d={d} fill="none" stroke={PU.oceanL} strokeWidth={6} strokeLinecap="round" opacity={0.6} />;
        })}
        {split > 0.05 ? regs.map((a, k) => regs.slice(k + 1).map((b) => (
          <path key={`${a.i}-${b.i}`} d={`M${a.x},${a.y} L${b.x},${b.y}`} stroke={PU.yellow} strokeWidth={5} strokeDasharray="10 8" opacity={0.8 * split} />
        ))) : null}
        {regs.map((l) => <path key={`e${l.i}`} d={l.d} fill={PU.card} stroke={PU.card} strokeWidth={14} strokeLinejoin="round" />)}
        {regs.map((l) => <path key={l.i} d={l.d} fill={l.col} />)}
        {/* border strips: dashed red paper lines across each region, which peel up and away */}
        {borders > 0.01 ? regs.map((l) => (
          <g key={`b${l.i}`} opacity={Math.min(1, borders * 1.5)} transform={`translate(0 ${-(1 - borders) * 60}) rotate(${(1 - borders) * (l.i % 2 ? 25 : -25)} ${l.x} ${l.y})`}>
            <path d={`M${l.x - r * 0.25},${l.y - r * 0.12} Q${l.x},${l.y + r * 0.1} ${l.x + r * 0.22},${l.y - r * 0.18}`} fill="none" stroke={PU.card} strokeWidth={14} strokeLinecap="round" />
            <path d={`M${l.x - r * 0.25},${l.y - r * 0.12} Q${l.x},${l.y + r * 0.1} ${l.x + r * 0.22},${l.y - r * 0.18}`} fill="none" stroke={PU.redD} strokeWidth={6} strokeDasharray="12 8" strokeLinecap="round" />
          </g>
        )) : null}
        <circle cx={cx + r * 0.35} cy={cy + r * 0.3} r={r * 1.05} fill="#000" opacity={0.16} />
        <circle cx={cx - r * 0.35} cy={cy - r * 0.4} r={r * 0.42} fill="#fff" opacity={0.1} />
      </g>
    </g>
  );
};

// A flat paper world map (invented continent shapes), used for routes and regions.
const CONTS = [
  { x: 190, y: 330, rx: 150, ry: 110, seed: 21 }, { x: 260, y: 600, rx: 90, ry: 140, seed: 22 },
  { x: 520, y: 300, rx: 110, ry: 90, seed: 23 }, { x: 540, y: 560, rx: 110, ry: 150, seed: 24 },
  { x: 800, y: 340, rx: 190, ry: 120, seed: 25 }, { x: 880, y: 640, rx: 90, ry: 70, seed: 26 },
];
export const WorldMap: React.FC<{ x?: number; y?: number; s?: number; colors?: string[]; routes?: number; t?: number }> = ({ x = 0, y = 0, s = 1, colors, routes = 0, t = 0 }) => {
  const R = [[0, 2], [2, 4], [1, 3], [3, 5], [0, 4], [2, 3], [4, 5], [1, 0]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={20} y={160} width={1040} height={620} rx={18} fill={PU.ocean} {...edge} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M40,${220 + i * 100} H1040`} stroke={PU.oceanL} strokeWidth={4} strokeDasharray="14 12" opacity={0.6} />)}
      {CONTS.map((c, i) => (
        <g key={i}>
          <path d={blob(c.x, c.y, Math.max(c.rx, c.ry), c.seed, 10, 0.4, c.rx / Math.max(c.rx, c.ry), c.ry / Math.max(c.rx, c.ry))} fill={PU.card} stroke={PU.card} strokeWidth={14} strokeLinejoin="round" />
          <path d={blob(c.x, c.y, Math.max(c.rx, c.ry), c.seed, 10, 0.4, c.rx / Math.max(c.rx, c.ry), c.ry / Math.max(c.rx, c.ry))} fill={colors ? colors[i % colors.length] : PU.leafL} />
        </g>
      ))}
      {routes > 0 ? R.map(([a, b], i) => {
        const A = CONTS[a], B = CONTS[b];
        const k = Math.max(0, Math.min(1, routes * R.length - i));
        if (k <= 0) return null;
        const mx = (A.x + B.x) / 2, my = Math.min(A.y, B.y) - 120;
        const pts = Array.from({ length: 21 }, (_, j) => {
          const u = (j / 20) * k;
          return [(1 - u) * (1 - u) * A.x + 2 * (1 - u) * u * mx + u * u * B.x, (1 - u) * (1 - u) * A.y + 2 * (1 - u) * u * my + u * u * B.y];
        });
        const d = pts.map((p, j) => `${j ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
        const dot = ((t * 0.02 + i * 0.13) % 1) * k;
        const u = dot;
        const px = (1 - u) * (1 - u) * A.x + 2 * (1 - u) * u * mx + u * u * B.x, py = (1 - u) * (1 - u) * A.y + 2 * (1 - u) * u * my + u * u * B.y;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="#fff6b0" strokeWidth={14} strokeLinecap="round" opacity={0.35} />
            <path d={d} fill="none" stroke={PU.yellow} strokeWidth={6} strokeLinecap="round" strokeDasharray="14 10" />
            <circle cx={px} cy={py} r={10} fill="#fff" stroke={PU.yellow} strokeWidth={4} />
          </g>
        );
      }) : null}
    </g>
  );
};

export const Train: React.FC<{ x: number; y: number; s?: number; cars?: number }> = ({ x, y, s = 1, cars = 3 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,0 L0,-90 C0,-120 40,-130 70,-130 L170,-130 L170,0 Z" fill={PU.red} {...edge} strokeWidth={8} />
    <rect x={20} y={-110} width={50} height={40} rx={8} fill="#bfe6f5" />
    <rect x={80} y={-110} width={70} height={40} rx={6} fill="#bfe6f5" />
    {Array.from({ length: cars }, (_, i) => (
      <g key={i} transform={`translate(${180 + i * 180} 0)`}>
        <rect x={0} y={-120} width={170} height={120} rx={12} fill={[PU.yellow, "#3f8ec9", PU.leaf][i % 3]} {...edge} strokeWidth={8} />
        {[16, 66, 116].map((wx) => <rect key={wx} x={wx} y={-100} width={40} height={36} rx={5} fill="#bfe6f5" />)}
        <circle cx={40} cy={2} r={14} fill={PU.ink} stroke={PU.card} strokeWidth={4} /><circle cx={130} cy={2} r={14} fill={PU.ink} stroke={PU.card} strokeWidth={4} />
      </g>
    ))}
    <circle cx={40} cy={2} r={14} fill={PU.ink} stroke={PU.card} strokeWidth={4} /><circle cx={130} cy={2} r={14} fill={PU.ink} stroke={PU.card} strokeWidth={4} />
  </g>
);

// passport-control booth; `gone` folds it down and away
export const Booth: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label = "PASSPORT CONTROL" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-190} width={220} height={190} rx={10} fill="#8a96a2" {...edge} />
    <rect x={-120} y={-230} width={240} height={46} rx={8} fill={PU.ink} stroke={PU.card} strokeWidth={6} />
    <text y={-198} textAnchor="middle" fontFamily="Lilita One" fontSize={label.length > 12 ? 22 : 28} fill={PU.yellow}>{label}</text>
    <rect x={-80} y={-160} width={160} height={70} rx={6} fill="#bfe6f5" />
    <path d="M-150,-60 H150" stroke={PU.red} strokeWidth={10} strokeLinecap="round" />
    <path d="M-150,-60 V0 M150,-60 V0" stroke={PU.ink} strokeWidth={8} />
  </g>
);

// a paper globe-flag: a single invented emblem (globe outline + ring), clearly fictional
export const GlobalFlag: React.FC<{ x: number; y: number; s?: number; wave?: number }> = ({ x, y, s = 1, wave = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,0 V-320" stroke={PU.ink} strokeWidth={12} />
    <path d={`M6,-320 C80,${-336 + wave * 14} 160,${-300 - wave * 14} 240,-320 V-180 C160,${-160 - wave * 14} 80,${-196 + wave * 14} 6,-180 Z`} fill="#2f6fb8" stroke={PU.card} strokeWidth={8} />
    <circle cx={123} cy={-250} r={42} fill="none" stroke={PU.card} strokeWidth={7} />
    <ellipse cx={123} cy={-250} rx={18} ry={42} fill="none" stroke={PU.card} strokeWidth={5} />
    <path d="M81,-250 H165" stroke={PU.card} strokeWidth={5} />
    <circle cx={123} cy={-250} r={58} fill="none" stroke={PU.yellow} strokeWidth={5} strokeDasharray="8 8" />
  </g>
);

// the assembly hall / global headquarters: columns and a dome
export const Hall: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#e8dcc4" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-300,0 V-40 H300 V0 Z" fill="#cbbd9f" {...edge} />
    {[-240, -160, -80, 0, 80, 160, 240].map((cx) => <rect key={cx} x={cx - 18} y={-300} width={36} height={262} fill={color} stroke={PU.card} strokeWidth={6} />)}
    <path d="M-320,-300 L320,-300 L0,-400 Z" fill={color} {...edge} />
    <path d="M-180,-400 C-180,-560 180,-560 180,-400 Z" fill="#9fc0d8" {...edge} />
    <path d="M0,-560 V-610" stroke={PU.ink} strokeWidth={8} />
  </g>
);

export const SmallGov: React.FC<{ x: number; y: number; s?: number; color: string; roof?: "dome" | "flat" | "peak" }> = ({ x, y, s = 1, color, roof = "flat" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-180} width={180} height={180} fill={color} {...edge} />
    {[-50, 0, 50].map((cx) => <rect key={cx} x={cx - 12} y={-150} width={24} height={120} fill={PU.card} opacity={0.7} />)}
    {roof === "dome" ? <path d="M-70,-180 C-70,-270 70,-270 70,-180 Z" fill={mixColor(color, "#ffffff", 0.3)} {...edge} /> :
      roof === "peak" ? <path d="M-104,-180 L0,-250 L104,-180 Z" fill={mixColor(color, "#000000", 0.2)} {...edge} /> :
        <rect x={-104} y={-206} width={208} height={30} fill={mixColor(color, "#000000", 0.2)} {...edge} />}
  </g>
);

// a balance scale; tilt in degrees (negative = left side down)
export const Scale: React.FC<{ x: number; y: number; s?: number; tilt?: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ x, y, s = 1, tilt = 0, left, right }) => {
  const a = (tilt * Math.PI) / 180, L = 300;
  const lx = -Math.cos(a) * L, ly = -Math.sin(a) * L, rx = Math.cos(a) * L, ry = Math.sin(a) * L;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-90,420 L90,420 L30,380 L-30,380 Z" fill="#8a5a36" {...edge} />
      <rect x={-14} y={0} width={28} height={385} fill="#a8764a" {...edge} strokeWidth={8} />
      <path d={`M${lx},${ly} L${rx},${ry}`} stroke={PU.card} strokeWidth={30} strokeLinecap="round" />
      <path d={`M${lx},${ly} L${rx},${ry}`} stroke="#c9a04c" strokeWidth={16} strokeLinecap="round" />
      <circle r={22} fill={PU.yellow} stroke={PU.card} strokeWidth={6} />
      {[[lx, ly, left], [rx, ry, right]].map(([px, py, content], i) => (
        <g key={i} transform={`translate(${px} ${py})`}>
          <path d="M0,0 L-80,140 M0,0 L80,140" stroke={PU.ink} strokeWidth={4} />
          <path d="M-110,140 C-100,190 100,190 110,140 Z" fill="#c9a04c" {...edge} strokeWidth={8} />
          <g transform="translate(0 120)">{content as React.ReactNode}</g>
        </g>
      ))}
    </g>
  );
};

export const Speech: React.FC<{ x: number; y: number; s?: number; text: string; color?: string; flip?: boolean }> = ({ x, y, s = 1, text, color = PU.card, flip }) => {
  const w = Math.max(150, text.length * 30 + 50);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M${-w / 2},-50 H${w / 2} V30 H${flip ? -20 : 40} L${flip ? -50 : 10},70 L${flip ? -40 : 0},30 H${-w / 2} Z`} fill={color} stroke={PU.ink} strokeWidth={6} strokeLinejoin="round" />
      <text y={4} textAnchor="middle" fontFamily="Lilita One" fontSize={50} fill={PU.ink}>{text}</text>
    </g>
  );
};

// a region "need" token: an icon card (technology / healthcare / resources / climate / science / space)
export const NeedIcon: React.FC<{ kind: "tech" | "health" | "resources" | "climate" | "science" | "space"; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={60} fill={PU.card} stroke={PU.ink} strokeWidth={6} />
    {kind === "tech" ? <g><rect x={-34} y={-28} width={68} height={48} rx={6} fill="#3f6fb8" /><rect x={-14} y={22} width={28} height={10} fill={PU.ink} /><path d="M-20,-8 l10,10 l20,-20" stroke={PU.card} strokeWidth={6} fill="none" /></g> :
      kind === "health" ? <path d="M-14,-40 h28 v26 h26 v28 h-26 v26 h-28 v-26 h-26 v-28 h26 Z" fill={PU.red} /> :
      kind === "resources" ? <g><path d="M-36,24 L-10,-30 L16,24 Z" fill="#8a6440" /><path d="M0,24 L22,-14 L42,24 Z" fill="#6b4a2e" /><circle cx={-6} cy={6} r={9} fill={PU.yellow} /></g> :
      kind === "climate" ? <g><circle r={26} fill={PU.leafL} /><path d="M-8,-30 C20,-20 20,20 -8,30" stroke={PU.leafD} strokeWidth={6} fill="none" /></g> :
      kind === "science" ? <g><path d="M-10,-40 h20 v30 l24,44 h-68 l24,-44 Z" fill="#bfe6f5" stroke={PU.ink} strokeWidth={4} /><path d="M-26,24 h52 l8,10 h-68 Z" fill={PU.turq} /></g> :
      <g><path d="M0,-44 C18,-24 18,10 10,28 H-10 C-18,10 -18,-24 0,-44 Z" fill="#e8ecf0" stroke={PU.ink} strokeWidth={4} /><path d="M-10,28 L-22,40 L-8,36 Z M10,28 L22,40 L8,36 Z" fill={PU.red} /><circle cy={-10} r={8} fill={PU.oceanL} /></g>}
  </g>
);

// ======================= Episode 06: the IQ scenario =======================
// A paper brain with neural links. glow 1 = bright cyan network, 0 = dimmed grey.
const BRAIN_NODES: [number, number][] = [[-120, -40], [-70, -100], [0, -120], [70, -100], [120, -40], [-90, 30], [-20, -30], [40, 10], [100, 40], [-40, 70], [30, 80]];
const BRAIN_LINKS: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 6], [6, 2], [6, 7], [3, 7], [7, 4], [7, 8], [5, 9], [9, 6], [9, 10], [10, 7], [10, 8]];
export const Brain: React.FC<{ x: number; y: number; s?: number; glow?: number; t?: number; flicker?: number }> = ({ x, y, s = 1, glow = 1, t = 0, flicker = 0 }) => {
  const fl = flicker > 0 ? (hash(Math.floor(t / 2)) < flicker ? 0.25 : 1) : 1;
  const g = glow * fl;
  const pink = mixColor("#9a8f9a", "#f0a8b8", Math.max(0.25, g));
  const pinkD = mixColor("#6f6670", "#d9788f", Math.max(0.25, g));
  const line = mixColor("#55606a", "#7ef3ff", g);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {g > 0.05 ? <ellipse cx={0} cy={-10} rx={230 * (1 + 0.04 * Math.sin(t * 0.2))} ry={180} fill="#7ef3ff" opacity={0.18 * g} /> : null}
      <path d="M-170,40 C-200,-40 -170,-140 -90,-160 C-50,-190 30,-190 60,-165 C140,-160 200,-90 180,-10 C200,50 160,110 90,110 C60,140 0,140 -20,120 C-80,140 -150,110 -170,40 Z" fill={PU.card} stroke={PU.card} strokeWidth={18} strokeLinejoin="round" />
      <path d="M-170,40 C-200,-40 -170,-140 -90,-160 C-50,-190 30,-190 60,-165 C140,-160 200,-90 180,-10 C200,50 160,110 90,110 C60,140 0,140 -20,120 C-80,140 -150,110 -170,40 Z" fill={pink} />
      <path d="M0,-172 C-10,-120 20,-80 0,-30 C-20,20 10,60 -10,122" fill="none" stroke={pinkD} strokeWidth={8} strokeLinecap="round" />
      {["M-140,-60 C-110,-80 -90,-50 -60,-70", "M-130,20 C-100,0 -70,30 -40,10", "M40,-120 C70,-140 100,-110 130,-120", "M50,-40 C80,-60 110,-30 150,-50", "M40,60 C70,40 100,70 140,50", "M-90,-130 C-70,-110 -40,-130 -20,-110"].map((d, i) => (
        <path key={i} d={d} fill="none" stroke={pinkD} strokeWidth={7} strokeLinecap="round" />
      ))}
      <path d="M-10,118 C0,150 10,170 30,190 L60,190 C40,160 30,140 40,112 Z" fill={pinkD} stroke={PU.card} strokeWidth={6} />
      {BRAIN_LINKS.map(([a, b], i) => (
        <path key={i} d={`M${BRAIN_NODES[a][0]},${BRAIN_NODES[a][1]} L${BRAIN_NODES[b][0]},${BRAIN_NODES[b][1]}`} stroke={line} strokeWidth={5} opacity={0.35 + 0.6 * g} strokeDasharray={g > 0.5 ? undefined : "6 8"} />
      ))}
      {BRAIN_NODES.map(([nx, ny], i) => (
        <g key={i}>
          {g > 0.1 ? <circle cx={nx} cy={ny} r={18 + 6 * Math.sin(t * 0.3 + i)} fill="#7ef3ff" opacity={0.3 * g} /> : null}
          <circle cx={nx} cy={ny} r={10} fill={mixColor("#6a7480", "#e8fdff", g)} stroke={PU.card} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

// traffic light; state "red" | "amber" | "green" | "fault" (fault = all blinking)
export const TrafficLight: React.FC<{ x: number; y: number; s?: number; state?: string; t?: number }> = ({ x, y, s = 1, state = "green", t = 0 }) => {
  const blink = Math.floor(t / 5) % 2 === 0;
  const on = (c: string) => state === c || (state === "fault" && blink);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-8} y={-10} width={16} height={260} fill="#4a525c" {...edge} strokeWidth={6} />
      <rect x={-46} y={-230} width={92} height={240} rx={18} fill="#2d333b" {...edge} strokeWidth={8} />
      {([["red", PU.red, -185], ["amber", "#f5a623", -115], ["green", "#3ccf6b", -45]] as [string, string, number][]).map(([c, col, cy]) => (
        <g key={c}>
          {on(c) ? <circle cx={0} cy={cy} r={44} fill={col} opacity={0.3} /> : null}
          <circle cx={0} cy={cy} r={28} fill={on(c) ? col : mixColor(col, "#1a1e24", 0.75)} stroke={PU.card} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

// a paper rocket on a launch tower
export const Rocket: React.FC<{ x: number; y: number; s?: number; tower?: boolean }> = ({ x, y, s = 1, tower = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {tower ? <g>
      <rect x={110} y={-560} width={40} height={560} fill="#c0392b" {...edge} strokeWidth={6} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M110,${-540 + i * 70} L150,${-500 + i * 70} M150,${-540 + i * 70} L110,${-500 + i * 70}`} stroke={PU.card} strokeWidth={4} />)}
      <path d="M60,-420 H112 M60,-260 H112" stroke="#7a8794" strokeWidth={10} />
    </g> : null}
    <path d="M-60,-80 L-60,-420 C-60,-500 0,-560 0,-560 C0,-560 60,-500 60,-420 L60,-80 Z" fill="#eef1f4" {...edge} />
    <path d="M0,-560 C-20,-540 -40,-510 -52,-470 H52 C40,-510 20,-540 0,-560 Z" fill={PU.red} />
    <circle cx={0} cy={-370} r={26} fill="#6ad0f5" stroke="#2c3e50" strokeWidth={6} />
    <path d="M-60,-180 L-120,-60 L-120,-20 L-60,-80 Z M60,-180 L120,-60 L120,-20 L60,-80 Z" fill={PU.red} {...edge} strokeWidth={6} />
    <rect x={-40} y={-80} width={80} height={40} rx={6} fill="#4a525c" {...edge} strokeWidth={6} />
    <path d="M-160,0 H200" stroke="#5a5f66" strokeWidth={20} />
  </g>
);

// power plant with cooling tower and chimney; power 0..1 dims windows and steam
export const PowerPlant: React.FC<{ x: number; y: number; s?: number; power?: number; t?: number }> = ({ x, y, s = 1, power = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-260,0 C-240,-120 -240,-200 -270,-300 H-110 C-140,-200 -140,-120 -120,0 Z" fill="#b9c2c9" {...edge} />
    {power > 0.1 ? [0, 1, 2].map((i) => (
      <circle key={i} cx={-190 + Math.sin(t * 0.1 + i) * 20} cy={-330 - i * 50 - ((t * 1.5) % 50)} r={40 + i * 12} fill="#ffffff" opacity={0.6 * power} />
    )) : null}
    <rect x={-100} y={-200} width={300} height={200} fill="#8c99a6" {...edge} />
    <rect x={140} y={-380} width={40} height={180} fill="#7a8692" {...edge} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-80 + (i % 3) * 90} y={-170 + Math.floor(i / 3) * 80} width={60} height={46} rx={4} fill={mixColor("#3a4450", "#ffd75e", power)} />)}
    <path d="M220,-150 L260,-300 L300,-150 M235,-200 H285 M248,-250 H272" stroke="#4a525c" strokeWidth={8} fill="none" />
    <path d="M260,-300 L360,-250 M260,-300 L160,-250" stroke="#4a525c" strokeWidth={4} />
  </g>
);

export const Gear: React.FC<{ x: number; y: number; r?: number; rot?: number; color?: string }> = ({ x, y, r = 80, rot = 0, color = "#8a96a2" }) => {
  const teeth = 10;
  let d = "";
  for (let i = 0; i < teeth * 2; i++) {
    const a1 = (i / (teeth * 2)) * Math.PI * 2, a2 = ((i + 1) / (teeth * 2)) * Math.PI * 2;
    const rr = i % 2 ? r : r * 1.22;
    d += `${i ? "L" : "M"}${(Math.cos(a1) * rr).toFixed(1)},${(Math.sin(a1) * rr).toFixed(1)} L${(Math.cos(a2) * rr).toFixed(1)},${(Math.sin(a2) * rr).toFixed(1)} `;
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={d + "Z"} fill={color} {...edge} strokeWidth={6} strokeLinejoin="round" />
      <circle r={r * 0.35} fill={PU.card} stroke={PU.ink} strokeWidth={4} />
    </g>
  );
};

// a warning symbol card (triangle with "!" or "?"), used on screens/control rooms
export const AlertSign: React.FC<{ x: number; y: number; s?: number; mark?: string; color?: string }> = ({ x, y, s = 1, mark = "!", color = "#f5a623" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,-60 L62,48 H-62 Z" fill={color} stroke={PU.card} strokeWidth={8} strokeLinejoin="round" />
    <text y={36} textAnchor="middle" fontFamily="Lilita One" fontSize={70} fill={PU.ink}>{mark}</text>
  </g>
);
