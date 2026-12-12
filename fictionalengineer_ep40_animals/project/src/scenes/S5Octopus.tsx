// S5 CAMOUFLAGE — a tide-pool. Alex crouches on the wet rock; his arms divide into eight arms and the body collapses
// into a mantle. In the pool (top-down, caustics): the skin shifts colour and texture to match the rock, the octopus
// pours itself through a narrow crack, and a predator's shadow passes over without finding it.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CreatureCanvas } from "../styles/ep40/creature/CreatureCanvas";
import { LIGHTS, Shot, human, morph, octopus, still, placeAt } from "../styles/ep40/creature/creature";
import { Bubbles, Label, Sky, Vignette, fbm, hash, lerp, ramp, sm } from "../styles/ep40/creature/env";

const W = 1080, H = 1920;
const CUT = 100, CAMO = 118, SQ0 = 186, SQ1 = 262, SHADOW = 282;
const SC = 4.4;
const ROCK: [number, number, number] = [0.5, 0.46, 0.38];
const blob = (cx: number, cy: number, r: number, seed: number, n = 40) => {
  let d = "";
  for (let k = 0; k <= n; k++) { const a = (k / n) * Math.PI * 2, rr = r * (0.75 + fbm(k * 0.35, seed) * 0.5); d += `${k ? "L" : "M"}${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr * 0.85).toFixed(1)} `; }
  return d + "Z";
};
const Caustics: React.FC<{ f: number; op?: number }> = ({ f, op = 0.22 }) => (
  <g style={{ mixBlendMode: "screen" }} opacity={op}>
    <defs><filter id="cau" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1500} height={2400}><feGaussianBlur stdDeviation="3" /></filter></defs>
    <g filter="url(#cau)">{Array.from({ length: 60 }, (_, i) => { const x = hash(i) * 1200 - 60 + Math.sin(f * 0.03 + i) * 25, y = hash(i * 3) * 2000 + Math.cos(f * 0.025 + i * 2) * 25, r = 50 + hash(i * 5) * 60; return <path key={i} d={blob(x, y, r, i + Math.floor(f / 20) * 0)} fill="none" stroke="#f4fff0" strokeWidth={4} />; })}</g>
  </g>
);
export const S5Octopus: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  if (f < CUT) {
    const crouch = sm(ramp(f, 0, 26));
    const H0 = human({ crouch: crouch * 1.4, lean: lerp(0, 55, crouch), armL: lerp(8, 30, crouch), armR: lerp(8, 30, crouch), reachF: lerp(0, 60, crouch) });
    const O = octopus({ ph: f * 0.08, spread: 0.9, mantleTilt: 30 });
    const mt = sm(ramp(f, 22, 96));
    const m = mt <= 0 ? still(H0) : morph(H0, O, mt);
    const shot: Shot = { m, place: placeAt(0, 0, 0), cam: { target: [0, 60, 0], elev: lerp(12, 34, sm(ramp(f, 20, 100))), yaw: -35, dist: 1400, scale: lerp(2.6, 3.6, sm(ramp(f, 20, 100))), shiftY: 200 }, light: LIGHTS.day };
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <Sky id="s5" stops={[[0, "#6a9cc4"], [0.4, "#c8dde6"]]} />
          <rect y={760} width={W} height={300} fill="#3f88a8" />
          <path d="M0,980 Q300,940 600,990 T1080,960 L1080,1920 L0,1920 Z" fill="#5a5246" />
          {Array.from({ length: 30 }, (_, i) => <path key={i} d={blob(hash(i) * 1080, 1000 + hash(i * 3) * 900, 40 + hash(i * 5) * 90, i)} fill={i % 3 ? "#4a4238" : "#6a604e"} opacity={0.9} />)}
          <path d={blob(540, 1560, 330, 77)} fill="#2e6a6a" />
          <path d={blob(540, 1560, 300, 78)} fill="#3d8a84" opacity={0.7} />
          <clipPath id="s5pool"><path d={blob(540, 1560, 330, 77)} /></clipPath>
          <g clipPath="url(#s5pool)"><Caustics f={f} op={0.3} /></g>
        </svg>
        <CreatureCanvas shot={shot} ss={0.62} />
        <svg width={W} height={H} style={{ position: "absolute" }}><Vignette k={0.45} id="s5av" /></svg>
      </AbsoluteFill>
    );
  }
  // ---------- in the pool, top-down ----------
  const camo = sm(ramp(f, CAMO, CAMO + 50)) * (1 - 0.6 * sm(ramp(f, SQ0 - 10, SQ0 + 6))) + 0.6 * sm(ramp(f, SHADOW - 20, SHADOW));
  const sqT = ramp(f, SQ0, SQ1);
  const squeeze = Math.sin(sqT * Math.PI) ** 1.2 * 0.85 * (f >= SQ0 && f <= SQ1 ? 1 : 0);
  const x = lerp(-150, 170, sm(sqT));
  const hide = sm(ramp(f, SHADOW - 10, SHADOW + 20));
  const O = octopus({ ph: f * 0.1, spread: lerp(0.85, 0.55, hide), crawl: f > SQ0 && f < SQ1 ? 1 : 0.3, squeeze, mantleTilt: lerp(30, 60, Math.max(squeeze, hide)), lift: -hide * 6 });
  const shot: Shot = { m: still(O), place: placeAt(x, 0, 0, 0, 0), cam: { target: [lerp(-150, 170, sm(ramp(f, SQ0 - 20, SQ1 + 10))), 20, 0], elev: 62, yaw: 0, dist: 1400, scale: SC, shiftY: 80 }, light: LIGHTS.pool, camo, camoCol: ROCK };
  const pan = (lerp(-150, 170, sm(ramp(f, SQ0 - 20, SQ1 + 10)))) * SC;
  const sh = ramp(f, SHADOW, SHADOW + 90);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g transform={`translate(${-pan} 0)`}>
          <rect x={-800} width={W + 1600} height={H} fill="#7a7258" />
          {Array.from({ length: 70 }, (_, i) => <path key={i} d={blob(-800 + hash(i) * 2700, hash(i * 3) * 1920, 50 + hash(i * 5) * 110, i + 3)} fill={i % 3 ? "#6c6450" : i % 2 ? "#857c62" : "#5a5444"} />)}
          {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={-800 + hash(i * 7) * 2700} cy={hash(i * 9) * 1920} r={3 + hash(i) * 6} fill="#a49a7a" opacity={0.6} />)}
          {/* the big rock the octopus sits on */}
          <path d={blob(540 - 150 * SC + 40, 1040, 260, 91)} fill="#7f7660" />
          {/* the crack: two boulders with a narrow gap */}
          <path d={blob(540 + 30, 690, 280, 93)} fill="#4e4a3e" />
          <path d={blob(540 + 30, 1370, 280, 95)} fill="#4e4a3e" />
        </g>
      </svg>
      <CreatureCanvas shot={shot} ss={0.62} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g transform={`translate(${-pan} 0)`}>
          {/* boulder lips overlap the octopus as it pours through */}
          <path d={blob(540 + 30, 740, 250, 93)} fill="#5a5547" />
          <path d={blob(540 + 30, 1320, 250, 95)} fill="#5a5547" />
          <path d={blob(540 + 30, 760, 190, 97)} fill="#6a6454" opacity={0.6} />
        </g>
        <Caustics f={f} />
        {/* predator shadow drifting over */}
        {f > SHADOW ? <g opacity={0.55 * Math.sin(sh * Math.PI)} transform={`translate(${lerp(-500, 1500, sh)} ${lerp(1300, 700, sh)}) rotate(-25)`} style={{ filter: "blur(18px)" }}>
          <path d="M-260,0 Q-120,-90 120,-40 Q220,-20 260,0 Q220,20 120,40 Q-120,90 -260,0 Z M-260,0 L-360,-70 L-330,0 L-360,70 Z" fill="#0a1410" />
        </g> : null}
        <Bubbles f={f} x={540} y={900} t0={CUT + 10} n={8} />
        <Label x={70} y={300} t="CAMOUFLAGE" sub="COLOUR AND TEXTURE CHANGE IN MOMENTS" k={sm(ramp(f, CAMO + 10, CAMO + 24)) * (1 - sm(ramp(f, SQ0 - 12, SQ0)))} c="#9cff8a" />
        <Label x={70} y={300} t="NO BONES" sub="IT FITS THROUGH ALMOST ANY GAP" k={sm(ramp(f, SQ0 + 10, SQ0 + 24)) * (1 - sm(ramp(f, SQ1, SQ1 + 12)))} c="#9cff8a" />
        <Label x={70} y={300} t="HIDDEN" sub="THE PREDATOR SWIMS PAST" k={sm(ramp(f, SHADOW + 30, SHADOW + 44))} c="#9cff8a" />
        <Vignette k={0.5} id="s5v" />
      </svg>
    </AbsoluteFill>
  );
};
