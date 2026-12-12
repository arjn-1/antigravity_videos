// S2 LIFTING THE IMPOSSIBLE — the outdoor test area; Zoe dares him; ECU of his hands on the car's yellow lifting points;
// low-angle hero shot: he drives up from a crouch and raises the car overhead (suspension droops, the ground shakes);
// Zoe's jaw drops; he lowers it carefully back onto its stands.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, LOOK } from "../components/cel";
import { ramp } from "../styles/ep39/kit";
import { Body, handWorld } from "../styles/ep39/mat";
import { Vignette } from "../styles/ep39/time";
import { Dust, LiftCar, Yard, lerp, sm } from "../styles/ep39/strength";

const W = 1080, H = 1920;
const GROUND = 1560;
const Stand: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><path d={`M${x - 40},${y} L${x - 16},${y - 120} L${x + 16},${y - 120} L${x + 40},${y} Z`} fill="#c9a227" stroke="#5a4a10" strokeWidth={5} /><rect x={x - 26} y={y - 132} width={52} height={14} fill="#3a3f46" /></g>
);
export const S2Car: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 66, B1 = 104, C1 = 232, D1 = 270;
  // A: walk in
  const walk = sm(ramp(f, 0, 50));
  const ph = f * 0.33 * (f < 50 ? 1 : 0);
  // C: the lift (car centre x=540, Marcus in front)
  const c = f - B1;
  const crouch = c < 24 ? sm(ramp(c, 0, 20)) * 0.7 : 0.7 * (1 - sm(ramp(c, 24, 70)));
  const lift = sm(ramp(c, 22, 92));
  const arms = sm(ramp(c, 0, 18));
  const poseC = { crouch, la: lerp(10, lerp(100, 172, lift), arms), ra: lerp(10, lerp(100, 172, lift), arms), lb: lerp(10, 4, lift), rb: lerp(10, 4, lift), ll: 10, rl: 10 };
  const sill = GROUND - 120 - 58 * 0.95; // car sill height when parked on the stands
  const hC = handWorld(poseC, "l", 540, GROUND + 300, 0.95);
  const carLift = Math.max(0, sill - hC.y + 14); // the car rides on his hands — no floating
  const shakeC = c > 22 && c < 60 ? Math.sin(c * 2.1) * 6 * (1 - (c - 22) / 38) : 0;
  // E: lower back
  const e = f - D1;
  const lower = 1 - sm(ramp(e, 6, 64));
  const poseE = { la: lerp(60, 172, lower), ra: lerp(60, 172, lower), lb: lerp(60, 4, lower), rb: lerp(60, 4, lower), ll: 10, rl: 10 };
  const hE = handWorld(poseE, "l", 540, GROUND + 300, 0.95);
  const carE = Math.max(0, GROUND - 120 - 58 * 0.95 - hE.y + 14);
  return (
    <AbsoluteFill style={{ background: "#9ab4cc" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {f < A1 ? (
          <g>
            <Yard ground={GROUND - 160} px={-walk * 60} />
            <Stand x={380} y={GROUND} /><Stand x={720} y={GROUND} />
            <LiftCar x={555} y={GROUND - 120} s={0.95} lift={0} id="s2c0" />
            <Body who="zoe" f={f} x={lerp(-100, 220, walk)} y={GROUND + 330} s={0.86} id="s2z" expr={f > 40 ? "excited" : "happy"} look={[0.9, 0]} faceTurn={0.4}
              pose={{ ll: 4 + Math.sin(ph) * 8, rl: 4 - Math.sin(ph) * 8, ra: f > 44 ? 80 : 10 + Math.sin(ph) * 10, rb: f > 44 ? -10 : 10, la: 10 - Math.sin(ph) * 10 }} />
            <Body who="marcus" f={f} x={lerp(80, 860, walk)} y={GROUND + 340} s={0.9} id="s2m" expr="curious" look={[-0.6, -0.2]} faceTurn={0.4}
              pose={{ ll: 4 + Math.sin(ph + 1) * 8, rl: 4 - Math.sin(ph + 1) * 8, la: 10 + Math.sin(ph) * 10, ra: 10 - Math.sin(ph) * 10 }} />
          </g>
        ) : f < B1 ? (
          // close-up: hands on the yellow lifting points under the sill
          <g transform={`translate(540 900) scale(${1 + (f - A1) * 0.004}) translate(-540 -900)`}>
            <Yard ground={1600} />
            <rect width={W} height={H} fill="#000" opacity={0.15} />
            <g transform="translate(540 760) scale(2.6) translate(-540 -760)"><LiftCar x={540} y={1000} s={1} lift={0} id="s2c1" /></g>
            <Hand x={300} y={1340} s={1.2} rot={-4} curl={[0.5, 0.55, 0.58, 0.6, 0.62]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} />
            <Hand x={780} y={1340} s={1.2} rot={4} curl={[0.5, 0.55, 0.58, 0.6, 0.62]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} />
            <rect x={200} y={1490} width={200} height={500} rx={40} fill={LOOK.marcus.jacket} stroke="#1e1a17" strokeWidth={8} />
            <rect x={680} y={1490} width={200} height={500} rx={40} fill={LOOK.marcus.jacket} stroke="#1e1a17" strokeWidth={8} />
          </g>
        ) : f < C1 ? (
          // low-angle hero shot
          <g transform={`translate(${shakeC} 0)`}>
            <g transform="translate(540 1920) scale(1.15) translate(-540 -1920)">
              <Yard ground={GROUND - 200} px={-30} />
              <Stand x={380} y={GROUND} /><Stand x={720} y={GROUND} />
              <Dust x={540} y={GROUND} t={c - 30} n={16} spread={320} />
              <LiftCar x={555} y={GROUND - 120} s={0.95} lift={carLift} tilt={Math.sin(lift * Math.PI) * 2} id="s2c2" shake={shakeC * 0.5} />
              <Body who="marcus" f={f} x={540} y={GROUND + 300} s={0.95} id="s2h" expr={lift > 0.6 ? "amazed" : "determined"} expr2="surprised" mix={sm(ramp(c, 80, 110))} look={[0, -0.6]} faceTurn={0}
                pose={poseC} />
            </g>
            <g opacity={sm(ramp(c, 40, 54))}>
              <rect x={240} y={130} width={600} height={100} rx={20} fill="#111" opacity={0.7} />
              <text x={540} y={202} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={52} fill="#ffd23f">{`${carLift > 4 ? 1480 : 0} kg`}</text>
            </g>
          </g>
        ) : f < D1 ? (
          <g>
            <Yard ground={1500} px={-80} />
            <rect width={W} height={H} fill="#000" opacity={0.15} />
            <CelFace who="zoe" f={f} x={540} y={900} s={1.5} expr="amazed" expr2="surprised" mix={0.6} look={[0, -0.6]} turn={0.15} id="s2zf" light="#fff2d8" />
          </g>
        ) : (
          <g>
            <Yard ground={GROUND - 160} px={-40} />
            <Stand x={380} y={GROUND} /><Stand x={720} y={GROUND} />
            <Dust x={540} y={GROUND} t={e - 60} n={12} spread={240} />
            <LiftCar x={555} y={GROUND - 120} s={0.95} lift={carE} id="s2c3" />
            <Body who="marcus" f={f} x={540} y={GROUND + 300} s={0.95} id="s2l" expr={lower > 0.2 ? "determined" : "happy"} look={[0, -0.6]} faceTurn={0}
              pose={poseE} />
            <Body who="zoe" f={f} x={190} y={GROUND + 330} s={0.86} id="s2z2" expr="amazed" look={[0.9, -0.3]} faceTurn={0.4} pose={{ la: 10, ra: 30, rb: 90 }} />
          </g>
        )}
        <Vignette k={0.4} />
      </svg>
    </AbsoluteFill>
  );
};
