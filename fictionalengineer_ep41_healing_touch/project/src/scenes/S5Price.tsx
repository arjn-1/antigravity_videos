// S5 THE PRICE OF HEALING — one healing after another, the meter dropping each time; the Cellular Weave inside his own
// silhouette going dim; sweat and heavy breathing; Leila notices; his fingertips manage only a faint flicker; he sits.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, fingerPts } from "../components/cel";
import { Body } from "../styles/ep41/mat";
import { AuraCanvas, Bloom } from "../styles/ep41/heal/aura";
import { WeaveCanvas } from "../styles/ep41/heal/weave";
import { Bench, Blur, BlurDefs, EnergyMeter, Park, Vignette, lerp, ramp, sm } from "../styles/ep41/heal/sets";

const W = 1080, H = 1920;
const A2 = 64, WV = 128, FACE = 196, LEI = 250, TIPS = 300, SIT = 352;
// energy over the scene: three drops, then a last failed try
export const energyAt = (f: number) => 1 - 0.18 * sm(ramp(f, 10, 50)) - 0.22 * sm(ramp(f, A2 + 6, A2 + 50)) - 0.3 * sm(ramp(f, WV + 4, WV + 64)) - 0.18 * sm(ramp(f, TIPS + 6, TIPS + 40));
export const S5Price: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const en = energyAt(f);
  let body: React.ReactNode = null;
  let blooms: Bloom[] = [];
  let meter = true;
  if (f < WV) {
    const i = f < A2 ? 0 : 1;
    const lf = f - (i ? A2 : 0);
    const who = i ? "cyclist" : "runner";
    const k = sm(ramp(lf, 4, 14)) * (1 - sm(ramp(lf, 44, 60)));
    blooms = [{ x: 600, y: 1170, k, t0: i ? A2 : 0, energy: en, size: 0.9, seed: 30 + i }];
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Park f={f} ground={1250} px={200 + i * 500} />
        <Body who={who} f={f} x={780} y={1690} s={0.7} id={`s5p${i}`} expr="worried" expr2="smile" mix={sm(ramp(lf, 20, 40))} look={[-0.8, 0]} faceTurn={-0.5} pose={{ la: 14, ra: 10 }} />
        <Body who="julian" f={f} x={420} y={1700} s={0.72} id={`s5j${i}`} expr={i ? "exhausted" : "determined"} look={[0.8, 0]} faceTurn={0.5} pose={{ ra: 74, rb: 10, la: 10, lean: i ? -3 : 0 }} sweat={i ? 0.6 : 0} />
        <Vignette k={0.45} id={`s5v${i}`} />
      </svg>
    );
  } else if (f < FACE) {
    const lf = f - WV;
    meter = true;
    body = (
      <>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #241a2a 0%, #07060c 72%)" }} />
        <WeaveCanvas f={f} weaves={[{ x0: 190, y0: 380, x1: 890, y1: 1640, cell: 30, entry: { x: 790, y: 1110 }, front: 1, flow: 1, energy: lerp(0.62, 0.22, sm(ramp(lf, 0, 60))) * (0.85 + 0.15 * Math.sin(f * 0.7)), silhouette: true, seed: 41 }]} />
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <text x={540} y={1760} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill="#fff" stroke="#02040a" strokeWidth={7} paintOrder="stroke" opacity={sm(ramp(lf, 6, 18))}>EVERY HEALING</text>
          <text x={540} y={1826} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill="#ffb070" stroke="#02040a" strokeWidth={7} paintOrder="stroke" opacity={sm(ramp(lf, 10, 22))}>COSTS ENERGY.</text>
          <Vignette k={0.6} id="s5vw" />
        </svg>
      </>
    );
  } else if (f < LEI) {
    const lf = f - FACE;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={10}><Park f={f} ground={1500} px={900} /></Blur>
        <rect width={W} height={H} fill="#1a1020" opacity={0.25} />
        <g transform={`translate(540 960) scale(${1 + lf * 0.003}) translate(-540 -960)`}>
          <CelFace who="julian" f={f} x={540} y={1000 + Math.sin(f * 0.35) * 8} s={1.7} expr="exhausted" look={[0, 0.5]} talk={0.6} sweat={1} id="s5jf" />
        </g>
        <Vignette k={0.6} id="s5vf" />
      </svg>
    );
  } else if (f < TIPS) {
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={10}><Park f={f} ground={1500} px={700} /></Blur>
        <rect width={W} height={H} fill="#1a1020" opacity={0.2} />
        <CelFace who="leila" f={f} x={520} y={980} s={1.6} expr="worried" look={[0.7, 0.2]} turn={0.35} talk={f - LEI > 20 && f - LEI < 36 ? 1 : 0} id="s5lf" />
        <Vignette k={0.55} id="s5vl" />
      </svg>
    );
  } else if (f < SIT) {
    const lf = f - TIPS;
    const hand = { x: 560, y: 1380, s: 1.7, rot: -8, curl: [0.2, 0.12, 0.12, 0.18, 0.25], spread: 0.45 };
    const tr = Math.sin(f * 2.1) * 3;
    const tips = [1, 2, 3].map((i) => { const pts = fingerPts(i, hand.curl[i], hand.spread); const q = pts[pts.length - 1]; const a = (hand.rot * Math.PI) / 180; return { x: hand.x + tr + (q.x * Math.cos(a) - q.y * Math.sin(a)) * hand.s, y: hand.y + (q.x * Math.sin(a) + q.y * Math.cos(a)) * hand.s }; });
    const flick = Math.max(0, Math.sin(lf * 0.6)) * (1 - sm(ramp(lf, 14, 40)));
    blooms = [{ x: tips[1].x, y: tips[1].y + 40, k: 0.5 * flick, t0: TIPS, energy: 0.1, tips, size: 0.6, seed: 44 }];
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={12}><Park f={f} ground={1300} px={700} /></Blur>
        <rect width={W} height={H} fill="#140c18" opacity={0.35} />
        <g transform={`translate(${tr} 0)`}><Hand {...hand} glow={0.3 * flick} /></g>
        <rect x={340} y={1380} width={440} height={600} rx={40} fill="#1e2a44" stroke="#1e1a17" strokeWidth={6} />
        <Vignette k={0.6} id="s5vt" />
      </svg>
    );
  } else {
    const lf = f - SIT;
    meter = lf < 20;
    const sit = sm(ramp(lf, 0, 26));
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Park f={f} ground={1260} px={700} />
        <rect width={W} height={H} fill="#1a1428" opacity={0.18} />
        <Bench x={520} y={1440} s={0.85} />
        <Body who="julian" f={f} x={470} y={lerp(1460, 1590, sit)} s={0.72} id="s5js" pose={{ crouch: sit, la: 30 * sit, lb: 50 * sit, ra: 30 * sit, rb: 50 * sit, lean: 6 * sit }} expr="exhausted" look={[0, 0.6]} faceTurn={0} sweat={1} />
        <Body who="leila" f={f} x={lerp(900, 760, sm(ramp(lf, 4, 30)))} y={1680} s={0.66} id="s5ls" expr="worried" look={[-0.8, 0.3]} faceTurn={-0.5} pose={{ la: 10, ra: 50, rb: 20 }} />
        <Vignette k={0.5} id="s5vs" />
      </svg>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {body}
      <AuraCanvas f={f} blooms={blooms} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <EnergyMeter x={280} y={240} v={en} k={meter ? sm(ramp(f, 4, 14)) : 0} f={f} label="JULIAN'S ENERGY" />
      </svg>
    </AbsoluteFill>
  );
};
