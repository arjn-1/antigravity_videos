// Ep.33 shared UI: titles, the end card, ramps.
import React from "react";
import { SANS } from "../doc/palette";

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
export const sm = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const Title: React.FC<{ lines: [string, string][]; k: number; y?: number; size?: number }> = ({ lines, k, y = 250, size = 72 }) =>
  k > 0.01 ? (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id="tt-glow" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" result="b" />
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

// Small channel branding with the closing question (the brief: "small channel branding").
export const EndCard: React.FC<{ k: number; q: number }> = ({ k, q }) =>
  k > 0.01 || q > 0.01 ? (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp(k)}>
        <rect width={1080} height={1920} fill="#020306" opacity={0.86} />
        <text x={540} y={1180} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={64}>
          <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
        </text>
        <text x={540} y={1236} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={24} letterSpacing={5} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
        <text x={540} y={1640} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#7d8798">A fictional "what if". Visuals are code-drawn effects, not real X-ray or medical imaging.</text>
        <text x={540} y={1672} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={20} fill="#5d6a80">Styles 59 · 81 · 85 · 87 from deenukhan/animation-styles (MIT)</text>
      </g>
      <g opacity={clamp(q)} transform={`translate(540 760) scale(${0.9 + 0.1 * sm(q)}) translate(-540 -760)`}>
        <text x={540} y={700} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={70} fill="#fff" stroke="#02040a" strokeWidth={8} paintOrder="stroke">WHAT WOULD YOU</text>
        <text x={540} y={790} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={70} fill="#7fdcff" stroke="#02040a" strokeWidth={8} paintOrder="stroke">LOOK THROUGH FIRST?</text>
      </g>
    </svg>
  ) : null;
