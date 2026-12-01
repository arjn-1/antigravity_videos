import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PaperText, clamp, springish } from "../popup/kit";
import { Cloud, GlobeLand, GlobeSeabed, Stars } from "../popup/shapes";
import { wcue } from "../timing";

const NAME = [..."FictionalEngineer"];
const SPLIT = 9; // "Fictional" | "Engineer"
// approximate Lilita One advance widths (em) to lay letters out one by one
const ADV: Record<string, number> = { F: 0.472, i: 0.273, c: 0.424, t: 0.368, o: 0.513, n: 0.551, a: 0.517, l: 0.272, E: 0.493, g: 0.516, e: 0.486, r: 0.396 }; // Lilita One advances (em), measured from the font
const SIZE = 112, GAP = 6;
const TOTAL = NAME.reduce((s, c) => s + ADV[c] * SIZE + GAP, 0) + 14;
const XS = NAME.map((_, i) => 540 - TOTAL / 2 + NAME.slice(0, i).reduce((s, c) => s + ADV[c] * SIZE + GAP, 0) + (i >= SPLIT ? 14 : 0) + (ADV[NAME[i]] * SIZE) / 2);

export const S6Ending: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cWhat = wcue(15, 0, "S6");
  // the pop-up book slowly folds shut
  const open = interpolate(f, [8, cWhat - 6], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const opening = springish(f + 2, 150, 14);
  const bookFade = interpolate(f, [cWhat - 14, cWhat + 4], [1, 0], clamp);
  const cam = interpolate(f, [0, cWhat], [-19, -34], clamp);
  const zoom = interpolate(f, [0, cWhat], [1.05, 0.9], clamp);
  const L0 = cWhat + 6;
  const tag = springish(f - (L0 + 26), 120, 16);
  const glow = f > L0 ? 0.55 + 0.25 * Math.sin((f - L0) * 0.12) : 0;
  return (
    <AbsoluteFill style={{ background: "#05080f", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: bookFade, background: "radial-gradient(ellipse at 50% 42%, #3f5f78 0%, #20354a 60%, #0d1a28 100%)" }}>
        <Book open={Math.min(open, opening)} zoom={zoom} cam={cam} y={100} top={330} backFill="#0f2233"
          back={<Stars n={60} t={f} w={1080} h={1100} />}>
          <Card z={60}>
            <Cloud cx={250} cy={330} s={0.8} fill="#e8e1d4" />
          </Card>
          <Card z={140}>
            <GlobeSeabed cx={540} cy={560} r={300} id="s6g" rot={0.9 + f * 0.0016} dry={0.8} />
            <path d="M522,856 L514,1100 L566,1100 L558,856 Z" fill={PU.card} />
          </Card>
          <Card z={176}>
            <GlobeLand cx={540} cy={560} r={300} id="s6l" rot={0.9 + f * 0.0016} dry={0.3} />
          </Card>
          <Card z={240}>
            <Cloud cx={830} cy={760} s={0.6} fill="#e8e1d4" />
          </Card>
        </Book>
      </AbsoluteFill>

      {/* channel card: paper letters unfold one by one, with a soft glow */}
      {f >= L0 ? (
        <AbsoluteFill>
          <div style={{ position: "absolute", left: 0, top: 640, width: 1080, height: 300, perspective: 1200, perspectiveOrigin: "50% 120%" }}>
            <div style={{ position: "absolute", inset: 0, filter: `drop-shadow(0 0 ${30 * glow}px rgba(63,224,255,${glow}))` }}>
              <svg viewBox="0 0 1080 300" width={1080} height={300} style={{ overflow: "visible" }}>
                {NAME.map((ch, i) => {
                  const k = springish(f - L0 - i * 2, 200, 13);
                  const x = XS[i];
                  return (
                    <g key={i} transform={`translate(${x} 240) scale(1 ${Math.max(0, Math.min(1.1, k))}) translate(${-x} -240)`} opacity={k > 0.05 ? 1 : 0}>
                      <PaperText x={x} y={220} size={SIZE} fill={i < SPLIT ? PU.yellow : PU.cyan}>{ch}</PaperText>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
          <div style={{
            position: "absolute", left: 0, right: 0, top: 960, textAlign: "center",
            fontFamily: "Montserrat", fontWeight: 800, fontSize: 34, letterSpacing: 3, color: PU.card,
            opacity: Math.min(1, tag), transform: `translateY(${(1 - Math.min(1, tag)) * 30}px)`,
            textShadow: "0 4px 0 rgba(0,0,0,0.5)",
          }}>
            QUESTION REALITY. EXPLORE POSSIBILITIES.
          </div>
          <div style={{ position: "absolute", left: 240, right: 240, top: 935, height: 6, background: PU.card, opacity: 0.6 * Math.min(1, tag), transform: `scaleX(${Math.min(1, tag)})`, borderRadius: 3 }} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
