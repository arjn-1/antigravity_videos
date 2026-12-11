// Full-body figures for the urban-sketch scenes: Noah, Maya and passers-by, drawn as fineliner ink over washes,
// seen from the side while walking (profile heads from cel.tsx, so the faces stay the same characters).
// `phase` drives the walk cycle — run it backwards (decreasing) and the figure walks backwards naturally.
import React from "react";
import { CelProfile, LOOK } from "./cel";
import { INK } from "../styles/ep35/kit";

export type WalkerProps = {
  who: "noah" | "maya" | "extra";
  x: number; y: number; // feet position (ground)
  h?: number; // height in px
  phase?: number; // walk cycle in radians
  dir?: 1 | -1; // facing right (1) or left (-1)
  stride?: number; // 0 standing … 1 full stride
  reach?: number; // right arm reaching forward 0..1
  tint?: { coat: string; legs: string; skin?: string; hair?: string }; // for extras
  f: number; id?: string; expr?: any; bag?: boolean; umbrella?: boolean;
};
const seg = (x0: number, y0: number, a: number, len: number) => [x0 + Math.sin(a) * len, y0 + Math.cos(a) * len] as const;

export const Walker: React.FC<WalkerProps> = (p) => {
  const H = p.h ?? 520;
  const s = H / 1800; // body units: 1800 tall, feet at 0, head top at -1800
  const dir = p.dir ?? 1;
  const ph = p.phase ?? 0;
  const st = p.stride ?? 1;
  const isN = p.who === "noah", isM = p.who === "maya";
  const coat = isN ? LOOK.noah.jacket : isM ? LOOK.maya.jacket : p.tint?.coat ?? "#8a7f70";
  const coatS = isN ? LOOK.noah.jacketS : isM ? LOOK.maya.jacketS : "#00000033";
  const legs = isN ? "#2c3a58" : isM ? "#1c1c20" : p.tint?.legs ?? "#4a4a52";
  const shoe = isN ? "#121214" : isM ? "#f2f0ea" : "#2a2622";
  const skin = isN ? LOOK.noah.skin : isM ? LOOK.maya.skin : p.tint?.skin ?? "#c28c66";
  const tee = isN ? LOOK.noah.tee : isM ? LOOK.maya.tee : "#ddd";
  // legs: thigh + shin with knee bend
  const leg = (off: number) => {
    const a = Math.sin(ph + off) * 0.45 * st;
    const knee = Math.max(0, -Math.cos(ph + off)) * 0.6 * st + 0.05;
    const [kx, ky] = seg(0, -900, a, 440);
    const [fx, fy] = seg(kx, ky, a - knee, 430);
    return { d: `M0,-900 L${kx.toFixed(1)},${ky.toFixed(1)} L${fx.toFixed(1)},${Math.min(-30, fy).toFixed(1)}`, foot: [fx, Math.min(-30, fy)] as const };
  };
  const arm = (off: number, reach = 0) => {
    const a = -Math.sin(ph + off) * 0.4 * st - reach * 1.4;
    const [ex, ey] = seg(0, -1420, a, 300);
    const [hx, hy] = seg(ex, ey, a - 0.25 - reach * 0.2, 280);
    return { d: `M0,-1420 L${ex.toFixed(1)},${ey.toFixed(1)} L${hx.toFixed(1)},${hy.toFixed(1)}`, hand: [hx, hy] as const };
  };
  const bob = Math.abs(Math.sin(ph)) * 18 * st;
  const L1 = leg(0), L2 = leg(Math.PI);
  const A1 = arm(Math.PI, p.reach ?? 0), A2 = arm(0);
  const limb = (d: string, w: number, c: string) => (
    <g><path d={d} fill="none" stroke={INK} strokeWidth={w + 16} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></g>
  );
  const footEl = (q: readonly [number, number]) => <ellipse cx={q[0] + 50} cy={q[1] + 10} rx={95} ry={42} fill={shoe} stroke={INK} strokeWidth={12} />;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${dir * s} ${s})`}>
      <ellipse cx={0} cy={0} rx={330} ry={50} fill="#000" opacity={0.18} />
      <g transform={`translate(0 ${-bob})`}>
        {limb(L2.d, 150, legs)}{footEl(L2.foot)}
        {limb(A2.d, 120, coat)}
        {/* torso: jacket over tee */}
        <path d="M-170,-1460 C-200,-1300 -190,-1050 -170,-880 L170,-880 C190,-1050 200,-1300 170,-1460 Q0,-1520 -170,-1460 Z" fill={coat} stroke={INK} strokeWidth={14} />
        <path d="M60,-1470 L120,-880 L170,-880 C190,-1050 200,-1300 170,-1460 Z" fill={coatS} opacity={0.5} />
        <path d="M40,-1470 L60,-1200 L100,-1460 Z" fill={tee} stroke={INK} strokeWidth={8} />
        {isM || p.bag ? <g><path d="M-120,-1460 L150,-1000" stroke="#3a2a20" strokeWidth={26} /><rect x={110} y={-1030} width={150} height={120} rx={20} fill="#6a4a36" stroke={INK} strokeWidth={10} /></g> : null}
        {limb(L1.d, 150, legs)}{footEl(L1.foot)}
        {limb(A1.d, 120, coat)}
        <circle cx={A1.hand[0]} cy={A1.hand[1]} r={60} fill={skin} stroke={INK} strokeWidth={10} />
        {isN ? <rect x={A1.hand[0] - 45} y={A1.hand[1] - 110} width={90} height={40} rx={8} fill="#121418" stroke="#d8b25a" strokeWidth={6} transform={`rotate(${-((p.reach ?? 0) * 60)} ${A1.hand[0]} ${A1.hand[1]})`} /> : null}
        {/* head: the same profile as the close-ups */}
        <g transform="translate(-10 -1620) scale(1.05)">
          <clipPath id={`wk-${p.id ?? p.who}`}><rect x={-260} y={-300} width={520} height={440} /></clipPath>
          <g clipPath={`url(#wk-${p.id ?? p.who})`}>
            {p.who === "extra" ? (
              <g>
                <path d="M-150,-120 C-160,-220 140,-230 130,-90 L130,60 C80,140 -110,140 -140,60 Z" fill={skin} stroke={INK} strokeWidth={12} />
                <path d="M-160,-60 C-180,-230 140,-250 130,-110 C60,-160 -40,-150 -160,-60 Z" fill={p.tint?.hair ?? "#3a2a1c"} stroke={INK} strokeWidth={10} />
              </g>
            ) : <CelProfile who={p.who} f={p.f} x={0} y={0} s={1} expr={p.expr} id={p.id} />}
          </g>
        </g>
        {p.umbrella ? <g><path d="M200,-1420 L200,-2150" stroke={INK} strokeWidth={14} /><path d="M-280,-2050 Q200,-2500 680,-2050 Z" fill="#2a2a34" stroke={INK} strokeWidth={14} /></g> : null}
      </g>
    </g>
  );
};
