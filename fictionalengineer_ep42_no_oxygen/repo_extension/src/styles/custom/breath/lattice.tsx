// ============================================================================================
// Custom style 95 · BIOELECTRIC LATTICE (FictionalEngineer extension of deenukhan/animation-styles)
// An abstract, fictional energy network inside a body silhouette: organically drifting nodes, each wired to its nearest
// neighbours; a few larger hubs pulse like slow hearts. `activation` (0..1) spreads the network on from a core point
// through the graph (breadth-first order), so the light reaches the limbs last. Bright packets travel along live edges
// in blue / cyan / white. `energy` dims it; `o2` draws faint O₂ glyphs around the body (pass 0 to show "none needed").
// It is a story device, not real cellular biology.
// ============================================================================================
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";

const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export type Lattice = { x0: number; y0: number; x1: number; y1: number; activation: number; energy?: number; core?: { u: number; v: number }; n?: number; seed?: number; outline?: number; zoom?: number; zc?: { x: number; y: number } };
// silhouette (front view), normalised: returns a Path2D in region coords
export const bodyPath = (x0: number, y0: number, x1: number, y1: number) => {
  const w = x1 - x0, h = y1 - y0, cx = x0 + w / 2;
  const X = (u: number) => cx + u * w, Y = (v: number) => y0 + v * h;
  const p = new Path2D();
  p.ellipse(X(0), Y(0.075), w * 0.08, h * 0.058, 0, 0, Math.PI * 2);
  const pts: [number, number][] = [[-0.035, 0.13], [-0.2, 0.17], [-0.25, 0.24], [-0.29, 0.42], [-0.31, 0.55], [-0.26, 0.56], [-0.23, 0.43], [-0.19, 0.3], [-0.16, 0.5], [-0.14, 0.75], [-0.13, 0.98], [-0.03, 0.98], [0, 0.56], [0.03, 0.98], [0.13, 0.98], [0.14, 0.75], [0.16, 0.5], [0.19, 0.3], [0.23, 0.43], [0.26, 0.56], [0.31, 0.55], [0.29, 0.42], [0.25, 0.24], [0.2, 0.17], [0.035, 0.13]];
  p.moveTo(X(pts[0][0]), Y(pts[0][1]));
  pts.slice(1).forEach(([u, v]) => p.lineTo(X(u), Y(v)));
  p.closePath();
  return p;
};
type G = { nodes: { x: number; y: number; hub: boolean; ord: number }[]; edges: [number, number][] };
const cache = new Map<string, G>();
const build = (L: Lattice): G => {
  const key = `${L.x0},${L.y0},${L.x1},${L.y1},${L.n},${L.seed}`;
  const hit = cache.get(key); if (hit) return hit;
  const path = bodyPath(L.x0, L.y0, L.x1, L.y1);
  const tc = document.createElement("canvas").getContext("2d")!;
  const nodes: G["nodes"] = [];
  const N = L.n ?? 260, seed = L.seed ?? 1;
  let k = 0;
  while (nodes.length < N && k < N * 40) {
    const x = L.x0 + hash(k * 3 + seed) * (L.x1 - L.x0), y = L.y0 + hash(k * 7 + seed) * (L.y1 - L.y0);
    k++;
    if (!tc.isPointInPath(path, x, y)) continue;
    if (nodes.some((q) => Math.hypot(q.x - x, q.y - y) < (L.x1 - L.x0) * 0.028)) continue;
    nodes.push({ x, y, hub: hash(k * 11 + seed) > 0.93, ord: 0 });
  }
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    const near = nodes.map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) })).filter((q) => q.j !== i).sort((p, q) => p.d - q.d).slice(0, 3);
    near.forEach(({ j }) => { if (!edges.some(([p, q]) => (p === j && q === i) || (p === i && q === j))) edges.push([i, j]); });
  });
  // activation order: BFS from the node nearest the core
  const core = L.core ?? { u: 0, v: 0.3 };
  const cx = L.x0 + (L.x1 - L.x0) * (0.5 + core.u), cy = L.y0 + (L.y1 - L.y0) * core.v;
  let start = 0, best = 1e9;
  nodes.forEach((q, i) => { const d = Math.hypot(q.x - cx, q.y - cy); if (d < best) { best = d; start = i; } });
  const adj: number[][] = nodes.map(() => []);
  edges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
  const dist = nodes.map(() => -1); dist[start] = 0; const qu = [start];
  while (qu.length) { const a = qu.shift()!; adj[a].forEach((b) => { if (dist[b] < 0) { dist[b] = dist[a] + 1; qu.push(b); } }); }
  const mx = Math.max(1, ...dist);
  nodes.forEach((q, i) => (q.ord = dist[i] < 0 ? 1 : dist[i] / mx));
  const g = { nodes, edges };
  cache.set(key, g);
  return g;
};
export const drawLattice = (ctx: CanvasRenderingContext2D, f: number, L: Lattice) => {
  const G = build(L);
  const en = L.energy ?? 1, act = clamp(L.activation);
  const live = (o: number) => clamp((act * 1.1 - o) * 8);
  const z = L.zoom ?? 1, zc = L.zc ?? { x: (L.x0 + L.x1) / 2, y: (L.y0 + L.y1) / 2 };
  const P = (q: { x: number; y: number }, i: number) => ({ x: zc.x + (q.x + Math.sin(f * 0.03 + i * 1.7) * 3 - zc.x) * z, y: zc.y + (q.y + Math.cos(f * 0.025 + i) * 3 - zc.y) * z });
  const pos = G.nodes.map(P);
  ctx.save();
  // silhouette
  ctx.save(); ctx.translate(zc.x, zc.y); ctx.scale(z, z); ctx.translate(-zc.x, -zc.y);
  const bp = bodyPath(L.x0, L.y0, L.x1, L.y1);
  ctx.fillStyle = `rgba(20,60,110,${0.18 * (L.outline ?? 1)})`; ctx.fill(bp);
  ctx.strokeStyle = `rgba(120,210,255,${0.6 * (L.outline ?? 1)})`; ctx.lineWidth = 2.5 / z; ctx.stroke(bp);
  ctx.restore();
  // edges
  G.edges.forEach(([a, b]) => {
    const l = Math.min(live(G.nodes[a].ord), live(G.nodes[b].ord)) * en;
    const p = pos[a], q = pos[b];
    ctx.strokeStyle = l > 0.02 ? `rgba(${Math.round(90 + 100 * l)},${Math.round(200 + 40 * l)},255,${0.12 + 0.5 * l})` : "rgba(70,110,160,0.14)";
    ctx.lineWidth = 1 + 1.4 * l;
    ctx.beginPath(); ctx.moveTo(p.x, p.y);
    const mx = (p.x + q.x) / 2 + (p.y - q.y) * 0.12, my = (p.y + q.y) / 2 + (q.x - p.x) * 0.12;
    ctx.quadraticCurveTo(mx, my, q.x, q.y); ctx.stroke();
  });
  ctx.globalCompositeOperation = "lighter";
  // travelling packets
  G.edges.forEach(([a, b], i) => {
    const l = Math.min(live(G.nodes[a].ord), live(G.nodes[b].ord)) * en;
    if (l < 0.3 || hash(i * 5) > 0.55) return;
    const u = ((f * (0.015 + hash(i) * 0.02) + hash(i * 3)) % 1);
    const p = pos[a], q = pos[b];
    const mx = (p.x + q.x) / 2 + (p.y - q.y) * 0.12, my = (p.y + q.y) / 2 + (q.x - p.x) * 0.12;
    const x = (1 - u) * (1 - u) * p.x + 2 * u * (1 - u) * mx + u * u * q.x, y = (1 - u) * (1 - u) * p.y + 2 * u * (1 - u) * my + u * u * q.y;
    const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
    g.addColorStop(0, `rgba(235,250,255,${0.9 * l})`); g.addColorStop(1, "rgba(120,220,255,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
  });
  // nodes + pulsing hubs
  G.nodes.forEach((n, i) => {
    const l = live(n.ord) * en, p = pos[i];
    const pulse = n.hub ? 0.5 + 0.5 * Math.sin(f * 0.12 + i) : 0.7 + 0.3 * Math.sin(f * 0.2 + i);
    const r = (n.hub ? 6 : 2.6) * (0.6 + 0.4 * l);
    if (l > 0.05) {
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * (n.hub ? 7 : 4));
      g.addColorStop(0, `rgba(140,230,255,${(n.hub ? 0.55 : 0.3) * l * pulse})`); g.addColorStop(1, "rgba(60,160,255,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * (n.hub ? 7 : 4), 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = l > 0.05 ? `rgba(225,250,255,${0.5 + 0.5 * l})` : "rgba(90,130,170,0.5)";
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
  });
  ctx.restore();
};
export const LatticeCanvas: React.FC<{ f: number; l: Lattice[] }> = ({ f, l }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current; const ctx = c?.getContext("2d"); if (!ctx) return;
    ctx.clearRect(0, 0, 1080, 1920);
    l.forEach((q) => drawLattice(ctx, f, q));
  });
  return <AbsoluteFill style={{ pointerEvents: "none" }}><canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", width: 1080, height: 1920 }} /></AbsoluteFill>;
};
