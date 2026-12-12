// S7 THE CHOICE — sunset on the cliff. Nina asks which animal first; Alex smiles, spreads his arms, re-forms into the
// eagle and launches toward the sun; the camera pulls back; cut to black; the question; FictionalEngineer.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { CreatureCanvas } from "../styles/ep40/creature/CreatureCanvas";
import { LIGHTS, Shot, onGround, eagle, human, morph, still, xform, placeAt } from "../styles/ep40/creature/creature";
import { Cliff, Clouds, FarBird, Ranges, Sky, Vignette, lerp, ramp, sm } from "../styles/ep40/creature/env";

const W = 1080, H = 1920;
const SANS = "Montserrat";
const NINA = 70, ALEX = 150, WIDE = 196, BLACK = 312, END = 352;
const SunsetBG: React.FC<{ f: number; id: string; pull: number; dy?: number }> = ({ f, id, pull, dy = 0 }) => (
  <g transform={`translate(540 ${1100 + dy}) scale(${1.25 - pull * 0.25}) translate(-540 -1100)`}>
    <Sky id={id} stops={[[0, "#2a2850"], [0.3, "#8a4a6a"], [0.5, "#f0805a"], [0.62, "#ffc26a"]]} sun={{ x: 760, y: 1080, r: 60, c: "#fff0c0", glow: "#ffb060", k: 1.2 }} />
    <Clouds f={f} y={760} c="#ff9a7a" op={0.45} seed={21} speed={0.2} />
    <Ranges id={`${id}r`} pan={f * 0.3} layers={[
      { y: 1190, amp: 300, scale: 240, c: "#7a4a5a", sharp: 0.6, seed: 71, par: 0.15, rim: "#ffb070" },
      { y: 1330, amp: 230, scale: 190, c: "#4a2c40", sharp: 0.5, seed: 73, par: 0.3, rim: "#ff9a5a" },
      { y: 1520, amp: 160, scale: 150, c: "#2a1a28", seed: 75, par: 0.6 },
    ]} />
    <Cliff x0={-100} x1={520} y={1380} c="#1e1218" light="#ff9a5a" dark="#0a0608" seed={18} />
  </g>
);
export const S7Sunset: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  if (f >= BLACK) {
    const q = sm(ramp(f, BLACK + 4, BLACK + 18)), e = sm(ramp(f, END, END + 14));
    return (
      <AbsoluteFill style={{ background: "#020306" }}>
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <g opacity={q} transform={`translate(540 800) scale(${0.92 + 0.08 * q}) translate(-540 -800)`}>
            <text x={540} y={720} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={84} fill="#ffffff">WHICH ANIMAL</text>
            <text x={540} y={826} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={84} fill="#ffd23f">WOULD YOU BECOME?</text>
            <g transform="translate(540 960)" fill="#cfd8e4" opacity={0.85}>
              <path d="M-200,0 q20,-14 40,0 q20,-14 40,0" stroke="#cfd8e4" strokeWidth={6} fill="none" />
              <ellipse cx={-50} cy={0} rx={34} ry={12} /><path d="M-84,0 l-14,-10 v20 Z" />
              <path d="M40,6 q30,-26 70,-6 q14,4 24,0 l-6,12 q-40,10 -88,-6 Z" />
              <path d="M170,10 q10,-30 30,-20 q20,10 0,20 q-10,10 10,20 M180,14 q-10,10 0,22 M196,14 q4,14 -4,22" stroke="#cfd8e4" strokeWidth={5} fill="none" />
            </g>
          </g>
          <g opacity={e}>
            <text x={540} y={1300} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={70}><tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>
            <text x={540} y={1360} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={5} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
            <text x={540} y={1700} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#7d8798">A fictional "what if". Animal facts are simplified for the story.</text>
            <text x={540} y={1732} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={20} fill="#5d6a80">Custom styles 90 · 91 built on deenukhan/animation-styles (MIT)</text>
          </g>
        </svg>
      </AbsoluteFill>
    );
  }
  if (f < WIDE) {
    // two-shot then close-ups
    const nina = f >= NINA && f < ALEX, alex = f >= ALEX;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <SunsetBG f={f} id="s7a" pull={0} />
          {!nina && !alex ? (
            <g>
              {/* the two of them, backlit, sitting on the edge */}
              <g transform="translate(220 1384)">
                <ellipse cx={0} cy={-150} rx={56} ry={64} fill="#140c10" /><path d="M-60,-120 Q-90,-40 -70,0 L70,0 Q90,-40 60,-120 Z" fill="#140c10" /><path d="M-62,-130 Q-90,-90 -76,-60" stroke="#140c10" strokeWidth={30} fill="none" />
                <path d="M-56,-150 a58,64 0 0 1 112,0" stroke="#ff9a5a" strokeWidth={4} fill="none" />
                <rect x={-80} y={-110} width={22} height={70} rx={8} fill="#2a2018" />
              </g>
              <g transform="translate(400 1384)">
                <ellipse cx={0} cy={-168} rx={58} ry={66} fill="#140c10" /><path d="M-66,-130 Q-96,-40 -76,0 L76,0 Q96,-40 66,-130 Z" fill="#140c10" />
                <path d="M-58,-168 a60,66 0 0 1 116,0" stroke="#ff9a5a" strokeWidth={4} fill="none" />
              </g>
              <FarBird x={700 + f * 1.4} y={900} s={0.9} f={f} c="#2a1418" />
            </g>
          ) : null}
          {nina ? <g transform={`translate(540 1000) scale(${1 + (f - NINA) * 0.002}) translate(-540 -1000)`}>
            <rect width={W} height={H} fill="#2a1420" opacity={0.35} />
            <CelFace who="nina" f={f} x={540} y={1000} s={1.5} expr="curious" expr2="happy" mix={sm(ramp(f, NINA + 40, NINA + 70)) * 0.5} look={[0.5, 0]} turn={0.4} talk={f < NINA + 40 ? 1 : 0} id="s7n" light="#ffb070" />
            <g opacity={sm(ramp(f, NINA + 6, NINA + 16))} transform="translate(560 420)">
              <path d="M-300,-70 h600 a40,40 0 0 1 40,40 v80 a40,40 0 0 1 -40,40 h-360 l-60,60 l10,-60 h-190 a40,40 0 0 1 -40,-40 v-80 a40,40 0 0 1 40,-40 Z" fill="#fff8ec" stroke="#1e1a17" strokeWidth={6} />
              <text x={0} y={32} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={50} fill="#1e1a17">SO… WHICH ONE FIRST?</text>
            </g>
          </g> : null}
          {alex ? <g transform={`translate(540 1000) scale(${1 + (f - ALEX) * 0.003}) translate(-540 -1000)`}>
            <rect width={W} height={H} fill="#2a1420" opacity={0.35} />
            <CelFace who="alex" f={f} x={540} y={1000} s={1.5} expr="happy" expr2="excited" mix={sm(ramp(f, ALEX + 10, ALEX + 30)) * 0.6} look={[0.6, -0.4]} turn={-0.3} id="s7al" light="#ffb070" />
          </g> : null}
          <Vignette k={0.55} id="s7av" />
        </svg>
      </AbsoluteFill>
    );
  }
  // wide: morph to eagle and launch toward the sun; pull back
  const lf = f - WIDE;
  const arms = sm(ramp(lf, 0, 20));
  const H0 = human({ armL: lerp(8, 80, arms), armR: lerp(8, 80, arms), lean: 4 });
  const flapStart = 58;
  const flap = lf > flapStart ? (lf - flapStart) * 0.42 : 0;
  const launch = sm(ramp(lf, 64, 116));
  const E = onGround(xform(eagle({ spread: 1, glide: lf > flapStart - 6 ? 0 : 1, flap, legsDown: 1 - launch, pitch: lerp(0, 14, launch) }), 1.5));
  const m = morph(H0, E, sm(ramp(lf, 12, 64)));
  const pull = sm(ramp(lf, 50, 116));
  const lx = launch * launch * 620, ly = launch * 420, lz = -launch * 700;
  const shot: Shot = {
    m, place: placeAt(lx, ly, lz, -launch * 20),
    cam: { target: [0, 95, 0], elev: 6, yaw: -18, dist: 1500, scale: lerp(2.8, 1.7, pull), shiftX: -100 + pull * 40, shiftY: 120 - pull * 30 },
    light: LIGHTS.sunset, frontGlow: [1.8, 0.9, 0.4],
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <SunsetBG f={f} id="s7w" pull={pull} dy={-pull * 40} />
      </svg>
      <CreatureCanvas shot={shot} ss={0.62} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <rect width={W} height={H} fill="#000" opacity={sm(ramp(lf, 104, 116))} />
        <Vignette k={0.55} id="s7wv" />
      </svg>
    </AbsoluteFill>
  );
};
