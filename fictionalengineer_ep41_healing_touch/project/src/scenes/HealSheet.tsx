// Healing-effect reference sheets: custom style 92 (Healing Aura Bloom) stages and custom style 93 (Cellular Weave) stages.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Hand } from "../components/cel";
import { AuraCanvas, Bloom } from "../styles/ep41/heal/aura";
import { WeaveCanvas, Weave } from "../styles/ep41/heal/weave";

const SANS = "Montserrat";
export const BloomSheet: React.FC = () => {
  const cells = [
    { t: "1 · FINGERTIPS GLOW", k: 0.35, flow: 0, en: 1, f: 10 },
    { t: "2 · CONTACT LIGHT", k: 0.8, flow: 0.1, en: 1, f: 30 },
    { t: "3 · PULSE + FLOW", k: 1, flow: 0.6, en: 1, f: 60 },
    { t: "4 · FULL BLOOM", k: 1, flow: 1, en: 1, f: 90 },
    { t: "5 · TIRED HEALER", k: 0.8, flow: 0.6, en: 0.25, f: 60 },
    { t: "6 · FADES, NO MARKS", k: 0.12, flow: 1, en: 1, f: 120 },
  ];
  const blooms: Bloom[] = cells.map((c, i) => {
    const cx = 270 + (i % 2) * 540, cy = 430 + Math.floor(i / 2) * 560;
    return { x: cx - 20, y: cy, k: c.k, t0: 0, energy: c.en, flow: c.flow, path: [{ x: cx - 20, y: cy }, { x: cx + 100, y: cy + 60 }, { x: cx + 220, y: cy + 80 }], size: 0.6, seed: i + 3, tips: i === 0 ? [{ x: cx - 40, y: cy - 120 }, { x: cx, y: cy - 130 }, { x: cx + 40, y: cy - 120 }] : [] };
  });
  return (
    <AbsoluteFill style={{ background: "#120e0a" }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={540} y={70} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={44} fill="#ffd27a">HEALING AURA BLOOM</text>
        <text x={540} y={104} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={18} fill="#b8a890">custom style 92 · warm contact light, pulses, flowing motes, energy-dependent brightness</text>
        {cells.map((c, i) => { const x = (i % 2) * 540, y = 160 + Math.floor(i / 2) * 560; return <g key={i}><rect x={x + 20} y={y} width={500} height={530} rx={20} fill="#1e1810" stroke="#4a3a24" strokeWidth={3} /><g transform={`translate(${x + 270} ${y + 300}) scale(0.5)`}><Hand x={-60} y={60} s={1.1} rot={-30} back curl={[0.2, 0.2, 0.2, 0.25, 0.3]} /></g><text x={x + 270} y={y + 500} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={24} fill="#fff">{c.t}</text></g>; })}
      </svg>
      {cells.map((c, i) => <AuraCanvas key={i} f={c.f} blooms={[blooms[i]]} />)}
    </AbsoluteFill>
  );
};
export const WeaveSheet: React.FC = () => {
  const st = [{ t: "DISORDERED", fr: 0 }, { t: "ENERGY ENTERS", fr: 0.25 }, { t: "RE-FORMING", fr: 0.6 }, { t: "ORGANISED", fr: 1 }];
  const ws: Weave[] = st.map((s, i) => { const x0 = 40 + (i % 2) * 520, y0 = 160 + Math.floor(i / 2) * 640; return { x0, y0, x1: x0 + 480, y1: y0 + 560, cell: 34, entry: { x: x0 + 240, y: y0 + 280 }, front: s.fr, flow: s.fr, damage: [{ x: x0 + 260, y: y0 + 300, r: 200 }], seed: 70 }; });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #0e2a44 0%, #050b18 70%)" }}>
      <WeaveCanvas f={40} weaves={ws} />
      <WeaveCanvas f={40} weaves={[{ x0: 290, y0: 1460, x1: 790, y1: 1880, cell: 22, entry: { x: 680, y: 1724 }, front: 0.7, flow: 0.7, silhouette: true, seed: 71 }]} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={540} y={70} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={44} fill="#8fe6ff">CELLULAR WEAVE</text>
        <text x={540} y={104} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={18} fill="#7f9ab8">custom style 93 · abstract, symbolic — not real biology</text>
        {st.map((s, i) => <text key={i} x={280 + (i % 2) * 520} y={750 + Math.floor(i / 2) * 640} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} fill="#fff">{s.t}</text>)}
        <text x={140} y={1680} fontFamily={SANS} fontWeight={800} fontSize={22} fill="#ffd27a">SILHOUETTE</text>
        <text x={140} y={1708} fontFamily={SANS} fontWeight={800} fontSize={22} fill="#ffd27a">MODE</text>
      </svg>
    </AbsoluteFill>
  );
};
