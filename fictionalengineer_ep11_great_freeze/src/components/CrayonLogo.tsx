import React from "react";
import { C, CText, PAPER, prog, springish } from "../crayon/kit";

// FictionalEngineer end card in crayon: the name is coloured in letter-group by letter-group, then the tagline.
export const CrayonLogo: React.FC<{ f: number; L0: number }> = ({ f, L0 }) => {
  if (f < L0) return null;
  const a = prog(f, L0, 10), b = prog(f, L0 + 8, 10);
  const tag = springish(f - (L0 + 22), 120, 16);
  return (
    <g>
      <CText x={535} y={900} size={118} c={C.yellow} text="Fictional" draw={a} anchor="end" />
      <CText x={547} y={900} size={118} c={C.sky} text="Engineer" draw={b} anchor="start" />
      <g opacity={Math.min(1, tag)} transform={`translate(0 ${(1 - Math.min(1, tag)) * 30})`}>
        <rect x={250} y={950} width={580 * Math.min(1, tag)} height={8} rx={4} fill={PAPER} opacity={0.7} />
        <text x={540} y={1015} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} letterSpacing={3} fill={PAPER}>QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
      </g>
    </g>
  );
};
