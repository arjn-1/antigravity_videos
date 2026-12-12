// S4 NO OXYGEN, STILL ALIVE — a supervised research facility (fictional demonstration). The display's abstract O₂
// indicator falls to NONE and the glyphs inside the sealed chamber dissolve (Atmospheric Void); Theo walks, moves his
// hands, looks round and smiles at Nora; she and two researchers watch through the glass; the Bioelectric Lattice shows his
// fictional energy network still running; slow push-in to his eyes.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Body } from "../styles/ep42/mat";
import { Vignette, lerp, ramp, sm } from "../styles/ep42/env";
import { Lab, Monitor, O2Gauge, Vital } from "../styles/ep42/world";
import { VoidCanvas } from "../styles/ep42/void";
import { LatticeCanvas } from "../styles/ep42/lattice";
import { Blur, BlurDefs } from "../styles/ep42/sets";

const W = 1080, H = 1920;
const B = 62, C = 152, D = 210, E = 262, F = 330;
const o2At = (f: number) => 1 - sm(ramp(f, 10, 120));
export const S4Chamber: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const o2 = o2At(f);
  let body: React.ReactNode = null;
  let voidFx: any[] = [];
  let lat: any[] = [];
  if (f < B) {
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lab f={f} chamber={false} />
        <g transform={`translate(540 960) scale(${1.05 + f * 0.002}) translate(-540 -960)`}>
          <Monitor x={110} y={520} w={860} h={880} title="CHAMBER ATMOSPHERE · ILLUSTRATIVE">
            <O2Gauge x={430} y={420} v={o2} r={220} f={f} />
            <text x={430} y={800} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} letterSpacing={4} fill="#7fd8ff">BREATHABLE OXYGEN</text>
          </Monitor>
        </g>
        <Vignette k={0.5} id="s4v0" />
      </svg>
    );
    voidFx = [{ presence: o2, n: 30, x0: 150, y0: 580, x1: 930, y1: 1380, origin: { x: 540, y: 980 }, tint: 0.5 }];
  } else if (f < C) {
    const lf = f - B;
    const tx = 540 + Math.sin(lf * 0.03) * 160;
    const sw = Math.sin(f * 0.22) * 12;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lab f={f} />
        <Body who="theo" f={f} x={tx} y={1290} s={0.6} id="s4t" pose={{ la: 10 + sw + (lf > 50 ? 40 * Math.max(0, Math.sin(lf * 0.2)) : 0), lb: 20, ra: 10 - sw, ll: 4 + sw * 0.5, rl: 4 - sw * 0.5 }} expr={lf > 60 ? "happy" : "curious"} look={[lf > 60 ? 0 : 0.6, 0.2]} faceTurn={lf > 60 ? 0 : 0.4} />
        {/* observers on this side of the glass, backs to us */}
        <g opacity={0.95}>
          <Body who="res1" f={f} x={170} y={1900} s={0.62} id="s4r1" faceTurn={-0.3} expr="amazed" look={[0.3, -0.2]} />
          <Body who="nora" f={f} x={500} y={1940} s={0.62} id="s4n" faceTurn={0.1} expr="amazed" look={[0, -0.4]} />
          <Body who="res2" f={f} x={860} y={1900} s={0.6} id="s4r2" faceTurn={0.3} expr="surprised" look={[-0.3, -0.2]} pose={{ ra: 60, rb: 70 }} />
        </g>
        <Vignette k={0.45} id="s4v1" />
      </svg>
    );
    voidFx = [{ presence: o2, n: 60, x0: 150, y0: 360, x1: 930, y1: 1300, origin: { x: tx, y: 900 }, tint: 0.6, shafts: 0.4 }];
  } else if (f < D) {
    const lf = f - C;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lab f={f} />
        <rect width={W} height={H} fill="#06101a" opacity={0.5} />
        <CelFace who="theo" f={f} x={540} y={1000} s={1.6} expr="smile" expr2="happy" mix={sm(ramp(lf, 20, 40)) * 0.5} look={[-0.3, 0.1]} turn={-0.15} id="s4tf" light="#9fe6ff" />
        {/* glass reflections */}
        <path d="M80,200 L380,200 L80,800 Z" fill="#ffffff" opacity={0.06} /><path d="M700,1200 L1000,700 L1000,1000 L860,1300 Z" fill="#ffffff" opacity={0.05} />
        <rect x={40} y={40} width={1000} height={1840} rx={30} fill="none" stroke="#9fe6ff" strokeOpacity={0.4} strokeWidth={6} />
        <Vignette k={0.55} id="s4v2" />
      </svg>
    );
    voidFx = [{ presence: 0, n: 20, origin: { x: 540, y: 900 }, tint: 0.6 }];
  } else if (f < E) {
    const lf = f - D;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={8}><Lab f={f} /></Blur>
        <CelFace who="nora" f={f} x={300} y={820} s={1.05} expr="surprised" expr2="amazed" mix={sm(ramp(lf, 4, 20))} look={[0.5, -0.2]} turn={0.3} id="s4nf" light="#9fe6ff" />
        <CelFace who="res1" f={f} x={790} y={1260} s={1.0} expr="amazed" look={[-0.4, -0.3]} turn={-0.3} id="s4rf" light="#9fe6ff" />
        <Vignette k={0.5} id="s4v3" />
      </svg>
    );
  } else if (f < F) {
    const lf = f - E;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lab f={f} />
        <rect width={W} height={H} fill="#03080e" opacity={sm(ramp(lf, 0, 14)) * 0.75} />
        <Vital x={120} y={1500} w={360} f={f} label="ACTIVITY" val="NORMAL" />
        <Vital x={600} y={1500} w={360} f={f} c="#7fd8ff" label="AIR IN CHAMBER" val="NO O₂" />
        <Vignette k={0.5} id="s4v4" />
      </svg>
    );
    lat = [{ x0: 300, y0: 380, x1: 780, y1: 1340, activation: 1, energy: 1, outline: sm(ramp(lf, 0, 14)), seed: 3, n: 240 }];
    voidFx = [{ presence: 0, n: 10, origin: { x: 540, y: 900 }, tint: 0.4 }];
  } else {
    const lf = f - F;
    const z = 1 + sm(ramp(lf, 0, 57)) * 1.3;
    body = (
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Lab f={f} />
        <rect width={W} height={H} fill="#06101a" opacity={0.5} />
        <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
          <CelFace who="theo" f={f} x={540} y={1060} s={1.6} expr="determined" expr2="smile" mix={0.4} look={[0, 0]} id="s4te" light="#9fe6ff" blink={lf < 8 ? 1 - lf / 8 : 0} />
        </g>
        <Vignette k={0.6} id="s4v5" />
      </svg>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {body}
      <VoidCanvas f={f} fx={voidFx} />
      <LatticeCanvas f={f} l={lat} />
    </AbsoluteFill>
  );
};
void lerp;
