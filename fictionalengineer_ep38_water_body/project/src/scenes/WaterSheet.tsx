// Water-transformation reference: the wave from human to water, the water hand, splitting and reforming.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Body } from "../styles/ep38/mat";
import { WaterHand } from "../components/whand";
export const WaterSheet: React.FC<{ page: number }> = ({ page }) => (
  <AbsoluteFill style={{ background: "#0e1724" }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <text x={540} y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#f2efe8">{page === 0 ? "WATER TRANSFORMATION · ELIAS" : "WATER HAND · TRANSFORM / SPLIT / FROST"}</text>
      {page === 0 ? [0, 0.25, 0.5, 0.75, 1, 1].map((w, i) => {
        const x = 190 + (i % 3) * 350, y = 900 + Math.floor(i / 3) * 900;
        return <g key={i}>
          <Body who="elias" f={40 + i * 3} x={x} y={y - 40} s={0.72} from="human" to="water" wave={w} id={`w${i}`} pose={i === 5 ? { squash: 0.5, la: 30, ra: 30 } : { ra: 40, rb: 30 }} expr="amazed" mood="happy" />
          <text x={x} y={y + 20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#f2efe8">{i === 5 ? "FLOWING" : `${Math.round(w * 100)}% WATER`}</text>
        </g>;
      }) : [[0.5, 0, 0], [1, 0, 0], [1, 1, 0], [1, 0, 1]].map(([w, sp, fr], i) => {
        const x = 280 + (i % 2) * 520, y = 820 + Math.floor(i / 2) * 860;
        return <g key={i}>
          <WaterHand x={x} y={y} s={1.1} f={40} id={`h${i}`} wave={w} split={sp} frost={fr} />
          <text x={x} y={y + 260} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#f2efe8">{["TRANSFORMING", "WATER HAND", "FIVE STREAMS", "FREEZING"][i]}</text>
        </g>;
      })}
    </svg>
  </AbsoluteFill>
);
