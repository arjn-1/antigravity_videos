// Ep.16 map kit — stylised period maps of British India c.1895 and a WWI world map.
// All geography is APPROXIMATE (hand-placed lon/lat points), drawn as a vintage, clearly stylised map.
// Local map box: lon 60–98 / lat 5–37 → 1000 × 906 units (equirectangular, cos-corrected), see proj().
// <IndiaMap x y s>: (x, y) is the CENTRE of the map box, s the scale (1 → 1000 px wide).
import React from "react";
import { D, SERIF, SANS, MONO } from "./palette";

// ------------------------------------------------------------------ projection
export const BOX = { w: 1000, h: 906 };
const KX = 1000 / 38, KY = KX / 0.93;
export const proj = (lon: number, lat: number) => ({ x: (lon - 60) * KX, y: (37 - lat) * KY });
type LL = [number, number];
const pathOf = (pts: LL[], close = true) =>
  pts.map(([lo, la], i) => { const p = proj(lo, la); return `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(" ") + (close ? " Z" : "");
const smoothOf = (pts: LL[]) => {
  const P = pts.map(([lo, la]) => proj(lo, la));
  let d = `M${P[0].x.toFixed(1)},${P[0].y.toFixed(1)}`;
  for (let i = 1; i < P.length - 1; i++) {
    const m = { x: (P[i].x + P[i + 1].x) / 2, y: (P[i].y + P[i + 1].y) / 2 };
    d += ` Q${P[i].x.toFixed(1)},${P[i].y.toFixed(1)} ${m.x.toFixed(1)},${m.y.toFixed(1)}`;
  }
  const L = P[P.length - 1];
  return d + ` L${L.x.toFixed(1)},${L.y.toFixed(1)}`;
};

// ------------------------------------------------------------------ outline (clockwise from the Makran coast)
const INDIA_PTS: LL[] = [
  // Makran / Sind coast
  [61.6, 25.2], [62.5, 25.25], [63.5, 25.3], [64.5, 25.2], [65.5, 25.4], [66.3, 25.5], [66.7, 25.0], [67.0, 24.8], [67.3, 24.4], [67.5, 24.0], [67.9, 23.8], [68.3, 23.55], [68.7, 23.35],
  // Kutch + Gulf of Kutch
  [68.65, 23.0], [69.0, 22.8], [69.6, 22.75], [70.2, 22.95], [70.45, 22.85], [70.05, 22.5], [69.6, 22.45], [69.1, 22.35],
  // Kathiawar
  [68.95, 22.2], [69.1, 21.85], [69.6, 21.5], [70.1, 21.1], [70.6, 20.85], [71.0, 20.75], [71.5, 20.85], [72.0, 21.15], [72.15, 21.6],
  // Gulf of Khambhat
  [72.3, 22.05], [72.55, 22.3], [72.7, 21.9], [72.65, 21.5], [72.8, 21.05],
  // Konkan
  [72.85, 20.45], [72.75, 19.75], [72.85, 19.05], [73.0, 18.5], [73.15, 17.8], [73.3, 17.0], [73.45, 16.3], [73.7, 15.6], [73.95, 15.0], [74.25, 14.4], [74.45, 13.8],
  // Malabar
  [74.7, 13.2], [74.85, 12.8], [75.1, 12.2], [75.4, 11.8], [75.75, 11.25], [76.0, 10.6], [76.2, 10.0], [76.35, 9.4], [76.6, 8.85], [77.0, 8.4], [77.55, 8.08],
  // Gulf of Mannar → Coromandel
  [78.1, 8.5], [78.2, 8.9], [78.6, 9.25], [79.2, 9.3], [78.95, 9.6], [79.3, 10.3], [79.85, 10.75], [79.85, 11.5], [79.95, 12.1], [80.25, 13.0], [80.3, 13.8], [80.15, 14.5], [80.1, 15.2], [80.45, 15.75], [80.9, 15.75],
  // Krishna / Godavari deltas → Northern Circars
  [81.3, 16.3], [81.75, 16.3], [82.3, 16.6], [82.4, 17.0], [82.95, 17.45], [83.4, 17.75], [84.1, 18.3], [84.8, 19.15], [85.4, 19.65], [86.0, 19.85],
  // Orissa → Bengal delta
  [86.55, 20.25], [87.0, 20.75], [86.95, 21.4], [87.6, 21.65], [88.1, 21.6], [88.6, 21.6], [89.15, 21.75], [89.7, 21.85], [90.25, 21.95], [90.6, 22.35], [91.0, 22.65], [91.45, 22.6], [91.8, 22.3], [91.95, 21.7], [92.3, 20.7],
  // Arakan / Burma border (Burma left out)
  [92.65, 21.5], [93.15, 22.5], [93.35, 23.4], [93.55, 24.2], [94.15, 24.9], [94.6, 25.8], [95.1, 26.6], [95.8, 27.0], [96.6, 27.4], [97.3, 28.2],
  // Assam Himalaya, south of Bhutan, Sikkim
  [96.4, 28.5], [95.4, 28.2], [94.5, 28.5], [93.5, 27.95], [92.5, 27.8], [92.05, 26.9], [91.0, 26.8], [90.0, 26.8], [89.1, 26.85], [88.8, 27.3], [88.6, 28.0], [88.1, 27.85],
  // Nepal border
  [88.05, 26.5], [87.0, 26.4], [86.0, 26.6], [85.0, 26.85], [84.1, 27.4], [83.3, 27.35], [82.4, 27.6], [81.4, 28.2], [80.5, 28.7], [80.1, 29.5],
  // Kumaon → Ladakh → Karakoram
  [80.3, 30.2], [79.5, 30.9], [78.8, 31.3], [78.75, 32.0], [78.4, 32.6], [79.4, 33.0], [79.5, 34.4], [78.0, 35.5], [77.0, 35.8], [75.9, 36.6], [74.8, 37.0], [73.7, 36.9], [72.5, 36.6],
  // NW Frontier (Chitral, Khyber, Waziristan) → Baluchistan
  [71.5, 36.3], [71.1, 35.4], [71.6, 34.8], [71.0, 34.05], [70.0, 34.0], [69.9, 33.3], [70.2, 32.5], [69.4, 31.75], [68.5, 31.6], [67.5, 31.3], [66.8, 30.9], [66.3, 29.9], [65.0, 29.5], [64.0, 29.45], [62.5, 29.4], [61.0, 29.6],
  // Persian border
  [61.7, 28.5], [62.7, 28.2], [62.8, 27.3], [63.3, 26.7], [62.3, 26.4], [61.8, 25.8],
];
const LANKA_PTS: LL[] = [[79.85, 9.8], [80.25, 9.8], [80.9, 8.9], [81.3, 8.4], [81.8, 7.4], [81.9, 6.8], [81.5, 6.2], [80.6, 5.92], [80.1, 6.2], [79.85, 6.9], [79.8, 7.8], [79.9, 8.6], [80.0, 9.3]];
export const INDIA_PATH = pathOf(INDIA_PTS);
export const LANKA_PATH = pathOf(LANKA_PTS);

// ------------------------------------------------------------------ places
export const CITIES: Record<string, LL> = {
  Delhi: [77.21, 28.61], Bombay: [72.88, 19.07], Calcutta: [88.36, 22.57], Madras: [80.27, 13.08], Lahore: [74.35, 31.55],
  Karachi: [67.0, 24.86], Lucknow: [80.95, 26.85], Allahabad: [81.85, 25.44], Nagpur: [79.09, 21.15], Hyderabad: [78.48, 17.39],
  Bangalore: [77.59, 12.97], Dacca: [90.41, 23.81], Poona: [73.86, 18.52], Ahmedabad: [72.57, 23.02], Simla: [77.17, 31.1],
  // junctions used by the railway lines
  Peshawar: [71.58, 34.01], Jubbulpore: [79.94, 23.18], Agra: [78.0, 27.18], Ajmer: [74.64, 26.45], Raichur: [77.36, 16.2],
  Bhusawal: [75.78, 21.04], Multan: [71.47, 30.2], Cawnpore: [80.33, 26.45], Patna: [85.14, 25.6], Baroda: [73.18, 22.3], Wadi: [76.98, 17.05],
};
export const cityXY = (k: string) => { const [lo, la] = CITIES[k]; return proj(lo, la); };
export const MAJOR = ["Delhi", "Bombay", "Calcutta", "Madras", "Lahore", "Karachi", "Lucknow", "Nagpur", "Hyderabad", "Bangalore", "Dacca", "Poona", "Ahmedabad", "Simla", "Allahabad"];

type Prov = { name: string; label: LL; pts: LL[][]; princely?: boolean };
export const PROVINCES: Record<string, Prov> = {
  punjab: { name: "PUNJAB", label: [72.2, 29.9], pts: [[[70.5, 33.8], [72.0, 34.3], [74.5, 34.0], [75.8, 32.6], [77.0, 32.5], [77.8, 30.5], [77.3, 28.4], [75.0, 28.9], [73.0, 29.0], [71.5, 28.6], [70.0, 29.5], [70.3, 31.5]]] },
  nwp: { name: "N.-W. PROVINCES & OUDH", label: [80.4, 27.4], pts: [[[77.2, 30.4], [78.8, 31.1], [80.2, 29.9], [81.0, 28.6], [82.4, 27.6], [84.0, 27.3], [84.4, 25.8], [83.3, 24.6], [82.5, 24.3], [80.5, 24.9], [79.0, 25.3], [77.8, 26.2], [77.3, 27.5], [77.6, 29.0]]] },
  bengal: { name: "BENGAL", label: [86.2, 23.9], pts: [[[84.0, 27.3], [86.0, 26.6], [88.05, 26.5], [89.8, 26.5], [90.8, 25.2], [92.2, 25.0], [92.4, 21.2], [91.0, 22.65], [89.0, 21.75], [87.6, 21.65], [86.8, 20.4], [85.4, 19.65], [84.6, 20.2], [83.8, 21.3], [83.6, 22.6], [83.2, 24.0], [84.4, 25.5]]] },
  assam: { name: "ASSAM", label: [93.0, 26.3], pts: [[[89.8, 26.5], [92.05, 26.9], [93.5, 27.95], [95.4, 28.2], [96.6, 27.4], [95.1, 26.6], [94.6, 25.8], [94.1, 24.9], [93.5, 24.1], [92.2, 25.0], [90.8, 25.2]]] },
  bombay: { name: "BOMBAY PRESIDENCY", label: [74.6, 17.6], pts: [
    [[66.6, 25.4], [67.4, 27.6], [68.4, 28.6], [69.6, 28.5], [70.9, 27.7], [70.6, 25.8], [69.4, 24.3], [68.7, 23.4], [67.4, 24.1]],
    [[72.3, 23.6], [73.6, 23.0], [74.4, 21.6], [76.0, 21.3], [76.6, 20.3], [76.0, 18.8], [75.6, 17.2], [75.6, 15.6], [74.9, 14.6], [74.3, 14.5], [73.6, 15.7], [73.2, 17.4], [72.85, 19.05], [72.8, 20.6], [72.6, 21.8]],
  ] },
  madras: { name: "MADRAS PRESIDENCY", label: [79.4, 14.6], pts: [[[74.8, 13.6], [75.9, 14.8], [77.0, 15.3], [77.6, 16.4], [79.6, 16.9], [81.0, 17.6], [82.3, 18.6], [84.0, 19.7], [85.2, 19.6], [83.4, 17.75], [81.3, 16.3], [80.1, 15.2], [80.25, 13.0], [79.85, 10.75], [78.6, 9.25], [77.55, 8.08], [77.1, 9.6], [77.0, 11.0], [77.9, 11.9], [77.4, 12.9], [76.4, 11.6], [75.6, 12.0]]] },
  cp: { name: "CENTRAL PROVINCES", label: [80.0, 21.6], pts: [[[76.2, 21.6], [77.8, 22.6], [78.6, 23.6], [80.0, 24.0], [81.4, 23.8], [82.6, 23.4], [83.6, 22.4], [83.2, 20.6], [82.2, 19.0], [81.0, 18.2], [80.0, 19.0], [78.6, 19.8], [77.2, 20.8]]] },
  // princely states (hatched)
  hyderabad: { name: "HYDERABAD", label: [77.9, 17.9], princely: true, pts: [[[76.0, 19.9], [77.8, 19.9], [79.3, 19.4], [80.3, 18.2], [80.4, 17.0], [79.0, 16.6], [77.6, 16.2], [77.0, 15.8], [76.4, 16.8], [75.8, 18.4]]] },
  mysore: { name: "MYSORE", label: [76.6, 13.4], princely: true, pts: [[[75.5, 14.4], [76.9, 14.5], [77.9, 13.8], [78.4, 12.8], [77.7, 11.8], [76.6, 11.7], [75.7, 12.4], [75.4, 13.4]]] },
  rajputana: { name: "RAJPUTANA", label: [73.6, 26.6], princely: true, pts: [[[69.6, 26.1], [70.4, 28.1], [72.2, 29.3], [73.6, 30.0], [75.0, 29.1], [76.4, 28.4], [77.3, 27.0], [76.7, 25.4], [76.0, 24.4], [74.5, 23.6], [73.0, 24.1], [71.2, 24.7]]] },
  kashmir: { name: "KASHMIR", label: [76.2, 34.4], princely: true, pts: [[[73.8, 34.0], [74.6, 33.0], [75.9, 32.6], [78.4, 32.6], [79.4, 33.0], [79.5, 34.4], [78.0, 35.5], [75.9, 36.6], [74.2, 36.5], [73.4, 35.2]]] },
  cia: { name: "CENTRAL INDIA AGENCY", label: [77.6, 24.3], princely: true, pts: [[[74.5, 23.6], [76.0, 24.5], [77.8, 25.6], [79.0, 25.3], [80.6, 24.8], [81.6, 24.2], [80.0, 23.9], [78.4, 23.4], [77.0, 22.4], [75.8, 22.0], [74.8, 22.6]]] },
};
export const provPath = (k: string) => PROVINCES[k].pts.map((p) => pathOf(p)).join(" ");

// ------------------------------------------------------------------ rivers (approximate courses)
const RIVERS: { name: string; pts: LL[]; w: number }[] = [
  { name: "Indus", w: 3, pts: [[78.5, 32.9], [77.6, 34.2], [75.6, 35.5], [74.4, 35.7], [73.3, 35.2], [72.3, 33.9], [71.6, 32.0], [70.7, 30.2], [69.7, 28.6], [68.5, 26.8], [68.3, 25.3], [67.6, 24.1]] },
  { name: "Ganges", w: 3, pts: [[79.0, 30.8], [78.2, 29.9], [78.4, 28.4], [79.6, 27.2], [80.4, 26.4], [81.85, 25.44], [83.0, 25.3], [85.1, 25.6], [87.0, 25.3], [88.0, 24.4], [89.0, 23.6], [90.0, 23.0], [90.5, 22.5]] },
  { name: "Brahmaputra", w: 2.6, pts: [[95.6, 27.9], [94.4, 27.2], [92.6, 26.5], [91.0, 26.2], [89.9, 25.9], [89.7, 25.0], [89.8, 24.0], [90.3, 23.1]] },
  { name: "Narmada", w: 2, pts: [[81.6, 22.7], [80.2, 23.1], [78.2, 22.7], [76.2, 22.2], [74.2, 22.0], [72.75, 21.65]] },
  { name: "Godavari", w: 2.2, pts: [[73.6, 20.0], [75.4, 19.5], [77.4, 18.9], [79.5, 18.8], [80.8, 17.8], [81.8, 16.8]] },
  { name: "Krishna", w: 2.2, pts: [[73.7, 17.9], [74.8, 16.9], [76.6, 16.3], [78.3, 16.5], [79.9, 16.4], [80.95, 15.85]] },
  { name: "Kaveri", w: 1.8, pts: [[75.6, 12.4], [76.6, 12.2], [77.5, 11.9], [78.5, 11.1], [79.4, 10.95], [79.82, 10.9]] },
];

// ------------------------------------------------------------------ railways
export const RAIL_1895: string[][] = [
  ["Bombay", "Poona", "Raichur", "Madras"],
  ["Madras", "Bangalore"],
  ["Bombay", "Bhusawal", "Jubbulpore", "Allahabad"],
  ["Bhusawal", "Nagpur"],
  ["Calcutta", "Patna", "Allahabad", "Cawnpore", "Agra", "Delhi", "Lahore", "Peshawar"],
  ["Delhi", "Ajmer", "Ahmedabad", "Baroda", "Bombay"],
  ["Karachi", "Multan", "Lahore"],
  ["Cawnpore", "Lucknow"],
  ["Wadi", "Hyderabad"],
];
// FICTIONAL alternate-timeline industrial links (drawn dashed, cyan)
export const RAIL_ALT: string[][] = [
  ["Nagpur", "Hyderabad", "Bangalore"],
  ["Ahmedabad", "Karachi"],
  ["Nagpur", "Calcutta"],
  ["Calcutta", "Dacca"],
  ["Lucknow", "Patna"],
];

type XY = { x: number; y: number };
const lenOf = (P: XY[]) => P.slice(1).reduce((a, p, i) => a + Math.hypot(p.x - P[i].x, p.y - P[i].y), 0);
/** truncate a polyline to fraction p (0..1) of its length */
export const truncate = (P: XY[], p: number): XY[] => {
  if (p >= 1) return P;
  if (p <= 0) return [P[0]];
  let left = lenOf(P) * p;
  const out: XY[] = [P[0]];
  for (let i = 1; i < P.length; i++) {
    const seg = Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y);
    if (left >= seg) { out.push(P[i]); left -= seg; continue; }
    const t = left / seg;
    out.push({ x: P[i - 1].x + (P[i].x - P[i - 1].x) * t, y: P[i - 1].y + (P[i].y - P[i - 1].y) * t });
    break;
  }
  return out;
};
const poly = (P: XY[]) => P.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// ------------------------------------------------------------------ styles
const STYLES = {
  vintage: { sea: "#d9c9a2", seaLine: "#a8936a", land: "#efe0bb", landEdge: "#5a4028", text: D.ink, grid: "rgba(90,64,40,0.22)", river: "#6a8a9a", prov: "#7a5a38", rail: "#3a2a1c", city: "#7a2a1a", hatch: "#a8835a" },
  night: { sea: "#0f1a26", seaLine: "#2a4a5e", land: "#1f2a36", landEdge: "#9ab8c8", text: "#dfe9ee", grid: "rgba(150,190,210,0.12)", river: "#3f7f99", prov: "#6a8a9a", rail: "#d9c08a", city: "#ffd88a", hatch: "#4a6a7a" },
  clean: { sea: "#cfdde0", seaLine: "#9ab3ba", land: "#f4ecd8", landEdge: "#3a3a36", text: D.ink, grid: "rgba(60,60,60,0.12)", river: "#5a8aa0", prov: "#8a7a62", rail: "#2a2a2a", city: "#a8503a", hatch: "#b8a88a" },
};
export type MapStyle = keyof typeof STYLES;

/**
 * IndiaMap — (x, y) = centre of the 1000×906 map box; s = scale.
 * provinces: draw dotted provincial borders + princely hatching; highlight: province keys to tint (accent hl);
 * rails / altRails: 0..1 draw-on progress; cities: names to dot (default MAJOR when labels); f: frame (pulses).
 * sea: draw the sea panel (rect) — set false to float the land on your own background.
 */
export const IndiaMap: React.FC<{
  x: number; y: number; s?: number; style?: MapStyle; provinces?: boolean; highlight?: string[]; hl?: string; hlK?: number;
  rails?: number; altRails?: number; cities?: string[]; labels?: boolean; provLabels?: boolean; grid?: boolean; paper?: boolean; rivers?: boolean;
  f?: number; id?: string; sea?: boolean; cartouche?: boolean; compass?: boolean; landFill?: string;
}> = ({ x, y, s = 1, style = "vintage", provinces = true, highlight = [], hl = D.alt, hlK = 1, rails = 0, altRails = 0, cities, labels = true, provLabels = false,
  grid = true, paper = true, rivers = true, f = 0, id = "im", sea = true, cartouche = true, compass = true, landFill }) => {
  const S = STYLES[style];
  const cs = cities ?? (labels ? MAJOR : []);
  const ink = 1 / s; // keep strokes visually stable when scaled
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-BOX.w / 2} ${-BOX.h / 2})`}>
      <defs>
        <clipPath id={`${id}-box`}><rect x={-60} y={-40} width={BOX.w + 120} height={BOX.h + 80} /></clipPath>
        <clipPath id={`${id}-land`}><path d={INDIA_PATH} /></clipPath>
        <pattern id={`${id}-hatch`} width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={9} height={9} fill="none" /><line x1={0} y1={0} x2={0} y2={9} stroke={S.hatch} strokeWidth={1.6} />
        </pattern>
        <pattern id={`${id}-paper`} width={180} height={180} patternUnits="userSpaceOnUse">
          <rect width={180} height={180} fill="none" />
          {[[20, 30, 40], [120, 60, 55], [70, 140, 35], [150, 150, 25], [40, 100, 18]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={style === "night" ? "#ffffff" : "#7a5a38"} opacity={style === "night" ? 0.008 : 0.018} />)}
        </pattern>
      </defs>
      <g clipPath={`url(#${id}-box)`}>
        {sea ? <rect x={-60} y={-40} width={BOX.w + 120} height={BOX.h + 80} fill={S.sea} /> : null}
        {sea && paper ? <rect x={-60} y={-40} width={BOX.w + 120} height={BOX.h + 80} fill={`url(#${id}-paper)`} /> : null}
        {grid ? <g stroke={S.grid} strokeWidth={1.2 * ink} fill="none">
          {[60, 65, 70, 75, 80, 85, 90, 95].map((lo) => { const a = proj(lo, 39), b = proj(lo, 3); return <line key={`lo${lo}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />; })}
          {[5, 10, 15, 20, 25, 30, 35].map((la) => { const a = proj(58, la), b = proj(100, la); return <line key={`la${la}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />; })}
          {[10, 20, 30].map((la) => { const p = proj(60.4, la); return <text key={`t${la}`} x={p.x + 4} y={p.y - 4} fontFamily={MONO} fontSize={13} fill={S.grid} stroke="none" opacity={2.5}>{la}°N</text>; })}
          {[70, 80, 90].map((lo) => { const p = proj(lo, 6); return <text key={`u${lo}`} x={p.x + 4} y={p.y} fontFamily={MONO} fontSize={13} fill={S.grid} stroke="none" opacity={2.5}>{lo}°E</text>; })}
        </g> : null}
        {/* coastal water-lines (engraved-map ripple effect): alternating sea-line / sea strokes → thin contour rings */}
        {sea ? [[78, 0.22], [72, -1], [54, 0.32], [48, -1], [32, 0.45], [26, -1]].map(([w, o]) => (
          <g key={w} fill="none" stroke={o < 0 ? S.sea : S.seaLine} strokeWidth={w * ink} opacity={o < 0 ? 1 : o} strokeLinejoin="round">
            <path d={INDIA_PATH} /><path d={LANKA_PATH} />
          </g>
        )) : null}
        {/* land */}
        <path d={INDIA_PATH} fill={landFill || S.land} />
        <path d={LANKA_PATH} fill={landFill || S.land} />
        {paper ? <path d={INDIA_PATH} fill={`url(#${id}-paper)`} /> : null}
        <g clipPath={`url(#${id}-land)`}>
          {provinces ? Object.entries(PROVINCES).filter(([, p]) => p.princely).map(([k]) => <path key={k} d={provPath(k)} fill={`url(#${id}-hatch)`} opacity={0.7} />) : null}
          {highlight.map((k) => PROVINCES[k] ? <path key={`h${k}`} d={provPath(k)} fill={hl} opacity={0.42 * hlK} stroke={hl} strokeWidth={3 * ink} /> : null)}
          {provinces ? Object.keys(PROVINCES).map((k) => <path key={`b${k}`} d={provPath(k)} fill="none" stroke={S.prov} strokeWidth={1.6 * ink} strokeDasharray={`${3 * ink} ${5 * ink}`} opacity={0.75} />) : null}
          {rivers ? RIVERS.map((r) => <path key={r.name} d={smoothOf(r.pts)} fill="none" stroke={S.river} strokeWidth={r.w * ink} strokeLinecap="round" opacity={0.85} />) : null}
        </g>
        <path d={INDIA_PATH} fill="none" stroke={S.landEdge} strokeWidth={2.4 * ink} strokeLinejoin="round" />
        <path d={LANKA_PATH} fill="none" stroke={S.landEdge} strokeWidth={2.4 * ink} strokeLinejoin="round" />
        {/* railways */}
        {rails > 0 ? RAIL_1895.map((line, i) => {
          const P = truncate(line.map(cityXY), cl(rails * 1.25 - i * 0.03));
          return <g key={`r${i}`}>
            <path d={poly(P)} fill="none" stroke={S.rail} strokeWidth={4.2 * ink} strokeLinecap="round" strokeLinejoin="round" />
            <path d={poly(P)} fill="none" stroke={style === "night" ? "#1f2a36" : S.land} strokeWidth={1.6 * ink} strokeDasharray={`${5 * ink} ${5 * ink}`} />
          </g>;
        }) : null}
        {altRails > 0 ? RAIL_ALT.map((line, i) => {
          const P = truncate(line.map(cityXY), cl(altRails * 1.3 - i * 0.06));
          return <path key={`a${i}`} d={poly(P)} fill="none" stroke={D.alt} strokeWidth={4 * ink} strokeLinecap="round" strokeDasharray={`${10 * ink} ${7 * ink}`} />;
        }) : null}
        {/* labels */}
        {provLabels ? Object.values(PROVINCES).map((p) => {
          const c = proj(p.label[0], p.label[1]);
          return <text key={p.name} x={c.x} y={c.y} textAnchor="middle" fontFamily={SERIF} fontSize={(p.princely ? 13 : 15) * Math.max(1, ink * 0.8)} letterSpacing={2}
            fill={p.princely ? S.prov : S.text} opacity={0.75} fontStyle={p.princely ? "italic" : undefined}>{p.name}</text>;
        }) : null}
        {cs.map((k) => {
          const c = cityXY(k);
          const big = ["Delhi", "Bombay", "Calcutta", "Madras"].includes(k);
          const left = ["Karachi", "Bombay", "Ahmedabad", "Lahore", "Bangalore"].includes(k);
          return <g key={k}>
            {style === "night" ? <circle cx={c.x} cy={c.y} r={(big ? 14 : 9) * ink} fill={S.city} opacity={0.25 + 0.1 * Math.sin(f * 0.1 + c.x)} /> : null}
            <circle cx={c.x} cy={c.y} r={(big ? 6.5 : 4.5) * ink} fill={S.city} stroke={style === "night" ? "none" : S.land} strokeWidth={1.5 * ink} />
            {big ? <circle cx={c.x} cy={c.y} r={10 * ink} fill="none" stroke={S.city} strokeWidth={1.5 * ink} /> : null}
            {labels ? <text x={c.x + (left ? -14 : 14) * ink} y={c.y + (k === "Poona" ? 16 : 6) * ink} textAnchor={left ? "end" : "start"} fontFamily={SERIF} fontSize={(big ? 24 : 17) * Math.max(1, ink * 0.85)}
              fill={S.text} stroke={style === "night" ? "#0f1a26" : S.land} strokeWidth={4 * ink} paintOrder="stroke">{k}</text> : null}
          </g>;
        })}
        {compass ? <Compass x={BOX.w - 70} y={BOX.h - 110} c={S.text} /> : null}
        {cartouche ? <g transform={`translate(${20} ${BOX.h - 96})`}>
          <rect x={0} y={0} width={300} height={76} fill={style === "night" ? "#0f1a26" : S.land} stroke={S.text} strokeWidth={2} opacity={0.92} />
          <rect x={6} y={6} width={288} height={64} fill="none" stroke={S.text} strokeWidth={1} />
          <text x={150} y={38} textAnchor="middle" fontFamily={SERIF} fontSize={26} fill={S.text} letterSpacing={6}>INDIA · c.1895</text>
          <text x={150} y={60} textAnchor="middle" fontFamily={SANS} fontSize={12} fill={S.text} letterSpacing={4} opacity={0.75}>STYLISED MAP · APPROXIMATE</text>
        </g> : null}
      </g>
    </g>
  );
};

export const Compass: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 46, c = D.ink }) => (
  <g transform={`translate(${x} ${y})`} opacity={0.8}>
    <circle r={r} fill="none" stroke={c} strokeWidth={1.5} />
    <circle r={r * 0.78} fill="none" stroke={c} strokeWidth={0.8} />
    <path d={`M0,${-r * 1.05} L${r * 0.16},0 L0,${r * 1.05} L${-r * 0.16},0 Z`} fill={c} />
    <path d={`M${-r * 1.05},0 L0,${r * 0.16} L${r * 1.05},0 L0,${-r * 0.16} Z`} fill="none" stroke={c} strokeWidth={1.2} />
    <path d={`M0,${-r * 1.05} L${r * 0.16},0 L0,0 Z`} fill={D.red} />
    <text y={-r * 1.18} textAnchor="middle" fontFamily={SERIF} fontSize={r * 0.42} fill={c}>N</text>
  </g>
);

/** Pulsing marker with label (screen units). */
export const Marker: React.FC<{ x: number; y: number; label?: string; c?: string; f?: number; pulse?: boolean; s?: number; side?: "left" | "right" | "top"; font?: number }> = ({ x, y, label, c = D.red, f = 0, pulse = true, s = 1, side = "right", font = 26 }) => {
  const ph = (f % 45) / 45;
  const tx = side === "left" ? -22 : side === "right" ? 22 : 0, ty = side === "top" ? -26 : 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {pulse ? <circle r={10 + ph * 34} fill="none" stroke={c} strokeWidth={3} opacity={1 - ph} /> : null}
      <circle r={11} fill={c} stroke="#fff6e0" strokeWidth={3} />
      {label ? <text x={tx} y={ty} textAnchor={side === "left" ? "end" : side === "right" ? "start" : "middle"} fontFamily={SERIF} fontSize={font} fill={D.ink}
        stroke="#f4ecd8" strokeWidth={6} paintOrder="stroke">{label}</text> : null}
    </g>
  );
};

/** Curved animated arrow from → to (screen units). progress 0..1; bend = curvature (fraction of length, signed). */
export const Arrow: React.FC<{ from: XY; to: XY; c?: string; progress?: number; dashed?: boolean; bend?: number; w?: number }> = ({ from, to, c = D.red, progress = 1, dashed, bend = 0.25, w = 5 }) => {
  if (progress <= 0) return null;
  const mx = (from.x + to.x) / 2, my = (from.y + to.y) / 2;
  const dx = to.x - from.x, dy = to.y - from.y;
  const cx = mx - dy * bend, cy = my + dx * bend;
  const N = 40, pts: XY[] = [];
  for (let i = 0; i <= N; i++) { const t = i / N; pts.push({ x: (1 - t) ** 2 * from.x + 2 * (1 - t) * t * cx + t * t * to.x, y: (1 - t) ** 2 * from.y + 2 * (1 - t) * t * cy + t * t * to.y }); }
  const P = truncate(pts, cl(progress));
  const e = P[P.length - 1], pe = P[Math.max(0, P.length - 3)];
  const ang = Math.atan2(e.y - pe.y, e.x - pe.x) * 180 / Math.PI;
  return (
    <g>
      <path d={poly(P)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dashed ? `${w * 3} ${w * 2.2}` : undefined} />
      {P.length > 2 ? <path d={`M0,0 L${-w * 4},${-w * 2.2} L${-w * 3},0 L${-w * 4},${w * 2.2} Z`} transform={`translate(${e.x} ${e.y}) rotate(${ang})`} fill={c} /> : null}
    </g>
  );
};

/**
 * SplitTimeline — the India map splitting into two timelines. (x, y) centre, s scale, k 0..1 split amount.
 * Left half: REAL HISTORY (sepia), right half: ALTERNATE HISTORY (cool tint, marked fictional).
 */
export const SplitTimeline: React.FC<{ f?: number; k: number; x?: number; y?: number; s?: number; labelL?: string; labelR?: string; subR?: string }> = ({ f = 0, k, x = 960, y = 590, s = 0.78, labelL = "REAL HISTORY", labelR = "ALTERNATE HISTORY", subR = "FICTIONAL SCENARIO" }) => {
  const gap = k * 200;
  const hw = BOX.w * s / 2, hh = BOX.h * s / 2;
  return (
    <g>
      <defs>
        <clipPath id="st-l"><rect x={x - hw - 80} y={y - hh - 60} width={hw + 80} height={hh * 2 + 120} /></clipPath>
        <clipPath id="st-r"><rect x={x} y={y - hh - 60} width={hw + 80} height={hh * 2 + 120} /></clipPath>
      </defs>
      <g transform={`translate(${-gap} 0)`}>
        <g clipPath="url(#st-l)"><IndiaMap x={x} y={y} s={s} id="stl" f={f} labels={false} cartouche={false} compass={false} rails={1} /></g>
        <rect x={x - hw - 80} y={y - hh - 60} width={hw + 80} height={hh * 2 + 120} fill="#7a5a38" opacity={0.18 * k} />
      </g>
      <g transform={`translate(${gap} 0)`}>
        <g clipPath="url(#st-r)"><IndiaMap x={x} y={y} s={s} id="str" f={f} labels={false} cartouche={false} compass={false} rails={1} altRails={k} /></g>
        <rect x={x} y={y - hh - 60} width={hw + 80} height={hh * 2 + 120} fill={D.altD} opacity={0.22 * k} />
      </g>
      {k > 0.05 ? <g opacity={cl((k - 0.05) / 0.4)}>
        <line x1={x} y1={y - hh - 40} x2={x} y2={y + hh + 40} stroke={D.alt} strokeWidth={3} opacity={0.6} strokeDasharray="10 10" />
        <text x={x - gap - hw / 2} y={y - hh - 75} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={D.real} letterSpacing={6} stroke="#1c1712" strokeWidth={6} paintOrder="stroke">{labelL}</text>
        <text x={x + gap + hw / 2} y={y - hh - 75} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={D.alt} letterSpacing={6} stroke="#1c1712" strokeWidth={6} paintOrder="stroke">{labelR}</text>
        <text x={x + gap + hw / 2} y={y - hh - 42} textAnchor="middle" fontFamily={SANS} fontSize={18} fill={D.alt} letterSpacing={6} opacity={0.85}>{subR}</text>
      </g> : null}
    </g>
  );
};

// ------------------------------------------------------------------ world map (WWI)
// local box: lon -25..110, lat -40..72 → 1350 × 1200 (k = 10/deg, lat stretched slightly)
export const WBOX = { w: 1350, h: 1120 };
export const wproj = (lon: number, lat: number) => ({ x: (lon + 25) * 10, y: (72 - lat) * 10 });
const wpath = (pts: LL[]) => pts.map(([lo, la], i) => { const p = wproj(lo, la); return `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(" ") + " Z";
const EUROPE: LL[] = [[-9.5, 43.5], [-9.5, 37], [-6, 36.1], [-2, 36.8], [0.5, 38.8], [3, 42.5], [6, 43.1], [8, 44], [10.5, 42.9], [12.5, 41.5], [15.7, 38], [16.5, 39.5], [18.5, 40.2], [16, 41.4], [13.5, 43.6], [12.4, 45.4], [13.8, 45.6], [15.5, 44], [19.5, 41.8], [19.5, 40], [22.5, 36.5], [24, 38], [22.8, 40.5], [26, 40.8], [29, 41], [28, 44], [30, 46], [33, 46], [34, 45], [36.5, 45.3], [38, 47], [42, 45], [48, 42], [47, 48], [55, 50], [60, 55], [60, 68], [50, 68], [40, 67], [33, 69.5], [25, 71], [18, 70], [14, 67.5], [11, 64.5], [5, 62], [5, 58.5], [8, 58], [11, 59], [12.5, 56], [10, 55.5], [8.6, 57.1], [8.2, 53.6], [4.5, 52.9], [3, 51.3], [1.6, 50.9], [-1.5, 49.7], [-4.7, 48.4], [-1.3, 46.3], [-1.7, 43.4]];
const SWEDEN_GULF: LL[] = [[17, 61], [18.5, 63], [21.5, 65.5], [25, 65.5], [21.5, 63], [21.5, 60.5], [23.5, 59.9], [28, 60.2], [23, 57.5], [21, 57], [21, 54.8], [18.5, 54.6], [14, 54], [12.5, 54.4], [14.3, 55.5], [16.4, 56.5], [18.6, 59.5]];
const BRITAIN: LL[] = [[-5.7, 50.0], [1.4, 51.2], [1.7, 52.7], [0, 53.5], [-1.6, 55.6], [-2, 57.6], [-3, 58.6], [-5.0, 58.6], [-6.2, 56.5], [-4.8, 54.8], [-3.0, 53.4], [-4.6, 52.8], [-5.2, 51.7], [-3.2, 51.4]];
const IRELAND: LL[] = [[-10, 51.6], [-6.2, 52.2], [-6, 54.0], [-7.5, 55.3], [-10, 54.2]];
const AFRICA: LL[] = [[-17, 21], [-17.2, 14.7], [-15, 11], [-12, 7.5], [-8, 4.4], [-2, 5], [2, 6.3], [5, 4.2], [9.5, 4], [9.5, 0], [12, -5], [13.5, -11], [12, -17], [15, -27], [18.5, -34.5], [20, -34.8], [26, -34], [32.5, -28.5], [35.5, -23.5], [35, -18], [40.5, -15], [40, -10], [39.5, -6], [41, -1.5], [44, 1.8], [48, 5], [51.3, 11.8], [43.4, 11.8], [39, 15.5], [37, 19], [35, 24], [33, 28], [32.5, 29.9], [29, 30.8], [25, 31.8], [20, 30.5], [19, 30.3], [15, 32.5], [10, 34], [11, 37], [3, 36.9], [-1, 35.5], [-6, 35.8], [-9.8, 30], [-13, 27.5]];
const MADAGASCAR: LL[] = [[44, -25], [47, -25], [50.3, -15.5], [49.3, -12], [44.3, -16]];
const ASIA: LL[] = [[26, 40], [27, 38], [28, 36.7], [36, 36.6], [35.8, 34.5], [35, 32.6], [34.2, 31.3], [32.5, 29.9], [34.5, 28], [35.5, 27.9], [39, 21.5], [43, 13], [45, 12.8], [52, 15.5], [57, 18.5], [59.8, 22.5], [56.4, 24.3], [56.3, 26.4], [57.5, 25.6], [61.6, 25.2], [66.7, 25.0], [67.6, 23.9], [68.7, 23.3], [70, 22.6], [72.2, 21.4], [72.9, 19], [74, 15], [76.5, 9], [77.5, 8.1], [80, 10.5], [80.3, 15.5], [84, 18.5], [87, 21], [91.8, 22.3], [94, 18], [97.5, 16.5], [98.5, 8], [100.5, 3], [103.5, 1.3], [104, 10], [106.5, 10.5], [109, 12], [108, 21.5], [110, 21], [110, 72], [60, 72], [60, 55], [55, 50], [47, 48], [48, 42], [42, 45], [41.5, 41.5], [36, 41.5], [31, 41.2]];
const ARABIA_GULF: LL[] = [[48, 29.9], [50, 29.6], [51.5, 27.8], [56.3, 27], [56.4, 26.2], [54, 24.2], [51.6, 24.2], [50.4, 25.8], [49.5, 27]];
const CASPIAN: LL[] = [[47, 45.2], [50, 46.5], [53, 45.2], [51, 41.5], [54, 37.4], [51, 36.6], [49, 38], [49.5, 40.5]];
const BLACK: LL[] = [[28, 44], [28.2, 41.3], [31, 41.2], [36, 41.7], [41.5, 41.5], [41, 43.5], [38, 45], [36.5, 45.3], [33.5, 46], [30.5, 46.5]];
const LANKA_W: LL[] = [[79.9, 9.7], [81.8, 7.4], [81.5, 6.2], [80.2, 6.1], [79.8, 7.9]];
const MADAGASCAR_W = MADAGASCAR;
const WESTERN_FRONT: LL[] = [[2.75, 51.13], [2.88, 50.85], [2.78, 50.29], [3.0, 49.58], [3.3, 49.38], [4.0, 49.25], [5.38, 49.16], [5.55, 48.9], [6.3, 48.7], [7.1, 48.0], [7.2, 47.5]];
const EASTERN_FRONT: LL[] = [[24.1, 56.9], [26.5, 55.5], [26, 53.5], [26.1, 52.1], [25.4, 50.5], [25.9, 48.3], [26.3, 47.6]];
export const WPLACES: Record<string, LL> = {
  India: [78, 22], Bombay: [72.88, 19.07], France: [3.5, 50.2], Britain: [-1.5, 52.5], Mesopotamia: [46.5, 31.5], EastAfrica: [39.1, -5.1],
  Egypt: [31.5, 30.2], Gallipoli: [26.4, 40.2], Europe: [15, 52],
};
export const wXY = (k: string) => { const [lo, la] = WPLACES[k]; return wproj(lo, la); };

/**
 * WorldMap — (x, y) centre of the 1350×1120 box, s scale. highlight tints regions; fronts 0..1 draws the 1914–15
 * Western & Eastern Fronts; routes 0..1 draws arrows from India to real WWI theatres where Indian troops served.
 */
export const WorldMap: React.FC<{ x: number; y: number; s?: number; f?: number; highlight?: ("europe" | "india" | "britain" | "africa" | "mideast")[]; fronts?: number; routes?: number; style?: MapStyle; labels?: boolean; id?: string }> = ({ x, y, s = 1, f = 0, highlight = [], fronts = 0, routes = 0, style = "vintage", labels = true, id = "wm" }) => {
  const S = STYLES[style];
  const hlFill = (k: string, base: string) => highlight.includes(k as never) ? (k === "india" ? D.saffron : k === "britain" ? D.britRed : D.red) : base;
  const ink = 1 / s;
  const ind = proj; void ind;
  const indiaW = INDIA_PTS.map(([lo, la]) => { const p = wproj(lo, la); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(" ");
  const flick = 0.75 + 0.25 * Math.sin(f * 0.3);
  const routeTo = ["France", "Mesopotamia", "EastAfrica", "Egypt", "Gallipoli"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-WBOX.w / 2} ${-WBOX.h / 2})`}>
      <defs><clipPath id={`${id}-c`}><rect x={0} y={0} width={WBOX.w} height={WBOX.h} /></clipPath></defs>
      <g clipPath={`url(#${id}-c)`}>
        <rect width={WBOX.w} height={WBOX.h} fill={S.sea} />
        <g stroke={S.grid} strokeWidth={1.2 * ink}>
          {[-20, 0, 20, 40, 60, 80, 100].map((lo) => { const a = wproj(lo, 72); return <line key={lo} x1={a.x} y1={0} x2={a.x} y2={WBOX.h} />; })}
          {[-40, -20, 0, 20, 40, 60].map((la) => { const a = wproj(-25, la); return <line key={la} x1={0} y1={a.y} x2={WBOX.w} y2={a.y} />; })}
        </g>
        <g fill={S.land} stroke={S.landEdge} strokeWidth={2 * ink} strokeLinejoin="round">
          <path d={wpath(ASIA)} fill={highlight.includes("mideast") ? S.land : S.land} />
          <path d={wpath(EUROPE)} fill={hlFill("europe", S.land)} fillOpacity={highlight.includes("europe") ? 0.55 : 1} />
          <path d={wpath(AFRICA)} fill={hlFill("africa", S.land)} fillOpacity={highlight.includes("africa") ? 0.5 : 1} />
          <path d={wpath(MADAGASCAR_W)} />
          <path d={wpath(BRITAIN)} fill={hlFill("britain", S.land)} fillOpacity={highlight.includes("britain") ? 0.75 : 1} />
          <path d={wpath(IRELAND)} fill={hlFill("britain", S.land)} fillOpacity={highlight.includes("britain") ? 0.75 : 1} />
          <path d={wpath(LANKA_W)} />
        </g>
        <g fill={S.sea} stroke={S.landEdge} strokeWidth={1.5 * ink}>
          <path d={wpath(SWEDEN_GULF)} /><path d={wpath(ARABIA_GULF)} /><path d={wpath(CASPIAN)} /><path d={wpath(BLACK)} />
        </g>
        {highlight.includes("mideast") ? <ellipse cx={wproj(44, 31).x} cy={wproj(44, 31).y} rx={130} ry={90} fill={D.red} opacity={0.25} /> : null}
        {highlight.includes("india") ? <polygon points={indiaW} fill={D.saffron} opacity={0.6} stroke={S.landEdge} strokeWidth={2 * ink} /> : null}
        {fronts > 0 ? [WESTERN_FRONT, EASTERN_FRONT].map((fr, i) => {
          const P = truncate(fr.map(([lo, la]) => wproj(lo, la)), cl(fronts * 1.4 - i * 0.4));
          return <g key={i}>
            <path d={poly(P)} fill="none" stroke={D.red} strokeWidth={9 * ink} strokeLinecap="round" opacity={0.35 * flick} />
            <path d={poly(P)} fill="none" stroke={D.red} strokeWidth={4 * ink} strokeLinecap="round" strokeDasharray={`${6 * ink} ${4 * ink}`} />
          </g>;
        }) : null}
        {routes > 0 ? routeTo.map((k, i) => (
          <Arrow key={k} from={wXY("Bombay")} to={wXY(k)} c={D.saffron} progress={cl(routes * 1.6 - i * 0.15)} dashed bend={k === "EastAfrica" ? -0.15 : 0.18} w={4.5 * ink} />
        )) : null}
        {labels ? <g fontFamily={SERIF} fill={S.text} fontSize={26 * Math.max(1, ink * 0.8)} textAnchor="middle" stroke={S.land} strokeWidth={5 * ink} paintOrder="stroke" letterSpacing={3}>
          <text x={wproj(14, 50).x} y={wproj(14, 50).y}>EUROPE</text>
          <text x={wproj(20, 8).x} y={wproj(20, 8).y}>AFRICA</text>
          <text x={wproj(80, 24).x} y={wproj(80, 24).y}>INDIA</text>
          <text x={wproj(46, 25).x} y={wproj(46, 25).y} fontSize={20 * Math.max(1, ink * 0.8)}>ARABIA</text>
          <text x={wproj(-2, 55.5).x - 40} y={wproj(-2, 55.5).y} fontSize={18 * Math.max(1, ink * 0.8)}>BRITAIN</text>
          {routes > 0.6 ? <g fontSize={17 * Math.max(1, ink * 0.8)} fill={D.saffron} stroke={S.sea} opacity={cl((routes - 0.6) / 0.3)}>
            <text x={wproj(46.5, 31.5).x + 20} y={wproj(46.5, 31.5).y - 16}>MESOPOTAMIA</text>
            <text x={wproj(39.1, -5.1).x + 10} y={wproj(39.1, -5.1).y + 34}>EAST AFRICA</text>
            <text x={wproj(26.4, 40.2).x - 10} y={wproj(26.4, 40.2).y - 18}>GALLIPOLI</text>
            <text x={wproj(31.5, 30.2).x - 40} y={wproj(31.5, 30.2).y + 30}>EGYPT</text>
            <text x={wproj(3.5, 50.2).x - 60} y={wproj(3.5, 50.2).y + 34}>FRANCE</text>
          </g> : null}
        </g> : null}
      </g>
      <rect width={WBOX.w} height={WBOX.h} fill="none" stroke={S.text} strokeWidth={3 * ink} />
    </g>
  );
};
