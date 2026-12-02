// Ep.11 S2/S3 helpers: crayon animals and props (deer, rabbit, fox, bird, pipe, window, mountain, crop plant, feeder).
import React from "react";
import { C, INK, Ink, Oval, Rect, Shape, Stroke, WaxFill, arc, polyP, rectP } from "./kit";
import { ICE, SnowCap } from "./ice";
import { Pt } from "./core";

export const cam = (z: number, cx: number, cy: number, sx = 540, sy = 800) => `translate(${sx} ${sy}) scale(${z}) translate(${-cx} ${-cy})`;
export const jit = (f: number, a: number, seed = 0) => Math.sin(f * 2.3 + seed) * a;

// Deer facing right, feet at (0,0). step animates legs; shiver jitter by caller.
export const Deer: React.FC<{ x: number; y: number; s?: number; step?: number; head?: number; flip?: boolean; seed?: number }> = ({ x, y, s = 1, step = 0, head = 0, flip, seed = 1 }) => {
  const g = Math.sin(step) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {[[-60, g], [-38, -g], [42, -g], [64, g]].map(([lx, o], i) => <Stroke key={i} pts={[{ x: lx, y: -110 }, { x: lx + o * 0.5, y: -55 }, { x: lx + o, y: 0 }]} c={C.brown} w={12} seed={seed + i} />)}
      <Oval cx={0} cy={-135} rx={95} ry={45} c={C.orange} seed={seed + 5} />
      <g transform={`rotate(${head} 70 -150)`}>
        <Stroke pts={[{ x: 70, y: -150 }, { x: 100, y: -215 }]} c={C.orange} w={30} seed={seed + 6} />
        <Oval cx={118} cy={-232} rx={36} ry={26} c={C.orange} seed={seed + 7} />
        <Oval cx={140} cy={-232} rx={6} c={INK} ink={0} seed={seed + 8} />
        <Oval cx={112} cy={-236} rx={5} c={INK} ink={0} seed={seed + 9} />
        <Ink pts={[{ x: 100, y: -252 }, { x: 88, y: -300 }, { x: 70, y: -312 }]} w={7} c={C.brown} seed={seed + 10} />
        <Ink pts={[{ x: 92, y: -284 }, { x: 110, y: -300 }]} w={6} c={C.brown} seed={seed + 11} />
        <Ink pts={[{ x: 118, y: -256 }, { x: 132, y: -304 }, { x: 150, y: -316 }]} w={7} c={C.brown} seed={seed + 12} />
      </g>
      {[[-30, -150], [10, -160], [-60, -128], [30, -130]].map(([px, py], i) => <Oval key={i} cx={px} cy={py} rx={9} c={C.cream} ink={0} seed={seed + 20 + i} gap={6} />)}
    </g>
  );
};

export const Rabbit: React.FC<{ x: number; y: number; s?: number; hop?: number; dive?: number; seed?: number }> = ({ x, y, s = 1, hop = 0, dive = 0, seed = 1 }) => {
  const hy = -Math.max(0, Math.sin(hop)) * 40;
  return (
    <g transform={`translate(${x} ${y + hy}) rotate(${dive * 70}) scale(${s})`}>
      <Oval cx={0} cy={-45} rx={55} ry={40} c={C.grey} seed={seed} />
      <Oval cx={-55} cy={-50} rx={16} c={C.white} seed={seed + 1} gap={7} />
      <Oval cx={45} cy={-80} rx={32} ry={28} c={C.grey} seed={seed + 2} />
      <Shape pts={[...arc(36, -130, 12, 0, 360, 10, 40)]} c={C.grey} seed={seed + 3} ink={7} gap={8} />
      <Shape pts={[...arc(58, -128, 12, 0, 360, 10, 38)]} c={C.grey} seed={seed + 4} ink={7} gap={8} />
      <Oval cx={58} cy={-84} rx={5} c={INK} ink={0} seed={seed + 5} />
      <Oval cx={76} cy={-74} rx={6} c={C.pink} ink={4} seed={seed + 6} gap={5} />
    </g>
  );
};

export const Fox: React.FC<{ x: number; y: number; s?: number; step?: number; flip?: boolean; seed?: number; sniff?: number }> = ({ x, y, s = 1, step = 0, flip, seed = 1, sniff = 0 }) => {
  const g = Math.sin(step) * 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Shape pts={[{ x: -70, y: -70 }, { x: -150, y: -90 }, { x: -190, y: -50 }, { x: -150, y: -40 }, { x: -70, y: -50 }, { x: -70, y: -70 }]} c={C.orange} seed={seed} />
      <Shape pts={polyP([-190, -50, -165, -70, -150, -40])} c={C.white} seed={seed + 1} ink={6} gap={7} />
      {[[-45, g], [-25, -g], [30, -g], [50, g]].map(([lx, o], i) => <Stroke key={i} pts={[{ x: lx, y: -60 }, { x: lx + o, y: 0 }]} c={C.dark} w={11} seed={seed + 2 + i} />)}
      <Oval cx={0} cy={-80} rx={80} ry={36} c={C.orange} seed={seed + 7} />
      <g transform={`rotate(${sniff * 25} 70 -100)`}>
        <Shape pts={polyP([50, -130, 110, -120, 150, -95, 100, -80, 60, -90])} c={C.orange} seed={seed + 8} />
        <Shape pts={polyP([60, -128, 70, -170, 88, -126])} c={C.orange} seed={seed + 9} ink={7} gap={7} />
        <Oval cx={152} cy={-96} rx={7} c={INK} ink={0} seed={seed + 10} />
        <Oval cx={100} cy={-112} rx={5} c={INK} ink={0} seed={seed + 11} />
      </g>
    </g>
  );
};

export const Bird: React.FC<{ x: number; y: number; s?: number; peck?: number; flap?: number; seed?: number; c?: string }> = ({ x, y, s = 1, peck = 0, flap = 0, seed = 1, c = C.red }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Ink pts={[{ x: -6, y: 0 }, { x: -10, y: -20 }]} w={5} c={C.orange} seed={seed} />
    <Ink pts={[{ x: 10, y: 0 }, { x: 8, y: -20 }]} w={5} c={C.orange} seed={seed + 1} />
    <Oval cx={0} cy={-45} rx={38} ry={28} c={c} seed={seed + 2} gap={8} />
    <g transform={`rotate(${peck * 50} 20 -60)`}>
      <Oval cx={30} cy={-68} rx={20} c={c} seed={seed + 3} gap={7} />
      <Shape pts={polyP([46, -72, 66, -66, 46, -60])} c={C.yellow} seed={seed + 4} ink={5} gap={5} />
      <Oval cx={34} cy={-72} rx={4} c={INK} ink={0} seed={seed + 5} />
    </g>
    <Shape pts={polyP([-20, -55, 10, -50 - flap * 40, 15, -40])} c={c} seed={seed + 6} ink={6} gap={7} />
  </g>
);

// A horizontal water pipe on a wall, from x0..x1 at y.
export const Pipe: React.FC<{ x0: number; x1: number; y: number; frost: number; seed?: number }> = ({ x0, x1, y, frost, seed = 1 }) => (
  <g>
    <Rect x={x0} y={y - 65} w={x1 - x0} h={130} r={30} c={C.grey} seed={seed} />
    {frost > 0 ? <g opacity={Math.min(1, frost * 1.5)}><WaxFill pts={rectP(x0, y - 65, (x1 - x0) * frost, 130)} c={ICE.D} gap={14} ang={120} w={11} seed={seed + 5} /></g> : null}
    {[x0 + 160, x1 - 160].map((jx, i) => <Rect key={i} x={jx - 34} y={y - 82} w={68} h={164} r={12} c={C.dark} seed={seed + i + 1} gap={9} />)}
  </g>
);

// A window frame with panes; the frost amount paints the glass edges.
export const Window: React.FC<{ x: number; y: number; w: number; h: number; frost: number; seed?: number; sky?: string }> = ({ x, y, w, h, frost, seed = 1, sky = "#8fc8ee" }) => (
  <g>
    <Rect x={x - 22} y={y - 22} w={w + 44} h={h + 44} r={10} c={C.brown} seed={seed} />
    <Rect x={x} y={y} w={w} h={h} r={4} c={sky} seed={seed + 1} gap={18} />
    {frost > 0 ? (
      <g>
        {[0, 1, 2, 3].map((i) => {
          const d = 40 + frost * Math.min(w, h) * 0.42;
          const pts = i === 0 ? polyP([x, y, x + w, y, x + w - d * 0.4, y + d * 0.6, x + w * 0.5, y + d, x + d * 0.4, y + d * 0.6])
            : i === 1 ? polyP([x, y + h, x + w, y + h, x + w - d * 0.4, y + h - d * 0.6, x + w * 0.5, y + h - d, x + d * 0.4, y + h - d * 0.6])
            : i === 2 ? polyP([x, y, x, y + h, x + d * 0.7, y + h * 0.7, x + d, y + h * 0.5, x + d * 0.7, y + h * 0.3])
            : polyP([x + w, y, x + w, y + h, x + w - d * 0.7, y + h * 0.7, x + w - d, y + h * 0.5, x + w - d * 0.7, y + h * 0.3]);
          return <Shape key={i} pts={pts} c={ICE.L} ink={0} seed={seed + 10 + i} gap={14} w={14} />;
        })}
      </g>
    ) : null}
    <Ink pts={[{ x: x + w / 2, y }, { x: x + w / 2, y: y + h }]} w={14} c={C.brown} seed={seed + 3} />
    <Ink pts={[{ x, y: y + h / 2 }, { x: x + w, y: y + h / 2 }]} w={14} c={C.brown} seed={seed + 4} />
  </g>
);

export const Mountain: React.FC<{ x: number; y: number; w: number; h: number; c?: string; seed?: number }> = ({ x, y, w, h, c = C.purple, seed = 1 }) => (
  <g>
    <Shape pts={polyP([x - w / 2, y, x - w * 0.08, y - h, x + w * 0.05, y - h * 0.94, x + w / 2, y])} c={c} seed={seed} gap={22} w={18} />
    <Shape pts={polyP([x - w * 0.08, y - h, x + w * 0.05, y - h * 0.94, x + w * 0.16, y - h * 0.62, x + w * 0.04, y - h * 0.7, x - w * 0.06, y - h * 0.6, x - w * 0.2, y - h * 0.64])} c={C.white} seed={seed + 1} ink={8} gap={12} />
  </g>
);

// A crop plant (corn-like) whose health 1 = green & upright, 0 = frozen white/brown, drooped.
export const Plant: React.FC<{ x: number; y: number; s?: number; health: number; frost: number; seed?: number }> = ({ x, y, s = 1, health, frost, seed = 1 }) => {
  const droop = (1 - health) * 60;
  const col = frost > 0.6 ? (health < 0.5 ? "#b08a5a" : ICE.L) : C.grass;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Stroke pts={[{ x: 0, y: 0 }, { x: droop * 0.3, y: -90 }, { x: droop, y: -170 + droop * 0.8 }]} c={col} w={12} seed={seed} />
      <Shape pts={[{ x: 0, y: -60 }, { x: -60, y: -100 + droop }, { x: -10, y: -80 }, { x: 0, y: -60 }]} c={col} seed={seed + 1} ink={6} gap={7} />
      <Shape pts={[{ x: droop * 0.2, y: -100 }, { x: 60, y: -140 + droop * 1.2 }, { x: 14, y: -118 }, { x: droop * 0.2, y: -100 }]} c={col} seed={seed + 2} ink={6} gap={7} />
      {health > 0.4 ? <Oval cx={droop * 0.4 + 14} cy={-120 + droop * 0.5} rx={12} ry={26} c={frost > 0.6 ? ICE.M : C.yellow} ink={6} seed={seed + 3} gap={6} /> : null}
    </g>
  );
};

export const Feeder: React.FC<{ x: number; y: number; seed?: number; snow?: number }> = ({ x, y, seed = 1, snow = 1 }) => (
  <g>
    <Rect x={x - 8} y={y} w={16} h={300} r={4} c={C.brown} seed={seed} gap={8} />
    <Rect x={x - 90} y={y - 20} w={180} h={30} r={6} c={C.brown} seed={seed + 1} gap={9} />
    <Shape pts={polyP([x - 110, y - 100, x, y - 160, x + 110, y - 100])} c={C.red} seed={seed + 2} />
    <Ink pts={[{ x: x - 70, y: y - 100 }, { x: x - 70, y: y - 20 }]} w={8} seed={seed + 3} />
    <Ink pts={[{ x: x + 70, y: y - 100 }, { x: x + 70, y: y - 20 }]} w={8} seed={seed + 4} />
    <SnowCap x0={x - 110} x1={x + 110} y={y - 140} h={40} k={snow} seed={seed + 5} />
  </g>
);
export type { Pt };
