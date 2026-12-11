// S7 THE FINAL CHOICE — Art Deco (style 34) stage, Rayan as a shadow-puppet silhouette (style 27) with five material orbs
// orbiting him; they can't all be held at once; he chooses steel in gold light (a travelling wave, no flash), push in, cut to black.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H, clamp, ramp, sm, lerp } from "../styles/ep36/kit";
import { Body, DC, DecoDefs, DecoFan, DecoFrame, DecoText, Mat, handWorld, joints } from "../styles/ep36/mat";
import { Orb, OrbDefs } from "../components/x_s67";
import { wcue } from "../timing";

const ORBS: Mat[] = ["steel", "rubber", "glass", "stone", "diamond"];
const SANS = "Montserrat";

export const S7Choice: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const qEnd = Math.round((80.91 - 71.67) * 30);
  const CH = qEnd + 4, BLACK = CH + 70, END = BLACK + 30;
  const hi: Record<string, number> = { steel: wcue(17, 6, "S7"), rubber: wcue(17, 7, "S7"), glass: wcue(17, 8, "S7"), diamond: wcue(17, 10, "S7"), stone: 99999 };
  const crowd = sm(ramp(f, 96, 124)) * (1 - sm(ramp(f, 128, 150)));
  const repel = Math.max(0, Math.sin(clamp((f - 126) / 22) * Math.PI));
  const choose = sm(ramp(f, CH, CH + 26));
  const raise = sm(ramp(f, CH - 14, CH + 12));
  const pose = { ra: lerp(14, 150, raise), rb: lerp(10, 16, raise), la: 12, lb: 12, lean: Math.sin(f * 0.04) * 0.8 };
  const bx = 540, by = 1440, bs = 0.9;
  const hand = handWorld(pose, "r", bx, by, bs);
  const wave = sm(ramp(f, CH + 18, CH + 56));
  const j = joints(pose);
  const headY = by + j.head.y * bs;
  const push = sm(ramp(f, CH + 40, BLACK - 4));
  const zoom = 1 + push * 2.4;
  const oneAtATime = sm(ramp(f, 132, 142)) * (1 - sm(ramp(f, 176, 186)));
  const gold = sm(ramp(f, CH + 6, CH + 40));
  const orbit = (i: number) => {
    const a = f * 0.022 + (i / 5) * Math.PI * 2;
    const r = 1 - crowd * 0.72;
    const appear = sm(ramp(f, 6 + i * 11, 18 + i * 11));
    let x = bx + Math.cos(a) * 390 * r * appear, y = 960 + Math.sin(a) * 120 * r * appear;
    const z = Math.sin(a);
    const m = ORBS[i];
    const bump = Math.max(0, 1 - Math.abs(f - hi[m] - 4) / 12);
    let sc = (0.82 + 0.22 * z) * (1 + bump * 0.35 + repel * 0.2) * appear;
    let op = appear;
    if (m === "steel") { x = lerp(x, hand.x, choose); y = lerp(y, hand.y, choose); sc = lerp(sc, 0.5, choose); op = appear * (1 - sm(ramp(f, CH + 22, CH + 34))); }
    else { const out = choose; x = lerp(x, bx + (x - bx) * 2.4, out); y = lerp(y, y + (y - 960) * 1.5 - 80 * out, out); op *= 1 - sm(ramp(f, CH + 4, CH + 26)) * 0.85; }
    return { x, y, z, sc, op, m, bump };
  };
  const os = ORBS.map((_, i) => orbit(i));
  const label = sm(ramp(f, hi.steel - 6, hi.steel + 4)) * (1 - choose);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><DecoDefs f={f} /><OrbDefs f={f} />
          <radialGradient id="s7-gl" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe9a8" stopOpacity={0.85} /><stop offset="0.5" stopColor="#f6dc94" stopOpacity={0.3} /><stop offset="1" stopColor="#f6dc94" stopOpacity={0} /></radialGradient>
        </defs>
        {f < BLACK ? (
          <g transform={`translate(540 ${lerp(960, headY, push)}) scale(${zoom}) translate(-540 ${-lerp(960, headY, push)})`}>
            <rect width={W} height={H} fill={DC.black} />
            <DecoFrame>
              <rect width={W} height={H} fill="#0f2a2a" />
              <ellipse cx={540} cy={900} rx={520} ry={760} fill="url(#dc-glow)" opacity={0.9} />
              <DecoFan cx={540} cy={1440} r0={160} r1={1250} open={1} op={0.35 + 0.4 * gold} />
              {/* gold light from the chosen material */}
              <circle cx={hand.x} cy={hand.y} r={220 + 500 * gold} fill="url(#s7-gl)" opacity={gold} />
              <DecoFan cx={hand.x} cy={hand.y} r0={50} r1={520} open={gold} full op={gold * 0.9} />
            </DecoFrame>
            <path d="M200,1442 H880" stroke="url(#dc-goldh)" strokeWidth={8} />
            {/* orbit ring */}
            <ellipse cx={bx} cy={960} rx={390 * (1 - crowd * 0.72)} ry={120 * (1 - crowd * 0.72)} fill="none" stroke="url(#dc-goldh)" strokeWidth={2} opacity={0.5 * (1 - choose) * sm(ramp(f, 4, 30))} />
            {os.filter((o) => o.z < 0).map((o) => <Orb key={o.m} m={o.m} x={o.x} y={o.y} r={62 * o.sc} f={f} op={o.op} glow={o.bump} />)}
            <Body f={f} x={bx} y={by} s={bs} pose={pose} from="puppet" to="steel" wave={wave} id="s7b" holes={false} mood="determined" deco={1} edge="#ffe9a8" />
            {os.filter((o) => o.z >= 0).map((o) => <Orb key={o.m} m={o.m} x={o.x} y={o.y} r={62 * o.sc} f={f} op={o.op} glow={o.bump} />)}
            {/* repel ring when they all crowd in */}
            {repel > 0.02 ? <ellipse cx={bx} cy={960} rx={140 + repel * 300} ry={60 + repel * 100} fill="none" stroke="url(#dc-goldh)" strokeWidth={6} opacity={repel} /> : null}
            {/* labels while he is asked */}
            {os.map((o) => (o.bump > 0.05 ? <text key={o.m} x={o.x} y={o.y + 62 * o.sc + 44} textAnchor="middle" fontFamily="Anton" fontSize={40} letterSpacing={3} fill="#efe6cc" stroke="#0a0d12" strokeWidth={5} paintOrder="stroke" opacity={Math.min(1, o.bump * 2) * o.op}>{o.m.toUpperCase()}</text> : null))}
            <g opacity={oneAtATime}><DecoText y={200} t="ONE AT A TIME" size={78} ls={8} /></g>
            <g opacity={label * 0}><DecoText y={300} t="" /></g>
          </g>
        ) : null}
        {f >= BLACK ? (
          <g>
            <rect width={W} height={H} fill="#020306" />
            <g opacity={sm(ramp(f, BLACK + 2, BLACK + 12))} transform={`translate(540 800) scale(${0.92 + 0.08 * sm(ramp(f, BLACK + 2, BLACK + 16))}) translate(-540 -800)`}>
              <text x={540} y={760} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={84} fill="#ffffff">WHICH MATERIAL</text>
              <text x={540} y={866} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={84} fill="#ffd23f">WOULD YOU CHOOSE?</text>
              <g transform="translate(0 960)">{ORBS.map((m, i) => <Orb key={m} m={m} x={540 + (i - 2) * 150} y={0} r={46} f={f} />)}</g>
            </g>
            <g opacity={sm(ramp(f, END, END + 12))}>
              <text x={540} y={1250} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={70}><tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>
              <text x={540} y={1310} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={5} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
              <text x={540} y={1700} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#7d8798">A fictional "what if". Every real material has limits.</text>
              <text x={540} y={1732} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={20} fill="#5d6a80">Styles 57 · 34 · 28 · 27 from deenukhan/animation-styles (MIT)</text>
            </g>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
