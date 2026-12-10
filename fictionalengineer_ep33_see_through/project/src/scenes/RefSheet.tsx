import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Expr, FaceCU } from "../components/faces";
import { Person, CAST } from "../doc/people";
import { SANS } from "../doc/palette";
const EX: Expr[] = ["neutral", "excited", "surprise", "fear", "confused", "shock", "serious", "exhausted"];
// Character reference sheet: both faces in all eight expressions, plus full-body turnarounds.
export const RefSheet: React.FC<{ dur: number; who?: "ethan" | "maya" }> = ({ who = "ethan" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#e9e6e1" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <text x={540} y={80} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={54} fill="#1b1f2a">{who === "ethan" ? "ETHAN · 25" : "MAYA · 24"}</text>
        {EX.map((e, i) => (
          <g key={e}>
            <FaceCU who={who} f={f * 0 + 40} x={190 + (i % 3) * 350} y={300 + Math.floor(i / 3) * 470} s={0.62} expr={e} glow={who === "ethan" && e === "surprise" ? 0.8 : 0} id={`rs${i}`} />
            <text x={190 + (i % 3) * 350} y={300 + Math.floor(i / 3) * 470 + 250} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={28} fill="#1b1f2a">{e.toUpperCase()}{who === "ethan" && e === "surprise" ? " + GLOW" : ""}</text>
          </g>
        ))}
        <Person {...(CAST as any)[who]} x={895} y={1830} h={430} t={f} />
        <Person {...(CAST as any)[who]} x={895 - 160} y={1830} h={430} t={f} facing={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
