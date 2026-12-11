// Ep.35 style kit — the four repository styles, extended for a 1080×1920 film.
//  · Style 09 URBAN SKETCH (src/styles/drawn/paint.tsx): a sketchbook page (us-p paper grain), fineliner ink that
//    overshoots its corners and sometimes skips (sk + facet), ink displacement (us-i), watercolour washes dropped
//    in fast and off-register through the us-w filter (displaced edges, darker rim, granulation, blotchy coverage),
//    multiply blending, paint splats, a gutter shadow; drawn on threes.
//  · Style 13 ONE LINE (src/styles/drawn/line.tsx): one unbroken line that draws everything, revealed along its
//    length with a round "pen" dot at the head; here a glowing gold line (the time line).
//  · Style 29 ENGRAVING (src/styles/print-and-abstract/print.tsx): a grey tone picture + a region map painted on
//    canvases, turned into fine parallel lines whose width carries the tone (triangle-wave threshold), each region
//    cut along its own form, cross-hatching in the darks; guilloché rosettes and rope borders. Here gold on black.
//  · Style 70 SILENT FILM (src/styles/graphic-and-cinema/graphic-and-cinema.tsx): monochrome silver, gate weave,
//    flicker, an oval matte, iris in/out, grain + scratches + flecks (Damage), intertitle cards with ornaments.
import React, { useLayoutEffect, useRef } from "react";

export const W = 1080, H = 1920;
export const region = { filterUnits: "userSpaceOnUse", x: 0, y: 0, width: W, height: H } as const;
export const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
export const sm = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const outCubic = (t: number) => 1 - Math.pow(1 - t, 3);
export type Pt = { x: number; y: number };
export const P = (x: number, y: number): Pt => ({ x, y });

export const rng = (seed: number) => {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const h1 = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise1 = (x: number, seed: number) => {
  const i = Math.floor(x), t = x - i, u = t * t * (3 - 2 * t);
  return (h1(i + seed * 17.3) * (1 - u) + h1(i + 1 + seed * 17.3) * u) * 2 - 1;
};
const scache = new Map<string, Pt[]>();
let PATH_EL: SVGPathElement | null = null;
// Points along an SVG path (the repo uses @remotion/paths; the browser's SVGPathElement gives the same points).
export const sample = (d: string, step = 6): Pt[] => {
  const key = `${step}|${d}`;
  const hit = scache.get(key);
  if (hit) return hit;
  if (!PATH_EL) PATH_EL = document.createElementNS("http://www.w3.org/2000/svg", "path");
  PATH_EL.setAttribute("d", d);
  const L = PATH_EL.getTotalLength();
  const n = Math.max(2, Math.ceil(L / step));
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) { const p = PATH_EL.getPointAtLength(Math.min(L - 0.001, (L * i) / n)); out.push({ x: p.x, y: p.y }); }
  scache.set(key, out);
  return out;
};
export const wobble = (pts: Pt[], seed: number, amp: number, wave = 9): Pt[] =>
  pts.map((p, i) => ({ x: p.x + noise1(i / wave, seed) * amp, y: p.y + noise1(i / wave, seed + 41) * amp }));
export const lineD = (pts: Pt[], close = false) => {
  let d = "";
  for (let i = 0; i < pts.length; i++) d += `${i ? "L" : "M"}${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)}`;
  return close ? `${d}Z` : d;
};
export const ellipsePts = (cx: number, cy: number, rx: number, ry: number, n = 56): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry }; });

/* ======================= Style 09: URBAN SKETCH ======================= */
export const INK = "#1e1a17";
export const PAPER = "#efe7d6";
// The repo's facet(): keep every n-th point, jittered — straight-ish strokes.
export const facet = (pts: Pt[], every: number, seed: number, amp: number): Pt[] => {
  const out: Pt[] = [];
  const r = rng(seed);
  for (let i = 0; i < pts.length; i += every) out.push({ x: pts[i].x + (r() - 0.5) * amp, y: pts[i].y + (r() - 0.5) * amp });
  out.push(pts[pts.length - 1]);
  return out;
};
// The repo's sk(): straight-ish ink lines that overshoot their corners and sometimes skip.
export const sk = (pts: Pt[], seed: number) => {
  const r = rng(seed);
  let d = "";
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    const dx = b.x - a.x, dy = b.y - a.y;
    const over = 0.04 + r() * 0.1;
    const skip = r() > 0.92;
    const j = () => (r() - 0.5) * 3.5;
    const bow = (r() - 0.5) * 0.05;
    const mx = (a.x + b.x) / 2 - dy * bow, my = (a.y + b.y) / 2 + dx * bow;
    if (!skip) d += `M${(a.x - dx * over + j()).toFixed(1)},${(a.y - dy * over + j()).toFixed(1)}Q${mx.toFixed(1)},${my.toFixed(1)} ${(b.x + dx * over + j()).toFixed(1)},${(b.y + dy * over + j()).toFixed(1)}`;
  }
  return d;
};
export const skBox = (x0: number, y0: number, x1: number, y1: number, seed: number) => sk([P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1), P(x0, y0)], seed);
export const skPath = (d: string, seed: number, every = 3, amp = 3) => sk(facet(sample(d, 8), every, seed, amp), seed + 1);
// Scanline hatch (repo scan()) for a polygon at an angle.
export const scanHatch = (poly: Pt[], gap: number, angle = 0) => {
  const rot = (x: number, y: number, a: number) => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return { x: x * c - y * s, y: x * s + y * c }; };
  const q = poly.map((p) => rot(p.x, p.y, -angle));
  let lo = Infinity, hi = -Infinity;
  for (const p of q) { lo = Math.min(lo, p.y); hi = Math.max(hi, p.y); }
  let d = "";
  for (let y = lo + gap * 0.5; y < hi; y += gap) {
    const xs: number[] = [];
    for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; if (a.y <= y !== b.y <= y) xs.push(a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x)); }
    xs.sort((m, n) => m - n);
    for (let i = 0; i + 1 < xs.length; i += 2) { const l = rot(xs[i], y, angle), r2 = rot(xs[i + 1], y, angle); d += `M${l.x.toFixed(1)},${l.y.toFixed(1)}L${r2.x.toFixed(1)},${r2.y.toFixed(1)}`; }
  }
  return d;
};
export const UrbanDefs: React.FC<{ id?: string; seed?: number }> = ({ id = "us", seed = 12 }) => (
  <>
    <filter id={`${id}-w`} {...region} colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency={0.009} numOctaves={2} seed={seed} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={40} xChannelSelector="R" yChannelSelector="G" result="d0" />
      <feGaussianBlur in="d0" stdDeviation={4} result="d" />
      <feGaussianBlur in="d" stdDeviation={12} result="b" />
      <feComposite in="d" in2="b" operator="arithmetic" k2={1} k3={-0.3} result="e" />
      <feTurbulence type="fractalNoise" baseFrequency={0.45} numOctaves={2} seed={3} result="g" />
      <feColorMatrix in="g" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 0.05" result="ga" />
      <feComposite in="e" in2="ga" operator="in" result="gr" />
      <feTurbulence type="fractalNoise" baseFrequency={0.007} numOctaves={4} seed={27} result="lo" />
      <feColorMatrix in="lo" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  4.4 0 0 0 -1.25" result="loa" />
      <feComposite in="gr" in2="loa" operator="in" />
    </filter>
    {/* a softer wash for characters: same edge darkening and granulation, no blotchy dropout */}
    <filter id={`${id}-wc`} {...region} colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency={0.02} numOctaves={2} seed={seed + 4} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={8} xChannelSelector="R" yChannelSelector="G" result="d0" />
      <feGaussianBlur in="d0" stdDeviation={1.5} result="d" />
      <feGaussianBlur in="d" stdDeviation={8} result="b" />
      <feComposite in="d" in2="b" operator="arithmetic" k2={1} k3={-0.22} result="e" />
      <feTurbulence type="fractalNoise" baseFrequency={0.45} numOctaves={2} seed={3} result="g" />
      <feColorMatrix in="g" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.2 0 0 0 0.35" result="ga" />
      <feComposite in="e" in2="ga" operator="in" />
    </filter>
    <filter id={`${id}-p`} {...region}><feTurbulence type="fractalNoise" baseFrequency={0.55} numOctaves={3} seed={2} /><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.18  0.8 0 0 0 -0.36" /></filter>
    <filter id={`${id}-i`} {...region}><feTurbulence type="fractalNoise" baseFrequency={0.09} numOctaves={2} seed={5} /><feDisplacementMap in="SourceGraphic" scale={2.4} /></filter>
    <linearGradient id={`${id}-gut`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3b2f22" stopOpacity={0.34} /><stop offset="1" stopColor="#3b2f22" stopOpacity={0} /></linearGradient>
  </>
);
// Page: paper + grain underneath, gutter shadow on top. `night` darkens the page for night scenes (wash of ink-blue).
export const UrbanPage: React.FC<{ id?: string; children: React.ReactNode; night?: number; splat?: boolean }> = ({ id = "us", children, night = 0, splat = true }) => (
  <g>
    <rect width={W} height={H} fill={PAPER} />
    {night > 0 ? <rect width={W} height={H} fill="#1c2742" opacity={night * 0.9} /> : null}
    <rect width={W} height={H} filter={`url(#${id}-p)`} opacity={0.65} />
    {children}
    {splat ? <g>{Array.from({ length: 22 }, (_, i) => { const r = rng(i + 90); const c = ["#d05b2e", "#3f7aa8", "#c99a32", "#7e8e5b"][Math.floor(r() * 4)]; return <circle key={i} cx={60 + r() * 960} cy={120 + r() * 1700} r={1.2 + r() * r() * 7} fill={c} opacity={0.45} />; })}</g> : null}
    <rect width={78} height={H} fill={`url(#${id}-gut)`} />
    <rect x={W - 16} width={16} height={H} fill="#cfc4ad" />
    <path d={`M${W - 12},0V${H}M${W - 7},0V${H}`} stroke="#9c9079" strokeWidth={1.4} />
  </g>
);
export const Wash: React.FC<{ id?: string; children: React.ReactNode; soft?: boolean }> = ({ id = "us", children, soft }) => (
  <g style={{ mixBlendMode: "multiply" }} filter={`url(#${id}-${soft ? "wc" : "w"})`}>{children}</g>
);
export const InkLayer: React.FC<{ id?: string; children: React.ReactNode; op?: number }> = ({ id = "us", children, op = 0.8 }) => (
  <g opacity={op} filter={`url(#${id}-i)`}>{children}</g>
);
export const held3 = (f: number) => Math.floor(f / 3) * 3;
export const seed3 = (f: number) => (Math.floor(held3(f) / 3) % 3) + 1;

/* ======================= Style 13: ONE LINE (gold) ======================= */
export const GOLD = "#ffcf5a";
export const OneLineDefs: React.FC<{ id?: string }> = ({ id = "ol" }) => (
  <filter id={`${id}-glow`} x={-200} y={-200} width={1480} height={2320} filterUnits="userSpaceOnUse">
    <feGaussianBlur stdDeviation={7} result="a" />
    <feGaussianBlur in="SourceGraphic" stdDeviation={20} result="b" />
    <feMerge><feMergeNode in="b" /><feMergeNode in="a" /><feMergeNode in="SourceGraphic" /></feMerge>
  </filter>
);
// Draw `pts` revealed from `a` to `b` (0..1 along the line); the head carries the repo's round pen dot.
export const OneLine: React.FC<{ pts: Pt[]; a?: number; b: number; w?: number; c?: string; id?: string; glow?: boolean; dot?: boolean; op?: number }> = ({ pts, a = 0, b, w = 8, c = GOLD, id = "ol", glow = true, dot = true, op = 1 }) => {
  if (b <= a || pts.length < 2) return null;
  const n = pts.length;
  const i0 = Math.floor(clamp(a) * (n - 1)), i1 = Math.max(i0 + 1, Math.floor(clamp(b) * (n - 1)));
  const shown = pts.slice(i0, i1 + 1);
  const end = shown[shown.length - 1];
  return (
    <g filter={glow ? `url(#${id}-glow)` : undefined} opacity={op}>
      <path d={lineD(shown)} stroke={c} strokeWidth={w} {...round} />
      {dot && b < 1 ? <circle cx={end.x} cy={end.y} r={w * 1.4} fill="#fff8e0" /> : null}
    </g>
  );
};
// A spiral (one line) — the temporal wave that winds outward or backward.
export const spiralPts = (cx: number, cy: number, r0: number, r1: number, turns: number, n = 400, ph = 0, squash = 1): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = ph + t * turns * Math.PI * 2, r = lerp(r0, r1, t); return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * squash }; });
// A flowing timeline across the frame, with loops (the line "remembers" by looping back).
export const timelinePts = (y: number, amp: number, loops: number, x0 = -40, x1 = 1120, n = 500, seed = 1): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const ang = t * loops * Math.PI * 2;
    return { x: lerp(x0, x1, t) - Math.sin(ang) * 60, y: y + Math.cos(ang) * amp * 0.5 + noise1(t * 6, seed) * amp * 0.3 };
  });

/* ======================= Style 29: ENGRAVING (gold on black) ======================= */
export const EN_GOLD: [number, number, number] = [226, 186, 98];
export const EN_BG = "#0b0906";
const LAYERS = new Map<string, HTMLCanvasElement>();
export const layer = (key: string, w: number, h: number) => {
  let c = LAYERS.get(key);
  if (!c) { c = document.createElement("canvas"); c.width = w; c.height = h; LAYERS.set(key, c); }
  const ctx = c.getContext("2d", { willReadFrequently: true }) as CanvasRenderingContext2D;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = "none"; ctx.globalAlpha = 1; ctx.clearRect(0, 0, w, h);
  return ctx;
};
export const gray = (tone: number) => { const v = Math.round(255 * (1 - clamp(tone))); return `rgb(${v},${v},${v})`; };
export const regionId = (n: number) => `rgb(${n * 20},0,0)`;
// Phase functions per region id: how the lines of that region run (repo: each region cuts along its own form).
export type PhaseFn = (x: number, y: number) => [number, number];
// The repo's tone→line conversion. `paint(T, I)` paints the grey tone picture into T (black = dark) and region ids into I.
export const engrave = (out: CanvasRenderingContext2D, paint: (T: CanvasRenderingContext2D, I: CanvasRenderingContext2D) => void, phases: Record<number, PhaseFn>,
  opts: { period?: number; ink?: [number, number, number]; box?: [number, number, number, number]; scale?: number; invert?: boolean } = {}) => {
  const Wd = out.canvas.width, Hd = out.canvas.height;
  const T = layer("en-t", Wd, Hd), I = layer("en-i", Wd, Hd);
  T.fillStyle = "#fff"; T.fillRect(0, 0, Wd, Hd);
  paint(T, I);
  const td = T.getImageData(0, 0, Wd, Hd).data, rd = I.getImageData(0, 0, Wd, Hd).data;
  const img = out.createImageData(Wd, Hd);
  const o = img.data;
  const period = opts.period ?? 6.6;
  const ink = opts.ink ?? EN_GOLD;
  const [x0, y0, x1, y1] = opts.box ?? [0, 0, Wd, Hd];
  const tri = (v: number) => { const q = v - Math.floor(v); return q < 0.5 ? 1 - 2 * q : 2 * q - 1; };
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) {
      const i = (y * Wd + x) * 4;
      const tone = opts.invert ? td[i] / 255 : 1 - td[i] / 255;
      const reg = Math.floor((rd[i] + 10) / 20);
      const fn = phases[reg];
      const [ph, ph2] = fn ? fn(x, y) : [y + 1.6 * Math.sin(x * 0.014), x];
      let a = clamp((tone - tri(ph / period)) * period * 0.5 + 0.5);
      if (tone > 0.58) {
        const t2 = ((tone - 0.58) / 0.42) * 0.8;
        const a2 = clamp((t2 - tri(ph2 / period)) * period * 0.5 + 0.5);
        if (a2 > a) a = a2;
      }
      o[i] = ink[0]; o[i + 1] = ink[1]; o[i + 2] = ink[2]; o[i + 3] = a * 255;
    }
  out.putImageData(img, 0, 0);
};
// Canvas repainted synchronously every frame (repo Raster).
export const Raster: React.FC<{ frame: number; paint: (ctx: CanvasRenderingContext2D) => void; w?: number; h?: number; style?: React.CSSProperties }> = ({ frame, paint, w = W, h = H, style }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d", { willReadFrequently: true }); if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, h);
    paint(ctx);
  });
  return <canvas ref={ref} width={w} height={h} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, ...style }} data-f={frame} />;
};
// Guilloché (repo rosette / rope).
export const rosette = (cx: number, cy: number, r0: number, a: number, petals: number, strands: number, rot = 0) => {
  let d = "";
  for (let s = 0; s < strands; s++) {
    const ph = (s / strands) * Math.PI * 2 + rot;
    for (let k = 0; k <= 360; k++) {
      const th = (k / 360) * Math.PI * 2;
      const r = r0 + a * Math.sin(th * petals + ph);
      d += `${k ? "L" : "M"}${(cx + Math.cos(th) * r).toFixed(1)},${(cy + Math.sin(th) * r).toFixed(1)} `;
    }
  }
  return d;
};
export const rope = (x0: number, y0: number, x1: number, y1: number, amp: number, strands: number, waves: number) => {
  const len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len;
  let d = "";
  for (let s = 0; s < strands; s++) {
    const ph = (s / strands) * Math.PI * 2;
    for (let k = 0; k <= 400; k++) { const t = k / 400, off = Math.sin(t * waves * Math.PI * 2 + ph) * amp; d += `${k ? "L" : "M"}${(x0 + ux * len * t - uy * off).toFixed(1)},${(y0 + uy * len * t + ux * off).toFixed(1)} `; }
  }
  return d;
};
// A gear outline path (for the tone picture and for SVG strokes).
export const gearPath = (cx: number, cy: number, r: number, teeth: number, rot = 0, depth = 0.12) => {
  let d = "";
  const n = teeth * 4;
  for (let i = 0; i <= n; i++) {
    const a = rot + (i / n) * Math.PI * 2;
    const q = i % 4;
    const rr = q === 1 || q === 2 ? r : r * (1 - depth);
    d += `${i ? "L" : "M"}${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }
  return d + "Z";
};

/* ======================= Style 70: SILENT FILM ======================= */
export const silentWeave = (f: number) => { const n = Math.floor(f / 2); return { x: (hash(n + 1) - 0.5) * 7, y: (hash(n + 2) - 0.5) * 9, flicker: 0.04 + hash(n + 3) * 0.2 }; };
export const SilentDefs: React.FC<{ id?: string }> = ({ id = "sf" }) => (
  <>
    <filter id={`${id}-mono`} {...region} colorInterpolationFilters="sRGB">
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer><feFuncR type="linear" slope={1.25} intercept={-0.1} /><feFuncG type="linear" slope={1.25} intercept={-0.1} /><feFuncB type="linear" slope={1.25} intercept={-0.1} /></feComponentTransfer>
      <feGaussianBlur stdDeviation={1.2} />
    </filter>
    <radialGradient id={`${id}-oval`} cx="50%" cy="50%" r="62%">
      <stop offset="62%" stopColor="#000" stopOpacity={0} /><stop offset="88%" stopColor="#000" stopOpacity={0.72} /><stop offset="100%" stopColor="#000" stopOpacity={1} />
    </radialGradient>
  </>
);
// Grain + scratches + flecks (repo Damage).
export const Damage: React.FC<{ id: string; f: number; grain: number; scratch: number; fleck: number; tone?: string }> = ({ id, f, grain, scratch, fleck, tone = "#fff" }) => {
  const n = Math.floor(f / 2);
  return (
    <>
      <filter id={id} {...region}>
        <feTurbulence type="fractalNoise" baseFrequency={0.82} numOctaves={2} seed={(n % 23) + 1} />
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 -0.55" />
      </filter>
      <rect width={W} height={H} filter={`url(#${id})`} opacity={grain} style={{ mixBlendMode: "overlay" }} />
      {Array.from({ length: scratch }, (_, i) => {
        const x = hash(n * 3 + i * 7.3) * W;
        if (hash(n * 5 + i) <= 0.35) return null;
        return <line key={`s${i}`} x1={x} x2={x + (hash(i + n) - 0.5) * 18} y1={hash(n + i * 2) * 300 - 100} y2={H - hash(n + i * 4) * 300 + 100} stroke={i % 3 ? tone : "#000"} strokeWidth={0.8 + hash(i + n * 2) * 2.2} opacity={0.3 + hash(i * 9 + n) * 0.5} />;
      })}
      {Array.from({ length: fleck }, (_, i) => {
        const r = 1 + hash(n + i * 8) * 6;
        return <ellipse key={`f${i}`} cx={hash(n * 11 + i * 3.1) * W} cy={hash(n * 13 + i * 5.7) * H} rx={r} ry={r * (0.4 + hash(i) * 0.9)} fill={i % 4 === 0 ? "#000" : tone} opacity={0.85} />;
      })}
    </>
  );
};
// Wrap any content as a silent-film shot: monochrome, gate weave, oval matte, flicker, damage, optional iris.
export const SilentShot: React.FC<{ f: number; id?: string; iris?: number; iy?: number; children: React.ReactNode; strength?: number }> = ({ f, id = "sf", iris, iy = 900, children, strength = 1 }) => {
  const wv = silentWeave(f);
  return (
    <g>
      <g transform={`translate(${wv.x * strength} ${wv.y * strength})`} filter={`url(#${id}-mono)`}>{children}</g>
      <rect width={W} height={H} fill={`url(#${id}-oval)`} opacity={strength} />
      {iris !== undefined ? <path fillRule="evenodd" d={`M-20,-20 H1100 V1940 H-20 Z M540,${iy - iris} a${iris},${iris} 0 1,0 0.1,0 Z`} fill="#000" /> : null}
      <rect width={W} height={H} fill="#000" opacity={wv.flicker * strength} />
      <g opacity={strength}><Damage id={`${id}-g`} f={f} grain={0.5} scratch={4} fleck={7} /></g>
    </g>
  );
};
// Intertitle card (repo ornaments).
export const Intertitle: React.FC<{ lines: string[]; size?: number }> = ({ lines, size = 96 }) => (
  <g>
    <rect x={-10} y={-10} width={W + 20} height={H + 20} fill="#0b0b0b" />
    <rect x={100} y={560} width={880} height={800} fill="none" stroke="#e8e4da" strokeWidth={6} />
    <rect x={124} y={584} width={832} height={752} fill="none" stroke="#e8e4da" strokeWidth={2} />
    {[[124, 584, 1, 1], [956, 584, -1, 1], [124, 1336, 1, -1], [956, 1336, -1, -1]].map(([x, y, a, b], i) => (
      <path key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`} d="M0,96 C20,50 50,20 96,0 M26,70 C12,40 40,12 70,26 C80,50 50,76 26,70 Z" fill="none" stroke="#e8e4da" strokeWidth={3} />
    ))}
    <g textAnchor="middle" fontFamily="'Lilita One', serif" fill="#ece8dd">
      {lines.map((t, i) => <text key={i} x={540} y={960 - ((lines.length - 1) * size * 1.15) / 2 + i * size * 1.15} fontSize={size}>{t}</text>)}
    </g>
    <path d="M340,1220 H500 M580,1220 H740 M540,1206 L554,1220 L540,1234 L526,1220 Z" stroke="#ece8dd" strokeWidth={4} fill="#ece8dd" />
  </g>
);

/* ======================= titles ======================= */
export const Title: React.FC<{ lines: [string, string][]; k: number; y?: number; size?: number; stroke?: string }> = ({ lines, k, y = 250, size = 66, stroke = "#120d08" }) =>
  k > 0.01 ? (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp(k)} transform={`translate(540 ${y}) scale(${0.88 + 0.12 * sm(k)}) translate(-540 ${-y})`}>
        {lines.map(([t, c], i) => (
          <text key={i} x={540} y={y + i * size * 1.12} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={size}
            fill={c} stroke={stroke} strokeOpacity={0.92} strokeWidth={10} paintOrder="stroke" letterSpacing={1}>{t}</text>
        ))}
      </g>
    </svg>
  ) : null;
