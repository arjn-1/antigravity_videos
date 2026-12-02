import React from "react";
import { AbsoluteFill } from "remotion";
import { PU, PaperText, springish } from "../popup/kit";

const NAME = [..."FictionalEngineer"];
const SPLIT = 9; // "Fictional" | "Engineer"
// approximate Lilita One advance widths (em) to lay letters out one by one
const ADV: Record<string, number> = { F: 0.472, i: 0.273, c: 0.424, t: 0.368, o: 0.513, n: 0.551, a: 0.517, l: 0.272, E: 0.493, g: 0.516, e: 0.486, r: 0.396 }; // Lilita One advances (em), measured from the font
const SIZE = 112, GAP = 6;
const TOTAL = NAME.reduce((s, c) => s + ADV[c] * SIZE + GAP, 0) + 14;
const XS = NAME.map((_, i) => 540 - TOTAL / 2 + NAME.slice(0, i).reduce((s, c) => s + ADV[c] * SIZE + GAP, 0) + (i >= SPLIT ? 14 : 0) + (ADV[NAME[i]] * SIZE) / 2);

// The FictionalEngineer end card: paper letters unfold one by one with a soft cyan glow, then the tagline.
export const Logo: React.FC<{ f: number; L0: number }> = ({ f, L0 }) => {
  const tag = springish(f - (L0 + 26), 120, 16);
  const glow = f > L0 ? 0.55 + 0.25 * Math.sin((f - L0) * 0.12) : 0;
  return (
    <>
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
    </>
  );
};
