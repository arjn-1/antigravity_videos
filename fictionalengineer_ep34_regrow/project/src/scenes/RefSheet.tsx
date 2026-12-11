// Character reference sheets: three views + six expressions (+ Adrian's hand), in the film's cel treatment.
import React from "react";
import { AbsoluteFill } from "remotion";
import { CelFace, CelProfile, Expr, Hand } from "../components/cel";
import { CelDefs } from "../styles/ep34/styles";
const EX: Expr[] = ["neutral", "surprised", "excited", "fearful", "confused", "exhausted"];
export const RefSheet: React.FC<{ who: "adrian" | "nia" }> = ({ who }) => {
  const f = 40;
  const name = who === "adrian" ? "ADRIAN · 26" : "DR. NIA · 29";
  return (
    <AbsoluteFill style={{ background: "#efe7dc" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><CelDefs f={f} /></defs>
        <text x={540} y={72} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={52} fill="#1a1233">{name}</text>
        {["FRONT", "THREE-QUARTER", "PROFILE"].map((t, i) => <text key={t} x={190 + i * 350} y={590} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={24} fill="#1a1233">{t}</text>)}
        <CelFace who={who} f={f} x={190} y={300} s={0.62} id="r0" />
        <CelFace who={who} f={f} x={540} y={300} s={0.62} turn={0.75} id="r1" />
        <CelProfile who={who} f={f} x={890} y={300} s={0.62} id="r2" />
        {EX.map((e, i) => (
          <g key={e}>
            <CelFace who={who} f={f} x={190 + (i % 3) * 350} y={850 + Math.floor(i / 3) * 520} s={0.6} expr={e} id={`rx${i}`} sweat={e === "exhausted" ? 1 : 0} />
            <rect x={190 + (i % 3) * 350 - 120} y={850 + Math.floor(i / 3) * 520 + 250} width={240} height={42} rx={8} fill="#efe7dc" /><text x={190 + (i % 3) * 350} y={850 + Math.floor(i / 3) * 520 + 280} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#1a1233">{e.toUpperCase()}</text>
          </g>
        ))}
        {who === "adrian" ? <Hand x={930} y={1880} s={0.5} watch back={false} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
