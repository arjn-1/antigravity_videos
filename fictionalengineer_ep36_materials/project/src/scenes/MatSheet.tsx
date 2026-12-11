// Material transformation reference: Rayan as each material, plus the travelling wave.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Body, Mat } from "../styles/ep36/mat";
const M: Mat[] = ["human", "steel", "rubber", "glass", "stone", "diamond"];
export const MatSheet: React.FC<{ page: number }> = ({ page }) => {
  const f = 40;
  return (
    <AbsoluteFill style={{ background: "#14161c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <text x={540} y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#f2efe8">{page === 0 ? "MATERIAL REFERENCE · RAYAN" : "TRANSFORMATION WAVE (STEEL)"}</text>
        {page === 0 ? M.map((m, i) => {
          const x = 190 + (i % 3) * 350, y = 900 + Math.floor(i / 3) * 900;
          return (
            <g key={m}>
              <Body f={f} x={x} y={y - 40} s={0.72} to={m} from={m} id={`m${i}`} mood="neutral" />
              <text x={x} y={y + 20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#f2efe8">{m.toUpperCase()}</text>
            </g>
          );
        }) : [0.15, 0.35, 0.55, 0.75, 0.9, 1].map((w, i) => {
          const x = 190 + (i % 3) * 350, y = 900 + Math.floor(i / 3) * 900;
          return (
            <g key={i}>
              <Body f={f + i * 3} x={x} y={y - 40} s={0.72} from="human" to="steel" wave={w} id={`w${i}`} pose={{ ra: 40, rb: 30 }} expr="surprised" />
              <text x={x} y={y + 20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#f2efe8">{Math.round(w * 100)}%</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
