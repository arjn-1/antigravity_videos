// ============================================================================================
// Custom style 94 · ATMOSPHERIC VOID CINEMA (FictionalEngineer extension of deenukhan/animation-styles)
// A storytelling metaphor for "air" and its absence: glowing O₂ glyph particles drift at several depths (size, blur and
// brightness by depth) through soft volumetric light shafts. When `presence` drops, a dissolve front sweeps out from
// `origin`: each glyph flares, shrinks to a spark and is gone, leaving empty, still, cyan-tinted space. Optional heat-haze
// style distortion for the plate behind (SVG displacement, <VoidDefs/> + filter="url(#void-dist)").
// Not a measurement and not a real process — a visual metaphor only.
// ============================================================================================
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";

const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export type VoidFX = {
  presence: number; // 1 = air everywhere, 0 = all gone
  origin?: { x: number; y: number }; // where the dissolve starts
  n?: number; // glyph count
  shafts?: number; // 0..1 volumetric light shafts
  tint?: number; // 0..1 cyan void tint once the air is gone
  drift?: [number, number]; // drift velocity px/frame
  x0?: number; y0?: number; x1?: number; y1?: number; // region
  seed?: number; color?: [number, number, number];
};
export const drawVoid = (ctx: CanvasRenderingContext2D, f: number, v: VoidFX) => {
  const x0 = v.x0 ?? 0, y0 = v.y0 ?? 0, x1 = v.x1 ?? 1080, y1 = v.y1 ?? 1920, W = x1 - x0, H = y1 - y0;
  const o = v.origin ?? { x: (x0 + x1) / 2, y: (y0 + y1) / 2 };
  const maxR = Math.hypot(Math.max(o.x - x0, x1 - o.x), Math.max(o.y - y0, y1 - o.y));
  const front = (1 - clamp(v.presence)) * maxR * 1.15; // radius already emptied
  const c = v.color ?? [150, 236, 255];
  const seed = v.seed ?? 1;
  ctx.save();
  ctx.beginPath(); ctx.rect(x0, y0, W, H); ctx.clip();
  // volumetric shafts
  if (v.shafts) {
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 6; i++) {
      const bx = x0 + ((hash(i + seed) * W + f * 0.4) % W), w = 60 + hash(i * 3) * 140;
      const g = ctx.createLinearGradient(bx, y0, bx + 300, y1);
      const a = v.shafts * (0.07 + 0.05 * Math.sin(f * 0.03 + i));
      g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${a})`); g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(bx, y0); ctx.lineTo(bx + w, y0); ctx.lineTo(bx + w + 380, y1); ctx.lineTo(bx + 380, y1); ctx.closePath(); ctx.fill();
    }
  }
  // empty-space tint inside the front
  if (v.tint && front > 1) {
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, Math.max(2, front));
    g.addColorStop(0, `rgba(10,40,60,${0.22 * v.tint})`); g.addColorStop(0.92, `rgba(10,40,60,${0.12 * v.tint})`); g.addColorStop(1, "rgba(10,40,60,0)");
    ctx.fillStyle = g; ctx.fillRect(x0, y0, W, H);
    ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${0.35 * (1 - clamp(1 - v.presence) * 0.6)})`;
    ctx.lineWidth = 3; ctx.setLineDash([10, 14]);
    ctx.beginPath(); ctx.arc(o.x, o.y, front, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  }
  // glyphs
  ctx.globalCompositeOperation = "lighter";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const n = v.n ?? 70;
  const [dx, dy] = v.drift ?? [0.25, -0.35];
  for (let i = 0; i < n; i++) {
    const depth = 0.35 + hash(i * 7 + seed) * 0.65; // 0.35 far … 1 near
    const x = x0 + ((((hash(i + seed) * W + f * dx * depth + Math.sin(f * 0.02 + i) * 14) % W) + W) % W);
    const y = y0 + ((((hash(i * 3 + seed) * H + f * dy * depth + Math.cos(f * 0.017 + i) * 10) % H) + H) % H);
    const d = Math.hypot(x - o.x, y - o.y);
    const past = (front - d) / 140; // >0: the front has passed this glyph
    if (past > 1) continue;
    const flare = past > 0 ? Math.sin(clamp(past) * Math.PI) : 0;
    const life = past > 0 ? 1 - clamp(past) : 1;
    const size = (16 + depth * 26) * (0.4 + 0.6 * life);
    const a = (0.25 + 0.55 * depth) * life + flare * 0.6;
    const g = ctx.createRadialGradient(x, y, 0, x, y, size * 1.6);
    g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${0.25 * a})`); g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, size * 1.6, 0, Math.PI * 2); ctx.fill();
    if (life > 0.2) {
      ctx.font = `700 ${Math.round(size)}px Montserrat`;
      ctx.fillStyle = `rgba(230,252,255,${0.85 * a})`;
      ctx.fillText("O", x - size * 0.15, y);
      ctx.font = `700 ${Math.round(size * 0.5)}px Montserrat`;
      ctx.fillText("2", x + size * 0.38, y + size * 0.3);
    } else {
      ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
};
export const VoidCanvas: React.FC<{ f: number; fx: VoidFX[] }> = ({ f, fx }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current; const ctx = c?.getContext("2d"); if (!ctx) return;
    ctx.clearRect(0, 0, 1080, 1920);
    fx.forEach((v) => drawVoid(ctx, f, v));
  });
  return <AbsoluteFill style={{ pointerEvents: "none" }}><canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", width: 1080, height: 1920 }} /></AbsoluteFill>;
};
// subtle cinematic distortion for the plate behind (heat-haze / water wobble), animated by frame
export const VoidDefs: React.FC<{ f: number; k: number; id?: string }> = ({ f, k, id = "void-dist" }) => (
  <defs>
    <filter id={id} filterUnits="userSpaceOnUse" x={-100} y={-100} width={1280} height={2120}>
      <feTurbulence type="fractalNoise" baseFrequency={`0.006 ${0.012 + 0.002 * Math.sin(f * 0.05)}`} numOctaves={2} seed={Math.floor(f / 2) % 50} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={k * 14} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
);
