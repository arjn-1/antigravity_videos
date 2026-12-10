// Style 89 — GENERATIVE ABSTRACT, extended from the repository's generate() (src/styles/print-and-abstract/abstract.tsx).
// Same technique: a lattice of short strokes whose direction is a sum of drifting sines plus vortices around
// whatever the story is doing, coloured from blue (hue 212) to gold (hue ~42) by "heat", drawn additively;
// particle clouds that assemble from scattered points and burst apart; jets of particles with short trails.
// What is new: any number of force sources (swirl, pull, push, lift), an instability term, a screen mask,
// and helpers that take screen positions from the lidar camera.

export type Force = {
  x: number; y: number; // screen px
  w: number; // strength (the repo's kettle used 2.4)
  r: number; // radius (px) of influence (repo: 170)
  swirl?: number; // +1/-1 vortex direction, 0 = none
  dx?: number; dy?: number; // a directional push (like the repo's pour, which adds vy)
  heat?: number; // 0..1 extra heat (gold)
};
export type FieldOpts = {
  step?: number; // lattice spacing (repo: 30)
  alpha?: number; // overall opacity multiplier
  chaos?: number; // 0..1 instability: random rotation + flicker (the loss-of-control look)
  mask?: (x: number, y: number) => number; // 0..1 per stroke
  lw?: number;
  y0?: number; y1?: number;
  base?: number; // strength of the drifting base field (repo: 1)
  heat0?: number;
};

const hash = (i: number, j: number, s: number) => {
  const x = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453;
  return x - Math.floor(x);
};

export const flowField = (c: CanvasRenderingContext2D, f: number, forces: Force[], o: FieldOpts = {}) => {
  const step = o.step ?? 30, alpha = o.alpha ?? 1, chaos = o.chaos ?? 0, base = o.base ?? 1;
  const W = c.canvas.width, H = c.canvas.height;
  c.save();
  c.globalCompositeOperation = "lighter";
  c.lineWidth = o.lw ?? 2.8;
  c.lineCap = "round";
  const y0 = o.y0 ?? 0, y1 = o.y1 ?? H;
  for (let gy = 15 + y0; gy < y1; gy += step) {
    for (let gx = 15; gx < W; gx += step) {
      const mk = o.mask ? o.mask(gx, gy) : 1;
      if (mk <= 0.01) continue;
      let vx = base * (Math.sin(gy * 0.0075 + f * 0.03) + 0.5 * Math.sin(gx * 0.021 - f * 0.02));
      let vy = base * (Math.cos(gx * 0.0083 - f * 0.026) + 0.5 * Math.cos(gy * 0.017 + f * 0.018));
      let heat = o.heat0 ?? 0;
      for (const F of forces) {
        const kd = Math.hypot(gx - F.x, gy - F.y);
        const kw = F.w / (1 + (kd / F.r) ** 2);
        if (F.swirl) {
          vx += (-(gy - F.y) / (kd + 1)) * kw * F.swirl;
          vy += ((gx - F.x) / (kd + 1)) * kw * F.swirl;
        }
        if (F.dx || F.dy) {
          vx += (F.dx ?? 0) * kw;
          vy += (F.dy ?? 0) * kw;
        }
        heat += kw * 0.2 + (F.heat ?? 0) * kw * 0.3;
      }
      if (chaos > 0) {
        const a = (hash(gx, gy, Math.floor(f / 2)) - 0.5) * 6.28 * chaos;
        const ca = Math.cos(a), sa = Math.sin(a);
        const nx = vx * ca - vy * sa, ny = vx * sa + vy * ca;
        vx = nx * (1 + chaos * hash(gy, gx, f)); vy = ny;
        heat += chaos * 0.4 * hash(gx, gy, f + 3);
      }
      const a = Math.atan2(vy, vx);
      const m = Math.min(1, Math.hypot(vx, vy) / 3.4);
      const L = 7 + 13 * m;
      const hue = 212 - Math.min(1, heat) * 170;
      const al = (0.48 + Math.min(0.5, heat * 0.5)) * alpha * mk * (chaos > 0 ? 0.75 + 0.5 * hash(gx, gy, f + 7) : 1);
      c.strokeStyle = `hsla(${hue},95%,${52 + Math.min(1, heat) * 26}%,${Math.min(1, al)})`;
      c.beginPath();
      c.moveTo(gx - Math.cos(a) * L, gy - Math.sin(a) * L);
      c.lineTo(gx + Math.cos(a) * L, gy + Math.sin(a) * L);
      c.stroke();
    }
  }
  c.restore();
};

// The repo's pour jet: particles along a path with short trails, heading from `a` to `b` (screen px).
// Used here for telekinetic trails that follow an object's motion.
export const trail = (
  c: CanvasRenderingContext2D, f: number, path: { x: number; y: number }[], n: number, seed: number,
  colA = "#fff0c0", colB = "#ff9c2e", alpha = 0.7, spread = 22,
) => {
  if (path.length < 2) return;
  c.save();
  c.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    const u = hash(i, seed, 1), v = hash(i, seed, 2);
    const phase = (u + f * 0.05) % 1;
    const pos = phase * (path.length - 1);
    const k = Math.min(path.length - 2, Math.floor(pos)), fr = pos - k;
    const A = path[k], B = path[k + 1];
    const x = A.x + (B.x - A.x) * fr, y = A.y + (B.y - A.y) * fr;
    const sp = (3 + spread * (1 - phase)) * Math.sin(v * 80 + f * 0.25);
    const dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy) || 1;
    c.fillStyle = v > 0.7 ? colA : colB;
    c.globalAlpha = alpha * phase;
    c.save();
    c.translate(x - (dy / len) * sp, y + (dx / len) * sp);
    c.rotate(Math.atan2(dy, dx));
    c.fillRect(-(4 + 12 * phase), -1.4, 4 + 12 * phase, 2.8);
    c.restore();
  }
  c.restore();
};

// The repo's steam strands: drifting particles that rise and curl (used for water lifting into a spiral).
export const spiralCloud = (
  c: CanvasRenderingContext2D, f: number, cx: number, cy: number, h: number, r: number, n: number, amt: number, col = "#8fe8ff",
) => {
  c.save();
  c.globalCompositeOperation = "lighter";
  c.fillStyle = col;
  for (let i = 0; i < n * amt; i++) {
    const u = hash(i, 5, 3), v = hash(i, 6, 4);
    const t = ((u + f * 0.014) % 1) * amt;
    const curl = Math.sin(v * 90 + f * 0.1) * (3 + 14 * t);
    const ang = t * Math.PI * 5 + f * 0.09 + v * 0.4;
    const x = cx + Math.cos(ang) * r * (0.35 + t) + curl;
    const y = cy - h * t + Math.sin(ang) * r * 0.25;
    c.globalAlpha = 0.72 * (1 - t * 0.5);
    c.fillRect(x, y, 2.6, 2.6);
  }
  c.restore();
};

// The repo's kettle cloud: points that assemble from random screen positions into a shape (form 0→1)
// and burst outward (burst 0→1). `pts` are target screen points.
export const formCloud = (
  c: CanvasRenderingContext2D, f: number, pts: { x: number; y: number }[], form: number, burst: number, col = "#7fe9ff", alpha = 0.75,
) => {
  const W = c.canvas.width, H = c.canvas.height;
  c.save();
  c.globalCompositeOperation = "lighter";
  c.fillStyle = col;
  c.globalAlpha = alpha;
  for (let i = 0; i < pts.length; i++) {
    const a = hash(i, 1, 9), b = hash(i, 2, 9), cc = hash(i, 3, 9);
    const fm = Math.max(0, Math.min(1, form * 1.6 - a * 0.6));
    const e = fm * fm * (3 - 2 * fm);
    let x = b * W + (pts[i].x - b * W) * e + Math.sin(f * 0.08 + a * 40) * 2.2;
    let y = cc * H + (pts[i].y - cc * H) * e + Math.cos(f * 0.07 + b * 40) * 2.2;
    const bu = Math.max(0, Math.min(1, burst * 1.4 - a * 0.4));
    if (bu >= 1) continue;
    if (bu > 0) { x += Math.cos(b * 6.283) * bu * bu * 520; y += Math.sin(b * 6.283) * bu * bu * 520 - bu * 60; }
    c.fillRect(x, y, 2.6, 2.6);
  }
  c.restore();
};
