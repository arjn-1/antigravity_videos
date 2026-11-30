// Paper-cut objects for Episode 02 (Earth, sky and trees carried over from Episode 01). Each is plain SVG meant to sit inside a <Card>.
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

export const Grain: React.FC<{ x: number; y: number; h?: number; sway?: number }> = ({ x, y, h = 200, sway = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0,0 Q${sway * 0.4},${-h / 2} ${sway},${-h}`} fill="none" stroke={PU.card} strokeWidth={14} strokeLinecap="round" />
    <path d={`M0,0 Q${sway * 0.4},${-h / 2} ${sway},${-h}`} fill="none" stroke="#c9a04c" strokeWidth={7} strokeLinecap="round" />
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i}>
        <ellipse cx={sway - 11} cy={-h + 14 + i * 15} rx={9} ry={14} transform={`rotate(-25 ${sway - 11} ${-h + 14 + i * 15})`} fill="#e8b94e" stroke={PU.card} strokeWidth={4} />
        <ellipse cx={sway + 11} cy={-h + 20 + i * 15} rx={9} ry={14} transform={`rotate(25 ${sway + 11} ${-h + 20 + i * 15})`} fill="#e8b94e" stroke={PU.card} strokeWidth={4} />
      </g>
    ))}
  </g>
);

// A fruit tree: count of apples (or almonds) still on it; wilt browns the leaves.
export const FruitTree: React.FC<{ x: number; y: number; s?: number; fruit: "apple" | "almond"; count: number; wilt?: number; seed?: number }> = ({ x, y, s = 1, fruit, count, wilt = 0, seed = 2 }) => {
  const spots = [[-60, -260], [40, -300], [70, -220], [-20, -200], [-80, -330], [10, -360], [90, -300], [-40, -280]];
  const leaf = mixColor(fruit === "apple" ? PU.leafL : "#86c28a", "#b49a5a", wilt);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-18,0 L-12,-180 Q0,-200 12,-180 L18,0 Z" fill="#8a5a36" {...edge} strokeWidth={9} />
      <path d={blob(0, -280, 130, seed, 11, 0.25)} fill={leaf} {...edge} />
      <path d={blob(25, -255, 70, seed + 8, 8, 0.3)} fill={mixColor(PU.leafD, "#8a6a3a", wilt)} opacity={0.7} />
      {spots.slice(0, Math.round(count)).map(([fx, fy], i) =>
        fruit === "apple" ? (
          <g key={i}>
            <circle cx={fx} cy={fy} r={20} fill={PU.red} stroke={PU.card} strokeWidth={6} />
            <path d={`M${fx},${fy - 18} l4,-12`} stroke="#5a3a1a" strokeWidth={4} strokeLinecap="round" />
            <circle cx={fx - 7} cy={fy - 6} r={5} fill="#fff" opacity={0.5} />
          </g>
        ) : (
          <g key={i}>
            <ellipse cx={fx} cy={fy} rx={13} ry={20} fill="#c58a4e" stroke={PU.card} strokeWidth={6} transform={`rotate(20 ${fx} ${fy})`} />
            <path d={`M${fx - 4},${fy - 10} q6,10 0,20`} fill="none" stroke="#8f5a2a" strokeWidth={3} />
          </g>
        ),
      )}
    </g>
  );
};

export const Berry: React.FC<{ x: number; y: number; s?: number; count: number; wilt?: number }> = ({ x, y, s = 1, count, wilt = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={blob(0, -50, 70, 31, 9, 0.35, 1.3, 0.8)} fill={mixColor(PU.leaf, "#a08a4c", wilt)} {...edge} strokeWidth={9} />
    {[[-50, -40], [-10, -60], [35, -35], [60, -60], [5, -25]].slice(0, Math.round(count)).map(([bx, by], i) => (
      <path key={i} d={`M${bx},${by - 14} C${bx + 16},${by - 14} ${bx + 14},${by + 8} ${bx},${by + 16} C${bx - 14},${by + 8} ${bx - 16},${by - 14} ${bx},${by - 14} Z`} fill={PU.red} stroke={PU.card} strokeWidth={5} />
    ))}
  </g>
);

export const Leaf: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string }> = ({ x, y, s = 1, rot = 0, color = PU.orange }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-40,0 C-20,-26 20,-26 40,0 C20,26 -20,26 -40,0 Z" fill={color} {...edge} strokeWidth={6} />
    <path d="M-36,0 L36,0" stroke={mixColor(color, "#000000", 0.3)} strokeWidth={3} />
  </g>
);

// ---------- insects ----------
export const Bee: React.FC<{ x: number; y: number; s?: number; flap?: number; rot?: number; flip?: boolean }> = ({ x, y, s = 1, flap = 0, rot = 0, flip }) => {
  const w = 0.45 + 0.55 * Math.abs(Math.sin(flap));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={-6} cy={-30} rx={22} ry={30 * w} fill="#e9f6ff" stroke={PU.card} strokeWidth={6} opacity={0.95} transform="rotate(-25 -6 -30)" />
      <ellipse cx={14} cy={-28} rx={18} ry={26 * w} fill="#e9f6ff" stroke={PU.card} strokeWidth={6} opacity={0.95} transform="rotate(20 14 -28)" />
      <ellipse cx={0} cy={0} rx={40} ry={27} fill={PU.yellow} {...edge} strokeWidth={8} />
      <path d="M-14,-25 C-18,-8 -18,8 -14,25 M6,-26 C2,-8 2,8 6,26" stroke={PU.ink} strokeWidth={10} fill="none" />
      <path d="M40,0 L54,4 L40,8 Z" fill={PU.ink} />
      <circle cx={-32} cy={-6} r={11} fill={PU.ink} />
      <circle cx={-35} cy={-9} r={3} fill="#fff" />
      <path d="M-36,-16 q-8,-18 -18,-20 M-30,-18 q-2,-18 -8,-24" stroke={PU.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const Butterfly: React.FC<{ x: number; y: number; s?: number; flap?: number; color?: string; color2?: string; rot?: number; ghost?: boolean }> = ({ x, y, s = 1, flap = 0, color = PU.orange, color2 = PU.yellow, rot = 0, ghost }) => {
  const k = 0.25 + 0.75 * Math.abs(Math.cos(flap));
  const f = ghost ? "none" : color;
  const f2 = ghost ? "none" : color2;
  const st = ghost ? { stroke: PU.card, strokeWidth: 5, strokeDasharray: "10 8" } : { stroke: PU.card, strokeWidth: 8, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g transform={`scale(${k} 1)`}>
        <path d="M0,-6 C-30,-70 -100,-80 -96,-30 C-92,0 -40,6 0,0 Z" fill={f} {...st} />
        <path d="M0,-6 C30,-70 100,-80 96,-30 C92,0 40,6 0,0 Z" fill={f} {...st} />
        <path d="M0,4 C-24,10 -70,30 -56,60 C-40,82 -10,40 0,8 Z" fill={f2} {...st} />
        <path d="M0,4 C24,10 70,30 56,60 C40,82 10,40 0,8 Z" fill={f2} {...st} />
        {ghost ? null : (
          <>
            <circle cx={-58} cy={-38} r={12} fill={PU.card} opacity={0.9} />
            <circle cx={58} cy={-38} r={12} fill={PU.card} opacity={0.9} />
          </>
        )}
      </g>
      {ghost ? null : <ellipse cx={0} cy={0} rx={8} ry={34} fill={PU.ink} />}
      {ghost ? null : <path d="M-3,-32 q-10,-22 -22,-26 M3,-32 q10,-22 22,-26" stroke={PU.ink} strokeWidth={3} fill="none" strokeLinecap="round" />}
    </g>
  );
};

export const Ant: React.FC<{ x: number; y: number; s?: number; step?: number; flip?: boolean }> = ({ x, y, s = 1, step = 0, flip }) => {
  const a = Math.sin(step) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {[-22, 0, 22].map((lx, i) => (
        <g key={i}>
          <path d={`M${lx},-14 L${lx - 14 + (i % 2 ? a : -a)},6`} stroke={PU.ink} strokeWidth={5} strokeLinecap="round" />
          <path d={`M${lx},-14 L${lx + 14 + (i % 2 ? -a : a)},6`} stroke={PU.ink} strokeWidth={5} strokeLinecap="round" />
        </g>
      ))}
      <circle cx={-36} cy={-22} r={15} fill="#7a2e1e" stroke={PU.card} strokeWidth={6} />
      <ellipse cx={-4} cy={-20} rx={14} ry={11} fill="#7a2e1e" stroke={PU.card} strokeWidth={6} />
      <ellipse cx={30} cy={-22} rx={24} ry={18} fill="#7a2e1e" stroke={PU.card} strokeWidth={6} />
      <path d="M-46,-32 q-10,-16 -20,-14 M-40,-34 q-2,-18 -10,-22" stroke={PU.ink} strokeWidth={3} fill="none" />
      <circle cx={-42} cy={-25} r={3} fill="#fff" />
    </g>
  );
};

// ---------- animals ----------
export const Bird: React.FC<{ x: number; y: number; s?: number; flap?: number; color?: string; flip?: boolean; look?: number }> = ({ x, y, s = 1, flap = 0, color = "#3d7cc9", flip, look = 0 }) => {
  const wing = Math.sin(flap) * 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M50,0 L96,-18 L92,18 Z" fill={mixColor(color, "#000000", 0.25)} {...edge} strokeWidth={7} />
      <path d="M-60,0 C-60,-38 -20,-46 20,-34 C50,-24 64,-6 60,6 C40,30 -40,34 -60,0 Z" fill={color} {...edge} strokeWidth={9} />
      <path d="M-30,16 C0,26 30,20 48,8 C20,6 -10,8 -30,16 Z" fill="#f2e6cf" />
      <g transform={`rotate(${look} -44 -18)`}>
        <path d="M-58,-14 L-86,-6 L-58,2 Z" fill={PU.orange} stroke={PU.card} strokeWidth={5} />
        <circle cx={-42} cy={-14} r={7} fill={PU.ink} />
        <circle cx={-44} cy={-16} r={2.5} fill="#fff" />
      </g>
      <path d={`M-6,-24 C10,${-60 - wing} 40,${-70 - wing} 56,${-56 - wing} C40,-36 20,-26 -6,-24 Z`} fill={mixColor(color, "#ffffff", 0.25)} {...edge} strokeWidth={8} />
    </g>
  );
};

export const Frog: React.FC<{ x: number; y: number; s?: number; color?: string; sad?: number; tongue?: number }> = ({ x, y, s = 1, color = "#5fb35f", sad = 0, tongue = 0 }) => {
  const c = mixColor(color, "#8f9a6a", sad * 0.5);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-70,0 C-90,-10 -96,-30 -76,-34 L-50,-20 Z M70,0 C90,-10 96,-30 76,-34 L50,-20 Z" fill={c} {...edge} strokeWidth={8} />
      <path d="M-66,0 C-70,-60 -36,-84 0,-84 C36,-84 70,-60 66,0 Z" fill={c} {...edge} strokeWidth={9} />
      <path d="M-40,-10 C-30,-40 30,-40 40,-10 Z" fill="#d8eab0" />
      {[-30, 30].map((ex) => (
        <g key={ex}>
          <circle cx={ex} cy={-84} r={22} fill={c} {...edge} strokeWidth={8} />
          <circle cx={ex} cy={-84} r={12} fill="#fff" />
          <circle cx={ex + (ex < 0 ? 3 : -3)} cy={-82 + sad * 3} r={6} fill={PU.ink} />
        </g>
      ))}
      <path d={sad > 0.5 ? "M-22,-44 Q0,-56 22,-44" : "M-24,-50 Q0,-36 24,-50"} fill="none" stroke={PU.ink} strokeWidth={5} strokeLinecap="round" />
      {tongue > 0 ? <path d={`M0,-46 Q${-60 * tongue},${-60 - 40 * tongue} ${-140 * tongue},${-90 * tongue - 40}`} fill="none" stroke="#e0607a" strokeWidth={9} strokeLinecap="round" /> : null}
    </g>
  );
};

export const Bat: React.FC<{ x: number; y: number; s?: number; flap?: number }> = ({ x, y, s = 1, flap = 0 }) => {
  const k = 0.55 + 0.45 * Math.cos(flap);
  const wing = "M0,0 C30,-30 70,-40 110,-30 C100,-10 104,4 112,14 C90,4 78,10 70,22 C60,8 46,6 34,16 C28,4 16,0 0,6 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`scale(${k} 1)`}><path d={wing} fill="#4a3a6a" {...edge} strokeWidth={8} /></g>
      <g transform={`scale(${-k} 1)`}><path d={wing} fill="#4a3a6a" {...edge} strokeWidth={8} /></g>
      <ellipse cx={0} cy={6} rx={18} ry={24} fill="#3a2c56" stroke={PU.card} strokeWidth={6} />
      <path d="M-12,-14 L-16,-32 L-4,-18 Z M12,-14 L16,-32 L4,-18 Z" fill="#3a2c56" stroke={PU.card} strokeWidth={4} />
      <circle cx={-7} cy={0} r={3.5} fill="#ffd43b" /><circle cx={7} cy={0} r={3.5} fill="#ffd43b" />
    </g>
  );
};

export const Hedgehog: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={Array.from({ length: 11 }, (_, i) => { const a = Math.PI + (i / 10) * Math.PI; return `${i ? "L" : "M"}${(Math.cos(a) * 76).toFixed(1)},${(Math.sin(a) * 58).toFixed(1)} L${(Math.cos(a + 0.14) * 52).toFixed(1)},${(Math.sin(a + 0.14) * 40).toFixed(1)}`; }).join(" ") + " L60,0 Z"} fill="#6b4a2e" {...edge} strokeWidth={8} />
    <path d="M-60,0 C-70,-26 -96,-20 -104,-6 C-96,4 -80,6 -60,0 Z" fill="#d9b48a" {...edge} strokeWidth={7} />
    <circle cx={-104} cy={-6} r={6} fill={PU.ink} />
    <circle cx={-80} cy={-12} r={4} fill={PU.ink} />
  </g>
);

export const Lizard: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90,-10 C-70,-30 -30,-28 10,-20 C50,-14 90,-20 130,0 C90,-4 50,0 10,6 C-30,10 -70,10 -90,-10 Z" fill="#59a86a" {...edge} strokeWidth={8} />
    <path d="M-50,0 l-14,22 M-10,4 l10,20 M30,0 l-10,22 M60,-4 l12,20" stroke="#59a86a" strokeWidth={9} strokeLinecap="round" />
    <circle cx={-74} cy={-16} r={4} fill={PU.ink} />
  </g>
);

export const Farmer: React.FC<{ x: number; y: number; s?: number; worry?: number }> = ({ x, y, s = 1, worry = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-22,0 L-18,-70 L-4,-70 L-2,0 Z M22,0 L18,-70 L4,-70 L2,0 Z" fill="#3e5a8a" {...edge} strokeWidth={8} />
    <path d="M-34,-64 C-36,-120 -24,-142 0,-142 C24,-142 36,-120 34,-64 Z" fill="#c94a3a" {...edge} strokeWidth={8} />
    <path d="M-22,-64 L-22,-112 L22,-112 L22,-64 Z" fill="#3e5a8a" />
    <g transform={`rotate(${-10 + worry * 40} 28 -128)`}>
      <path d="M26,-130 L56,-92 L48,-86 L22,-118 Z" fill="#c94a3a" {...edge} strokeWidth={7} />
    </g>
    <path d="M-26,-130 L-50,-86 L-40,-82 L-18,-118 Z" fill="#c94a3a" {...edge} strokeWidth={7} />
    <circle cx={0} cy={-166} r={26} fill="#d99a6c" {...edge} strokeWidth={8} />
    <path d="M-50,-180 C-40,-186 40,-186 50,-180 L30,-178 C28,-210 -28,-210 -30,-178 Z" fill="#e8c46a" {...edge} strokeWidth={7} />
    <path d={worry > 0.5 ? "M-10,-152 Q0,-158 10,-152" : "M-10,-156 Q0,-150 10,-156"} fill="none" stroke={PU.ink} strokeWidth={3} />
  </g>
);

export const Question: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={34} fill={PU.card} stroke={PU.ink} strokeWidth={4} />
    <text y={16} textAnchor="middle" fontFamily="Lilita One" fontSize={50} fill={PU.red}>?</text>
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
    case "rice": return g(<><path d="M-50,-6 C-50,30 50,30 50,-6 Z" fill="#7aa6c9" {...edge} strokeWidth={8} /><path d="M-46,-6 C-40,-34 40,-34 46,-6 Z" fill="#fbfaf2" stroke={PU.card} strokeWidth={4} /></>);
    default: return null;
  }
};

export const PriceTag: React.FC<{ x: number; y: number; s?: number; up?: number }> = ({ x, y, s = 1, up = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-8)`}>
    <path d="M-60,-34 L50,-34 L80,0 L50,34 L-60,34 Z" fill={PU.yellow} {...edge} strokeWidth={8} />
    <circle cx={52} cy={0} r={8} fill={PU.card} />
    <text x={-8} y={20} textAnchor="middle" fontFamily="Lilita One" fontSize={54} fill={PU.ink}>{"$".repeat(1 + Math.min(2, Math.floor(up * 3)))}</text>
    <g transform={`translate(-80 ${10 - up * 40})`} opacity={up > 0.05 ? 1 : 0}>
      <path d="M0,-40 L26,-6 L10,-6 L10,30 L-10,30 L-10,-6 L-26,-6 Z" fill={PU.red} stroke={PU.card} strokeWidth={6} />
    </g>
  </g>
);
