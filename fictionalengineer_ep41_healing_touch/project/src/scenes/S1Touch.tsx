// S1 THE POWER OF A SINGLE TOUCH — ECU of a fallen cyclist's worried eyes; Julian's concerned face, "Can I help?";
// wide on the quiet street; macro of their hands as golden light blooms at the contact and runs along the wrist;
// the cyclist moves his hand, amazed; Julian stares at his own glowing fingers.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, fingerPts } from "../components/cel";
import { Title } from "../components/ui";
import { Body } from "../styles/ep41/mat";
import { AuraCanvas } from "../styles/ep41/heal/aura";
import { Arm, Bicycle, Blur, BlurDefs, Bubble, Street, Vignette, lerp, ramp, sm } from "../styles/ep41/heal/sets";

const W = 1080, H = 1920;
const B = 36, C = 76, D = 112, E = 200, F = 238;
export const S1Touch: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  let body: React.ReactNode = null;
  let blooms: any[] = [];
  if (f < B) {
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={10}><Street f={f} ground={1500} /></Blur>
        <g transform={`translate(540 960) scale(${1 + f * 0.003}) translate(-540 -960)`}>
          <CelFace who="cyclist" f={f} x={540} y={1150} s={3.3} expr="worried" expr2="frightened" mix={0.4} look={[-0.3, 0.6]} id="s1c" />
        </g>
        <Vignette k={0.6} id="s1v0" />
      </svg>
    );
  } else if (f < C) {
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={8}><Street f={f} ground={1450} /></Blur>
        <g transform={`translate(540 1000) scale(${1 + (f - B) * 0.002}) translate(-540 -1000)`}>
          <CelFace who="julian" f={f} x={540} y={1060} s={1.7} expr="worried" expr2="neutral" mix={0.2} look={[-0.4, 0.4]} turn={-0.25} talk={f > B + 10 && f < B + 30 ? 1 : 0} id="s1j" />
        </g>
        <Bubble x={560} y={600} t="CAN I HELP?" k={sm(ramp(f, B + 8, B + 16))} />
        <Vignette k={0.5} id="s1v1" />
      </svg>
    );
  } else if (f < D) {
    const kneel = sm(ramp(f, C, C + 18));
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={3}><Street f={f} ground={1180} /></Blur>
        <Bicycle x={230} y={1500} s={0.9} rot={-8} f={f} spin={0.05} />
        <Body who="cyclist" f={f} x={360} y={1640} s={0.6} id="s1cb" pose={{ crouch: 1, la: 40, lb: 70, ra: 30, rb: 60, ll: 30, rl: 24 }} expr="worried" look={[0.8, 0.3]} faceTurn={0.4} />
        <Body who="julian" f={f} x={lerp(860, 700, kneel)} y={1660} s={0.66} id="s1jb" pose={{ crouch: kneel, la: 12 + kneel * 30, lb: 10 + kneel * 40, ra: 10, ll: 8, rl: 12 }} expr="worried" look={[-0.8, 0.3]} faceTurn={-0.5} />
        <Bubble x={330} y={900} t="OKAY…" k={sm(ramp(f, C + 16, C + 22))} />
        <Vignette k={0.45} id="s1v2" />
      </svg>
    );
  } else if (f < E) {
    // macro: the cyclist's forearm across the frame, Julian's hand settles over the wrist
    const lf = f - D;
    const settle = sm(ramp(lf, 0, 26));
    const jy = lerp(560, 860, settle);
    const k = sm(ramp(lf, 24, 44));
    const flow = sm(ramp(lf, 34, 80));
    blooms = [{ x: 560, y: 980, k, t0: D + 24, path: [{ x: 600, y: 990 }, { x: 760, y: 1000 }, { x: 900, y: 990 }, { x: 1010, y: 960 }], flow, tips: [], size: 1.5 }];
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={12}><Street f={f} ground={900} /></Blur>
        <rect width={W} height={H} fill="#000" opacity={0.25 + k * 0.15} />
        <g transform={`translate(540 980) scale(${1.05 + lf * 0.0016}) translate(-540 -980)`}>
          <Arm who="cyclist" from={[-160, 1060]} wrist={[700, 1000]} s={1.0} back handRot={90} curl={[0.3, lerp(0.6, 0.2, flow), lerp(0.6, 0.2, flow), lerp(0.6, 0.25, flow), lerp(0.6, 0.3, flow)]} />
          <Arm who="julian" from={[1200, jy - 520]} wrist={[620, jy]} s={1.05} back handRot={-110} curl={[0.2, 0.2, 0.15, 0.2, 0.25]} watch />
        </g>
        <Vignette k={0.65} id="s1v3" />
      </svg>
    );
  } else if (f < F) {
    const lf = f - E;
    const wig = Math.sin(lf * 0.25) * 14;
    blooms = [{ x: 560, y: 1500, k: 0.35 * (1 - sm(ramp(lf, 10, 36))), t0: D + 24, size: 0.8 }];
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={9}><Street f={f} ground={1300} /></Blur>
        <CelFace who="cyclist" f={f} x={540} y={820} s={1.45} expr="worried" expr2="amazed" mix={sm(ramp(lf, 4, 22))} look={[0, 0.7]} id="s1c2" />
        <Hand x={790} y={1760} s={1.05} rot={wig - 10} curl={[0.2, Math.max(0, Math.sin(lf * 0.3)) * 0.6, Math.max(0, Math.sin(lf * 0.3 - 0.4)) * 0.6, Math.max(0, Math.sin(lf * 0.3 - 0.8)) * 0.6, 0.3]} skin="#a87050" skinS="#784a32" />
        <Vignette k={0.5} id="s1v4" />
      </svg>
    );
  } else {
    const lf = f - F;
    const hand = { x: 700, y: 1500, s: 1.5, rot: -12, curl: [0.1, 0.05, 0.05, 0.1, 0.15], spread: 0.6 };
    const tips = [0, 1, 2, 3, 4].map((i) => { const pts = fingerPts(i, hand.curl[i], hand.spread); const q = pts[pts.length - 1]; const a = (hand.rot * Math.PI) / 180; return { x: hand.x + (q.x * Math.cos(a) - q.y * Math.sin(a)) * hand.s, y: hand.y + (q.x * Math.sin(a) + q.y * Math.cos(a)) * hand.s }; });
    blooms = [{ x: tips[2].x, y: tips[2].y + 120, k: 0.8 * (1 - 0.6 * sm(ramp(lf, 20, 40))), t0: F, tips, size: 0.8 }];
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={9}><Street f={f} ground={1250} /></Blur>
        <g transform={`translate(420 800) scale(${1 + lf * 0.004}) translate(-420 -800)`}>
          <CelFace who="julian" f={f} x={400} y={800} s={1.5} expr="shocked" expr2="amazed" mix={sm(ramp(lf, 14, 30)) * 0.6} look={[0.8, 0.9]} turn={0.3} id="s1j2" />
        </g>
        <Hand {...hand} glow={0.6} />
        <Vignette k={0.55} id="s1v5" />
      </svg>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {body}
      <AuraCanvas f={f} blooms={blooms} />
      <Title lines={[["WHAT IF YOU COULD", "#ffffff"], ["HEAL ANYONE", "#ffd27a"], ["WITH JUST ONE TOUCH?", "#ffffff"]]} k={sm(ramp(f, 4, 14)) * (1 - sm(ramp(f, C - 6, C + 2)))} y={250} size={72} />
    </AbsoluteFill>
  );
};
