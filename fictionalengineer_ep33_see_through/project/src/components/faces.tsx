// Ep.33 character faces for close-ups: Ethan and Maya, semi-realistic painted SVG portraits with a fixed
// structure (same face every shot), eight expressions that blend smoothly, natural blinking, eye movement,
// breathing, and Ethan's blue-white eye glow when the ability is on.
// Local coords: face centre (0,0), eyes at y ≈ −30, chin at y ≈ 205. Place with x, y and scale s.
import React from "react";

export type Expr = "neutral" | "excited" | "surprise" | "fear" | "confused" | "shock" | "serious" | "exhausted";
type EP = { bIn: number; bOut: number; bTilt: number; lidU: number; lidL: number; mW: number; mOpen: number; mCurve: number; jaw: number; squint: number };
const E: Record<Expr, EP> = {
  neutral:   { bIn: 0, bOut: 0, bTilt: 0, lidU: 0.82, lidL: 0.1, mW: 1, mOpen: 0, mCurve: 0.15, jaw: 0, squint: 0 },
  excited:   { bIn: -8, bOut: -10, bTilt: 0, lidU: 0.95, lidL: 0.2, mW: 1.22, mOpen: 0.5, mCurve: 1, jaw: 6, squint: 0.2 },
  surprise:  { bIn: -24, bOut: -20, bTilt: 0, lidU: 1.12, lidL: 0, mW: 0.85, mOpen: 0.7, mCurve: 0, jaw: 14, squint: 0 },
  fear:      { bIn: -22, bOut: -4, bTilt: 10, lidU: 1.1, lidL: 0.05, mW: 1.05, mOpen: 0.45, mCurve: -0.5, jaw: 8, squint: 0 },
  confused:  { bIn: 6, bOut: -10, bTilt: -6, lidU: 0.8, lidL: 0.2, mW: 0.92, mOpen: 0.05, mCurve: -0.25, jaw: 0, squint: 0.15 },
  shock:     { bIn: -30, bOut: -26, bTilt: 4, lidU: 1.2, lidL: 0, mW: 0.9, mOpen: 1, mCurve: -0.2, jaw: 22, squint: 0 },
  serious:   { bIn: 8, bOut: 2, bTilt: -8, lidU: 0.72, lidL: 0.25, mW: 0.95, mOpen: 0, mCurve: -0.1, jaw: 0, squint: 0.3 },
  exhausted: { bIn: -8, bOut: 8, bTilt: 12, lidU: 0.5, lidL: 0.15, mW: 0.95, mOpen: 0.12, mCurve: -0.45, jaw: 4, squint: 0 },
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mixE = (a: EP, b: EP, t: number): EP => Object.fromEntries(Object.keys(a).map((k) => [k, lerp((a as any)[k], (b as any)[k], t)])) as EP;

export const LOOK = {
  ethan: { skin: "#b9805c", skinD: "#8e5a3c", skinL: "#d9a483", hair: "#3a2416", hairL: "#5b3a24", iris: "#7a5a2c", irisIn: "#9a8a3e", brow: "#2e1c10", lip: "#a8644e", jacket: "#1d2a44", jacketL: "#2c3d5e", tee: "#3a3d42" },
  maya: { skin: "#c48e6a", skinD: "#9a6646", skinL: "#e2b493", hair: "#21150e", hairL: "#3b261a", iris: "#3e2414", irisIn: "#5e3a20", brow: "#1e130c", lip: "#b0605a", jacket: "#d8c4a4", jacketL: "#eadbc0", tee: "#f4f1ec" },
};

// Natural blinking: a quick close/open every 3–5 s, deterministic per character.
export const blinkAt = (f: number, seed = 0) => {
  const period = 96 + (seed % 3) * 21;
  const p = (f + seed * 37) % period;
  return p < 3 ? p / 3 : p < 7 ? 1 - (p - 3) / 4 : 0;
};

type Props = {
  who: "ethan" | "maya"; f: number; x: number; y: number; s?: number;
  expr?: Expr; expr2?: Expr; mix?: number; // blend expr → expr2
  look?: [number, number]; // iris offset, −1..1
  glow?: number; // ethan's eye glow 0..1
  blink?: number; // override blink (0 open … 1 shut), e.g. eyes closed
  turn?: number; // −1..1 small head turn (3/4 view)
  tilt?: number; // head tilt degrees
  talk?: number; // mouth movement amount (characters don't speak here, kept for Maya's question)
  id?: string;
};

export const FaceCU: React.FC<Props> = (p) => {
  const L = LOOK[p.who];
  const id = p.id ?? `fc-${p.who}`;
  const ex = mixE(E[p.expr ?? "neutral"], E[p.expr2 ?? p.expr ?? "neutral"], p.mix ?? 0);
  const bl = Math.max(p.blink ?? 0, blinkAt(p.f, p.who === "ethan" ? 1 : 2));
  const turn = p.turn ?? 0;
  const tx = turn * 26; // features shift toward the turn
  const breathe = Math.sin(p.f * 0.09) * 2.2;
  const lx = (p.look?.[0] ?? 0) * 9, ly = (p.look?.[1] ?? 0) * 6;
  const glow = p.glow ?? 0;
  const open = Math.max(0, ex.lidU * (1 - bl));
  const isE = p.who === "ethan";
  const talk = p.talk ? Math.max(0, Math.sin(p.f * 0.9)) * p.talk : 0;
  const mOpen = Math.min(1.2, ex.mOpen + talk * 0.4);
  // --- eye
  const eye = (cx: number, side: number) => {
    const w = 46, hgt = 20 * Math.max(0.05, open);
    const cy = -30;
    const top = cy - hgt, bot = cy + 14 - ex.lidL * 6 - ex.squint * 5;
    const almond = `M${cx - w},${cy + 2} Q${cx - w * 0.3},${top - 6} ${cx + w * 0.15},${top} Q${cx + w * 0.75},${top + 2} ${cx + w},${cy + 1} Q${cx + w * 0.5},${bot + 6} ${cx - w * 0.05},${bot + 4} Q${cx - w * 0.6},${bot + 2} ${cx - w},${cy + 2} Z`;
    const ir = 17;
    const icx = cx + lx + side * 1.5 + tx * 0.25, icy = cy + 1 + ly;
    return (
      <g key={side}>
        <clipPath id={`${id}-eye${side}`}><path d={almond} /></clipPath>
        <path d={almond} fill="#f1e8e2" />
        <g clipPath={`url(#${id}-eye${side})`}>
          <ellipse cx={cx} cy={cy - 6} rx={w} ry={12} fill="#000" opacity={0.18} />
          <circle cx={icx} cy={icy} r={ir} fill={`url(#${id}-iris)`} />
          <circle cx={icx} cy={icy} r={ir} fill="none" stroke="#1a0f08" strokeWidth={2.4} opacity={0.7} />
          <circle cx={icx} cy={icy} r={6.5 - glow * 1.5} fill="#0a0604" />
          {glow > 0 ? <circle cx={icx} cy={icy} r={ir} fill="#bfeaff" opacity={glow * 0.75} /> : null}
          <circle cx={icx - 6} cy={icy - 6} r={4} fill="#fff" opacity={0.9} />
          <circle cx={icx + 5} cy={icy + 5} r={1.8} fill="#fff" opacity={0.6} />
        </g>
        {/* upper lid: lash line + crease */}
        <path d={`M${cx - w},${cy + 2} Q${cx - w * 0.3},${top - 6} ${cx + w * 0.15},${top} Q${cx + w * 0.75},${top + 2} ${cx + w},${cy + 1}`} fill="none" stroke="#1e120b" strokeWidth={isE ? 4 : 5.5} strokeLinecap="round" />
        <path d={`M${cx - w * 0.6},${top - 8 - open * 3} Q${cx},${top - 16 - open * 4} ${cx + w * 0.65},${top - 7 - open * 3}`} fill="none" stroke={L.skinD} strokeWidth={2} opacity={0.3} strokeLinecap="round" />
        <path d={`M${cx - w * 0.85},${bot + 1} Q${cx},${bot + 9} ${cx + w * 0.8},${cy + 4}`} fill="none" stroke={L.skinD} strokeWidth={1.8} opacity={0.5} />
        {!isE ? <path d={`M${cx + side * w * 0.8},${top + 2} l${side * 9},-4`} stroke="#1e120b" strokeWidth={3} strokeLinecap="round" opacity={0.8} /> : null}
        {/* closed lid skin when blinking */}
        {open < 0.2 ? <path d={`M${cx - w},${cy + 2} Q${cx},${cy + 10} ${cx + w},${cy + 1}`} fill="none" stroke="#1e120b" strokeWidth={3.5} strokeLinecap="round" /> : null}
        {/* under-eye tiredness */}
        <path d={`M${cx - w * 0.7},${bot + 14} Q${cx},${bot + 24} ${cx + w * 0.7},${bot + 12}`} fill="none" stroke="#5a3324" strokeWidth={5} opacity={p.expr === "exhausted" || p.expr2 === "exhausted" ? 0.25 * (p.expr2 === "exhausted" ? (p.mix ?? 0) : 1) : 0.06} strokeLinecap="round" />
      </g>
    );
  };
  const brow = (cx: number, side: number) => {
    const yIn = -78 + ex.bIn * 1.4 - ex.squint * 4, yOut = -84 + ex.bOut * 1.3;
    const inner = cx - side * 48, outer = cx + side * 50;
    const mid = (yIn + yOut) / 2 - 10 + ex.bTilt * 0.3;
    return (
      <path key={side} d={`M${inner},${yIn + 4} Q${cx},${mid - 4} ${outer},${yOut + 6} Q${cx},${mid + 6} ${inner},${yIn + 12} Z`}
        fill={L.brow} stroke={L.brow} strokeWidth={isE ? 5 : 3} strokeLinejoin="round" opacity={isE ? 0.95 : 0.9} />
    );
  };
  const mW = 58 * ex.mW, my = 118 + ex.jaw * 0.3, curve = ex.mCurve * 12;
  const open2 = mOpen * 26;
  const mouthTop = `M${-mW + tx},${my - curve * 0.4} Q${-mW * 0.4 + tx},${my - 9 - open2 * 0.2} ${tx},${my - 6 - open2 * 0.25} Q${mW * 0.4 + tx},${my - 9 - open2 * 0.2} ${mW + tx},${my - curve * 0.4}`;
  const mouthBot = `Q${mW * 0.5 + tx},${my + 12 + open2 + curve * 0.4} ${tx},${my + 14 + open2 + curve * 0.6} Q${-mW * 0.5 + tx},${my + 12 + open2 + curve * 0.4} ${-mW + tx},${my - curve * 0.4}`;
  const jaw = ex.jaw * 0.6 + talk * 4;
  const head = isE
    ? `M-150,-120 C-158,-20 -150,60 -128,120 C-104,180 -50,${215 + jaw} 0,${218 + jaw} C50,${215 + jaw} 104,180 128,120 C150,60 158,-20 150,-120 C140,-220 -140,-220 -150,-120 Z`
    : `M-140,-120 C-150,-20 -142,60 -120,118 C-96,176 -46,${206 + jaw} 0,${208 + jaw} C46,${206 + jaw} 96,176 120,118 C142,60 150,-20 140,-120 C130,-215 -130,-215 -140,-120 Z`;
  return (
    <g transform={`translate(${p.x} ${p.y + breathe}) scale(${p.s ?? 1}) rotate(${p.tilt ?? 0})`}>
      <defs>
        <radialGradient id={`${id}-skin`} cx={0.42 + turn * 0.08} cy={0.38} r={0.75}>
          <stop offset={0} stopColor={L.skinL} /><stop offset={0.55} stopColor={L.skin} /><stop offset={1} stopColor={L.skinD} />
        </radialGradient>
        <radialGradient id={`${id}-iris`} cx={0.45} cy={0.42} r={0.6}>
          <stop offset={0} stopColor={L.irisIn} /><stop offset={0.55} stopColor={L.iris} /><stop offset={1} stopColor="#1e1208" />
        </radialGradient>
        <radialGradient id={`${id}-glow`}><stop offset={0} stopColor="#e8f8ff" stopOpacity={0.9} /><stop offset={0.4} stopColor="#7fd4ff" stopOpacity={0.45} /><stop offset={1} stopColor="#3aa0ff" stopOpacity={0} /></radialGradient>
        <filter id={`${id}-stub`} x={-200} y={-200} width={400} height={500} filterUnits="userSpaceOnUse">
          <feTurbulence type="fractalNoise" baseFrequency={1.3} numOctaves={1} seed={4} result="n" />
          <feColorMatrix in="n" values="0 0 0 0 0.16  0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 2.2 -1.05" result="d" />
          <feComposite in="d" in2="SourceGraphic" operator="in" />
        </filter>
        <clipPath id={`${id}-head`}><path d={head} /></clipPath>
        <linearGradient id={`${id}-shade`} x1={0} y1={0} x2={1} y2={0}>
          <stop offset={0} stopColor="#000" stopOpacity={0.28 - turn * 0.15} /><stop offset={0.3} stopColor="#000" stopOpacity={0} />
          <stop offset={0.7} stopColor="#000" stopOpacity={0} /><stop offset={1} stopColor="#000" stopOpacity={0.28 + turn * 0.15} />
        </linearGradient>
      </defs>
      {/* hair behind (Maya's shoulder-length waves) */}
      {!isE ? <path d="M-170,-120 C-200,0 -180,80 -205,160 C-225,220 -190,260 -210,300 C-180,318 -160,296 -140,320 C-120,296 -134,250 -126,200 L126,200 C134,250 120,296 140,320 C160,296 180,318 210,300 C190,260 225,220 205,160 C180,80 200,0 170,-120 Z" fill={L.hair} /> : null}
      {/* neck + clothes */}
      <path d={`M-70,150 L-78,300 L78,300 L70,150 Z`} fill={L.skinD} />
      <path d={`M-70,190 Q0,240 70,190 L76,300 L-76,300 Z`} fill="#000" opacity={0.18} />
      <path d={`M-330,520 C-320,360 -200,300 -96,280 Q0,300 96,280 C200,300 320,360 330,520 Z`} fill={L.tee} />
      <path d={`M-330,520 C-320,360 -220,296 -120,276 L-60,330 L-96,520 Z`} fill={L.jacket} />
      <path d={`M330,520 C320,360 220,296 120,276 L60,330 L96,520 Z`} fill={L.jacket} />
      <path d={`M-120,276 L-60,330 L-84,360 L-140,300 Z`} fill={L.jacketL} />
      <path d={`M120,276 L60,330 L84,360 L140,300 Z`} fill={L.jacketL} />
      {/* ears */}
      <ellipse cx={-152 + tx * 0.3} cy={0} rx={22} ry={38} fill={L.skin} />
      <ellipse cx={152 + tx * 0.3} cy={0} rx={22} ry={38} fill={L.skin} />
      {/* head */}
      <path d={head} fill={`url(#${id}-skin)`} />
      <g clipPath={`url(#${id}-head)`}>
        <rect x={-170} y={-260} width={340} height={500} fill={`url(#${id}-shade)`} />
        <ellipse cx={-80 + tx} cy={50} rx={44} ry={26} fill="#d06a5a" opacity={isE ? 0.08 : 0.16} />
        <ellipse cx={80 + tx} cy={50} rx={44} ry={26} fill="#d06a5a" opacity={isE ? 0.08 : 0.16} />
        {isE ? <path d={`M-130,90 C-110,170 -50,${215 + jaw} 0,${218 + jaw} C50,${215 + jaw} 110,170 130,90 C100,140 60,150 0,${150 + jaw * 0.5} C-60,150 -100,140 -130,90 Z M${-60 + tx},${82} Q${tx},${70} ${60 + tx},82 L${60 + tx},96 Q${tx},88 ${-60 + tx},96 Z`} fill={L.skinD} filter={`url(#${id}-stub)`} opacity={0.9} /> : null}
        <path d={`M-120,150 C-80,${205 + jaw} 80,${205 + jaw} 120,150`} fill="none" stroke="#000" strokeWidth={14} opacity={0.08} />
      </g>
      {/* eyes, brows */}
      {eye(-66 + tx, -1)}{eye(66 + tx, 1)}
      {brow(-66 + tx, -1)}{brow(66 + tx, 1)}
      {/* nose */}
      <path d={`M${-8 + tx * 1.3},-30 C${-14 + tx * 1.3},10 ${-26 + tx * 1.4},40 ${-30 + tx * 1.4},58 C${-22 + tx * 1.4},72 ${22 + tx * 1.4},72 ${30 + tx * 1.4},58`} fill="none" stroke={L.skinD} strokeWidth={3.2} opacity={0.6} strokeLinecap="round" />
      <ellipse cx={-14 + tx * 1.4} cy={64} rx={7} ry={4} fill="#4a2a1c" opacity={0.6} />
      <ellipse cx={14 + tx * 1.4} cy={64} rx={7} ry={4} fill="#4a2a1c" opacity={0.6} />
      <ellipse cx={6 + tx * 1.35} cy={36} rx={8} ry={18} fill={L.skinL} opacity={0.35} />
      {/* mouth */}
      {mOpen > 0.06 ? <path d={`${mouthTop} ${mouthBot} Z`} fill="#3a1410" /> : null}
      {mOpen > 0.3 ? <path d={`M${-mW * 0.6 + tx},${my - 4} Q${tx},${my - 1} ${mW * 0.6 + tx},${my - 4} L${mW * 0.55 + tx},${my + 4} Q${tx},${my + 7} ${-mW * 0.55 + tx},${my + 4} Z`} fill="#f4ece4" opacity={0.85} /> : null}
      <path d={mouthTop} fill="none" stroke={L.lip} strokeWidth={8} strokeLinecap="round" opacity={0.95} />
      <path d={`M${-mW * 0.75 + tx},${my + 6 + open2 * 0.9} Q${tx},${my + 18 + open2 + curve * 0.5} ${mW * 0.75 + tx},${my + 6 + open2 * 0.9}`} fill="none" stroke={L.lip} strokeWidth={isE ? 9 : 12} strokeLinecap="round" opacity={0.85} />
      <path d={`M${-mW + tx},${my - curve * 0.4} l${-6},${-curve * 0.5}`} stroke={L.skinD} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
      <path d={`M${mW + tx},${my - curve * 0.4} l${6},${-curve * 0.5}`} stroke={L.skinD} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
      {/* hair front */}
      {isE ? (
        <g>
          <path d="M-158,-90 C-170,-200 -90,-262 10,-258 C110,-262 176,-196 160,-86 C150,-120 130,-150 112,-160 C120,-130 110,-110 96,-104 C90,-140 60,-168 20,-170 C34,-150 30,-128 18,-118 C0,-150 -40,-170 -80,-160 C-60,-140 -66,-116 -76,-104 C-96,-130 -120,-140 -136,-136 C-140,-116 -148,-100 -158,-90 Z" fill={L.hair} />
          <path d="M-90,-220 C-40,-240 40,-238 90,-214 M-60,-190 C-20,-206 30,-206 70,-190 M-120,-170 C-110,-190 -96,-200 -80,-206" fill="none" stroke={L.hairL} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
          <path d="M18,-118 C14,-108 6,-102 -4,-99 M-76,-104 C-80,-98 -86,-94 -94,-92" fill="none" stroke={L.hair} strokeWidth={8} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M-150,-80 C-170,-200 -80,-258 10,-252 C110,-256 170,-190 152,-76 C140,-130 100,-178 40,-186 C60,-160 40,-140 16,-132 C-20,-176 -100,-170 -150,-80 Z" fill={L.hair} />
          <path d="M-150,-80 C-168,-10 -150,40 -170,100 C-186,150 -160,190 -180,240 C-150,230 -150,200 -140,170 C-128,130 -150,90 -140,40 C-134,0 -140,-40 -150,-80 Z M152,-76 C170,-10 152,40 172,100 C188,150 162,190 182,240 C152,230 152,200 142,170 C130,130 152,90 142,40 C136,0 142,-40 152,-76 Z" fill={L.hair} />
          <path d="M-60,-220 C-10,-236 60,-232 100,-206 M-150,-60 C-160,40 -150,120 -172,210 M152,-60 C162,40 152,120 174,210" fill="none" stroke={L.hairL} strokeWidth={5} strokeLinecap="round" opacity={0.6} />
        </g>
      )}
      {/* the ability: blue-white glow around the irises and light spill */}
      {glow > 0 ? (
        <g style={{ mixBlendMode: "screen" }}>
          <circle cx={-66 + tx + lx} cy={-29 + ly} r={70} fill={`url(#${id}-glow)`} opacity={glow * Math.max(0.15, open)} />
          <circle cx={66 + tx + lx} cy={-29 + ly} r={70} fill={`url(#${id}-glow)`} opacity={glow * Math.max(0.15, open)} />
        </g>
      ) : null}
    </g>
  );
};
