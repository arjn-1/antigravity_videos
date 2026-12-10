// Ep.29 phasing kit (vertical 1080x1920).
// PhasingPerson draws ONE coherent person crossing a wall (side view): the part before the wall is drawn normally
// (tinted translucent-blue by `phase`), the wall is drawn over it, the part INSIDE the wall shows through as a
// faint blue-silver ghost (body stays whole and recognisable), the part past the wall is normal again. A directional
// sweep band of particles travels across the body while phase changes. Material-specific boundary effects:
// concrete (dust), glass (refraction glints + reflection), metal (distortion arcs), wood (soft grain glow).
import React from "react";
import { rng, clamp } from "../kit/common";
import { Person } from "./people";

export type Mat = "concrete" | "glass" | "metal" | "wood";

export const PhaseDefs: React.FC = () => (
  <>
    <filter id="ph-blue" x="-0.2" y="-0.2" width="1.4" height="1.4" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.25 0.35 0.1 0 0.35  0.3 0.4 0.15 0 0.55  0.35 0.45 0.2 0 0.78  0 0 0 1 0" />
    </filter>
    <linearGradient id="ph-concrete" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a8a49c" /><stop offset="1" stopColor="#7a766e" /></linearGradient>
    <linearGradient id="ph-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dff4ff" stopOpacity={0.35} /><stop offset="0.5" stopColor="#bfe0f0" stopOpacity={0.12} /><stop offset="1" stopColor="#dff4ff" stopOpacity={0.3} /></linearGradient>
    <linearGradient id="ph-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a626c" /><stop offset="0.3" stopColor="#c8d0d8" /><stop offset="0.6" stopColor="#7a828c" /><stop offset="1" stopColor="#4a525c" /></linearGradient>
    <linearGradient id="ph-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5a32" /><stop offset="1" stopColor="#6a4224" /></linearGradient>
    <radialGradient id="ph-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#e8f6ff" stopOpacity={0.9} /><stop offset="0.4" stopColor="#8fd0ff" stopOpacity={0.45} /><stop offset="1" stopColor="#3a8aff" stopOpacity={0} /></radialGradient>
  </>
);

/** A wall slab seen from the side/front: x..x+w, y..y+h. */
export const Wall: React.FC<{ x: number; y: number; w: number; h: number; mat: Mat; f?: number; seed?: number }> = ({ x, y, w, h, mat, f = 0, seed = 2 }) => {
  const r = rng(seed);
  if (mat === "glass") return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="url(#ph-glass)" stroke="#dff4ff" strokeWidth={3} />
      {[0.15, 0.55].map((u, i) => <path key={i} d={`M${x + w * u},${y} L${x + w * (u + 0.25)},${y} L${x + w * (u - 0.05)},${y + h} L${x + w * (u - 0.3)},${y + h} Z`} fill="#fff" opacity={0.08 + 0.04 * Math.sin(f * 0.05 + i)} />)}
      <rect x={x} y={y} width={w} height={6} fill="#c8d0d8" /><rect x={x} y={y + h - 6} width={w} height={6} fill="#c8d0d8" />
    </g>
  );
  if (mat === "metal") return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="url(#ph-metal)" />
      {Array.from({ length: Math.max(2, Math.floor(h / 160)) }).map((_, i) => <rect key={i} x={x} y={y + i * 160 + 70} width={w} height={6} fill="#3a424c" opacity={0.5} />)}
      {Array.from({ length: 10 }).map((_, i) => <circle key={`r${i}`} cx={x + 12 + (i % 2) * (w - 24)} cy={y + 40 + Math.floor(i / 2) * (h / 5)} r={5} fill="#9aa2aa" />)}
    </g>
  );
  if (mat === "wood") return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="url(#ph-wood)" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${x + r() * w},${y} q${(r() - 0.5) * 30},${h / 2} 0,${h}`} stroke="#4a2c14" strokeWidth={2} fill="none" opacity={0.5} />)}
    </g>
  );
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="url(#ph-concrete)" />
      {Array.from({ length: Math.floor((w * h) / 3000) }).map((_, i) => <circle key={i} cx={x + r() * w} cy={y + r() * h} r={1 + r() * 4} fill={r() < 0.5 ? "#6a665e" : "#bab6ae"} opacity={0.6} />)}
      {Array.from({ length: Math.floor(h / 120) }).map((_, i) => <line key={`l${i}`} x1={x} y1={y + i * 120} x2={x + w} y2={y + i * 120} stroke="#6a665e" strokeWidth={1.5} opacity={0.4} />)}
    </g>
  );
};

/** Particles + ripple where the body crosses a wall face at x (vertical line from y0 to y1). */
export const Boundary: React.FC<{ x: number; y0: number; y1: number; f: number; mat: Mat; k?: number }> = ({ x, y0, y1, f, mat, k = 1 }) => {
  if (k <= 0) return null;
  const R = rng(Math.floor(f / 2) + 11);
  const c = mat === "concrete" ? "#d8d0c0" : mat === "glass" ? "#ffffff" : mat === "metal" ? "#9fdcff" : "#ffd8a0";
  return (
    <g opacity={clamp(k)} style={{ mixBlendMode: "screen" }}>
      <rect x={x - 6} y={y0} width={12} height={y1 - y0} fill="url(#ph-glow)" opacity={0.6} />
      {Array.from({ length: 26 }).map((_, i) => { const y = y0 + R() * (y1 - y0), dx = (R() - 0.5) * 50; return <circle key={i} cx={x + dx} cy={y} r={1.5 + R() * 3.5} fill={c} opacity={0.5 + R() * 0.5} />; })}
      {mat === "metal" ? Array.from({ length: 4 }).map((_, i) => { const y = y0 + ((f * 6 + i * 90) % (y1 - y0)); return <path key={`m${i}`} d={`M${x - 30},${y} q15,-14 30,0 t30,0`} stroke="#bfe8ff" strokeWidth={2} fill="none" />; }) : null}
      {mat === "concrete" ? Array.from({ length: 10 }).map((_, i) => <circle key={`d${i}`} cx={x - 10 - R() * 60} cy={y0 + R() * (y1 - y0)} r={3 + R() * 5} fill="#9a968c" opacity={0.35} />) : null}
      {mat === "glass" ? <line x1={x} y1={y0} x2={x} y2={y1} stroke="#fff" strokeWidth={3} opacity={0.7} /> : null}
    </g>
  );
};

/** Surface ripple rings at a contact point (wall seen face-on). */
export const ContactRipple: React.FC<{ x: number; y: number; f: number; k?: number; R?: number }> = ({ x, y, f, k = 1, R = 160 }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      {[0, 1, 2].map((i) => { const u = ((f * 0.04 + i / 3) % 1); return <ellipse key={i} cx={x} cy={y} rx={R * u} ry={R * u * 0.9} fill="none" stroke="#cfeaff" strokeWidth={4 * (1 - u)} opacity={0.8 * (1 - u)} />; })}
      <circle cx={x} cy={y} r={R * 0.35} fill="url(#ph-glow)" opacity={0.5} />
    </g>
  );
};

/**
 * One person crossing a wall slab (side view). The wall occupies x ∈ [wx0, wx1], y ∈ [wy0, wy1].
 * phase 0..1 = how translucent/phased the body is (blue-silver tint + slight transparency). sweep 0..1 drives a band
 * of particles travelling across the body (directional activation); set it to the activation progress.
 */
export const PhasingPerson: React.FC<{
  who: Partial<React.ComponentProps<typeof Person>>; x: number; y: number; h: number; f: number; walk?: number; flip?: boolean;
  wx0: number; wx1: number; wy0: number; wy1: number; mat: Mat; phase: number; sweep?: number; mood?: string; id: string; wallSeed?: number;
}> = ({ who, x, y, h, f, walk, flip, wx0, wx1, wy0, wy1, mat, phase, sweep = 1, mood = "neutral", id, wallSeed = 2 }) => {
  const ph = clamp(phase);
  const P = (extra?: object) => <Person {...who} x={x} y={y} h={h} t={f} walk={walk} flip={flip} mood={mood as never} {...(extra || {})} />;
  const top = y - h * 1.02, bot = y + 10;
  const sweepX = x - h * 0.4 + h * 0.8 * clamp(sweep);
  const overlap0 = Math.max(wx0, x - h * 0.4), overlap1 = Math.min(wx1, x + h * 0.4);
  const inside = overlap1 > overlap0;
  return (
    <g>
      <clipPath id={`${id}-a`}><rect x={-3000} y={-3000} width={wx0 + 3000} height={6000} /></clipPath>
      <clipPath id={`${id}-b`}><rect x={wx0} y={wy0} width={wx1 - wx0} height={wy1 - wy0} /></clipPath>
      <clipPath id={`${id}-c`}><rect x={wx1} y={-3000} width={6000} height={6000} /></clipPath>
      {/* before the wall */}
      <g clipPath={`url(#${id}-a)`}>
        <g opacity={1 - 0.35 * ph}>{P()}</g>
        {ph > 0 ? <g filter="url(#ph-blue)" opacity={0.55 * ph} style={{ mixBlendMode: "screen" }}>{P()}</g> : null}
      </g>
      <Wall x={wx0} y={wy0} w={wx1 - wx0} h={wy1 - wy0} mat={mat} f={f} seed={wallSeed} />
      {/* inside the wall: faint ghost so the body stays coherent */}
      {inside ? <g clipPath={`url(#${id}-b)`} opacity={mat === "glass" ? 0.75 : 0.42 * Math.max(0.4, ph)}><g filter="url(#ph-blue)">{P()}</g></g> : null}
      {/* past the wall */}
      <g clipPath={`url(#${id}-c)`}>
        <g opacity={1 - 0.35 * ph}>{P()}</g>
        {ph > 0 ? <g filter="url(#ph-blue)" opacity={0.55 * ph} style={{ mixBlendMode: "screen" }}>{P()}</g> : null}
      </g>
      {inside ? <><Boundary x={wx0} y0={Math.max(top, wy0)} y1={Math.min(bot, wy1)} f={f} mat={mat} k={ph} /><Boundary x={wx1} y0={Math.max(top, wy0)} y1={Math.min(bot, wy1)} f={f + 5} mat={mat} k={ph} /></> : null}
      {sweep > 0 && sweep < 1 ? (
        <g style={{ mixBlendMode: "screen" }}>
          <rect x={sweepX - 6} y={top} width={12} height={h} fill="url(#ph-glow)" opacity={0.8} />
          {Array.from({ length: 18 }).map((_, i) => { const R = rng(i * 7 + Math.floor(f / 2)); return <circle key={i} cx={sweepX + (R() - 0.5) * 30} cy={top + R() * h} r={2 + R() * 3} fill="#dff2ff" />; })}
        </g>
      ) : null}
    </g>
  );
};
