// Ukiyo-e people for Ep.13: flat colour fields, sumi keylines, simple expressive faces.
// One figure builder covers period clothing (robes with an obi) and modern clothing (jacket + trousers),
// so the hero Kai and every villager, farmer, engineer and leader share the same woodblock look.
import React from "react";
import { UK } from "./uki";

export type Outfit = "robe" | "modern" | "apron" | "coat";
export type Hair = "short" | "topknot" | "bun" | "long" | "bald";
export type Hat = "none" | "kasa" | "band" | "cap" | "helmet" | "crown";
export type Face = "calm" | "smile" | "talk" | "shock" | "angry" | "sad" | "laugh" | "think";

export type PersonProps = {
  x: number; y: number; s?: number; flip?: boolean;
  skin?: string; hairC?: string; robe?: string; robe2?: string; obi?: string; pants?: string;
  outfit?: Outfit; hair?: Hair; hat?: Hat; hatC?: string;
  face?: Face; armL?: number; armR?: number; walk?: number; bob?: number; lean?: number;
  holdL?: React.ReactNode; holdR?: React.ReactNode; pattern?: "none" | "dots" | "stripes" | "waves";
  talk?: boolean; t?: number; filter?: string;
};

const ink = { stroke: UK.sumi, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// Feet at (x, y); about 330 px tall at s = 1. Arm angles in degrees from straight down, + = outward/up.
export const Person: React.FC<PersonProps> = ({
  x, y, s = 1, flip, skin = "#f0c6a0", hairC = UK.sumi, robe = UK.indigo, robe2, obi = UK.ochre, pants = UK.iron,
  outfit = "robe", hair = "short", hat = "none", hatC = UK.tan, face = "calm", armL = 12, armR = 12, walk, bob = 0, lean = 0,
  holdL, holdR, pattern = "none", talk, t = 0, filter = "url(#uk-lineO)",
}) => {
  const sw = walk === undefined ? 0 : Math.sin(walk);
  const by = walk === undefined ? bob : -Math.abs(Math.sin(walk)) * 6 + bob;
  const mouthOpen = talk ? Math.abs(Math.sin(t * 0.9)) : 0;
  const arm = (side: number, a: number) => {
    const r = (a * Math.PI) / 180;
    const dx = side * Math.sin(r), dy = Math.cos(r);
    const sx = side * 40, sy = -238;
    return { sx, sy, dx, dy, wx: sx + dx * 96, wy: sy + dy * 96, hx: sx + dx * 110, hy: sy + dy * 110 };
  };
  const L = arm(-1, armL + (walk === undefined ? 0 : sw * 14)), R = arm(1, armR - (walk === undefined ? 0 : sw * 14));
  const sleeve = (A: ReturnType<typeof arm>) => {
    const wide = outfit === "robe" || outfit === "coat";
    const w0 = wide ? 17 : 13, w1 = wide ? 21 : 10;
    const px = -A.dy, py = A.dx; // perpendicular
    const pts = [
      [A.sx + px * w0, A.sy + py * w0], [A.wx + px * w1, A.wy + py * w1],
      [A.wx - px * w1, A.wy - py * w1], [A.sx - px * w0, A.sy - py * w0],
    ];
    let d = `M${pts.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" L")} Z`;
    if (wide) d += ` M${(A.wx - px * w1).toFixed(1)},${(A.wy - py * w1).toFixed(1)} Q${(A.wx - px * w1 * 0.2 + 0).toFixed(1)},${(A.wy + 36).toFixed(1)} ${((A.sx + A.wx) / 2).toFixed(1)},${((A.sy + A.wy) / 2 + 30).toFixed(1)} L${((A.sx + A.wx) / 2).toFixed(1)},${((A.sy + A.wy) / 2).toFixed(1)} Z`;
    return d;
  };
  const legs = outfit === "robe" ? null : (
    <>
      <path d={`M-22,-120 L${-24 + sw * 16},-6 L${-4 + sw * 16},-6 L0,-120 Z`} fill={pants} {...ink} />
      <path d={`M2,-120 L${6 - sw * 16},-6 L${26 - sw * 16},-6 L22,-120 Z`} fill={pants} {...ink} />
    </>
  );
  const body = outfit === "robe"
    ? `M-44,-246 Q0,-262 44,-246 L56,-120 Q64,-50 70,-8 Q0,6 -70,-8 Q-64,-50 -56,-120 Z`
    : outfit === "coat"
      ? `M-44,-246 Q0,-262 44,-246 L52,-60 Q0,-48 -52,-60 Z`
      : `M-42,-246 Q0,-260 42,-246 L46,-120 Q0,-110 -46,-120 Z`;
  const hy = -292;
  const eyes = face === "laugh" || face === "smile"
    ? <><path d="M-20,-296 q7,-6 14,0 M6,-296 q7,-6 14,0" fill="none" {...ink} strokeWidth={3} /></>
    : face === "shock"
      ? <><circle cx={-13} cy={-296} r={5} fill={UK.sumi} /><circle cx={13} cy={-296} r={5} fill={UK.sumi} /></>
      : <><path d={`M-21,-296 l14,${face === "angry" ? 3 : 0} M7,${face === "angry" ? -293 : -296} l14,${face === "angry" ? -3 : 0}`} {...ink} strokeWidth={3.4} /></>;
  const brows = face === "angry" ? "M-22,-308 l14,5 M8,-303 l14,-5" : face === "sad" || face === "think" ? "M-22,-305 l14,-4 M8,-309 l14,4" : face === "shock" ? "M-22,-312 q7,-4 14,0 M8,-312 q7,-4 14,0" : "M-22,-308 q7,-3 14,0 M8,-308 q7,-3 14,0";
  const mouth = face === "shock" || mouthOpen > 0.3
    ? <ellipse cx={0} cy={-274} rx={6} ry={4 + mouthOpen * 5 + (face === "shock" ? 4 : 0)} fill="#7a1f1f" stroke={UK.sumi} strokeWidth={2.4} />
    : face === "laugh" ? <path d="M-10,-278 q10,14 20,0 Z" fill="#7a1f1f" {...ink} strokeWidth={2.6} />
      : face === "angry" || face === "sad" ? <path d="M-8,-272 q8,-6 16,0" fill="none" {...ink} strokeWidth={3} />
        : <path d="M-8,-276 q8,6 16,0" fill="none" {...ink} strokeWidth={3} />;
  return (
    <g transform={`translate(${x} ${y + by * s}) rotate(${lean}) scale(${flip ? -s : s} ${s})`} filter={filter}>
      {hair === "long" ? <path d="M-34,-320 Q-46,-250 -38,-210 L38,-210 Q46,-250 34,-320 Z" fill={hairC} {...ink} /> : null}
      {legs}
      {outfit === "robe" ? (
        <>
          <path d={`M-30,-10 l${-8 + sw * 10},10 h22 Z M30,-10 l${8 - sw * 10},10 h-22 Z`} fill={UK.sumi} />
        </>
      ) : <>
        <ellipse cx={-12 + sw * 16} cy={-4} rx={16} ry={7} fill={UK.sumi} />
        <ellipse cx={14 - sw * 16} cy={-4} rx={16} ry={7} fill={UK.sumi} />
      </>}
      <path d={sleeve(L)} fill={robe2 ?? robe} {...ink} />
      <path d={body} fill={robe} {...ink} />
      {pattern === "dots" ? [[-24, -200], [16, -180], [-10, -140], [26, -110], [-30, -70], [10, -60]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={6} fill={UK.cream} opacity={0.85} />) : null}
      {pattern === "stripes" ? [-30, -10, 10, 30].map((px) => <path key={px} d={`M${px},-240 L${px * 1.4},-14`} stroke={UK.cream} strokeWidth={5} opacity={0.6} />) : null}
      {pattern === "waves" ? [-160, -100, -40].map((py) => <path key={py} d={`M-50,${py} q12,-12 25,0 t25,0 t25,0 t25,0`} fill="none" stroke={UK.cream} strokeWidth={4} opacity={0.75} />) : null}
      {outfit === "robe" ? <path d="M-24,-252 L0,-200 L24,-252" fill="none" stroke={UK.cream} strokeWidth={8} /> : null}
      {outfit === "modern" || outfit === "coat" ? <path d="M0,-252 V-120" {...ink} strokeWidth={3} /> : null}
      {outfit === "apron" ? <path d="M-34,-200 H34 L40,-70 H-40 Z" fill={UK.cream} {...ink} /> : null}
      {outfit !== "modern" ? <rect x={-50} y={-168} width={100} height={26} fill={obi} {...ink} /> : <rect x={-46} y={-136} width={92} height={12} fill={UK.sumi} />}
      <path d={sleeve(R)} fill={robe2 ?? robe} {...ink} />
      <circle cx={L.hx} cy={L.hy} r={11} fill={skin} {...ink} strokeWidth={3} />
      <circle cx={R.hx} cy={R.hy} r={11} fill={skin} {...ink} strokeWidth={3} />
      {holdL ? <g transform={`translate(${L.hx} ${L.hy})`}>{holdL}</g> : null}
      {holdR ? <g transform={`translate(${R.hx} ${R.hy})`}>{holdR}</g> : null}
      {/* head */}
      <path d="M-11,-262 h22 v18 h-22 Z" fill={skin} {...ink} strokeWidth={3} />
      <ellipse cx={0} cy={hy} rx={34} ry={40} fill={skin} {...ink} />
      {hair === "short" ? <path d="M-35,-296 Q-36,-336 0,-336 Q36,-336 35,-296 Q22,-318 0,-316 Q-20,-318 -35,-296 Z" fill={hairC} {...ink} /> : null}
      {hair === "topknot" ? <><path d="M-35,-300 Q-34,-334 0,-334 Q34,-334 35,-300 Q16,-312 0,-312 Q-16,-312 -35,-300 Z" fill={hairC} {...ink} /><path d="M-6,-334 l-4,-22 h20 l-4,22 Z" fill={hairC} {...ink} /></> : null}
      {hair === "bun" ? <><path d="M-35,-292 Q-38,-336 0,-336 Q38,-336 35,-292 Q24,-322 0,-320 Q-24,-322 -35,-292 Z" fill={hairC} {...ink} /><ellipse cx={0} cy={-346} rx={20} ry={14} fill={hairC} {...ink} /><path d="M-24,-350 L26,-338" {...ink} stroke={UK.ver} strokeWidth={4} /></> : null}
      {hair === "long" ? <path d="M-36,-290 Q-40,-338 0,-338 Q40,-338 36,-290 Q26,-322 0,-318 Q-26,-322 -36,-290 Z" fill={hairC} {...ink} /> : null}
      <path d={brows} fill="none" {...ink} strokeWidth={3} />
      {eyes}
      {mouth}
      <ellipse cx={-22} cy={-282} rx={7} ry={4} fill={UK.rose} opacity={0.6} />
      <ellipse cx={22} cy={-282} rx={7} ry={4} fill={UK.rose} opacity={0.6} />
      {hat === "kasa" ? <path d="M-74,-312 L0,-356 L74,-312 Q0,-300 -74,-312 Z" fill={hatC} {...ink} /> : null}
      {hat === "band" ? <path d="M-35,-312 Q0,-322 35,-312 L35,-302 Q0,-312 -35,-302 Z" fill={hatC} {...ink} /> : null}
      {hat === "cap" ? <path d="M-36,-306 Q-34,-344 0,-344 Q34,-344 36,-306 Z M30,-310 L66,-304 L34,-300 Z" fill={hatC} {...ink} /> : null}
      {hat === "helmet" ? <path d="M-40,-304 Q-38,-352 0,-352 Q38,-352 40,-304 Z M-46,-304 H46" fill={hatC} {...ink} /> : null}
      {hat === "crown" ? <path d="M-30,-328 L-30,-356 L-14,-342 L0,-362 L14,-342 L30,-356 L30,-328 Z" fill={UK.ochre} {...ink} /> : null}
    </g>
  );
};

// The hero, Kai: a modern young man in an indigo jacket with an ochre scarf. Same everywhere.
export const KAI = { skin: "#f0c6a0", hairC: UK.sumi, robe: UK.indigo, robe2: "#2b5486", pants: UK.iron, outfit: "modern" as Outfit, hair: "short" as Hair, obi: UK.ochre };
export const Kai: React.FC<Omit<PersonProps, "skin" | "hairC" | "robe" | "robe2" | "pants" | "outfit" | "hair">> = (p) => (
  <g>
    <Person {...KAI} {...p} />
    {/* scarf */}
    <g transform={`translate(${p.x} ${p.y + ((p.walk === undefined ? (p.bob ?? 0) : -Math.abs(Math.sin(p.walk)) * 6 + (p.bob ?? 0)) * (p.s ?? 1))}) rotate(${p.lean ?? 0}) scale(${p.flip ? -(p.s ?? 1) : p.s ?? 1} ${p.s ?? 1})`} filter={p.filter ?? "url(#uk-lineO)"}>
      <path d="M-26,-256 Q0,-244 26,-256 L26,-244 Q0,-232 -26,-244 Z" fill={UK.ochre} stroke={UK.sumi} strokeWidth={3.4} />
      <path d="M12,-246 L20,-206 L6,-206 Z" fill={UK.ochre} stroke={UK.sumi} strokeWidth={3.4} />
    </g>
  </g>
);

// Small props in woodblock style (draw at hand positions)
export const Potato: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <ellipse cx={x} cy={y} rx={14 * s} ry={10 * s} fill={UK.tan} stroke={UK.sumi} strokeWidth={3} />
);
export const Fish: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><path d="M-40,0 Q-10,-18 22,0 Q-10,18 -40,0 Z M22,0 L40,-14 L40,14 Z" fill={UK.sky} stroke={UK.sumi} strokeWidth={3} /><circle cx={-26} cy={-3} r={3} fill={UK.sumi} /></g>
);
export const Bread: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><path d="M-34,8 Q-36,-20 0,-22 Q36,-20 34,8 Z" fill={UK.ochre} stroke={UK.sumi} strokeWidth={3} /><path d="M-16,-12 l6,10 M0,-14 l6,10 M16,-12 l6,10" stroke={UK.sumi} strokeWidth={2.4} /></g>
);
export const Shoes: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><path d="M-40,0 h30 q10,-16 22,-16 v16 h8 v10 h-60 Z M-4,0 h30 q10,-16 22,-16 v16 h8 v10 h-60 Z" fill={UK.ver} stroke={UK.sumi} strokeWidth={3} /></g>
);
export const Basket: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = UK.sage }) => (
  <g transform={`scale(${s})`}><path d="M-40,-10 h80 l-10,40 h-60 Z" fill={UK.tan} stroke={UK.sumi} strokeWidth={3} /><path d="M-30,-10 q30,-40 60,0" fill="none" stroke={UK.sumi} strokeWidth={4} />
    {[-22, -4, 14].map((px) => <circle key={px} cx={px} cy={-16} r={11} fill={c} stroke={UK.sumi} strokeWidth={2.6} />)}</g>
);
export const Chair: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" stroke={UK.sumi} strokeWidth={4}><path d="M-30,-80 V30 M30,-80 V30 M-30,-10 H30 M-30,-80 H30 M-30,-50 H30" /><rect x={-30} y={-14} width={60} height={10} fill={UK.tan} /></g>
);
// speech bubble with no words (visual only; words live in the subtitles)
export const Bubble: React.FC<{ x: number; y: number; k: number; flip?: boolean; children?: React.ReactNode }> = ({ x, y, k, flip, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * k} ${k})`}>
    <path d="M-110,-70 H110 Q130,-70 130,-50 V30 Q130,50 110,50 H-20 L-50,86 L-44,50 H-110 Q-130,50 -130,30 V-50 Q-130,-70 -110,-70 Z" fill={UK.cream} stroke={UK.sumi} strokeWidth={5} />
    <g transform={`scale(${flip ? -1 : 1} 1)`}>{children}</g>
  </g>
);
