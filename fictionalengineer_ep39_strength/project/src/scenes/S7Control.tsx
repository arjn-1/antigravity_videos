// S7 THE FINAL QUESTION — an empty industrial hall: Marcus slides one hand under a huge steel weight and raises it one-handed,
// smiles, sets it down; then, with the same hand, picks up a paper cup without denting it; slow push in; he looks into the
// camera; cut to black; the question; FictionalEngineer.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, LOOK } from "../components/cel";
import { ramp } from "../styles/ep39/kit";
import { Body, handWorld } from "../styles/ep39/mat";
import { Vignette } from "../styles/ep39/time";
import { Hall, PaperCup, SteelWeight, Dust, lerp, sm } from "../styles/ep39/strength";

const W = 1080, H = 1920;
const FLOOR = 1600;
const SANS = "Montserrat";
export const S7Control: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 132, B1 = 222, BLACK = 318, END = 376;
  // A: one-handed lift (right arm)
  const reach = sm(ramp(f, 14, 34));
  const up = sm(ramp(f, 36, 76)) * (1 - sm(ramp(f, 104, 128)));
  const poseA = { crouch: 0.35 * reach * (1 - up), ra: lerp(lerp(10, 60, reach), 172, up), rb: lerp(lerp(10, 40, reach), 4, up), la: 14, lb: 10, ll: 10, rl: 10 };
  const hA = handWorld(poseA, "r", 440, FLOOR, 0.9);
  const wY = Math.min(FLOOR, hA.y + 4);
  // B: the gentle cup
  const b = f - A1;
  const pinch = sm(ramp(b, 8, 26)), raise = sm(ramp(b, 26, 60));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {f < A1 ? (
          <g transform={`translate(540 1300) scale(${1 + f * 0.0012}) translate(-540 -1300)`}>
            <Hall floor={FLOOR} tone="#14181f" />
            <g transform={`translate(${hA.x} ${wY}) scale(0.95) translate(0 0)`}><SteelWeight x={0} y={0} s={1} label="20 t" /></g>
            <Dust x={hA.x} y={FLOOR} t={f - 40} n={10} spread={200} c="#8a8f98" />
            <Body who="marcus" f={f} x={440} y={FLOOR} s={0.9} id="s7a" expr={up > 0.6 ? "happy" : "curious"} look={[0.5, up > 0.3 ? -0.5 : 0.6]} faceTurn={0.2} pose={poseA} />
          </g>
        ) : f < B1 ? (
          // macro: the same hand closes gently around a paper cup — no dent
          <g>
            <Hall floor={1700} tone="#14181f" />
            <rect width={W} height={H} fill="#000" opacity={0.35} />
            <rect x={-20} y={1360} width={W + 40} height={560} fill="#3a3f48" /><rect x={-20} y={1360} width={W + 40} height={14} fill="#5a606a" />
            <g transform={`translate(0 ${-raise * 360})`}>
              <PaperCup x={540} y={1370} s={2.2} crush={0} />
              <g transform={`translate(${lerp(980, 760, pinch)} 1190) rotate(-96)`}><rect x={-100} y={120} width={200} height={800} rx={40} fill={LOOK.marcus.jacket} stroke="#1e1a17" strokeWidth={6} /></g>
              <Hand x={lerp(980, 760, pinch)} y={1190} s={1.25} rot={-96} curl={[0.2 + 0.25 * pinch, 0.25 + 0.3 * pinch, 0.28 + 0.3 * pinch, 0.3 + 0.3 * pinch, 0.32 + 0.3 * pinch]} skin={LOOK.marcus.skin} skinS={LOOK.marcus.skinS} />
            </g>
            <g opacity={sm(ramp(b, 40, 52))}>
              <rect x={290} y={260} width={500} height={100} rx={20} fill="#111" opacity={0.7} />
              <text x={540} y={330} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={52} fill="#7be07b">GRIP: GENTLE</text>
            </g>
          </g>
        ) : f < BLACK ? (
          <g>
            <Hall floor={1700} tone="#14181f" />
            <rect width={W} height={H} fill="#000" opacity={0.4} />
            <g transform={`translate(540 900) scale(${1 + (f - B1) * 0.0045}) translate(-540 -900)`}>
              <CelFace who="marcus" f={f} x={540} y={900} s={1.5} expr="happy" expr2="neutral" mix={sm(ramp(f, B1 + 40, B1 + 70)) * 0.5} look={[lerp(0.5, 0, sm(ramp(f, B1, B1 + 30))), 0]} turn={lerp(0.35, 0, sm(ramp(f, B1, B1 + 30)))} id="s7f" light="#e6eef6" />
            </g>
          </g>
        ) : (
          <g>
            <rect width={W} height={H} fill="#020306" />
            <g opacity={sm(ramp(f, BLACK + 4, BLACK + 16))} transform={`translate(540 820) scale(${0.92 + 0.08 * sm(ramp(f, BLACK + 4, BLACK + 20))}) translate(-540 -820)`}>
              <text x={540} y={760} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={86} fill="#ffffff">WOULD YOU WANT</text>
              <text x={540} y={870} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={86} fill="#ffd23f">1,000× STRENGTH?</text>
              <g transform="translate(540 1000)"><rect x={-90} y={-14} width={180} height={28} rx={14} fill="#cfd8e4" /><rect x={-130} y={-50} width={44} height={100} rx={10} fill="#cfd8e4" /><rect x={86} y={-50} width={44} height={100} rx={10} fill="#cfd8e4" /></g>
            </g>
            <g opacity={sm(ramp(f, END, END + 14))}>
              <text x={540} y={1300} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={70}><tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>
              <text x={540} y={1360} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={5} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
              <text x={540} y={1700} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#7d8798">A fictional "what if". The 1,000× rules are invented for the story.</text>
              <text x={540} y={1732} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={20} fill="#5d6a80">Styles 22 · 58 from deenukhan/animation-styles (MIT)</text>
            </g>
          </g>
        )}
        {f < BLACK ? <Vignette k={0.5} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
