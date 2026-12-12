// S1 THE FIRST TRANSFORMATION — golden hour on a high cliff. An eagle sweeps past Alex; close-up of his amazed face;
// he spreads his arms and the shared rig re-forms: fingertips to primaries, arms to wings, head to an eagle's head,
// torso and legs last; the eagle launches off the edge.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Title } from "../components/ui";
import { CreatureCanvas } from "../styles/ep40/creature/CreatureCanvas";
import { LIGHTS, Shot, onGround, eagle, human, morph, still, xform, placeAt } from "../styles/ep40/creature/creature";
import { Cliff, Clouds, FarBird, Ranges, Sky, Vignette, clamp, lerp, ramp, sm } from "../styles/ep40/creature/env";

const W = 1080, H = 1920;
const CUT_A = 74, CUT_B = 116;
export const S1Cliff: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const close = f >= CUT_A && f < CUT_B;
  // ---- 3D ----
  const arms = sm(ramp(f, 120, 150));
  const H0 = human({ armL: lerp(8, 78, arms), armR: lerp(8, 78, arms), reachF: lerp(0, 10, arms), lean: lerp(0, 6, arms) });
  const flap = f > 214 ? (f - 214) * 0.42 : 0;
  const launch = sm(ramp(f, 236, 291));
  const glide = 1 - sm(ramp(f, 206, 226));
  const E = onGround(xform(eagle({ spread: 1, glide, flap, legsDown: 1 - launch, pitch: lerp(0, 10, launch) }), 1.5));
  const mt = sm(ramp(f, 138, 232));
  const m = mt <= 0 ? still(H0) : morph(H0, E, mt);
  const lx = launch * launch * 520, ly = launch * 260 + Math.sin(flap) * 6 * launch;
  // a wild eagle sweeps past early on
  const pe = ramp(f, 10, 80);
  const wild = f < CUT_A ? { m: still(eagle({ flap: f * 0.36, glide: 0.35, pitch: -4 })), place: placeAt(lerp(-700, 800, pe), lerp(160, 120, pe) + Math.sin(pe * 3) * 20, 200, 0, -6, 1.45) } : null;
  const orbit = sm(ramp(f, CUT_B, 291));
  const shot: Shot = {
    m, place: placeAt(lx, ly, 0),
    cam: { target: [lx * 0.45, 95 + ly * 0.4, 0], elev: lerp(4, 9, orbit), yaw: lerp(-28, 22, orbit), dist: 1500, scale: lerp(2.6, 3.0, orbit), shiftX: lerp(-120, -60, orbit), shiftY: 100 },
    light: LIGHTS.golden, frontGlow: [1.4, 1.0, 0.55],
    extra: wild ? [{ m: wild.m, place: wild.place }] : [],
  };
  // background parallax follows the camera yaw a little
  const pan = f * 0.6 + orbit * 120 + lx * 0.25;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {!close ? (
        <>
          <svg width={W} height={H} style={{ position: "absolute" }}>
            <Sky id="s1" stops={[[0, "#3d5a86"], [0.38, "#c98a6a"], [0.58, "#f3b46a"], [0.7, "#f7d39a"]]} sun={{ x: 820, y: 1060, r: 46, c: "#fff3cf", glow: "#ffd28a" }} />
            <Clouds f={f} y={520} c="#f6c79a" op={0.35} />
            <Ranges id="s1r" pan={pan} lift={ly * 0.15} layers={[
              { y: 1130, amp: 380, scale: 240, c: "#b98a7a", sharp: 0.6, seed: 2, par: 0.15 },
              { y: 1230, amp: 300, scale: 200, c: "#8c6668", sharp: 0.5, seed: 5, par: 0.3, rim: "#ffcf9a" },
              { y: 1400, amp: 240, scale: 170, c: "#5a4250", sharp: 0.4, seed: 8, par: 0.5, rim: "#ffb070" },
              { y: 1620, amp: 160, scale: 140, c: "#3a2c38", seed: 11, par: 0.8 },
            ]} />
            <FarBird x={300 + f * 1.2} y={820} s={0.8} f={f} c="#4a3530" />
            <g transform={`translate(${-orbit * 60 - lx * 0.6} ${ly * 0.5})`}>
              <Cliff x0={-80} x1={560} y={1352} c="#3b2a22" light="#e0a070" dark="#1a120e" seed={6} />
            </g>
          </svg>
          <CreatureCanvas shot={shot} ss={0.62} />
          <svg width={W} height={H} style={{ position: "absolute" }}>
            {/* foreground grass at the cliff lip */}
            <g transform={`translate(${-orbit * 60 - lx * 0.6} ${ly * 0.5})`}>
              {Array.from({ length: 30 }, (_, i) => { const x = -40 + i * 20, h = 18 + ((i * 37) % 23); const s = Math.sin(f * 0.07 + i) * 4; return <path key={i} d={`M${x - 4},1360 Q${x + s},${1360 - h * 0.6} ${x + s * 2},${1360 - h} Q${x + 2},${1360 - h * 0.4} ${x + 4},1360 Z`} fill={i % 3 ? "#5a4a26" : "#a6894a"} />; })}
            </g>
            <Vignette k={0.55} id="s1v" />
          </svg>
        </>
      ) : (
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <Sky id="s1c" stops={[[0, "#5f6f96"], [0.5, "#e7a978"], [1, "#f6cf96"]]} />
          <FarBird x={lerp(200, 1000, ramp(f, CUT_A, CUT_B))} y={lerp(560, 420, ramp(f, CUT_A, CUT_B))} s={2.4} f={f} c="#3a2a22" />
          <g transform={`translate(540 1060) scale(${1 + (f - CUT_A) * 0.004}) translate(-540 -1060)`}>
            <CelFace who="alex" f={f} x={540} y={1060} s={1.55} expr="amazed" expr2="curious" mix={sm(ramp(f, CUT_A, CUT_A + 30)) * 0.3} look={[lerp(-0.2, 0.7, ramp(f, CUT_A, CUT_B)), -0.6]} turn={0.25} id="s1f" light="#ffd9a6" />
          </g>
          <Vignette k={0.6} id="s1cv" />
        </svg>
      )}
      <Title lines={[["WHAT IF YOU COULD", "#ffffff"], ["TRANSFORM INTO", "#ffd23f"], ["ANY ANIMAL ON EARTH?", "#ffffff"]]} k={sm(ramp(f, 6, 20)) * (1 - sm(ramp(f, 104, 116)))} y={250} size={70} />
    </AbsoluteFill>
  );
};
void clamp;
