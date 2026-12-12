// ============================================================================================
// Custom style 92 · HEALING AURA BLOOM (FictionalEngineer extension of deenukhan/animation-styles)
// Warm golden light at a point of contact: a soft core with controlled lens glow, slow expanding pulse rings, motes that
// drift out and then flow along a path (through the injured area / a silhouette), fingertip glints, flowing light trails.
// Drawn on a transparent canvas with additive light so it sits over any plate; everything is a pure function of the frame.
// `k` is the bloom's strength (0 off … 1 full), `energy` dims it as the healer tires, `fade` lets it die out.
// ============================================================================================
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";

export type P2 = { x: number; y: number };
export type Bloom = {
  x: number; y: number; // contact point (screen px)
  k: number; // strength 0..1
  t0?: number; // frame the bloom started (pulses are counted from here)
  energy?: number; // 0..1 healer's reserve (dims the light, shrinks the motes)
  path?: P2[]; // flow path through the affected area (screen px)
  flow?: number; // 0..1 how far along the path the light has travelled
  tips?: P2[]; // fingertips that glow
  size?: number; // overall scale (1 = a hand-sized bloom in a close-up)
  seed?: number;
  hue?: "gold" | "dim";
};
const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const along = (path: P2[], u: number): P2 => {
  if (path.length === 1) return path[0];
  const seg: number[] = [0];
  for (let i = 1; i < path.length; i++) seg.push(seg[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y));
  const d = clamp(u) * seg[seg.length - 1];
  let j = 0;
  while (j < seg.length - 2 && seg[j + 1] < d) j++;
  const t = (d - seg[j]) / Math.max(1e-6, seg[j + 1] - seg[j]);
  return { x: path[j].x + (path[j + 1].x - path[j].x) * t, y: path[j].y + (path[j + 1].y - path[j].y) * t };
};
const glow = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, a: number, c: [number, number, number]) => {
  if (a <= 0.003 || r <= 0.5) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${a})`);
  g.addColorStop(0.35, `rgba(${c[0]},${c[1]},${c[2]},${a * 0.35})`);
  g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
};
const GOLD: [number, number, number] = [255, 196, 92], WHITE: [number, number, number] = [255, 246, 214], AMBER: [number, number, number] = [255, 150, 60];
export const drawBloom = (ctx: CanvasRenderingContext2D, f: number, b: Bloom) => {
  const k = clamp(b.k), en = b.energy ?? 1, S = b.size ?? 1, seed = b.seed ?? 1;
  if (k < 0.004) return;
  const age = f - (b.t0 ?? 0);
  const A = k * (0.35 + 0.65 * en);
  const breath = 1 + 0.08 * Math.sin(f * 0.18 + seed);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  // core + soft halo (controlled: the halo never exceeds ~220 px in a close-up)
  glow(ctx, b.x, b.y, 230 * S * breath * (0.5 + 0.5 * k), 0.26 * A, AMBER);
  glow(ctx, b.x, b.y, 120 * S * breath, 0.5 * A, GOLD);
  glow(ctx, b.x, b.y, 38 * S, 0.9 * A, WHITE);
  // anamorphic lens streak, faint
  ctx.globalAlpha = 0.22 * A;
  const sg = ctx.createLinearGradient(b.x - 320 * S, b.y, b.x + 320 * S, b.y);
  sg.addColorStop(0, "rgba(255,200,120,0)"); sg.addColorStop(0.5, "rgba(255,230,170,1)"); sg.addColorStop(1, "rgba(255,200,120,0)");
  ctx.fillStyle = sg; ctx.fillRect(b.x - 320 * S, b.y - 2.5 * S, 640 * S, 5 * S);
  ctx.globalAlpha = 1;
  // slow pulse rings, one every 34 frames
  for (let p = 0; p < 4; p++) {
    const a2 = ((age - p * 34) % 136 + 136) % 136;
    if (age - p * 34 < 0) continue;
    const u = a2 / 100;
    if (u > 1) continue;
    const r = (30 + u * 260) * S;
    ctx.strokeStyle = `rgba(255,214,140,${(1 - u) * 0.5 * A})`;
    ctx.lineWidth = (6 - u * 4) * S;
    ctx.beginPath(); ctx.ellipse(b.x, b.y, r, r * 0.62, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // fingertip glints
  (b.tips ?? []).forEach((t, i) => glow(ctx, t.x, t.y, (26 + 6 * Math.sin(f * 0.3 + i)) * S, 0.7 * A, GOLD));
  // flowing motes: half drift from the contact point, half run along the path with trailing light
  const N = Math.round(90 * (0.4 + 0.6 * en));
  for (let i = 0; i < N; i++) {
    const life = 70 + hash(i + seed) * 60;
    const ph = ((age * (0.8 + hash(i * 3) * 0.6) + hash(i * 5 + seed) * life) % life) / life;
    let x: number, y: number;
    if (b.path && b.path.length > 1 && i % 2 === 0) {
      const u = ph * clamp(b.flow ?? 1);
      const q = along(b.path, u);
      const n = (hash(i * 7) - 0.5) * 44 * S;
      x = q.x + n; y = q.y + (hash(i * 11) - 0.5) * 30 * S + Math.sin(age * 0.1 + i) * 6 * S;
      // trail
      const q2 = along(b.path, Math.max(0, u - 0.05));
      ctx.strokeStyle = `rgba(255,210,130,${0.35 * A * Math.sin(ph * Math.PI)})`;
      ctx.lineWidth = 2.2 * S; ctx.beginPath(); ctx.moveTo(q2.x + n, q2.y); ctx.lineTo(x, y); ctx.stroke();
    } else {
      const ang = hash(i * 13 + seed) * Math.PI * 2, sp = (60 + hash(i * 17) * 170) * S;
      x = b.x + Math.cos(ang) * sp * ph + Math.sin(age * 0.05 + i) * 8 * S;
      y = b.y + Math.sin(ang) * sp * ph * 0.7 - ph * 60 * S;
    }
    const r = (2 + hash(i * 19) * 3.5) * S * (0.6 + 0.4 * en);
    const a = Math.sin(ph * Math.PI) * A;
    glow(ctx, x, y, r * 5, 0.35 * a, GOLD);
    ctx.fillStyle = `rgba(255,248,224,${0.9 * a})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  // the travelling front of light along the path
  if (b.path && b.path.length > 1 && (b.flow ?? 0) > 0.01 && (b.flow ?? 0) < 0.999) {
    const q = along(b.path, b.flow!);
    glow(ctx, q.x, q.y, 110 * S, 0.45 * A, GOLD);
  }
  ctx.restore();
};
// free-floating golden motes in sunlight (atmosphere for the last scene)
export const drawMotes = (ctx: CanvasRenderingContext2D, f: number, n: number, k: number, seed = 3, w = 1080, h = 1920) => {
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    const x = ((hash(i + seed) * w + f * (0.2 + hash(i * 3) * 0.5) + Math.sin(f * 0.02 + i) * 20) % w + w) % w;
    const y = ((hash(i * 7 + seed) * h - f * (0.3 + hash(i * 5) * 0.6)) % h + h) % h;
    const r = 1.5 + hash(i * 9) * 3.5, a = k * (0.3 + 0.5 * Math.abs(Math.sin(f * 0.05 + i)));
    glow(ctx, x, y, r * 6, 0.25 * a, GOLD);
    ctx.fillStyle = `rgba(255,240,200,${a})`; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
};
export const AuraCanvas: React.FC<{ f: number; blooms: Bloom[]; motes?: { n: number; k: number; seed?: number }; style?: React.CSSProperties }> = ({ f, blooms, motes, style }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    ctx.clearRect(0, 0, 1080, 1920);
    if (motes) drawMotes(ctx, f, motes.n, motes.k, motes.seed);
    blooms.forEach((b) => drawBloom(ctx, f, b));
  });
  return <AbsoluteFill style={{ pointerEvents: "none", ...style }}><canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", width: 1080, height: 1920 }} /></AbsoluteFill>;
};
