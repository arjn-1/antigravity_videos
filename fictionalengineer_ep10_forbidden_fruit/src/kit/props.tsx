// Garden props shared by all four styles: trees, animals, flowers, birds.
// Each returns a part list so watercolour / glass / clay / print can all draw the same shapes.
import React from "react";
import { Mode, PartsView } from "./chars";
import { blob, rng } from "./common";

type Part = { d: string; c: string; w?: number; detail?: boolean; op?: number };

const PP: Record<Mode, Record<string, string>> = {
  wc: { leaf: "#5f9a4a", leafD: "#3d7438", leafL: "#a6cf6c", trunk: "#7a5232", trunkD: "#5a3a22", gold: "#f2b632", tan: "#c58a4e", cream: "#f4e6c8", wool: "#f6f1e6", dark: "#4a3628", mane: "#b9702e", pink: "#e98aa2", yellow: "#f2c84a", violet: "#9a7ad0", white: "#fffaf0", life: "#7fd0e0", lifeD: "#2f8fa8", red: "#d8442f" },
  glass: { leaf: "#1f8a57", leafD: "#14704f", leafL: "#3aa86a", trunk: "#7a3e1c", trunkD: "#5a2a14", gold: "#f4b63a", tan: "#e0903a", cream: "#fff2c4", wool: "#fff6d8", dark: "#3a2236", mane: "#c8641c", pink: "#e0507a", yellow: "#f8cf5f", violet: "#6b3bb0", white: "#fff6d8", life: "#3987e4", lifeD: "#1d4fb8", red: "#c1252e" },
  clay: { leaf: "#5daa4a", leafD: "#3f8a3a", leafL: "#9ccf5c", trunk: "#8a5a32", trunkD: "#6a4222", gold: "#f2c23a", tan: "#d49a5a", cream: "#f5e8c8", wool: "#fbf6ea", dark: "#4a3628", mane: "#c8782e", pink: "#f08aa8", yellow: "#f6d24a", violet: "#a684e0", white: "#fbf6ea", life: "#8ad8e8", lifeD: "#3aa0b8", red: "#d8382f" },
  uki: { leaf: "#4f6e55", leafD: "#2f4a3c", leafL: "#8aa878", trunk: "#5a4030", trunkD: "#3a2a20", gold: "#d7ad63", tan: "#b9824a", cream: "#efe2c5", wool: "#efe2c5", dark: "#1d1a17", mane: "#b9824a", pink: "#e7a79a", yellow: "#d7ad63", violet: "#7a6a9a", white: "#efe2c5", life: "#8fa8b4", lifeD: "#20406b", red: "#c6452c" },
};
export const ppal = (m: Mode) => PP[m];

export type TreeKind = "eden" | "forbidden" | "life" | "pine";
export function treeParts(kind: TreeKind, seed: number, m: Mode): Part[] {
  const C = PP[m];
  const r = rng(seed);
  const parts: Part[] = [];
  if (kind === "pine") {
    parts.push({ d: "M-14,0 C-10,-120 -30,-220 10,-330 C20,-360 40,-380 60,-400 L70,-392 C40,-360 30,-300 22,-220 C16,-140 18,-60 18,0 Z", c: C.trunk });
    const tiers = [[60, -400, 150], [-20, -320, 130], [80, -250, 120], [-60, -200, 110]];
    tiers.forEach(([x, y, w], i) => parts.push({ d: `M${x - w},${y} Q${x - w * 0.6},${y - 56} ${x},${y - 60} Q${x + w * 0.6},${y - 56} ${x + w},${y} Q${x},${y + 18} ${x - w},${y} Z`, c: i % 2 ? C.leafD : C.leaf }));
    return parts;
  }
  const twist = kind === "forbidden" ? 1 : 0.35;
  const hgt = kind === "life" ? 560 : 440;
  parts.push({
    d: `M-46,0 C-30,${-hgt * 0.25} ${-40 - 30 * twist},${-hgt * 0.5} ${-16 - 20 * twist},${-hgt * 0.72} L${16 + 20 * twist},${-hgt * 0.72} C${34 + 30 * twist},${-hgt * 0.5} 28,${-hgt * 0.25} 46,0 Z`,
    c: C.trunk,
  });
  // Branches
  parts.push({ d: `M-10,${-hgt * 0.62} C-60,${-hgt * 0.72} -110,${-hgt * 0.76} -150,${-hgt * 0.86}`, c: C.trunkD, w: 18 });
  parts.push({ d: `M10,${-hgt * 0.6} C60,${-hgt * 0.7} 120,${-hgt * 0.72} 160,${-hgt * 0.82}`, c: C.trunkD, w: 18 });
  const cy = -hgt * 0.9, R = kind === "life" ? 230 : 250;
  const lobes: [number, number, number][] = kind === "life"
    ? [[0, -40, 1], [-140, 40, 0.8], [140, 40, 0.8], [-80, -150, 0.8], [80, -150, 0.8], [0, 90, 0.75]]
    : [[0, -30, 1], [-170, 40, 0.75], [170, 40, 0.75], [-100, -120, 0.8], [100, -120, 0.8], [-60, 80, 0.7], [70, 90, 0.7]];
  const cols = kind === "life" ? [C.lifeD, C.life, C.leaf] : kind === "forbidden" ? [C.leafD, C.leaf, C.leafD] : [C.leaf, C.leafD, C.leafL];
  lobes.forEach(([x, y, k], i) => parts.push({ d: blob(x, cy + y, R * 0.62 * k, R * 0.5 * k, seed * 7 + i, 10, 0.16), c: cols[i % 3] }));
  // Highlights / blossoms
  for (let i = 0; i < (kind === "life" ? 16 : 7); i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * R * 0.85;
    const x = Math.cos(a) * d * 1.15, y = cy + Math.sin(a) * d * 0.7;
    const rr = kind === "life" ? 9 + r() * 6 : 26 + r() * 22;
    parts.push({ d: `M${x - rr},${y} a${rr},${rr * 0.8} 0 1,0 ${rr * 2},0 a${rr},${rr * 0.8} 0 1,0 ${-rr * 2},0 Z`, c: kind === "life" ? C.white : C.leafL, op: kind === "life" ? 0.95 : 0.7, detail: true });
  }
  return parts;
}

export function deerParts(m: Mode, step = 0, headDown = 0): Part[] {
  const C = PP[m];
  const g = Math.sin(step) * 8;
  const hd = headDown * 60;
  return [
    ...[[-46, -g], [-30, g], [40, g], [54, -g]].map(([x, s]) => ({ d: `M${x},-100 L${x + s},-50 L${x + s * 1.4},0`, c: C.tan, w: 11 } as Part)),
    { d: "M-70,-122 C-60,-150 50,-156 74,-128 C86,-100 50,-86 0,-86 C-50,-86 -82,-96 -70,-122 Z", c: C.tan },
    { d: "M-50,-98 C-20,-90 30,-90 58,-100", c: C.cream, w: 10, op: 0.8 },
    { d: `M52,-130 C64,${-170 + hd * 0.5} 74,${-196 + hd} 84,${-206 + hd}`, c: C.tan, w: 26 },
    { d: `M70,${-226 + hd} C90,${-232 + hd} 118,${-214 + hd} 122,${-200 + hd} C112,${-190 + hd} 88,${-188 + hd} 74,${-196 + hd} Z`, c: C.tan },
    { d: `M74,${-224 + hd} L60,${-246 + hd} M78,${-226 + hd} L88,${-250 + hd}`, c: C.dark, w: 5 },
    { d: `M97,${-213 + hd} a4,4 0 1,0 8,0 a4,4 0 1,0 -8,0`, c: C.dark, detail: true },
    { d: "M-72,-126 q-14,-6 -12,-18", c: C.cream, w: 9 },
    ...[[-30, -124], [0, -130], [28, -126], [-14, -112], [16, -112]].map(([x, y]) => ({ d: `M${x - 5},${y} a5,4 0 1,0 10,0 a5,4 0 1,0 -10,0`, c: C.cream, op: 0.85 } as Part)),
  ];
}
export function rabbitParts(m: Mode, hop = 0): Part[] {
  const C = PP[m];
  const y = -Math.max(0, Math.sin(hop)) * 26;
  return [
    { d: `M-40,${y - 10} C-50,${y - 60} 20,${y - 74} 34,${y - 36} C40,${y - 14} 20,${y} -10,${y} C-30,${y} -36,${y - 4} -40,${y - 10} Z`, c: C.cream },
    { d: `M22,${y - 52} a22,20 0 1,0 44,0 a22,20 0 1,0 -44,0 Z`, c: C.cream },
    { d: `M34,${y - 66} C28,${y - 110} 40,${y - 118} 46,${y - 70} M48,${y - 66} C50,${y - 108} 64,${y - 112} 58,${y - 66}`, c: C.cream, w: 12 },
    { d: `M-50,${y - 28} a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0 Z`, c: C.white },
    { d: `M52,${y - 56} a3.5,3.5 0 1,0 7,0 a3.5,3.5 0 1,0 -7,0`, c: C.dark, detail: true },
  ];
}
export function lambParts(m: Mode, step = 0): Part[] {
  const C = PP[m];
  const g = Math.sin(step) * 5;
  const wool = [[-40, -70, 30], [-10, -82, 32], [22, -76, 30], [40, -60, 26], [-46, -48, 26], [-8, -50, 34], [26, -48, 28]];
  return [
    ...[[-34, g], [-16, -g], [18, g], [34, -g]].map(([x, s]) => ({ d: `M${x},-40 L${x + s},0`, c: C.dark, w: 9 } as Part)),
    { d: blob(-4, -64, 66, 40, 77, 14, 0.12), c: C.wool },
    ...wool.slice(0, 4).map(([x, y, r]) => ({ d: `M${x - r * 0.5},${y} q${r * 0.5},${-r * 0.5} ${r},0`, c: C.cream, w: 3, detail: true, op: 0.7 } as Part)),
    { d: "M54,-92 C74,-96 88,-80 84,-64 C80,-50 62,-50 54,-60 C46,-70 44,-88 54,-92 Z", c: C.dark },
    { d: "M50,-86 q-16,-4 -18,6", c: C.dark, w: 9 },
    { d: "M70,-78 a3.5,3.5 0 1,0 7,0 a3.5,3.5 0 1,0 -7,0", c: C.white, detail: true },
  ];
}
export function lionParts(m: Mode, breathe = 0): Part[] {
  const C = PP[m];
  const b = Math.sin(breathe) * 3;
  return [
    { d: `M-120,-6 C-130,${-60 - b} -40,${-80 - b} 40,${-70 - b} C80,-64 90,-30 80,-6 Z`, c: C.tan },
    { d: "M-120,-20 C-160,-20 -170,-50 -150,-60", c: C.tan, w: 10 },
    { d: "M-166,-66 a10,12 0 1,0 20,0 a10,12 0 1,0 -20,0", c: C.mane },
    { d: blob(84, -78, 62, 58, 31, 12, 0.14), c: C.mane },
    { d: "M84,-118 C112,-118 124,-92 120,-72 C116,-52 100,-40 84,-40 C66,-40 50,-54 48,-74 C46,-96 60,-118 84,-118 Z", c: C.tan },
    { d: "M70,-84 q6,-6 12,0 M96,-84 q6,-6 12,0", c: C.dark, w: 4, detail: true },
    { d: "M84,-66 l-6,-6 h12 Z M84,-66 q-8,10 -14,6 M84,-66 q8,10 14,6", c: C.dark, w: 3.5, detail: true },
    { d: "M20,-6 C10,-20 40,-22 60,-6 Z", c: C.tan, op: 0.9 },
  ];
}
export function flowerParts(m: Mode, x: number, y: number, s: number, col: "pink" | "yellow" | "violet" | "white", sway = 0): Part[] {
  const C = PP[m];
  const tx = x + sway * 8 * s, ty = y - 60 * s;
  const pr = 12 * s;
  return [
    { d: `M${x},${y} Q${x + sway * 4 * s},${y - 30 * s} ${tx},${ty}`, c: C.leafD, w: 4 * s },
    { d: `M${x},${y - 18 * s} q${14 * s},${-14 * s} ${22 * s},${-4 * s} q${-10 * s},${8 * s} ${-22 * s},${4 * s} Z`, c: C.leaf },
    { d: [0, 72, 144, 216, 288].map((a) => { const px = tx + Math.cos((a * Math.PI) / 180) * pr, py = ty + Math.sin((a * Math.PI) / 180) * pr; return `M${px - pr},${py} a${pr},${pr * 0.85} 0 1,0 ${2 * pr},0 a${pr},${pr * 0.85} 0 1,0 ${-2 * pr},0`; }).join(" "), c: C[col] },
    { d: `M${tx - 6 * s},${ty} a${6 * s},${6 * s} 0 1,0 ${12 * s},0 a${6 * s},${6 * s} 0 1,0 ${-12 * s},0`, c: col === "yellow" ? C.red : C.gold },
  ];
}
export const birdD = (flap: number) => `M-34,0 Q-18,${-22 * flap} 0,0 Q18,${-22 * flap} 34,0`;

// Convenience: draw a part list in a mode at a transform.
export const Prop: React.FC<{ parts: Part[]; mode: Mode; x?: number; y?: number; s?: number; flip?: boolean; filter?: string; opacity?: number }> = ({
  parts, mode, x = 0, y = 0, s = 1, flip, filter, opacity,
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} filter={filter} opacity={opacity}
    style={mode === "wc" ? { mixBlendMode: "multiply" } : undefined}>
    <PartsView parts={parts} mode={mode} />
  </g>
);
