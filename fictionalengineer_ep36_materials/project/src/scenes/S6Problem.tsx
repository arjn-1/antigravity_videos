// S6 THE BIGGEST PROBLEM — Art Deco test hall (style 34): rapid material switching drains an Art Deco energy meter;
// then a Woodcut (style 28) comparison chart of each material's wrong moment while Rayan is exhausted and Leah comes over.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H, clamp, ramp, sm, lerp, hash } from "../styles/ep36/kit";
import { Body, Chevrons, DC, DecoDefs, DecoFan, DecoFrame, DecoText, Mat, WC, WoodDefs, WoodPanel, WoodText, wedge, woodHatch } from "../styles/ep36/mat";
import { DecoMeter, WoodGlyph } from "../components/x_s67";
import { wcue } from "../timing";

const SEQ: Mat[] = ["human", "steel", "rubber", "glass", "stone", "diamond", "steel", "glass", "human"];
const STEP = 19, T0 = 4;
const ROWS: [Mat, string, string][] = [
  ["steel", "STEEL", "too heavy to swim"],
  ["rubber", "RUBBER", "too soft to shield"],
  ["glass", "GLASS", "shatters on impact"],
  ["stone", "STONE", "slow and stiff"],
  ["diamond", "DIAMOND", "chips on a sharp blow"],
];

export const S6Problem: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const B = 172; // cut to the woodcut chart
  // ---------- Part A: rapid switching ----------
  const k = clamp(Math.floor((f - T0) / STEP), 0, SEQ.length - 2);
  const wv = clamp((f - T0 - k * STEP) / 15);
  const from = SEQ[k], to = SEQ[k + 1];
  const done = Math.min(SEQ.length - 1, Math.max(0, Math.floor((f - T0) / STEP) + (wv >= 1 ? 1 : 0)));
  const level = clamp(1 - 0.105 * (k + sm(wv)) - (f > B ? 0 : 0));
  const shake = f < B ? Math.sin(f * 1.7) * 3 * (wv < 1 ? 1 : 0) : 0;
  const tired = sm(ramp(f, 120, 168));
  const poseA = { ra: lerp(20, 12, tired), rb: 20, la: lerp(20, 12, tired), lb: 20, crouch: tired * 0.25, lean: Math.sin(f * 0.3) * 1.5 * (1 - tired) };
  const msg = sm(ramp(f, wcue(13, 1, "S6") - 4, wcue(13, 1, "S6") + 10));
  // ---------- Part B ----------
  const g = f - B;
  const rowT = (i: number) => 10 + i * 18 + (i >= 3 ? 30 : 0);
  const wrong1 = wcue(14, 3, "S6") - B, wrong2 = wcue(14, 7, "S6") - B;
  const leahIn = sm(ramp(g, 150, 214));
  const step = Math.sin(g * 0.38) * (leahIn > 0 && leahIn < 1 ? 1 : 0);
  const leahX = lerp(1340, 760, leahIn);
  const rayTired = sm(ramp(g, 0, 40));
  const levelB = 0.12;
  const sf = Math.floor(f / 3) * 3;
  return (
    <AbsoluteFill style={{ background: DC.black }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><DecoDefs f={f} /><WoodDefs f={f} /></defs>
        {f < B ? (
          <g transform={`translate(${shake} 0)`}>
            <rect width={W} height={H} fill={DC.black} />
            <DecoFrame>
              <DecoFan cx={540} cy={1380} r0={180} r1={1150} open={1} op={0.55} />
              <ellipse cx={420} cy={1000} rx={420} ry={600} fill="url(#dc-glow)" opacity={0.6} />
              <Chevrons y={1500} />
            </DecoFrame>
            <path d="M200,1452 H880" stroke="url(#dc-goldh)" strokeWidth={8} />
            <Body f={f} x={420} y={1450} s={0.86} pose={poseA} from={from} to={to} wave={sm(wv)} id="s6a" mood={k > 4 ? "tired" : "determined"}
              expr={done >= SEQ.length - 1 ? "exhausted" : "determined"} sweat={tired} src={[0, -560]} />
            {/* material name */}
            <DecoText x={420} y={560} t={to === "human" ? "" : to.toUpperCase()} size={64} op={wv > 0.2 && to !== "human" ? 1 : 0.0} />
            <DecoMeter x={880} y={1330} h={640} level={level} f={f} />
            <g opacity={msg}>
              <DecoText y={150} t="EVERY TRANSFORMATION" size={66} ls={4} />
              <DecoText y={232} t="COSTS ENERGY." size={66} ls={4} />
            </g>
          </g>
        ) : (
          <g>
            <rect width={W} height={H} fill={WC.paper} />
            <g filter="url(#wc-ink)">
              {/* ground: ink block with gouged horizontal cuts */}
              <rect x={0} y={1440} width={W} height={480} fill={WC.ink} />
              <path d={woodHatch(0, 1460, W, 1920, 22, 9)} fill={WC.paper} opacity={0.8} />
              {/* background gouge strokes */}
              <path d={woodHatch(40, 1010, 1040, 1420, 42, 3)} fill={WC.ink} opacity={0.18} />
            </g>
            <WoodPanel x={50} y={90} w={980} h={810}>
              <WoodText x={540} y={176} t="WRONG MATERIAL" size={56} />
              <WoodText x={540} y={228} t="AT THE WRONG MOMENT" size={40} />
              <path d={wedge(120, 256, 960, 256, 5)} fill={WC.ink} />
              {ROWS.map(([m, name, bad], i) => {
                const a = sm(ramp(g, rowT(i), rowT(i) + 10));
                const y = 330 + i * 114;
                const xk = sm(ramp(g, i < 3 ? wrong1 + i * 6 : wrong2 + (i - 3) * 6, (i < 3 ? wrong1 + i * 6 : wrong2 + (i - 3) * 6) + 8));
                return (
                  <g key={m} opacity={a} transform={`translate(${(1 - a) * -40} 0)`}>
                    <WoodGlyph m={m} x={170} y={y + 10} s={0.78} />
                    <WoodText x={260} y={y} t={name} size={40} anchor="start" />
                    <text x={260} y={y + 46} fontFamily="Gloock" fontSize={32} fill={WC.ink}>{bad}</text>
                    <g opacity={xk} transform={`translate(900 ${y + 10}) scale(${0.6 + 0.4 * xk})`}>
                      <path d={wedge(-34, -34, 34, 34, 9) + wedge(34, -34, -34, 34, 9)} fill={WC.ink} />
                    </g>
                    {i < ROWS.length - 1 ? <path d={wedge(140, y + 80, 940, y + 80, 2)} fill={WC.ink} opacity={0.6} /> : null}
                  </g>
                );
              })}
            </WoodPanel>
            {/* Rayan, exhausted after switching */}
            <Body f={f} x={400} y={1450} s={0.52} pose={{ ra: 18, rb: 34, la: 18, lb: 34, crouch: rayTired * 0.7, ll: 8, rl: 8, lean: -3 + Math.sin(f * 0.06) * 1 }} id="s6r"
              expr="exhausted" sweat={1} look={[0.6 * leahIn, 0.2]} />
            <g filter="url(#wc-ink)">{[0, 1, 2].map((k) => { const ph = ((g + k * 12) % 36) / 36; return <path key={k} d={wedge(470 + ph * 60, 1010 - k * 20 + ph * 10, 500 + ph * 80, 1000 - k * 20, 6 * (1 - ph))} fill={WC.ink} opacity={1 - ph} />; })}</g>
            {/* Leah comes over, worried, reaching out */}
            <Body who="leah" f={f} x={leahX} y={1450 - Math.abs(step) * 8} s={0.52} id="s6l"
              pose={{ ll: 4 + step * 8, rl: 4 - step * 8, la: lerp(10, 40, sm(ramp(g, 214, 236))), lb: 30, ra: 10, rb: 10 }} expr="worried" look={[-0.8, 0.1]} />
            <g transform="translate(0 0)"><DecoMeter x={985} y={1330} h={300} level={levelB} f={f} s={0.6} /></g>
          </g>
        )}
        <rect width={W} height={H} fill="#000" opacity={ramp(f, dur - 8, dur) * 0.9} />
      </svg>
    </AbsoluteFill>
  );
};
