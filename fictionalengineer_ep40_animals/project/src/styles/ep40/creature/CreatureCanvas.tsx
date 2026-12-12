// Transparent-background canvas for the creature renderer: the 3D animal composites over the SVG wildlife plates.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { makeTarget } from "../3d/mesh";
import { Shot, drawShot } from "./creature";

export const CreatureCanvas: React.FC<{ shot: Shot | null; ss?: number; style?: React.CSSProperties; k?: string }> = ({ shot, ss = 0.6, style, k = "a" }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const w = Math.round(1080 * ss), h = Math.round(1920 * ss);
  useLayoutEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    if (!shot) { ctx.clearRect(0, 0, w, h); return; }
    drawShot(shot, makeTarget(w, h, ss), ctx);
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none", ...style }}>
      <canvas ref={ref} width={w} height={h} data-k={k} style={{ width: 1080, height: 1920, position: "absolute", left: 0, top: 0 }} />
    </AbsoluteFill>
  );
};
