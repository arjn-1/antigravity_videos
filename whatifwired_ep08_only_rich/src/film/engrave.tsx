// 29 Engraving: banknote vignettes — tone carried by fine parallel lines, rope borders, guilloche rosettes.
// Here printed in gold on near-black for the "premium money" close-ups.
import React from "react";
import { AbsoluteFill } from "remotion";
import { H, W } from "./common";

export const EG = { bg: "#0d0b07", gold: "#d9b25a", goldL: "#f3dc9a", goldD: "#8a6a2a", green: "#123830", paper: "#e9ecd9" };

export const rope = (x0: number, y0: number, x1: number, y1: number, amp: number, strands: number, waves: number, steps = 400) => {
  const len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len;
  let d = "";
  for (let s = 0; s < strands; s++) {
    const ph = (s / strands) * Math.PI * 2;
    for (let k = 0; k <= steps; k++) {
      const t = k / steps, off = Math.sin(t * waves * Math.PI * 2 + ph) * amp;
      d += `${k ? "L" : "M"}${(x0 + ux * len * t - uy * off).toFixed(1)},${(y0 + uy * len * t + ux * off).toFixed(1)} `;
    }
  }
  return d;
};
export const rosette = (cx: number, cy: number, r0: number, a: number, petals: number, strands: number, steps = 360, ph0 = 0) => {
  let d = "";
  for (let s = 0; s < strands; s++) {
    const ph = (s / strands) * Math.PI * 2 + ph0;
    for (let k = 0; k <= steps; k++) {
      const th = (k / steps) * Math.PI * 2, r = r0 + a * Math.sin(th * petals + ph);
      d += `${k ? "L" : "M"}${(cx + Math.cos(th) * r).toFixed(1)},${(cy + Math.sin(th) * r).toFixed(1)} `;
    }
  }
  return d;
};
const cache = new Map<string, string>();
const memo = (k: string, fn: () => string) => { if (!cache.has(k)) cache.set(k, fn()); return cache.get(k)!; };

export const EngraveDefs: React.FC<{ c?: string }> = ({ c = EG.gold }) => (
  <defs>
    {[1, 2, 3.2, 4.6].map((w, i) => (
      <pattern key={i} id={`eh${i}`} width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
        <rect width={9} height={9} fill="none" /><path d="M0,4.5 H9" stroke={c} strokeWidth={w} />
      </pattern>
    ))}
    <pattern id="ehx" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0,5 H10 M5,0 V10" stroke={c} strokeWidth={1.6} /></pattern>
    <radialGradient id="eg-vig" cx="50%" cy="46%" r="70%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.8} /></radialGradient>
    <radialGradient id="eg-shine" cx="40%" cy="30%" r="60%"><stop offset="0" stopColor={EG.goldL} stopOpacity={0.18} /><stop offset="1" stopColor={EG.goldL} stopOpacity={0} /></radialGradient>
  </defs>
);

// full-screen engraving stage with a guilloche underprint and a rope-bordered frame
export const EngraveFrame: React.FC<{ f: number; children: React.ReactNode; zoom?: number; cx?: number; cy?: number; frame?: boolean; spin?: number }> = ({ f, children, zoom = 1, cx = 540, cy = 860, frame = true, spin = 0 }) => {
  const under = memo("under", () => rosette(540, 860, 430, 110, 16, 14));
  const ropes = memo("ropes", () => [rope(60, 70, 1020, 70, 14, 5, 48), rope(60, 1650, 1020, 1650, 14, 5, 48), rope(60, 70, 60, 1650, 14, 5, 80), rope(1020, 70, 1020, 1650, 14, 5, 80)].join(""));
  const corners = memo("corners", () => [[60, 70], [1020, 70], [60, 1650], [1020, 1650]].map(([x, y]) => rosette(x, y, 28, 16, 9, 8, 240)).join(""));
  return (
    <AbsoluteFill style={{ background: EG.bg }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <EngraveDefs />
        <g transform={`rotate(${spin} 540 860)`}><path d={under} fill="none" stroke={EG.goldD} strokeWidth={1.4} opacity={0.55} /></g>
        <g transform={`translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>{children}</g>
        {frame ? <g>
          <path d={ropes} fill="none" stroke={EG.gold} strokeWidth={1.3} opacity={0.85} />
          {[[60, 70], [1020, 70], [60, 1650], [1020, 1650]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={46} fill={EG.bg} stroke={EG.gold} strokeWidth={2.5} />)}
          <path d={corners} fill="none" stroke={EG.gold} strokeWidth={1.2} />
        </g> : null}
        <rect width={W} height={H} fill="url(#eg-shine)" />
        <rect width={W} height={H} fill="url(#eg-vig)" />
      </svg>
    </AbsoluteFill>
  );
};

// A fictional engraved banknote (no real currency): "FICTIONAL RESERVE NOTE". Origin = centre, ~760x380.
export const Banknote: React.FC<{ value?: string; fade?: number; serial?: string }> = ({ value = "100", fade = 0, serial = "WW 000427 A" }) => {
  const g = EG.gold;
  const oval = memo("oval", () => rosette(0, 0, 120, 22, 12, 10, 300));
  const border = memo("nb", () => [rope(-360, -170, 360, -170, 8, 4, 40), rope(-360, 170, 360, 170, 8, 4, 40), rope(-360, -170, -360, 170, 8, 4, 18), rope(360, -170, 360, 170, 8, 4, 18)].join(""));
  const cornerRos = memo("ncr", () => [[-300, -110], [300, -110], [-300, 110], [300, 110]].map(([x, y]) => rosette(x, y, 36, 12, 8, 6, 200)).join(""));
  return (
    <g opacity={1 - fade * 0.85}>
      <rect x={-380} y={-190} width={760} height={380} rx={14} fill="#16120a" stroke={g} strokeWidth={3} />
      <rect x={-380} y={-190} width={760} height={380} rx={14} fill="url(#eh0)" opacity={0.35} />
      <path d={border} fill="none" stroke={g} strokeWidth={1.2} />
      <path d={cornerRos} fill="none" stroke={g} strokeWidth={1.2} />
      <ellipse cx={0} cy={0} rx={150} ry={140} fill="#16120a" />
      <path d={oval} fill="none" stroke={g} strokeWidth={1.2} />
      {/* an engraved globe in the centre oval: tone by line weight */}
      <circle r={92} fill="url(#eh1)" stroke={g} strokeWidth={3} />
      <path d="M-60,-40 Q-20,-70 20,-46 Q40,-10 10,10 Q-30,20 -50,0 Z M20,30 Q50,20 66,46 Q40,70 16,60 Z" fill="url(#eh3)" stroke={g} strokeWidth={2.4} />
      <ellipse rx={92} ry={30} fill="none" stroke={g} strokeWidth={1.5} /><ellipse rx={30} ry={92} fill="none" stroke={g} strokeWidth={1.5} />
      <text x={0} y={-140} textAnchor="middle" fontFamily="Gloock" fontSize={29} letterSpacing={5} fill={g}>FICTIONAL RESERVE NOTE</text>
      <text x={-300} y={-90} textAnchor="middle" fontFamily="Gloock" fontSize={56} fill={EG.goldL}>{value}</text>
      <text x={300} y={130} textAnchor="middle" fontFamily="Gloock" fontSize={56} fill={EG.goldL}>{value}</text>
      <text x={200} y={-110} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={20} fill={g}>{serial}</text>
      <text x={0} y={160} textAnchor="middle" fontFamily="Gloock" fontSize={22} letterSpacing={6} fill={g}>FICTIONAL · FOR STORY ONLY</text>
    </g>
  );
};

// An engraved coin (fictional). Origin = centre.
export const EngCoin: React.FC<{ r?: number; rot?: number; label?: string }> = ({ r = 150, rot = 0, label = "1" }) => {
  const ros = memo(`coin${r}`, () => rosette(0, 0, r * 0.62, r * 0.08, 18, 6, 300));
  return (
    <g transform={`rotate(${rot})`}>
      <circle r={r} fill="#1a150b" stroke={EG.gold} strokeWidth={6} />
      {Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * Math.PI * 2; return <path key={i} d={`M${Math.cos(a) * r * 0.9},${Math.sin(a) * r * 0.9} L${Math.cos(a) * r},${Math.sin(a) * r}`} stroke={EG.gold} strokeWidth={2} />; })}
      <circle r={r * 0.86} fill="url(#eh0)" stroke={EG.gold} strokeWidth={2} />
      <path d={ros} fill="none" stroke={EG.gold} strokeWidth={1.2} />
      <circle r={r * 0.42} fill="#1a150b" stroke={EG.gold} strokeWidth={2.5} />
      <text y={r * 0.17} textAnchor="middle" fontFamily="Gloock" fontSize={r * 0.5} fill={EG.goldL}>{label}</text>
    </g>
  );
};
