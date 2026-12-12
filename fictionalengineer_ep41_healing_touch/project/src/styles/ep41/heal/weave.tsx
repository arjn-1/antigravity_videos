// ============================================================================================
// Custom style 93 · CELLULAR WEAVE (FictionalEngineer extension of deenukhan/animation-styles)
// An abstract, symbolic "inside view": a hexagonal weave of glowing nodes and links. A damaged patch is shown only as
// disorder (scattered, dim, broken links — never wounds). Energy enters at a point, runs out along organic branching
// pathways, and as its front passes, the nodes converge back to their places and the links re-light cyan → white → gold.
// `front` (0..1) is how far the reconstruction has spread, `energy` (0..1) dims and thins the light when the healer tires.
// Optionally clipped to a translucent human silhouette. It is a fiction, not a picture of real biology.
// ============================================================================================
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";

type P2 = { x: number; y: number };
const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const sm = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export type Weave = {
  x0: number; y0: number; x1: number; y1: number; // region (screen px)
  cell?: number; // lattice spacing
  entry: P2; // where the energy comes in
  front: number; // 0..1 reconstruction front (relative to the region diagonal)
  damage?: { x: number; y: number; r: number }[]; // disordered patches
  energy?: number;
  flow?: number; // 0..1 progress of the branching pathways
  silhouette?: boolean; // clip to a human figure centred in the region
  zoom?: number; // camera push (about the entry)
  seed?: number;
  alpha?: number;
};
// a stylised human silhouette (front view) normalised to the region
export const silhouettePath = (x0: number, y0: number, x1: number, y1: number) => {
  const w = x1 - x0, h = y1 - y0, cx = x0 + w / 2;
  const X = (u: number) => cx + u * w, Y = (v: number) => y0 + v * h;
  const p = new Path2D();
  p.ellipse(X(0), Y(0.08), w * 0.085, h * 0.06, 0, 0, Math.PI * 2);
  p.moveTo(X(-0.04), Y(0.13)); p.lineTo(X(0.04), Y(0.13));
  p.bezierCurveTo(X(0.05), Y(0.15), X(0.2), Y(0.16), X(0.22), Y(0.2));
  p.bezierCurveTo(X(0.27), Y(0.3), X(0.3), Y(0.42), X(0.33), Y(0.52)); // right arm
  p.lineTo(X(0.36), Y(0.58)); p.lineTo(X(0.3), Y(0.6)); p.lineTo(X(0.26), Y(0.53));
  p.bezierCurveTo(X(0.23), Y(0.45), X(0.2), Y(0.36), X(0.17), Y(0.3));
  p.lineTo(X(0.16), Y(0.55)); p.lineTo(X(0.15), Y(0.98)); p.lineTo(X(0.04), Y(0.98)); p.lineTo(X(0.0), Y(0.6));
  p.lineTo(X(-0.04), Y(0.98)); p.lineTo(X(-0.15), Y(0.98)); p.lineTo(X(-0.16), Y(0.55)); p.lineTo(X(-0.17), Y(0.3));
  p.bezierCurveTo(X(-0.2), Y(0.36), X(-0.23), Y(0.45), X(-0.26), Y(0.53));
  p.lineTo(X(-0.3), Y(0.6)); p.lineTo(X(-0.36), Y(0.58)); p.lineTo(X(-0.33), Y(0.52));
  p.bezierCurveTo(X(-0.3), Y(0.42), X(-0.27), Y(0.3), X(-0.22), Y(0.2));
  p.bezierCurveTo(X(-0.2), Y(0.16), X(-0.05), Y(0.15), X(-0.04), Y(0.13));
  p.closePath();
  return p;
};
// branching pathways from the entry (deterministic random walk with forks)
const branches = (entry: P2, x0: number, y0: number, x1: number, y1: number, seed: number, inside?: (x: number, y: number) => boolean) => {
  const out: P2[][] = [];
  const grow = (p: P2, ang: number, len: number, depth: number, id: number) => {
    const pts: P2[] = [p];
    let q = { ...p }, a = ang;
    const n = Math.round(len / 18);
    for (let i = 0; i < n; i++) {
      a += (hash(id * 31 + i + seed) - 0.5) * 0.55;
      let nq = { x: q.x + Math.cos(a) * 18, y: q.y + Math.sin(a) * 18 };
      let tries = 0;
      while (inside && !inside(nq.x, nq.y) && tries < 8) { a += 0.8; nq = { x: q.x + Math.cos(a) * 18, y: q.y + Math.sin(a) * 18 }; tries++; }
      if (tries >= 8) break;
      q = nq;
      if (q.x < x0 || q.x > x1 || q.y < y0 || q.y > y1) break;
      pts.push(q);
      if (depth < 3 && i > 3 && hash(id * 17 + i * 3 + seed) > 0.9) grow(q, a + (hash(id + i) > 0.5 ? 0.7 : -0.7), len * 0.6, depth + 1, id * 7 + i);
    }
    out.push(pts);
  };
  for (let b = 0; b < 7; b++) grow(entry, (b / 7) * Math.PI * 2 + hash(b + seed) * 0.6, inside ? 760 : 520, 0, b + 1);
  return out;
};
const cache = new Map<string, { nodes: { ox: number; oy: number; dx: number; dy: number; broken: number }[]; links: [number, number][]; br: P2[][] }>();
export const drawWeave = (ctx: CanvasRenderingContext2D, f: number, o: Weave) => {
  const cell = o.cell ?? 46, seed = o.seed ?? 1, en = o.energy ?? 1, A = o.alpha ?? 1;
  const key = `${o.x0},${o.y0},${o.x1},${o.y1},${cell},${seed},${o.entry.x},${o.entry.y}`;
  let C = cache.get(key);
  if (!C) {
    const nodes: { ox: number; oy: number; dx: number; dy: number; broken: number }[] = [];
    const cols = Math.ceil((o.x1 - o.x0) / cell) + 1, rows = Math.ceil((o.y1 - o.y0) / (cell * 0.866)) + 1;
    const idx = (c: number, r: number) => r * cols + c;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = nodes.length;
      nodes.push({ ox: o.x0 + c * cell + (r % 2 ? cell / 2 : 0) + (hash(i + seed) - 0.5) * cell * 0.18, oy: o.y0 + r * cell * 0.866 + (hash(i * 3 + seed) - 0.5) * cell * 0.18,
        dx: (hash(i * 5 + seed) - 0.5) * cell * 1.6, dy: (hash(i * 7 + seed) - 0.5) * cell * 1.6, broken: hash(i * 11 + seed) });
    }
    const links: [number, number][] = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = idx(c, r);
      if (c + 1 < cols) links.push([i, idx(c + 1, r)]);
      if (r + 1 < rows) { links.push([i, idx(c, r + 1)]); const c2 = r % 2 ? c + 1 : c - 1; if (c2 >= 0 && c2 < cols) links.push([i, idx(c2, r + 1)]); }
    }
    let inside: ((x: number, y: number) => boolean) | undefined;
    if (o.silhouette) { const sp = silhouettePath(o.x0, o.y0, o.x1, o.y1); const tc = document.createElement("canvas").getContext("2d")!; inside = (x, y) => tc.isPointInPath(sp, x, y); }
    C = { nodes, links, br: branches(o.entry, o.x0, o.y0, o.x1, o.y1, seed, inside) };
    cache.set(key, C);
  }
  const diag = Math.hypot(o.x1 - o.x0, o.y1 - o.y0);
  const dmg = o.damage ?? [];
  const damageAt = (x: number, y: number) => dmg.reduce((m, d) => Math.max(m, 1 - clamp(Math.hypot(x - d.x, y - d.y) / d.r)), 0);
  const heal = (x: number, y: number) => sm((o.front * 1.15 - Math.hypot(x - o.entry.x, y - o.entry.y) / diag) * 6);
  ctx.save();
  const z = o.zoom ?? 1;
  const Zx = (x: number) => o.entry.x + (x - o.entry.x) * z, Zy = (y: number) => o.entry.y + (y - o.entry.y) * z;
  if (o.silhouette) {
    ctx.save();
    ctx.translate(o.entry.x, o.entry.y); ctx.scale(z, z); ctx.translate(-o.entry.x, -o.entry.y);
    const sp = silhouettePath(o.x0, o.y0, o.x1, o.y1);
    ctx.fillStyle = `rgba(40,110,150,${0.16 * A})`; ctx.fill(sp);
    ctx.strokeStyle = `rgba(140,220,255,${0.55 * A})`; ctx.lineWidth = 3 / z; ctx.stroke(sp);
    ctx.restore();
    ctx.translate(o.entry.x, o.entry.y); ctx.scale(z, z); ctx.translate(-o.entry.x, -o.entry.y);
    ctx.clip(sp);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  ctx.globalCompositeOperation = "source-over";
  const pos = C.nodes.map((n, i) => {
    const d = damageAt(n.ox, n.oy), h = heal(n.ox, n.oy);
    const dis = d * (1 - h);
    const wob = Math.sin(f * 0.06 + i) * 2;
    return { x: Zx(n.ox + n.dx * dis + wob * dis), y: Zy(n.oy + n.dy * dis + Math.cos(f * 0.05 + i) * 2 * dis), d, h, b: n.broken };
  });
  // links
  for (const [a, b] of C.links) {
    const p = pos[a], q = pos[b];
    const d = Math.max(p.d, q.d), h = Math.min(p.h, q.h);
    const brokenNow = d > 0.2 && Math.max(C.nodes[a].broken, C.nodes[b].broken) > 0.45 && h < 0.5;
    if (brokenNow) continue;
    const lit = h * en;
    const r = Math.round(90 + 165 * lit), g = Math.round(150 + 50 * lit), bl = Math.round(200 - 90 * lit);
    const alpha = (0.18 + 0.2 * (1 - d) + 0.4 * lit) * A * (d > 0.2 && h < 0.5 ? 0.4 : 1);
    ctx.strokeStyle = `rgba(${r},${g},${bl},${alpha})`;
    ctx.lineWidth = 1.1 + lit * 0.9;
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
  }
  ctx.globalCompositeOperation = "lighter";
  // nodes
  pos.forEach((p, i) => {
    const lit = p.h * en;
    const r0 = 2.2 + lit * 2.6;
    const pul = 0.6 + 0.4 * Math.sin(f * 0.15 + i * 0.7);
    if (lit > 0.3) {
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r0 * 6);
      g.addColorStop(0, `rgba(255,200,110,${0.16 * lit * pul * A})`); g.addColorStop(1, "rgba(255,214,130,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r0 * 6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = lit > 0.5 ? `rgba(255,${230 + 25 * lit},${200 - 60 * lit},${(0.5 + 0.5 * lit) * A})` : `rgba(150,215,255,${(0.35 + 0.3 * (1 - p.d)) * A})`;
    ctx.beginPath(); ctx.arc(p.x, p.y, r0, 0, Math.PI * 2); ctx.fill();
  });
  // branching energy pathways with travelling motes
  const fl = clamp(o.flow ?? o.front);
  C.br.forEach((path, bi) => {
    const n = Math.max(2, Math.floor(path.length * fl));
    ctx.strokeStyle = `rgba(255,190,100,${0.5 * en * A})`; ctx.lineWidth = 2.4 * (0.5 + 0.5 * en);
    ctx.beginPath(); path.slice(0, n).forEach((q, i) => (i ? ctx.lineTo(Zx(q.x), Zy(q.y)) : ctx.moveTo(Zx(q.x), Zy(q.y)))); ctx.stroke();
    ctx.strokeStyle = `rgba(160,240,255,${0.35 * A})`; ctx.lineWidth = 1.2;
    ctx.beginPath(); path.slice(0, n).forEach((q, i) => (i ? ctx.lineTo(Zx(q.x) + 3, Zy(q.y) + 3) : ctx.moveTo(Zx(q.x) + 3, Zy(q.y) + 3))); ctx.stroke();
    const m = Math.round(6 * en);
    for (let k = 0; k < m; k++) {
      const u = ((f * 0.012 * (1 + bi * 0.1) + k / m) % 1) * (n / path.length);
      const q0 = path[Math.min(path.length - 1, Math.floor(u * path.length))];
      const q = { x: Zx(q0.x), y: Zy(q0.y) };
      const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, 9);
      g.addColorStop(0, `rgba(255,250,230,${0.9 * en * A})`); g.addColorStop(1, "rgba(255,200,110,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q.x, q.y, 9, 0, Math.PI * 2); ctx.fill();
    }
  });
  // entry glow
  const g = ctx.createRadialGradient(o.entry.x, o.entry.y, 0, o.entry.x, o.entry.y, 90);
  g.addColorStop(0, `rgba(255,220,150,${0.55 * en * A})`); g.addColorStop(1, "rgba(255,180,80,0)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o.entry.x, o.entry.y, 90, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
};
export const WeaveCanvas: React.FC<{ f: number; weaves: Weave[]; bg?: string }> = ({ f, weaves, bg }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    ctx.clearRect(0, 0, 1080, 1920);
    weaves.forEach((w) => drawWeave(ctx, f, w));
  });
  return <AbsoluteFill style={{ pointerEvents: "none", background: bg }}><canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", width: 1080, height: 1920 }} /></AbsoluteFill>;
};
