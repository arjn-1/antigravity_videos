// Minimal stand-in for the parts of the `remotion` package this project uses, so the
// same source can be rendered frame-by-frame in headless Chrome where npm is unavailable.
// With real Remotion installed (npm install), src/ imports the real package instead.
import React, { createContext, useContext } from "react";

type Cfg = { fps: number; width: number; height: number; durationInFrames: number };
const FrameCtx = createContext<number>(0);
const CfgCtx = createContext<Cfg>({ fps: 30, width: 1080, height: 1920, durationInFrames: 1 });
export const __Frame = FrameCtx;
export const __Cfg = CfgCtx;

export const useCurrentFrame = () => useContext(FrameCtx);
export const useVideoConfig = () => useContext(CfgCtx);

type Ext = "extend" | "clamp" | "identity" | "wrap";
export const interpolate = (
  input: number,
  inRange: readonly number[],
  outRange: readonly number[],
  opts: { easing?: (t: number) => number; extrapolateLeft?: Ext; extrapolateRight?: Ext } = {},
) => {
  const easing = opts.easing ?? ((t: number) => t);
  let i = 1;
  while (i < inRange.length - 1 && input > inRange[i]) i++;
  const a = inRange[i - 1], b = inRange[i];
  const oa = outRange[i - 1], ob = outRange[i];
  if (input < inRange[0] && opts.extrapolateLeft === "clamp") return outRange[0];
  if (input > inRange[inRange.length - 1] && opts.extrapolateRight === "clamp") return outRange[outRange.length - 1];
  let t = b === a ? 0 : (input - a) / (b - a);
  if (t >= 0 && t <= 1) t = easing(t);
  return oa + (ob - oa) * t;
};

export const spring = ({ frame, fps, config = {}, from = 0, to = 1, delay = 0 }: {
  frame: number; fps: number; from?: number; to?: number; delay?: number;
  config?: { damping?: number; mass?: number; stiffness?: number; overshootClamping?: boolean };
}) => {
  const { damping = 10, mass = 1, stiffness = 100, overshootClamping = false } = config;
  const f = frame - delay;
  if (f <= 0) return from;
  let x = 0, v = 0;
  const steps = Math.round(f * 4);
  const dt = 1 / fps / 4;
  for (let i = 0; i < steps; i++) {
    const a = (-stiffness * (x - 1) - damping * v) / mass;
    v += a * dt;
    x += v * dt;
  }
  if (overshootClamping) x = Math.min(x, 1);
  return from + (to - from) * x;
};

const bez = (x1: number, y1: number, x2: number, y2: number) => (t: number) => {
  // solve x(s) = t by Newton, return y(s)
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  let s = t;
  for (let i = 0; i < 8; i++) {
    const xs = ((ax * s + bx) * s + cx) * s - t;
    const d = (3 * ax * s + 2 * bx) * s + cx;
    if (Math.abs(d) < 1e-6) break;
    s -= xs / d;
  }
  return ((ay * s + by) * s + cy) * s;
};
type E = (t: number) => number;
export const Easing = {
  linear: (t: number) => t,
  quad: (t: number) => t * t,
  cubic: (t: number) => t * t * t,
  sin: (t: number) => 1 - Math.cos((t * Math.PI) / 2),
  exp: (t: number) => (t === 0 ? 0 : Math.pow(2, 10 * (t - 1))),
  back: (s = 1.70158) => (t: number) => t * t * ((s + 1) * t - s),
  bezier: bez,
  in: (e: E) => e,
  out: (e: E) => (t: number) => 1 - e(1 - t),
  inOut: (e: E) => (t: number) => (t < 0.5 ? e(t * 2) / 2 : 1 - e((1 - t) * 2) / 2),
};

export const AbsoluteFill: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, display: "flex", flexDirection: "column", ...style }}>{children}</div>
);

export const Sequence: React.FC<{ from?: number; durationInFrames?: number; children?: React.ReactNode; name?: string; layout?: string }> = ({
  from = 0, durationInFrames = Infinity, children, layout,
}) => {
  const f = useCurrentFrame();
  if (f < from || f >= from + durationInFrames) return null;
  const inner = <FrameCtx.Provider value={f - from}>{children}</FrameCtx.Provider>;
  return layout === "none" ? inner : <AbsoluteFill>{inner}</AbsoluteFill>;
};

export const staticFile = (p: string) => `public/${p.replace(/^\//, "")}`;
export const Audio: React.FC<any> = () => null;
export const delayRender = (_?: string) => 0;
export const continueRender = (_: number) => undefined;
export const Composition: React.FC<any> = () => null;
export const registerRoot = (_: any) => undefined;
