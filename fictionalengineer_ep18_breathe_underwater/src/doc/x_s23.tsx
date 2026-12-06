// Ep.18 S2/S3 helpers: haze overlay, rock arches, the underwater-city architecture (ribbed pressure
// domes, tube walkways, anchors, floor lights), kelp-farm rows, a netted children's park, lab interior bits.
import React from "react";
import { rng } from "../kit/common";
import { Person } from "./people";

/** a flat haze card in water colour — put between depth layers for atmospheric perspective */
export const Haze: React.FC<{ c: string; op: number; y?: number; h?: number }> = ({ c, op, y = -3000, h = 8000 }) =>
  op > 0 ? <rect x={-4000} y={y} width={9000} height={h} fill={c} opacity={op} /> : null;

/** big rock arch / tunnel mouth silhouette centred at x, base y */
export const RockArch: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string }> = ({ x, y, s = 1, c = "#173a48", c2 = "#21505e" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-620,0 L-600,-520 Q-560,-980 -120,-1060 Q380,-1080 560,-700 Q640,-480 620,0 L380,0 Q400,-420 260,-600 Q80,-780 -140,-720 Q-360,-640 -380,-300 L-370,0 Z" fill={c} />
    <path d="M-600,-520 Q-560,-980 -120,-1060 Q380,-1080 560,-700 Q420,-940 -100,-960 Q-500,-920 -600,-520 Z" fill={c2} />
    <path d="M380,0 Q400,-420 260,-600 Q330,-400 330,0 Z" fill="#0f2c38" />
  </g>
);

/** towering rock pillar */
export const Pillar: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string; seed?: number }> = ({ x, y, w = 260, h = 1200, c = "#1a4250", seed = 1 }) => {
  const r = rng(seed);
  const pts: string[] = [];
  for (let i = 0; i <= 8; i++) pts.push(`${x - w / 2 + (r() - 0.5) * 60 - i * 4},${y - (h * i) / 8}`);
  const pts2: string[] = [];
  for (let i = 8; i >= 0; i--) pts2.push(`${x + w / 2 + (r() - 0.5) * 60 + i * 3},${y - (h * i) / 8}`);
  return <path d={`M${pts.join(" L")} L${pts2.join(" L")} Z`} fill={c} />;
};

/**
 * Pressure-resistant habitat dome: ribbed transparent shell on an anchored concrete ring, warm interior
 * glow, optional people inside (rendered by caller through `inside`). Base at (x,y), radius r.
 */
export const Dome: React.FC<{ x: number; y: number; r: number; f?: number; glow?: number; inside?: React.ReactNode; tint?: string; seed?: number; lightK?: number }> = ({ x, y, r, f = 0, glow = 1, inside, tint = "#9ff0ff", seed = 1, lightK = 1 }) => {
  const ribs = 7;
  const rr = rng(seed);
  return (
    <g>
      {/* anchors */}
      {[-1, 1].map((sd) => <path key={sd} d={`M${x + sd * r * 0.9},${y} L${x + sd * r * 1.25},${y + 60}`} stroke="#3a4a52" strokeWidth={r * 0.05} />)}
      {/* interior glow + floor */}
      <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y} Z`} fill="#0a3550" />
      <ellipse cx={x} cy={y - r * 0.25} rx={r * 0.8} ry={r * 0.55} fill="#ffd9a0" opacity={0.16 * glow * lightK} />
      <rect x={x - r * 0.9} y={y - r * 0.12} width={r * 1.8} height={r * 0.12} fill="#2a3a44" />
      {/* inner floors / levels */}
      <rect x={x - r * 0.7} y={y - r * 0.55} width={r * 1.4} height={r * 0.05} fill="#2f4a58" opacity={0.9} />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={x - r * 0.62 + i * r * 0.22} y={y - r * 0.5} width={r * 0.12} height={r * 0.32} rx={4} fill={rr() < 0.6 ? "#ffe3a8" : "#bff4ff"} opacity={(0.55 + 0.3 * Math.sin(f * 0.05 + i)) * lightK} />
      ))}
      {inside}
      {/* glass shell */}
      <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y} Z`} fill={tint} opacity={0.14} />
      {Array.from({ length: ribs }).map((_, i) => {
        const a = (i + 1) / (ribs + 1);
        const rx = r * Math.cos(Math.PI * a);
        return <path key={i} d={`M${x + rx},${y} Q${x + rx * 0.98},${y - r * 0.9} ${x},${y - r}`} stroke="#cfeff6" strokeOpacity={0.4} strokeWidth={Math.max(2, r * 0.012)} fill="none" />;
      })}
      {[0.35, 0.68].map((k, i) => <path key={i} d={`M${x - r * Math.sqrt(1 - k * k)},${y - r * k} Q${x},${y - r * k - r * 0.08} ${x + r * Math.sqrt(1 - k * k)},${y - r * k}`} stroke="#cfeff6" strokeOpacity={0.35} strokeWidth={Math.max(2, r * 0.01)} fill="none" />)}
      <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y}`} stroke="#dff8ff" strokeOpacity={0.75} strokeWidth={Math.max(3, r * 0.018)} fill="none" />
      <path d={`M${x - r * 0.75},${y - r * 0.5} Q${x - r * 0.55},${y - r * 0.85} ${x - r * 0.15},${y - r * 0.95}`} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={Math.max(3, r * 0.03)} fill="none" strokeLinecap="round" />
      {/* base ring */}
      <rect x={x - r * 1.04} y={y - 4} width={r * 2.08} height={r * 0.1} rx={6} fill="#4a5a62" />
      {/* beacon */}
      <circle cx={x} cy={y - r - 10} r={Math.max(5, r * 0.03)} fill="#7ff6ff" opacity={0.6 + 0.4 * Math.sin(f * 0.15 + seed)} />
    </g>
  );
};

/** transparent tube walkway between two points (slight sag), with ring frames */
export const Tube: React.FC<{ x1: number; y1: number; x2: number; y2: number; w?: number; f?: number }> = ({ x1, y1, x2, y2, w = 46, f = 0 }) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + 40;
  const rings = 8;
  return (
    <g>
      <path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} stroke="#9ff0ff" strokeOpacity={0.2} strokeWidth={w} fill="none" strokeLinecap="round" />
      <path d={`M${x1},${y1 - w / 2} Q${mx},${my - w / 2} ${x2},${y2 - w / 2}`} stroke="#dff8ff" strokeOpacity={0.6} strokeWidth={3} fill="none" />
      <path d={`M${x1},${y1 + w / 2} Q${mx},${my + w / 2} ${x2},${y2 + w / 2}`} stroke="#dff8ff" strokeOpacity={0.4} strokeWidth={3} fill="none" />
      {Array.from({ length: rings }).map((_, i) => {
        const t = (i + 0.5) / rings;
        const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
        const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
        return <ellipse key={i} cx={px} cy={py} rx={w * 0.12} ry={w * 0.55} fill="none" stroke="#cfeff6" strokeOpacity={0.45} strokeWidth={3} />;
      })}
      {/* lights running along */}
      {Array.from({ length: 3 }).map((_, i) => {
        const t = ((f * 0.01 + i / 3) % 1);
        const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
        const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
        return <circle key={i} cx={px} cy={py} r={5} fill="#fff1c0" opacity={0.8} />;
      })}
    </g>
  );
};

/** seabed lights (glowing pathway dots) */
export const FloorLights: React.FC<{ x0: number; x1: number; y: number; f: number; n?: number; c?: string }> = ({ x0, x1, y, f, n = 20, c = "#7ff6ff" }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = x0 + ((x1 - x0) * i) / (n - 1);
      const k = 0.5 + 0.5 * Math.sin(f * 0.12 - i * 0.5);
      return <g key={i}><circle cx={x} cy={y} r={22} fill={c} opacity={0.12 * k} /><circle cx={x} cy={y} r={6} fill={c} opacity={0.6 + 0.4 * k} /></g>;
    })}
  </g>
);

/** rows of farmed seaweed on lines between buoys, swaying */
export const KelpFarm: React.FC<{ x: number; y: number; w: number; rows?: number; f: number; s?: number }> = ({ x, y, w, rows = 4, f, s = 1 }) => (
  <g>
    {Array.from({ length: rows }).map((_, r) => {
      const yy = y - r * 90 * s, sc = 1 - r * 0.12;
      const n = Math.floor(w / (46 * s * sc));
      return (
        <g key={r} opacity={1 - r * 0.12}>
          <path d={`M${x},${yy - 200 * s * sc} H${x + w}`} stroke="#c9b27a" strokeWidth={3} />
          {[0, 1].map((b) => <circle key={b} cx={x + b * w} cy={yy - 200 * s * sc} r={14 * s * sc} fill="#ff8a3a" />)}
          {Array.from({ length: n }).map((_, i) => {
            const bx = x + (i + 0.5) * (w / n);
            const sw = Math.sin(f * 0.04 + i * 0.7 + r) * 14 * s;
            return <path key={i} d={`M${bx},${yy - 200 * s * sc} q${sw},${80 * s * sc} ${sw * 0.4},${180 * s * sc}`} stroke={i % 3 ? "#5a9a3a" : "#7ab84a"} strokeWidth={12 * s * sc} fill="none" strokeLinecap="round" />;
          })}
        </g>
      );
    })}
  </g>
);

/** netted, protected aquatic park (a dome-shaped net) */
export const NetPark: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g>
    <path d={`M${x - r},${y} A${r},${r * 0.7} 0 0 1 ${x + r},${y}`} fill="#7ff6ff" opacity={0.06} />
    {Array.from({ length: 9 }).map((_, i) => {
      const a = (i + 1) / 10, rx = r * Math.cos(Math.PI * a);
      return <path key={i} d={`M${x + rx},${y} Q${x + rx},${y - r * 0.68} ${x},${y - r * 0.7}`} stroke="#e8f6ff" strokeOpacity={0.35} strokeWidth={2} fill="none" />;
    })}
    {[0.25, 0.5, 0.75].map((k, i) => <ellipse key={i} cx={x} cy={y - r * 0.7 * k} rx={r * Math.sqrt(1 - k * k)} ry={r * 0.05} fill="none" stroke="#e8f6ff" strokeOpacity={0.3} strokeWidth={2} />)}
    <path d={`M${x - r},${y} A${r},${r * 0.7} 0 0 1 ${x + r},${y}`} stroke="#ffd23f" strokeOpacity={0.7} strokeWidth={4} fill="none" />
    {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={x - r + (i * 2 * r) / 6} cy={y} r={7} fill="#ffd23f" />)}
  </g>
);

/** evolved-human palettes (other people) */
export const SWIMMERS = [
  { outfit: "modern", skin: "#7a4e30", hair: "#1b1410", c: "#2a2a3a", c2: "#22222e" },
  { outfit: "modern", skin: "#e8c4a4", hair: "#a86a3a", c: "#7a2a3a", c2: "#3a1a22" },
  { outfit: "modern", skin: "#c99a6a", hair: "#2a1a10", c: "#2f5f3a", c2: "#1f3a24" },
  { outfit: "modern", skin: "#6a4228", hair: "#1b1410", c: "#3a3a6a", c2: "#24244a" },
  { outfit: "modern", skin: "#d8a880", hair: "#4a2a12", c: "#6a4a1a", c2: "#3a2a10" },
] as const;

/** a standing/working person in a dome (scientist etc.) */
export const Worker: React.FC<{ x: number; y: number; h: number; f: number; i?: number; lab?: boolean; aR?: number }> = ({ x, y, h, f, i = 0, lab, aR }) => {
  const p = SWIMMERS[i % SWIMMERS.length];
  return <Person {...(p as object)} c={lab ? "#e8eef2" : p.c} x={x} y={y} h={h} aR={aR ?? 50 + Math.sin(f * 0.08 + i) * 15} eR={40} t={f} gills={0.2} />;
};
