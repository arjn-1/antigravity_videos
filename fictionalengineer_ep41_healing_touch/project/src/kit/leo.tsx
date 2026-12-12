// Leo, the ant-sized hero of Ep.14: one shape set, drawn three ways so he stays the same person —
//   "clay"    → flat fills under the plasticine lighting filter (url(#clay-m) from kit/clay.tsx)
//   "sticker" → flat fills with ink details, wrapped by the caller in <Sticker> (white die-cut border)
//   "holo"    → cyan wireframe outline for the Hologram HUD / Blueprint (pass c for colour)
// Look: messy brown hair, teal hoodie with a yellow bolt, navy shorts, red sneakers.
import React from "react";

export type LeoFace = "smile" | "grin" | "shock" | "scared" | "talk" | "proud" | "think";
export const LEO = { skin: "#f2b48a", skinD: "#d48f66", hair: "#5a3418", hood: "#1fb5a6", hoodD: "#168a7f", bolt: "#ffd23f", shorts: "#26326e", shoe: "#e8433b", white: "#ffffff", ink: "#231613", mouth: "#8a2a22" };

const rad = (d: number) => (d * Math.PI) / 180;

// Feet at (x, y); ~300 px tall at s = 1. Arms: degrees from straight down, + = outward/up.
export const Leo: React.FC<{
  x: number; y: number; s?: number; flip?: boolean; mode?: "clay" | "sticker" | "holo"; c?: string;
  face?: LeoFace; armL?: number; armR?: number; walk?: number; run?: boolean; talk?: boolean; t?: number; blink?: boolean; lean?: number; filter?: string;
}> = ({ x, y, s = 1, flip, mode = "clay", c = "#5ff3ff", face = "smile", armL = 14, armR = 14, walk, run, talk, t = 0, blink, lean = 0, filter }) => {
  const sw = walk === undefined ? 0 : Math.sin(walk);
  const amp = run ? 40 : 22;
  const bob = walk === undefined ? 0 : -Math.abs(Math.sin(walk)) * (run ? 12 : 6);
  const holo = mode === "holo";
  const P = holo ? { skin: "none", skinD: "none", hair: "none", hood: "none", hoodD: "none", bolt: "none", shorts: "none", shoe: "none", white: "none", ink: c, mouth: c } : LEO;
  const st = holo ? { stroke: c, strokeWidth: 4, strokeLinejoin: "round" as const } : mode === "sticker" ? { stroke: LEO.ink, strokeWidth: 3, strokeLinejoin: "round" as const } : {};
  const arm = (side: number, a: number) => {
    const r = rad(a);
    const sx = side * 46, sy = -196;
    const hx = sx + side * Math.sin(r) * 92, hy = sy + Math.cos(r) * 92;
    return { sx, sy, hx, hy };
  };
  const L = arm(-1, armL + sw * (run ? 40 : 18)), R = arm(1, armR - sw * (run ? 40 : 18));
  const mOpen = talk ? Math.abs(Math.sin(t * 0.9)) : 0;
  const legs = [-1, 1].map((side) => {
    const swing = side * sw * amp;
    return { hx: side * 20, fx: side * 22 + swing, lift: walk === undefined ? 0 : Math.max(0, side * Math.cos(walk)) * (run ? 26 : 12) };
  });
  const eyeH = blink ? 1.5 : face === "shock" || face === "scared" ? 15 : 12;
  const mouth = face === "shock" || face === "scared" || mOpen > 0.3
    ? <ellipse cx={0} cy={-262} rx={face === "scared" ? 14 : 10} ry={(face === "scared" ? 14 : 8) + mOpen * 8} fill={P.mouth} {...st} />
    : face === "grin" || face === "proud"
      ? <path d="M-20,-268 Q0,-246 20,-268 Z" fill={holo ? "none" : P.white} stroke={P.ink} strokeWidth={4} strokeLinejoin="round" />
      : face === "think" ? <path d="M-12,-262 L12,-266" stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
        : <path d="M-16,-266 Q0,-252 16,-266" fill="none" stroke={P.ink} strokeWidth={5} strokeLinecap="round" />;
  const brows = face === "scared" || face === "shock" ? "M-30,-322 q10,-8 20,0 M10,-322 q10,-8 20,0" : face === "proud" ? "M-30,-314 l20,-4 M10,-318 l20,4" : face === "think" ? "M-30,-316 l20,4 M10,-320 q10,-6 20,0" : "M-30,-316 q10,-5 20,0 M10,-316 q10,-5 20,0";
  const body = (
    <g>
      {/* legs + sneakers */}
      {legs.map((l, i) => (
        <g key={i}>
          <path d={`M${l.hx},-110 L${l.fx},${-20 - l.lift}`} stroke={holo ? c : LEO.skin} strokeWidth={holo ? 4 : 24} strokeLinecap="round" fill="none" />
          {holo ? <path d={`M${l.hx - 12},-110 L${l.fx - 12},${-20 - l.lift} M${l.hx + 12},-110 L${l.fx + 12},${-20 - l.lift}`} stroke={c} strokeWidth={3} /> : null}
          <path d={`M${l.fx - 22},${-4 - l.lift} q0,-22 22,-22 q24,0 30,20 v4 Z`} fill={P.shoe} {...st} />
        </g>
      ))}
      {/* shorts */}
      <path d="M-46,-140 H46 L50,-96 H6 L0,-112 L-6,-96 H-50 Z" fill={P.shorts} {...st} />
      {/* back arm */}
      <path d={`M${L.sx},${L.sy} L${L.hx},${L.hy}`} stroke={holo ? c : LEO.hood} strokeWidth={holo ? 4 : 30} strokeLinecap="round" />
      <circle cx={L.hx} cy={L.hy} r={15} fill={P.skin} {...st} />
      {/* hoodie */}
      <path d="M-50,-212 Q0,-228 50,-212 L56,-132 Q0,-120 -56,-132 Z" fill={P.hood} {...st} />
      <path d="M-56,-150 Q0,-138 56,-150 L56,-132 Q0,-120 -56,-132 Z" fill={P.hoodD} {...st} />
      <path d="M6,-200 L-12,-168 L2,-168 L-8,-140 L16,-178 L2,-178 L12,-200 Z" fill={P.bolt} {...st} />
      {/* front arm */}
      <path d={`M${R.sx},${R.sy} L${R.hx},${R.hy}`} stroke={holo ? c : LEO.hood} strokeWidth={holo ? 4 : 30} strokeLinecap="round" />
      <circle cx={R.hx} cy={R.hy} r={15} fill={P.skin} {...st} />
      {/* head */}
      <path d="M-12,-232 h24 v22 h-24 Z" fill={P.skinD} {...st} />
      <ellipse cx={-46} cy={-280} rx={9} ry={13} fill={P.skinD} {...st} />
      <ellipse cx={46} cy={-280} rx={9} ry={13} fill={P.skinD} {...st} />
      <ellipse cx={0} cy={-284} rx={46} ry={52} fill={P.skin} {...st} />
      <path d="M-50,-292 C-56,-344 -14,-352 2,-344 C10,-358 52,-350 50,-296 C40,-318 30,-322 16,-316 C10,-330 -10,-326 -18,-316 C-30,-324 -44,-314 -50,-292 Z" fill={P.hair} {...st} />
      <path d={brows} fill="none" stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={-16} cy={-292} rx={9} ry={eyeH} fill={holo ? "none" : P.white} stroke={P.ink} strokeWidth={holo ? 3 : 2.5} />
      <ellipse cx={16} cy={-292} rx={9} ry={eyeH} fill={holo ? "none" : P.white} stroke={P.ink} strokeWidth={holo ? 3 : 2.5} />
      {!blink ? <><circle cx={-14} cy={-290} r={face === "scared" ? 3.5 : 5} fill={P.ink} /><circle cx={18} cy={-290} r={face === "scared" ? 3.5 : 5} fill={P.ink} /></> : null}
      <path d="M2,-280 q5,8 -2,11" fill="none" stroke={holo ? c : LEO.skinD} strokeWidth={4} strokeLinecap="round" />
      {!holo ? <><ellipse cx={-28} cy={-268} rx={8} ry={5} fill="#ff8a7a" opacity={0.5} /><ellipse cx={28} cy={-268} rx={8} ry={5} fill="#ff8a7a" opacity={0.5} /></> : null}
      {mouth}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + bob * s}) rotate(${lean}) scale(${flip ? -s : s} ${s})`} filter={filter ?? (mode === "clay" ? "url(#clay-m)" : undefined)}>
      {body}
    </g>
  );
};

// A clay/sticker ant (side view, facing right). legs animate with phase `walk`.
export const Ant: React.FC<{ x: number; y: number; s?: number; flip?: boolean; walk?: number; c?: string; mode?: "clay" | "sticker"; carry?: React.ReactNode; filter?: string; look?: number }> = ({
  x, y, s = 1, flip, walk = 0, c = "#3a1c12", mode = "clay", carry, filter, look = 0,
}) => {
  const st = mode === "sticker" ? { stroke: LEO.ink, strokeWidth: 3 } : {};
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} filter={filter ?? (mode === "clay" ? "url(#clay-m)" : undefined)}>
      {[-1, 0, 1].map((i) => [0, 1].map((side) => {
        const ph = walk + i * 2.1 + side * Math.PI;
        const bx = i * 46, kx = bx + Math.sin(ph) * 22, ky = -46 - Math.max(0, Math.cos(ph)) * 14;
        return <path key={`${i}${side}`} d={`M${bx},-60 L${kx},${ky - 20} L${kx + Math.sin(ph) * 16 + 10},0`} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={side ? 0.75 : 1} />;
      }))}
      <ellipse cx={-80} cy={-70} rx={62} ry={44} fill={c} {...st} />
      <ellipse cx={0} cy={-66} rx={34} ry={24} fill={c} {...st} />
      <ellipse cx={66} cy={-80} rx={38} ry={34} fill={c} {...st} />
      <circle cx={80 + look * 4} cy={-88} r={10} fill="#fff" /><circle cx={83 + look * 6} cy={-88} r={5} fill="#111" />
      <path d={`M60,-110 Q70,-150 100,-160 M76,-108 Q96,-140 128,-142`} stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M100,-70 l18,8 M100,-62 l14,14" stroke={c} strokeWidth={6} strokeLinecap="round" />
      {carry ? <g transform="translate(0 -110)">{carry}</g> : null}
    </g>
  );
};
