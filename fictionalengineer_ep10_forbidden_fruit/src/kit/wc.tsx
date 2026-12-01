// Style 11 Watercolour, adapted from animation-styles/src/styles/drawn/paint.tsx:
// transparent multiply washes, turbulence-warped edges, pigment pooling at the wet rim
// (blur minus wider blur), granulation grain, and a lit cold-press paper texture. No outlines.
import React from "react";
import { H, W, full } from "./common";

const wcFilter = (id: string, seed: number, scale: number, blur: number, edge: number, region: object, freq = 0.011, gr: [number, number] = [2.6, -0.34]) => (
  <filter id={id} {...region} colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={4} seed={seed} result="warp" />
    <feDisplacementMap in="SourceGraphic" in2="warp" scale={scale} xChannelSelector="R" yChannelSelector="G" result="shape" />
    <feGaussianBlur in="shape" stdDeviation={blur} result="soft" />
    <feGaussianBlur in="soft" stdDeviation={15} result="wide" />
    <feComposite in="soft" in2="wide" operator="arithmetic" k1={0} k2={1} k3={-edge} k4={0} result="rimmed" />
    <feTurbulence type="fractalNoise" baseFrequency={0.5} numOctaves={3} seed={seed + 3} result="grain" />
    <feColorMatrix in="grain" values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${gr[0]} 0 0 0 ${gr[1]}`} result="ga" />
    <feComposite in="rimmed" in2="ga" operator="in" />
  </filter>
);
const obj = { x: "-30%", y: "-20%", width: "160%", height: "140%" };

// se = slow "boil" index so edges shimmer gently like wet paint (changes every 6 frames).
export const WcDefs: React.FC<{ se?: number }> = ({ se = 0 }) => (
  <>
    {wcFilter("wc-bg", 4, 34, 3.5, 0.3, full)}
    {wcFilter("wc-mid", 6 + se, 22, 2.6, 0.36, full)}
    {wcFilter("wc-bleed", 15, 70, 16, 0.08, full)}
    {wcFilter("wc-obj", 9 + se, 12, 2, 0.4, obj, 0.011, [1.3, 0.2])}
    {wcFilter("wc-fig", 20 + se, 9, 1.4, 0.42, obj, 0.02, [1.2, 0.3])}
    {wcFilter("wc-fine", 31, 3, 0.5, 0.15, obj, 0.03, [1, 0.5])}
    {wcFilter("wc-soft", 41 + se, 60, 12, 0.1, obj, 0.011, [1.4, 0.1])}
    <filter id="wc-paper" {...full}>
      <feTurbulence type="fractalNoise" baseFrequency={0.06} numOctaves={4} seed={7} result="n" />
      <feDiffuseLighting in="n" surfaceScale={2.2} diffuseConstant={1.05} lightingColor="#fff"><feDistantLight azimuth={230} elevation={62} /></feDiffuseLighting>
    </filter>
    <radialGradient id="wc-vig" cx="0.5" cy="0.48" r="0.75">
      <stop offset="0.6" stopColor="#fbf8f0" stopOpacity={0} />
      <stop offset="1" stopColor="#b89a70" stopOpacity={0.45} />
    </radialGradient>
    <linearGradient id="wc-dawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5c86c8" />
      <stop offset="0.45" stopColor="#9ab8de" stopOpacity={0.85} />
      <stop offset="0.75" stopColor="#f2c6a8" stopOpacity={0.85} />
      <stop offset="1" stopColor="#f7d98a" stopOpacity={0.9} />
    </linearGradient>
    <linearGradient id="wc-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7cc0d8" />
      <stop offset="1" stopColor="#2f78a8" />
    </linearGradient>
    <linearGradient id="wc-ray" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff2c0" stopOpacity={0.85} />
      <stop offset="1" stopColor="#fff2c0" stopOpacity={0} />
    </linearGradient>
  </>
);

// Multiply wash group.
export const Wash: React.FC<{ f?: string; children: React.ReactNode; opacity?: number; transform?: string }> = ({ f = "wc-bg", children, opacity, transform }) => (
  <g style={{ mixBlendMode: "multiply" }} filter={`url(#${f})`} opacity={opacity} transform={transform}>{children}</g>
);

// Paper on top of everything (and a faint warm vignette, like pigment collecting at the edges).
export const WcPaper: React.FC<{ opacity?: number }> = ({ opacity = 0.75 }) => (
  <>
    <rect width={W} height={H} fill="url(#wc-vig)" style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} filter="url(#wc-paper)" opacity={opacity} style={{ mixBlendMode: "multiply" }} />
  </>
);
export const WC_BG = "#fbf8f0";
