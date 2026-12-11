// Ep36 S4/S5 helpers: puppet stone, refracted beam, low-poly crystal chamber, crystals, shards, woodcut diagrams.
import React from "react";
import { hash, clamp, lerp } from "../styles/ep36/kit";
import { litColor, lowPolyField, lpOnce, LowPoly, WC, wedge, petal, diamond, SP } from "../styles/ep36/mat";

/* ---------- S4: shadow-puppet standing stone (leather cut-out with perforations) ---------- */
export const STONE_D = "M0,0 L18,-200 L60,-420 L120,-560 L196,-600 L252,-520 L272,-360 L290,-160 L300,0 Z";
export const PuppetStone: React.FC<{ x: number; y: number; id: string; shake?: number }> = ({ x, y, id, shake = 0 }) => {
  let holes = "";
  for (let i = 0; i < 6; i++) holes += diamond(140 + (i % 2 ? 30 : -20), -90 - i * 74, 9, 15);
  holes += petal(110, -300, -60, 70, 18) + petal(190, -230, -120, 60, 15) + petal(160, -440, -100, 56, 14);
  return (
    <g transform={`translate(${x + shake} ${y})`}>
      <mask id={id} maskUnits="userSpaceOnUse" x={-50} y={-700} width={420} height={760}>
        <path d={STONE_D} fill="#fff" />
        <path d={holes} fill="#000" />
        <path d="M70,-380 L130,-330 L110,-250 M210,-480 L230,-380" stroke="#000" strokeWidth={6} fill="none" />
      </mask>
      <rect x={-50} y={-700} width={420} height={760} fill={SP.ink} mask={`url(#${id})`} />
      <circle cx={150} cy={-40} r={7} fill={SP.light} />
      <path d="M150,-40 L190,700" stroke={SP.ink} strokeWidth={7} />
    </g>
  );
};

/* ---------- S4: lamp beam that refracts through glass into a spectrum ---------- */
const RAIN = ["#ff3b3b", "#ff9a2e", "#ffe14a", "#4fe07a", "#3fb7ff", "#7a5cff"];
export const Beam: React.FC<{ k: number; from: [number, number]; enter: [number, number]; exit: [number, number]; wall: number; y0: number; y1: number; f: number }> = ({ k, from, enter, exit, wall, y0, y1, f }) => {
  if (k < 0.01) return null;
  const w = 46;
  const n = RAIN.length;
  const fl = 0.85 + 0.15 * Math.sin(f * 0.3);
  return (
    <g opacity={k}>
      <path d={`M${from[0]},${from[1] - 30} L${enter[0]},${enter[1] - w} L${enter[0]},${enter[1] + w} L${from[0]},${from[1] + 30} Z`} fill="#fffbe8" opacity={0.55 * fl} />
      <path d={`M${from[0]},${from[1] - 10} L${enter[0]},${enter[1] - 14} L${enter[0]},${enter[1] + 14} L${from[0]},${from[1] + 10} Z`} fill="#ffffff" opacity={0.7} />
      {/* inside the body: bent path */}
      <path d={`M${enter[0]},${enter[1] - w} L${exit[0]},${exit[1] - 20} L${exit[0]},${exit[1] + 20} L${enter[0]},${enter[1] + w} Z`} fill="#ffffff" opacity={0.45} />
      {RAIN.map((c, i) => {
        const a = lerp(y0, y1, i / n), b = lerp(y0, y1, (i + 1) / n);
        const e0 = exit[1] - 20 + (40 * i) / n, e1 = exit[1] - 20 + (40 * (i + 1)) / n;
        return <path key={i} d={`M${exit[0]},${e0} L${wall},${a} L${wall},${b} L${exit[0]},${e1} Z`} fill={c} opacity={0.5 * fl} />;
      })}
      {/* spectrum spot on the cloth */}
      {RAIN.map((c, i) => <ellipse key={`s${i}`} cx={wall - 10} cy={lerp(y0, y1, (i + 0.5) / n)} rx={26} ry={(y1 - y0) / n / 1.6} fill={c} opacity={0.75} />)}
    </g>
  );
};
// rippling caustics on the ground
export const Caustics: React.FC<{ k: number; cx: number; cy: number; f: number }> = ({ k, cx, cy, f }) =>
  k < 0.01 ? null : (
    <g opacity={k} fill="none" stroke="#fff4c8" strokeWidth={4}>
      {Array.from({ length: 7 }, (_, i) => {
        const x = cx + (hash(i * 3.1) - 0.5) * 380, y = cy + (hash(i * 7.7) - 0.5) * 40;
        const r = 18 + hash(i) * 26 + Math.sin(f * 0.15 + i) * 6;
        return <path key={i} d={`M${x - r},${y} q${r / 2},${-r / 3} ${r},0 t${r},0`} opacity={0.6 + 0.4 * Math.sin(f * 0.2 + i * 2)} />;
      })}
    </g>
  );

/* ---------- S5: low-poly crystal chamber ---------- */
export const chamberBg = () =>
  lpOnce("s5-chamber", () => [
    ...lowPolyField(-40, -40, 1120, 1360, 96, (x, y) => (y < 500 ? "#1d1a3a" : "#20254a"), (x, y) => Math.sin(x * 0.011) * 60 + Math.cos(y * 0.013 + x * 0.004) * 70 + hash(Math.round(x * 0.03) + Math.round(y * 0.03) * 57) * 40, 571),
    ...lowPolyField(-40, 1340, 1120, 1960, 80, () => "#2a3a5a", (x, y) => (y - 1340) * 0.9 + Math.sin(x * 0.02) * 30 + hash(Math.round(x * 0.05) * 3 + Math.round(y * 0.05)) * 30, 572),
  ]);
export const Chamber: React.FC<{ dim?: number }> = ({ dim = 0 }) => (
  <g>
    <LowPoly tris={chamberBg()} />
    <rect width={1080} height={1920} fill="#05060f" opacity={0.25 + dim} />
  </g>
);
// a hexagonal crystal prism seen from the side: three faces + tip, flat shaded by L57
export const crystalFaces = (x: number, y: number, len: number, wid: number, deg: number, base: string, seed: number) => {
  const a = (deg * Math.PI) / 180, ux = Math.sin(a), uy = -Math.cos(a), px = Math.cos(a), py = Math.sin(a);
  const P = (u: number, v: number) => [x + ux * u + px * v, y + uy * u + py * v];
  const tip = P(len + wid * 0.9, 0);
  const cols = [[-1, 0.2, 0.5], [0, 0.35, 1], [1, 0.2, 0.5]];
  const vs = [-wid, -wid * 0.35, wid * 0.35, wid];
  const out: { d: string; c: string }[] = [];
  for (let i = 0; i < 3; i++) {
    const a0 = P(0, vs[i]), a1 = P(0, vs[i + 1]), b1 = P(len, vs[i + 1]), b0 = P(len, vs[i]);
    const n = cols[i];
    // rotate normal by crystal angle (in screen plane)
    const nx = n[0] * Math.cos(a) - 0 * Math.sin(a), ny = n[1] + n[0] * Math.sin(a) * 0.6;
    out.push({ d: `M${a0} L${a1} L${b1} L${b0} Z`.replace(/,/g, ","), c: litColor(base, nx, ny, n[2], hash(seed + i) - 0.5) });
    out.push({ d: `M${b0} L${b1} L${tip} Z`, c: litColor(base, nx, ny + 0.6, n[2] * 0.8, hash(seed + i + 9) - 0.5) });
  }
  return out;
};
export const CRYSTALS = (() => {
  const list: { x: number; y: number; len: number; wid: number; deg: number; c: string }[] = [];
  const clusters: [number, number, number, number][] = [[90, 1380, 1, 0], [1000, 1360, 1, 1], [180, 160, -1, 2], [920, 120, -1, 3], [40, 760, 1, 4], [1050, 820, 1, 5]];
  clusters.forEach(([cx, cy, dirn, s]) => {
    for (let i = 0; i < 6; i++) {
      const deg = (dirn > 0 ? 0 : 180) + (hash(s * 10 + i) - 0.5) * 110 + (cx < 540 ? 15 : -15) * dirn;
      list.push({ x: cx + (hash(s * 7 + i * 3) - 0.5) * 140, y: cy + (hash(s * 5 + i) - 0.5) * 50, len: 120 + hash(s + i * 1.7) * 260, wid: 26 + hash(s * 3 + i) * 34, deg, c: i % 3 === 0 ? "#7fe4ff" : i % 3 === 1 ? "#b39cff" : "#5fc8f0" });
    }
  });
  return list;
})();
export const Crystals: React.FC<{ f: number; glow?: number }> = ({ f, glow = 1 }) => {
  const faces = lpOnce("s5-cry", () => CRYSTALS.flatMap((c, i) => crystalFaces(c.x, c.y, c.len, c.wid, c.deg, c.c, i * 11)));
  return (
    <g>
      {CRYSTALS.map((c, i) => <ellipse key={`g${i}`} cx={c.x} cy={c.y} rx={c.len * 0.7} ry={c.len * 0.7} fill="url(#s5-cglow)" opacity={0.35 * glow} />)}
      <LowPoly tris={faces} />
      {CRYSTALS.map((c, i) => {
        const ph = (f + i * 23) % 70;
        const a = ph < 14 ? Math.sin((ph / 14) * Math.PI) : 0;
        if (a <= 0) return null;
        const r = (c.deg * Math.PI) / 180;
        const x = c.x + Math.sin(r) * c.len * 0.8, y = c.y - Math.cos(r) * c.len * 0.8;
        return <Star key={i} x={x} y={y} r={30 * a} />;
      })}
    </g>
  );
};
export const Star: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = "#fff" }) =>
  r < 0.5 ? null : <path d={`M${x},${y - r} L${x + r * 0.16},${y - r * 0.16} L${x + r},${y} L${x + r * 0.16},${y + r * 0.16} L${x},${y + r} L${x - r * 0.16},${y + r * 0.16} L${x - r},${y} L${x - r * 0.16},${y - r * 0.16} Z`} fill={c} />;

// falling low-poly rock
export const ROCK = [[-60, -20], [-30, -62], [26, -58], [64, -10], [44, 46], [-14, 60], [-58, 30]];
export const Rock: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => {
  const c = [0, 0];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {ROCK.map((p, i) => {
        const q = ROCK[(i + 1) % ROCK.length];
        const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
        return <path key={i} d={`M${c[0]},${c[1]} L${p[0]},${p[1]} L${q[0]},${q[1]} Z`} fill={litColor("#6a6d80", mx, -my, 60, hash(i) - 0.5)} stroke="#2a2c38" strokeWidth={1} />;
      })}
    </g>
  );
};
// a small diamond shard (tumbling triangle)
export const Shard: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0,-22 L20,10 L0,4 Z" fill="#ffffff" stroke="#9fd2f0" strokeWidth={1.5} />
    <path d="M0,-22 L0,4 L-16,12 Z" fill="#bfe8fb" stroke="#9fd2f0" strokeWidth={1.5} />
    <path d="M-16,12 L0,4 L20,10 Z" fill="#8cc4e6" />
  </g>
);

/* ---------- S5: woodcut gem + hammer diagrams ---------- */
export const gemD = (cx: number, cy: number, r: number) => `M${cx - r},${cy - r * 0.3} L${cx - r * 0.55},${cy - r * 0.75} L${cx + r * 0.55},${cy - r * 0.75} L${cx + r},${cy - r * 0.3} L${cx},${cy + r} Z`;
export const gemCuts = (cx: number, cy: number, r: number) =>
  wedge(cx - r * 0.55, cy - r * 0.75, cx - r * 0.2, cy - r * 0.3, 3) + wedge(cx + r * 0.55, cy - r * 0.75, cx + r * 0.2, cy - r * 0.3, 3) +
  wedge(cx - r * 0.2, cy - r * 0.3, cx, cy + r * 0.9, 4) + wedge(cx + r * 0.2, cy - r * 0.3, cx, cy + r * 0.9, 4) + wedge(cx - r * 0.9, cy - r * 0.3, cx + r * 0.9, cy - r * 0.3, 3);
export const HAMMER = "M-14,0 L14,0 L14,-150 L-14,-150 Z M-60,-150 L60,-150 L60,-205 L-60,-205 Z";
