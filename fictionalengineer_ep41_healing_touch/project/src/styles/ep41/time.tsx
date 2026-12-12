// Ep37 time kit: a rain-wet night city that can be frozen by a travelling time wave, plus the four repo styles adapted to 1080×1920:
//   Style 23 Cut-out collage (originals.tsx CutOut): Rough displacement + paper drop shadow, Paper grain, jitter "moved on threes".
//   Style 31 Silkscreen (print.tsx Silkscreen): flat inks with salt-mesh filters ss-m1..4, raysPath sunburst, misregistration, multiply shadow ink.
//   Style 39 Memphis diorama (graphic-and-cinema.tsx MemphisDiorama): pink/teal/yellow/purple/black, squiggle + stripe patterns, extruded laminate.
//   Style 01 Whiteboard (originals.tsx Whiteboard): marker strokes revealed by pathLength dash, a marker pen that follows the stroke head.
import React from "react";
import { clamp, hash, lerp, sm, W, H } from "./kit";

/* ======================= time ======================= */
// A wave starts at frame f0 from (cx,cy) and travels at `speed` px/frame. kind "stop" freezes what it passes, "go" releases it.
export type Wave = { f0: number; cx: number; cy: number; speed: number; kind: "stop" | "go" };
// Local time of an object at (x,y): frames it has actually lived. Objects freeze when a stop wave passes and resume when a go wave passes.
export const tau = (f: number, x: number, y: number, waves: Wave[] = []) => {
  let t = 0, last = -1e9, running = true;
  const ev = waves.map((w) => ({ at: w.f0 + Math.hypot(x - w.cx, y - w.cy) / w.speed, kind: w.kind })).sort((a, b) => a.at - b.at);
  let cur = -1e9;
  // integrate from -inf: assume running before the first event; return relative frame count usable as a phase
  let acc = 0; let since = 0;
  for (const e of ev) {
    if (e.at > f) break;
    if (running && e.kind === "stop") { acc += e.at - since; since = e.at; running = false; }
    else if (!running && e.kind === "go") { since = e.at; running = true; }
  }
  if (running) acc += f - since;
  void t; void last; void cur;
  return acc;
};
export const isFrozen = (f: number, x: number, y: number, waves: Wave[] = []) => {
  let fr = false;
  const ev = waves.map((w) => ({ at: w.f0 + Math.hypot(x - w.cx, y - w.cy) / w.speed, kind: w.kind })).sort((a, b) => a.at - b.at);
  for (const e of ev) { if (e.at > f) break; fr = e.kind === "stop"; }
  return fr;
};
export const waveR = (f: number, w: Wave) => Math.max(0, (f - w.f0) * w.speed);

/* ======================= night city ======================= */
export const NIGHT = { sky0: "#0b1424", sky1: "#1d3350", sky2: "#3c4f6e", glow: "#ffb76b", lamp: "#ffd9a0", wet: "#0e1520", blue: "#9fdcff" };
type Bld = { x: number; w: number; h: number; c: string; win: { x: number; y: number; on: boolean; c: string }[] };
const buildings = (seed: number, n: number, x0: number, x1: number, hmin: number, hmax: number, cols: string[]) => {
  const out: Bld[] = [];
  let x = x0;
  let i = 0;
  while (x < x1) {
    const w = 120 + hash(seed + i * 3.1) * 170, h = hmin + hash(seed + i * 7.7) * (hmax - hmin);
    const win: Bld["win"] = [];
    for (let wy = 40; wy < h - 30; wy += 46) for (let wx = 18; wx < w - 26; wx += 34) {
      const r = hash(seed * 11 + i * 101 + wx * 0.37 + wy * 1.13);
      win.push({ x: wx, y: wy, on: r > 0.42, c: r > 0.86 ? "#bfe0ff" : r > 0.7 ? "#ffe2a8" : "#ffc77a" });
    }
    out.push({ x, w, h, c: cols[i % cols.length], win });
    x += w + 6 + hash(seed + i) * 20; i++;
    if (i > n) break;
  }
  return out;
};
const FAR = buildings(3, 40, -200, 1500, 380, 820, ["#18263b", "#1c2b42", "#152236"]);
const NEAR = buildings(9, 30, -260, 1600, 520, 1060, ["#101a2a", "#0f1826", "#131e30"]);
// Skyline + street at a horizon line (street level y = ground). px = horizontal parallax offset.
export const NightCity: React.FC<{ f: number; ground?: number; px?: number; rain?: number; frozen?: boolean; tint?: number; id?: string }> = ({ f, ground = 1240, px = 0, tint = 0, id = "nc" }) => {
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={NIGHT.sky0} /><stop offset="0.55" stopColor={NIGHT.sky1} /><stop offset="1" stopColor={NIGHT.sky2} /></linearGradient>
        <linearGradient id={`${id}-road`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2433" /><stop offset="1" stopColor="#070b12" /></linearGradient>
        <radialGradient id={`${id}-lamp`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={NIGHT.lamp} stopOpacity={0.55} /><stop offset="1" stopColor={NIGHT.lamp} stopOpacity={0} /></radialGradient>
        <radialGradient id={`${id}-haze`} cx="0.5" cy="1" r="0.8"><stop offset="0" stopColor="#ff9a5a" stopOpacity={0.35} /><stop offset="1" stopColor="#ff9a5a" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={W} height={ground + 10} fill={`url(#${id}-sky)`} />
      <ellipse cx={540} cy={ground} rx={900} ry={500} fill={`url(#${id}-haze)`} />
      <g transform={`translate(${px * 0.3} 0)`}>
        {FAR.map((b, i) => (
          <g key={i} transform={`translate(${b.x} ${ground - 120 - b.h})`}>
            <rect width={b.w} height={b.h + 120} fill={b.c} />
            {b.win.map((w, k) => (w.on ? <rect key={k} x={w.x} y={w.y} width={14} height={20} fill={w.c} opacity={0.55} /> : null))}
          </g>
        ))}
      </g>
      <g transform={`translate(${px * 0.6} 0)`}>
        {NEAR.map((b, i) => (
          <g key={i} transform={`translate(${b.x} ${ground - b.h})`}>
            <rect width={b.w} height={b.h} fill={b.c} />
            <rect width={b.w} height={8} fill="#24334b" />
            {b.win.map((w, k) => (w.on ? <rect key={k} x={w.x} y={w.y} width={18} height={26} fill={w.c} opacity={0.8} /> : <rect key={k} x={w.x} y={w.y} width={18} height={26} fill="#0a111c" />))}
            {/* shop front at street level */}
            <rect x={10} y={b.h - 130} width={b.w - 20} height={120} fill={i % 3 ? "#2b1d14" : "#14263a"} />
            <rect x={18} y={b.h - 122} width={b.w - 36} height={86} fill={i % 3 ? "#ffcf8a" : "#9fd6ff"} opacity={0.55} />
            <rect x={10} y={b.h - 150} width={b.w - 20} height={22} fill={["#c0392b", "#1f6f8b", "#d9a441"][i % 3]} />
          </g>
        ))}
      </g>
      {/* sidewalk + road */}
      <rect x={0} y={ground} width={W} height={70} fill="#2a3242" />
      <rect x={0} y={ground + 70} width={W} height={H - ground - 70} fill={`url(#${id}-road)`} />
      <rect x={0} y={ground + 66} width={W} height={8} fill="#5a6476" />
      {/* reflections of shop light on the wet road */}
      <g transform={`translate(${px * 0.6} 0)`} opacity={0.35}>
        {NEAR.map((b, i) => <rect key={i} x={b.x + 18} y={ground + 80} width={b.w - 36} height={260} fill={i % 3 ? "#ffcf8a" : "#9fd6ff"} opacity={0.3} />)}
      </g>
      {/* street lamps */}
      <g transform={`translate(${px} 0)`}>
        {[-160, 300, 760, 1220].map((x, i) => (
          <g key={i}>
            <rect x={x - 6} y={ground - 520} width={12} height={540} fill="#0c111a" />
            <path d={`M${x},${ground - 520} q0,-30 60,-30 h20`} stroke="#0c111a" strokeWidth={10} fill="none" />
            <rect x={x + 62} y={ground - 556} width={44} height={14} rx={6} fill="#ffe6b8" />
            <ellipse cx={x + 84} cy={ground - 470} rx={170} ry={230} fill={`url(#${id}-lamp)`} />
            <ellipse cx={x + 84} cy={ground + 260} rx={30} ry={180} fill={NIGHT.lamp} opacity={0.18} />
          </g>
        ))}
      </g>
      {tint > 0 ? <rect width={W} height={H} fill="#7fc8ff" opacity={tint * 0.12} style={{ mixBlendMode: "screen" }} /> : null}
    </g>
  );
};
// Zebra crossing in perspective on the road
export const Crossing: React.FC<{ y0: number; y1: number; px?: number }> = ({ y0, y1, px = 0 }) => (
  <g opacity={0.85}>
    {Array.from({ length: 7 }, (_, i) => {
      const t0 = i / 7, t1 = (i + 0.55) / 7;
      const ya = lerp(y0, y1, t0), yb = lerp(y0, y1, t1);
      const wA = lerp(700, 1300, t0), wB = lerp(700, 1300, t1);
      return <path key={i} d={`M${540 + px - wA / 2},${ya} H${540 + px + wA / 2} L${540 + px + wB / 2},${yb} H${540 + px - wB / 2} Z`} fill="#d9dde3" opacity={0.75} />;
    })}
  </g>
);

/* ======================= rain ======================= */
// Drops fall when their local time runs, hang as beads when frozen. Region: x0..x1, y0..y1 (screen).
export const Rain: React.FC<{ f: number; waves?: Wave[]; n?: number; seed?: number; x0?: number; x1?: number; y0?: number; y1?: number; speed?: number; size?: number; op?: number; px?: number; py?: number; glint?: string }> = ({
  f, waves = [], n = 160, seed = 1, x0 = -40, x1 = W + 40, y0 = -60, y1 = H, speed = 46, size = 1, op = 0.7, px = 0, py = 0, glint = NIGHT.lamp,
}) => {
  const span = y1 - y0;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + hash(seed * 13 + i * 1.7) * (x1 - x0) + px;
        const ph = hash(seed * 7 + i * 3.3) * span;
        // distance for wave timing measured at the drop's column + mid height (stable)
        const t = tau(f, x, y0 + span / 2, waves);
        const y = y0 + ((ph + t * speed) % span) + py;
        const fr = isFrozen(f, x, y0 + span / 2, waves);
        const s = size * (0.6 + hash(i * 9.1 + seed) * 0.8);
        if (fr) {
          const tw = 0.5 + 0.5 * Math.sin(f * 0.15 + i);
          return (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={3.4 * s} ry={5 * s} fill="#cfe9ff" opacity={op * 0.75} />
              <circle cx={x - 1.2 * s} cy={y - 1.8 * s} r={1.3 * s} fill="#fff" opacity={0.9} />
              {i % 5 === 0 ? <circle cx={x} cy={y} r={7 * s} fill={glint} opacity={0.18 * tw} /> : null}
            </g>
          );
        }
        return <line key={i} x1={x} y1={y} x2={x - 3 * s} y2={y - 42 * s} stroke="#cfe9ff" strokeWidth={2 * s} opacity={op * 0.55} strokeLinecap="round" />;
      })}
    </g>
  );
};
// Big foreground drops for close-ups (camera moving between them)
export const BigDrop: React.FC<{ x: number; y: number; r: number; blur?: number; tint?: string }> = ({ x, y, r, blur = 0, tint = "#bfe4ff" }) => (
  <g opacity={blur > 0 ? 0.6 : 1}>
    <ellipse cx={x} cy={y} rx={r * 0.78} ry={r} fill={tint} opacity={0.28} stroke="#eaf6ff" strokeWidth={Math.max(1, r * 0.05)} strokeOpacity={0.6} />
    <ellipse cx={x + r * 0.12} cy={y + r * 0.3} rx={r * 0.5} ry={r * 0.42} fill="#ffcf8a" opacity={0.25} />
    <ellipse cx={x - r * 0.28} cy={y - r * 0.38} rx={r * 0.16} ry={r * 0.22} fill="#fff" opacity={0.9} />
  </g>
);

/* ======================= car ======================= */
// Side view, facing right (flip for left). Wheels spin with local time; headlights + tail lights stay on when frozen.
export const Car: React.FC<{ x: number; y: number; s?: number; c?: string; t: number; flip?: boolean; motion?: number; id: string }> = ({ x, y, s = 1, c = "#b5302b", t, flip, motion = 0, id }) => {
  const spin = t * 18;
  const wheel = (wx: number) => (
    <g transform={`translate(${wx} -40)`}>
      <circle r={44} fill="#0b0d10" />
      <circle r={26} fill="#8d939b" />
      <g transform={`rotate(${spin})`}>{[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-3} y={-24} width={6} height={20} fill="#3a3f46" transform={`rotate(${a})`} />)}</g>
      <circle r={7} fill="#2a2e34" />
      {motion > 0.3 ? <circle r={34} fill="#5a6068" opacity={0.5} /> : null}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <defs>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.45} /><stop offset="0.35" stopColor={c} stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.35} /></linearGradient>
        <radialGradient id={`${id}-hl`} cx="0" cy="0.5" r="1"><stop offset="0" stopColor="#fff4d0" stopOpacity={0.75} /><stop offset="1" stopColor="#fff4d0" stopOpacity={0} /></radialGradient>
      </defs>
      {/* headlight beam on the wet road */}
      <path d="M200,-70 L560,-130 L560,20 Z" fill={`url(#${id}-hl)`} opacity={0.6} />
      <ellipse cx={0} cy={2} rx={250} ry={16} fill="#000" opacity={0.5} />
      <path d="M-230,-40 C-232,-90 -210,-110 -150,-118 L-90,-190 C-60,-214 60,-214 100,-190 L170,-122 C220,-118 236,-96 236,-60 L236,-40 Z" fill={c} />
      <path d="M-230,-40 C-232,-90 -210,-110 -150,-118 L-90,-190 C-60,-214 60,-214 100,-190 L170,-122 C220,-118 236,-96 236,-60 L236,-40 Z" fill={`url(#${id}-b)`} />
      <path d="M-80,-180 C-54,-200 50,-200 88,-182 L148,-124 L-134,-124 Z" fill="#1b2633" />
      <path d="M8,-196 L10,-124" stroke={c} strokeWidth={10} />
      <path d="M-70,-176 L-30,-176 L-60,-130" stroke="#9fc3e6" strokeWidth={4} opacity={0.35} fill="none" />
      <path d="M-228,-74 H236" stroke="#000" strokeWidth={3} opacity={0.35} />
      <rect x={-20} y={-98} width={30} height={6} rx={3} fill="#222" opacity={0.6} />
      <rect x={214} y={-92} width={24} height={20} rx={6} fill="#fff6d8" />
      <rect x={-236} y={-96} width={16} height={22} rx={5} fill="#ff3b30" />
      <circle cx={-228} cy={-85} r={22} fill="#ff3b30" opacity={0.25} />
      {wheel(-140)}{wheel(150)}
      {motion > 0.2 ? <g opacity={motion * 0.5}>{[0, 1, 2].map((k) => <path key={k} d={`M-260,${-150 + k * 45} H${-400 - k * 60}`} stroke="#cfd8e4" strokeWidth={4} strokeLinecap="round" />)}</g> : null}
    </g>
  );
};

/* ======================= bird ======================= */
export const Bird: React.FC<{ x: number; y: number; s?: number; t: number; c?: string }> = ({ x, y, s = 1, t, c = "#0d1420" }) => {
  const flap = Math.sin(t * 0.55);
  const wy = -26 * flap;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-46,${wy} Q-24,${wy * 0.4 - 10} -4,0 Q-24,${wy * 0.3 + 6} -46,${wy} Z M46,${wy} Q24,${wy * 0.4 - 10} 4,0 Q24,${wy * 0.3 + 6} 46,${wy} Z`} fill={c} />
      <ellipse cx={0} cy={2} rx={12} ry={6} fill={c} />
      <path d="M10,0 L18,3 L10,5 Z" fill={c} />
    </g>
  );
};

/* ======================= Style 23 Cut-out collage ======================= */
// Rough (displacement + paper drop shadow) and Paper grain filters, sized to the 1080×1920 frame.
export const CutDefs: React.FC<{ seed?: number; id?: string }> = ({ seed = 1, id = "co" }) => (
  <>
    <filter id={`${id}-a`} filterUnits="userSpaceOnUse" x={-3000} y={-3000} width={7000} height={7000}>
      <feTurbulence type="fractalNoise" baseFrequency={0.05} numOctaves={2} seed={seed} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={5} xChannelSelector="R" yChannelSelector="G" result="d" />
      <feDropShadow in="d" dx={5} dy={9} stdDeviation={5} floodColor="#0a0604" floodOpacity={0.5} />
    </filter>
    <filter id={`${id}-p`} filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
      <feTurbulence type="fractalNoise" baseFrequency={0.8} numOctaves={3} seed={7} />
      <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.9 -0.32" />
    </filter>
  </>
);
export const PaperGrain: React.FC<{ id?: string; op?: number }> = ({ id = "co", op = 0.35 }) => <rect width={W} height={H} filter={`url(#${id}-p)`} opacity={op} />;
// jitter "moved on threes"; stops entirely when frozen
export const cutJit = (t: number, a: number) => Math.sin(Math.floor(t / 3) * 12.9898 + a) * 1.6;

export type PersonPose = "walk" | "umbrella" | "phone" | "cupdrop" | "run" | "talk" | "stand" | "hands" | "jump" | "dog";
// A paper cut-out pedestrian, ~420px tall at s=1, feet at (x,y). Walk cycle from local time t.
export const PaperPerson: React.FC<{ x: number; y: number; s?: number; t: number; pose?: PersonPose; coat?: string; pants?: string; skin?: string; hair?: string; flip?: boolean; seed?: number; id?: string; frozen?: boolean; op?: number }> = ({
  x, y, s = 1, t, pose = "walk", coat = "#7a4a8c", pants = "#2a2f3a", skin = "#c98d68", hair = "#201510", flip, seed = 1, id = "co", frozen, op = 1,
}) => {
  const ph = t * 0.22 + seed;
  const stride = pose === "walk" || pose === "umbrella" || pose === "phone" || pose === "cupdrop" ? Math.sin(ph) : pose === "run" ? Math.sin(ph * 1.6) * 1.4 : 0;
  const jx = frozen ? 0 : cutJit(t, seed), jy = frozen ? 0 : cutJit(t, seed + 9);
  const leg = (side: number) => {
    const a = side * stride * 22;
    return <rect x={-18} y={0} width={36} height={190} rx={14} fill={pants} transform={`translate(${side * 22} -200) rotate(${a})`} />;
  };
  const armA = pose === "umbrella" ? -150 : pose === "phone" ? -130 : pose === "cupdrop" ? -60 : pose === "talk" ? -40 - Math.sin(t * 0.3) * 20 : pose === "hands" ? -20 : pose === "run" ? -stride * 40 : -stride * 26;
  const armB = pose === "run" ? stride * 40 : pose === "hands" ? 30 : stride * 26;
  const bob = pose === "jump" ? -60 : Math.abs(stride) * -6;
  return (
    <g transform={`translate(${x + jx} ${y + jy + bob * s}) scale(${flip ? -s : s} ${s})`} opacity={op}>
      <g filter={`url(#${id}-a)`}>
        {leg(-1)}{leg(1)}
        <rect x={-36} y={-16} width={48} height={20} rx={8} fill="#111" transform={`translate(${-22 + stride * 30} 0)`} />
        <rect x={-12} y={-16} width={48} height={20} rx={8} fill="#111" transform={`translate(${22 - stride * 30} 0)`} />
        <rect x={-30} y={-130} width={36} height={150} rx={16} fill={coat} transform={`translate(-44 -320) rotate(${armB}) translate(0 120)`} />
        <path d="M-64,-210 L-74,-360 C-60,-390 60,-390 74,-360 L64,-210 Z" fill={coat} />
        <rect x={-12} y={-6} width={30} height={150} rx={14} fill={coat} transform={`translate(52 -360) rotate(${armA})`} />
        <rect x={-14} y={-390} width={28} height={30} fill={skin} />
        <ellipse cx={0} cy={-430} rx={40} ry={48} fill={skin} />
        <path d="M-42,-440 C-44,-490 44,-492 42,-440 C30,-462 -20,-468 -42,-440 Z" fill={hair} />
        {pose === "umbrella" ? <g transform="translate(40 -520)"><path d="M-150,0 Q0,-120 150,0 Q120,-10 100,4 Q75,-10 50,4 Q25,-10 0,4 Q-25,-10 -50,4 Q-75,-10 -100,4 Q-120,-10 -150,0 Z" fill="#1f5f8b" /><rect x={-3} y={0} width={6} height={150} fill="#222" /></g> : null}
        {pose === "phone" ? <rect x={46} y={-500} width={26} height={44} rx={5} fill="#111" stroke="#9fd6ff" strokeWidth={3} /> : null}
      </g>
    </g>
  );
};

/* ======================= Style 31 Silkscreen ======================= */
export const SS = { paper: "#f3e6c7", gold: "#f3a61f", red: "#e4432a", teal: "#0b6e72", navy: "#172a53", blue: "#7fd0ff" };
export const SilkDefs: React.FC = () => (
  <>
    {[1, 2, 3, 4].map((m) => (
      <filter key={m} id={`ss-m${m}`} filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
        <feTurbulence type="fractalNoise" baseFrequency={0.62} numOctaves={2} seed={m * 13} />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -13 4.2" result="salt" />
        <feComposite in="SourceGraphic" in2="salt" operator="out" />
      </filter>
    ))}
  </>
);
export const raysPath = (cx: number, cy: number, n: number, spin: number, R = 2400) => {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a0 = spin + (i / n) * Math.PI * 2, a1 = spin + ((i + 0.5) / n) * Math.PI * 2;
    d += `M${cx},${cy} L${(cx + Math.cos(a0) * R).toFixed(1)},${(cy + Math.sin(a0) * R).toFixed(1)} L${(cx + Math.cos(a1) * R).toFixed(1)},${(cy + Math.sin(a1) * R).toFixed(1)} Z `;
  }
  return d;
};
export const SsLayer: React.FC<{ seed: number; dx?: number; dy?: number; multiply?: boolean; children: React.ReactNode; op?: number }> = ({ seed, dx = 0, dy = 0, multiply, children, op = 1 }) => (
  <g opacity={op}><g filter={`url(#ss-m${seed})`}><g transform={`translate(${dx} ${dy})`} style={multiply ? { mixBlendMode: "multiply" } : undefined}>{children}</g></g></g>
);
// misregistration jitter (held on twos)
export const ssJ = (f: number, k: number) => (hash(Math.floor(f / 2) * 7.1 + k * 3.3) - 0.5) * 6;
// The temporal shockwave as a silkscreen print: concentric inks with misregistration over a sunburst; a subtle chromatic ring.
export const TimeWave: React.FC<{ f: number; w: Wave; fade?: number; rays?: number; color?: string }> = ({ f, w, fade = 1, rays = 0, color = SS.blue }) => {
  const R = waveR(f, w);
  if (R <= 0 || fade <= 0) return null;
  const a = fade * clamp(1 - R / 2600);
  const rings = [0, 70, 150];
  return (
    <g opacity={a}>
      {rays > 0 ? <><SsLayer seed={2} dx={ssJ(f, 1)} dy={ssJ(f, 2)} op={rays * 0.5}><path d={raysPath(w.cx, w.cy, 18, f * 0.004)} fill={SS.navy} /></SsLayer><SsLayer seed={4} dx={ssJ(f, 5)} dy={ssJ(f, 6)} op={rays * 0.35}><path d={raysPath(w.cx, w.cy, 18, f * 0.004 + 0.087)} fill={SS.gold} /></SsLayer></> : null}
      {/* chromatic split of the front */}
      <circle cx={w.cx - 6} cy={w.cy} r={R} fill="none" stroke="#ff4a5a" strokeWidth={10} opacity={0.45} />
      <circle cx={w.cx + 6} cy={w.cy} r={R} fill="none" stroke="#3fe0ff" strokeWidth={10} opacity={0.45} />
      <SsLayer seed={3} dx={ssJ(f, 3)} dy={ssJ(f, 4)}>
        {rings.map((d, i) => (R - d > 0 ? <circle key={i} cx={w.cx} cy={w.cy} r={R - d} fill="none" stroke={i === 0 ? "#eaf8ff" : i === 1 ? color : SS.navy} strokeWidth={i === 0 ? 16 : 26 - i * 6} opacity={0.9 - i * 0.25} /> : null))}
      </SsLayer>
      {/* the frozen side gets a faint cool overprint */}
      <circle cx={w.cx} cy={w.cy} r={R} fill={color} opacity={w.kind === "stop" ? 0.06 : 0.0} style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

/* ======================= Style 39 Memphis diorama ======================= */
export const MM = { pink: "#ff4f9a", teal: "#18c2b8", yellow: "#ffd23f", purple: "#6a4cff", black: "#111", cream: "#f8f4e8", orange: "#ff7a2e" };
const SQUIG = (() => {
  let d = "";
  for (let i = 0; i < 16; i++) {
    const x = hash(i + 1) * 150, y = hash(i + 40) * 150, a = hash(i + 80) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
    const pt = (u: number, v: number) => `${(x + u * ca - v * sa).toFixed(1)},${(y + u * sa + v * ca).toFixed(1)}`;
    d += `M${pt(-13, 0)} Q${pt(-7, -13)} ${pt(0, 0)} T${pt(13, 0)} `;
  }
  return d;
})();
export const MemphisDefs: React.FC = () => (
  <>
    <pattern id="mm-bac" width={150} height={150} patternUnits="userSpaceOnUse"><rect width={150} height={150} fill={MM.pink} /><path d={SQUIG} fill="none" stroke={MM.black} strokeWidth={6} strokeLinecap="round" /></pattern>
    <pattern id="mm-stripe" width={34} height={34} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={12} height={34} fill={MM.black} /></pattern>
    <pattern id="mm-zig" width={70} height={46} patternUnits="userSpaceOnUse"><rect width={70} height={46} fill={MM.orange} /><path d="M0,34 L17.5,12 L35,34 L52.5,12 L70,34" fill="none" stroke={MM.black} strokeWidth={8} /></pattern>
    <pattern id="mm-dots" width={40} height={40} patternUnits="userSpaceOnUse"><rect width={40} height={40} fill={MM.yellow} /><circle cx={20} cy={20} r={7} fill={MM.black} /></pattern>
    <pattern id="mm-check" width={80} height={80} patternUnits="userSpaceOnUse"><rect width={80} height={80} fill={MM.cream} /><rect width={40} height={40} fill={MM.black} /><rect x={40} y={40} width={40} height={40} fill={MM.black} /></pattern>
  </>
);
// An extruded laminate block seen from above-front (oblique): top face + front face, black outlines.
export const Block: React.FC<{ x: number; y: number; w: number; d: number; h: number; top: string; front: string; side?: string }> = ({ x, y, w, d, h, top, front, side = "#2b1a55" }) => (
  <g>
    <path d={`M${x + w},${y} l${h * 0.35},${-h * 0.55} v${d} l${-h * 0.35},${h * 0.55} Z`} fill={side} stroke={MM.black} strokeWidth={5} strokeLinejoin="round" />
    <rect x={x} y={y + d - 0} width={w} height={h * 0.55} fill={front} stroke={MM.black} strokeWidth={5} transform={`translate(0 ${-h * 0.55 + h * 0.55})`} />
    <rect x={x + h * 0.35} y={y - h * 0.55} width={w} height={d} fill={top} stroke={MM.black} strokeWidth={5} />
  </g>
);

/* ======================= Style 01 Whiteboard ======================= */
export const WB = { board: "#f6f5f0", ink: "#1b2230", red: "#c23b2e", blue: "#2f6fd6" };
// A marker stroke revealed between frames a..b (pathLength dash), like Whiteboard's draw().
export const Marker: React.FC<{ d: string; f: number; a: number; b: number; c?: string; w?: number; fill?: string }> = ({ d, f, a, b, c = WB.ink, w = 7, fill = "none" }) => {
  const p = clamp((f - a) / Math.max(1, b - a));
  if (p <= 0) return null;
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1`} />;
};
// The repo's marker pen (red cap, white barrel), tip at (x,y)
export const MarkerPen: React.FC<{ x: number; y: number; lift?: number }> = ({ x, y, lift = 0 }) => (
  <g transform={`translate(${x + 90 * lift} ${y + 90 * lift}) rotate(32)`}>
    <path d="M-7,-4 L0,0 L7,-4 L10,-34 L-10,-34 Z" fill="#20283a" />
    <rect x={-19} y={-72} width={38} height={40} rx={6} fill="#c23b2e" />
    <rect x={-23} y={-300} width={46} height={232} rx={12} fill="#eceae2" stroke="#b7b2a4" strokeWidth={2} />
    <rect x={-23} y={-190} width={46} height={70} fill="#c23b2e" opacity={0.92} />
  </g>
);
export const handText = { fontFamily: "Lilita One", fill: WB.ink } as const;

/* ======================= cinematic helpers ======================= */
// Letterbox-free vignette + film grain feel
export const Vignette: React.FC<{ k?: number; c?: string }> = ({ k = 0.55, c = "#000" }) => (
  <>
    <defs><radialGradient id="vig37" cx="0.5" cy="0.48" r="0.75"><stop offset="0.55" stopColor={c} stopOpacity={0} /><stop offset="1" stopColor={c} stopOpacity={k} /></radialGradient></defs>
    <rect width={W} height={H} fill="url(#vig37)" />
  </>
);
// Cool freeze grade overlay amount for the frozen world
export const FreezeGrade: React.FC<{ k: number }> = ({ k }) => (k > 0 ? <rect width={W} height={H} fill="#5fb6ff" opacity={0.08 * k} style={{ mixBlendMode: "screen" }} /> : null);
export { sm, lerp, clamp, hash };
