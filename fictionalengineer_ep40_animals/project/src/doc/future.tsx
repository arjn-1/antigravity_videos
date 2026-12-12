// Ep.31 future-vision kit (vertical 1080x1920).
// PRESENT = a scene drawn at time t. FUTURE PREVIEW = the SAME scene drawn at t+Δ, overlaid in a cool translucent
// "echo" style (with short motion trails), aligned with the present so the two can be compared. CHANGED FUTURE =
// an outdated preview breaking up (dissolve + jitter). Plus a branching timeline tree, a countdown HUD, and the
// activation ring around the eyes.
import React from "react";
import { rng, clamp } from "../kit/common";
import { Person } from "./people";

export const FutureDefs: React.FC = () => (
  <>
    <filter id="fu-cool" x="-0.1" y="-0.1" width="1.2" height="1.2" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.2 0.3 0.1 0 0.25  0.25 0.4 0.15 0 0.45  0.3 0.45 0.25 0 0.7  0 0 0 1 0" />
    </filter>
    <radialGradient id="fu-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#dff4ff" stopOpacity={0.8} /><stop offset="0.5" stopColor="#7fc8ff" stopOpacity={0.35} /><stop offset="1" stopColor="#3a7aff" stopOpacity={0} /></radialGradient>
    <linearGradient id="fu-scan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe8ff" stopOpacity={0} /><stop offset="0.5" stopColor="#bfe8ff" stopOpacity={0.25} /><stop offset="1" stopColor="#bfe8ff" stopOpacity={0} /></linearGradient>
  </>
);

/**
 * Future preview overlay: render(t) draws the scene at a time. Draws it at `t` (future time) in the cool echo style,
 * plus `trails` fainter copies slightly earlier (motion trails). k = visibility 0..1. broken 0..1 = outdated/dissolving.
 */
export const Echo: React.FC<{ render: (t: number) => React.ReactNode; t: number; k: number; trails?: number; gap?: number; broken?: number; f?: number }> = ({ render, t, k, trails = 2, gap = 3, broken = 0, f = 0 }) => {
  if (k <= 0) return null;
  const R = rng(Math.floor(f / 2) + 3);
  return (
    <g opacity={clamp(k)}>
      {Array.from({ length: trails }).map((_, i) => <g key={i} filter="url(#fu-cool)" opacity={0.18 / (i + 1)} transform={`translate(${-(i + 1) * 6} 0)`}>{render(t - (i + 1) * gap)}</g>)}
      <g filter="url(#fu-cool)" opacity={0.62 * (1 - broken * 0.6)} transform={broken > 0 ? `translate(${(R() - 0.5) * 30 * broken} ${(R() - 0.5) * 10 * broken})` : undefined}>{render(t)}</g>
      {broken > 0 ? Array.from({ length: 14 }).map((_, i) => <rect key={`b${i}`} x={R() * 1080 - 100} y={R() * 1920} width={100 + R() * 500} height={4 + R() * 30} fill="#0a1020" opacity={0.6 * broken} />) : null}
      {/* faint scan band so the preview reads as "vision", not reality */}
      <rect x={-200} y={((f * 14) % 2400) - 300} width={1480} height={260} fill="url(#fu-scan)" />
    </g>
  );
};

/** Activation: translucent blue field at the eyes + radial ripple. (x,y) = between the eyes, s = face scale. */
export const VisionRing: React.FC<{ x: number; y: number; s?: number; f: number; k: number }> = ({ x, y, s = 1, f, k }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)} style={{ mixBlendMode: "screen" }}>
      <ellipse cx={x} cy={y} rx={70 * s} ry={22 * s} fill="url(#fu-glow)" />
      {[0, 1, 2].map((i) => { const u = ((f * 0.03 + i / 3) % 1); return <ellipse key={i} cx={x} cy={y} rx={(60 + 700 * u) * s} ry={(20 + 420 * u) * s} fill="none" stroke="#bfe8ff" strokeWidth={4 * (1 - u)} opacity={0.6 * (1 - u)} />; })}
    </g>
  );
};

/** Radial distortion rings over the whole frame (time-preview transition). u 0..1. */
export const TimeWarp: React.FC<{ u: number; cx?: number; cy?: number }> = ({ u, cx = 540, cy = 900 }) => {
  if (u <= 0 || u >= 1) return null;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      {Array.from({ length: 6 }).map((_, i) => { const r = (u * 1600 + i * 120) % 1800; return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={i % 2 ? "#ff6a8a" : "#6ad8ff"} strokeWidth={8} opacity={0.35 * Math.sin(Math.PI * u)} />; })}
    </g>
  );
};

/** Countdown / clock HUD, e.g. "60:00" or "+00:58". */
export const Countdown: React.FC<{ x: number; y: number; text: string; k: number; label?: string; size?: number; c?: string }> = ({ x, y, text, k, label = "FUTURE PREVIEW", size = 72, c = "#9fe0ff" }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-size * 2.4} y={-size * 1.05} width={size * 4.8} height={size * 1.75} rx={16} fill="rgba(4,10,20,0.72)" stroke={c} strokeWidth={3} />
      <text x={0} y={-size * 0.62} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={size * 0.26} letterSpacing={4} fill={c}>{label}</text>
      <text x={0} y={size * 0.42} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={size} fill="#ffffff">{text}</text>
    </g>
  );
};

/**
 * Branching future timelines from a present node at (x0,y0) growing upward to the "+60:00" horizon at yTop.
 * grow 0..1, likely = index of the most-likely leaf (bright), dim others. ghost = draw small translucent copies of
 * the protagonist along branches (who = CAST entry).
 */
export const TimelineTree: React.FC<{ x0: number; y0: number; yTop: number; f: number; grow: number; likely?: number; depth?: number; spread?: number; who?: object; fade?: number; seed?: number }> = ({ x0, y0, yTop, f, grow, likely = 5, depth = 4, spread = 820, who, fade = 0, seed = 4 }) => {
  const r = rng(seed);
  type Seg = { x1: number; y1: number; x2: number; y2: number; lvl: number; leaf: number; onLikely: boolean };
  const segs: Seg[] = [];
  const total = 1 << depth;
  const walk = (x: number, y: number, lvl: number, lo: number, hi: number) => {
    if (lvl >= depth) return;
    const dy = (y0 - yTop) / depth;
    for (const side of [0, 1]) {
      const nlo = side ? (lo + hi) / 2 : lo, nhi = side ? hi : (lo + hi) / 2;
      const leafMid = (nlo + nhi) / 2;
      const nx = x0 - spread / 2 + spread * (leafMid / total) + (r() - 0.5) * 30, ny = y - dy;
      segs.push({ x1: x, y1: y, x2: nx, y2: ny, lvl, leaf: Math.floor(leafMid), onLikely: likely >= nlo && likely < nhi });
      walk(nx, ny, lvl + 1, nlo, nhi);
    }
  };
  walk(x0, y0, 0, 0, total);
  const shown = grow * depth;
  return (
    <g opacity={1 - clamp(fade)}>
      {segs.map((s, i) => {
        const p = clamp(shown - s.lvl);
        if (p <= 0) return null;
        const mx = s.x1 + (s.x2 - s.x1) * 0.15, my = (s.y1 + s.y2) / 2;
        const ex = s.x1 + (s.x2 - s.x1) * p, ey = s.y1 + (s.y2 - s.y1) * p;
        const d = `M${s.x1},${s.y1} Q${mx},${my} ${ex},${ey}`;
        const c = s.onLikely ? "#ffd86a" : "#7fb8ff";
        return (
          <g key={i} style={{ mixBlendMode: "screen" }}>
            <path d={d} stroke={c} strokeWidth={s.onLikely ? 9 : 4} fill="none" opacity={s.onLikely ? 0.95 : 0.35} strokeLinecap="round" />
            {p >= 1 ? [0, 0.5].map((o, k) => { const u = (f * 0.03 + o + i * 0.07) % 1; return <circle key={k} cx={s.x1 + (s.x2 - s.x1) * u} cy={s.y1 + (s.y2 - s.y1) * u} r={s.onLikely ? 8 : 4} fill="#fff" opacity={s.onLikely ? 0.95 : 0.5} />; }) : null}
            {who && p >= 1 && s.lvl === depth - 1 ? <g filter="url(#fu-cool)" opacity={s.onLikely ? 0.85 : 0.3}><Person {...(who as object)} x={s.x2} y={s.y2 + 10} h={s.onLikely ? 120 : 80} t={f} mood="neutral" /></g> : null}
          </g>
        );
      })}
      <circle cx={x0} cy={y0} r={26 + 4 * Math.sin(f * 0.2)} fill="#fff" />
      <circle cx={x0} cy={y0} r={70} fill="url(#fu-glow)" />
    </g>
  );
};
