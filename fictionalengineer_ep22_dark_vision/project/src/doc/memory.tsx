// Ep.19 memory kit (vertical 1080x1920): floating photographic memory fragments, glowing neural threads
// between them, drifting shards, and an extreme eye close-up with a reflection. Artistic representations
// of recall — not files, not a computer. No animated SVG filters.
import React from "react";
import { rng, clamp, ease } from "../kit/common";

export const MemDefs: React.FC = () => (
  <>
    <radialGradient id="m-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe3a8" stopOpacity={0.9} /><stop offset="1" stopColor="#ffe3a8" stopOpacity={0} /></radialGradient>
    <radialGradient id="m-blue" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#8fe3ff" stopOpacity={0.8} /><stop offset="1" stopColor="#8fe3ff" stopOpacity={0} /></radialGradient>
    <radialGradient id="m-iris" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#2a1a10" /><stop offset="0.35" stopColor="#5a3a1a" /><stop offset="0.75" stopColor="#8a5a2a" /><stop offset="1" stopColor="#2a1a10" />
    </radialGradient>
    <radialGradient id="m-sclera" cx="0.5" cy="0.45" r="0.6"><stop offset="0.6" stopColor="#f4efe8" /><stop offset="1" stopColor="#c9b8a8" /></radialGradient>
    <linearGradient id="m-sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.45} /><stop offset="0.5" stopColor="#fff" stopOpacity={0} /></linearGradient>
  </>
);

/**
 * A floating memory fragment: a photo with a thin white border and a warm (or cold) glow.
 * children are drawn in a local box (0,0)-(w,h) and clipped. k = appear 0..1, tone "warm"|"cold"|"dim".
 */
export const MemFrame: React.FC<{ id: string; x: number; y: number; w: number; h: number; rot?: number; k?: number; tone?: "warm" | "cold" | "dim"; children?: React.ReactNode; label?: string; f?: number }> = ({ id, x, y, w, h, rot = 0, k = 1, tone = "warm", children, label, f = 0 }) => {
  if (k <= 0) return null;
  const glow = tone === "warm" ? "url(#m-glow)" : tone === "cold" ? "url(#m-blue)" : "none";
  const bob = Math.sin(f * 0.04 + x * 0.01) * 6;
  const kk = ease(clamp(k));
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${rot}) scale(${0.85 + 0.15 * kk})`} opacity={kk * (tone === "dim" ? 0.55 : 1)}>
      {glow !== "none" ? <ellipse cx={0} cy={0} rx={w * 0.85} ry={h * 0.85} fill={glow} opacity={0.5} /> : null}
      <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + 20} rx={6} fill="#f4efe6" />
      <clipPath id={`mf-${id}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
      <g clipPath={`url(#mf-${id})`}>
        <g transform={`translate(${-w / 2} ${-h / 2})`}>{children}</g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#m-sheen)" />
        {tone === "dim" ? <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#10141e" opacity={0.35} /> : null}
      </g>
      {label ? <text x={0} y={h / 2 + 46} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={26} letterSpacing={4} fill={tone === "cold" ? "#9fe8ff" : "#ffe3a8"}>{label}</text> : null}
    </g>
  );
};

/** Glowing neural threads linking points, with sparks travelling along them. */
export const Threads: React.FC<{ pts: { x: number; y: number }[]; f: number; k?: number; c?: string; from?: { x: number; y: number } }> = ({ pts, f, k = 1, c = "#ffd98a", from }) => {
  if (k <= 0) return null;
  const pairs: [{ x: number; y: number }, { x: number; y: number }][] = from ? pts.map((p) => [from, p]) : pts.slice(1).map((p, i) => [pts[i], p]);
  return (
    <g opacity={clamp(k)}>
      {pairs.map(([a, b], i) => {
        const mx = (a.x + b.x) / 2 + Math.sin(i * 2.1) * 120, my = (a.y + b.y) / 2 + Math.cos(i * 1.7) * 90;
        const t = ((f * 0.02 + i * 0.37) % 1);
        const qx = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * mx + t * t * b.x, qy = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * my + t * t * b.y;
        return (
          <g key={i}>
            <path d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`} stroke={c} strokeWidth={8} opacity={0.12} fill="none" />
            <path d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`} stroke={c} strokeWidth={2.5} opacity={0.7} fill="none" />
            <circle cx={qx} cy={qy} r={7} fill="#fff" />
            <circle cx={qx} cy={qy} r={18} fill={c} opacity={0.35} />
          </g>
        );
      })}
    </g>
  );
};

/** Drifting glass shards / light motes around a point (memory dust). */
export const Shards: React.FC<{ f: number; cx?: number; cy?: number; r?: number; n?: number; seed?: number; c?: string; op?: number }> = ({ f, cx = 540, cy = 900, r: R = 600, n = 50, seed = 3, c = "#ffe3a8", op = 0.7 }) => {
  const r = rng(seed);
  return (
    <g opacity={op}>
      {Array.from({ length: n }).map((_, i) => {
        const a = r() * Math.PI * 2 + f * 0.003 * (r() < 0.5 ? 1 : -1), d = R * (0.2 + r() * 0.8), s = 4 + r() * 14;
        const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 1.3 - ((f * (0.3 + r())) % 200);
        return <rect key={i} x={x} y={y} width={s} height={s * 0.7} fill={c} opacity={0.25 + 0.5 * Math.abs(Math.sin(f * 0.04 + i))} transform={`rotate(${r() * 90 + f * 0.5} ${x} ${y})`} />;
      })}
    </g>
  );
};

/** Extreme close-up of an eye (centre x,y, radius R). The reflection (children, drawn in a ±R box) sits in the iris/pupil. dil = pupil dilation 0..1. */
export const Eye: React.FC<{ x: number; y: number; R: number; dil?: number; blink?: number; children?: React.ReactNode; skin?: string }> = ({ x, y, R, dil = 0.4, blink = 0, children, skin = "#9a6a46" }) => {
  const open = 1 - clamp(blink);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-R * 3} y={-R * 3} width={R * 6} height={R * 6} fill={skin} />
      <clipPath id="m-eyeclip"><path d={`M${-R * 2},0 Q0,${-R * 1.35 * open} ${R * 2},0 Q0,${R * 1.2 * open} ${-R * 2},0 Z`} /></clipPath>
      <g clipPath="url(#m-eyeclip)">
        <rect x={-R * 2} y={-R * 1.5} width={R * 4} height={R * 3} fill="url(#m-sclera)" />
        <circle r={R} fill="url(#m-iris)" />
        {Array.from({ length: 48 }).map((_, i) => <path key={i} d={`M${Math.cos((i / 48) * 6.283) * R * 0.38},${Math.sin((i / 48) * 6.283) * R * 0.38} L${Math.cos((i / 48) * 6.283) * R * 0.95},${Math.sin((i / 48) * 6.283) * R * 0.95}`} stroke="#c98a4a" strokeWidth={2} opacity={0.35} />)}
        <circle r={R * (0.3 + 0.25 * dil)} fill="#07070a" />
        <clipPath id="m-irisclip"><circle r={R * 0.97} /></clipPath>
        <g clipPath="url(#m-irisclip)" opacity={0.75} style={{ mixBlendMode: "screen" }}>{children}</g>
        <ellipse cx={-R * 0.35} cy={-R * 0.4} rx={R * 0.18} ry={R * 0.12} fill="#fff" opacity={0.85} />
      </g>
      <path d={`M${-R * 2},0 Q0,${-R * 1.35 * open} ${R * 2},0`} stroke="#2a1a10" strokeWidth={R * 0.06} fill="none" />
      {Array.from({ length: 22 }).map((_, i) => { const u = i / 21; const px = -R * 1.9 + u * R * 3.8; const py = -Math.sin(u * Math.PI) * R * 1.3 * open; return <path key={i} d={`M${px},${py} q${(u - 0.5) * R * 0.15},${-R * 0.14} ${(u - 0.5) * R * 0.25},${-R * 0.2}`} stroke="#1a100a" strokeWidth={R * 0.03} fill="none" />; })}
      <path d={`M${-R * 2},0 Q0,${R * 1.2 * open} ${R * 2},0`} stroke="#5a3a28" strokeWidth={R * 0.03} fill="none" opacity={0.6} />
    </g>
  );
};
