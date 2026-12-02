// Crayon Book kit (Style 10, adapted from deenukhan/animation-styles drawn/paint.tsx "Crayon"):
// printed-colouring-book ink outlines that boil on threes, with waxy zig-zag scribble fills
// masked by a fractal-noise "wax tooth" filter, on warm cream paper.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Pt, ellipsePts, lineD, noise1, rng, scan, wobble, zigPts } from "./core";

export const W = 1080, H = 1920;
export const PAPER = "#fffaf0";
export const INK = "#1a1410";
export const C = {
  yellow: "#ffd21a", sky: "#5cb8f0", grass: "#3dbb4a", orange: "#ff7a1f", red: "#e8232b",
  purple: "#7a3fc4", pink: "#ff5fae", brown: "#9a5a2a", blue: "#1a4fe0", cream: "#ffe9b8",
  teal: "#19b3a6", grey: "#8a8f99", dark: "#2b2f3a", white: "#ffffff", lime: "#a6e22e",
};
export const SKINS = ["#f6cfa8", "#c98a5a", "#8d5a3b", "#e8b48a", "#5e3a26", "#f1c09a"];
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const springish = (t: number, k = 170, d = 14) => {
  if (t <= 0) return 0;
  const s = t / 30, w = Math.sqrt(k), z = d / (2 * w);
  return 1 - Math.exp(-z * w * s) * Math.cos(w * Math.sqrt(Math.max(0.0001, 1 - z * z)) * s);
};
export const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
export const prog = (f: number, a: number, d: number) => ease((f - a) / d);

// boil: drawings re-trace every 3 frames with one of three seeds (like the reference)
export const useBoil = () => {
  const f = useCurrentFrame();
  const sf = Math.floor(f / 3) * 3;
  return { f, sf, se: (Math.floor(sf / 3) % 3) + 1 };
};
const BoilCtx = React.createContext(1);
export const useSe = () => React.useContext(BoilCtx);

// ---------- geometry helpers ----------
export const rectP = (x: number, y: number, w: number, h: number, r = 0, n = 10): Pt[] => {
  if (r <= 0) return [{ x, y }, { x: x + w, y }, { x: x + w, y: y + h }, { x, y: y + h }, { x, y }];
  const out: Pt[] = [];
  const cs: [number, number, number][] = [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]];
  for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++) {
    const a = ((a0 + (i / n) * 90) * Math.PI) / 180;
    out.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
  }
  out.push(out[0]);
  return out;
};
export const ellP = (cx: number, cy: number, rx: number, ry = rx, n = 40) => ellipsePts(cx, cy, rx, ry, n);
export const polyP = (xy: number[]): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i + 1 < xy.length; i += 2) out.push({ x: xy[i], y: xy[i + 1] });
  out.push(out[0]);
  return out;
};
// densify a polyline so the wobble has something to bend
export const dense = (pts: Pt[], step = 14): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / step));
    for (let k = 0; k < n; k++) out.push({ x: a.x + ((b.x - a.x) * k) / n, y: a.y + ((b.y - a.y) * k) / n });
  }
  out.push(pts[pts.length - 1]);
  return out;
};
const sliceFrac = (pts: Pt[], k: number) => (k >= 1 ? pts : pts.slice(0, Math.max(2, Math.floor(pts.length * k))));

// ---------- defs: wax-tooth filters ----------
export const CrayonDefs: React.FC<{ se: number }> = ({ se }) => (
  <defs>
    <filter id="cw" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.75 0.5" numOctaves={3} seed={6} result="n" />
      <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  9 0 0 0 -3.6" result="m" />
      <feTurbulence type="fractalNoise" baseFrequency={0.05} numOctaves={2} seed={se + 3} result="w" />
      <feDisplacementMap in="SourceGraphic" in2="w" scale={5} result="d" />
      <feComposite in="d" in2="m" operator="in" />
    </filter>
    <filter id="cwbg" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.42 0.28" numOctaves={3} seed={16 + se} result="n" />
      <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  10 0 0 0 -4.1" result="m" />
      <feComposite in="SourceGraphic" in2="m" operator="in" />
    </filter>
    <filter id="crough" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency={0.04} numOctaves={2} seed={se} result="w" />
      <feDisplacementMap in="SourceGraphic" in2="w" scale={4} />
    </filter>
    <filter id="cgrain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={3} seed={7} />
      <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.18  0 0 0 0.9 -0.36" />
    </filter>
  </defs>
);

// A full-frame drawing surface: cream paper with grain, a boiling se for all children.
export const Page: React.FC<{ children: React.ReactNode; bg?: string; tint?: string; dim?: number }> = ({ children, bg = PAPER, tint, dim = 0 }) => {
  const { se } = useBoil();
  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <CrayonDefs se={se} />
        <BoilCtx.Provider value={se}>
          {tint ? <WaxFill pts={rectP(-20, -20, W + 40, H + 40)} c={tint} gap={40} ang={14} w={34} bg /> : null}
          {children}
        </BoilCtx.Provider>
        {dim > 0 ? <rect width={W} height={H} fill="#0b0f1e" opacity={dim} /> : null}
        <rect width={W} height={H} filter="url(#cgrain)" opacity={0.5} />
      </svg>
    </AbsoluteFill>
  );
};

// The wax scribble that fills a polygon. draw (0..1) colours it in progressively.
export const WaxFill: React.FC<{ pts: Pt[]; c: string; gap?: number; ang?: number; w?: number; seed?: number; draw?: number; bg?: boolean; over?: number }> = ({ pts, c, gap = 15, ang = 62, w = 13, seed = 1, draw = 1, bg = false, over = 8 }) => {
  const se = useSe();
  if (draw <= 0) return null;
  const rows = scan(pts, gap, ang + (se - 2) * 2).map(([a, b], i) => {
    const r = rng(seed * 31 + se * 7 + i);
    const dx = b.x - a.x, dy = b.y - a.y, m = Math.hypot(dx, dy) || 1;
    const o1 = (r() - 0.25) * over, o2 = (r() - 0.25) * over;
    return [{ x: a.x - (dx / m) * o1, y: a.y - (dy / m) * o1 }, { x: b.x + (dx / m) * o2, y: b.y + (dy / m) * o2 }] as [Pt, Pt];
  });
  if (!rows.length) return null;
  const z = sliceFrac(zigPts(rows), draw);
  return (
    <g filter={bg ? "url(#cwbg)" : "url(#cw)"}>
      <path d={lineD(wobble(z, seed + se, 2.5, 3))} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

// A wobbly ink line (colouring-book outline), boiling on threes. draw (0..1) traces it on.
export const Ink: React.FC<{ pts: Pt[]; w?: number; c?: string; seed?: number; close?: boolean; draw?: number; amp?: number }> = ({ pts, w = 12, c = INK, seed = 1, close = false, draw = 1, amp = 2.6 }) => {
  const se = useSe();
  if (draw <= 0) return null;
  const p = sliceFrac(wobble(dense(pts), seed * 13 + se * 5, amp, 4), draw);
  return <path d={lineD(p, close && draw >= 1)} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
};

// A coloured-in shape: paper knock-out, wax scribble, ink outline. draw: 0..0.5 outline, 0.5..1 colouring.
export const Shape: React.FC<{ pts: Pt[]; c: string; ink?: number; seed?: number; gap?: number; ang?: number; w?: number; draw?: number; knock?: string | null; inkC?: string }> = ({ pts, c, ink = 11, seed = 1, gap = 15, ang = 62, w = 13, draw = 1, knock = PAPER, inkC = INK }) => {
  if (draw <= 0) return null;
  const outline = Math.min(1, draw * 2), fill = Math.max(0, draw * 2 - 1);
  const d = lineD(pts, true);
  return (
    <g>
      {knock && fill > 0 ? <path d={d} fill={knock} opacity={Math.min(1, fill * 3)} /> : null}
      <WaxFill pts={pts} c={c} gap={gap} ang={ang} w={w} seed={seed} draw={fill} />
      {ink > 0 ? <Ink pts={pts} w={ink} seed={seed} close draw={outline} c={inkC} /> : null}
    </g>
  );
};
export const Rect: React.FC<{ x: number; y: number; w: number; h: number; r?: number; c: string; ink?: number; seed?: number; draw?: number; gap?: number; ang?: number; inkC?: string }> = ({ x, y, w, h, r = 8, c, ink, seed, draw, gap, ang, inkC }) => (
  <Shape pts={rectP(x, y, w, h, Math.min(r, w / 2, h / 2))} c={c} ink={ink} seed={seed ?? Math.round(x + y)} draw={draw} gap={gap} ang={ang} inkC={inkC} />
);
export const Oval: React.FC<{ cx: number; cy: number; rx: number; ry?: number; c: string; ink?: number; seed?: number; draw?: number; gap?: number; ang?: number; inkC?: string }> = ({ cx, cy, rx, ry, c, ink, seed, draw, gap, ang, inkC }) => (
  <Shape pts={ellP(cx, cy, rx, ry ?? rx)} c={c} ink={ink} seed={seed ?? Math.round(cx * 3 + cy)} draw={draw} gap={gap ?? Math.max(8, Math.min(15, rx / 4))} ang={ang} inkC={inkC} />
);
// a thick crayon stroke (no outline), e.g. arms, rays, connection lines
export const Stroke: React.FC<{ pts: Pt[]; c: string; w?: number; seed?: number; draw?: number; outline?: boolean }> = ({ pts, c, w = 16, seed = 1, draw = 1, outline = true }) => {
  const se = useSe();
  if (draw <= 0) return null;
  const p = sliceFrac(wobble(dense(pts, 10), seed * 7 + se, 2, 4), draw);
  const d = lineD(p);
  return (
    <g>
      {outline ? <path d={d} stroke={INK} strokeWidth={w + 10} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
      <g filter="url(#cw)"><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
  );
};
export const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n = 14, ry = r): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * ry };
  });

// ---------- crayon lettering ----------
// Big hand-coloured title letters: thick dark outline, waxy fill, drawn on left-to-right.
export const CText: React.FC<{ x?: number; y: number; size: number; c: string; text: string; draw?: number; anchor?: "middle" | "start" | "end"; rot?: number; ink?: string; font?: string }> = ({ x = 540, y, size, c, text, draw = 1, anchor = "middle", rot = 0, ink = INK, font = "Lilita One" }) => {
  const se = useSe();
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  if (draw <= 0) return null;
  const wEst = text.length * size * 0.54;
  const x0 = anchor === "middle" ? x - wEst / 2 : anchor === "end" ? x - wEst : x;
  const common = { x, y, fontSize: size, fontFamily: font, textAnchor: anchor, letterSpacing: 1 } as const;
  return (
    <g transform={`rotate(${rot + (se - 2) * 0.4} ${x} ${y})`}>
      <clipPath id={`ct${id}`}><rect x={x0 - 40} y={y - size * 1.3} width={(wEst + 80) * draw} height={size * 1.8} /></clipPath>
      <g clipPath={`url(#ct${id})`} filter="url(#crough)">
        <text {...common} fill={ink} stroke={ink} strokeWidth={size * 0.2} strokeLinejoin="round">{text}</text>
        <text {...common} fill={PAPER}>{text}</text>
        <g filter="url(#cw)"><text {...common} fill={c} stroke={c} strokeWidth={size * 0.03}>{text}</text></g>
      </g>
    </g>
  );
};
// a title that draws on at `inAt` and erases at `outAt`
export const Title: React.FC<{ f: number; inAt: number; outAt?: number; y: number; size: number; c: string; text: string; x?: number; rot?: number; dur?: number }> = ({ f, inAt, outAt = 1e9, y, size, c, text, x, rot, dur = 10 }) => {
  if (f < inAt || f > outAt + 6) return null;
  const k = Math.min(prog(f, inAt, dur), 1 - prog(f, outAt, 6));
  const pop = 1 + 0.08 * Math.sin(Math.min(1, (f - inAt) / dur) * Math.PI);
  return (
    <g transform={`translate(${x ?? 540} ${y}) scale(${pop}) translate(${-(x ?? 540)} ${-y})`}>
      <CText x={x} y={y} size={size} c={c} text={text} draw={k} rot={rot} />
    </g>
  );
};

// ---------- transitions ----------
// A crayon scribble that covers the page (k 0→1) — used to wipe between scenes.
export const ScribbleWipe: React.FC<{ k: number; c?: string; seed?: number }> = ({ k, c = C.yellow, seed = 3 }) => {
  if (k <= 0) return null;
  const rows: [Pt, Pt][] = [];
  for (let y = -60; y < H + 80; y += 70) rows.push([{ x: -80, y: y + 40 }, { x: W + 80, y: y - 40 }]);
  const z = zigPts(rows);
  const p = z.slice(0, Math.max(2, Math.floor(z.length * Math.min(1, k))));
  const d = lineD(wobble(dense(p, 40), seed, 10, 3));
  return (
    <g>
      <path d={d} stroke={PAPER} strokeWidth={150} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g filter="url(#cwbg)"><path d={d} stroke={c} strokeWidth={120} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
  );
};
// scene edges: cover at the end (last `n` frames) and uncover at the start (first `n` frames)
export const sceneWipe = (f: number, dur: number, n = 9) => {
  if (f < n) return { k: 1 - f / n, rev: true };
  if (f > dur - n) return { k: (f - (dur - n)) / n, rev: false };
  return { k: 0, rev: false };
};
export const Wipe: React.FC<{ f: number; dur: number; c?: string; first?: boolean; last?: boolean }> = ({ f, dur, c, first, last }) => {
  const n = 9;
  if (f < n && !first) {
    const k = 1 - f / n;
    return <g transform={`rotate(180 ${W / 2} ${H / 2})`}><ScribbleWipe k={k} c={c} /></g>;
  }
  if (f > dur - n && !last) return <ScribbleWipe k={(f - (dur - n)) / n} c={c} />;
  return null;
};

// ---------- the cast ----------
export type Mood = "happy" | "sad" | "wow" | "neutral" | "think" | "worried";
export const Face: React.FC<{ cx: number; cy: number; r: number; mood?: Mood; blink?: boolean }> = ({ cx, cy, r, mood = "happy", blink }) => {
  const e = r * 0.36, ey = cy - r * 0.08;
  const eyes = blink ? (
    <>
      <Ink pts={[{ x: cx - e - 8, y: ey }, { x: cx - e + 8, y: ey }]} w={6} seed={2} />
      <Ink pts={[{ x: cx + e - 8, y: ey }, { x: cx + e + 8, y: ey }]} w={6} seed={3} />
    </>
  ) : (
    <>
      <circle cx={cx - e} cy={ey} r={r * 0.09} fill={INK} />
      <circle cx={cx + e} cy={ey} r={r * 0.09} fill={INK} />
    </>
  );
  const m = cy + r * 0.38;
  const mouth = mood === "happy" ? arc(cx, m - r * 0.12, r * 0.32, 20, 160, 10) :
    mood === "sad" ? arc(cx, m + r * 0.18, r * 0.28, 200, 340, 10) :
    mood === "worried" ? [{ x: cx - r * 0.25, y: m + 4 }, { x: cx - r * 0.08, y: m - 4 }, { x: cx + r * 0.08, y: m + 4 }, { x: cx + r * 0.25, y: m - 4 }] :
    mood === "think" ? [{ x: cx - r * 0.18, y: m }, { x: cx + r * 0.22, y: m - 6 }] :
    mood === "wow" ? ellP(cx, m, r * 0.13, r * 0.17, 12) : [{ x: cx - r * 0.2, y: m }, { x: cx + r * 0.2, y: m }];
  return (
    <g>
      {eyes}
      {mood === "worried" || mood === "sad" ? <>
        <Ink pts={[{ x: cx - e - 14, y: ey - r * 0.3 }, { x: cx - e + 10, y: ey - r * 0.38 }]} w={5} seed={4} />
        <Ink pts={[{ x: cx + e - 10, y: ey - r * 0.38 }, { x: cx + e + 14, y: ey - r * 0.3 }]} w={5} seed={5} />
      </> : null}
      <Ink pts={mouth} w={6} seed={6} close={mood === "wow"} />
      {mood === "happy" || mood === "wow" ? <>
        <circle cx={cx - r * 0.55} cy={cy + r * 0.2} r={r * 0.12} fill={C.pink} opacity={0.45} />
        <circle cx={cx + r * 0.55} cy={cy + r * 0.2} r={r * 0.12} fill={C.pink} opacity={0.45} />
      </> : null}
    </g>
  );
};

// A child (or adult with adult=true). Feet at (x, y). Arm angles in degrees from straight down (positive = outward/up).
export const Kid: React.FC<{
  x: number; y: number; s?: number; skin?: string; hair?: string; shirt?: string; pants?: string;
  mood?: Mood; aL?: number; aR?: number; sit?: boolean; adult?: boolean; hairStyle?: "short" | "long" | "puffs" | "bun" | "curly";
  blink?: boolean; draw?: number; seed?: number; faded?: boolean; flip?: boolean;
}> = ({ x, y, s = 1, skin = SKINS[0], hair = "#3a2414", shirt = C.red, pants = C.blue, mood = "happy", aL = 15, aR = 15, sit, adult, hairStyle = "short", blink, draw = 1, seed = 1, faded, flip }) => {
  if (draw <= 0) return null;
  const legH = adult ? 150 : 100, bodyH = adult ? 170 : 130, hr = adult ? 62 : 70;
  const hip = sit ? -70 : -legH;
  const sh = hip - bodyH + 20;
  const hy = hip - bodyH - hr + 18;
  const arm = (side: number, ang: number): Pt[] => {
    const a = ((side * ang) * Math.PI) / 180, L = adult ? 140 : 110;
    const ox = side * 52;
    return [{ x: ox, y: sh + 10 }, { x: ox + Math.sin(a) * L * 0.55, y: sh + 10 + Math.cos(a) * L * 0.55 }, { x: ox + Math.sin(a) * L, y: sh + 10 + Math.cos(a) * L }];
  };
  const hand = (side: number, ang: number) => { const p = arm(side, ang)[2]; return <Oval cx={p.x} cy={p.y} rx={15} c={skin} ink={7} seed={seed + side + 9} />; };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={faded ? 0.45 : 1}>
      {/* legs */}
      {sit ? (
        <>
          <Shape pts={polyP([-46, -80, 60, -80, 60, -40, -46, -40])} c={pants} seed={seed + 1} ink={9} />
          <Rect x={30} y={-70} w={30} h={70} r={10} c={pants} seed={seed + 2} ink={9} />
          <Rect x={-40} y={-70} w={30} h={70} r={10} c={pants} seed={seed + 3} ink={9} />
        </>
      ) : (
        <>
          <Rect x={-40} y={-legH} w={32} h={legH} r={12} c={pants} seed={seed + 2} ink={9} />
          <Rect x={8} y={-legH} w={32} h={legH} r={12} c={pants} seed={seed + 3} ink={9} />
          <Oval cx={-28} cy={-6} rx={26} ry={13} c={C.dark} ink={7} seed={seed + 4} />
          <Oval cx={28} cy={-6} rx={26} ry={13} c={C.dark} ink={7} seed={seed + 5} />
        </>
      )}
      {/* arms behind body */}
      <Stroke pts={arm(-1, aL)} c={shirt} w={22} seed={seed + 6} />
      <Stroke pts={arm(1, aR)} c={shirt} w={22} seed={seed + 7} />
      {hand(-1, aL)}{hand(1, aR)}
      {/* body */}
      <Shape pts={rectP(-56, hip - bodyH, 112, bodyH + 8, 26)} c={shirt} seed={seed + 8} ink={10} />
      {/* hair behind head */}
      {hairStyle === "long" ? <Shape pts={rectP(-hr - 6, hy - 10, hr * 2 + 12, hr * 2 + 30, hr * 0.8)} c={hair} seed={seed + 10} ink={9} /> : null}
      {hairStyle === "puffs" ? <><Oval cx={-hr - 8} cy={hy - hr * 0.5} rx={30} c={hair} ink={8} seed={seed + 11} /><Oval cx={hr + 8} cy={hy - hr * 0.5} rx={30} c={hair} ink={8} seed={seed + 12} /></> : null}
      {hairStyle === "bun" ? <Oval cx={0} cy={hy - hr - 18} rx={30} c={hair} ink={8} seed={seed + 13} /> : null}
      {/* head */}
      <Oval cx={0} cy={hy} rx={hr} ry={hr * 0.95} c={skin} seed={seed + 14} ink={10} gap={10} />
      {/* hair on top */}
      {hairStyle === "curly"
        ? <Shape pts={[...arc(0, hy, hr + 6, 180, 360, 16, hr * 0.98 + 6), { x: hr * 0.6, y: hy - hr * 0.35 }, { x: 0, y: hy - hr * 0.6 }, { x: -hr * 0.6, y: hy - hr * 0.35 }, { x: -hr - 6, y: hy }]} c={hair} seed={seed + 15} ink={9} gap={9} />
        : <Shape pts={[...arc(0, hy, hr + 4, 190, 350, 14, hr * 0.95 + 4), { x: hr * 0.4, y: hy - hr * 0.55 }, { x: -hr * 0.3, y: hy - hr * 0.45 }, { x: -hr * 0.95, y: hy - hr * 0.15 }]} c={hair} seed={seed + 15} ink={9} gap={9} />}
      <Face cx={0} cy={hy + 8} r={hr} mood={mood} blink={blink} />
    </g>
  );
};

// A cute, consistent AI robot: rounded body, a screen face, antenna bulb. Feet at (x, y).
export type RFace = "happy" | "think" | "error" | "question" | "wow" | "sad" | "talk";
export const Robot: React.FC<{ x: number; y: number; s?: number; face?: RFace; aL?: number; aR?: number; glow?: number; t?: number; draw?: number; hold?: React.ReactNode }> = ({ x, y, s = 1, face = "happy", aL = 20, aR = 20, glow = 0, t = 0, draw = 1, hold }) => {
  if (draw <= 0) return null;
  const screenC = face === "error" ? "#5a1018" : "#16305a";
  const eye = face === "error" ? C.red : "#7ef3ff";
  const arm = (side: number, ang: number): Pt[] => {
    const a = ((side * ang) * Math.PI) / 180;
    return [{ x: side * 95, y: -230 }, { x: side * 95 + Math.sin(a) * 70, y: -230 + Math.cos(a) * 70 }, { x: side * 95 + Math.sin(a) * 130, y: -230 + Math.cos(a) * 130 }];
  };
  const tip = (side: number, ang: number) => arm(side, ang)[2];
  const blinkOn = Math.floor(t / 4) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, draw * 2)}>
      {glow > 0 ? <circle cx={0} cy={-300} r={260} fill="#7ef3ff" opacity={0.18 * glow} /> : null}
      {/* legs + wheels */}
      <Rect x={-60} y={-80} w={34} h={60} r={10} c={C.grey} ink={9} seed={71} />
      <Rect x={26} y={-80} w={34} h={60} r={10} c={C.grey} ink={9} seed={72} />
      <Oval cx={-43} cy={-14} rx={36} ry={16} c={C.dark} ink={8} seed={73} />
      <Oval cx={43} cy={-14} rx={36} ry={16} c={C.dark} ink={8} seed={74} />
      {/* arms */}
      <Stroke pts={arm(-1, aL)} c={C.sky} w={26} seed={75} />
      <Stroke pts={arm(1, aR)} c={C.sky} w={26} seed={76} />
      <Oval cx={tip(-1, aL).x} cy={tip(-1, aL).y} rx={22} c={C.yellow} ink={8} seed={77} />
      <Oval cx={tip(1, aR).x} cy={tip(1, aR).y} rx={22} c={C.yellow} ink={8} seed={78} />
      {/* body */}
      <Shape pts={rectP(-100, -280, 200, 210, 40)} c={C.sky} seed={79} ink={11} />
      <Oval cx={0} cy={-185} rx={32} c={C.yellow} ink={8} seed={80} />
      <Shape pts={polyP([0, -206, 9, -190, 26, -188, 13, -176, 17, -160, 0, -168, -17, -160, -13, -176, -26, -188, -9, -190])} c={C.orange} ink={0} seed={81} />
      {/* head */}
      <Ink pts={[{ x: 0, y: -470 }, { x: 4, y: -530 }]} w={10} seed={82} />
      <Oval cx={4} cy={-545} rx={22} c={face === "error" ? C.red : C.yellow} ink={8} seed={83} />
      {face !== "error" && blinkOn ? <circle cx={4} cy={-545} r={36} fill={C.yellow} opacity={0.3} /> : null}
      <Shape pts={rectP(-130, -480, 260, 200, 50)} c="#8fd6ff" seed={84} ink={11} />
      <Oval cx={-138} cy={-380} rx={18} ry={34} c={C.orange} ink={8} seed={85} />
      <Oval cx={138} cy={-380} rx={18} ry={34} c={C.orange} ink={8} seed={86} />
      {/* the screen face */}
      <Shape pts={rectP(-100, -455, 200, 150, 32)} c={screenC} seed={87} ink={9} gap={11} />
      {face === "happy" || face === "talk" ? <>
        <Stroke pts={arc(-45, -385, 20, 200, 340, 8)} c={eye} w={10} outline={false} seed={88} />
        <Stroke pts={arc(45, -385, 20, 200, 340, 8)} c={eye} w={10} outline={false} seed={89} />
        {face === "talk" && Math.floor(t / 4) % 2 ? <Stroke pts={ellP(0, -342, 22, 12, 10)} c={eye} w={8} outline={false} seed={90} /> : <Stroke pts={arc(0, -352, 30, 20, 160, 8)} c={eye} w={10} outline={false} seed={90} />}
      </> : face === "think" ? <>
        <Stroke pts={[{ x: -62, y: -390 }, { x: -28, y: -390 }]} c={eye} w={12} outline={false} seed={88} />
        <circle cx={45} cy={-392} r={14} fill={eye} />
        <Stroke pts={[{ x: -24, y: -342 }, { x: 30, y: -350 }]} c={eye} w={10} outline={false} seed={90} />
      </> : face === "error" ? <>
        <Stroke pts={[{ x: -62, y: -410 }, { x: -28, y: -376 }]} c={eye} w={11} outline={false} seed={88} />
        <Stroke pts={[{ x: -28, y: -410 }, { x: -62, y: -376 }]} c={eye} w={11} outline={false} seed={89} />
        <Stroke pts={[{ x: 28, y: -410 }, { x: 62, y: -376 }]} c={eye} w={11} outline={false} seed={91} />
        <Stroke pts={[{ x: 62, y: -410 }, { x: 28, y: -376 }]} c={eye} w={11} outline={false} seed={92} />
        <Stroke pts={[{ x: -40, y: -340 }, { x: -20, y: -350 }, { x: 0, y: -340 }, { x: 20, y: -350 }, { x: 40, y: -340 }]} c={eye} w={9} outline={false} seed={93} />
      </> : face === "question" ? <>
        <circle cx={-45} cy={-392} r={13} fill={eye} />
        <circle cx={45} cy={-392} r={13} fill={eye} />
        <Stroke pts={[{ x: -24, y: -345 }, { x: 24, y: -345 }]} c={eye} w={10} outline={false} seed={90} />
      </> : face === "sad" ? <>
        <circle cx={-45} cy={-388} r={13} fill={eye} />
        <circle cx={45} cy={-388} r={13} fill={eye} />
        <Stroke pts={arc(0, -320, 30, 210, 330, 8)} c={eye} w={10} outline={false} seed={90} />
      </> : <>
        <circle cx={-45} cy={-392} r={18} fill={eye} />
        <circle cx={45} cy={-392} r={18} fill={eye} />
        <Stroke pts={ellP(0, -345, 14, 18, 10)} c={eye} w={8} outline={false} seed={90} />
      </>}
      {hold}
    </g>
  );
};

// a tablet with a glowing screen; children drawn inside the screen area (local coords, 0..w x 0..h)
export const Tablet: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; glow?: number; children?: React.ReactNode; screen?: string }> = ({ x, y, w = 240, h = 170, rot = 0, glow = 1, children, screen = "#16305a" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {glow > 0 ? <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} rx={40} fill="#7ef3ff" opacity={0.22 * glow} /> : null}
    <Rect x={-w / 2} y={-h / 2} w={w} h={h} r={18} c={C.dark} ink={10} seed={201} />
    <Rect x={-w / 2 + 16} y={-h / 2 + 16} w={w - 32} h={h - 32} r={8} c={screen} ink={6} seed={202} gap={10} />
    <g transform={`translate(${-w / 2 + 16} ${-h / 2 + 16})`}>{children}</g>
  </g>
);

export const QMark: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = C.red }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <CText x={0} y={60} size={190} c={c} text="?" />
  </g>
);

export const Star: React.FC<{ x: number; y: number; r?: number; c?: string; seed?: number }> = ({ x, y, r = 30, c = C.yellow, seed = 5 }) => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r;
    pts.push({ x: x + Math.cos(a) * rr, y: y + Math.sin(a) * rr });
  }
  return <Shape pts={pts} c={c} ink={7} seed={seed} gap={8} />;
};

export const Sun: React.FC<{ x: number; y: number; r?: number; t?: number }> = ({ x, y, r = 90, t = 0 }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2 + t * 0.01;
      return <Ink key={i} pts={[{ x: x + Math.cos(a) * (r + 22), y: y + Math.sin(a) * (r + 22) }, { x: x + Math.cos(a) * (r + 62), y: y + Math.sin(a) * (r + 62) }]} w={12} seed={i + 40} />;
    })}
    <Oval cx={x} cy={y} rx={r} c={C.yellow} ink={12} seed={44} />
  </g>
);

export const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = C.white }) => {
  const pts: Pt[] = [...arc(-60, 0, 50, 90, 270, 10), ...arc(0, -30, 60, 190, 350, 10), ...arc(70, 0, 45, 270, 450, 10)];
  pts.push(pts[0]);
  return <g transform={`translate(${x} ${y}) scale(${s})`}><Shape pts={pts} c={c} ink={9} seed={x} gap={12} /></g>;
};

export const Book: React.FC<{ x: number; y: number; s?: number; c?: string; rot?: number }> = ({ x, y, s = 1, c = C.red, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Rect x={-60} y={-40} w={120} h={80} r={6} c={c} ink={9} seed={x + 3} />
    <Rect x={-50} y={28} w={110} h={12} r={3} c={C.white} ink={6} seed={x + 4} />
    <Ink pts={[{ x: -30, y: -15 }, { x: 30, y: -15 }]} w={6} seed={x + 5} />
  </g>
);

// crayon sticks lying on the page (the style's signature props)
export const CrayonStick: React.FC<{ x: number; y: number; r: number; c: string }> = ({ x, y, r, c }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-120,-20 L60,-20 L104,-7 L118,0 L104,7 L60,20 L-120,20 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-100} y={-20} width={140} height={40} fill="#fff" opacity={0.25} />
    <path d="M-100,-20V20M40,-20V20" stroke={INK} strokeWidth={5} />
  </g>
);

// the page's ground strip + crayon sticks below the subtitle area
export const Ground: React.FC<{ y?: number; c?: string; sticks?: boolean }> = ({ y = 1120, c = C.grass, sticks = true }) => (
  <g>
    <WaxFill pts={rectP(-20, y, W + 40, 190)} c={c} gap={30} ang={12} w={24} bg seed={9} />
    <Ink pts={[{ x: -10, y }, { x: 540, y: y - 12 }, { x: W + 10, y }]} w={12} seed={8} />
    {sticks ? <>
      <CrayonStick x={190} y={1640} r={-8} c={C.red} />
      <CrayonStick x={540} y={1665} r={5} c={C.purple} />
      <CrayonStick x={890} y={1632} r={-14} c={C.grass} />
    </> : null}
  </g>
);

export { noise1 };
