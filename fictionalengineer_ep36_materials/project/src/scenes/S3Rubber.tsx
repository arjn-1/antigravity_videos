// S3 BECOME RUBBER — Style 57 low-poly playground (flat-shaded facets lit by L57, per-face jitter), softened for elastic forms.
// Steel → rubber wave from his left hand, a jelly wobble, a long stretchy reach for a balloon, a bendy sway, trampoline bounces.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Body, joints, handWorld, lowPolyField, LowPoly, lpOnce, litColor, Pose } from "../styles/ep36/mat";
import { clamp, hash, lerp, ramp, sm } from "../styles/ep36/kit";
import { Porthole } from "../components/x_s23";
import { wcue } from "../timing";

const MATY = 1330, S = 0.84, X = 540;
const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(t)).toString(16).padStart(2, "0")).join("");
};
const SKY = () => lpOnce("s3sky2", () => lowPolyField(-20, -20, 1100, 960, 96, (x, y) => mixHex("#5fb2ea", "#d6eef7", y / 940), (x, y) => Math.sin(x * 0.011 + y * 0.004) * 14 + Math.cos(y * 0.013) * 10, 57));
const HILLS = () => lpOnce("s3hill2", () => lowPolyField(-20, 700, 1100, 1220, 70, (x, y) => mixHex("#8fd26e", "#4e9a4c", (y - 760) / 420), (x, y) => Math.sin(x * 0.02) * 60 + Math.cos(x * 0.035 + y * 0.02) * 40 - (y - 700) * 0.3, 58));
const FAR = () => lpOnce("s3far", () => lowPolyField(-20, 640, 1100, 1000, 80, (x, y) => mixHex("#9cc6d8", "#7fb0c4", (y - 640) / 360), (x, y) => Math.sin(x * 0.015) * 120 + Math.cos(x * 0.04) * 50, 59));
const FLOOR = () => lpOnce("s3floor2", () => lowPolyField(-20, 1150, 1100, 1940, 64, (x, y) => {
  const tx = Math.floor((x + 20) / 270), ty = Math.floor((y - 1150) / 200);
  return (tx + ty) % 2 ? "#f2a33c" : "#3fb7b0";
}, (x, y) => { const u = (((x + 20) % 270) / 270), v = (((y - 1150) % 200) / 200); return Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 34; }, 60));
const HILL_D = "M-20,1220 L-20,860 C120,790 240,800 360,850 C470,890 560,800 700,780 C840,760 960,830 1100,820 L1100,1220 Z";
const FAR_D = "M-20,1000 L-20,760 L120,690 L240,740 L380,650 L520,720 L640,670 L780,730 L900,660 L1100,740 L1100,1000 Z";

// faceted trampoline ring
const Trampoline: React.FC<{ dip: number }> = ({ dip }) => {
  const n = 16, rx = 270, ry = 62;
  const segs = Array.from({ length: n }, (_, i) => {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
    const p = (a: number, k: number) => `${(X + Math.cos(a) * rx * k).toFixed(1)},${(MATY + Math.sin(a) * ry * k).toFixed(1)}`;
    const am = (a0 + a1) / 2;
    return { d: `M${p(a0, 1)} L${p(a1, 1)} L${p(a1, 1.13)} L${p(a0, 1.13)} Z`, c: litColor("#2f5fae", Math.cos(am) * 0.6, 0.6 - Math.sin(am) * 0.5, 0.7, hash(i) - 0.5) };
  });
  return (
    <g>
      {[-1, 1].map((s) => <path key={s} d={`M${X + s * 230},${MATY + 40} L${X + s * 250},${MATY + 150} L${X + s * 210},${MATY + 150} Z`} fill={litColor("#26468a", s * 0.5, 0.3, 0.8, 0)} />)}
      <path d={`M${X},${MATY + 50} L${X + 10},${MATY + 160} L${X - 10},${MATY + 160} Z`} fill="#1f3a70" />
      <ellipse cx={X} cy={MATY + 150} rx={300} ry={30} fill="#000" opacity={0.18} />
      {/* mat: faceted, dips toward the centre */}
      {Array.from({ length: 12 }, (_, i) => {
        const a0 = (i / 12) * Math.PI * 2, a1 = ((i + 1) / 12) * Math.PI * 2;
        const c = `${X},${MATY + dip}`;
        return <path key={i} d={`M${c} L${X + Math.cos(a0) * 262},${MATY + Math.sin(a0) * 58} L${X + Math.cos(a1) * 262},${MATY + Math.sin(a1) * 58} Z`} fill={litColor("#2a2d3a", -Math.cos((a0 + a1) / 2) * 0.3, 0.9, 0.5 + 0.2 * i % 2, hash(i * 3) - 0.5)} />;
      })}
      {segs.map((s, i) => <path key={i} d={s.d} fill={s.c} stroke={s.c} strokeWidth={1} />)}
      {Array.from({ length: 16 }, (_, i) => { const a = ((i + 0.5) / 16) * Math.PI * 2; return <path key={i} d={`M${X + Math.cos(a) * 262},${MATY + Math.sin(a) * 58} L${X + Math.cos(a) * 290},${MATY + Math.sin(a) * 66}`} stroke="#d8dde6" strokeWidth={3} />; })}
    </g>
  );
};

// low-poly balloon (faceted)
const Balloon: React.FC<{ x: number; y: number; hx: number; hy: number; held: boolean }> = ({ x, y, hx, hy, held }) => {
  const n = 8;
  return (
    <g>
      <path d={`M${x},${y + 70} Q${(x + hx) / 2 + 20},${(y + hy) / 2 + 30} ${held ? hx : x + 6},${held ? hy : y + 220}`} stroke="#3a3a3a" strokeWidth={3} fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
        return <path key={i} d={`M${x - 14},${y - 18} L${x + Math.cos(a0) * 58},${y + Math.sin(a0) * 70} L${x + Math.cos(a1) * 58},${y + Math.sin(a1) * 70} Z`} fill={litColor("#e2354f", Math.cos((a0 + a1) / 2), -Math.sin((a0 + a1) / 2), 0.8, hash(i * 7) - 0.5)} />;
      })}
      <path d={`M${x - 8},${y + 68} L${x + 8},${y + 68} L${x},${y + 80} Z`} fill="#a31f35" />
    </g>
  );
};

export const S3Rubber: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const tBecome = wcue(5, 2, "S3"), tRubber = wcue(5, 3, "S3");
  const tStretch = wcue(6, 2, "S3"), tBend = wcue(6, 3, "S3"), tBounce = wcue(6, 5, "S3");
  const wave = sm(ramp(f, tBecome, tBecome + 52));
  const done = tBecome + 52;

  // jelly wobble after the wave
  const jig = f > done && f < tStretch ? Math.sin((f - done) * 0.45) * 0.07 * Math.exp(-(f - done) / 30) : 0;
  // stretch: right arm to the balloon and back
  const reach = sm(ramp(f, tStretch - 8, tStretch + 8)) * (1 - sm(ramp(f, tStretch + 12, tBend + 2)));
  // bend: sway with curling arms
  const bendK = sm(ramp(f, tBend - 2, tBend + 6)) * (1 - sm(ramp(f, tBounce - 6, tBounce)));
  const sway = Math.sin((f - tBend) * 0.32) * 24 * bendK;

  // bounces
  const T0 = tBounce + 2, P = 32;
  let jy = 0, sq = 1 + jig, crouch = 0, dip = 0, armsUp = 0;
  if (f >= T0 - 8) {
    const d = f - T0;
    if (d < 0) { const k = 1 - Math.abs(d) / 8; sq = 1 - 0.22 * k; crouch = 0.35 * k; dip = 30 * k; }
    else {
      const u = (d % P) / P, n = Math.floor(d / P);
      const Hh = n === 0 ? 230 : 330;
      jy = -Hh * 4 * u * (1 - u);
      const near = Math.min(u, 1 - u) * P; // frames from contact
      if (near < 4) { const k = 1 - near / 4; sq = 1 - 0.3 * k; crouch = 0.3 * k; dip = 42 * k; jy = 0; }
      else sq = 1 + 0.16 * Math.max(0, 1 - Math.abs(u - 0.15) * 5) + 0.16 * Math.max(0, 1 - Math.abs(u - 0.85) * 5);
      armsUp = Math.sin(u * Math.PI);
    }
  }
  const pose: Pose = {
    la: lerp(lerp(10, 40, bendK), 150, armsUp), lb: lerp(lerp(8, 110, bendK), 20, armsUp),
    ra: lerp(lerp(lerp(10, 140, reach), 40, bendK), 150, armsUp), rb: lerp(lerp(8, 0, reach) + 110 * bendK, 20, armsUp),
    rStretch: 1 + 0.9 * reach, lStretch: 1 + 0.25 * bendK,
    lean: sway, squash: sq, crouch,
  };
  const Y = MATY + dip * 0.6 + jy;
  const j = joints(pose);
  const rh = handWorld(pose, "r", X, Y, S);
  const grabbed = f >= tStretch + 6;
  const full = handWorld({ la: 10, lb: 8, ra: 140, rb: 0, rStretch: 1.9 }, "r", X, MATY, S);
  const bx = grabbed ? rh.x + 10 : full.x + 10, by = grabbed ? rh.y - 190 : full.y - 190 + Math.sin(f * 0.08) * 6;
  const mat = f < tBecome ? "steel" : wave < 1 ? "steel" : "rubber";

  return (
    <AbsoluteFill style={{ background: "#7fc4ef" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <LowPoly tris={SKY()} />
        {/* faceted sun */}
        {Array.from({ length: 9 }, (_, i) => { const a0 = (i / 9) * Math.PI * 2, a1 = ((i + 1) / 9) * Math.PI * 2; return <path key={i} d={`M120,150 L${120 + Math.cos(a0) * 70},${150 + Math.sin(a0) * 70} L${120 + Math.cos(a1) * 70},${150 + Math.sin(a1) * 70} Z`} fill={litColor("#ffd86a", Math.cos(a0), -Math.sin(a0), 1, hash(i) - 0.5)} />; })}
        <clipPath id="s3far"><path d={FAR_D} /></clipPath>
        <g clipPath="url(#s3far)"><LowPoly tris={FAR()} /></g>
        <clipPath id="s3hill2"><path d={HILL_D} /></clipPath>
        <g clipPath="url(#s3hill)"><LowPoly tris={HILLS()} /></g>
        {/* faceted trees */}
        {[[120, 900, 1.0], [880, 880, 1.2], [980, 930, 0.8], [300, 920, 0.7]].map(([x, y, k], i) => (
          <g key={i}>
            <path d={`M${x},${y - 170 * k} L${x - 60 * k},${y} L${x},${y - 20 * k} Z`} fill={litColor("#3f8f4a", -0.7, 0.5, 0.6, 0)} />
            <path d={`M${x},${y - 170 * k} L${x + 60 * k},${y} L${x},${y - 20 * k} Z`} fill={litColor("#3f8f4a", 0.7, 0.4, 0.6, 0)} />
            <path d={`M${x - 60 * k},${y} L${x + 60 * k},${y} L${x},${y - 20 * k} Z`} fill={litColor("#3f8f4a", 0, -0.3, 1, 0)} />
          </g>
        ))}
        <LowPoly tris={FLOOR()} />
        <text x={540} y={300} textAnchor="middle" fontFamily="Archivo Black" fontSize={120} letterSpacing={6} fill="#e2502c" stroke="#3a1206" strokeWidth={12} paintOrder="stroke"
          opacity={sm(ramp(f, tRubber, tRubber + 10)) * (1 - sm(ramp(f, tBounce - 4, tBounce + 10)))} transform={`translate(540 260) scale(${1 + 0.12 * Math.sin(Math.max(0, f - tRubber) * 0.5) * Math.exp(-Math.max(0, f - tRubber) / 14)}) translate(-540 -260)`}>RUBBER</text>
        <Trampoline dip={dip} />
        {/* shadow on the mat shrinks as he rises */}
        <ellipse cx={X} cy={MATY + dip} rx={110 * (1 + jy / 800)} ry={18} fill="#000" opacity={0.25} />
        <Balloon x={bx} y={by} hx={rh.x} hy={rh.y} held={grabbed} />
        <Body f={f} x={X} y={Y} s={S} pose={pose} from={mat} to="rubber" wave={wave} src={[j.lH.x, j.lH.y]} id="s3r"
          mood={f > tBounce ? "happy" : f > tStretch - 10 ? "surprised" : "neutral"} />
        <Porthole x={185} y={690} r={100} f={f} who="leah" expr="excited" expr2="happy" mix={ramp(f, tBounce, tBounce + 10)} k={ramp(f, tStretch + 14, tStretch + 30)} id="s3l"
          ring="#ffffff" bg="#9fd3ef" talk={f > tBounce + 10 ? 0.6 : 0} look={[0.7, -0.2]} />
      </svg>
    </AbsoluteFill>
  );
};
