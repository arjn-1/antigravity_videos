// Ep.11 "The Great Freeze": freezing effects drawn in the same Crayon Book language —
// waxy frost fills, ink ice-crystal branches, crayon snowflakes, icicles, cracks, a crayon thermometer,
// plus the props (buildings, cars, trees) that the freeze creeps over.
import React from "react";
import { C, INK, Ink, Oval, PAPER, Rect, Shape, Stroke, WaxFill, arc, dense, ellP, polyP, rectP } from "./kit";
import { Pt, noise1, rng } from "./core";

export const ICE = { L: "#e6f7ff", M: "#a9dcf6", D: "#4f9fd6", deep: "#1d5fa8", frost: "#f4fbff", night: "#14234a" };
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ramp = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const sm = (t: number) => { t = clamp01(t); return t * t * (3 - 2 * t); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// A crayon snowflake: six ink arms with little branches.
export const Flake: React.FC<{ x: number; y: number; r: number; rot?: number; c?: string; seed?: number; w?: number }> = ({ x, y, r, rot = 0, c = ICE.D, seed = 1, w }) => {
  const arms: Pt[][] = [];
  for (let i = 0; i < 6; i++) {
    const a = ((i * 60 + rot) * Math.PI) / 180;
    const ex = Math.cos(a), ey = Math.sin(a);
    arms.push([{ x, y }, { x: x + ex * r, y: y + ey * r }]);
    const bx = x + ex * r * 0.55, by = y + ey * r * 0.55;
    for (const s of [-1, 1]) {
      const b = a + s * 0.7;
      arms.push([{ x: bx, y: by }, { x: bx + Math.cos(b) * r * 0.32, y: by + Math.sin(b) * r * 0.32 }]);
    }
  }
  const sw = w ?? Math.max(3, r * 0.16);
  return (
    <g>
      {arms.map((p, i) => <path key={"o" + i} d={`M${p[0].x},${p[0].y}L${p[1].x},${p[1].y}`} stroke={PAPER} strokeWidth={sw + 5} strokeLinecap="round" />)}
      {arms.map((p, i) => <Ink key={i} pts={p} w={sw} c={c} seed={seed + i} amp={r * 0.04} />)}
    </g>
  );
};

// Falling snow: dots + a few big flakes; wind pushes sideways. Deterministic by frame.
export const Snowfall: React.FC<{ f: number; n?: number; speed?: number; wind?: number; seed?: number; big?: number; k?: number; y0?: number; y1?: number }> = ({
  f, n = 60, speed = 4, wind = 1, seed = 3, big = 6, k = 1, y0 = -40, y1 = 1960,
}) => {
  if (k <= 0) return null;
  const r = rng(seed);
  const span = y1 - y0;
  const items: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const x0 = r() * 1300 - 110, ph = r() * span, sp = speed * (0.6 + r() * 0.8), sz = 6 + r() * 9;
    if (i / n > k) continue;
    const y = y0 + ((ph + f * sp) % span);
    const x = ((x0 + f * wind * sp * 0.6 + Math.sin(f * 0.05 + i) * 18) % 1300 + 1300) % 1300 - 110;
    if (i < big) items.push(<Flake key={i} x={x} y={y} r={sz * 2.6} rot={f * 2 + i * 20} c={ICE.D} seed={i * 7 + seed} />);
    else items.push(<circle key={i} cx={x} cy={y} r={sz * 0.6} fill="#fff" stroke={ICE.D} strokeWidth={2.5} />);
  }
  return <g>{items}</g>;
};

// Frost creeping in from the frame edges: a waxy white-blue border with a jagged inner edge
// and ink crystal branches. k: 0 (none) .. 1 (heavy).
export const FrostEdge: React.FC<{ k: number; seed?: number }> = ({ k, seed = 5 }) => {
  if (k <= 0) return null;
  const depth = 60 + k * 300;
  const jag = (n: number, len: number, map: (t: number, d: number) => Pt) => {
    const out: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const d = depth * (0.55 + 0.45 * Math.abs(noise1(t * 7, seed + len))) * (i % 2 ? 0.75 : 1.1);
      out.push(map(t, d));
    }
    return out;
  };
  const top = [{ x: -20, y: -20 }, ...jag(18, 1, (t, d) => ({ x: -20 + t * 1120, y: d * 0.7 })), { x: 1100, y: -20 }];
  const bot = [{ x: -20, y: 1940 }, ...jag(18, 2, (t, d) => ({ x: -20 + t * 1120, y: 1920 - d * 0.7 })), { x: 1100, y: 1940 }];
  const lef = [{ x: -20, y: -20 }, ...jag(24, 3, (t, d) => ({ x: d * 0.55, y: -20 + t * 1960 })), { x: -20, y: 1940 }];
  const rig = [{ x: 1100, y: -20 }, ...jag(24, 4, (t, d) => ({ x: 1080 - d * 0.55, y: -20 + t * 1960 })), { x: 1100, y: 1940 }];
  const crystals: React.ReactNode[] = [];
  const r = rng(seed);
  for (let i = 0; i < 14; i++) {
    const side = i % 4;
    const t = r();
    const p = side === 0 ? { x: t * 1080, y: 0 } : side === 1 ? { x: t * 1080, y: 1920 } : side === 2 ? { x: 0, y: t * 1920 } : { x: 1080, y: t * 1920 };
    const dirA = side === 0 ? Math.PI / 2 : side === 1 ? -Math.PI / 2 : side === 2 ? 0 : Math.PI;
    const a = dirA + (r() - 0.5) * 0.9, L = depth * (0.9 + r() * 0.8);
    const e = { x: p.x + Math.cos(a) * L, y: p.y + Math.sin(a) * L };
    crystals.push(<Ink key={i} pts={[p, e]} w={6} c={ICE.D} seed={seed + i} />);
    for (let j = 1; j <= 3; j++) {
      const m = { x: p.x + Math.cos(a) * L * (j / 4), y: p.y + Math.sin(a) * L * (j / 4) };
      for (const s of [-1, 1]) {
        const b = a + s * 0.8, l = L * 0.22 * (1 - j / 5);
        crystals.push(<Ink key={`${i}-${j}-${s}`} pts={[m, { x: m.x + Math.cos(b) * l, y: m.y + Math.sin(b) * l }]} w={4} c={ICE.D} seed={seed + i * 9 + j} />);
      }
    }
  }
  return (
    <g opacity={Math.min(1, k * 2)}>
      {[top, bot, lef, rig].map((p, i) => (
        <g key={i}>
          <path d={`M${p.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join("L")}Z`} fill={ICE.frost} opacity={0.75} />
          <WaxFill pts={p} c={ICE.M} gap={22} ang={i % 2 ? 20 : 70} w={16} seed={seed + i} bg />
        </g>
      ))}
      {crystals}
    </g>
  );
};

// Icicles hanging under a ledge from x0..x1 at y; k grows them.
export const Icicles: React.FC<{ x0: number; x1: number; y: number; n?: number; len?: number; k?: number; seed?: number }> = ({ x0, x1, y, n = 6, len = 70, k = 1, seed = 2 }) => {
  if (k <= 0) return null;
  const r = rng(seed);
  const w = (x1 - x0) / n;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const cx = x0 + w * (i + 0.5), L = len * (0.5 + r() * 0.8) * k;
        return <Shape key={i} pts={polyP([cx - w * 0.38, y, cx + w * 0.38, y, cx, y + L])} c={ICE.M} ink={6} seed={seed * 10 + i} gap={8} w={9} />;
      })}
    </g>
  );
};

// A snow cap on top of a flat or sloped edge.
export const SnowCap: React.FC<{ x0: number; x1: number; y: number; h?: number; k?: number; seed?: number }> = ({ x0, x1, y, h = 34, k = 1, seed = 3 }) => {
  if (k <= 0) return null;
  const hh = h * k;
  const pts: Pt[] = [{ x: x0 - 8, y: y + 6 }, ...arc((x0 + x1) / 2, y + 4, (x1 - x0) / 2 + 10, 180, 360, 12, hh), { x: x1 + 8, y: y + 6 }];
  for (let i = 0; i < 4; i++) pts.push({ x: x1 - ((x1 - x0) * (i + 0.5)) / 4, y: y + 6 + (i % 2 ? hh * 0.5 : hh * 0.2) });
  pts.push(pts[0]);
  return <Shape pts={pts} c={C.white} ink={7} seed={seed} gap={10} w={11} />;
};

// A crack that draws itself along a jagged path with side splinters.
export const Crack: React.FC<{ from: Pt; to: Pt; k: number; seed?: number; w?: number; c?: string }> = ({ from, to, k, seed = 1, w = 7, c = INK }) => {
  if (k <= 0) return null;
  const r = rng(seed);
  const n = 9;
  const pts: Pt[] = [from];
  for (let i = 1; i < n; i++) {
    const t = i / n;
    pts.push({ x: from.x + (to.x - from.x) * t + (r() - 0.5) * 50, y: from.y + (to.y - from.y) * t + (r() - 0.5) * 50 });
  }
  pts.push(to);
  const m = Math.max(2, Math.ceil(pts.length * k));
  const main = pts.slice(0, m);
  return (
    <g>
      <Ink pts={main} w={w} c={c} seed={seed} />
      {main.slice(1, -1).filter((_, i) => i % 2 === 0).map((p, i) => (
        <Ink key={i} pts={[p, { x: p.x + (r() - 0.5) * 90, y: p.y + (r() - 0.5) * 90 }]} w={w * 0.6} c={c} seed={seed + i + 30} />
      ))}
    </g>
  );
};

// Crayon thermometer; temp in °C (−50..40). Mercury goes red → blue as it drops.
export const Thermometer: React.FC<{ x: number; y: number; s?: number; temp: number; shake?: number }> = ({ x, y, s = 1, temp, shake = 0 }) => {
  const H0 = 520, top = -H0;
  const t = clamp01((temp + 50) / 90);
  const lvl = -60 - t * (H0 - 120);
  const col = temp > 10 ? C.red : temp > -5 ? C.orange : ICE.D;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${s})`}>
      <Rect x={-46} y={top} w={92} h={H0} r={46} c={C.white} ink={11} seed={71} />
      <Rect x={-16} y={lvl} w={32} h={-lvl - 20} r={10} c={col} ink={0} seed={72} gap={9} />
      <Oval cx={0} cy={0} rx={70} c={col} ink={11} seed={73} />
      {[40, 20, 0, -20, -40].map((v, i) => {
        const yy = -60 - ((v + 50) / 90) * (H0 - 120);
        return (
          <g key={v}>
            <Ink pts={[{ x: 46, y: yy }, { x: 76, y: yy }]} w={6} seed={74 + i} />
            <text x={88} y={yy + 14} fontFamily="Lilita One" fontSize={40} fill={INK}>{v}°</text>
          </g>
        );
      })}
    </g>
  );
};

// Skyscraper/building: wax fill, window grid, optional frost amount (ice coat + icicles + snow cap).
export const Building: React.FC<{ x: number; y: number; w: number; h: number; c: string; frost?: number; seed?: number; lit?: number }> = ({ x, y, w, h, c, frost = 0, seed = 1, lit = 0 }) => {
  const cols = Math.max(2, Math.floor(w / 70)), rows = Math.max(2, Math.floor(h / 90));
  const wx = w / cols, wy = h / rows;
  const r = rng(seed);
  return (
    <g>
      <Rect x={x} y={y - h} w={w} h={h} r={6} c={c} seed={seed} />
      {Array.from({ length: cols * rows }, (_, i) => {
        const cx = i % cols, cy = Math.floor(i / cols);
        if (cy === rows - 1 && cx === Math.floor(cols / 2)) return null;
        const on = r() < lit;
        return <Rect key={i} x={x + cx * wx + wx * 0.22} y={y - h + cy * wy + wy * 0.22} w={wx * 0.56} h={wy * 0.5} r={4} c={on ? C.yellow : frost > 0.5 ? ICE.L : C.sky} ink={6} seed={seed * 50 + i} gap={9} />;
      })}
      {frost > 0 ? (
        <g opacity={Math.min(1, frost * 1.4)}>
          <WaxFill pts={rectP(x, y - h * frost, w, h * frost)} c={ICE.M} gap={26} ang={110} w={14} seed={seed + 3} />
          <SnowCap x0={x} x1={x + w} y={y - h} h={40} k={frost} seed={seed + 5} />
          <Icicles x0={x + 10} x1={x + w - 10} y={y - h + 8} n={Math.max(3, Math.floor(w / 40))} len={80} k={frost} seed={seed + 7} />
        </g>
      ) : null}
    </g>
  );
};

// A small car facing right; snow piles on it as `snow` goes 0..1.
export const Car: React.FC<{ x: number; y: number; c: string; s?: number; snow?: number; frost?: number; seed?: number; wheel?: number; flip?: boolean }> = ({ x, y, c, s = 1, snow = 0, frost = 0, seed = 1, wheel = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <Shape pts={polyP([-130, -40, -100, -40, -60, -100, 60, -100, 100, -40, 130, -40, 130, 0, -130, 0])} c={c} seed={seed} />
    <Rect x={-50} y={-90} w={45} h={44} r={6} c={frost > 0.4 ? ICE.L : C.sky} ink={6} seed={seed + 1} gap={9} />
    <Rect x={5} y={-90} w={45} h={44} r={6} c={frost > 0.4 ? ICE.L : C.sky} ink={6} seed={seed + 2} gap={9} />
    {[-80, 80].map((wx, i) => (
      <g key={wx} transform={`rotate(${wheel} ${wx} 0)`}>
        <Oval cx={wx} cy={0} rx={30} c={C.dark} ink={8} seed={seed + 3 + i} gap={8} />
        <Ink pts={[{ x: wx - 18, y: 0 }, { x: wx + 18, y: 0 }]} w={5} c={C.grey} seed={seed + 9 + i} />
      </g>
    ))}
    {frost > 0 ? <g opacity={frost}><WaxFill pts={polyP([-130, -40, -100, -40, -60, -100, 60, -100, 100, -40, 130, -40, 130, 0, -130, 0])} c={ICE.M} gap={22} ang={120} w={12} seed={seed + 5} /></g> : null}
    {snow > 0 ? <Shape pts={[...arc(0, -96, 150 * Math.min(1, 0.5 + snow), 180, 360, 14, 40 + 110 * snow), { x: 150, y: -10 }, { x: -150, y: -10 }, { x: -150 * Math.min(1, 0.5 + snow), y: -96 }]} c={C.white} ink={8} seed={seed + 6} gap={12} /> : null}
  </g>
);

// A round crayon tree; snow covers the canopy as snow 0..1; green→white-blue.
export const Tree: React.FC<{ x: number; y: number; s?: number; snow?: number; seed?: number; pine?: boolean; c?: string }> = ({ x, y, s = 1, snow = 0, seed = 1, pine, c = C.grass }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Rect x={-18} y={-120} w={36} h={120} r={6} c={C.brown} seed={seed} gap={10} />
    {pine ? (
      <>
        {[0, 1, 2].map((i) => <Shape key={i} pts={polyP([-110 + i * 22, -100 - i * 80, 110 - i * 22, -100 - i * 80, 0, -230 - i * 80])} c={snow > 0.7 ? ICE.L : c} seed={seed + i + 1} gap={12} />)}
        {snow > 0 ? [0, 1, 2].map((i) => <Shape key={"s" + i} pts={polyP([-60 + i * 12, -175 - i * 80, 60 - i * 12, -175 - i * 80, 0, -230 - i * 80])} c={C.white} ink={7} seed={seed + 10 + i} gap={10} />).slice(0, Math.ceil(snow * 3)) : null}
      </>
    ) : (
      <>
        <Oval cx={0} cy={-210} rx={120} ry={110} c={snow > 0.7 ? ICE.L : c} seed={seed + 1} />
        {snow > 0 ? <Shape pts={[...arc(0, -210, 124, 190, 350, 14, 114), { x: 90, y: -250 + 40 * (1 - snow) }, { x: 0, y: -235 + 50 * (1 - snow) }, { x: -90, y: -250 + 40 * (1 - snow) }]} c={C.white} ink={8} seed={seed + 2} gap={10} /> : null}
      </>
    )}
  </g>
);

// Breath puff (cold air) rising from a mouth position.
export const Breath: React.FC<{ x: number; y: number; f: number; period?: number; off?: number }> = ({ x, y, f, period = 50, off = 0 }) => {
  const t = ((f + off) % period) / period;
  if (t > 0.7) return null;
  const k = t / 0.7;
  return <g opacity={1 - k}><Oval cx={x + k * 50} cy={y - k * 40} rx={18 + k * 26} ry={12 + k * 16} c={ICE.frost} ink={5} seed={9} gap={8} w={8} /></g>;
};

// Winter gear over a Kid at (x,y,s): beanie + scarf. Matches Kid's head geometry.
export const Winter: React.FC<{ x: number; y: number; s?: number; adult?: boolean; hat?: string; scarf?: string; flip?: boolean; seed?: number }> = ({ x, y, s = 1, adult, hat = C.red, scarf = C.yellow, flip, seed = 1 }) => {
  const legH = adult ? 150 : 100, bodyH = adult ? 170 : 130, hr = adult ? 62 : 70;
  const hip = -legH, hy = hip - bodyH - hr + 18, neck = hip - bodyH + 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Shape pts={[...arc(0, hy - hr * 0.5, hr + 8, 180, 360, 14, hr * 0.62), { x: hr + 10, y: hy - hr * 0.5 }, { x: -hr - 10, y: hy - hr * 0.5 }]} c={hat} seed={seed} gap={10} />
      <Rect x={-hr - 12} y={hy - hr * 0.5 - 14} w={(hr + 12) * 2} h={26} r={12} c={C.white} ink={8} seed={seed + 1} gap={9} />
      <Oval cx={0} cy={hy - hr * 1.18} rx={18} c={C.white} ink={7} seed={seed + 2} gap={8} />
      <Rect x={-60} y={neck - 18} w={120} h={34} r={14} c={scarf} ink={9} seed={seed + 3} gap={9} />
      <Rect x={18} y={neck + 6} w={32} h={80} r={10} c={scarf} ink={9} seed={seed + 4} gap={9} />
    </g>
  );
};

// The icy wave front: a jagged pale-blue band sweeping across at x = wx, with sparkles.
export const IceWave: React.FC<{ wx: number; seed?: number }> = ({ wx, seed = 4 }) => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 24; i++) {
    const y = -40 + (i / 24) * 2000;
    pts.push({ x: wx + noise1(i * 0.9, seed) * 60 + (i % 2 ? 30 : -10), y });
  }
  const band = [...pts, ...pts.slice().reverse().map((p) => ({ x: p.x - 140, y: p.y }))];
  band.push(band[0]);
  return (
    <g>
      <path d={`M${band.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join("L")}Z`} fill={ICE.frost} opacity={0.6} />
      <WaxFill pts={band} c={ICE.M} gap={18} ang={80} w={14} seed={seed} />
      <Stroke pts={pts} c={C.white} w={18} seed={seed + 1} />
      {pts.filter((_, i) => i % 3 === 0).map((p, i) => <Flake key={i} x={p.x + 20} y={p.y} r={22 + (i % 3) * 8} rot={i * 17} c={ICE.D} seed={seed + i} />)}
    </g>
  );
};
export { dense, ellP };
