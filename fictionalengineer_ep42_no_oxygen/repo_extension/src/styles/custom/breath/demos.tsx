// Catalog demos for the two Ep.42 custom styles in the repo's 1080x1350 frame.
//  94 · Atmospheric Void Cinema — O₂ glyphs drifting through shafts of light dissolve from the centre outward, then return.
//  95 · Bioelectric Lattice — a body silhouette's fictional energy network switches on from the chest out to the limbs.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { drawVoid } from "./void";
import { drawLattice } from "./lattice";

const Canvas: React.FC<{ draw: (ctx: CanvasRenderingContext2D, f: number) => void; bg: string }> = ({ draw, bg }) => {
  const f = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const ctx = ref.current?.getContext("2d"); if (!ctx) return; ctx.clearRect(0, 0, 1080, 1350); draw(ctx, f); });
  return <AbsoluteFill style={{ background: bg }}><canvas ref={ref} width={1080} height={1350} /></AbsoluteFill>;
};
export const AtmosphericVoidCinema: React.FC = () => (
  <Canvas bg="linear-gradient(#0e3a5a,#051522)" draw={(ctx, f) => {
    const c = (f % 240) / 240, p = c < 0.5 ? 1 - c * 2.2 : (c - 0.6) * 2.5;
    drawVoid(ctx, f, { presence: Math.max(0, Math.min(1, p)), x0: 0, y0: 0, x1: 1080, y1: 1350, origin: { x: 540, y: 675 }, n: 80, shafts: 0.8, tint: 0.6 });
  }} />
);
export const BioelectricLattice: React.FC = () => (
  <Canvas bg="radial-gradient(ellipse at 50% 45%, #0a2440 0%, #030812 72%)" draw={(ctx, f) => {
    drawLattice(ctx, f, { x0: 330, y0: 80, x1: 750, y1: 1290, activation: Math.min(1, (f % 240) / 160), seed: 3, n: 260 });
  }} />
);
