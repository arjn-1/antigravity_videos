// S4 YOU COULD HELP SO MANY PEOPLE — walking through the park; an elderly man on a bench holding his sore knee; Julian
// asks, the man agrees; macro of the hand on the knee as warm light spreads down the leg; relief; he stands and walks a
// few comfortable steps and smiles. Quick montage: an injured hand, a runner after a fall, a tired athlete's arm.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { Body } from "../styles/ep41/mat";
import { AuraCanvas, Bloom } from "../styles/ep41/heal/aura";
import { Arm, Bench, Blur, BlurDefs, Bubble, Park, Vignette, lerp, ramp, sm } from "../styles/ep41/heal/sets";

const W = 1080, H = 1920;
const B = 56, C = 104, D = 150, E = 238, F = 302;
const MONT = [302, 340, 378, 416];
export const S4Park: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  let body: React.ReactNode = null;
  let blooms: Bloom[] = [];
  if (f < B) {
    const walk = f * 4;
    const sw = (k: number) => Math.sin(f * 0.25 + k) * 14;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Park f={f} ground={1300} px={walk} />
        <Bench x={850 - walk * 0.9} y={1420} s={0.55} />
        <Body who="elder" f={f} x={850 - walk * 0.9} y={1530} s={0.5} id="s4e0" pose={{ crouch: 1, la: 40, lb: 60, ra: 30, rb: 70 }} expr="worried" look={[-0.5, 0.6]} faceTurn={-0.3} />
        <Body who="leila" f={f} x={330} y={1680} s={0.68} id="s4l0" expr="neutral" look={[0.8, 0]} faceTurn={0.5} pose={{ la: 10 + sw(0) * 0.5, ra: 10 - sw(0) * 0.5, ll: 4 + sw(1) * 0.5, rl: 4 - sw(1) * 0.5 }} />
        <Body who="julian" f={f} x={560} y={1690} s={0.72} id="s4j0" expr="curious" look={[0.9, 0]} faceTurn={0.6} pose={{ la: 10 - sw(0.5) * 0.5, ra: 10 + sw(0.5) * 0.5, ll: 4 - sw(1.5) * 0.5, rl: 4 + sw(1.5) * 0.5 }} />
        <Vignette k={0.4} id="s4v0" />
      </svg>
    );
  } else if (f < C) {
    const lf = f - B;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={9}><Park f={f} ground={1450} px={240} /></Blur>
        <CelFace who="elder" f={f} x={540} y={960} s={1.6} expr="worried" expr2="exhausted" mix={0.4} look={[0.5, 0.7]} turn={0.2} id="s4e1" />
        <Bubble x={560} y={460} t="MAY I HELP?" k={sm(ramp(lf, 14, 22))} />
        <Vignette k={0.5} id="s4v1" />
      </svg>
    );
  } else if (f < D) {
    const lf = f - C;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={4}><Park f={f} ground={1250} px={240} /></Blur>
        <Bench x={460} y={1420} s={0.85} />
        <Body who="elder" f={f} x={430} y={1600} s={0.72} id="s4e2" pose={{ crouch: 1, la: 40, lb: 70, ra: 34, rb: 70 }} expr="worried" expr2="smile" mix={sm(ramp(lf, 10, 30)) * 0.4} look={[0.9, 0.3]} faceTurn={0.4} />
        <Body who="julian" f={f} x={760} y={1700} s={0.74} id="s4j2" pose={{ crouch: 1, la: 30, lb: 50, ra: 14 }} expr="smile" look={[-0.9, -0.3]} faceTurn={-0.5} />
        <Bubble x={380} y={700} t="PLEASE." k={sm(ramp(lf, 6, 14))} />
        <Vignette k={0.45} id="s4v2" />
      </svg>
    );
  } else if (f < E) {
    // macro: Julian's palm on the knee, the light spreads down the shin
    const lf = f - D;
    const k = sm(ramp(lf, 14, 32)) * (1 - 0.5 * sm(ramp(lf, 70, 88)));
    const flow = sm(ramp(lf, 22, 80));
    blooms = [{ x: 560, y: 900, k, t0: D + 14, path: [{ x: 560, y: 900 }, { x: 600, y: 1150 }, { x: 640, y: 1400 }, { x: 660, y: 1680 }], flow, size: 1.4, seed: 9 }];
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={12}><Park f={f} ground={700} /></Blur>
        <rect width={W} height={H} fill="#000" opacity={0.2 + 0.2 * k} />
        <g transform={`translate(540 1000) scale(${1 + lf * 0.0012}) translate(-540 -1000)`}>
          {/* thigh coming toward camera, knee, shin going down (dark trousers) */}
          <path d="M-120,520 C120,560 420,700 620,860 C760,980 760,1120 720,1300 L700,2000 L470,2000 L470,1300 C470,1120 430,1040 330,980 C150,880 -40,820 -160,800 Z" fill="#2a2a30" stroke="#1e1a17" strokeWidth={7} />
          <path d="M460,860 C580,880 680,960 700,1080" stroke="#4a4a52" strokeWidth={10} fill="none" opacity={0.6} />
          <ellipse cx={-40} cy={820} rx={210} ry={300} fill="#6a4a30" stroke="#1e1a17" strokeWidth={7} />
          <Arm who="julian" from={[1250, 380]} wrist={[lerp(720, 640, sm(ramp(lf, 0, 16))), lerp(700, 830, sm(ramp(lf, 0, 16)))]} s={1.0} back handRot={-150} curl={[0.15, 0.15, 0.15, 0.2, 0.25]} watch />
        </g>
        <Vignette k={0.6} id="s4v3" />
      </svg>
    );
  } else if (f < F) {
    const lf = f - E;
    const up = sm(ramp(lf, 22, 40)), step = Math.max(0, lf - 40);
    const sw = Math.sin(step * 0.25) * 12 * (step > 0 ? 1 : 0);
    body = lf < 22 ? (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={9}><Park f={f} ground={1450} px={240} /></Blur>
        <CelFace who="elder" f={f} x={540} y={960} s={1.6} expr="surprised" expr2="happy" mix={sm(ramp(lf, 4, 18))} look={[0.4, 0.2]} turn={0.2} id="s4e4" />
        <Vignette k={0.5} id="s4v4" />
      </svg>
    ) : (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Park f={f} ground={1250} px={240} />
        <Bench x={320} y={1440} s={0.6} />
        <Body who="elder" f={f} x={320 + step * 3} y={lerp(1560, 1460, up)} s={0.56} id="s4e5" pose={{ crouch: 1 - up, la: 14, ra: 14, ll: 4 + sw * 0.5, rl: 4 - sw * 0.5 }} expr="happy" look={[0.7, 0]} faceTurn={0.4} />
        <Body who="leila" f={f} x={780} y={1650} s={0.62} id="s4l5" expr="amazed" expr2="happy" mix={0.4} look={[-0.8, 0]} faceTurn={-0.5} pose={{ la: 20, lb: 60 }} />
        <Body who="julian" f={f} x={560} y={1690} s={0.66} id="s4j5" expr="happy" look={[-0.7, 0]} faceTurn={-0.4} pose={{ la: 10, ra: 10 }} />
        <Bubble x={420} y={820} t="THANK YOU." k={sm(ramp(lf, 48, 56))} />
        <Vignette k={0.4} id="s4v5" />
      </svg>
    );
  } else {
    // montage
    const i = f < MONT[1] ? 0 : f < MONT[2] ? 1 : 2;
    const lf = f - MONT[i];
    const who = (["cyclist", "runner", "athlete"] as const)[i];
    const relief = sm(ramp(lf, 12, 30));
    const contact = [{ x: 560, y: 1500 }, { x: 760, y: 1450 }, { x: 330, y: 1460 }][i];
    blooms = [{ x: contact.x, y: contact.y, k: sm(ramp(lf, 2, 10)) * (1 - 0.6 * relief), t0: MONT[i], size: 1.0, seed: 20 + i }];
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={10}><Park f={f + i * 30} ground={1300 + i * 60} px={i * 400} /></Blur>
        <g transform={`translate(540 900) scale(${1.02 + lf * 0.003}) translate(-540 -900)`}>
          <CelFace who={who} f={f} x={540} y={820} s={1.35} expr={i === 2 ? "exhausted" : "worried"} expr2="smile" mix={relief} look={[0, 0.5]} turn={i === 1 ? 0.3 : -0.2} id={`s4m${i}`} sweat={i === 2 ? 1 - relief : 0} />
          {i === 0 ? <Hand x={560} y={1600} s={1.1} rot={-10} curl={[0.3, 0.5 * (1 - relief), 0.5 * (1 - relief), 0.5 * (1 - relief), 0.4]} skin="#a87050" skinS="#784a32" /> : null}
          {i === 0 ? <Arm who="julian" from={[1250, 1900]} wrist={[620, 1560]} s={0.8} back handRot={-60} watch /> : null}
          {i === 1 ? <Arm who="julian" from={[1250, 1500]} wrist={[780, 1450]} s={0.8} back handRot={-100} watch /> : null}
          {i === 2 ? <Arm who="julian" from={[-200, 1700]} wrist={[320, 1460]} s={0.8} back handRot={60} flip /> : null}
        </g>
        <Vignette k={0.5} id={`s4vm${i}`} />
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
