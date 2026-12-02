// Ep.11 S4/S5 props in Crayon Book style: fish, fishing boat, barn, tractor, delivery truck,
// fridge, shelves, heater, greenhouse, the frozen Earth, a ticking clock, and the hero family.
import React from "react";
import { C, INK, Ink, Kid, Oval, PAPER, Rect, SKINS, Shape, Stroke, WaxFill, arc, polyP, rectP } from "./kit";
import { ICE, SnowCap, Winter } from "./ice";
import { Pt } from "./core";

export const Fish: React.FC<{ x: number; y: number; s?: number; c?: string; f: number; seed?: number; flip?: boolean }> = ({ x, y, s = 1, c = C.orange, f, seed = 1, flip }) => {
  const wag = Math.sin(f * 0.4 + seed) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Shape pts={polyP([-50, 0, -88, -26 + wag, -88, 26 + wag])} c={c} ink={7} seed={seed + 1} gap={9} w={10} />
      <Oval cx={0} cy={0} rx={56} ry={30} c={c} ink={8} seed={seed} gap={9} w={10} />
      <circle cx={30} cy={-6} r={6} fill={INK} />
    </g>
  );
};

export const Boat: React.FC<{ x: number; y: number; s?: number; rock?: number; frost?: number }> = ({ x, y, s = 1, rock = 0, frost = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rock}) scale(${s})`}>
    <Ink pts={[{ x: 30, y: -60 }, { x: 30, y: -300 }]} w={10} seed={81} />
    <Ink pts={[{ x: 30, y: -290 }, { x: 170, y: -90 }]} w={5} seed={82} />
    <Ink pts={[{ x: 30, y: -250 }, { x: -150, y: -80 }]} w={5} seed={83} />
    <Rect x={-120} y={-150} w={130} h={100} r={8} c={C.white} seed={84} />
    <Rect x={-98} y={-130} w={40} h={36} r={5} c={frost > 0.4 ? ICE.L : C.sky} ink={6} seed={85} gap={8} />
    <Shape pts={polyP([-200, -60, 200, -60, 150, 20, -160, 20])} c={C.red} seed={86} />
    <Ink pts={[{ x: -180, y: -30 }, { x: 180, y: -30 }]} w={6} c={C.white} seed={87} />
    {frost > 0 ? <SnowCap x0={-120} x1={10} y={-150} h={30} k={frost} seed={88} /> : null}
  </g>
);

export const Barn: React.FC<{ x: number; y: number; s?: number; snow?: number }> = ({ x, y, s = 1, snow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shape pts={polyP([-190, -250, 0, -400, 190, -250, 190, 0, -190, 0])} c={C.red} seed={91} />
    <Rect x={-80} y={-170} w={160} h={170} r={4} c={C.white} seed={92} gap={12} />
    <Ink pts={[{ x: -80, y: -170 }, { x: 80, y: 0 }]} w={8} seed={93} />
    <Ink pts={[{ x: 80, y: -170 }, { x: -80, y: 0 }]} w={8} seed={94} />
    <Rect x={-40} y={-320} w={80} h={60} r={4} c={C.white} ink={8} seed={95} gap={10} />
    {snow > 0 ? <Shape pts={[{ x: -210, y: -240 }, { x: 0, y: -420 - 10 * snow }, { x: 210, y: -240 }, { x: 180, y: -232 + 4 }, { x: 0, y: -382 }, { x: -180, y: -232 }]} c={C.white} ink={8} seed={96} gap={10} /> : null}
  </g>
);

export const Tractor: React.FC<{ x: number; y: number; s?: number; wheel?: number; snow?: number }> = ({ x, y, s = 1, wheel = 0, snow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Rect x={-120} y={-150} w={200} h={90} r={10} c={C.grass} seed={101} />
    <Rect x={-40} y={-260} w={110} h={120} r={8} c={C.grass} seed={102} />
    <Rect x={-22} y={-240} w={70} h={60} r={6} c={ICE.L} ink={6} seed={103} gap={8} />
    <Ink pts={[{ x: -90, y: -150 }, { x: -90, y: -220 }]} w={12} seed={104} />
    <g transform={`rotate(${wheel} 40 -50)`}><Oval cx={40} cy={-50} rx={60} c={C.dark} seed={105} gap={10} /><Ink pts={[{ x: 0, y: -50 }, { x: 80, y: -50 }]} w={7} c={C.grey} seed={106} /></g>
    <g transform={`rotate(${wheel * 1.4} -100 -30)`}><Oval cx={-100} cy={-30} rx={34} c={C.dark} seed={107} gap={9} /><Ink pts={[{ x: -124, y: -30 }, { x: -76, y: -30 }]} w={6} c={C.grey} seed={108} /></g>
    {snow > 0 ? <Shape pts={[...arc(-20, 0, 190, 180, 360, 14, 40 + 60 * snow), { x: 170, y: 6 }, { x: -210, y: 6 }]} c={C.white} ink={8} seed={109} gap={12} /> : null}
  </g>
);

export const Truck: React.FC<{ x: number; y: number; s?: number; wheel?: number; snow?: number }> = ({ x, y, s = 1, wheel = 0, snow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Rect x={-260} y={-230} w={330} h={190} r={8} c={C.white} seed={111} />
    <Rect x={-230} y={-200} w={270} h={80} r={8} c={C.orange} ink={7} seed={112} gap={10} />
    <text x={-95} y={-140} textAnchor="middle" fontFamily="Lilita One" fontSize={64} fill={INK}>FOOD</text>
    <Shape pts={polyP([70, -170, 180, -170, 230, -100, 230, -40, 70, -40])} c={C.blue} seed={113} />
    <Rect x={100} y={-155} w={70} h={50} r={6} c={ICE.L} ink={6} seed={114} gap={8} />
    {[-190, -40, 170].map((wx, i) => (
      <g key={wx} transform={`rotate(${wheel} ${wx} -30)`}>
        <Oval cx={wx} cy={-30} rx={40} c={C.dark} seed={115 + i} gap={9} />
        <Ink pts={[{ x: wx - 24, y: -30 }, { x: wx + 24, y: -30 }]} w={6} c={C.grey} seed={118 + i} />
      </g>
    ))}
    {snow > 0 ? <SnowCap x0={-260} x1={70} y={-230} h={50} k={snow} seed={121} /> : null}
    {snow > 0 ? <Shape pts={[...arc(-20, 10, 300, 180, 360, 16, 30 + 70 * snow), { x: 280, y: 12 }, { x: -320, y: 12 }]} c={C.white} ink={8} seed={122} gap={12} /> : null}
  </g>
);

// Supermarket item: box or can by index.
export const Item: React.FC<{ x: number; y: number; i: number }> = ({ x, y, i }) => {
  const cols = [C.red, C.yellow, C.grass, C.pink, C.sky, C.orange, C.purple, C.teal];
  const c = cols[i % cols.length];
  if (i % 3 === 1) return <g><Rect x={x - 32} y={y - 80} w={64} h={80} r={10} c={c} ink={7} seed={200 + i} gap={9} /><Rect x={x - 32} y={y - 56} w={64} h={22} r={4} c={C.white} ink={5} seed={300 + i} gap={8} /></g>;
  if (i % 3 === 2) return <Oval cx={x} cy={y - 40} rx={34} ry={40} c={c} ink={7} seed={200 + i} gap={9} />;
  return <g><Rect x={x - 38} y={y - 120} w={76} h={120} r={6} c={c} ink={7} seed={200 + i} gap={9} /><Oval cx={x} cy={y - 70} rx={18} c={C.white} ink={5} seed={300 + i} gap={8} /></g>;
};

// The heater: a glowing crayon radiator with wavy heat lines.
export const Heater: React.FC<{ x: number; y: number; s?: number; glow: number; f: number }> = ({ x, y, s = 1, glow, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-110} r={260} fill="url(#s5heat)" opacity={glow} />
    <Rect x={-110} y={-200} w={220} h={190} r={18} c={C.dark} seed={131} />
    {[-70, -25, 20, 65].map((bx, i) => <Rect key={bx} x={bx - 14} y={-180} w={28} h={150} r={10} c={glow > 0.3 ? C.orange : C.grey} ink={6} seed={132 + i} gap={8} />)}
    {glow > 0.3 ? [-60, 0, 60].map((hx, i) => {
      const t = ((f * 2 + i * 25) % 70) / 70;
      return <g key={i} opacity={(1 - t) * glow}><Ink pts={Array.from({ length: 7 }, (_, k) => ({ x: hx + Math.sin(k * 1.2 + f * 0.2) * 12, y: -220 - t * 80 - k * 18 }))} w={7} c={C.orange} seed={140 + i} /></g>;
    }) : null}
  </g>
);

// Hero family (consistent with the cast). x,y = feet position.
export type Fam = "maya" | "mom" | "dad";
export const Member: React.FC<{ who: Fam; x: number; y: number; s?: number; mood?: any; aL?: number; aR?: number; winter?: boolean; flip?: boolean; blink?: boolean }> = ({ who, x, y, s = 1, mood = "worried", aL, aR, winter = true, flip, blink }) => {
  const adult = who !== "maya";
  const kid = who === "maya" ? { hair: "#1e120a", hairStyle: "puffs" as const, shirt: C.orange, pants: C.purple } :
    who === "mom" ? { hair: "#1e120a", hairStyle: "long" as const, shirt: C.teal, pants: C.dark } :
    { hair: "#1e120a", hairStyle: "short" as const, shirt: C.blue, pants: C.brown };
  const gear = who === "maya" ? { hat: C.red, scarf: C.yellow } : who === "mom" ? { hat: C.purple, scarf: C.pink } : { hat: C.dark, scarf: C.red };
  const seed = who === "maya" ? 10 : who === "mom" ? 40 : 70;
  return (
    <g>
      <Kid x={x} y={y} s={s} skin={SKINS[2]} hair={kid.hair} hairStyle={kid.hairStyle} shirt={kid.shirt} pants={kid.pants} adult={adult} mood={mood} aL={aL} aR={aR} flip={flip} blink={blink} seed={seed} />
      {winter ? <Winter x={x} y={y} s={s} adult={adult} hat={gear.hat} scarf={gear.scarf} flip={flip} seed={seed + 20} /> : null}
    </g>
  );
};
// Head centre of a member (for breath puffs).
export const headY = (adult: boolean) => (adult ? -364 : -282);

// Crayon Earth: blue ocean, white ice caps spreading with k, optional warm glow dot.
export const Earth: React.FC<{ x: number; y: number; r: number; k: number; glow?: number; f: number }> = ({ x, y, r, k, glow = 0, f }) => {
  const land: Pt[][] = [
    polyP([-0.5, -0.4, -0.15, -0.55, 0.05, -0.3, -0.1, 0.05, -0.35, 0.2, -0.55, -0.05]),
    polyP([0.2, -0.1, 0.5, -0.2, 0.62, 0.15, 0.4, 0.45, 0.22, 0.25]),
    polyP([-0.3, 0.45, 0.0, 0.4, 0.05, 0.65, -0.2, 0.7]),
  ];
  const sc = (p: Pt[]) => p.map((q) => ({ x: x + q.x * r, y: y + q.y * r }));
  const capH = 0.25 + k * 0.45;
  return (
    <g>
      <circle cx={x} cy={y} r={r * 1.18} fill={ICE.L} opacity={0.5} />
      <Oval cx={x} cy={y} rx={r} c={k > 0.6 ? ICE.D : C.blue} seed={151} gap={16} w={16} />
      {land.map((p, i) => <Shape key={i} pts={sc(p)} c={k > 0.4 ? ICE.L : C.grass} ink={8} seed={152 + i} gap={12} />)}
      <Shape pts={[...arc(x, y, r, 200, 340, 14), ...arc(x, y - r + r * capH, r * 0.85, 340, 200, 14, r * capH * 0.6)]} c={C.white} ink={8} seed={156} gap={11} />
      <Shape pts={[...arc(x, y, r, 20, 160, 14), ...arc(x, y + r - r * capH, r * 0.85, 160, 20, 14, r * capH * 0.6)]} c={C.white} ink={8} seed={157} gap={11} />
      {glow > 0 ? <g opacity={glow * (0.75 + 0.25 * Math.sin(f * 0.25))}>
        <circle cx={x + r * 0.12} cy={y - r * 0.05} r={r * 0.16} fill="url(#s5heat)" />
        <circle cx={x + r * 0.12} cy={y - r * 0.05} r={9} fill={C.yellow} stroke={INK} strokeWidth={4} />
      </g> : null}
    </g>
  );
};

export const Clock: React.FC<{ x: number; y: number; r: number; f: number }> = ({ x, y, r, f }) => {
  const a = (Math.floor(f / 6) * 30 * Math.PI) / 180;
  const b = (f * 2 * Math.PI) / 180;
  return (
    <g>
      <Oval cx={x} cy={y} rx={r} c={C.white} seed={161} gap={12} />
      {Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return <Ink key={i} pts={[{ x: x + Math.sin(t) * r * 0.78, y: y - Math.cos(t) * r * 0.78 }, { x: x + Math.sin(t) * r * 0.9, y: y - Math.cos(t) * r * 0.9 }]} w={6} seed={162 + i} />; })}
      <Ink pts={[{ x, y }, { x: x + Math.sin(b) * r * 0.45, y: y - Math.cos(b) * r * 0.45 }]} w={10} seed={175} />
      <Ink pts={[{ x, y }, { x: x + Math.sin(a) * r * 0.72, y: y - Math.cos(a) * r * 0.72 }]} w={7} c={C.red} seed={176} />
      <Oval cx={x} cy={y} rx={10} c={INK} ink={0} seed={177} gap={6} />
    </g>
  );
};

export const s5Defs = (
  <defs>
    <radialGradient id="s5heat"><stop offset="0" stopColor="#ffb347" stopOpacity={0.85} /><stop offset="0.5" stopColor="#ff8a1f" stopOpacity={0.35} /><stop offset="1" stopColor="#ff7a1f" stopOpacity={0} /></radialGradient>
    <radialGradient id="s5grow"><stop offset="0" stopColor="#ff6fd8" stopOpacity={0.7} /><stop offset="0.6" stopColor="#b44dff" stopOpacity={0.25} /><stop offset="1" stopColor="#7a3fc4" stopOpacity={0} /></radialGradient>
    <radialGradient id="s4fridge"><stop offset="0" stopColor="#fff6c2" stopOpacity={0.9} /><stop offset="1" stopColor="#fff6c2" stopOpacity={0} /></radialGradient>
  </defs>
);
export { PAPER, WaxFill, Stroke, rectP };
