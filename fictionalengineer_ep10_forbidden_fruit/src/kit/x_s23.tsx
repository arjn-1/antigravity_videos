// Helpers for scenes S2/S3 only.
import React from "react";
import { full } from "./common";

// Watercolour wash filter (same recipe as kit/wc.tsx) with gentler granulation so it doesn't
// speckle under camera zoom or after H.264 compression.
export const wcF = (id: string, seed: number, scale: number, blur: number, edge: number, region: object, freq = 0.011, gr: [number, number] = [1.5, 0.12]) => (
  <filter id={id} {...region} colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={4} seed={seed} result="warp" />
    <feDisplacementMap in="SourceGraphic" in2="warp" scale={scale} xChannelSelector="R" yChannelSelector="G" result="shape" />
    <feGaussianBlur in="shape" stdDeviation={blur} result="soft" />
    <feGaussianBlur in="soft" stdDeviation={15} result="wide" />
    <feComposite in="soft" in2="wide" operator="arithmetic" k1={0} k2={1} k3={-edge} k4={0} result="rimmed" />
    <feTurbulence type="fractalNoise" baseFrequency={0.35} numOctaves={2} seed={seed + 3} result="grain" />
    <feColorMatrix in="grain" values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${gr[0]} 0 0 0 ${gr[1]}`} result="ga" />
    <feComposite in="rimmed" in2="ga" operator="in" />
  </filter>
);

export const S23Defs: React.FC<{ se: number }> = ({ se }) => (
  <>
    {wcF("s2-bg", 4, 34, 3.5, 0.3, full)}
    {wcF("s2-mid", 6 + se, 22, 2.6, 0.36, full)}
    <filter id="s23-white" x="-10%" y="-10%" width="120%" height="120%">
      <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 0" result="w" />
      <feGaussianBlur in="w" stdDeviation={1.5} />
    </filter>
  </>
);

// Reserve the paper under a figure (watercolourists paint figures on unpainted paper),
// so skin and cloth stay clean instead of muddying with the meadow wash beneath.
export const Reserve: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g filter="url(#s23-white)">{children}</g>
);
