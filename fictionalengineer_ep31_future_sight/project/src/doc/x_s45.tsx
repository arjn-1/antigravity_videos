// Ep31 S4/S5 helpers: dark future-space backdrop, likely-path geometry (mirrors TimelineTree), outcome vignettes,
// bus / dropped bag / shout lines / heartbeat rings.
import React from "react";
import { clamp, rng } from "../kit/common";

/** Replicates TimelineTree's segment layout so we can trace / glow the most-likely path and move ghosts along it. */
export type TSeg = { x1: number; y1: number; x2: number; y2: number; lvl: number; onLikely: boolean; lo: number; hi: number };
export const treeSegs = (x0: number, y0: number, yTop: number, likely = 5, depth = 4, spread = 820, seed = 4) => {
  const r = rng(seed);
  const segs: TSeg[] = [];
  const total = 1 << depth;
  const walk = (x: number, y: number, lvl: number, lo: number, hi: number) => {
    if (lvl >= depth) return;
    const dy = (y0 - yTop) / depth;
    for (const side of [0, 1]) {
      const nlo = side ? (lo + hi) / 2 : lo, nhi = side ? hi : (lo + hi) / 2;
      const leafMid = (nlo + nhi) / 2;
      const nx = x0 - spread / 2 + spread * (leafMid / total) + (r() - 0.5) * 30, ny = y - dy;
      segs.push({ x1: x, y1: y, x2: nx, y2: ny, lvl, onLikely: likely >= nlo && likely < nhi, lo: nlo, hi: nhi });
      walk(nx, ny, lvl + 1, nlo, nhi);
    }
  };
  walk(x0, y0, 0, 0, total);
  return segs;
};
/** Ordered path of points from the root to leaf `leaf`. */
export const leafPath = (segs: TSeg[], x0: number, y0: number, leaf: number) => {
  const pts = [{ x: x0, y: y0 }];
  segs.filter((s) => leaf >= s.lo && leaf < s.hi).sort((a, b) => a.lvl - b.lvl).forEach((s) => pts.push({ x: s.x2, y: s.y2 }));
  return pts;
};
export const alongPath = (pts: { x: number; y: number }[], u: number) => {
  u = clamp(u) * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(u)), k = u - i;
  return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * k, y: pts[i].y + (pts[i + 1].y - pts[i].y) * k };
};

/** Dark futuristic space: deep gradient, perspective grid floor drifting toward camera, star dust. */
export const FutureSpace: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(77);
  const stars = Array.from({ length: 90 }, () => ({ x: r() * 1080, y: r() * 1920, s: 1 + r() * 2.5, p: r() * 6 }));
  const hz = 1330;
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill="#03060e" />
      <ellipse cx={540} cy={900} rx={900} ry={1100} fill="#0a1a34" opacity={0.7} />
      <ellipse cx={540} cy={1250} rx={520} ry={420} fill="#123a6a" opacity={0.25} />
      {stars.map((s, i) => <circle key={i} cx={s.x} cy={(s.y + f * 0.6 * s.s) % 1920} r={s.s} fill="#bfe4ff" opacity={0.25 + 0.25 * Math.sin(f * 0.1 + s.p)} />)}
      {/* grid floor */}
      {Array.from({ length: 13 }).map((_, i) => { const x = -1200 + i * 290; return <line key={"v" + i} x1={540 + (x - 540) * 0.08} y1={hz} x2={x} y2={2100} stroke="#3a7ad0" strokeWidth={2} opacity={0.35} />; })}
      {Array.from({ length: 9 }).map((_, i) => { const u = ((i + (f * 0.02) % 1) / 9); const y = hz + Math.pow(u, 2.2) * 800; return <line key={"h" + i} x1={-100} y1={y} x2={1180} y2={y} stroke="#3a7ad0" strokeWidth={2} opacity={0.12 + 0.3 * u} />; })}
      <line x1={-100} y1={hz} x2={1180} y2={hz} stroke="#6ab8ff" strokeWidth={3} opacity={0.5} />
    </g>
  );
};

/** Small outcome vignette disc with an icon + probability chip. */
export const Vignette: React.FC<{ x: number; y: number; kind: "safe" | "rain" | "bus" | "coffee" | "phone"; k: number; hot?: number; pct?: string }> = ({ x, y, kind, k, hot = 0, pct }) => {
  if (k <= 0) return null;
  const c = hot > 0.5 ? "#ffd86a" : "#7fb8ff";
  const icon = (() => {
    switch (kind) {
      case "safe": return <g><rect x={-30} y={-2} width={56} height={20} rx={6} fill="#4a8aff" /><path d="M-20,-2 L-12,-16 L12,-16 L20,-2 Z" fill="#4a8aff" /><circle cx={-16} cy={20} r={6} fill="#111" /><circle cx={16} cy={20} r={6} fill="#111" /><path d="M18,-30 l8,8 l16,-18" stroke="#6aff9a" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
      case "rain": return <g><path d="M-30,-4 Q-30,-28 0,-28 Q30,-28 30,-4 Z" fill="#9fd0ff" /><line x1={0} y1={-4} x2={0} y2={22} stroke="#9fd0ff" strokeWidth={4} />{[-18, 0, 18].map((d) => <line key={d} x1={d} y1={8} x2={d - 4} y2={18} stroke="#6ab8ff" strokeWidth={3} />)}</g>;
      case "bus": return <g><rect x={-34} y={-22} width={68} height={40} rx={8} fill="#ffb03a" /><rect x={-28} y={-16} width={56} height={14} fill="#2a3a4a" /><circle cx={-20} cy={20} r={6} fill="#111" /><circle cx={20} cy={20} r={6} fill="#111" /></g>;
      case "coffee": return <g><path d="M-20,-14 L20,-14 L16,22 L-16,22 Z" fill="#e8d8c0" /><path d="M20,-6 q14,0 12,12 q-2,8 -14,6" stroke="#e8d8c0" strokeWidth={5} fill="none" /><path d="M-6,-22 q6,-8 0,-14 M6,-22 q6,-8 0,-14" stroke="#bfe4ff" strokeWidth={3} fill="none" /></g>;
      case "phone": return <g><rect x={-16} y={-28} width={32} height={56} rx={6} fill="#1a2a3a" stroke="#bfe4ff" strokeWidth={3} /><circle cx={14} cy={-24} r={8} fill="#ff5a4a" /></g>;
    }
  })();
  return (
    <g transform={`translate(${x} ${y}) scale(${clamp(k)})`}>
      {hot > 0 ? <circle r={66 + 6 * hot} fill="#ffd86a" opacity={0.18 * hot} /> : null}
      <circle r={52} fill="rgba(6,14,28,0.85)" stroke={c} strokeWidth={hot > 0.5 ? 5 : 3} />
      {icon}
      {pct ? <g transform="translate(0 74)"><rect x={-40} y={-20} width={80} height={32} rx={16} fill={hot > 0.5 ? "#ffd86a" : "rgba(20,40,70,0.9)"} /><text x={0} y={4} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={22} fill={hot > 0.5 ? "#1a1204" : "#cfe6ff"}>{pct}</text></g> : null}
    </g>
  );
};

/** City bus (side view), front facing right. */
export const Bus: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-420} y={-180} width={420} height={170} rx={18} fill="#e89a2a" />
    <rect x={-400} y={-160} width={360} height={60} fill="#2a3a4a" opacity={0.9} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-400 + i * 90} y1={-160} x2={-400 + i * 90} y2={-100} stroke="#e89a2a" strokeWidth={6} />)}
    <rect x={-36} y={-160} width={30} height={110} fill="#2a3a4a" />
    <rect x={-420} y={-80} width={420} height={14} fill="#c87a1a" />
    <circle cx={-330} cy={-8} r={30} fill="#111" /><circle cx={-90} cy={-8} r={30} fill="#111" />
    <rect x={-14} y={-50} width={14} height={16} rx={3} fill="#fff6d8" />
  </g>
);

/** A dropped grocery bag with items spilling (u 0..1). */
export const DroppedBag: React.FC<{ x: number; y: number; u: number }> = ({ x, y, u }) => {
  const fall = Math.min(1, u * 2.2);
  const by = y - 160 * (1 - fall * fall);
  const sp = clamp((u - 0.45) / 0.55);
  return (
    <g>
      <g transform={`translate(${x} ${by}) rotate(${fall * 70})`}><path d="M-34,-40 L34,-40 L40,30 L-40,30 Z" fill="#c8a06a" /><path d="M-18,-40 q18,-26 36,0" stroke="#a8804a" strokeWidth={5} fill="none" /></g>
      {[0, 1, 2, 3].map((i) => { const a = -0.4 + i * 0.5; return <circle key={i} cx={x + Math.cos(a) * 160 * sp + 30} cy={y + 20 - Math.sin(sp * Math.PI) * 40 + i * 4} r={14} fill={["#ff5a3a", "#ffd23a", "#7ad04a", "#ff8a2a"][i]} opacity={sp > 0 ? 1 : 0} />; })}
    </g>
  );
};

/** Shout lines radiating from a point (k 0..1). */
export const ShoutLines: React.FC<{ x: number; y: number; k: number; dir?: number }> = ({ x, y, k, dir = -1 }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      {[-0.5, 0, 0.5].map((a, i) => { const ang = Math.PI + a * dir * -1; const r0 = 40, r1 = 40 + 80 * k; return <line key={i} x1={Math.cos(ang) * r0 * -dir} y1={Math.sin(ang) * r0} x2={Math.cos(ang) * r1 * -dir} y2={Math.sin(ang) * r1} stroke="#fff" strokeWidth={9} strokeLinecap="round" />; })}
    </g>
  );
};

/** Heartbeat: a double pulse every `period` frames; returns 0..1 envelope. */
export const beat = (f: number, period = 24) => { const p = f % period; return Math.max(Math.exp(-p * 0.35), p >= 7 ? 0.7 * Math.exp(-(p - 7) * 0.35) : 0); };
export const HeartRings: React.FC<{ f: number; cx: number; cy: number; k: number; period?: number }> = ({ f, cx, cy, k, period = 24 }) => {
  if (k <= 0) return null;
  const p = (f % period) / period;
  return (
    <g opacity={clamp(k)}>
      {[0, 0.3].map((o, i) => { const u = (p + o) % 1; return <circle key={i} cx={cx} cy={cy} r={120 + u * 700} fill="none" stroke="#ff3a4a" strokeWidth={14 * (1 - u)} opacity={0.6 * (1 - u)} />; })}
    </g>
  );
};
