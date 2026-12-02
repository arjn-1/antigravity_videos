// Geometry helpers adapted from deenukhan/animation-styles (MIT), src/styles/drawn/core.ts — Style 10 "Crayon book".


export const rot = (x: number, y: number, deg: number) => { const a = (deg * Math.PI) / 180; return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) }; };

export type Pt = { x: number; y: number };
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;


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

const h1 = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export const noise1 = (x: number, seed: number) => {
  const i = Math.floor(x);
  const t = x - i;
  const u = t * t * (3 - 2 * t);
  return (h1(i + seed * 17.3) * (1 - u) + h1(i + 1 + seed * 17.3) * u) * 2 - 1;
};

export const wobble = (pts: Pt[], seed: number, amp: number, wave = 9): Pt[] =>
  pts.map((p, i) => ({ x: p.x + noise1(i / wave, seed) * amp, y: p.y + noise1(i / wave, seed + 41) * amp }));

export const lineD = (pts: Pt[], close = false) => {
  let d = "";
  for (let i = 0; i < pts.length; i++) d += `${i ? "L" : "M"}${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)}`;
  return close ? `${d}Z` : d;
};

export const place = (pts: Pt[], x: number, y: number, deg: number): Pt[] =>
  pts.map((p) => {
    const r = rot(p.x, p.y, deg);
    return { x: r.x + x, y: r.y + y };
  });

export const ellipsePts = (cx: number, cy: number, rx: number, ry: number, n = 56): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    out.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
  }
  return out;
};


export type Seg = [Pt, Pt];
// Scanline fill of a polygon at any angle; returns one segment per interior run.
export const scan = (poly: Pt[], gap: number, angle = 0): Seg[] => {
  const q = poly.map((p) => rot(p.x, p.y, -angle));
  let lo = Infinity;
  let hi = -Infinity;
  for (const p of q) {
    lo = Math.min(lo, p.y);
    hi = Math.max(hi, p.y);
  }
  const out: Seg[] = [];
  for (let y = lo + gap * 0.5; y < hi; y += gap) {
    const xs: number[] = [];
    for (let i = 0; i < q.length; i++) {
      const a = q[i];
      const b = q[(i + 1) % q.length];
      if (a.y <= y !== b.y <= y) xs.push(a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x));
    }
    xs.sort((m, n) => m - n);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const l = rot(xs[i], y, angle);
      const r = rot(xs[i + 1], y, angle);
      out.push([l, r]);
    }
  }
  return out;
};

export const segD = (segs: Seg[]) => {
  let d = "";
  for (const [a, b] of segs) d += `M${a.x.toFixed(1)},${a.y.toFixed(1)}L${b.x.toFixed(1)},${b.y.toFixed(1)}`;
  return d;
};

// One continuous back-and-forth line through scan segments.
export const zigPts = (segs: Seg[]): Pt[] => {
  const out: Pt[] = [];
  segs.forEach(([a, b], i) => {
    if (i % 2) out.push(b, a);
    else out.push(a, b);
  });
  return out;
};

export const pathPts = (d: string): Pt[] => {
  const out: Pt[] = [];
  const re = /[ML]\s*(-?[\d.]+),(-?[\d.]+)/g;
  let m = re.exec(d);
  while (m) {
    out.push({ x: Number(m[1]), y: Number(m[2]) });
    m = re.exec(d);
  }
  return out;
};

// The pour, with the same head and tail timing as storyAt, ending anywhere a style needs it.

