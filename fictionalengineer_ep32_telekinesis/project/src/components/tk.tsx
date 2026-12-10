// Shared pieces for Ep.32 (telekinesis): the protagonist as lidar objects, the force overlay that ties the
// lidar camera to the Style-89 field, the on-screen title, and the end card.
import React from "react";
import { LObj } from "../styles/lidar-survey/lidar";
import { M34, V3 } from "../styles/lidar-survey/mesh";
import { Pose, armMesh, bodyMesh, personMats } from "../styles/lidar-survey/models";
import { SANS } from "../doc/palette";

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
export const sm = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// The protagonist is always cool blue-cyan (the low end of the repo's ramp); telekinetic objects are gold.
export const PERSON_LO = 0.02, PERSON_HI = 0.34;
export const GOLD_LO = 0.66, GOLD_HI = 0.8;
export const personObjs = (p: Pose, o: Partial<LObj> = {}, dens = 0.03): LObj[] => {
  const m = personMats(p);
  const base = { hLo: PERSON_LO, hHi: PERSON_HI, hRange: 1850, density: dens, ...o };
  return [
    { key: "body", mesh: bodyMesh, m: m.body, ...base },
    { key: "armL", mesh: () => armMesh(18), m: m.armL, ...base },
    { key: "armR", mesh: () => armMesh(18), m: m.armR, ...base },
  ];
};
// An object under telekinetic control: gold, banded, with optional shake.
export const held = (key: string, mesh: LObj["mesh"], m: M34, density: number, x: Partial<LObj> = {}): LObj => ({
  key, mesh, m, density, hLo: GOLD_LO, hHi: GOLD_HI, hRange: 4000, ...x,
});
export const still = (key: string, mesh: LObj["mesh"], m: M34 | undefined, density: number, x: Partial<LObj> = {}): LObj => ({
  key, mesh, m, density, hLo: 0.05, hHi: 0.45, hRange: 2600, ...x,
});

export const Title: React.FC<{ lines: [string, string][]; k: number; y?: number; size?: number }> = ({ lines, k, y = 250, size = 78 }) =>
  k > 0.01 ? (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id="tt-glow" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g opacity={clamp(k)} transform={`translate(540 ${y}) scale(${0.85 + 0.15 * sm(k)}) translate(-540 ${-y})`}>
        {lines.map(([t, c], i) => (
          <text key={i} x={540} y={y + i * size * 1.12} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={size}
            fill={c} stroke="#02040a" strokeOpacity={0.85} strokeWidth={9} paintOrder="stroke" letterSpacing={1} filter="url(#tt-glow)">{t}</text>
        ))}
      </g>
    </svg>
  ) : null;

export const EndCard: React.FC<{ k: number }> = ({ k }) =>
  k > 0.01 ? (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp(k)}>
        <rect width={1080} height={1920} fill="#03050b" opacity={0.88} />
        <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
          <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
        </text>
        <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
        <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". No brain can move objects</text>
        <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">without contact. Mass, inertia and momentum still apply.</text>
        <text x={540} y={1190} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#5d6a80">Styles 80 · 89 · 52 from deenukhan/animation-styles (MIT)</text>
      </g>
    </svg>
  ) : null;

// A small HUD tag drawn in the lidar look (monospace, cyan), e.g. "SCAN 00:02 · 412k PTS".
export const Hud: React.FC<{ text: string; k: number; x?: number; y?: number; c?: string }> = ({ text, k, x = 60, y = 120, c = "#7fe9ff" }) =>
  k > 0.01 ? (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <text x={x} y={y} fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={24} letterSpacing={3} fill={c} opacity={clamp(k) * 0.85}>{text}</text>
    </svg>
  ) : null;
