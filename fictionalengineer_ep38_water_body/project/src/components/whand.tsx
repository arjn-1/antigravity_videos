// A hand that turns into shaded liquid water from the fingertips, can split into five streams and reform.
import React from "react";
import { Hand, LOOK, fingerPts } from "./cel";
import { Drop, Liquid, LiquidDefs } from "../styles/ep38/water";
import { clamp, hash, lerp, sm } from "../styles/ep38/kit";

const PALM = "M-96,-10 C-110,-80 -104,-150 -86,-196 C-40,-224 60,-226 92,-204 C112,-160 124,-100 118,-40 C112,-6 80,12 0,14 C-60,14 -90,8 -96,-10 Z";
const FW = [48, 44, 45, 42, 36];
const tf = (x: number, y: number, h: { x: number; y: number; s: number; rot: number }) => {
  const r = (h.rot * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return { x: h.x + (x * c - y * s) * h.s, y: h.y + (x * s + y * c) * h.s };
};
export type WHandProps = {
  x: number; y: number; s?: number; rot?: number; curl?: number[]; f: number; id: string;
  wave?: number; // 0 human … 1 all water (front starts at the middle fingertip and runs to the wrist)
  split?: number; // 0..1..0 fingers fly apart as streams and return
  frost?: number; // 0..1 an icy skin creeping over the water
  shrink?: number; // evaporation: 0..1 thins the water
  sleeve?: string; // draw a sleeve below the wrist
  drip?: boolean;
};
export const WaterHand: React.FC<WHandProps> = (p) => {
  const s = p.s ?? 1, rot = p.rot ?? 0, curl = p.curl ?? [0.1, 0.05, 0.05, 0.08, 0.12];
  const H = { x: p.x, y: p.y, s, rot };
  const w = clamp(p.wave ?? 1), split = clamp(p.split ?? 0), shrink = clamp(p.shrink ?? 0);
  const fingers = [0, 1, 2, 3, 4].map((i) => fingerPts(i, curl[i], 0.4));
  // the wave front, in hand-local units: distance from the middle fingertip
  const tip = fingers[2][3];
  const R = w * 760;
  const tipW = tf(tip.x, tip.y, H);
  const thin = 1 - shrink * 0.55;
  const sp = sm(split);
  // displaced finger polylines for the split: each finger stretches into a stream that arcs away
  const streams = fingers.map((pts, i) => {
    const base = pts[0], end = pts[pts.length - 1];
    const dir = Math.atan2(end.y - base.y, end.x - base.x) + (i - 2) * 0.35 * sp;
    const len = Math.hypot(end.x - base.x, end.y - base.y) * (1 + 1.6 * sp);
    const n = 16;
    return Array.from({ length: n }, (_, k) => {
      const t = k / (n - 1);
      const bend = Math.sin(t * Math.PI) * 60 * sp * (i % 2 ? 1 : -1);
      const x = base.x + Math.cos(dir) * len * t + Math.cos(dir + Math.PI / 2) * bend + Math.sin(p.f * 0.25 + k + i) * 6 * sp;
      const y = base.y + Math.sin(dir) * len * t + Math.sin(dir + Math.PI / 2) * bend;
      return { x, y, r: (FW[i] / 2) * thin * (1 - 0.35 * sp * Math.sin(t * Math.PI)) };
    });
  });
  const waterShapes = (
    <g>
      <path d={PALM} fill="#fff" transform={`translate(0 0) scale(${thin} 1)`} />
      <path d="M-78,0 L-80,140 L80,140 L78,0 Z" fill="#fff" transform={`scale(${thin} 1)`} />
      {streams.map((st, i) => st.map((q, k) => <circle key={`${i}-${k}`} cx={q.x} cy={q.y} r={q.r} fill="#fff" />))}
    </g>
  );
  const id = p.id;
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-wg`} gradientUnits="userSpaceOnUse" cx={tipW.x} cy={tipW.y} r={Math.max(1, R * s)}>
          <stop offset="0" stopColor="#fff" /><stop offset={Math.max(0, 1 - 40 / Math.max(R * s, 41))} stopColor="#fff" /><stop offset="1" stopColor="#000" />
        </radialGradient>
        <radialGradient id={`${id}-wi`} gradientUnits="userSpaceOnUse" cx={tipW.x} cy={tipW.y} r={Math.max(1, R * s)}>
          <stop offset="0" stopColor="#000" /><stop offset={Math.max(0, 1 - 40 / Math.max(R * s, 41))} stopColor="#000" /><stop offset="1" stopColor="#fff" />
        </radialGradient>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x={-500} y={-500} width={2100} height={2900}><rect x={-500} y={-500} width={2100} height={2900} fill={`url(#${id}-wg)`} /></mask>
        <mask id={`${id}-mi`} maskUnits="userSpaceOnUse" x={-500} y={-500} width={2100} height={2900}><rect x={-500} y={-500} width={2100} height={2900} fill={`url(#${id}-wi)`} /></mask>
        <LiquidDefs id={`${id}-lq`} lx={tipW.x - 300} ly={tipW.y - 500} blur={7} />
      </defs>
      {p.sleeve ? <g transform={`translate(${p.x} ${p.y}) rotate(${rot}) scale(${s})`}><rect x={-100} y={120} width={200} height={900} rx={40} fill={p.sleeve} stroke="#1e1a17" strokeWidth={6} /><rect x={-100} y={120} width={200} height={30} fill="#000" opacity={0.25} /></g> : null}
      {w < 0.999 ? <g mask={w > 0.001 ? `url(#${id}-mi)` : undefined}><Hand x={p.x} y={p.y} s={s} rot={rot} curl={curl} skin={LOOK.elias.skin} skinS={LOOK.elias.skinS} /></g> : null}
      {w > 0.001 ? (
        <g mask={w < 0.999 ? `url(#${id}-m)` : undefined}>
          <Liquid id={`${id}-lq`}><g transform={`translate(${p.x} ${p.y}) rotate(${rot}) scale(${s})`}>{waterShapes}</g></Liquid>
          {/* inner refraction lines and frost */}
          <g transform={`translate(${p.x} ${p.y}) rotate(${rot}) scale(${s})`} opacity={0.5}>
            {[0, 1, 2].map((k) => <path key={k} d={`M-80,${-60 - k * 50 + ((p.f * 2 + k * 30) % 50)} q40,-14 80,0 t80,0`} stroke="#e8fbff" strokeWidth={3} fill="none" />)}
          </g>
          {p.frost ? <g transform={`translate(${p.x} ${p.y}) rotate(${rot}) scale(${s})`} opacity={p.frost}>
            <path d={PALM} fill="#e8f7ff" opacity={0.55} />
            {streams.map((st, i) => <path key={i} d={st.map((q, k) => `${k ? "L" : "M"}${q.x},${q.y}`).join("")} stroke="#f4fbff" strokeWidth={FW[i] * 0.8} strokeLinecap="round" fill="none" opacity={0.6} />)}
            {Array.from({ length: 16 }, (_, k) => { const x = -90 + hash(k) * 200, y = -200 + hash(k * 3) * 200; return <path key={k} d={`M${x},${y} l${8 + hash(k * 5) * 20},${-10 - hash(k * 7) * 20} m-10,0 l14,12`} stroke="#ffffff" strokeWidth={2.5} />; })}
          </g> : null}
        </g>
      ) : null}
      {/* the travelling front: a bright meniscus with droplets */}
      {w > 0.02 && w < 0.98 ? (
        <g>
          {Array.from({ length: 8 }, (_, k) => {
            const a = -Math.PI / 2 + (hash(k * 3 + Math.floor(p.f / 3)) - 0.5) * 3.4;
            const rr = R * s * (0.9 + hash(k) * 0.12);
            return <Drop key={k} x={tipW.x + Math.cos(a) * rr} y={tipW.y + Math.sin(a) * rr * 0.9} r={6 + hash(k * 5) * 6} />;
          })}
        </g>
      ) : null}
      {p.drip && w > 0.5 ? [0, 1, 2].map((k) => { const ft = fingers[k + 1][3]; const q = tf(ft.x, ft.y, H); const t = (p.f * 1.6 + k * 23) % 60; return <Drop key={k} x={q.x} y={q.y + t * t * 0.18} r={9} op={1 - t / 60} />; }) : null}
    </g>
  );
};
