// S2 DISCOVERING THE ABILITY — a quiet park. Julian explains; Leila is sceptical. Her wrist has been sore since a fall;
// he asks first, she agrees. Macro: the golden pulse enters at the contact, the soreness (a faint warm tint, nothing
// graphic) fades as the light passes; she turns her wrist freely, amazed; wide two-shot with motes in the air.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { Body } from "../styles/ep41/mat";
import { AuraCanvas, Bloom } from "../styles/ep41/heal/aura";
import { Arm, Blur, BlurDefs, Bubble, Park, Vignette, lerp, ramp, sm } from "../styles/ep41/heal/sets";

const W = 1080, H = 1920;
const B = 70, C = 132, D = 252, E = 306;
export const S2Discover: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  let body: React.ReactNode = null;
  let blooms: Bloom[] = [];
  let motes: { n: number; k: number } | undefined;
  if (f < B) {
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={9}><Park f={f} ground={1350} /></Blur>
        <g transform={`translate(540 980) scale(${1 + f * 0.0018}) translate(-540 -980)`}>
          <CelFace who="julian" f={f} x={600} y={980} s={1.6} expr="excited" expr2="curious" mix={0.4} look={[-0.6, 0]} turn={-0.35} talk={f < 60 ? 1 : 0} id="s2j" />
        </g>
        {/* Leila's shoulder, out of focus in the foreground */}
        <Blur b={10}><ellipse cx={60} cy={1700} rx={260} ry={420} fill="#7e98b4" /><ellipse cx={-10} cy={1200} rx={140} ry={170} fill="#36200f" /></Blur>
        <Vignette k={0.5} id="s2v0" />
      </svg>
    );
  } else if (f < C) {
    const lf = f - B;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={9}><Park f={f} ground={1400} px={200} /></Blur>
        <CelFace who="leila" f={f} x={480} y={1000} s={1.6} expr="confused" expr2="curious" mix={sm(ramp(lf, 30, 50))} look={[0.6, 0]} turn={0.35} talk={lf > 10 && lf < 30 ? 1 : 0} id="s2l" />
        <Bubble x={500} y={520} t="A COINCIDENCE?" k={sm(ramp(lf, 8, 16)) * (1 - sm(ramp(lf, 34, 40)))} />
        <Bubble x={560} y={520} t="MAY I? YOUR WRIST…" k={sm(ramp(lf, 40, 46))} />
        <Vignette k={0.5} id="s2v1" />
      </svg>
    );
  } else if (f < D) {
    const lf = f - C;
    const settle = sm(ramp(lf, 4, 30));
    const k = sm(ramp(lf, 28, 46)) * (1 - 0.5 * sm(ramp(lf, 100, 120)));
    const flow = sm(ramp(lf, 36, 96));
    const sore = 1 - flow;
    blooms = [{ x: 520, y: 1010, k, t0: C + 28, path: [{ x: 520, y: 1010 }, { x: 380, y: 1040 }, { x: 240, y: 1060 }, { x: 80, y: 1080 }], flow, size: 1.4, seed: 4 }];
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={12}><Park f={f} ground={900} /></Blur>
        <rect width={W} height={H} fill="#000" opacity={0.2 + k * 0.2} />
        <g transform={`translate(540 1000) scale(${1.05 + lf * 0.0012}) translate(-540 -1000)`}>
          {/* Leila's forearm in from the left (dusty-blue sleeve), palm down */}
          <Arm who="leila" from={[-180, 1090]} wrist={[560, 1010]} s={0.95} back handRot={92} curl={[0.3, 0.4, 0.45, 0.5, 0.55]} />
          {/* soreness: only a faint warm tint over the wrist that fades */}
          <ellipse cx={470} cy={1015} rx={110} ry={70} fill="#e0705a" opacity={0.28 * sore} />
          <Arm who="julian" from={[1220, lerp(300, 440, settle)]} wrist={[lerp(700, 560, settle), lerp(700, 900, settle)]} s={1.0} back handRot={-120} curl={[0.2, 0.25, 0.2, 0.25, 0.3]} watch />
        </g>
        <Bubble x={330} y={520} t="GO ON." k={sm(ramp(lf, 0, 8)) * (1 - sm(ramp(lf, 26, 32)))} />
        <Vignette k={0.65} id="s2v2" />
      </svg>
    );
  } else if (f < E) {
    const lf = f - D;
    const rot = Math.sin(lf * 0.12) * 30;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={9}><Park f={f} ground={1450} /></Blur>
        <CelFace who="leila" f={f} x={460} y={860} s={1.45} expr="surprised" expr2="amazed" mix={sm(ramp(lf, 6, 24))} look={[0.9, 0.8]} turn={0.3} id="s2l2" />
        <g transform={`rotate(${rot} 820 1780)`}><Hand x={820} y={1700} s={1.0} rot={-20} curl={[0.2, 0.1, 0.1, 0.15, 0.2]} skin="#c99470" skinS="#96624a" /></g>
        <Vignette k={0.5} id="s2v3" />
      </svg>
    );
  } else {
    const lf = f - E;
    motes = { n: 40, k: 0.6 };
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Park f={f} ground={1340} px={lf * 1.5} />
        <Body who="leila" f={f} x={380} y={1620} s={0.68} id="s2lb" expr="amazed" look={[0.8, 0]} faceTurn={0.5} pose={{ la: 30, lb: 70, ra: 14 }} />
        <Body who="julian" f={f} x={700} y={1630} s={0.72} id="s2jb" expr="happy" look={[-0.8, 0]} faceTurn={-0.5} pose={{ la: 10, ra: 18 }} />
        <Vignette k={0.4} id="s2v4" />
      </svg>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {body}
      <AuraCanvas f={f} blooms={blooms} motes={motes} />
    </AbsoluteFill>
  );
};
