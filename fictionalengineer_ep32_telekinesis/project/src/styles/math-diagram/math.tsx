// Style 52 — MATH DIAGRAM, extended from the repository's MathDiagram (src/styles/info/info.tsx):
// chalk-on-navy, the same palette (M_BG, M_W, M_Y, M_T, M_P), the 54-px construction grid, the yellow 45° hatch
// for filled sections, dashed construction lines (`thin`), round-capped solid strokes (`solid`), the open
// arrow marker, italic serif maths labels, pathLength-driven draw-on, and a plotted curve with a tracking dot.
import React from "react";
import { Easing, interpolate } from "remotion";

export const M_BG = "#0D1530";
export const M_W = "#E9EEF8";
export const M_Y = "#FFD166";
export const M_T = "#58D6C7";
export const M_P = "#FF7BA6";
// The repo loads STIX Two Text italic from Google Fonts; it cannot be fetched offline here, so the same
// italic-serif look falls back to DejaVu Serif Italic.
export const STIX = "'STIX Two Text', 'DejaVu Serif', serif";
export const label = { fontFamily: STIX, fontStyle: "italic" as const, fill: M_W };
export const thin = { fill: "none", stroke: M_W, strokeWidth: 2.2, strokeOpacity: 0.55, strokeDasharray: "9 8" } as const;
export const solid = { fill: "none", stroke: M_W, strokeWidth: 4.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const drawOn = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });

export const MathDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <pattern id={`${id}-grid`} patternUnits="userSpaceOnUse" width={54} height={54}>
      <path d="M54,0 L0,0 L0,54" fill="none" stroke="#1E2C57" strokeWidth={1.5} />
    </pattern>
    <pattern id={`${id}-hatch`} patternUnits="userSpaceOnUse" width={15} height={15} patternTransform="rotate(45)">
      <line x1={0} y1={0} x2={0} y2={15} stroke={M_Y} strokeWidth={3.5} />
    </pattern>
    <pattern id={`${id}-hatchT`} patternUnits="userSpaceOnUse" width={15} height={15} patternTransform="rotate(-45)">
      <line x1={0} y1={0} x2={0} y2={15} stroke={M_T} strokeWidth={3.5} />
    </pattern>
    {[["arr", M_W], ["arrY", M_Y], ["arrP", M_P], ["arrT", M_T]].map(([k, c]) => (
      <marker key={k} id={`${id}-${k}`} markerWidth={10} markerHeight={10} refX={6} refY={3} orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill={c} /></marker>
    ))}
  </defs>
);

// A vector arrow that draws on: from (x1,y1) to (x2,y2), drawn to fraction k.
export const Arrow: React.FC<{ id: string; x1: number; y1: number; x2: number; y2: number; k: number; c?: string; mk?: string; w?: number }> = ({ id, x1, y1, x2, y2, k, c = M_Y, mk = "arrY", w = 6 }) =>
  k > 0.01 ? <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * k} y2={y1 + (y2 - y1) * k} stroke={c} strokeWidth={w} strokeLinecap="round" markerEnd={`url(#${id}-${mk})`} /> : null;
