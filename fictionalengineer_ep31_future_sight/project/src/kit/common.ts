// Shared helpers for Ep.10 (Watercolour 11, Stained glass 35, Claymation 62, Ukiyo-e 33).
export const W = 1080;
export const H = 1920;
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
export const ease = (t: number) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const eio = (t: number) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const eout = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const ein = (t: number) => Math.pow(clamp(t), 3);
export const er = (f: number, a: number, b: number) => eio(ramp(f, a, b));
// Spring-ish pop: 0 -> overshoot -> 1 over ~dur frames.
export const pop = (t: number, dur = 16) => {
  if (t <= 0) return 0;
  const x = t / dur;
  return 1 - Math.exp(-5 * x) * Math.cos(7 * x);
};
export const stepF = (f: number, n: number) => Math.floor(f / n) * n;
export const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
export const full = { filterUnits: "userSpaceOnUse", x: -200, y: -200, width: W + 400, height: H + 400 } as const;
export const bbox = (m = 0.25) => ({ x: `${-m * 100}%`, y: `${-m * 100}%`, width: `${100 + 2 * m * 100}%`, height: `${100 + 2 * m * 100}%` });

export type Pt = { x: number; y: number };
// Closed outline of a variable-width ribbon around a centre line.
export const ribbon = (pts: Pt[], wf: (u: number) => number) => {
  const L: Pt[] = [], R: Pt[] = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b.x - a.x, dy = b.y - a.y;
    const l = Math.hypot(dx, dy) || 1;
    dx /= l; dy /= l;
    const w = wf(i / (pts.length - 1)) / 2;
    L.push({ x: p.x - dy * w, y: p.y + dx * w });
    R.push({ x: p.x + dy * w, y: p.y - dx * w });
  });
  const f = (p: Pt) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  return `M${L.map(f).join(" L")} L${R.reverse().map(f).join(" L")} Z`;
};
export const poly = (pts: Pt[], close = false) =>
  `M${pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" L")}${close ? " Z" : ""}`;
// Smooth path through points (Catmull-Rom).
export const smooth = (pts: Pt[], close = false) => {
  if (pts.length < 3) return poly(pts, close);
  const P = close ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${P[1].x.toFixed(1)},${P[1].y.toFixed(1)}`;
  for (let i = 1; i < P.length - 2; i++) {
    const p0 = P[i - 1], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2];
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d + (close ? " Z" : "");
};
// Irregular blob (for canopies, bushes, clouds).
export const blob = (cx: number, cy: number, rx: number, ry: number, seed: number, n = 9, j = 0.18) => {
  const r = rng(seed);
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + (r() - 0.5) * 2 * j;
    pts.push({ x: cx + Math.cos(a) * rx * k, y: cy + Math.sin(a) * ry * k });
  }
  return smooth(pts, true);
};

// Camera: zoom s about focus (fx,fy), which is placed at screen (sx,sy).
export const cam = (s: number, fx: number, fy: number, sx = W / 2, sy = H / 2) =>
  `translate(${sx} ${sy}) scale(${s}) translate(${-fx} ${-fy})`;
