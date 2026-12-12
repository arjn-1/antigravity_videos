// S5 YOU ARE NOT INVINCIBLE — training hall: he presses a 10-tonne steel block overhead with ease; HUD: STRENGTH EXTREME,
// SPEED NORMAL, DURABILITY LIMITED; he runs at an ordinary pace (a cyclist overtakes him); he lifts the block again,
// carefully, and the energy bar drains until he is exhausted.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { ramp } from "../styles/ep39/kit";
import { Body, handWorld } from "../styles/ep39/mat";
import { Vignette } from "../styles/ep39/time";
import { Hall, StatBar, SteelWeight, Dust, lerp, sm } from "../styles/ep39/strength";
import { wcue } from "../timing";

const W = 1080, H = 1920;
const FLOOR = 1600;
export const S5Limits: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 82, B1 = 206, C1 = 336;
  // A: easy press
  const upA = sm(ramp(f, 14, 50));
  const poseA = { crouch: 0.6 * (1 - upA), la: lerp(25, 172, upA), ra: lerp(25, 172, upA), lb: lerp(70, 4, upA), rb: lerp(70, 4, upA), ll: 10, rl: 10 };
  const hA = handWorld(poseA, "l", 540, FLOOR, 0.9);
  // B: running
  const b = f - A1;
  const ph = b * 0.45;
  const run = Math.sin(ph);
  const sStr = wcue(9, 1, "S5"), sSpd = wcue(9, 6, "S5"), sDur = wcue(9, 8, "S5");
  // C: careful second lift, energy drains
  const c = f - B1;
  const upC = sm(ramp(c, 10, 80));
  const drain = sm(ramp(c, 20, 120));
  const poseC = { crouch: 0.6 * (1 - upC), la: lerp(25, 168, upC), ra: lerp(25, 168, upC), lb: lerp(70, 8, upC), rb: lerp(70, 8, upC), ll: 12, rl: 12 };
  const hC = handWorld(poseC, "l", 540, FLOOR, 0.9);
  const shakeC = c > 60 ? Math.sin(c * 1.9) * 3 * drain : 0;
  return (
    <AbsoluteFill style={{ background: "#0b0d10" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {f < A1 ? (
          <g>
            <Hall floor={FLOOR} />
            <g transform={`translate(540 ${Math.min(FLOOR, hA.y + 4)}) scale(0.9) translate(-540 0)`}><SteelWeight x={540} y={0} s={1} label="10 t" /></g>
            <Body who="marcus" f={f} x={540} y={FLOOR} s={0.9} id="s5a" expr={upA > 0.5 ? "happy" : "determined"} look={[0, -0.6]} pose={poseA} />
            <Dust x={540} y={FLOOR} t={f - 18} n={10} spread={200} c="#8a8f98" />
          </g>
        ) : f < B1 ? (
          <g>
            {/* tracking shot: he runs, the background scrolls at a human pace */}
            <Hall floor={FLOOR} tone="#1b2028" />
            <g transform={`translate(${-(b * 9) % 260} 0)`}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 260} y={FLOOR - 400} width={20} height={400} fill="#2e3440" />)}</g>
            <Body who="marcus" f={f} x={460} y={FLOOR + Math.abs(run) * -14} s={0.85} id="s5r" expr="determined" look={[0.9, 0]} faceTurn={0.5} pose={{ ll: 4 + run * 22, rl: 4 - run * 22, la: 20 - run * 30, ra: 20 + run * 30, lb: 60, rb: 60, lean: 4 }} />
            {/* a cyclist breezes past */}
            <g transform={`translate(${lerp(-300, 1400, sm(ramp(b, 50, 110)))} ${FLOOR - 30})`}>
              <circle cx={-70} cy={0} r={50} fill="none" stroke="#ddd" strokeWidth={8} /><circle cx={90} cy={0} r={50} fill="none" stroke="#ddd" strokeWidth={8} />
              <path d="M-70,0 L0,-70 L90,0 M0,-70 L40,-70 M-20,-110 L0,-70" stroke="#e8742a" strokeWidth={10} fill="none" />
              <circle cx={-10} cy={-200} r={30} fill="#c98d68" /><path d="M-10,-170 L-20,-110 L30,-80" stroke="#2f6fb0" strokeWidth={24} fill="none" strokeLinecap="round" />
            </g>
            <text x={540} y={1780} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={50} fill="#f2efe8" opacity={sm(ramp(b, 20, 30))}>RUNNING SPEED: 14 km/h</text>
            <StatBar x={90} y={180} label="STRENGTH" value="EXTREME" k={sm(ramp(f, sStr - 4, sStr + 8))} level={1} c="#ff5a3c" />
            <StatBar x={90} y={330} label="SPEED" value="NORMAL" k={sm(ramp(f, sSpd - 4, sSpd + 8))} level={0.18} c="#3fd0ff" />
            <StatBar x={90} y={480} label="DURABILITY" value="LIMITED" k={sm(ramp(f, sDur - 4, sDur + 8))} level={0.3} c="#ffd23f" />
          </g>
        ) : f < C1 ? (
          <g transform={`translate(${shakeC} 0)`}>
            <Hall floor={FLOOR} />
            <g transform={`translate(540 ${Math.min(FLOOR, hC.y + 4)}) scale(0.9) translate(-540 0)`}><SteelWeight x={540} y={0} s={1} label="10 t" /></g>
            <Body who="marcus" f={f} x={540} y={FLOOR} s={0.9} id="s5c" expr={drain > 0.6 ? "exhausted" : "determined"} sweat={drain} look={[0, -0.5]} pose={poseC} />
            <StatBar x={90} y={180} label="ENERGY" value={`${Math.round(100 - drain * 82)}%`} k={sm(ramp(c, 0, 10))} level={1 - drain * 0.82} c={drain > 0.6 ? "#ff5a3c" : "#7be07b"} />
          </g>
        ) : (
          <g>
            <Hall floor={FLOOR} />
            <rect width={W} height={H} fill="#000" opacity={0.35} />
            <CelFace who="marcus" f={f} x={540} y={900} s={1.5} expr="exhausted" sweat={1} look={[0, 0.5]} turn={0.15} id="s5f" light="#e6eef6" />
          </g>
        )}
        <Vignette k={0.45} />
      </svg>
    </AbsoluteFill>
  );
};
