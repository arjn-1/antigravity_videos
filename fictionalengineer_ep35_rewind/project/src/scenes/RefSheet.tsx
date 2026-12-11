// Character reference sheets: three views + eight expressions (+ Noah's watch hand), in the film's ink-and-wash treatment.
import React from "react";
import { AbsoluteFill } from "remotion";
import { CelFace, CelProfile, Expr, Hand } from "../components/cel";
import { UrbanDefs } from "../styles/ep35/kit";
const EX: Expr[] = ["neutral", "happy", "shocked", "confused", "excited", "fearful", "worried", "exhausted"];
export const RefSheet: React.FC<{ who: "noah" | "maya" }> = ({ who }) => {
  const f = 40;
  const name = who === "noah" ? "NOAH · 26" : "MAYA · 25";
  return (
    <AbsoluteFill style={{ background: "#efe7d6" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><UrbanDefs /></defs>
        <text x={540} y={64} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={48} fill="#1e1a17">{name}</text>
        {["FRONT", "THREE-QUARTER", "PROFILE"].map((t, i) => <text key={t} x={190 + i * 350} y={470} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={22} fill="#1e1a17">{t}</text>)}
        <clipPath id="cl-top"><rect x={0} y={80} width={1080} height={370} /></clipPath>
        <g clipPath="url(#cl-top)">
          <CelFace who={who} f={f} x={190} y={250} s={0.5} id="r0" />
          <CelFace who={who} f={f} x={540} y={250} s={0.5} turn={0.75} id="r1" />
          <CelProfile who={who} f={f} x={890} y={250} s={0.5} id="r2" />
        </g>
        {EX.map((e, i) => {
          const x = 190 + (i % 3) * 350, y = 660 + Math.floor(i / 3) * 440;
          return (
            <g key={e}>
              <clipPath id={`cl${i}`}><rect x={x - 170} y={y - 150} width={340} height={350} /></clipPath>
              <g clipPath={`url(#cl${i})`}><CelFace who={who} f={f} x={x} y={y} s={0.5} expr={e} id={`rx${i}`} sweat={e === "exhausted" ? 1 : 0} /></g>
              <rect x={x - 110} y={y + 205} width={220} height={38} rx={8} fill="#efe7d6" />
              <text x={x} y={y + 232} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={24} fill="#1e1a17">{e.toUpperCase()}</text>
            </g>
          );
        })}
        {who === "noah" ? <Hand x={890} y={1700} s={0.62} watch back /> : null}
      </svg>
    </AbsoluteFill>
  );
};
