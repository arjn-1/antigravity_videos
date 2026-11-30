import React from "react";
import { AbsoluteFill } from "remotion";

// Paper grain and a soft vignette over everything, as in Style 25.
export const Grain: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <filter id="grain" filterUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
        <feTurbulence type="fractalNoise" baseFrequency={0.65} numOctaves={3} seed={5} />
        <feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 1.4 -0.62" />
      </filter>
      <rect width={1080} height={1920} filter="url(#grain)" opacity={0.2} />
      <radialGradient id="vig" cx="50%" cy="45%" r="75%">
        <stop offset="60%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.5} />
      </radialGradient>
      <rect width={1080} height={1920} fill="url(#vig)" />
    </svg>
  </AbsoluteFill>
);
