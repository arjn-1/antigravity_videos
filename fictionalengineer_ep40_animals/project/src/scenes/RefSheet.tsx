// Character reference sheets: three views + ten expressions + full body, in the film's cel treatment.
import React from "react";
import { AbsoluteFill } from "remotion";
import { CelFace, CelProfile, Expr } from "../components/cel";
import { Body } from "../styles/ep40/mat";
const EX: Expr[] = ["neutral", "happy", "curious", "surprised", "amazed", "confused", "excited", "frightened", "determined", "exhausted"];
export const RefSheet: React.FC<{ who: "alex" | "nina" }> = ({ who }) => {
  const f = 40;
  const name = who === "alex" ? "ALEX · 26" : "NINA · 25";
  const sub = who === "alex" ? "thick wavy dark-brown hair · hazel eyes · stubble · forest-green jacket · black tee · charcoal trousers · dark sneakers · watch" : "shoulder-length wavy dark-brown hair · beige outdoor jacket · olive top · dark-blue jeans · hiking shoes · small backpack";
  return (
    <AbsoluteFill style={{ background: "#efe7d6" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <text x={540} y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#1e1a17">{name}</text>
        <text x={540} y={92} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={17} fill="#5a524a">{sub}</text>
        {["FRONT", "THREE-QUARTER", "PROFILE"].map((t, i) => <text key={t} x={150 + i * 260} y={420} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={20} fill="#1e1a17">{t}</text>)}
        <clipPath id="cl-top"><rect x={0} y={100} width={800} height={300} /></clipPath>
        <g clipPath="url(#cl-top)">
          <CelFace who={who} f={f} x={150} y={250} s={0.4} id="r0" />
          <CelFace who={who} f={f} x={410} y={250} s={0.4} turn={0.75} id="r1" />
          <CelProfile who={who} f={f} x={670} y={250} s={0.4} id="r2" />
        </g>
        <Body who={who} f={f} x={930} y={760} s={0.62} id="fb" pose={{ la: 10, ra: 10 }} />
        <text x={930} y={800} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={20} fill="#1e1a17">FULL BODY</text>
        {EX.map((e, i) => {
          const c = i % 4, r = Math.floor(i / 4);
          const x = r === 0 ? 150 + c * 260 : r === 1 ? 150 + c * 260 : 280 + c * 260;
          const y = 980 + r * 340;
          if (r === 0 && c === 3) return null;
          return null;
        })}
        {EX.map((e, i) => {
          const cols = 4, c = i % cols, r = Math.floor(i / cols);
          const x = 135 + c * 270 + (r === 2 ? 135 : 0), y = 990 + r * 330;
          return (
            <g key={e}>
              <clipPath id={`cl${i}`}><rect x={x - 130} y={y - 125} width={260} height={270} /></clipPath>
              <g clipPath={`url(#cl${i})`}><CelFace who={who} f={f} x={x} y={y} s={0.4} expr={e} id={`rx${i}`} sweat={e === "exhausted" ? 1 : 0} /></g>
              <text x={x} y={y + 172} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={21} fill="#1e1a17">{e.toUpperCase()}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
