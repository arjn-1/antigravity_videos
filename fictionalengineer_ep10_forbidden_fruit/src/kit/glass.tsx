// Style 35 Stained glass, adapted from animation-styles/src/styles/print-and-abstract/craft.tsx:
// concentric panes held in lead came (dark line + grey core), mottled cathedral glass, seeded
// bubbles, a bloom of coloured light spilling past the leading, and a moving sun behind the window.
import React from "react";
import { H, Pt, W, full, rng } from "./common";

export const GL = {
  gold: ["#f4b63a", "#f09a2a", "#f8cf5f"],
  blue: ["#1d4fb8", "#2c6fd6", "#143a93", "#3987e4"],
  red: ["#c1252e", "#9c1c31", "#d93a35"],
  green: ["#1f8a57", "#14704f", "#2f9e64"],
  violet: ["#6b3bb0", "#4d2c94"],
  teal: ["#1f8a8a", "#2aa0a0"],
};
export type Pane = { d: string; c: string; ph: number; ring: number; a: number };

// Rose window: rings of quadrilateral panes around (cx, cy).
export const rosePanes = (cx: number, cy: number, seed: number, pick: (ring: number, up: number, r: number) => string[], rings = [0, 170, 290, 420, 560, 710, 870, 1050, 1250]) => {
  const r = rng(seed);
  const out: Pane[] = [];
  rings.slice(0, -1).forEach((r0, ri) => {
    const r1 = rings[ri + 1];
    const n = 9 + ri * 3;
    const off = ri % 2 ? 0.5 : 0;
    for (let i = 0; i < n; i++) {
      const j = () => (r() - 0.5) * 18;
      const a0 = ((i + off) / n) * Math.PI * 2, a1 = ((i + 1 + off) / n) * Math.PI * 2;
      const P: Pt[] = [
        { x: cx + Math.cos(a0) * r0 + j(), y: cy + Math.sin(a0) * r0 + j() },
        { x: cx + Math.cos(a1) * r0 + j(), y: cy + Math.sin(a1) * r0 + j() },
        { x: cx + Math.cos(a1) * r1 + j(), y: cy + Math.sin(a1) * r1 + j() },
        { x: cx + Math.cos(a0) * r1 + j(), y: cy + Math.sin(a0) * r1 + j() },
      ];
      const mid = (a0 + a1) / 2;
      const pal = pick(ri, -Math.sin(mid), r());
      out.push({ d: `M${P.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" L")} Z`, c: pal[Math.floor(r() * pal.length)], ph: r() * 6.28, ring: ri, a: mid });
    }
  });
  return out;
};

export const ARCH = "M90,1420 V560 C90,260 330,110 540,40 C750,110 990,260 990,560 V1420 Z";

export const Came: React.FC<{ d: string; w: number; op?: number }> = ({ d, w, op }) => (
  <g opacity={op}>
    <path d={d} fill="none" stroke="#101014" strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
    <path d={d} fill="none" stroke="#50505c" strokeWidth={w * 0.2} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

// Lead chords across a shape, so big areas read as several cut pieces of glass.
export const Shards: React.FC<{ id: string; d: string; seed: number; n: number; box: [number, number, number, number]; w?: number }> = ({ id, d, seed, n, box, w = 6 }) => {
  const r = rng(seed);
  const [x0, y0, x1, y1] = box;
  const lines: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = { x: x0 + r() * (x1 - x0), y: y0 + r() * (y1 - y0) };
    const ang = r() * Math.PI;
    const L = Math.max(x1 - x0, y1 - y0);
    lines.push(`M${a.x - Math.cos(ang) * L},${a.y - Math.sin(ang) * L} L${a.x + Math.cos(ang) * L},${a.y + Math.sin(ang) * L}`);
  }
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}><Came d={lines.join(" ")} w={w} /></g>
    </>
  );
};

export const GlassDefs: React.FC<{ lx: number; ly: number; arch?: string }> = ({ lx, ly, arch = ARCH }) => (
  <>
    <clipPath id="gl-arch"><path d={arch} /></clipPath>
    <radialGradient id="gl-light" gradientUnits="userSpaceOnUse" cx={lx} cy={ly} r={1000}>
      <stop offset="0" stopColor="#fff6d8" stopOpacity={0.55} />
      <stop offset="0.45" stopColor="#fff6d8" stopOpacity={0.05} />
      <stop offset="1" stopColor="#000" stopOpacity={0.6} />
    </radialGradient>
    <radialGradient id="gl-sun" gradientUnits="userSpaceOnUse" cx={lx} cy={ly} r={560}>
      <stop offset="0" stopColor="#fff2c4" stopOpacity={0.55} />
      <stop offset="1" stopColor="#fff2c4" stopOpacity={0} />
    </radialGradient>
    <filter id="gl-mottle" {...full}>
      <feTurbulence type="fractalNoise" baseFrequency="0.018 0.03" numOctaves={4} seed={8} />
      <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 -0.7" />
    </filter>
    <filter id="gl-seed" {...full}>
      <feTurbulence type="fractalNoise" baseFrequency={0.25} numOctaves={2} seed={21} />
      <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 3.5 -2.1" />
    </filter>
    <filter id="gl-bloom" {...full}><feGaussianBlur stdDeviation={26} /></filter>
    <filter id="gl-wall" {...full}>
      <feTurbulence type="fractalNoise" baseFrequency="0.004 0.009" numOctaves={3} seed={2} />
      <feColorMatrix values="0 0 0 0 0.11  0 0 0 0 0.09  0 0 0 0 0.08  0 0 0 0.5 -0.12" />
    </filter>
  </>
);

// Stone wall behind the window.
export const GlassWall: React.FC = () => (
  <>
    <rect width={W} height={H} fill="#14110f" />
    <rect width={W} height={H} filter="url(#gl-wall)" />
  </>
);
// Texture + light over the glass (call inside the arch clip, after the glass).
export const GlassLight: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <>
    <rect x={-100} y={-100} width={W + 200} height={H + 200} filter="url(#gl-mottle)" opacity={0.42} style={{ mixBlendMode: "multiply" }} />
    <rect x={-100} y={-100} width={W + 200} height={H + 200} filter="url(#gl-seed)" opacity={0.25} style={{ mixBlendMode: "screen" }} />
    <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="url(#gl-light)" opacity={k} style={{ mixBlendMode: "overlay" }} />
    <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="url(#gl-sun)" opacity={k} style={{ mixBlendMode: "screen" }} />
  </>
);
export const ArchFrame: React.FC<{ arch?: string }> = ({ arch = ARCH }) => (
  <>
    <path d={arch} fill="none" stroke="#0b0b0e" strokeWidth={34} />
    <path d={arch} fill="none" stroke="#5a4e3f" strokeWidth={5} />
  </>
);
