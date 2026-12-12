// Catalog demos for the two Ep.41 custom styles in the repo's 1080x1350 frame.
//  92 · Healing Aura Bloom — a hand settles on another hand; warm contact light, slow pulses, motes flowing along the wrist.
//  93 · Cellular Weave — an abstract hex weave: a disordered patch re-forms as energy runs out along branching pathways.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { drawBloom } from "./aura";
import { drawWeave } from "./weave";

const Canvas: React.FC<{ draw: (ctx: CanvasRenderingContext2D, f: number) => void; bg: string }> = ({ draw, bg }) => {
  const f = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current; const ctx = c?.getContext("2d"); if (!ctx) return; ctx.clearRect(0, 0, 1080, 1350); draw(ctx, f); });
  return <AbsoluteFill style={{ background: bg }}><canvas ref={ref} width={1080} height={1350} /></AbsoluteFill>;
};
export const HealingAuraBloom: React.FC = () => (
  <Canvas bg="radial-gradient(ellipse at 50% 50%, #3a2a1c 0%, #0c0806 75%)" draw={(ctx, f) => {
    const cyc = f % 180, k = Math.min(1, cyc / 30) * (cyc > 140 ? (180 - cyc) / 40 : 1);
    drawBloom(ctx, f, { x: 520, y: 680, k, t0: f - cyc, flow: Math.min(1, cyc / 90), path: [{ x: 520, y: 680 }, { x: 700, y: 720 }, { x: 900, y: 740 }], size: 1.3 });
  }} />
);
export const CellularWeave: React.FC = () => (
  <Canvas bg="radial-gradient(ellipse at 50% 45%, #0e2a44 0%, #050b18 70%)" draw={(ctx, f) => {
    const t = (f % 240) / 200;
    drawWeave(ctx, f, { x0: 60, y0: 80, x1: 1020, y1: 1270, cell: 40, entry: { x: 540, y: 675 }, front: Math.min(1, t), flow: Math.min(1, t), damage: [{ x: 560, y: 700, r: 360 }], seed: 5 });
  }} />
);
