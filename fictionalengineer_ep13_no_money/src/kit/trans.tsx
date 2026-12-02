import React from "react";
import { AbsoluteFill } from "remotion";
import { ease, ramp } from "./common";

// Scene-to-scene cut: a bloom of warm light (the garden's "divine light" motif).
// Fades in from light over the first `inF` frames and out to light over the last `outF` frames.
export const LightCut: React.FC<{ f: number; dur: number; inF?: number; outF?: number; color?: string }> = ({ f, dur, inF = 12, outF = 12, color = "#fff4d8" }) => {
  const a = Math.max(inF ? 1 - ease(ramp(f, 0, inF)) : 0, outF ? ease(ramp(f, dur - outF, dur)) : 0);
  if (a <= 0.001) return null;
  return <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #ffffff ${10 + 30 * (1 - a)}%, ${color} 70%)`, opacity: a }} />;
};
