// Reference sheets for custom styles 94 (Atmospheric Void Cinema) and 95 (Bioelectric Lattice).
import React from "react";
import { AbsoluteFill } from "remotion";
import { VoidCanvas, VoidFX } from "../styles/ep42/void";
import { LatticeCanvas, Lattice } from "../styles/ep42/lattice";
const SANS = "Montserrat";
export const VoidSheet: React.FC = () => {
  const st = [1, 0.66, 0.33, 0];
  const fx: VoidFX[] = st.map((p, i) => { const x0 = 40 + (i % 2) * 520, y0 = 180 + Math.floor(i / 2) * 860; return { presence: p, x0, y0, x1: x0 + 480, y1: y0 + 780, origin: { x: x0 + 240, y: y0 + 390 }, n: 34, tint: 0.7, shafts: 0.6, seed: 5 }; });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#0e3a5a,#051522)" }}>
      <VoidCanvas f={60} fx={fx} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={540} y={80} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={44} fill="#9fe6ff">ATMOSPHERIC VOID CINEMA</text>
        <text x={540} y={118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={18} fill="#7fa8c8">custom style 94 · O₂ glyphs as a metaphor for air · dissolve front · volumetric shafts</text>
        {st.map((p, i) => <g key={i}><rect x={40 + (i % 2) * 520} y={180 + Math.floor(i / 2) * 860} width={480} height={780} rx={18} fill="none" stroke="#3a6a8a" strokeWidth={3} /><text x={280 + (i % 2) * 520} y={1000 + Math.floor(i / 2) * 860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} fill="#fff">{`PRESENCE ${Math.round(p * 100)}%`}</text></g>)}
      </svg>
    </AbsoluteFill>
  );
};
export const LatticeSheet: React.FC = () => {
  const st = [0.1, 0.4, 0.75, 1];
  const l: Lattice[] = st.map((a, i) => { const x0 = 70 + (i % 2) * 520, y0 = 200 + Math.floor(i / 2) * 860; return { x0, y0, x1: x0 + 420, y1: y0 + 740, activation: a, seed: 9, n: 170 }; });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #0a2440 0%, #030812 72%)" }}>
      <LatticeCanvas f={60} l={l} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={540} y={80} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={44} fill="#bff0ff">BIOELECTRIC LATTICE</text>
        <text x={540} y={118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={18} fill="#7fa8c8">custom style 95 · fictional energy network · activation spreads from the core</text>
        {st.map((a, i) => <text key={i} x={280 + (i % 2) * 520} y={1000 + Math.floor(i / 2) * 860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} fill="#fff">{`ACTIVATION ${Math.round(a * 100)}%`}</text>)}
      </svg>
    </AbsoluteFill>
  );
};
