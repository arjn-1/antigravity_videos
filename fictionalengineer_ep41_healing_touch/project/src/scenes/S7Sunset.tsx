// S7 THE TRUE MEANING — sunset in the park. A child with a scraped knee; Julian kneels and asks; the child nods; a small
// warm light; the child smiles; Julian's relieved face in the golden motes; slow pull-back on all three; black; the
// question; FictionalEngineer.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Body } from "../styles/ep41/mat";
import { AuraCanvas, Bloom } from "../styles/ep41/heal/aura";
import { Arm, Blur, BlurDefs, Bubble, Park, Vignette, lerp, ramp, sm } from "../styles/ep41/heal/sets";

const W = 1080, H = 1920, SANS = "Montserrat";
const B = 62, C = 106, D = 176, E = 214, F = 252, BLACK = 300, END = 362;
export const S7Sunset: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  if (f >= BLACK) {
    const q = sm(ramp(f, BLACK + 4, BLACK + 18)), e = sm(ramp(f, END, END + 14));
    return (
      <AbsoluteFill style={{ background: "#020306" }}>
        <AuraCanvas f={f} blooms={[]} motes={{ n: 24, k: 0.35 * q }} />
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <g opacity={q} transform={`translate(540 800) scale(${0.92 + 0.08 * q}) translate(-540 -800)`}>
            <text x={540} y={690} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={78} fill="#ffffff">WOULD YOU USE</text>
            <text x={540} y={790} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={78} fill="#ffd27a">THIS POWER TO</text>
            <text x={540} y={890} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={78} fill="#ffd27a">HELP EVERYONE?</text>
          </g>
          <g opacity={e}>
            <text x={540} y={1300} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={70}><tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>
            <text x={540} y={1360} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={5} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
            <text x={540} y={1690} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#7d8798">A fictional "what if". The healing power and its visuals are invented —</text>
            <text x={540} y={1720} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#7d8798">not medical science, and no substitute for real medical care.</text>
            <text x={540} y={1756} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={20} fill="#5d6a80">Custom styles 92 · 93 built on deenukhan/animation-styles (MIT)</text>
          </g>
        </svg>
      </AbsoluteFill>
    );
  }
  let body: React.ReactNode = null;
  let blooms: Bloom[] = [];
  const motes = { n: 60, k: 0.7 };
  if (f < B) {
    const come = sm(ramp(f, 0, 50));
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Park f={f} ground={1240} sunset={1} warm={1} />
        <Body who="leila" f={f} x={300} y={1660} s={0.64} id="s7l0" expr="smile" look={[0.8, 0]} faceTurn={0.5} />
        <Body who="julian" f={f} x={520} y={1680} s={0.7} id="s7j0" expr="smile" look={[0.8, 0.2]} faceTurn={0.5} />
        <Body who="kid" f={f} x={lerp(1100, 800, come)} y={1680} s={0.7} id="s7k0" expr="worried" look={[-0.8, 0]} faceTurn={-0.5} pose={{ ll: 4 + Math.sin(f * 0.4) * 10 * (1 - come), rl: 4 - Math.sin(f * 0.4) * 10 * (1 - come) }} />
        <Vignette k={0.5} id="s7v0" />
      </svg>
    );
  } else if (f < C) {
    const lf = f - B;
    const kidShot = lf > 22;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={10}><Park f={f} ground={1500} sunset={1} warm={1} /></Blur>
        {!kidShot ? <CelFace who="julian" f={f} x={540} y={1020} s={1.6} expr="smile" look={[0.5, 0.6]} turn={0.25} talk={lf > 2 && lf < 18 ? 1 : 0} id="s7j1" light="#ffb070" />
          : <CelFace who="kid" f={f} x={540} y={1060} s={1.2} expr="worried" expr2="smile" mix={sm(ramp(lf, 30, 42)) * 0.4} look={[-0.4, -0.3]} tilt={Math.sin((lf - 22) * 0.35) * 6 * (lf < 40 ? 1 : 0)} id="s7k1" light="#ffb070" />}
        <Bubble x={540} y={540} t="CAN I HELP?" k={sm(ramp(lf, 2, 10)) * (1 - sm(ramp(lf, 20, 24)))} />
        <Vignette k={0.5} id="s7v1" />
      </svg>
    );
  } else if (f < D) {
    const lf = f - C;
    const k = 0.75 * sm(ramp(lf, 16, 30)) * (1 - 0.6 * sm(ramp(lf, 50, 70)));
    blooms = [{ x: 570, y: 1060, k, t0: C + 16, size: 0.9, seed: 61, energy: 0.8 }];
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={12}><Park f={f} ground={900} sunset={1} warm={1} /></Blur>
        {/* the child's knee (shorts, small leg), a little scrape that fades */}
        <g transform="translate(540 1100) scale(1.45) translate(-540 -1100)">
        <path d="M380,700 C470,700 640,700 700,760 C740,900 760,1000 730,1120 C700,1240 690,1500 680,2000 L430,2000 C430,1500 420,1240 400,1120 C370,1000 360,880 380,700 Z" fill="#d6a07a" stroke="#1e1a17" strokeWidth={7} />
        <path d="M410,1010 C470,1060 640,1060 700,1000" stroke="#a87052" strokeWidth={5} fill="none" opacity={0.6} />
        <path d="M630,760 C690,900 700,1100 680,1300" stroke="#a87052" strokeWidth={22} fill="none" opacity={0.35} />
        <path d="M220,300 L860,300 L790,820 Q560,870 330,820 Z" fill="#3a6aa8" stroke="#1e1a17" strokeWidth={7} />
        </g>
        <ellipse cx={570} cy={1060} rx={60} ry={38} fill="#d8786a" opacity={0.55 * (1 - sm(ramp(lf, 30, 60)))} />
        <Arm who="julian" from={[1260, 560]} wrist={[lerp(860, 700, sm(ramp(lf, 0, 16))), lerp(860, 1040, sm(ramp(lf, 0, 16)))]} s={0.9} back handRot={-110} curl={[0.2, 0.2, 0.2, 0.25, 0.3]} watch />
        <Vignette k={0.6} id="s7v2" />
      </svg>
    );
  } else if (f < E) {
    const lf = f - D;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={10}><Park f={f} ground={1500} sunset={1} warm={1} /></Blur>
        <CelFace who="kid" f={f} x={540} y={1060} s={1.25} expr="surprised" expr2="happy" mix={sm(ramp(lf, 4, 18))} look={[0, -0.2]} id="s7k3" light="#ffb070" />
        <Vignette k={0.5} id="s7v3" />
      </svg>
    );
  } else if (f < F) {
    const lf = f - E;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={10}><Park f={f} ground={1450} sunset={1} warm={1} /></Blur>
        <g transform={`translate(540 960) scale(${1 + lf * 0.003}) translate(-540 -960)`}>
          <CelFace who="julian" f={f} x={540} y={1000} s={1.65} expr="smile" expr2="happy" mix={sm(ramp(lf, 6, 26)) * 0.6} look={[0.3, 0.3]} turn={0.2} id="s7j4" light="#ffb070" />
        </g>
        <Vignette k={0.55} id="s7v4" />
      </svg>
    );
  } else {
    const lf = f - F;
    const pull = sm(ramp(lf, 0, 48));
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <g transform={`translate(540 1500) scale(${lerp(1.35, 1, pull)}) translate(-540 -1500)`}>
          <Park f={f} ground={1240} sunset={1} warm={1} />
          <Body who="leila" f={f} x={300} y={1660} s={0.64} id="s7l5" expr="happy" look={[0.8, 0.2]} faceTurn={0.5} />
          <Body who="julian" f={f} x={560} y={1690} s={0.7} id="s7j5" pose={{ crouch: 1, la: 20, ra: 40, rb: 30 }} expr="happy" look={[0.8, 0]} faceTurn={0.5} />
          <Body who="kid" f={f} x={790} y={1680} s={0.7} id="s7k5" expr="happy" look={[-0.8, 0]} faceTurn={-0.5} pose={{ la: 30, lb: 40 }} />
        </g>
        <rect width={W} height={H} fill="#000" opacity={sm(ramp(lf, 38, 48))} />
        <Vignette k={0.5} id="s7v5" />
      </svg>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {body}
      <AuraCanvas f={f} blooms={blooms} motes={f >= F ? { n: 60, k: 0.7 * (1 - sm(ramp(f - F, 38, 48))) } : motes} />
    </AbsoluteFill>
  );
};
