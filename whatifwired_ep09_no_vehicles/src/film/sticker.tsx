// 51 Sticker explainer: die-cut stickers with thick white borders and drop shadows that slap in.
import React from "react";
import { AbsoluteFill } from "remotion";
import { H, W, burst, rnd, slap } from "./common";

export const SC = { ink: "#231613", blue: "#2342E2", yellow: "#FFD23F", mint: "#5BE0BD", teal: "#3CC9A5", pink: "#FF4F7B", rose: "#FF9EC2", orange: "#E8743B", red: "#FF3B5C", cream: "#FFF3B0", green: "#3bb54a", purple: "#8b5cf6", sky: "#7cc8ff", white: "#ffffff", grey: "#9aa3b5", gold: "#f3b724", brown: "#9a5a2a" };

export const StickerDefs: React.FC = () => (
  <defs>
    {/* white die-cut border around any artwork + soft shadow */}
    <filter id="stk" filterUnits="userSpaceOnUse" x={-2200} y={-2600} width={4400} height={5400}>
      <feMorphology in="SourceAlpha" operator="dilate" radius={12} result="d" />
      <feFlood floodColor="#ffffff" result="w" />
      <feComposite in="w" in2="d" operator="in" result="border" />
      <feDropShadow in="border" dx={5} dy={9} stdDeviation={5} floodColor="#0a1660" floodOpacity={0.5} result="bs" />
      <feMerge><feMergeNode in="bs" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    <filter id="st-sh" filterUnits="userSpaceOnUse" x={-2200} y={-2600} width={4400} height={5400}>
      <feDropShadow dx={5} dy={9} stdDeviation={5} floodColor="#0a1660" floodOpacity={0.55} />
    </filter>
    <filter id="st-paper" filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
      <feTurbulence type="fractalNoise" baseFrequency={0.8} numOctaves={3} seed={7} />
      <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.9 -0.32" />
    </filter>
  </defs>
);

export const StickerFrame: React.FC<{ f: number; bg?: string; children: React.ReactNode; zoom?: number; cx?: number; cy?: number }> = ({ f, bg = SC.blue, children, zoom = 1, cx = 540, cy = 860 }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <StickerDefs />
      <g fill="#fff" opacity={0.07}>
        <rect x={70} y={160} width={300} height={170} rx={30} transform="rotate(-12 220 240)" />
        <circle cx={900} cy={1180} r={130} />
        <rect x={40} y={1500} width={260} height={150} rx={75} transform="rotate(8 170 1575)" />
        <circle cx={860} cy={300} r={70} />
      </g>
      <g transform={`translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>{children}</g>
      <rect width={W} height={H} filter="url(#st-paper)" opacity={0.25} />
    </svg>
  </AbsoluteFill>
);

// Wrap any artwork to make it a sticker: white border + shadow; slaps in at t0 (stepped on twos, with a slight wobble).
export const Sticker: React.FC<{ f: number; t0?: number; x: number; y: number; rot?: number; s?: number; children: React.ReactNode; out?: number }> = ({ f, t0 = -100, x, y, rot = 0, s = 1, children, out = 1e9 }) => {
  const sf = Math.floor(f / 2) * 2;
  const a = slap(sf, t0);
  if (!a || f > out + 6) return null;
  const o = f > out ? Math.max(0, 1 - (f - out) / 6) : 1;
  const j = (rnd(Math.floor(sf / 4) + x) - 0.5) * 1.6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot + a.r + j}) scale(${a.s * s * o})`}>
      <g filter="url(#stk)">{children}</g>
    </g>
  );
};

export const WordSticker: React.FC<{ f: number; t0: number; x: number; y: number; rot?: number; text: string; fill?: string; size?: number; out?: number }> = ({ f, t0, x, y, rot = 0, text, fill = SC.yellow, size = 110, out = 1e9 }) => {
  const sf = Math.floor(f / 2) * 2;
  const a = slap(sf, t0);
  if (!a || f > out + 6) return null;
  const o = f > out ? Math.max(0, 1 - (f - out) / 6) : 1;
  return (
    <g filter="url(#st-sh)">
      <g transform={`translate(${x} ${y}) rotate(${rot + a.r}) scale(${a.s * o})`}>
        <text textAnchor="middle" fontFamily="Lilita One" fontSize={size} stroke="#fff" strokeWidth={size * 0.3} strokeLinejoin="round" fill="#fff" y={size * 0.34}>{text}</text>
        <text textAnchor="middle" fontFamily="Lilita One" fontSize={size} stroke={SC.ink} strokeWidth={size * 0.09} strokeLinejoin="round" paintOrder="stroke" fill={fill} y={size * 0.34}>{text}</text>
      </g>
    </g>
  );
};

export const BurstSticker: React.FC<{ f: number; t0: number; x: number; y: number; text: string; fill?: string; size?: number; r?: number; rot?: number; textFill?: string; out?: number }> = ({ f, t0, x, y, text, fill = SC.red, size = 70, r = 140, rot = -10, textFill = SC.cream, out = 1e9 }) => {
  const sf = Math.floor(f / 2) * 2;
  const a = slap(sf, t0);
  if (!a || f > out + 6) return null;
  const o = f > out ? Math.max(0, 1 - (f - out) / 6) : 1;
  return (
    <g filter="url(#st-sh)">
      <g transform={`translate(${x} ${y}) rotate(${rot + a.r}) scale(${a.s * o})`}>
        <path d={burst(r * 0.69, r, 12)} fill="#fff" stroke="#fff" strokeWidth={34} strokeLinejoin="round" />
        <path d={burst(r * 0.69, r, 12)} fill={fill} stroke={SC.ink} strokeWidth={9} strokeLinejoin="round" />
        <text textAnchor="middle" y={size * 0.36} fontFamily="Lilita One" fontSize={size} fill={textFill} stroke={SC.ink} strokeWidth={7} paintOrder="stroke" strokeLinejoin="round">{text}</text>
      </g>
    </g>
  );
};

// ----- sticker icons (draw at origin, roughly 240px wide; outline ink) -----
const ink = { stroke: SC.ink, strokeWidth: 9, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const ICar: React.FC<{ c?: string }> = ({ c = SC.red }) => (
  <g>
    <path d="M-150,20 L-140,-30 Q-120,-50 -80,-55 L-50,-95 Q-20,-110 40,-108 Q85,-105 105,-60 L140,-50 Q160,-40 160,0 L160,20 Z" fill={c} {...ink} />
    <path d="M-40,-90 L-15,-60 H45 L40,-95 Q0,-100 -40,-90 Z M60,-95 L65,-60 H100 Q90,-90 60,-95 Z" fill={SC.sky} {...ink} strokeWidth={6} />
    <circle cx={-90} cy={25} r={32} fill={SC.ink} /><circle cx={-90} cy={25} r={14} fill={SC.grey} />
    <circle cx={100} cy={25} r={32} fill={SC.ink} /><circle cx={100} cy={25} r={14} fill={SC.grey} />
  </g>
);
export const IHouse: React.FC<{ c?: string }> = ({ c = SC.mint }) => (
  <g>
    <rect x={-150} y={-90} width={300} height={170} fill={c} {...ink} />
    <path d="M-180,-80 L0,-200 L180,-80 Z" fill={SC.pink} {...ink} />
    <rect x={-30} y={0} width={60} height={80} fill={SC.brown} {...ink} />
    {[-110, 50].map((x) => <rect key={x} x={x} y={-60} width={60} height={50} fill={SC.sky} {...ink} strokeWidth={6} />)}
    <rect x={-210} y={80} width={420} height={18} rx={9} fill={SC.green} {...ink} strokeWidth={6} />
  </g>
);
export const IWatch: React.FC = () => (
  <g>
    <rect x={-40} y={-150} width={80} height={300} rx={20} fill={SC.brown} {...ink} />
    <circle r={90} fill={SC.gold} {...ink} /><circle r={66} fill={SC.cream} {...ink} strokeWidth={6} />
    <path d="M0,0 V-46 M0,0 L32,18" {...ink} strokeWidth={8} />
  </g>
);
export const IIsland: React.FC = () => (
  <g>
    <ellipse cy={60} rx={200} ry={50} fill={SC.sky} {...ink} />
    <ellipse cy={40} rx={140} ry={36} fill={SC.yellow} {...ink} />
    <path d="M10,40 Q0,-60 30,-130" fill="none" stroke={SC.brown} strokeWidth={22} strokeLinecap="round" />
    <path d="M30,-130 Q-50,-160 -90,-100 M30,-130 Q90,-170 130,-110 M30,-130 Q20,-200 -20,-210 M30,-130 Q100,-120 110,-60" fill="none" stroke={SC.green} strokeWidth={26} strokeLinecap="round" />
  </g>
);
export const ICoin: React.FC<{ r?: number; label?: string }> = ({ r = 70, label = "$" }) => (
  <g>
    <circle r={r} fill={SC.gold} {...ink} /><circle r={r * 0.72} fill="none" stroke={SC.ink} strokeWidth={5} />
    <text y={r * 0.33} textAnchor="middle" fontFamily="Lilita One" fontSize={r} fill={SC.cream} stroke={SC.ink} strokeWidth={5} paintOrder="stroke">{label}</text>
  </g>
);
export const INote: React.FC<{ c?: string; label?: string }> = ({ c = SC.green, label = "$" }) => (
  <g>
    <rect x={-130} y={-62} width={260} height={124} rx={12} fill={c} {...ink} />
    <rect x={-104} y={-40} width={208} height={80} rx={8} fill="none" stroke={SC.ink} strokeWidth={4} opacity={0.6} />
    <circle r={32} fill={SC.cream} stroke={SC.ink} strokeWidth={5} />
    <text y={14} textAnchor="middle" fontFamily="Lilita One" fontSize={42} fill={SC.ink}>{label}</text>
  </g>
);
export const IWallet: React.FC<{ empty?: boolean }> = ({ empty }) => (
  <g>
    <rect x={-130} y={-80} width={260} height={160} rx={22} fill={SC.brown} {...ink} />
    {!empty ? <rect x={-100} y={-110} width={180} height={60} rx={8} fill={SC.green} {...ink} strokeWidth={6} /> : null}
    <rect x={40} y={-30} width={110} height={60} rx={14} fill={SC.orange} {...ink} />
    <circle cx={80} cy={0} r={10} fill={SC.cream} />
    {empty ? <path d="M-60,110 q10,20 0,40 M-20,110 q10,20 0,40" stroke={SC.white} strokeWidth={6} fill="none" opacity={0.8} /> : null}
  </g>
);
export const ITruck: React.FC<{ c?: string }> = ({ c = SC.orange }) => (
  <g>
    <rect x={-190} y={-130} width={250} height={150} rx={8} fill={c} {...ink} />
    <path d="M60,-90 H130 L180,-30 V20 H60 Z" fill={SC.sky} {...ink} />
    <path d="M80,-75 H125 L155,-38 H80 Z" fill={SC.white} {...ink} strokeWidth={5} />
    <circle cx={-120} cy={30} r={34} fill={SC.ink} /><circle cx={-120} cy={30} r={14} fill={SC.grey} />
    <circle cx={120} cy={30} r={34} fill={SC.ink} /><circle cx={120} cy={30} r={14} fill={SC.grey} />
  </g>
);
export const IFactory: React.FC<{ smoke?: number; c?: string }> = ({ smoke = 1, c = SC.grey }) => (
  <g>
    <path d="M-200,80 V-60 L-120,-110 V-60 L-40,-110 V-60 L40,-110 V-60 H200 V80 Z" fill={c} {...ink} />
    <rect x={120} y={-200} width={50} height={150} fill={SC.red} {...ink} />
    {[-150, -70, 10, 90].map((x) => <rect key={x} x={x} y={-20} width={50} height={40} fill={SC.yellow} {...ink} strokeWidth={6} />)}
    {smoke > 0 ? [0, 1, 2].map((i) => <circle key={i} cx={145 + i * 22} cy={-230 - i * 40} r={24 + i * 8} fill={SC.white} stroke={SC.ink} strokeWidth={5} opacity={smoke} />) : null}
  </g>
);
export const IShop: React.FC<{ c?: string; label?: string; empty?: boolean }> = ({ c = SC.pink, label = "SHOP", empty }) => (
  <g>
    <rect x={-190} y={-150} width={380} height={260} fill={SC.cream} {...ink} />
    <path d="M-210,-150 H210 L190,-90 H-190 Z" fill={c} {...ink} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-190 + i * 64},-150 L${-180 + i * 64},-90`} stroke={SC.white} strokeWidth={14} />)}
    <rect x={-150} y={-60} width={180} height={140} fill={SC.sky} {...ink} strokeWidth={6} />
    {!empty ? [[-130, -40], [-80, -40], [-130, 10], [-80, 10]].map(([x, y], i) => <rect key={i} x={x} y={y} width={36} height={36} rx={6} fill={[SC.red, SC.yellow, SC.green, SC.orange][i]} stroke={SC.ink} strokeWidth={4} />) : null}
    <rect x={60} y={-30} width={90} height={140} fill={SC.brown} {...ink} />
    <text y={-108} textAnchor="middle" fontFamily="Lilita One" fontSize={44} fill={SC.white} stroke={SC.ink} strokeWidth={5} paintOrder="stroke">{label}</text>
  </g>
);
export const IWheat: React.FC = () => (
  <g>
    {[-60, 0, 60].map((x, i) => (
      <g key={i} transform={`translate(${x} 0) rotate(${(i - 1) * 12})`}>
        <path d="M0,100 V-60" stroke={SC.green} strokeWidth={10} />
        {[-50, -20, 10, 40].map((y) => <ellipse key={y} cx={0} cy={y - 40} rx={18} ry={28} fill={SC.gold} {...ink} strokeWidth={5} />)}
      </g>
    ))}
  </g>
);
export const IFuel: React.FC = () => (
  <g>
    <rect x={-80} y={-130} width={140} height={250} rx={14} fill={SC.red} {...ink} />
    <rect x={-56} y={-100} width={92} height={70} rx={8} fill={SC.cream} {...ink} strokeWidth={6} />
    <path d="M60,-60 H100 V60 Q100,90 70,90" fill="none" stroke={SC.ink} strokeWidth={12} />
    <text x={-10} y={-50} textAnchor="middle" fontFamily="Lilita One" fontSize={44} fill={SC.ink}>$$$</text>
  </g>
);
