// The repo's GLView (src/styles/3d/view.tsx) for the vertical frame (ss < 1 renders smaller and stretches, like the repo's 1.5×).
// drawn synchronously in a layout effect so the capture always sees the right picture.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { Target, makeTarget } from "./mesh";

export const VW = 1080, VH = 1920;
export const GlassCanvas: React.FC<{ f: number; paint: (ctx: CanvasRenderingContext2D, t: Target) => void; ss?: number }> = ({ f, paint, ss = 1 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const w = Math.round(VW * ss), h = Math.round(VH * ss);
  useLayoutEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    paint(ctx, makeTarget(w, h, ss));
  });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <canvas ref={ref} width={w} height={h} style={{ width: VW, height: VH, position: "absolute", left: 0, top: 0 }} data-f={f} />
    </AbsoluteFill>
  );
};
