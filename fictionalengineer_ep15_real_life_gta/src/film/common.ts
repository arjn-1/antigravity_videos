// Shared helpers for the four blended styles (adapted from deenukhan/animation-styles, MIT).
import { interpolate } from "remotion";
export const W = 1080, H = 1920;
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const outCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const inOut = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
export const springish = (t: number, k = 170, d = 14) => {
  if (t <= 0) return 0;
  const s = t / 30, w = Math.sqrt(k), z = d / (2 * w);
  return 1 - Math.exp(-z * w * s) * Math.cos(w * Math.sqrt(Math.max(0.0001, 1 - z * z)) * s);
};
// sticker "slap": oversized → squash → settle (Sticker Explainer)
export const slap = (f: number, t0: number) => {
  const p = f - t0;
  if (p < 0) return null;
  return { s: interpolate(p, [0, 2, 4, 8], [1.9, 0.9, 1.06, 1], cl), r: interpolate(p, [0, 2, 4, 8], [12, -5, 2, 0], cl) };
};
export const burst = (r0: number, r1: number, n: number) => {
  let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? r0 : r1;
    d += `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)} `;
  }
  return `${d}Z`;
};
// money formatting for counters
export const money = (v: number, dec = 2) => "$" + v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
// the hero's (fictional) savings — the same number everywhere in the film
export const HERO_BALANCE = 48750;
// which "shot" of a list is active at frame f: [{a: startFrame, ...}]
export function shotAt<T extends { a: number }>(f: number, shots: T[]) {
  let i = 0;
  shots.forEach((s, k) => { if (f >= s.a) i = k; });
  return { i, shot: shots[i], age: f - shots[i].a, next: shots[i + 1]?.a ?? 1e9 };
}
