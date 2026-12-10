// Ep.30 brain kit (vertical 1080x1920). A side-view human brain (facing left: frontal lobe at left) with real
// regions that can be activated INDIVIDUALLY (never the whole brain at max), gyri/sulci strokes, cerebellum and
// brainstem, plus pathways between regions along which signal pulses travel. Also a generic NeuralWeb, a HUD label,
// and the MythCard (misconception vs reality).
import React from "react";
import { rng, clamp } from "../kit/common";

export type Region = "frontal" | "prefrontal" | "motor" | "parietal" | "temporal" | "occipital" | "hippocampus" | "cerebellum";
/** Region centres/radii in brain-local units (brain spans roughly x −420..420, y −300..300). */
export const REGIONS: Record<Region, { x: number; y: number; rx: number; ry: number; c: string; label: string }> = {
  prefrontal: { x: -330, y: -40, rx: 120, ry: 140, c: "#ffcf5a", label: "PREFRONTAL · PLANNING" },
  frontal: { x: -170, y: -170, rx: 160, ry: 120, c: "#ffb84a", label: "FRONTAL · ATTENTION" },
  motor: { x: -10, y: -230, rx: 70, ry: 90, c: "#ff8a5a", label: "MOTOR" },
  parietal: { x: 170, y: -180, rx: 150, ry: 110, c: "#7fe0ff", label: "PARIETAL · SPATIAL" },
  temporal: { x: -60, y: 110, rx: 190, ry: 80, c: "#9a8aff", label: "TEMPORAL · LANGUAGE" },
  hippocampus: { x: 20, y: 70, rx: 70, ry: 34, c: "#ff7ad8", label: "HIPPOCAMPUS · MEMORY" },
  occipital: { x: 340, y: -20, rx: 100, ry: 130, c: "#5affb0", label: "OCCIPITAL · VISION" },
  cerebellum: { x: 280, y: 210, rx: 130, ry: 70, c: "#6ac8ff", label: "CEREBELLUM" },
};

const OUTLINE = "M-410,-20 C-420,-170 -300,-300 -120,-310 C40,-320 250,-290 360,-180 C430,-110 440,10 400,90 C370,140 300,150 250,140 C200,170 120,175 60,160 C-20,190 -140,200 -230,170 C-330,150 -400,100 -410,-20 Z";
const CEREB = "M180,150 C220,130 340,120 400,160 C430,200 400,260 330,275 C260,285 190,255 175,215 Z";
const STEM = "M120,165 C150,210 160,270 150,330 L100,330 C105,270 95,210 80,170 Z";

export const BrainDefs: React.FC = () => (
  <>
    <radialGradient id="b-tissue" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#f2c8c0" /><stop offset="0.6" stopColor="#d89a94" /><stop offset="1" stopColor="#a86a6a" /></radialGradient>
    <radialGradient id="b-holo" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#3a5a8a" stopOpacity={0.55} /><stop offset="1" stopColor="#0a1a3a" stopOpacity={0.35} /></radialGradient>
    <radialGradient id="b-act" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity={0.85} /><stop offset="0.5" stopColor="#fff" stopOpacity={0.35} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
    <clipPath id="b-clip"><path d={OUTLINE} /></clipPath>
  </>
);

const GYRI = (() => {
  const r = rng(30); const out: string[] = [];
  for (let i = 0; i < 26; i++) {
    let x = -380 + r() * 740, y = -270 + r() * 400; let d = `M${x.toFixed(0)},${y.toFixed(0)}`;
    for (let k = 0; k < 4; k++) { const nx = x + (r() - 0.4) * 120, ny = y + (r() - 0.5) * 90; d += ` Q${(x + (r() - 0.5) * 60).toFixed(0)},${(y + (r() - 0.5) * 60).toFixed(0)} ${nx.toFixed(0)},${ny.toFixed(0)}`; x = nx; y = ny; }
    out.push(d);
  }
  return out;
})();

/** Pathways between regions (pairs). */
export const PATHS: [Region, Region][] = [["occipital", "parietal"], ["parietal", "frontal"], ["frontal", "prefrontal"], ["temporal", "hippocampus"], ["hippocampus", "prefrontal"], ["occipital", "temporal"], ["motor", "cerebellum"], ["parietal", "motor"], ["temporal", "frontal"]];

/**
 * The brain at (x,y), scale s. act = per-region activation 0..1 (keep most low; only task regions high).
 * paths = which PATHS indices carry pulses (strength 0..1). holo = 0 (realistic tissue) .. 1 (scientific hologram).
 * labels = show region labels for active (>0.5) regions.
 */
export const Brain: React.FC<{ x: number; y: number; s?: number; f: number; act?: Partial<Record<Region, number>>; paths?: number[]; pathK?: number; holo?: number; labels?: boolean; rot?: number }> = ({ x, y, s = 1, f, act = {}, paths = [], pathK = 1, holo = 0, labels = false, rot = 0 }) => {
  const R = (n: Region) => REGIONS[n];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={STEM} fill={holo > 0.5 ? "#2a4a7a" : "#c88a84"} opacity={0.9} />
      <path d={CEREB} fill={holo > 0.5 ? "#2a4a7a" : "#c8847e"} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${200 + i * 10},${150 + i * 2} Q${290},${170 + i * 12} ${395 - i * 4},${170 + i * 10}`} stroke={holo > 0.5 ? "#6aa8ff" : "#8a5450"} strokeWidth={2} fill="none" opacity={0.6} />)}
      <path d={OUTLINE} fill={holo > 0.5 ? "url(#b-holo)" : "url(#b-tissue)"} stroke={holo > 0.5 ? "#7fc8ff" : "#8a5450"} strokeWidth={3} />
      <g clipPath="url(#b-clip)">
        {GYRI.map((d, i) => <path key={i} d={d} stroke={holo > 0.5 ? "#5a8ad8" : "#9a5e58"} strokeWidth={holo > 0.5 ? 2 : 4} fill="none" opacity={holo > 0.5 ? 0.6 : 0.55} strokeLinecap="round" />)}
        {/* central & lateral sulci */}
        <path d="M-40,-300 C-30,-200 -60,-120 -40,-40" stroke={holo > 0.5 ? "#9fd8ff" : "#7a4440"} strokeWidth={5} fill="none" />
        <path d="M-300,60 C-180,20 -40,30 120,-20" stroke={holo > 0.5 ? "#9fd8ff" : "#7a4440"} strokeWidth={5} fill="none" />
        {(Object.keys(REGIONS) as Region[]).map((n) => {
          const a = clamp(act[n] ?? 0); if (a <= 0.02) return null;
          const g = R(n), pulse = 0.85 + 0.15 * Math.sin(f * 0.2 + g.x);
          return <g key={n} style={{ mixBlendMode: "screen" }}><ellipse cx={g.x} cy={g.y} rx={g.rx} ry={g.ry} fill={g.c} opacity={0.42 * a * pulse} /><ellipse cx={g.x} cy={g.y} rx={g.rx * 0.6} ry={g.ry * 0.6} fill="url(#b-act)" opacity={0.6 * a * pulse} /></g>;
        })}
      </g>
      {/* pathways with travelling pulses */}
      {paths.map((pi) => {
        const [a, b] = PATHS[pi], A = R(a), B = R(b);
        const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2 - 80;
        const d = `M${A.x},${A.y} Q${mx},${my} ${B.x},${B.y}`;
        return (
          <g key={pi} opacity={clamp(pathK)} style={{ mixBlendMode: "screen" }}>
            <path d={d} stroke="#bfe8ff" strokeWidth={4} fill="none" opacity={0.35} />
            {[0, 0.33, 0.66].map((o, k) => { const u = ((f * 0.03 + o + pi * 0.17) % 1); const px = (1 - u) * (1 - u) * A.x + 2 * (1 - u) * u * mx + u * u * B.x, py = (1 - u) * (1 - u) * A.y + 2 * (1 - u) * u * my + u * u * B.y; return <g key={k}><circle cx={px} cy={py} r={16} fill="#ffe8a0" opacity={0.35} /><circle cx={px} cy={py} r={7} fill="#fff" /></g>; })}
          </g>
        );
      })}
      {labels ? (Object.keys(REGIONS) as Region[]).map((n) => {
        const a = act[n] ?? 0; if (a < 0.5) return null; const g = R(n);
        return <g key={`l${n}`} opacity={clamp((a - 0.5) * 2)}><text x={g.x} y={g.y - g.ry - 14} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26 / Math.max(0.5, s)} fill={g.c} stroke="#000" strokeOpacity={0.6} strokeWidth={5 / Math.max(0.5, s)} paintOrder="stroke">{g.label}</text></g>;
      }) : null}
    </g>
  );
};

/** Generic neural web: nodes + branching links with pulses; organised = 0 (chaotic) .. 1 (orderly layers). */
export const NeuralWeb: React.FC<{ x: number; y: number; w: number; h: number; f: number; n?: number; organised?: number; k?: number; seed?: number; hot?: number }> = ({ x, y, w, h, f, n = 40, organised = 1, k = 1, seed = 3, hot = 0 }) => {
  if (k <= 0) return null;
  const r = rng(seed);
  const pts = Array.from({ length: n }).map((_, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const ox = x + (col + 0.5) * (w / 6), oy = y + (row + 0.5) * (h / Math.ceil(n / 6));
    const rx = x + r() * w, ry = y + r() * h;
    const jitter = (1 - organised) * 30 * Math.sin(f * 0.3 + i);
    return [rx + (ox - rx) * organised + jitter, ry + (oy - ry) * organised - jitter] as [number, number];
  });
  const links: [number, number][] = [];
  pts.forEach((_, i) => { const j = (i + 1 + Math.floor(r() * 7)) % n; links.push([i, j]); if (r() < 0.5) links.push([i, (i + 6) % n]); });
  const c = hot > 0.5 ? "#ff7a5a" : "#8fd0ff";
  return (
    <g opacity={clamp(k)} style={{ mixBlendMode: "screen" }}>
      {links.map(([a, b], i) => <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={c} strokeWidth={1.5} opacity={0.3} />)}
      {links.map(([a, b], i) => { const u = (f * 0.04 + i * 0.13) % 1; return i % 2 ? <circle key={`p${i}`} cx={pts[a][0] + (pts[b][0] - pts[a][0]) * u} cy={pts[a][1] + (pts[b][1] - pts[a][1]) * u} r={3.5} fill="#ffe8a0" /> : null; })}
      {pts.map((p, i) => <circle key={`n${i}`} cx={p[0]} cy={p[1]} r={5 + 2 * Math.sin(f * 0.15 + i)} fill={c} />)}
    </g>
  );
};

/** HUD label like "COGNITIVE POTENTIAL: UNLOCKED". */
export const HudLabel: React.FC<{ x: number; y: number; text: string; k: number; c?: string; size?: number }> = ({ x, y, text, k, c = "#7fe8ff", size = 34 }) => {
  if (k <= 0) return null;
  const shown = text.slice(0, Math.ceil(text.length * clamp(k * 1.5)));
  const w = text.length * size * 0.74 + 60;
  return (
    <g opacity={clamp(k * 2)} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-size * 1.1} width={w} height={size * 1.9} rx={12} fill="rgba(4,10,20,0.7)" stroke={c} strokeWidth={2.5} />
      <text x={0} y={size * 0.3} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={size} letterSpacing={3} fill={c}>{shown}</text>
    </g>
  );
};

/** MISCONCEPTION vs REALITY card. */
export const MythCard: React.FC<{ x: number; y: number; k: number; strike: number }> = ({ x, y, k, strike }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-500} y={-150} width={1000} height={300} rx={22} fill="rgba(6,10,18,0.82)" stroke="#cfe0f0" strokeWidth={2} />
      <text x={0} y={-95} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={24} letterSpacing={5} fill="#ff7a6a">MISCONCEPTION</text>
      <text x={0} y={-45} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={36} fill="#fff">"WE ONLY USE 10% OF OUR BRAINS."</text>
      {strike > 0 ? <line x1={-380} y1={-58} x2={-380 + 760 * clamp(strike)} y2={-58} stroke="#ff4a3a" strokeWidth={8} /> : null}
      <text x={0} y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={24} letterSpacing={5} fill="#5affb0" opacity={clamp(strike)}>REALITY</text>
      <text x={0} y={92} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={31} fill="#fff" opacity={clamp(strike)}>DIFFERENT BRAIN NETWORKS WORK TOGETHER.</text>
    </g>
  );
};
