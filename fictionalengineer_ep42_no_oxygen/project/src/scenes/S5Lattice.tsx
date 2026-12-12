// S5 HOW YOUR BODY WOULD WORK (fiction) — Bioelectric Lattice: the network lights up from the chest out to the hands and
// feet with no O₂ around; side by side NORMAL HUMAN · OXYGEN REQUIRED vs FICTIONAL SUPERPOWER · OXYGEN NOT REQUIRED; then
// the catch: it still runs on food, water and rest.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Vignette, lerp, ramp, sm } from "../styles/ep42/env";
import { LatticeCanvas } from "../styles/ep42/lattice";
import { VoidCanvas } from "../styles/ep42/void";
import { EnergyMeter } from "../styles/ep42/sets";

const W = 1080, H = 1920, SANS = "Montserrat";
const B = 120, C = 252;
const BG = "radial-gradient(ellipse at 50% 45%, #0a2440 0%, #030812 72%)";
const Note = () => <text x={540} y={1850} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#6f8aa8">A fictional energy system — not real biology</text>;
export const S5Lattice: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  if (f < B) {
    const act = sm(ramp(f, 6, 100));
    return (
      <AbsoluteFill style={{ background: BG }}>
        <VoidCanvas f={f} fx={[{ presence: 0.3 * (1 - sm(ramp(f, 0, 50))), n: 40, origin: { x: 540, y: 900 }, color: [160, 230, 255] }]} />
        <LatticeCanvas f={f} l={[{ x0: 250, y0: 300, x1: 830, y1: 1500, activation: act, seed: 7, n: 300, zoom: lerp(1, 1.08, f / B) }]} />
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <text x={540} y={1640} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={46} letterSpacing={3} fill="#bff0ff" opacity={sm(ramp(f, 30, 44))}>BIOELECTRIC LATTICE</text>
          <text x={540} y={1690} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={3} fill="#7fb8d8" opacity={sm(ramp(f, 36, 50))}>ACTIVE · NO OXYGEN AROUND</text>
          <Note /><Vignette k={0.5} id="s5v0" />
        </svg>
      </AbsoluteFill>
    );
  }
  if (f < C) {
    const lf = f - B;
    const k = sm(ramp(lf, 0, 16));
    return (
      <AbsoluteFill style={{ background: BG }}>
        {/* left: normal human, O₂ streams in */}
        <VoidCanvas f={f} fx={[{ presence: 1, n: 36, x0: 20, y0: 420, x1: 530, y1: 1500, origin: { x: 270, y: 900 }, drift: [0.5, 0.4], color: [255, 200, 140] }]} />
        <LatticeCanvas f={f} l={[
          { x0: 70, y0: 470, x1: 480, y1: 1420, activation: 1, energy: 0.75, seed: 11, n: 160, outline: k },
          { x0: 600, y0: 470, x1: 1010, y1: 1420, activation: sm(ramp(lf, 10, 70)), seed: 12, n: 160, outline: k },
        ]} />
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <path d="M540,420 V1500" stroke="#3a5a7a" strokeWidth={3} strokeDasharray="10 12" />
          <g opacity={k}>
            <text x={275} y={330} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={38} fill="#fff">NORMAL HUMAN</text>
            <text x={275} y={380} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#ffc890">OXYGEN REQUIRED</text>
            <text x={805} y={330} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill="#fff">FICTIONAL SUPERPOWER</text>
            <text x={805} y={380} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#7fe8ff">OXYGEN NOT REQUIRED</text>
          </g>
          <g opacity={sm(ramp(lf, 30, 44))}>
            <circle cx={275} cy={1540} r={34} fill="#5af0a0" /><path d="M258,1540 l12,12 l22,-24" stroke="#04210f" strokeWidth={8} fill="none" />
            <circle cx={805} cy={1540} r={34} fill="#5af0a0" /><path d="M788,1540 l12,12 l22,-24" stroke="#04210f" strokeWidth={8} fill="none" />
            <text x={540} y={1640} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#bfe8ff">BOTH STAY ALIVE — DIFFERENT FUEL</text>
          </g>
          <Note /><Vignette k={0.5} id="s5v1" />
        </svg>
      </AbsoluteFill>
    );
  }
  const lf = f - C;
  const e = 0.35 + 0.65 * sm(ramp(lf, 20, 80));
  const icons = [{ t: "FOOD", y: 620 }, { t: "WATER", y: 900 }, { t: "REST", y: 1180 }];
  return (
    <AbsoluteFill style={{ background: BG }}>
      <LatticeCanvas f={f} l={[{ x0: 380, y0: 420, x1: 900, y1: 1500, activation: 1, energy: e, seed: 7, n: 260 }]} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <text x={540} y={300} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={50} fill="#fff" opacity={sm(ramp(lf, 4, 16))}>OXYGEN: OPTIONAL</text>
        <text x={540} y={362} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={50} fill="#ffd27a" opacity={sm(ramp(lf, 14, 26))}>ENERGY: STILL NEEDED</text>
        {icons.map((ic, i) => {
          const k = sm(ramp(lf, 20 + i * 10, 32 + i * 10));
          return (
            <g key={i} opacity={k} transform={`translate(${lerp(40, 120, k)} ${ic.y})`}>
              <circle r={62} fill="#0b1a2c" stroke="#ffd27a" strokeWidth={4} />
              {i === 0 ? <g stroke="#ffd27a" strokeWidth={7} strokeLinecap="round" fill="none"><path d="M-18,-34 V34 M-28,-34 V-10 Q-18,0 -8,-10 V-34" /><path d="M20,34 V-34 Q36,-20 28,4 L20,4" /></g> : null}
              {i === 1 ? <path d="M0,-38 C22,-8 30,6 30,16 A30,30 0 0 1 -30,16 C-30,6 -22,-8 0,-38 Z" fill="#7fd8ff" /> : null}
              {i === 2 ? <path d="M14,-34 A36,36 0 1 0 30,22 A28,28 0 1 1 14,-34 Z" fill="#c8d8ff" /> : null}
              <text x={0} y={100} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={24} letterSpacing={3} fill="#fff">{ic.t}</text>
              <path d={`M80,0 C140,0 180,${(960 - ic.y) * 0.3} 240,${(960 - ic.y) * 0.4}`} stroke="#ffd27a" strokeWidth={3} strokeDasharray="8 10" strokeDashoffset={-f * 2} fill="none" />
            </g>
          );
        })}
        <EnergyMeter x={280} y={1640} v={e} k={sm(ramp(lf, 10, 20))} f={f} label="BODY ENERGY" />
        <Note /><Vignette k={0.5} id="s5v2" />
      </svg>
    </AbsoluteFill>
  );
};
