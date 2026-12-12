// S7 THE FINAL QUESTION — back in the blue water; Theo sees Nora at the surface, swims up and gently breaks through; they
// smile at each other; he looks back at the water; the camera rises over the lake; fade to black; the question;
// FictionalEngineer.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Body } from "../styles/ep42/mat";
import { Bubbles, Underwater, Vignette, lerp, ramp, sm, hash } from "../styles/ep42/env";
import { Lake, Reef, School, SurfaceBelow, Swimmer } from "../styles/ep42/world";
import { VoidCanvas } from "../styles/ep42/void";

const W = 1080, H = 1920, SANS = "Montserrat";
const B = 80, C = 130, D = 176, E = 214, F = 244, BLACK = 280, END = 338;
const WaterLine: React.FC<{ f: number; y: number }> = ({ f, y }) => (
  <g>
    <defs><linearGradient id="s7w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3ab0c4" stopOpacity={0.92} /><stop offset="1" stopColor="#0a5a7a" /></linearGradient></defs>
    <path d={`M0,${y} ${Array.from({ length: 28 }, (_, i) => `L${i * 40},${y + Math.sin(i * 0.7 + f * 0.15) * 8}`).join(" ")} L1080,${y} L1080,1920 L0,1920 Z`} fill="url(#s7w)" />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${((hash(i) * 1200 + f) % 1200) - 60},${y + 30 + hash(i * 3) * 600} h${60 + hash(i * 5) * 80}`} stroke="#e8fbff" strokeWidth={3} opacity={0.5} />)}
  </g>
);
export const S7Surface: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  if (f >= BLACK) {
    const q = sm(ramp(f, BLACK + 4, BLACK + 18)), e = sm(ramp(f, END, END + 14));
    return (
      <AbsoluteFill style={{ background: "#020306" }}>
        <VoidCanvas f={f} fx={[{ presence: 1 - sm(ramp(f, BLACK, BLACK + 50)), n: 30, origin: { x: 540, y: 760 } }]} />
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <g opacity={q} transform={`translate(540 800) scale(${0.92 + 0.08 * q}) translate(-540 -800)`}>
            <text x={540} y={700} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={80} fill="#ffffff">WOULD YOU</text>
            <text x={540} y={800} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={80} fill="#7fe8ff">GIVE UP BREATHING</text>
            <text x={540} y={900} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={80} fill="#ffffff">FOREVER?</text>
          </g>
          <g opacity={e}>
            <text x={540} y={1300} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={70}><tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>
            <text x={540} y={1360} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={5} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
            <text x={540} y={1690} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#7d8798">A fictional "what if". Real humans need oxygen —</text>
            <text x={540} y={1720} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#7d8798">the energy system and the chamber demo are invented.</text>
            <text x={540} y={1756} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={20} fill="#5d6a80">Custom styles 94 · 95 built on deenukhan/animation-styles (MIT)</text>
          </g>
        </svg>
      </AbsoluteFill>
    );
  }
  let body: React.ReactNode = null;
  if (f < B) {
    const pan = f * 5;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Underwater f={f} id="s7u" pan={pan} />
        <SurfaceBelow f={f} y={140} cx={360} />
        <g transform="translate(330 190) rotate(80) scale(0.22)" opacity={0.8}><Body who="nora" f={f} x={0} y={500} s={1} id="s7nb" pose={{ la: 60, ra: 60, ll: 10 + Math.sin(f * 0.1) * 8, rl: 10 - Math.sin(f * 0.1) * 8 }} /></g>
        <Reef f={f} y={1460} pan={pan} seed={5} />
        <School f={f} cx={300} cy={1100} n={16} c="#4ad8ff" s={0.45} speed={1.6} seed={12} />
        <Swimmer who="theo" f={f} x={600} y={1150} s={0.4} ang={lerp(0, -30, sm(ramp(f, 40, 80)))} id="s7t0" expr="smile" look={[-0.5, -0.8]} />
        <Vignette k={0.5} id="s7v0" />
      </svg>
    );
  } else if (f < C) {
    const lf = f - B;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <defs><linearGradient id="s7up" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9be8f4" /><stop offset="0.5" stopColor="#1e8aa8" /><stop offset="1" stopColor="#063048" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s7up)" />
        <SurfaceBelow f={f} y={240} />
        <Swimmer who="theo" f={f} x={540} y={lerp(1600, 500, sm(ramp(lf, 0, 50)))} s={0.38} ang={-82} id="s7t1" />
        <Bubbles f={f} x={540} y={1300} t0={B} n={8} />
        <Vignette k={0.5} id="s7v1" />
      </svg>
    );
  } else if (f < D) {
    const lf = f - C;
    const up = sm(ramp(lf, 0, 16));
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lake f={f} water={1150} />
        <clipPath id="s7above"><rect width={W} height={1150} /></clipPath>
        <g clipPath="url(#s7above)">
          <CelFace who="nora" f={f} x={300} y={1040} s={0.95} expr="surprised" expr2="amazed" mix={sm(ramp(lf, 10, 30))} look={[0.8, 0]} turn={0.4} id="s7nf" />
          <CelFace who="theo" f={f} x={780} y={lerp(1300, 1030, up)} s={0.95} expr="happy" look={[-0.8, 0]} turn={-0.4} id="s7tf" />
        </g>
        <WaterLine f={f} y={1150} />
        {lf < 26 ? Array.from({ length: 22 }, (_, i) => { const a = -Math.PI / 2 + (hash(i) - 0.5) * 2.2, v = 6 + hash(i * 3) * 10, t = lf; return <circle key={i} cx={780 + Math.cos(a) * v * t} cy={1140 + Math.sin(a) * v * t + 0.6 * t * t} r={4 + hash(i * 5) * 6} fill="#f2fbff" opacity={1 - lf / 26} />; }) : null}
        <ellipse cx={780} cy={1152} rx={120 + lf * 8} ry={18 + lf} fill="none" stroke="#fff" strokeWidth={5} opacity={Math.max(0, 1 - lf / 40)} />
        <Vignette k={0.4} id="s7v2" />
      </svg>
    );
  } else if (f < E) {
    const lf = f - D;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lake f={f} water={1260} />
        <clipPath id="s7a2"><rect width={W} height={1260} /></clipPath>
        <g clipPath="url(#s7a2)"><CelFace who="nora" f={f} x={540} y={1000} s={1.5} expr="amazed" expr2="happy" mix={sm(ramp(lf, 10, 30))} look={[0.4, 0]} turn={0.2} id="s7nf2" /></g>
        <WaterLine f={f} y={1260} />
        <Vignette k={0.5} id="s7v3" />
      </svg>
    );
  } else if (f < F) {
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lake f={f} water={1260} />
        <clipPath id="s7a3"><rect width={W} height={1260} /></clipPath>
        <g clipPath="url(#s7a3)"><CelFace who="theo" f={f} x={540} y={1000} s={1.5} expr="smile" look={[0.6, 0.7]} turn={0.5} id="s7tf2" /></g>
        <WaterLine f={f} y={1260} />
        <Vignette k={0.5} id="s7v4" />
      </svg>
    );
  } else {
    const lf = f - F;
    const rise = sm(ramp(lf, 0, 36));
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g transform={`translate(540 ${lerp(1300, 900, rise)}) scale(${lerp(1.5, 1, rise)}) translate(-540 -1200)`}>
          <Lake f={f} water={1100} />
          <circle cx={740} cy={1200} r={5} fill="#3a2a20" /><circle cx={770} cy={1205} r={5} fill="#2a2018" />
          {[0, 1, 2].map((i) => <ellipse key={i} cx={755} cy={1205} rx={20 + ((lf + i * 12) % 36) * 3} ry={5 + ((lf + i * 12) % 36) * 0.8} fill="none" stroke="#fff" strokeWidth={2} opacity={0.6 * (1 - ((lf + i * 12) % 36) / 36)} />)}
        </g>
        <rect width={W} height={H} fill="#000" opacity={sm(ramp(lf, 24, 36))} />
        <Vignette k={0.4} id="s7v5" />
      </svg>
    );
  }
  return <AbsoluteFill style={{ background: "#000" }}>{body}</AbsoluteFill>;
};
void Reef;
