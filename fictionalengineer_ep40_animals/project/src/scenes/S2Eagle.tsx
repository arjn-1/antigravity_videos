// S2 FLIGHT — documentary chase camera: the eagle soars over ranges and a river valley, folds into a dive, flares,
// lands on a midstream rock, folds its wings; macro of the eagle's eye.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CreatureCanvas } from "../styles/ep40/creature/CreatureCanvas";
import { LIGHTS, Shot, eagle, morph, onGround, still, xform } from "../styles/ep40/creature/creature";
import { Clouds, FarBird, Ranges, Sky, Vignette, fbm, hash, lerp, ramp, ridge, sm } from "../styles/ep40/creature/env";

const W = 1080, H = 1920;
const DIVE = 140, FLARE = 214, PERCH = 250, EYE = 292;
// winding river seen from above in the valley (screen-space path generator)
const riverD = (pan: number, y0: number, y1: number, wTop: number, wBot: number) => {
  const L: string[] = [], R: string[] = [];
  for (let k = 0; k <= 40; k++) {
    const t = k / 40, y = lerp(y0, y1, t);
    const cx = 540 + (fbm(t * 2.2 + pan * 0.002, 9) - 0.5) * lerp(500, 900, t);
    const w = lerp(wTop, wBot, t * t);
    L.push(`${(cx - w).toFixed(1)},${y.toFixed(1)}`); R.push(`${(cx + w).toFixed(1)},${y.toFixed(1)}`);
  }
  return `M${L.join(" L")} L${R.reverse().join(" L")} Z`;
};
const EagleEye: React.FC<{ f: number }> = ({ f }) => {
  const k = 1 + f * 0.003, blink = 0;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs>
        <radialGradient id="ee-iris" cx="0.45" cy="0.42" r="0.6"><stop offset="0" stopColor="#d9a24a" /><stop offset="0.55" stopColor="#9a5a1c" /><stop offset="1" stopColor="#4a2408" /></radialGradient>
        <radialGradient id="ee-bg" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#7a5634" /><stop offset="1" stopColor="#24160c" /></radialGradient>
        <filter id="ee-soft" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1500} height={2400}><feGaussianBlur stdDeviation="2.2" /></filter>
      </defs>
      <rect width={W} height={H} fill="url(#ee-bg)" />
      <g transform={`translate(560 900) scale(${k}) translate(-560 -900)`}>
        {/* feathers: layered lanceolate strokes, golden toward the nape */}
        {Array.from({ length: 260 }, (_, i) => {
          const a = hash(i) * Math.PI * 2, r = 260 + hash(i * 3) * 720;
          const x = 560 + Math.cos(a) * r, y = 900 + Math.sin(a) * r * 1.1;
          const gold = (y < 760 && x > 300) ? 1 : 0;
          const c = gold ? `hsl(${32 + hash(i * 5) * 8},${55 + hash(i) * 20}%,${38 + hash(i * 7) * 22}%)` : `hsl(${24 + hash(i * 5) * 8},${40 + hash(i) * 15}%,${14 + hash(i * 7) * 14}%)`;
          const ang = (Math.atan2(y - 900, x - 560) * 180) / Math.PI + 90 + (hash(i * 11) - 0.5) * 30;
          return <path key={i} transform={`translate(${x} ${y}) rotate(${ang})`} d="M0,-70 Q22,-10 0,60 Q-22,-10 0,-70 Z" fill={c} stroke="#140a04" strokeWidth={1.5} opacity={0.95} />;
        })}
        {/* bony brow ridge shading the eye */}
        <path d="M250,760 Q560,600 900,720 Q760,700 560,720 Q380,740 250,760 Z" fill="#2a1a0e" />
        <ellipse cx={560} cy={900} rx={230} ry={200 * (1 - blink)} fill="#1a0e06" />
        <circle cx={560} cy={900} r={196} fill="url(#ee-iris)" />
        {Array.from({ length: 70 }, (_, i) => { const a = (i / 70) * Math.PI * 2; return <path key={i} d={`M${560 + Math.cos(a) * 95},${900 + Math.sin(a) * 95} L${560 + Math.cos(a) * 190},${900 + Math.sin(a) * 190}`} stroke={i % 2 ? "#f0c070" : "#6a3810"} strokeWidth={2.2} opacity={0.4} />; })}
        <circle cx={560} cy={900} r={lerp(92, 78, sm(ramp(f, 20, 40)))} fill="#050302" />
        {/* reflection of the valley and sky in the cornea */}
        <path d="M430,800 Q560,740 700,800 L690,830 Q560,780 440,830 Z" fill="#cfe4f2" opacity={0.55} filter="url(#ee-soft)" />
        <path d="M450,840 Q560,800 680,840 L670,856 Q560,830 460,856 Z" fill="#5a7a5a" opacity={0.4} />
        <circle cx={500} cy={830} r={26} fill="#fff" opacity={0.85} filter="url(#ee-soft)" />
        {/* lid rim and the cere/beak edge entering frame */}
        <ellipse cx={560} cy={900} rx={234} ry={204} fill="none" stroke="#3a2412" strokeWidth={16} />
        <path d="M980,1040 Q1180,1060 1260,1250 L1300,1500 Q1120,1300 960,1220 Z" fill="#e0b030" />
        <path d="M1100,1180 Q1240,1260 1300,1500" stroke="#8a6010" strokeWidth={6} fill="none" />
      </g>
    </svg>
  );
};
export const S2Eagle: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  if (f >= EYE) return (<AbsoluteFill><EagleEye f={f - EYE} /><svg width={W} height={H} style={{ position: "absolute" }}><Vignette k={0.7} id="s2ev" /></svg></AbsoluteFill>);
  const dive = sm(ramp(f, DIVE, DIVE + 24)) * (1 - sm(ramp(f, FLARE - 6, FLARE + 10)));
  const flare = sm(ramp(f, FLARE - 6, FLARE + 14)) * (1 - sm(ramp(f, PERCH, PERCH + 16)));
  const perch = sm(ramp(f, PERCH, PERCH + 22));
  const flapK = f < 40 ? 0 : f < 70 ? 1 : 0; // a few strong beats in the middle of the soar, gliding otherwise
  const flap = f * 0.42;
  const glide = f < DIVE ? 1 - flapK * sm(ramp(f, 40, 48)) * (1 - sm(ramp(f, 66, 74))) : flare > 0.2 ? 0 : 1;
  const pitch = lerp(lerp(0, -38, dive), 32, flare) * (1 - perch) + perch * 38;
  const spread = (1 - dive * 0.7) * (1 - perch) + 0;
  const legs = Math.max(flare, perch);
  const flying = xform(eagle({ spread, glide, flap, pitch, legsDown: legs }), 1.5);
  const perched = onGround(xform(eagle({ spread: 0, legsDown: 1, pitch: 38, headTurn: Math.sin(f * 0.05) * 0.3 }), 1.5));
  const landing = f >= FLARE;
  const m = landing ? morph(onGround(flying), perched, perch) : still(flying);
  // banking sway
  const roll = Math.sin(f * 0.03) * 8 * (1 - dive) * (1 - (landing ? 1 : 0));
  const pan = f * 9 + dive * 300;
  const lift = -dive * 900 * ramp(f, DIVE, FLARE) - (landing ? 900 : 0);
  const shot: Shot = landing
    ? { m, cam: { target: [0, 60, 0], elev: lerp(6, 10, perch), yaw: lerp(30, 52, perch), dist: 1400, scale: lerp(3.0, 3.6, perch), shiftY: 300 }, light: LIGHTS.day }
    : { m, cam: { target: [0, 110, 0], elev: lerp(18, 30, dive), yaw: lerp(-38, -18, sm(ramp(f, 0, DIVE))) + roll, dist: 1400, scale: lerp(2.9, 3.2, dive), shiftY: -60 + dive * 120 }, light: LIGHTS.golden };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {!landing ? (
          <g>
            <Sky id="s2" stops={[[0, "#5a7fb0"], [0.5, "#e0b088"], [0.7, "#f2cf9c"]]} sun={{ x: 160, y: 820 + lift * 0.1, r: 38, c: "#fff4d6", glow: "#ffd69a" }} />
            <Clouds f={f} y={600 + lift * 0.15} c="#ffe2c0" op={0.35} speed={-4} />
            <g transform={`translate(0 ${-lift * 0.05}) rotate(${roll * 0.4} 540 960)`}>
              <Ranges id="s2r" pan={pan} lift={-lift * 0.2} layers={[
                { y: 1050, amp: 420, scale: 260, c: "#a2899a", sharp: 0.6, seed: 21, par: 0.12 },
                { y: 1150, amp: 340, scale: 210, c: "#7a6a80", sharp: 0.55, seed: 23, par: 0.25, rim: "#ffd6a6" },
                { y: 1280, amp: 260, scale: 180, c: "#4f5a5e", sharp: 0.4, seed: 25, par: 0.45, rim: "#ffc890" },
              ]} />
              {/* valley floor with the river */}
              <g transform={`translate(0 ${1180 - lift * 0.55})`}>
                <rect y={0} width={W} height={2400} fill="#3e5a34" />
                <path d={riverD(pan * 0.6, 0, 1400, 14, 420)} fill="#9cc6d6" />
                <path d={riverD(pan * 0.6, 0, 1400, 8, 300)} fill="#6aa0b8" opacity={0.6} />
                {Array.from({ length: 60 }, (_, i) => { const x = ((hash(i) * 1400 - pan * 0.6) % 1400 + 1400) % 1400 - 160, y = hash(i * 3) * 2300; return <circle key={i} cx={x} cy={y} r={14 + hash(i * 5) * 30 + y * 0.02} fill={i % 2 ? "#2c4426" : "#34502c"} />; })}
              </g>
              <path d={ridge(1500 - lift * 0.7, 200, 160, 27, pan * 0.8, 0.3)} fill="#2c3a2a" />
            </g>
          </g>
        ) : (
          <g>
            <Sky id="s2b" stops={[[0, "#8fb0c8"], [0.6, "#d6dfd6"]]} />
            <path d={ridge(900, 260, 260, 31, 0, 0.4)} fill="#6a7d72" />
            <path d={ridge(1040, 200, 160, 33, 0)} fill="#3e5a3a" />
            {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${i * 44 - 20},1060 l22,-${90 + hash(i) * 120} l22,${90 + hash(i) * 120} Z`} fill={i % 2 ? "#2a4430" : "#22382a"} />)}
            <rect y={1080} width={W} height={840} fill="#5f8fa0" />
            {Array.from({ length: 40 }, (_, i) => { const y = 1090 + hash(i) * 820, x = ((hash(i * 3) * 1300 + f * (4 + y * 0.004)) % 1300) - 110; return <path key={i} d={`M${x},${y} h${60 + hash(i * 7) * 120}`} stroke="#d8f0f4" strokeWidth={3 + y * 0.004} opacity={0.5} strokeLinecap="round" />; })}
            {/* midstream rock */}
            <path d="M300,1640 Q330,1500 470,1480 Q640,1470 720,1520 Q800,1580 780,1660 Z" fill="#4a4640" />
            <path d="M340,1560 Q470,1490 640,1500" stroke="#8a847a" strokeWidth={8} fill="none" opacity={0.6} />
            <path d="M260,1660 Q540,1620 840,1670" stroke="#e8f8fa" strokeWidth={6} fill="none" opacity={0.6} />
          </g>
        )}
      </svg>
      <CreatureCanvas shot={shot} ss={0.62} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {!landing && dive > 0.2 ? Array.from({ length: 18 }, (_, i) => { const x = hash(i) * W, y = ((hash(i * 3) * H - f * 40) % H + H) % H; return <path key={i} d={`M${x},${y} v${-180 * dive}`} stroke="#fff" strokeWidth={2} opacity={0.25 * dive} />; }) : null}
        {!landing ? <FarBird x={900 - f * 2} y={700} s={0.6} f={f} c="#3a2c26" /> : null}
        <Vignette k={0.5} id="s2v" />
      </svg>
    </AbsoluteFill>
  );
};
