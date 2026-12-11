// S4 — EVEN AN ENTIRE LIMB (0:33–0:47). Style 21 80s cel for the character moment, Style 16 boiling ink for the
// transformation. Dark lab; Adrian's left arm is a glowing incomplete silhouette; a wave of light spreads from the
// shoulder and the arm forms: outline → framework → muscle layers → skin and sleeve. Macro on the hand forming,
// a glowing leg steps (on "leg"), a stylised organ returns to a healthy glow (on "organs"), Nia watches in
// amazement, and a final wide shot with glints and bloom. Non-graphic: no wounds, never a stump.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelBloom, CelDefs, CelGrain, CelLab, Motes, Star4, celJit, clamp, held3, lerp, ramp, sm } from "../styles/ep34/styles";
import { Hand } from "../components/cel";
import { AdrianWaist, ArmPose, LegStep, NiaWaist, OrganGlow } from "../components/x_s456";
import { wcue } from "../timing";

const RAISED = (curlK: number): ArmPose => ({ a1: 20, a2: 140, curl: [curlK * 0.9, curlK, curlK, curlK, curlK], spread: 0.45 * (1 - curlK) + 0.1 });

export const S4Limb: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = held3(f);
  const j = celJit(f);
  const cArm = wcue(6, 0, "S4"), cReturn = wcue(6, 4, "S4");
  const cLeg = wcue(7, 0, "S4"), cOrg = wcue(8, 0, "S4");
  const T_MACRO = 96, T_LEG = cLeg - 4, T_OPEN = 200, T_ORG = cOrg - 4, T_NIA = cOrg + 56, T_WIDE = T_NIA + 46;
  let shot: React.ReactNode;
  let bloomOp = 0.72;
  if (f < T_MACRO) {
    // medium shot, slow orbit feel; regen 0 → ~2.3
    const regen = lerp(0.04, 2.3, sm(ramp(f, cArm - 4, T_MACRO)));
    const o = sm(ramp(f, 0, T_MACRO));
    const flash = Math.max(0, 1 - Math.abs(f - cReturn) / 8);
    shot = (
      <g>
        <CelLab f={sf} glowY={700} />
        <g transform={`translate(${j.x + lerp(-30, 20, o)} ${j.y}) scale(${lerp(1.0, 1.08, o)})`} style={{ transformOrigin: "540px 900px" }}>
          <AdrianWaist f={f} x={460} y={560} s={1.2} expr="serious" expr2="surprised" mix={sm(ramp(f, cReturn - 6, cReturn + 10))} look={[0.8, 0.5]} left={RAISED(0.25)} regen={regen} id="s4a" />
        </g>
        {flash > 0 ? <rect width={1080} height={1920} fill="#dff4ff" opacity={flash * 0.6} /> : null}
        {flash > 0 ? <Star4 x={760} y={760} s={1.6 * flash} rot={f * 2} /> : null}
      </g>
    );
  } else if (f < T_LEG) {
    // macro: the hand forming, fingers outline → filled from the wrist, then it flexes
    const k = sm(ramp(f, T_MACRO, T_MACRO + 26));
    const curl = 0.5 * (1 - Math.cos(ramp(f, T_MACRO + 20, T_LEG) * Math.PI * 2)) * 0.5;
    const fill = sm(ramp(f, T_MACRO + 6, T_MACRO + 30));
    shot = (
      <g>
        <CelLab f={sf} glowY={980} />
        <rect width={1080} height={1920} fill="#060a1c" opacity={0.5} />
        <g transform={`translate(${j.x} ${j.y})`}>
          <g opacity={0.5} filter="url(#an-air)"><Hand x={540} y={1300} s={2.1} fill={false} lineC="#8fdcff" curl={[curl, curl, curl, curl, curl]} spread={0.4} /></g>
          <defs><clipPath id="s4m-c"><circle cx={540} cy={1360} r={Math.max(0.1, fill * 1000)} /></clipPath></defs>
          <g opacity={1 - fill}><Hand x={540} y={1300} s={2.1} fill={false} lineC="#e8f8ff" curl={[curl, curl, curl, curl, curl]} spread={0.4} tipK={lerp(0.2, 1, k)} /></g>
          <g clipPath="url(#s4m-c)"><Hand x={540} y={1300} s={2.1} curl={[curl, curl, curl, curl, curl]} spread={0.4} glow={1 - fill * 0.7} watch /></g>
          <circle cx={540} cy={1360} r={fill * 1000} fill="none" stroke="#bfe8ff" strokeWidth={14} opacity={0.5 * (1 - fill)} filter="url(#an-air)" />
        </g>
      </g>
    );
  } else if (f < T_OPEN) {
    // "A missing leg could grow back" — a glowing leg forms and takes a step
    const k = sm(ramp(f, T_LEG, T_LEG + 24));
    const ph = (f - T_LEG) * 0.09;
    shot = (
      <g>
        <CelLab f={sf} glowY={1100} />
        <rect width={1080} height={1920} fill="#05081a" opacity={0.45} />
        <g transform={`translate(${j.x + (f - T_LEG) * 1.4} ${j.y})`}><LegStep f={f} x={420} y={520} s={1.05} k={k} phase={ph} /></g>
        <rect y={1340} width={1080} height={6} fill="#8fe6ff" opacity={0.6} />
      </g>
    );
  } else if (f < T_ORG) {
    // back to Adrian, the arm complete: he slowly opens and closes his hand, disbelief
    const curl = 0.5 - 0.5 * Math.cos(ramp(f, T_OPEN, T_ORG) * Math.PI * 2);
    const o = ramp(f, T_OPEN, T_ORG);
    shot = (
      <g>
        <CelLab f={sf} glowY={700} />
        <g transform={`translate(${j.x} ${j.y}) translate(540 900) scale(${lerp(1.12, 1.24, o)}) translate(-540 -900)`}>
          <AdrianWaist f={f} x={470} y={560} s={1.2} expr="surprised" look={[0.9, 0.4]} left={RAISED(curl)} regen={4} id="s4b" />
        </g>
      </g>
    );
  } else if (f < T_NIA) {
    // "Even organs could potentially rebuild themselves"
    const k = sm(ramp(f, cOrg + 6, T_NIA - 8));
    shot = (
      <g>
        <CelLab f={sf} glowY={880} />
        <rect width={1080} height={1920} fill="#0a0716" opacity={0.55} />
        <OrganGlow f={f} x={540 + j.x} y={860 + j.y} s={1.25} k={k} id="s4o" />
      </g>
    );
  } else if (f < T_WIDE) {
    // Nia watches in amazement
    shot = (
      <g>
        <CelLab f={sf} glowY={600} />
        <g transform={`translate(${j.x} ${j.y})`}>
          <NiaWaist f={f} x={540} y={600} s={1.25} expr="surprised" expr2="excited" mix={sm(ramp(f, T_NIA + 14, T_NIA + 34))} look={[-0.7, 0.2]} id="s4n" />
        </g>
      </g>
    );
  } else {
    // final wide dramatic reveal of the completed arm
    const o = ramp(f, T_WIDE, dur);
    const g1 = Math.sin(ramp(f, T_WIDE + 4, T_WIDE + 34) * Math.PI);
    bloomOp = 0.85;
    shot = (
      <g>
        <CelLab f={sf} glowY={760} />
        <g transform={`translate(${j.x} ${j.y}) translate(540 900) scale(${lerp(0.82, 0.76, o)}) translate(-540 -900)`}>
          <AdrianWaist f={f} x={540} y={600} s={1.2} expr="excited" look={[0.6, -0.2]} left={{ a1: 70, a2: 85, curl: [0, 0, 0, 0, 0], spread: 0.6 }} right={{ a1: 10, a2: 8 }} regen={4} id="s4w" />
        </g>
        {g1 > 0 ? <Star4 x={850} y={420} s={1.1 * g1} rot={f * 0.8} /> : null}
        {g1 > 0 ? <Star4 x={760} y={690} s={0.5 * g1} rot={30} /> : null}
        <Motes f={f} c="#cfefff" />
      </g>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#0b1028" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs><CelDefs f={f} /></defs>
        <g id="s4-scene">{shot}</g>
        <CelBloom href="s4-scene" op={bloomOp} />
        <CelGrain />
        {f < 4 ? <rect width={1080} height={1920} fill="#000" opacity={1 - clamp(f / 4)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
