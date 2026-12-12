// S1 NO MORE BREATHING? — wide on an alpine lake; two figures jump; underwater they swim together while the O₂ glyphs of
// the air above fade into the water (Atmospheric Void); Nora signals "up"; Theo keeps exploring; Nora's surprised face;
// Theo, calm, looks into the lens and smiles.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Title } from "../components/ui";
import { Body } from "../styles/ep42/mat";
import { Bubbles, Seabed, Underwater, Vignette, lerp, ramp, sm, hash } from "../styles/ep42/env";
import { Lake, Reef, School, Swimmer } from "../styles/ep42/world";
import { VoidCanvas } from "../styles/ep42/void";
import { Blur, BlurDefs } from "../styles/ep42/sets";

const W = 1080, H = 1920;
const B = 40, C = 124, D = 170, E = 228;
export const UWTint: React.FC<{ f: number; k?: number }> = ({ f, k = 1 }) => (
  <g>
    <rect width={W} height={H} fill="#0a6a8a" opacity={0.28 * k} style={{ mixBlendMode: "multiply" }} />
    <g opacity={0.18 * k} style={{ mixBlendMode: "screen" }}>{Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${hash(i) * 1100 + Math.sin(f * 0.04 + i) * 30},${hash(i * 3) * 1900} q40,-20 80,0 t80,0`} stroke="#e8ffff" strokeWidth={5} fill="none" />)}</g>
  </g>
);
export const S1Lake: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  let body: React.ReactNode = null;
  let voidFx: any[] = [];
  if (f < B) {
    const jump = ramp(f, 14, 34);
    const jy = 1090 - Math.sin(jump * Math.PI) * 60 + jump * jump * 80;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lake f={f} water={1100} />
        <path d="M600,1110 Q700,1060 820,1090 L840,1130 L580,1130 Z" fill="#5a5a5a" />
        {jump < 1 ? <g><Body who="nora" f={f} x={lerp(690, 760, jump)} y={jump > 0 ? jy : 1090} s={0.12} id="s1n0" pose={{ la: 150 * sm(jump * 2), ra: 150 * sm(jump * 2) }} /><Body who="theo" f={f} x={lerp(740, 840, jump)} y={jump > 0 ? jy - 6 : 1086} s={0.13} id="s1t0" pose={{ la: 160 * sm(jump * 2), ra: 160 * sm(jump * 2) }} /></g> : null}
        {f > 32 ? <g opacity={1 - ramp(f, 32, 40)}>{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={800 + (hash(i) - 0.5) * 80 * ramp(f, 32, 40)} cy={1150 - hash(i * 3) * 60 * ramp(f, 32, 40)} r={4 + hash(i * 5) * 5} fill="#fff" />)}</g> : null}
        <Vignette k={0.35} id="s1v0" />
      </svg>
    );
    voidFx = [{ presence: 1, n: 40, shafts: 0.3, origin: { x: 800, y: 1150 } }];
  } else if (f < C) {
    const lf = f - B;
    const pan = lf * 6;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Underwater f={f} id="s1u" pan={pan} />
        <Reef f={f} y={1500} pan={pan} />
        <School f={f} cx={200} cy={1250} n={12} c="#ffd24a" s={0.5} speed={-1.2} />
        <Bubbles f={f} x={460} y={900} t0={B} n={14} />
        <Swimmer who="nora" f={f} x={460} y={lerp(920, 820, sm(ramp(lf, 40, 84)))} s={0.36} ang={lerp(0, -35, sm(ramp(lf, 40, 70)))} id="s1n1" expr="worried" look={[0.8, -0.4]} />
        <Swimmer who="theo" f={f} x={640} y={1080} s={0.38} id="s1t1" expr="smile" look={[0.6, 0.3]} />
        {/* Nora's "up" signal */}
        <g opacity={sm(ramp(lf, 46, 54))} transform="translate(400 700)"><circle r={46} fill="#ffffff" opacity={0.85} /><path d="M0,-26 L22,4 L8,4 L8,26 L-8,26 L-8,4 L-22,4 Z" fill="#1f8a8a" /></g>
        <Vignette k={0.5} id="s1v1" />
      </svg>
    );
    voidFx = [{ presence: 1 - sm(ramp(lf, 0, 70)), n: 50, origin: { x: 640, y: 1080 }, tint: 0.4, drift: [0.3, -0.6] }];
  } else if (f < D) {
    const lf = f - C;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Underwater f={f} id="s1u2" pan={300} />
        <CelFace who="nora" f={f} x={540} y={980} s={1.6} expr="confused" expr2="surprised" mix={sm(ramp(lf, 14, 30))} look={[0.7, 0]} turn={0.3} id="s1nf" />
        <Bubbles f={f} x={560} y={1120} t0={C} n={10} spread={20} />
        <UWTint f={f} />
        <Vignette k={0.6} id="s1v2" />
      </svg>
    );
  } else if (f < E) {
    const lf = f - D;
    const pan = 400 + lf * 5;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Underwater f={f} id="s1u3" pan={pan} />
        <Reef f={f} y={1420} pan={pan} />
        <School f={f} cx={500} cy={1100} n={14} c="#4ad8ff" s={0.45} speed={2} seed={3} />
        <Swimmer who="nora" f={f} x={300} y={lerp(700, 200, sm(ramp(lf, 0, 58)))} s={0.3} ang={-60} id="s1n3" />
        <Bubbles f={f} x={300} y={600} t0={D} n={10} />
        <Swimmer who="theo" f={f} x={620 + Math.sin(f * 0.02) * 20} y={1240} s={0.4} ang={8} stroke={1} id="s1t3" expr="curious" look={[0.6, 0.6]} />
        <Vignette k={0.5} id="s1v3" />
      </svg>
    );
    voidFx = [{ presence: 0, n: 30, origin: { x: 640, y: 1080 }, tint: 0.4 }];
  } else {
    const lf = f - E;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={6}><Underwater f={f} id="s1u4" pan={600} /><Reef f={f} y={1600} pan={600} /></Blur>
        <g transform={`translate(540 980) scale(${1 + lf * 0.002}) translate(-540 -980)`}>
          <CelFace who="theo" f={f} x={540} y={980} s={1.65} expr="neutral" expr2="smile" mix={sm(ramp(lf, 10, 34))} look={[0, 0]} id="s1tf" />
        </g>
        {Array.from({ length: 5 }, (_, i) => { const t = ((lf + i * 18) % 90) / 90; return <circle key={i} cx={420 + i * 70 + Math.sin(t * 9 + i) * 8} cy={700 - t * 700} r={4 + (i % 3) * 2} fill="none" stroke="#e8ffff" strokeWidth={2} opacity={1 - t} />; })}
        <UWTint f={f} />
        <Vignette k={0.6} id="s1v4" />
      </svg>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {body}
      <VoidCanvas f={f} fx={voidFx} />
      <Title lines={[["WHAT IF YOU", "#ffffff"], ["NEVER NEEDED OXYGEN", "#7fe8ff"], ["TO STAY ALIVE?", "#ffffff"]]} k={sm(ramp(f, 4, 14)) * (1 - sm(ramp(f, C - 14, C - 4)))} y={250} size={68} />
    </AbsoluteFill>
  );
};
