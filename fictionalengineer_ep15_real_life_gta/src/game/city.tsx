// Ep.15 city kit — the ORIGINAL fictional city "VISTA BAY", built as clay props (wrap groups in
// filter="url(#clay-m)" / "url(#clay-bg)" from kit/clay.tsx). Flat fills only; the clay filter adds the
// plasticine lighting. Everything sits with its base on (x, y).
// Never put a negative-scale (flipped) element directly under a clay filter: it renders black. Put the
// filter on a non-flipped parent group and draw flipped children inside it (Car takes `flip` safely —
// it mirrors with a path transform inside its own unflipped group).
import React from "react";
import { HERO, HairStyle } from "../film/hero";
import { rng } from "../kit/common";

export const CITY = {
  road: "#4a4f5a", roadL: "#f2e7c4", walk: "#c9c2b4", curb: "#a49c8e", grass: "#6fbf5a", grassD: "#4f9a43",
  sky: "#8fc4e8", glass: "#9fd4f0", glassD: "#5d9cc4", brick: "#c9694a", cream: "#f1dfb8", teal: "#2fa39a",
  mustard: "#e0b23c", plum: "#7a4a8f", coral: "#ff7a6b", navy: "#2f4f8f", white: "#f7f2e8", ink: "#1b1411",
};
export const CITY_NAME = "VISTA BAY";

/** A clay tower block with a window grid. lit 0..1 lights some windows warm. */
export const Building: React.FC<{ x: number; y: number; w: number; h: number; c?: string; seed?: number; lit?: number; sign?: string; signC?: string; roof?: boolean }> = ({ x, y, w, h, c = CITY.brick, seed = 1, lit = 0.15, sign, signC = CITY.mustard, roof = true }) => {
  const r = rng(seed);
  const cols = Math.max(2, Math.floor(w / 70)), rows = Math.max(2, Math.floor((h - 40) / 90));
  const ww = (w - 30) / cols, wh = (h - 60) / rows;
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} rx={10} fill={c} />
      {roof ? <rect x={x - 10} y={y - h - 18} width={w + 20} height={28} rx={8} fill={CITY.curb} /> : null}
      {Array.from({ length: cols * rows }).map((_, i) => {
        const cx = i % cols, cy = Math.floor(i / cols);
        const on = r() < lit;
        return <rect key={i} x={x + 18 + cx * ww} y={y - h + 30 + cy * wh} width={ww - 14} height={wh - 22} rx={6} fill={on ? "#ffe29a" : CITY.glass} />;
      })}
      {sign ? <g><rect x={x + w * 0.12} y={y - h * 0.42} width={w * 0.76} height={70} rx={12} fill={signC} /><text x={x + w / 2} y={y - h * 0.42 + 50} textAnchor="middle" fontFamily="'Lilita One'" fontSize={44} fill={CITY.ink}>{sign}</text></g> : null}
    </g>
  );
};

/** Ground-floor shop with awning + door; label on the fascia. */
export const Shop: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string; awning?: string; label?: string }> = ({ x, y, w = 420, h = 360, c = CITY.cream, awning = CITY.coral, label = "CAFE" }) => (
  <g>
    <rect x={x} y={y - h} width={w} height={h} rx={10} fill={c} />
    <rect x={x - 6} y={y - h - 10} width={w + 12} height={86} rx={10} fill={CITY.navy} />
    <text x={x + w / 2} y={y - h + 54} textAnchor="middle" fontFamily="'Lilita One'" fontSize={54} fill={CITY.white}>{label}</text>
    {Array.from({ length: 6 }).map((_, i) => (
      <path key={i} d={`M${x + (i * w) / 6},${y - h + 76} h${w / 6} v44 q-${w / 12},26 -${w / 6},0 Z`} fill={i % 2 ? CITY.white : awning} />
    ))}
    <rect x={x + 30} y={y - h + 150} width={w * 0.45} height={h - 170} rx={8} fill={CITY.glass} />
    <rect x={x + w * 0.62} y={y - h + 150} width={w * 0.3} height={h - 150} rx={8} fill={CITY.plum} />
    <circle cx={x + w * 0.66} cy={y - h * 0.35} r={8} fill={CITY.mustard} />
  </g>
);

export const Tree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = CITY.grass }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-16} y={-170} width={32} height={170} rx={10} fill="#8a5a34" />
    <circle cx={0} cy={-230} r={100} fill={c} />
    <circle cx={-70} cy={-180} r={66} fill={CITY.grassD} />
    <circle cx={74} cy={-190} r={70} fill={c} />
  </g>
);

export const Lamp: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-9} y={-420} width={18} height={420} rx={8} fill="#3b4250" />
    <path d="M0,-420 q0,-40 60,-40 h20" fill="none" stroke="#3b4250" strokeWidth={16} strokeLinecap="round" />
    <ellipse cx={86} cy={-450} rx={34} ry={16} fill={on ? "#fff0b0" : "#e7e2d4"} />
  </g>
);

export const TrafficLight: React.FC<{ x: number; y: number; s?: number; state?: "red" | "amber" | "green" }> = ({ x, y, s = 1, state = "red" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={-380} width={20} height={380} rx={8} fill="#3b4250" />
    <rect x={-44} y={-560} width={88} height={210} rx={22} fill="#2b303a" />
    {(["red", "amber", "green"] as const).map((k, i) => (
      <circle key={k} cx={0} cy={-520 + i * 66} r={26} fill={state === k ? (k === "red" ? "#ff3b30" : k === "amber" ? "#ffb300" : "#38e070") : "#4d535f"} />
    ))}
  </g>
);

/** Road strip from y-h to y with dashed centre line scrolling by `scroll` px. */
export const Road: React.FC<{ y: number; h?: number; scroll?: number; x0?: number; x1?: number }> = ({ y, h = 260, scroll = 0, x0 = -200, x1 = 1280 }) => (
  <g>
    <rect x={x0} y={y - h - 40} width={x1 - x0} height={40} fill={CITY.walk} />
    <rect x={x0} y={y - h - 8} width={x1 - x0} height={14} fill={CITY.curb} />
    <rect x={x0} y={y - h} width={x1 - x0} height={h} fill={CITY.road} />
    {Array.from({ length: 14 }).map((_, i) => {
      const xx = x0 + ((i * 180 - scroll) % 2520 + 2520) % 2520 - 200;
      return <rect key={i} x={xx} y={y - h / 2 - 8} width={100} height={16} rx={6} fill={CITY.roadL} />;
    })}
  </g>
);

/**
 * Side-view clay car (~460 px long at s=1, faces right; flip faces left), wheels spin with `wheel` (radians).
 * kind "police" adds a light bar alternating red/blue with f, a white/navy body and the word PATROL.
 */
export const Car: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean; wheel?: number; kind?: "car" | "police" | "taxi" | "van"; f?: number; driver?: React.ReactNode; door?: number; sign?: string }> = ({ x, y, s = 1, c = CITY.teal, flip, wheel = 0, kind = "car", f = 0, driver, door = 0, sign }) => {
  const body = kind === "police" ? CITY.white : kind === "taxi" ? CITY.mustard : c;
  const sx = flip ? -1 : 1;
  const wl = (wx: number) => (
    <g transform={`translate(${wx} -46)`}>
      <circle r={52} fill="#22252c" />
      <circle r={26} fill="#b9bec8" />
      <path d={`M0,0 L${Math.cos(wheel) * 24},${Math.sin(wheel) * 24} M0,0 L${Math.cos(wheel + 2.1) * 24},${Math.sin(wheel + 2.1) * 24} M0,0 L${Math.cos(wheel + 4.2) * 24},${Math.sin(wheel + 4.2) * 24}`} stroke="#6b717c" strokeWidth={7} />
    </g>
  );
  const on = Math.floor(f / 5) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`scale(${sx} 1)`}>
        {kind === "van"
          ? <path d="M-230,-60 L-230,-300 Q-230,-320 -200,-320 L120,-320 Q160,-320 190,-240 L230,-150 L236,-60 Z" fill={body} />
          : <path d="M-236,-60 L-232,-150 Q-226,-180 -180,-186 L-120,-190 L-60,-262 Q-40,-282 0,-282 L90,-282 Q130,-282 160,-240 L196,-190 Q236,-184 236,-140 L236,-60 Z" fill={body} />}
        {kind === "police" ? <path d="M-236,-130 H236 V-96 H-236 Z" fill={CITY.navy} /> : null}
        {kind === "van" ? <path d="M70,-300 L140,-300 Q160,-298 178,-240 L70,-240 Z" fill={CITY.glass} />
          : <>
            <path d="M-104,-196 L-52,-258 Q-40,-268 -14,-268 L-14,-196 Z" fill={CITY.glass} />
            <g transform={`translate(4 0) scale(${1 - door * 0.7} 1)`}><path d="M0,-268 L80,-268 Q116,-268 140,-232 L160,-196 L0,-196 Z" fill={CITY.glass} /></g>
          </>}
        {driver ? <g>{driver}</g> : null}
        <rect x={150} y={-166} width={60} height={22} rx={8} fill="#fff4b8" />
        <rect x={-232} y={-166} width={34} height={22} rx={8} fill="#ff5a4a" />
        {kind === "police" ? <g>
          <rect x={-60} y={-306} width={60} height={26} rx={8} fill={on ? "#ff2a3a" : "#5a1a20"} />
          <rect x={0} y={-306} width={60} height={26} rx={8} fill={on ? "#1d3a8a" : "#2a7bff"} />
        </g> : null}
        {kind === "taxi" ? <rect x={-34} y={-310} width={68} height={30} rx={8} fill={CITY.white} /> : null}
        {wl(-140)}{wl(140)}
      </g>
      {kind === "police" ? <text x={0} y={-104} textAnchor="middle" fontFamily="'Archivo Black'" fontSize={34} fill={CITY.white}>PATROL</text> : null}
      {sign ? <text x={0} y={-104} textAnchor="middle" fontFamily="'Lilita One'" fontSize={40} fill={CITY.white}>{sign}</text> : null}
    </g>
  );
};

/** Helicopter (side view, faces left), rotor spins with f. */
export const Heli: React.FC<{ x: number; y: number; s?: number; f?: number; spot?: number }> = ({ x, y, s = 1, f = 0, spot = 0 }) => {
  const rw = 260 * Math.abs(Math.cos(f * 0.9));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {spot > 0 ? <path d="M-30,40 L-260,900 L200,900 Z" fill="#fff6c8" opacity={0.18 * spot} /> : null}
      <path d="M-120,0 Q-130,-70 -40,-80 L60,-80 Q120,-70 110,0 Z" fill={CITY.navy} />
      <path d="M-100,-10 Q-104,-60 -50,-66 L-20,-66 L-20,-10 Z" fill={CITY.glass} />
      <path d="M100,-50 L300,-60 L320,-110 L340,-110 L330,-40 L100,-20 Z" fill={CITY.navy} />
      <rect x={-6} y={-110} width={12} height={34} fill="#3b4250" />
      <rect x={-rw} y={-118} width={rw * 2} height={10} rx={5} fill="#2b303a" />
      <path d="M-80,10 V30 M60,10 V30 M-120,30 H100" stroke="#3b4250" strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/** Clay dog (faces right). walk = phase. */
export const Dog: React.FC<{ x: number; y: number; s?: number; walk?: number; tail?: number; c?: string; flip?: boolean }> = ({ x, y, s = 1, walk = 0, tail = 0, c = "#d49a5a", flip }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`scale(${flip ? -1 : 1} 1)`}>
    {[-60, -36, 40, 64].map((lx, i) => <path key={i} d={`M${lx},-70 L${lx + Math.sin(walk + i * 1.6) * 14},0`} stroke={c} strokeWidth={20} strokeLinecap="round" />)}
    <path d={`M-84,-96 Q${-130 + Math.sin(tail) * 10},${-150 + Math.cos(tail) * 14} ${-120 + Math.sin(tail) * 24},-160`} fill="none" stroke={c} strokeWidth={16} strokeLinecap="round" />
    <ellipse cx={0} cy={-90} rx={96} ry={44} fill={c} />
    <circle cx={92} cy={-130} r={46} fill={c} />
    <ellipse cx={130} cy={-116} rx={26} ry={18} fill="#e8c08a" />
    <circle cx={150} cy={-122} r={9} fill={CITY.ink} />
    <ellipse cx={74} cy={-150} rx={22} ry={36} fill="#8a5a34" transform="rotate(-20 74 -150)" />
    <circle cx={104} cy={-142} r={8} fill={CITY.ink} />
    <path d="M60,-100 h50" stroke="#e8433b" strokeWidth={10} strokeLinecap="round" />
  </g></g>
);

/** Street ad board on two legs (fictional brand). */
export const Billboard: React.FC<{ x: number; y: number; w?: number; h?: number; text?: string; sub?: string; c?: string }> = ({ x, y, w = 520, h = 340, text = "SUNNY SODA", sub = "TASTE THE SUMMER", c = CITY.coral }) => (
  <g>
    <rect x={x - w / 2 + 40} y={y - 160} width={22} height={160} fill="#3b4250" />
    <rect x={x + w / 2 - 62} y={y - 160} width={22} height={160} fill="#3b4250" />
    <rect x={x - w / 2} y={y - 160 - h} width={w} height={h} rx={16} fill={CITY.white} />
    <rect x={x - w / 2 + 16} y={y - 144 - h} width={w - 32} height={h - 32} rx={10} fill={c} />
    <text x={x} y={y - 160 - h / 2 + 10} textAnchor="middle" fontFamily="'Lilita One'" fontSize={74} fill={CITY.white}>{text}</text>
    <text x={x} y={y - 160 - h / 2 + 70} textAnchor="middle" fontFamily="'Lilita One'" fontSize={36} fill={CITY.cream}>{sub}</text>
  </g>
);

/** Cardboard parcel. */
export const Parcel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-110} width={140} height={110} rx={8} fill="#c9925a" />
    <rect x={-12} y={-110} width={24} height={110} fill="#e8d2a0" />
    <rect x={-70} y={-110} width={140} height={20} fill="#b07a44" />
  </g>
);

/** NPC wardrobe presets for the Hero rig (film/hero.tsx), so the crowd shares the hero's clay proportions. */
export const NPCS: { pal: Partial<typeof HERO>; hair: HairStyle }[] = [
  { pal: { hoodie: "#6b8f3a", hoodieD: "#4f6c28", jeans: "#3b3b46", hair: "#6a3a1a", skin: "#e8b48a", skinD: "#c98f66" }, hair: "short" },
  { pal: { hoodie: "#8b5cf6", hoodieD: "#6a3fd0", jeans: "#232a3d", hair: "#1b1411", skin: "#a8724a", skinD: "#8a5a34" }, hair: "bun" },
  { pal: { hoodie: "#e8433b", hoodieD: "#b82e28", jeans: "#5b4a3a", hair: "#d8c39a", skin: "#f4cfb0", skinD: "#d9ab8a" }, hair: "long" },
  { pal: { hoodie: "#2fa39a", hoodieD: "#1f7a72", jeans: "#2b2b2b", hair: "#3a3a3a", skin: "#7a4e30", skinD: "#5e3a22" }, hair: "cap" },
  { pal: { hoodie: "#c9c2b4", hoodieD: "#a49c8e", jeans: "#3a4a6a", hair: "#bdbdbd", skin: "#f0c6a0", skinD: "#d4a47c" }, hair: "bald" },
  { pal: { hoodie: "#ffb03a", hoodieD: "#d98a1a", jeans: "#2f3f5f", hair: "#4a2a12", skin: "#c98f66", skinD: "#a8724a" }, hair: "short" },
];
