// S6 YOU CANNOT FIX EVERYTHING — a paramedic is caring for a seriously unwell woman at the back of an ambulance (nothing
// graphic). Julian asks if he may try; the paramedic allows it while she keeps working. A faint glow appears near the
// woman's hand and fades — nothing happens. The paramedic carries on with proper care; Leila's hand on his shoulder.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { Body } from "../styles/ep41/mat";
import { AuraCanvas, Bloom } from "../styles/ep41/heal/aura";
import { Arm, Blur, BlurDefs, Bubble, Street, Vignette, lerp, ramp, sm } from "../styles/ep41/heal/sets";

const W = 1080, H = 1920;
const B = 70, C = 132, D = 224, E = 280, F = 338;
const Ambulance: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-520} y={-640} width={900} height={560} rx={30} fill="#f4f4f0" stroke="#1e1a17" strokeWidth={8} />
    <rect x={-520} y={-330} width={900} height={60} fill="#e8b020" />
    <rect x={-520} y={-270} width={900} height={30} fill="#2a6ad0" />
    <text x={-70} y={-420} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={70} fill="#2a6ad0">AMBULANCE</text>
    <rect x={380} y={-560} width={180} height={480} rx={20} fill="#e8e8e4" stroke="#1e1a17" strokeWidth={8} />
    <rect x={410} y={-530} width={120} height={120} rx={10} fill="#4a6a8a" />
    {[-380, 440].map((wx) => <g key={wx}><circle cx={wx} cy={-60} r={90} fill="#1e1e22" /><circle cx={wx} cy={-60} r={40} fill="#8a8a90" /></g>)}
    <rect x={-40} y={-720} width={140} height={60} rx={14} fill={Math.floor(f / 10) % 2 ? "#4a8aff" : "#2a4a9a"} opacity={0.9} />
    {/* open rear: lit interior */}
    <rect x={-640} y={-600} width={120} height={500} fill="#dfe8ea" stroke="#1e1a17" strokeWidth={6} />
  </g>
);
export const S6Limits: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  let body: React.ReactNode = null;
  let blooms: Bloom[] = [];
  if (f < B) {
    const walk = sm(ramp(f, 0, 60));
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Street f={f} ground={1240} px={300} tone={0.15} />
        <Ambulance x={760} y={1400} s={0.75} f={f} />
        <Body who="patient" f={f} x={320} y={1450} s={0.56} id="s6p0" pose={{ crouch: 1, la: 20, lb: 40, ra: 30, rb: 50 }} expr="exhausted" look={[0.5, 0.4]} faceTurn={0.3} />
        <Body who="medic" f={f} x={500} y={1470} s={0.6} id="s6m0" pose={{ crouch: 0.8, la: 60, lb: 30, ra: 50, rb: 20 }} expr="serious" look={[-0.8, 0.3]} faceTurn={-0.5} />
        <Body who="leila" f={f} x={lerp(-120, 120, walk)} y={1700} s={0.66} id="s6l0" expr="worried" look={[0.8, 0]} faceTurn={0.5} />
        <Body who="julian" f={f} x={lerp(40, 280, walk)} y={1720} s={0.7} id="s6j0" expr="worried" look={[0.8, -0.2]} faceTurn={0.6} />
        <Vignette k={0.45} id="s6v0" />
      </svg>
    );
  } else if (f < C) {
    const lf = f - B;
    const two = lf > 30;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={10}><Street f={f} ground={1400} px={500} tone={0.15} /></Blur>
        {!two ? <CelFace who="julian" f={f} x={540} y={1000} s={1.6} expr="worried" look={[0.6, 0.3]} turn={0.3} talk={lf > 4 && lf < 26 ? 1 : 0} id="s6j1" /> :
          <CelFace who="medic" f={f} x={540} y={1000} s={1.6} expr="serious" expr2="smile" mix={0.2} look={[-0.6, 0]} turn={-0.3} talk={lf > 34 && lf < 54 ? 1 : 0} id="s6m1" />}
        <Bubble x={540} y={520} t="MAY I TRY TO HELP?" k={sm(ramp(lf, 4, 12)) * (1 - sm(ramp(lf, 26, 30)))} />
        <Bubble x={540} y={520} t="GENTLY. I'LL KEEP WORKING." k={sm(ramp(lf, 34, 42))} w={760} />
        <Vignette k={0.5} id="s6v1" />
      </svg>
    );
  } else if (f < D) {
    const lf = f - C;
    const k = 0.4 * sm(ramp(lf, 22, 34)) * (1 - sm(ramp(lf, 40, 70))) * (0.7 + 0.3 * Math.sin(lf * 0.9));
    blooms = [{ x: 520, y: 1020, k, t0: C + 22, energy: 0.25, size: 0.9, seed: 51 }];
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={12}><Street f={f} ground={800} px={500} tone={0.3} /></Blur>
        <rect width={W} height={H} fill="#0e141e" opacity={0.3} />
        {/* the woman's hand resting on a blanket; the paramedic's gloved fingers at her wrist */}
        <rect x={-40} y={1080} width={1160} height={900} fill="#c8d2dc" stroke="#1e1a17" strokeWidth={6} />
        <path d="M-40,1180 Q540,1140 1120,1200" stroke="#a8b4c0" strokeWidth={10} fill="none" />
        <Arm who="patient" from={[-200, 1180]} wrist={[420, 1110]} s={0.9} back handRot={95} curl={[0.3, 0.35, 0.4, 0.45, 0.5]} sleeve="#9ec4d8" />
        <Hand x={330} y={1240} s={0.7} rot={200} curl={[0.4, 0.2, 0.2, 0.4, 0.6]} skin="#7ec8d8" skinS="#5aa4b4" />
        <Arm who="julian" from={[1250, 380]} wrist={[lerp(820, 640, sm(ramp(lf, 0, 22))), lerp(640, 880, sm(ramp(lf, 0, 22)))]} s={0.95} back handRot={-130} curl={[0.25, 0.3, 0.3, 0.35, 0.4]} watch />
        <Vignette k={0.6} id="s6v2" />
      </svg>
    );
  } else if (f < E) {
    const lf = f - D;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={10}><Street f={f} ground={1500} px={600} tone={0.3} /></Blur>
        <CelFace who="julian" f={f} x={540} y={1000} s={1.65} expr="worried" expr2="lonely" mix={sm(ramp(lf, 8, 30))} look={[0.3, 0.8]} id="s6j3" sweat={0.4} />
        <Vignette k={0.6} id="s6v3" />
      </svg>
    );
  } else if (f < F) {
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={8}><Street f={f} ground={1300} px={400} tone={0.2} /></Blur>
        <Blur b={4}><Ambulance x={980} y={1500} s={0.9} f={f} /></Blur>
        <CelFace who="medic" f={f} x={420} y={900} s={1.25} expr="determined" look={[0.7, 0.6]} turn={0.4} id="s6m4" />
        <CelFace who="patient" f={f} x={800} y={1380} s={0.95} expr="exhausted" expr2="neutral" mix={0.4} look={[-0.6, 0]} turn={-0.3} id="s6p4" />
        <Vignette k={0.5} id="s6v4" />
      </svg>
    );
  } else {
    const lf = f - F;
    const reach = sm(ramp(lf, 0, 18));
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={6}><Street f={f} ground={1240} px={300} tone={0.25} /></Blur>
        <Blur b={6}><Ambulance x={860} y={1380} s={0.7} f={f} /></Blur>
        <Body who="julian" f={f} x={460} y={1720} s={0.74} id="s6j5" expr="lonely" expr2="smile" mix={sm(ramp(lf, 20, 40)) * 0.4} look={[0.3, 0.5]} faceTurn={0.2} />
        <Body who="leila" f={f} x={680} y={1710} s={0.7} id="s6l5" pose={{ ra: 10, la: lerp(10, 72, reach), lb: lerp(8, 18, reach) }} expr="worried" expr2="smile" mix={0.5} look={[-0.8, 0]} faceTurn={-0.6} />
        <Vignette k={0.5} id="s6v5" />
      </svg>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {body}
      <AuraCanvas f={f} blooms={blooms} />
    </AbsoluteFill>
  );
};
