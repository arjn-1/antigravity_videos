// Style 87 — LIQUID MOTION, extended from the repository's LiquidMotion (src/styles/print-and-abstract/abstract.tsx).
// Same technique: blobs drawn as plain circles/ellipses, then the repo's `goo` SVG filter (gaussian blur →
// alpha threshold 30/−13 → blur → specular point light → composite) melts them into one glossy fluid that
// stretches, pinches off and merges; the ambient background blobs use the repo's `lq-amb` threshold filter.
// What is new: the fluid is used as a moving boundary between normal vision and X-ray vision. A LiquidReveal
// shows layer B through a gooey mask over layer A (mask made the same way: blur + threshold, on a canvas so it
// can cut a canvas layer), and a glossy goo rim rides along the boundary.
import React from "react";

export const region = { filterUnits: "userSpaceOnUse", x: 0, y: 0, width: 1080, height: 1920 } as const;

export const goo = (id: string, blur: number, surface: number, shine: number, lx = 280, ly = 120) => (
  <filter id={id} {...region}>
    <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="b" />
    <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -13" result="g" />
    <feGaussianBlur in="g" stdDeviation={blur * 0.65} result="h" />
    <feSpecularLighting in="h" surfaceScale={surface} specularConstant={shine} specularExponent={30} lightingColor="#ffffff" result="sp">
      <fePointLight x={lx} y={ly} z={520} />
    </feSpecularLighting>
    <feComposite in="sp" in2="g" operator="in" result="lit" />
    <feComposite in="g" in2="lit" operator="arithmetic" k1={0} k2={1} k3={1} k4={0} />
  </filter>
);

export type Blob = { x: number; y: number; r: number; sx?: number; sy?: number };
const hash = (i: number, s: number) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

// A flood of blobs that grows from (cx, cy) with progress k (0..1): a main body with fingers that stretch,
// pinch off and merge back, like the repo's pour + splash. At k = 1 it covers the frame.
export const floodBlobs = (f: number, k: number, cx: number, cy: number, seed = 1, reach = 2300): Blob[] => {
  if (k <= 0) return [];
  const out: Blob[] = [];
  const R = reach * k * k * (3 - 2 * k);
  out.push({ x: cx, y: cy, r: R * 0.55 });
  const n = 22;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + hash(i, seed) * 0.4 + Math.sin(f * 0.03 + i) * 0.08;
    const d = R * (0.45 + 0.35 * hash(i, seed + 1) + 0.08 * Math.sin(f * 0.11 + i * 1.7));
    const r = R * (0.16 + 0.12 * hash(i, seed + 2)) * (0.85 + 0.25 * Math.sin(f * 0.21 + i * 2.3));
    out.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d * 1.25, r, sx: 1 + 0.3 * Math.sin(f * 0.13 + i), sy: 1 + 0.4 * hash(i, seed + 3) });
    // droplets ahead of the front that will be swallowed (pinch-off / merge)
    const dd = d + r * (1.6 + 0.6 * Math.sin(f * 0.17 + i));
    out.push({ x: cx + Math.cos(a) * dd, y: cy + Math.sin(a) * dd * 1.25, r: r * 0.32 });
  }
  return out;
};
// Layers that drain away downward (a solid surface flowing off as liquid): k 0 → 1.
export const drainBlobs = (f: number, k: number, seed = 3): Blob[] => {
  const out: Blob[] = [];
  for (let i = 0; i < 14; i++) {
    const x = (i + 0.5) * (1080 / 14) + Math.sin(f * 0.05 + i) * 10;
    const lag = hash(i, seed) * 0.35;
    const u = Math.max(0, Math.min(1, (k - lag) / (1 - lag)));
    const top = -200 + u * u * 2400;
    out.push({ x, y: top + 1200, r: 120 * (1 - u * 0.4), sx: 0.75, sy: 9 });
    out.push({ x, y: top + 2280 + 40 * Math.sin(f * 0.2 + i), r: 70 * (1 - u * 0.5) });
  }
  return out;
};

export const BlobSVG: React.FC<{ blobs: Blob[]; fill: string; op?: number }> = ({ blobs, fill, op = 1 }) => (
  <g opacity={op}>
    {blobs.map((b, i) => <ellipse key={i} cx={b.x} cy={b.y} rx={b.r * (b.sx ?? 1)} ry={b.r * (b.sy ?? 1)} fill={fill} />)}
  </g>
);

// The glossy fluid itself, in the repo's material.
export const Goo: React.FC<{ id: string; blobs: Blob[]; fill: string; op?: number; blur?: number; shine?: number }> = ({ id, blobs, fill, op = 1, blur = 16, shine = 0.9 }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    <defs>{goo(id, blur, 9, shine)}</defs>
    <g filter={`url(#${id})`}><BlobSVG blobs={blobs} fill={fill} op={op} /></g>
  </svg>
);

// Show `children` (layer B, e.g. the X-ray view) through a gooey mask over whatever is underneath (layer A).
// The mask is the goo filter's own recipe — blur, then the alpha threshold a' = 30a − 13 — computed on a
// half-resolution canvas and turned into a CSS clip-path (runs of inside pixels), so it can cut any layer
// synchronously, canvas or SVG.
let MC: CanvasRenderingContext2D | null = null;
export const gooPath = (blobs: Blob[], invert = false) => {
  const W = 540, H = 960, s = W / 1080;
  if (!MC) { const el = document.createElement("canvas"); el.width = W; el.height = H; MC = el.getContext("2d", { willReadFrequently: true })!; }
  const x = MC;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.clearRect(0, 0, W, H);
  x.filter = "blur(8px)";
  x.fillStyle = "#fff";
  for (const b of blobs) {
    x.beginPath();
    x.ellipse(b.x * s, b.y * s, Math.max(0.1, b.r * (b.sx ?? 1) * s), Math.max(0.1, b.r * (b.sy ?? 1) * s), 0, 0, Math.PI * 2);
    x.fill();
  }
  x.filter = "none";
  const a = x.getImageData(0, 0, W, H).data;
  let d = "";
  for (let yy = 0; yy < H; yy++) {
    let run = -1;
    for (let xx = 0; xx <= W; xx++) {
      let on = false;
      if (xx < W) { const v = (a[(yy * W + xx) * 4 + 3] / 255) * 30 - 13; on = invert ? v < 0.5 : v >= 0.5; }
      if (on && run < 0) run = xx;
      if (!on && run >= 0) { d += `M${run * 2} ${yy * 2}h${(xx - run) * 2}v2.2h${-(xx - run) * 2}Z`; run = -1; }
    }
  }
  return d || "M0 0Z";
};
export const LiquidMask: React.FC<{ blobs: Blob[]; invert?: boolean; children: React.ReactNode; f: number }> = ({ blobs, invert, children }) => {
  const d = typeof document !== "undefined" ? gooPath(blobs, invert) : "";
  return <div style={{ position: "absolute", inset: 0, clipPath: `path('${d}')` }}>{children}</div>;
};

// Normal vision (a) → X-ray vision (b) with a liquid boundary and a glossy rim, progress k.
export const LiquidReveal: React.FC<{ f: number; k: number; cx?: number; cy?: number; seed?: number; a: React.ReactNode; b: React.ReactNode; rim?: string; id?: string }> = ({
  f, k, cx = 540, cy = 900, seed = 1, a, b, rim = "#bfefff", id = "lr",
}) => {
  if (k <= 0.001) return <>{a}</>;
  if (k >= 0.999) return <>{b}</>;
  const blobs = floodBlobs(f, k, cx, cy, seed);
  // the rim: a thin shell of the fluid just outside the mask, glossy and translucent
  const rimBlobs = floodBlobs(f, Math.min(1, k * 1.04 + 0.01), cx, cy, seed);
  return (
    <>
      {a}
      <Goo id={`${id}-rim`} blobs={rimBlobs} fill={rim} op={0.5} blur={14} shine={1.1} />
      <LiquidMask blobs={blobs} f={f}>{b}</LiquidMask>
    </>
  );
};
