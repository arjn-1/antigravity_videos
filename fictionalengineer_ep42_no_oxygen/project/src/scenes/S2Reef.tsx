// S2 THE OCEAN BECOMES YOUR WORLD — tracking with Theo over a shallow reef (fish schools), a fish crossing close to the
// lens, under a rock arch, a look into a little cave, his relaxed face, then the upward shot to the sunlit surface where
// Nora floats.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Bubbles, Underwater, Vignette, lerp, ramp, sm } from "../styles/ep42/env";
import { Cave, Fish, Reef, RockArch, School, SurfaceBelow, Swimmer } from "../styles/ep42/world";
import { Body } from "../styles/ep42/mat";
import { Blur, BlurDefs } from "../styles/ep42/sets";
import { UWTint } from "./S1Lake";

const W = 1080, H = 1920;
const B = 82, C = 140, D = 212, E = 262, F = 302;
export const S2Reef: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  let body: React.ReactNode = null;
  if (f < B) {
    const pan = f * 7;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Underwater f={f} id="s2u" pan={pan} />
        <School f={f} cx={100} cy={760} n={22} c="#ffd24a" s={0.42} speed={1.5} seed={4} />
        <Reef f={f} y={1300} pan={pan} dense={1.4} seed={2} />
        <School f={f} cx={600} cy={1180} n={10} c="#ff7a5a" s={0.5} speed={-2} seed={6} />
        <Swimmer who="theo" f={f} x={480} y={1040} s={0.42} ang={4} id="s2t0" expr="happy" look={[0.6, 0.6]} />
        <Vignette k={0.45} id="s2v0" />
      </svg>
    );
  } else if (f < C) {
    const lf = f - B;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={4}><Underwater f={f} id="s2u1" pan={600} /><Reef f={f} y={1400} pan={600} dense={1.2} seed={2} /></Blur>
        <Swimmer who="theo" f={f} x={600} y={1000} s={0.3} id="s2t1" expr="smile" />
        <School f={f} cx={-300} cy={900} n={8} c="#4ad8ff" s={0.6} speed={6} seed={8} spread={100} />
        <Blur b={7}><Fish x={lerp(1400, -400, lf / 58)} y={1150} s={4.2} c="#ff9a3a" f={f} dir={-1} /></Blur>
        <Vignette k={0.5} id="s2v1" />
      </svg>
    );
  } else if (f < D) {
    const lf = f - C;
    const x = lerp(-120, 1180, lf / 72);
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Underwater f={f} id="s2u2" pan={900 + lf * 4} />
        <Reef f={f} y={1500} pan={900 + lf * 4} seed={3} />
        <RockArch x={560} y={1520} s={1.05} />
        <Swimmer who="theo" f={f} x={x} y={1260 + Math.sin(lf * 0.08) * 16} s={0.34} ang={2} id="s2t2" expr="amazed" look={[0.5, -0.4]} />
        <path d="M120,1520 C100,1220 180,900 460,860 C740,840 980,1100 980,1520 L1080,1920 L0,1920 Z" fill="none" />
        <Vignette k={0.5} id="s2v2" />
      </svg>
    );
  } else if (f < E) {
    const lf = f - D;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Underwater f={f} id="s2u3" pan={1200} />
        <Cave x={620} y={1240} s={1.2} glow={sm(ramp(lf, 10, 30))} />
        <School f={f} cx={640} cy={1220} n={6} c="#9ae0ff" s={0.3} speed={0.6} seed={9} spread={60} />
        <Swimmer who="theo" f={f} x={300} y={1200} s={0.34} ang={10} stroke={0} kick={0.4} id="s2t3" expr="curious" look={[0.8, 0.4]} />
        <Vignette k={0.55} id="s2v3" />
      </svg>
    );
  } else if (f < F) {
    const lf = f - E;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={7}><Underwater f={f} id="s2u4" pan={1500} /><Reef f={f} y={1500} pan={1500} /></Blur>
        <CelFace who="theo" f={f} x={540} y={1000} s={1.6} expr="smile" look={[0.4, -0.5]} turn={0.25} id="s2tf" />
        <UWTint f={f} />
        <Vignette k={0.55} id="s2v4" />
      </svg>
    );
  } else {
    const lf = f - F;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <defs><linearGradient id="s2up" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9be8f4" /><stop offset="0.5" stopColor="#1e8aa8" /><stop offset="1" stopColor="#063048" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s2up)" />
        <SurfaceBelow f={f} y={260} />
        {/* Nora floating at the surface, seen from below */}
        <g transform="translate(330 300) rotate(80) scale(0.32)" opacity={0.85}><Body who="nora" f={f} x={0} y={500} s={1} id="s2nb" pose={{ la: 60, ra: 60, ll: 10 + Math.sin(f * 0.1) * 8, rl: 10 - Math.sin(f * 0.1) * 8 }} /></g>
        <Swimmer who="theo" f={f} x={lerp(640, 560, lf / 54)} y={lerp(1500, 1020, sm(ramp(lf, 0, 54)))} s={0.34} ang={-70} id="s2t5" />
        <Bubbles f={f} x={560} y={1200} t0={F} n={8} />
        <Vignette k={0.5} id="s2v5" />
      </svg>
    );
  }
  return <AbsoluteFill style={{ background: "#000" }}>{body}</AbsoluteFill>;
};
