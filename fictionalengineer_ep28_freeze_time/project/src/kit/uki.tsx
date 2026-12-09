// Style 33 Ukiyo-e, adapted from animation-styles/src/styles/print-and-abstract/craft.tsx:
// bokashi (graded) sky printed from the top block, sumi keylines wobbling slightly per print
// (re-seeded every 3 frames), flat colour fields, carved repeat patterns (seigaiha waves),
// mist bands with squared curls, and baren grain + paper fibre over the top.
import React from "react";
import { H, W, full } from "./common";

export const UK = { sumi: "#1d1a17", indigo: "#20406b", deep: "#172f52", ver: "#c6452c", rose: "#e7a79a", ochre: "#d7ad63", cream: "#efe2c5", iron: "#34383c", tan: "#b9824a", sage: "#71906f", pine: "#2f4a3c", sky: "#8fa8b4", snow: "#f6efe0" };
export const ink = { fill: "none", stroke: UK.sumi, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const UK_MIST = [
  "M-20,560 H250 q22,0 22,-22 q0,-22 22,-22 H520 q24,0 24,24 q0,24 -24,24 H440 q-22,0 -22,22 q0,22 22,22 H-20 Z",
  "M1100,380 H820 q-22,0 -22,22 q0,22 -22,22 H640 q-24,0 -24,24 q0,24 24,24 H820 q22,0 22,22 q0,22 22,22 H1100 Z",
  "M-20,760 H150 q20,0 20,-20 q0,-20 20,-20 H330 q22,0 22,22 q0,22 -22,22 H250 q-20,0 -20,20 q0,20 20,20 H-20 Z",
  "M1100,720 H900 q-20,0 -20,20 q0,20 -20,20 H770 q-22,0 -22,22 q0,22 22,22 H1100 Z",
];

export const UkiDefs: React.FC<{ f: number }> = ({ f }) => {
  const seed = (Math.floor(f / 3) % 3) + 1;
  return (
    <>
      <linearGradient id="uk-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={UK.deep} />
        <stop offset="0.16" stopColor={UK.indigo} />
        <stop offset="0.36" stopColor="#8fa8b4" stopOpacity={0.55} />
        <stop offset="0.52" stopColor={UK.cream} stopOpacity={0} />
      </linearGradient>
      <linearGradient id="uk-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={UK.rose} stopOpacity={0} />
        <stop offset="1" stopColor={UK.rose} stopOpacity={0.85} />
      </linearGradient>
      <linearGradient id="uk-mtn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={UK.indigo} />
        <stop offset="1" stopColor="#8fa8b4" />
      </linearGradient>
      <linearGradient id="uk-hill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4f6e55" />
        <stop offset="1" stopColor="#8aa878" />
      </linearGradient>
      <pattern id="uk-sei" width={92} height={46} patternUnits="userSpaceOnUse">
        <rect width={92} height={46} fill={UK.indigo} />
        {[[0, 46], [92, 46], [46, 23], [0, 0], [92, 0]].map(([cx, cy], i) => (
          <g key={i} fill={UK.indigo} stroke={UK.cream} strokeWidth={2.6}>
            <circle cx={cx} cy={cy} r={46} /><circle cx={cx} cy={cy} r={33} /><circle cx={cx} cy={cy} r={20} /><circle cx={cx} cy={cy} r={8} />
          </g>
        ))}
      </pattern>
      <pattern id="uk-asa" width={60} height={104} patternUnits="userSpaceOnUse">
        <rect width={60} height={104} fill={UK.ochre} />
        <path d="M0,0 L60,104 M60,0 L0,104 M30,0 V104 M0,52 H60 M0,0 L30,52 L60,0 M0,104 L30,52 L60,104" stroke={UK.sumi} strokeWidth={2.2} fill="none" />
      </pattern>
      <filter id="uk-grain" {...full}>
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.16" numOctaves={3} seed={11} />
        <feColorMatrix values="0 0 0 0 0.16  0 0 0 0 0.11  0 0 0 0 0.07  0 0 0 1.2 -0.5" />
      </filter>
      <filter id="uk-paper" {...full}>
        <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={3} seed={3} />
        <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0 0.14  0 0 0 0.7 -0.3" />
      </filter>
      <filter id="uk-line" {...full}>
        <feTurbulence type="fractalNoise" baseFrequency={0.018} numOctaves={2} seed={seed} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={3.5} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="uk-lineO" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency={0.03} numOctaves={2} seed={seed} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={3} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </>
  );
};

export const UkiPrint: React.FC = () => (
  <>
    <rect width={W} height={H} filter="url(#uk-grain)" opacity={0.55} style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} filter="url(#uk-paper)" opacity={0.5} />
  </>
);

// A stylised mountain with a snow cap and sumi keyline.
export const Mountain: React.FC<{ x: number; y: number; w: number; h: number; snow?: boolean; fill?: string }> = ({ x, y, w, h, snow = true, fill = "url(#uk-mtn)" }) => {
  const d = `M${x - w / 2},${y} C${x - w * 0.3},${y - h * 0.4} ${x - w * 0.12},${y - h * 0.9} ${x - w * 0.06},${y - h} L${x + w * 0.06},${y - h} C${x + w * 0.12},${y - h * 0.9} ${x + w * 0.3},${y - h * 0.4} ${x + w / 2},${y} Z`;
  const sd = `M${x - w * 0.06},${y - h} L${x + w * 0.06},${y - h} C${x + w * 0.1},${y - h * 0.9} ${x + w * 0.14},${y - h * 0.76} ${x + w * 0.17},${y - h * 0.66} L${x + w * 0.1},${y - h * 0.72} L${x + w * 0.05},${y - h * 0.62} L${x - w * 0.02},${y - h * 0.74} L${x - w * 0.08},${y - h * 0.64} L${x - w * 0.17},${y - h * 0.66} C${x - w * 0.14},${y - h * 0.76} ${x - w * 0.1},${y - h * 0.9} ${x - w * 0.06},${y - h} Z`;
  return (
    <g>
      <path d={d} fill={fill} />
      {snow ? <path d={sd} fill={UK.snow} /> : null}
      <path d={d} {...ink} strokeWidth={3} />
      {snow ? <path d={sd} {...ink} strokeWidth={2.2} /> : null}
    </g>
  );
};

// Curling wave crest (claw-like foam), for seas and rivers.
export const WaveCrest: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-160,40 C-120,-40 -40,-110 40,-100 C100,-92 120,-50 96,-26 C80,-10 56,-20 60,-40 C40,-30 20,-10 0,40 Z" fill={UK.indigo} stroke={UK.sumi} strokeWidth={3} />
    <path d="M40,-100 C100,-92 120,-50 96,-26 C80,-10 56,-20 60,-40 C70,-60 60,-80 40,-82 Z" fill={UK.cream} stroke={UK.sumi} strokeWidth={2.5} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${60 + i * 12},${-96 + i * 6} q10,-14 18,-4`} fill="none" stroke={UK.sumi} strokeWidth={2.5} />)}
  </g>
);

// A small thatched house (village).
export const House: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50,0 V-50 H50 V0 Z" fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
    <path d="M-14,0 V-30 H14 V0 Z" fill={lit ? "#f2c45a" : UK.tan} opacity={1} stroke={UK.sumi} strokeWidth={2.5} />
    <path d="M-66,-46 L0,-100 L66,-46 Z" fill={UK.tan} stroke={UK.sumi} strokeWidth={3} />
    <path d="M-40,-62 L-26,-56 M-20,-78 L-6,-70 M10,-84 L22,-74 M30,-68 L44,-60" stroke={UK.sumi} strokeWidth={2} />
  </g>
);
