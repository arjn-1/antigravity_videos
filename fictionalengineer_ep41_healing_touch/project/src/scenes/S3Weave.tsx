// S3 HOW THE HEALING WORKS (fiction) — Cellular Weave: a translucent silhouette, golden energy entering through the
// hand and running out along branching pathways; push in to the wrist where a disordered patch re-forms; then two
// patches side by side — a minor one heals with little energy, a serious one drains far more; back to the real world.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Hand } from "../components/cel";
import { WeaveCanvas, Weave } from "../styles/ep41/heal/weave";
import { AuraCanvas } from "../styles/ep41/heal/aura";
import { Blur, BlurDefs, EnergyMeter, Label, Park, Vignette, lerp, ramp, sm } from "../styles/ep41/heal/sets";

const W = 1080, H = 1920;
const B = 52, C = 196, D = 316;
const BG = "radial-gradient(ellipse at 50% 45%, #0e2a44 0%, #050b18 70%)";
export const S3Weave: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  if (f < D) {
    let weaves: Weave[] = [];
    let ui: React.ReactNode = null;
    if (f < C) {
      const zoom = lerp(1, 3.2, sm(ramp(f, B - 10, B + 50)));
      const entry = { x: 804, y: 1095 };
      weaves = [{ x0: 140, y0: 260, x1: 940, y1: 1700, cell: 30, entry, front: sm(ramp(f, 8, 170)) * 0.9, flow: sm(ramp(f, 4, 120)), silhouette: true, zoom, damage: [{ x: 760, y: 1060, r: 70 }], seed: 7 }];
      ui = (
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <Label x={120} y={320} t="HEALING ENERGY" k={sm(ramp(f, 16, 28)) * (1 - sm(ramp(f, 100, 110)))} />
          <Label x={120} y={320} t="RECONSTRUCTION" k={sm(ramp(f, 110, 122))} c="#8fe6ff" />
          <text x={540} y={1840} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={22} fill="#7f9ab8" opacity={0.9}>A symbolic visual — fictional, not real biology</text>
        </svg>
      );
    } else {
      // minor vs serious, side by side
      const lf = f - C;
      const fr = sm(ramp(lf, 6, 70)), fr2 = sm(ramp(lf, 6, 118)) * 0.82;
      const e1 = 1 - 0.12 * sm(ramp(lf, 6, 70)), e2 = 1 - 0.7 * sm(ramp(lf, 6, 118));
      weaves = [
        { x0: 50, y0: 560, x1: 520, y1: 1300, cell: 34, entry: { x: 285, y: 930 }, front: fr, flow: fr, damage: [{ x: 300, y: 940, r: 90 }], seed: 11 },
        { x0: 560, y0: 560, x1: 1030, y1: 1300, cell: 34, entry: { x: 795, y: 930 }, front: fr2, flow: fr2, energy: lerp(1, 0.55, sm(ramp(lf, 40, 118))), damage: [{ x: 800, y: 900, r: 230 }, { x: 700, y: 1150, r: 160 }], seed: 12 },
      ];
      ui = (
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <rect x={50} y={560} width={470} height={740} rx={24} fill="none" stroke="#8fe6ff" strokeOpacity={0.5} strokeWidth={3} />
          <rect x={560} y={560} width={470} height={740} rx={24} fill="none" stroke="#ffb070" strokeOpacity={0.6} strokeWidth={3} />
          <text x={285} y={530} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} letterSpacing={4} fill="#bff2ff">MINOR</text>
          <text x={795} y={530} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} letterSpacing={4} fill="#ffd0a0">SERIOUS</text>
          <g transform="translate(60 1420) scale(0.82)"><EnergyMeter x={0} y={0} v={e1} k={sm(ramp(lf, 0, 10))} f={f} /></g>
          <g transform="translate(570 1420) scale(0.82)"><EnergyMeter x={0} y={0} v={e2} k={sm(ramp(lf, 0, 10))} f={f} /></g>
          <text x={540} y={380} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={50} fill="#fff" opacity={sm(ramp(lf, 4, 16))}>MORE DAMAGE = MORE ENERGY</text>
          <text x={540} y={1840} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={22} fill="#7f9ab8">A symbolic visual — fictional, not real biology</text>
        </svg>
      );
    }
    return (
      <AbsoluteFill style={{ background: BG }}>
        <WeaveCanvas f={f} weaves={weaves} />
        {ui}
        <svg width={W} height={H} style={{ position: "absolute" }}><Vignette k={0.6} id="s3v" /></svg>
      </AbsoluteFill>
    );
  }
  // back to the real world: the hand moves normally
  const lf = f - D;
  const wave = (i: number) => Math.max(0, Math.sin(lf * 0.22 - i * 0.5)) * 0.7;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <BlurDefs />
        <Blur b={10}><Park f={f} ground={1100} /></Blur>
        <g transform={`translate(540 1000) scale(${lerp(1.3, 1, sm(ramp(lf, 0, 30)))}) translate(-540 -1000)`}>
          <Hand x={540} y={1240} s={1.7} rot={-6} curl={[wave(0) * 0.6, wave(1), wave(2), wave(3), wave(4)]} spread={0.4} skin="#c99470" skinS="#96624a" />
          <rect x={400} y={1240} width={280} height={700} rx={40} fill="#7e98b4" stroke="#1e1a17" strokeWidth={6} transform="translate(0 200)" />
        </g>
        <Label x={120} y={320} t="RECOVERY" k={sm(ramp(lf, 8, 20))} c="#9cffb0" />
        <Vignette k={0.5} id="s3v2" />
      </svg>
      <AuraCanvas f={f} blooms={[]} motes={{ n: 30, k: 0.5 * (1 - sm(ramp(lf, 20, 60))) }} />
    </AbsoluteFill>
  );
};
