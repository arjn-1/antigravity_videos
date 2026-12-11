// Ep.34 S4–S6 helpers: waist-up cel Adrian with posable arms (his left arm can regenerate in stages),
// waist-up Dr. Nia, a stepping glowing leg, a stylised organ that returns to a healthy glow, and a glowing eye.
// Built from the kit only (cel.tsx faces/hand, styles.tsx Ink boil, Twice pencil, Star4).
import React from "react";
import { CelFace, Expr, Hand, LOOK } from "./cel";
import { AN, Ink, Star4, Twice, clamp, lerp, sm } from "../styles/ep34/styles";

const L0 = AN.line;
type V = { x: number; y: number };
const ln = (w = 4.5) => ({ stroke: L0, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

// Arm geometry: angles in degrees from straight down; a1 raises the upper arm outward, a2 bends the elbow further.
export type ArmPose = { a1: number; a2: number; curl?: number[]; spread?: number; fwd?: number };
export const armPts = (side: number, p: ArmPose) => {
  const sh = { x: side * 158, y: 232 };
  const L1 = 230, L2 = 205;
  const r1 = (p.a1 * Math.PI) / 180, r2 = ((p.a1 + p.a2) * Math.PI) / 180;
  const el = { x: sh.x + Math.sin(r1) * L1 * side, y: sh.y + Math.cos(r1) * L1 };
  const wr = { x: el.x + Math.sin(r2) * L2 * side, y: el.y + Math.cos(r2) * L2 };
  const dx = wr.x - el.x, dy = wr.y - el.y;
  const rot = (Math.atan2(dx, -dy) * 180) / Math.PI;
  return { sh, el, wr, rot };
};
const offsetLine = (a: V, b: V, off: number) => {
  const dx = b.x - a.x, dy = b.y - a.y, m = Math.hypot(dx, dy) || 1;
  const nx = -dy / m, ny = dx / m;
  return `M${(a.x + nx * off).toFixed(1)},${(a.y + ny * off).toFixed(1)} L${(b.x + nx * off).toFixed(1)},${(b.y + ny * off).toFixed(1)}`;
};
const seg = (a: V, b: V) => `M${a.x.toFixed(1)},${a.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)}`;

// The arm itself, fully formed: jacket sleeve over upper and forearm, cuff, then the hand.
const SolidArm: React.FC<{ side: number; p: ArmPose; f: number; watch?: boolean }> = ({ side, p, f, watch }) => {
  const A = armPts(side, p);
  const Lk = LOOK.adrian;
  const sleeve = `M${A.sh.x},${A.sh.y} L${A.el.x},${A.el.y} L${A.wr.x},${A.wr.y}`;
  return (
    <g>
      <path d={sleeve} fill="none" stroke={L0} strokeWidth={96} strokeLinecap="round" strokeLinejoin="round" />
      <path d={sleeve} fill="none" stroke={Lk.jacket} strokeWidth={86} strokeLinecap="round" strokeLinejoin="round" />
      <path d={sleeve} fill="none" stroke={Lk.jacketS} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${side * 22} 6)`} opacity={0.8} />
      <path d={sleeve} fill="none" stroke={Lk.jacketH} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${-side * 24} -4)`} opacity={0.7} />
      <Hand x={A.wr.x} y={A.wr.y} s={0.44} rot={A.rot} curl={p.curl} spread={p.spread ?? 0.35} watch={watch} flip={side < 0} back={false} />
      <circle cx={A.wr.x} cy={A.wr.y} r={44} fill={Lk.jacketS} stroke={L0} strokeWidth={4.5} />
    </g>
  );
};

// Regeneration of his left arm, staged: 0→1 glowing outline (boiling ink), 1→2 framework (pencil bones),
// 2→3 muscle layers (clean diagram fills, nerves and vessels as thin lines), 3→4 skin + sleeve.
// A wave of light runs outward from the shoulder: every layer is revealed inside a circle growing from it.
export const RegenArm: React.FC<{ side: number; p: ArmPose; regen: number; f: number; id: string; watch?: boolean }> = ({ side, p, regen, f, id, watch }) => {
  const A = armPts(side, p);
  const reach = 720;
  const k1 = clamp(regen), k2 = clamp(regen - 1), k3 = clamp(regen - 2), k4 = clamp(regen - 3);
  const wave = (k: number) => k * reach;
  const clip = (k: number, n: string) => (
    <clipPath id={`${id}-${n}`}><circle cx={A.sh.x} cy={A.sh.y} r={Math.max(0.1, wave(k))} /></clipPath>
  );
  const hand = { x: A.wr.x, y: A.wr.y, s: 0.44, rot: A.rot, curl: p.curl, spread: p.spread ?? 0.35, flip: side < 0 };
  return (
    <g>
      <defs>{clip(k1, "a")}{clip(k2, "b")}{clip(k3, "c")}{clip(sm(k4) * 1.05, "d")}</defs>
      {/* the incomplete glowing silhouette (always faintly there until the skin arrives) */}
      <g opacity={(0.18 + 0.12 * Math.sin(f * 0.2)) * (1 - k4)} filter="url(#an-air)">
        <path d={`M${A.sh.x},${A.sh.y} L${A.el.x},${A.el.y} L${A.wr.x},${A.wr.y}`} stroke="#9fdcff" strokeWidth={90} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <Hand {...hand} fill={false} lineC="#9fdcff" />
      </g>
      {/* 1: boiling glowing outline */}
      <g clipPath={`url(#${id}-a)`} opacity={1 - k4 * 0.85}>
        <g filter="url(#an-air)" opacity={0.8}>
          {[[A.sh, A.el], [A.el, A.wr]].map(([a, b], i) => <g key={i}><path d={offsetLine(a, b, 46)} stroke="#7fd4ff" strokeWidth={16} fill="none" /><path d={offsetLine(a, b, -46)} stroke="#7fd4ff" strokeWidth={16} fill="none" /></g>)}
        </g>
        {[[A.sh, A.el], [A.el, A.wr]].map(([a, b], i) => (
          <g key={i}>
            <Ink d={offsetLine(a, b, 44)} w={7} f={f} k={i * 2} c="#e8f8ff" />
            <Ink d={offsetLine(a, b, -44)} w={7} f={f} k={i * 2 + 1} c="#e8f8ff" />
          </g>
        ))}
        <g opacity={0.9}><Hand {...hand} fill={false} lineC="#cfefff" /></g>
      </g>
      {/* 2: framework — pencil bones, joints */}
      <g clipPath={`url(#${id}-b)`} opacity={1 - k4}>
        <Twice d={seg(A.sh, A.el)} w={9} c="#f2f6ff" />
        <Twice d={offsetLine(A.el, A.wr, 9)} w={7} c="#f2f6ff" />
        <Twice d={offsetLine(A.el, A.wr, -9)} w={7} c="#f2f6ff" />
        {[A.sh, A.el, A.wr].map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={14} fill="none" stroke="#f2f6ff" strokeWidth={4} />)}
      </g>
      {/* 3: muscle layers as clean diagram shapes + nerves and vessels */}
      <g clipPath={`url(#${id}-c)`} opacity={1 - k4}>
        {[[A.sh, A.el, 40], [A.el, A.wr, 34]].map(([a, b, w], i) => {
          const aa = a as V, bb = b as V, mx = (aa.x + bb.x) / 2, my = (aa.y + bb.y) / 2;
          const ang = (Math.atan2(bb.y - aa.y, bb.x - aa.x) * 180) / Math.PI, len = Math.hypot(bb.x - aa.x, bb.y - aa.y);
          return (
            <g key={i} transform={`translate(${mx} ${my}) rotate(${ang})`}>
              <ellipse rx={len * 0.5} ry={w as number} fill="#f08a8e" opacity={0.55} stroke="#ffd2d0" strokeWidth={3} />
              {[-0.5, 0, 0.5].map((t, k) => <path key={k} d={`M${-len * 0.42},${t * (w as number)} Q0,${t * (w as number) * 1.3} ${len * 0.42},${t * (w as number)}`} stroke="#ffe2df" strokeWidth={2.5} fill="none" opacity={0.8} />)}
            </g>
          );
        })}
        <path d={offsetLine(A.sh, A.el, 20) + offsetLine(A.el, A.wr, 16)} stroke="#ffe27a" strokeWidth={3} fill="none" />
        <path d={offsetLine(A.sh, A.el, -22) + offsetLine(A.el, A.wr, -18)} stroke="#7fb8ff" strokeWidth={3} fill="none" />
      </g>
      {/* 4: skin + sleeve */}
      <g clipPath={`url(#${id}-d)`}><SolidArm side={side} p={p} f={f} watch={watch} /></g>
      {/* the wave front itself */}
      {regen > 0.02 && regen < 3.98 ? (
        <circle cx={A.sh.x} cy={A.sh.y} r={wave(regen % 1 || 1)} fill="none" stroke="#bfe8ff" strokeWidth={10} opacity={0.5} filter="url(#an-air)" />
      ) : null}
    </g>
  );
};

export type WaistProps = {
  f: number; x: number; y: number; s?: number; expr?: Expr; expr2?: Expr; mix?: number; look?: [number, number]; blink?: number;
  sweat?: number; glow?: number; tilt?: number; breath?: number;
  left?: ArmPose; right?: ArmPose; regen?: number; id?: string; leftFront?: boolean;
};
const DEF_L: ArmPose = { a1: 8, a2: 6, curl: [0.3, 0.35, 0.4, 0.45, 0.5] };
const DEF_R: ArmPose = { a1: 8, a2: 6, curl: [0.3, 0.35, 0.4, 0.45, 0.5] };

// Waist-up Adrian. Local origin = centre of his head (CelFace at s 0.55 sits at 0,0); body extends to y ≈ 720.
export const AdrianWaist: React.FC<WaistProps> = (p) => {
  const Lk = LOOK.adrian;
  const br = (p.breath ?? 0.3) * Math.sin(p.f * 0.16);
  const regen = p.regen ?? 4;
  const id = p.id ?? "aw";
  const left = p.left ?? DEF_L, right = p.right ?? DEF_R;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${p.s ?? 1}) rotate(${p.tilt ?? 0} 0 600)`}>
      <g transform={`translate(0 ${-br * 6})`}>
        {/* right arm (screen left) behind the body */}
        <SolidArm side={-1} p={right} f={p.f} />
        {/* torso */}
        <path d={`M-182,282 C-${176 + br * 4},420 -170,560 -160,720 L160,720 C170,560 ${176 + br * 4},420 182,282 Z`} fill={Lk.jacket} {...ln()} />
        <path d="M-182,282 C-176,420 -170,560 -160,720 L-120,720 C-130,560 -140,420 -150,282 Z" fill={Lk.jacketS} />
        <path d="M-50,282 L-58,720 L58,720 L50,282 Z" fill={Lk.tee} {...ln(3.5)} />
        <path d="M-50,282 L-58,720" stroke={L0} strokeWidth={4.5} /><path d="M50,282 L58,720" stroke={L0} strokeWidth={4.5} />
        <path d="M-150,600 L-60,600 M150,600 L60,600" stroke={Lk.jacketS} strokeWidth={5} />
        <path d="M-182,281 L182,281" stroke={Lk.jacket} strokeWidth={4} />
      </g>
      <CelFace who="adrian" f={p.f} x={0} y={-br * 3} s={0.55} expr={p.expr} expr2={p.expr2} mix={p.mix} look={p.look} blink={p.blink} sweat={p.sweat} glow={p.glow} id={`${id}-f`} />
      <g transform={`translate(0 ${-br * 6})`}>
        <path d="M-184,286 L-50,286 M50,286 L184,286" stroke={Lk.jacket} strokeWidth={10} />
        <path d="M-48,286 L48,286" stroke={Lk.tee} strokeWidth={10} />
        <path d="M-50,280 L-50.6,292 M50,280 L50.6,292" stroke={L0} strokeWidth={4.5} />
      </g>
      {/* his left arm (screen right), possibly regenerating */}
      <g transform={`translate(0 ${-br * 6})`}>
        {regen >= 3.999 ? <SolidArm side={1} p={left} f={p.f} watch /> : <RegenArm side={1} p={left} regen={regen} f={p.f} id={`${id}-rg`} watch />}
      </g>
    </g>
  );
};

// Waist-up Dr. Nia (teal jacket, light shirt), hands loosely together.
export const NiaWaist: React.FC<{ f: number; x: number; y: number; s?: number; expr?: Expr; expr2?: Expr; mix?: number; look?: [number, number]; id?: string; turn?: number }> = (p) => {
  const Lk = LOOK.nia;
  const br = 0.3 * Math.sin(p.f * 0.15 + 1);
  const arm = (side: number) => {
    const sh = { x: side * 150, y: 232 }, el = { x: side * 172, y: 470 }, wr = { x: side * 70, y: 600 };
    const d = `M${sh.x},${sh.y} L${el.x},${el.y} L${wr.x},${wr.y}`;
    return (
      <g key={side}>
        <path d={d} fill="none" stroke={L0} strokeWidth={84} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={Lk.jacket} strokeWidth={74} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={Lk.jacketS} strokeWidth={24} strokeLinecap="round" transform={`translate(${side * 18} 4)`} opacity={0.8} />
        <Hand x={wr.x} y={wr.y + 6} s={0.36} rot={side * 70} curl={[0.5, 0.6, 0.6, 0.6, 0.6]} skin={Lk.skin} skinS={Lk.skinS} flip={side < 0} back />
      </g>
    );
  };
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${p.s ?? 1})`}>
      <g transform={`translate(0 ${-br * 6})`}>
        <path d="M-176,282 C-170,420 -166,560 -156,720 L156,720 C166,560 170,420 176,282 Z" fill={Lk.jacket} {...ln()} />
        <path d="M-48,282 L-56,720 L56,720 L48,282 Z" fill={Lk.tee} {...ln(3.5)} />
        <path d="M-176,282 C-170,420 -166,560 -156,720 L-118,720 C-128,560 -136,420 -146,282 Z" fill={Lk.jacketS} />
        <path d="M-176,281 L176,281" stroke={Lk.jacket} strokeWidth={4} />
      </g>
      <CelFace who="nia" f={p.f} x={0} y={-br * 3} s={0.55} expr={p.expr} expr2={p.expr2} mix={p.mix} look={p.look} turn={p.turn} id={p.id ?? "nw"} />
      <g transform={`translate(0 ${-br * 6})`}>
        <path d="M-178,286 L-50,286 M50,286 L178,286" stroke={Lk.jacket} strokeWidth={10} />
        <path d="M-48,286 L48,286" stroke={Lk.tee} strokeWidth={10} />
      </g>
      <g transform={`translate(0 ${-br * 6})`}>{arm(-1)}{arm(1)}</g>
    </g>
  );
};

// A reconstructed leg taking a step: glowing silhouette with boiling ink edges (Style 16) and cel glow.
export const LegStep: React.FC<{ f: number; x: number; y: number; s?: number; k: number; phase: number }> = ({ f, x, y, s = 1, k, phase }) => {
  const sw = Math.sin(phase);
  const hip = { x: 0, y: 0 };
  const thighA = (-10 + 28 * sw) * (Math.PI / 180);
  const knee = { x: hip.x + Math.sin(thighA) * 380, y: hip.y + Math.cos(thighA) * 380 };
  const shinA = thighA - Math.max(0, -Math.cos(phase)) * 0.9;
  const ankle = { x: knee.x + Math.sin(shinA) * 380, y: knee.y + Math.cos(shinA) * 380 };
  const toe = { x: ankle.x + 150, y: ankle.y + 20 };
  const d = `M${hip.x},${hip.y} L${knee.x},${knee.y} L${ankle.x},${ankle.y} L${toe.x},${toe.y}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={d} fill="none" stroke="#7fd4ff" strokeWidth={150} strokeLinecap="round" strokeLinejoin="round" opacity={0.3 * k} filter="url(#an-air)" />
      <path d={d} fill="none" stroke="#cfefff" strokeWidth={112} strokeLinecap="round" strokeLinejoin="round" opacity={0.25 * k} />
      <g opacity={k}>
        <Ink d={offsetLine(hip, knee, 60)} w={8} f={f} k={1} c="#eaf8ff" />
        <Ink d={offsetLine(hip, knee, -60)} w={8} f={f} k={2} c="#eaf8ff" />
        <Ink d={offsetLine(knee, ankle, 50)} w={8} f={f} k={3} c="#eaf8ff" />
        <Ink d={offsetLine(knee, ankle, -50)} w={8} f={f} k={4} c="#eaf8ff" />
        <Ink d={`M${ankle.x - 40},${ankle.y + 50} L${toe.x + 30},${toe.y + 40}`} w={8} f={f} k={5} c="#eaf8ff" />
        <circle cx={knee.x} cy={knee.y} r={26} fill="none" stroke="#eaf8ff" strokeWidth={4} />
      </g>
    </g>
  );
};

// A stylised organ (a heart-like shape) that returns from a dim outline to a healthy, pulsing glow.
export const OrganGlow: React.FC<{ f: number; x: number; y: number; s?: number; k: number; id: string }> = ({ f, x, y, s = 1, k, id }) => {
  const beat = 1 + 0.05 * k * Math.max(0, Math.sin(f * 0.35)) ** 3;
  const heart = "M0,170 C-120,90 -210,10 -200,-80 C-190,-160 -90,-190 -20,-120 L0,-100 L20,-120 C90,-190 190,-160 200,-80 C210,10 120,90 0,170 Z";
  const warm = `rgb(${Math.round(lerp(90, 255, k))},${Math.round(lerp(110, 120, k))},${Math.round(lerp(150, 140, k))})`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * beat})`}>
      <defs><radialGradient id={`${id}-g`}><stop offset="0%" stopColor="#ffe0b0" stopOpacity={0.9 * k} /><stop offset="100%" stopColor="#ff7a9a" stopOpacity={0} /></radialGradient></defs>
      <circle r={360} fill={`url(#${id}-g)`} opacity={k} />
      <path d={heart} fill={warm} opacity={0.25 + 0.75 * k} />
      <path d="M-200,-80 C-190,-160 -90,-190 -20,-120 L0,-100 C-60,-130 -150,-130 -170,-60 C-180,0 -110,70 -40,120 C-120,90 -210,10 -200,-80 Z" fill="#fff0e0" opacity={0.35 * k} />
      <path d="M60,-110 C120,-150 180,-110 170,-50" stroke="#ffffff" strokeWidth={14} fill="none" opacity={0.7 * k} strokeLinecap="round" />
      <path d={heart} fill="none" stroke={k < 0.5 ? "#9fb8d8" : L0} strokeWidth={6} />
      {[-60, 0, 60].map((dx, i) => <path key={i} d={`M${dx},-130 C${dx},-190 ${dx + 30},-220 ${dx + 50},-250`} stroke={warm} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.4 + 0.6 * k} />)}
      {k > 0.6 ? <Star4 x={120} y={-90} s={0.5 * (k - 0.6) * 2.5} rot={f * 0.8} /> : null}
    </g>
  );
};

// An eye opening inside an abstract glowing medical visualisation (rings, scan lines) — cel style.
export const GlowEye: React.FC<{ f: number; x: number; y: number; s?: number; open: number }> = ({ f, x, y, s = 1, open }) => {
  const h = 90 * open;
  const almond = `M-220,0 Q-90,${-h - 30} 30,${-h} Q160,${-h + 8} 220,0 Q100,${h + 20} 0,${h + 10} Q-140,${h} -220,0 Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2, 3].map((i) => <circle key={i} r={260 + i * 90 + ((f * 2) % 90)} fill="none" stroke="#7fd4ff" strokeWidth={4} opacity={0.5 - i * 0.1} strokeDasharray={i % 2 ? "30 18" : "none"} transform={`rotate(${f * (i % 2 ? -0.6 : 0.4)})`} />)}
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-480} y={-300 + i * 70 + ((f * 3) % 70)} width={960} height={3} fill="#9fdcff" opacity={0.18} />)}
      <clipPath id="ge-c"><path d={almond} /></clipPath>
      <path d={almond} fill="#f6fbff" />
      <g clipPath="url(#ge-c)">
        <circle r={86} fill="#4a2a14" /><path d="M-86,4 A86,86 0 0,0 86,4 Z" fill="#a8703c" opacity={0.85} />
        <circle r={36} fill="#07040a" /><circle r={86} fill="#bfe8ff" opacity={0.35} />
        <ellipse cx={-30} cy={-34} rx={24} ry={18} fill="#fff" />
      </g>
      <path d={`M-220,0 Q-90,${-h - 30} 30,${-h} Q160,${-h + 8} 226,-4`} fill="none" stroke={L0} strokeWidth={14} strokeLinecap="round" />
      <path d={`M-200,4 Q-60,${h + 18} 200,6`} fill="none" stroke={L0} strokeWidth={5} opacity={0.6} />
    </g>
  );
};
