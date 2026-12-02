// Ep.15 game-interface kit: an ORIGINAL open-world HUD (no real-game artwork) drawn in the
// Hologram-HUD style (84): glowing cyan/yellow vector UI, Tektur + JetBrains Mono type.
// Layout convention (vertical 1080x1920, subtitles live at y 1300-1530):
//   minimap top-left (centre 190,250, r 140) · health/stamina under it · stars + money top-right.
import React from "react";
import { clamp, ease, eout, pop, rng } from "../kit/common";

export const GU = {
  cy: "#49e8ff", cyD: "#1b89a6", yel: "#ffd23f", grn: "#5dffb0", money: "#7dff6a", red: "#ff4a5a", blue: "#4a7bff",
  pink: "#ff5fd2", white: "#f2fdff", ink: "#04131c", panel: "rgba(4,19,28,0.78)",
};
const HUDF = "Tektur, 'JetBrains Mono', sans-serif";
const MONO = "'JetBrains Mono', monospace";
export const BIG = "Anton, 'Archivo Black', sans-serif";

export const GameDefs: React.FC = () => (
  <>
    <filter id="g-glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation={6} result="b" />
      <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    <filter id="g-glowL" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation={16} result="b" />
      <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    <filter id="g-shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx={0} dy={6} stdDeviation={8} floodColor="#000" floodOpacity={0.55} />
    </filter>
    <clipPath id="g-mapclip"><circle cx={0} cy={0} r={140} /></clipPath>
    <linearGradient id="g-shine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#fff" stopOpacity={0} />
      <stop offset="0.5" stopColor="#fff" stopOpacity={0.75} />
      <stop offset="1" stopColor="#fff" stopOpacity={0} />
    </linearGradient>
  </>
);

export const GT: React.FC<{ x: number; y: number; s?: number; c?: string; a?: "start" | "middle" | "end"; mono?: boolean; big?: boolean; children: React.ReactNode; op?: number; ls?: number; glow?: boolean; stroke?: string }> = ({ x, y, s = 40, c = GU.white, a = "start", mono, big, children, op = 1, ls = 2, glow, stroke }) => (
  <text x={x} y={y} fontFamily={big ? BIG : mono ? MONO : HUDF} fontSize={s} fill={c} textAnchor={a} opacity={op} letterSpacing={ls}
    filter={glow ? "url(#g-glow)" : undefined} stroke={stroke} strokeWidth={stroke ? s * 0.12 : undefined} paintOrder="stroke" strokeLinejoin="round">{children}</text>
);

const starPath = (r: number, ri = r * 0.45) => {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? ri : r;
    d += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)} `;
  }
  return d + "Z";
};
export const Star: React.FC<{ x: number; y: number; r?: number; on?: boolean; c?: string; glow?: boolean }> = ({ x, y, r = 28, on = true, c = GU.yel, glow = true }) => (
  <path transform={`translate(${x} ${y})`} d={starPath(r)} fill={on ? c : "rgba(255,255,255,0.12)"} stroke={on ? "#fff7cf" : "rgba(255,255,255,0.45)"} strokeWidth={3} strokeLinejoin="round" filter={on && glow ? "url(#g-glow)" : undefined} />
);

/** Wanted stars (5), right-aligned so the last star's centre is at x. n lit; flash makes lit stars blink red/blue. */
export const Stars: React.FC<{ x?: number; y?: number; n: number; f?: number; flash?: boolean; r?: number; pop0?: number }> = ({ x = 1010, y = 120, n, f = 0, flash, r = 28, pop0 }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => {
      const on = 4 - i < n;
      const c = flash && on ? (Math.floor(f / 6) % 2 ? GU.red : GU.blue) : GU.yel;
      const k = pop0 !== undefined && on && 4 - i === n - 1 ? pop(f - pop0, 14) : 1;
      const sx = x - i * r * 2.3;
      return <g key={i} transform={`translate(${sx} ${y}) scale(${on ? Math.max(0.01, k) : 1})`}><Star x={0} y={0} r={r} on={on} c={c} /></g>;
    })}
  </g>
);

export const Money: React.FC<{ x?: number; y?: number; value: number; s?: number; c?: string; prefix?: string }> = ({ x = 1010, y = 200, value, s = 52, c = GU.money, prefix = "$" }) => (
  <GT x={x} y={y} s={s} c={c} a="end" big ls={3} stroke="#06210c">{prefix}{Math.round(value).toLocaleString("en-US")}</GT>
);

/** Health (green) + stamina (cyan) bars, left-aligned at x. */
export const Bars: React.FC<{ x?: number; y?: number; w?: number; hp?: number; st?: number; f?: number; hit?: number }> = ({ x = 60, y = 420, w = 280, hp = 1, st = 1, f = 0, hit = 0 }) => (
  <g filter="url(#g-shadow)">
    {[{ v: hp, c: hit > 0 && Math.floor(f / 4) % 2 ? GU.red : GU.grn, yy: 0, icon: "+" }, { v: st, c: GU.cy, yy: 34, icon: "»" }].map((b, i) => (
      <g key={i} transform={`translate(${x} ${y + b.yy})`}>
        <rect x={0} y={0} width={w} height={22} rx={4} fill={GU.panel} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
        <rect x={3} y={3} width={Math.max(0, (w - 6) * clamp(b.v))} height={16} rx={3} fill={b.c} filter="url(#g-glow)" />
        <GT x={-12} y={19} s={24} c={b.c} a="end" mono>{b.icon}</GT>
      </g>
    ))}
  </g>
);

export type MapMarker = { dx: number; dy: number; c?: string; label?: string; pulse?: boolean };
/**
 * Circular minimap (centre x,y, radius 140). The fictional road grid scrolls with (ox, oy) and rotates with heading
 * (degrees) so the player arrow can stay centred while "driving". Markers are in map units relative to the player.
 */
export const Minimap: React.FC<{ x?: number; y?: number; s?: number; f?: number; ox?: number; oy?: number; heading?: number; markers?: MapMarker[]; route?: { x: number; y: number }[]; k?: number; police?: number }> = ({ x = 190, y = 250, s = 1, f = 0, ox = 0, oy = 0, heading = 0, markers = [], route, k = 1, police = 0 }) => {
  if (k <= 0) return null;
  const r = rng(7);
  const blocks: React.ReactNode[] = [];
  // repeating 120-unit city blocks around the player
  const bx0 = Math.floor((ox - 360) / 120) * 120, by0 = Math.floor((oy - 360) / 120) * 120;
  for (let gx = bx0; gx < ox + 360; gx += 120) for (let gy = by0; gy < oy + 360; gy += 120) {
    const h = Math.abs(Math.sin(gx * 0.013 + gy * 0.021) * 1000) % 1;
    const park = h < 0.12, water = h > 0.94;
    blocks.push(<rect key={`${gx},${gy}`} x={gx - ox + 14} y={gy - oy + 14} width={92} height={92} rx={6} fill={park ? "#1f6b45" : water ? "#1d4f8f" : "#24384a"} opacity={0.95} />);
  }
  void r;
  const pol = police > 0 ? (Math.floor(f / 8) % 2 ? GU.red : GU.blue) : null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * ease(k)})`} filter="url(#g-shadow)">
      <circle r={146} fill="#0c1a24" stroke={pol || "rgba(255,255,255,0.85)"} strokeWidth={pol ? 8 : 5} />
      <g clipPath="url(#g-mapclip)">
        <rect x={-150} y={-150} width={300} height={300} fill="#5b6c78" />
        <g transform={`rotate(${-heading})`}>
          {blocks}
          {route ? <path d={`M${route.map((p) => `${p.x - ox},${p.y - oy}`).join(" L")}`} fill="none" stroke={GU.yel} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" opacity={0.95} /> : null}
          {markers.map((m, i) => {
            const pr = m.pulse ? 1 + 0.25 * Math.sin(f * 0.25) : 1;
            const mx = clamp(m.dx, -125, 125), my = clamp(m.dy, -125, 125);
            return <g key={i} transform={`translate(${mx} ${my}) rotate(${heading})`}>
              <circle r={17 * pr} fill={m.c || GU.yel} stroke="#fff" strokeWidth={3} />
              {m.label ? <GT x={0} y={7} s={20} a="middle" c={GU.ink} mono ls={0}>{m.label}</GT> : null}
            </g>;
          })}
        </g>
        {pol ? <circle r={140} fill={pol} opacity={0.18} /> : null}
      </g>
      <path d="M0,-20 L14,16 L0,8 L-14,16 Z" fill="#fff" stroke={GU.ink} strokeWidth={3} strokeLinejoin="round" />
      <GT x={0} y={-118} s={22} a="middle" c="#fff" mono>N</GT>
    </g>
  );
};

/** Mission / notification card sliding in from the left at local frame t0, leaving after dur frames. */
export const MissionPop: React.FC<{ f: number; t0: number; dur?: number; title: string; sub?: string; c?: string; y?: number; x?: number; w?: number; tag?: string }> = ({ f, t0, dur = 90, title, sub, c = GU.yel, y = 560, x = 60, w = 760, tag = "NEW MISSION" }) => {
  const t = f - t0;
  if (t < 0 || t > dur + 12) return null;
  const kin = eout(clamp(t / 10)), kout = 1 - ease(clamp((t - dur) / 12));
  const dx = (1 - kin) * -900 + (1 - kout) * -900;
  const sh = clamp((t - 6) / 18);
  return (
    <g transform={`translate(${x + dx} ${y})`} filter="url(#g-shadow)">
      <rect x={0} y={0} width={w} height={sub ? 150 : 110} rx={14} fill={GU.panel} stroke={c} strokeWidth={4} />
      <rect x={0} y={0} width={18} height={sub ? 150 : 110} rx={6} fill={c} filter="url(#g-glow)" />
      <GT x={44} y={40} s={26} c={c} mono ls={4}>{tag}</GT>
      <GT x={44} y={88} s={46} c={GU.white} ls={2}>{title}</GT>
      {sub ? <GT x={44} y={130} s={28} c="rgba(242,253,255,0.75)" mono ls={1}>{sub}</GT> : null}
      {sh < 1 ? <rect x={-80 + sh * (w + 160)} y={0} width={80} height={sub ? 150 : 110} fill="url(#g-shine)" opacity={0.6} /> : null}
    </g>
  );
};

/** Interaction prompt "[E] ENTER VEHICLE" bubble (centre x, baseline y). k 0..1 = appear. */
export const Prompt: React.FC<{ x: number; y: number; k?: number; keyLabel?: string; text: string; c?: string }> = ({ x, y, k = 1, keyLabel = "E", text, c = GU.cy }) => {
  if (k <= 0) return null;
  const w = 90 + text.length * 25;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop(k * 16, 16)})`} filter="url(#g-shadow)">
      <rect x={-w / 2} y={-46} width={w} height={74} rx={37} fill={GU.panel} stroke={c} strokeWidth={4} />
      <rect x={-w / 2 + 14} y={-34} width={52} height={50} rx={10} fill={c} />
      <GT x={-w / 2 + 40} y={4} s={36} a="middle" c={GU.ink} mono ls={0}>{keyLabel}</GT>
      <GT x={-w / 2 + 82} y={4} s={34} c={GU.white} ls={2}>{text}</GT>
      <path d="M-14,28 L0,46 L14,28 Z" fill={c} />
    </g>
  );
};

/** World-space mission marker: a glowing light column with a bobbing chevron. (x,y) = ground point. */
export const Marker: React.FC<{ x: number; y: number; f: number; c?: string; s?: number; label?: string; k?: number }> = ({ x, y, f, c = GU.yel, s = 1, label, k = 1 }) => {
  if (k <= 0) return null;
  const b = Math.sin(f * 0.15) * 14;
  const kk = pop(k * 16, 16);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * kk})`}>
      <ellipse cx={0} cy={0} rx={70} ry={20} fill={c} opacity={0.35} filter="url(#g-glow)" />
      <rect x={-34} y={-300} width={68} height={300} fill={c} opacity={0.16} />
      <rect x={-12} y={-300} width={24} height={300} fill={c} opacity={0.22} />
      <g transform={`translate(0 ${-340 + b})`} filter="url(#g-glowL)">
        <path d="M-42,-30 L0,16 L42,-30 L42,-6 L0,40 L-42,-6 Z" fill={c} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
      </g>
      {label ? <g transform={`translate(0 ${-410 + b})`}><rect x={-label.length * 13 - 18} y={-34} width={label.length * 26 + 36} height={48} rx={10} fill={GU.panel} stroke={c} strokeWidth={3} /><GT x={0} y={2} s={30} a="middle" c={c} ls={2}>{label}</GT></g> : null}
    </g>
  );
};

/** Huge centre banner (e.g. OPEN WORLD MODE ACTIVATED / MISSION COMPLETE). k = local frames since start. */
export const Banner: React.FC<{ f: number; t0: number; dur?: number; text: string; sub?: string; c?: string; y?: number; size?: number; sc?: string }> = ({ f, t0, dur = 75, text, sub, c = GU.yel, y = 880, size = 104, sc = GU.white }) => {
  const t = f - t0;
  if (t < 0 || t > dur + 10) return null;
  const k = pop(t, 14), out = 1 - ease(clamp((t - dur) / 10));
  const band = eout(clamp(t / 8));
  const lines = text.split("\n");
  const hh = lines.length * size * 1.05 + (sub ? 80 : 0) + 70;
  return (
    <g opacity={out}>
      <rect x={0} y={y - hh / 2} width={1080 * band} height={hh} fill="rgba(2,10,16,0.72)" />
      <rect x={0} y={y - hh / 2} width={1080 * band} height={6} fill={c} filter="url(#g-glow)" />
      <rect x={1080 * (1 - band)} y={y + hh / 2 - 6} width={1080 * band} height={6} fill={c} filter="url(#g-glow)" />
      <g transform={`translate(540 ${y - hh / 2 + 35 + size * 0.88}) scale(${k})`}>
        {lines.map((l, i) => <GT key={i} x={0} y={i * size * 1.05} s={size} a="middle" c={c} big ls={4} stroke="#1a1200" glow>{l}</GT>)}
        {sub ? <GT x={0} y={(lines.length - 1) * size * 1.05 + 72} s={40} a="middle" c={sc} ls={6}>{sub}</GT> : null}
      </g>
    </g>
  );
};

/** XP / level bar (left x, y), v 0..1 */
export const XPBar: React.FC<{ x?: number; y?: number; w?: number; v: number; level: number; c?: string }> = ({ x = 60, y = 500, w = 380, v, level, c = GU.pink }) => (
  <g filter="url(#g-shadow)">
    <circle cx={x + 30} cy={y + 14} r={32} fill={GU.panel} stroke={c} strokeWidth={4} />
    <GT x={x + 30} y={y + 26} s={32} a="middle" c={c} big ls={0}>{level}</GT>
    <rect x={x + 72} y={y} width={w} height={28} rx={6} fill={GU.panel} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
    <rect x={x + 76} y={y + 4} width={(w - 8) * clamp(v)} height={20} rx={4} fill={c} filter="url(#g-glow)" />
    <GT x={x + 72 + w} y={y - 10} s={22} a="end" c={c} mono>XP</GT>
  </g>
);

/** The standard always-on HUD. Pass k (0..1) to boot it in. */
export const HudLayer: React.FC<{ f: number; k?: number; hp?: number; st?: number; stars?: number; flash?: boolean; money?: number; map?: React.ComponentProps<typeof Minimap>; starPop?: number; hit?: number }> = ({ f, k = 1, hp = 1, st = 1, stars = 0, flash, money, map = {}, starPop, hit }) => {
  if (k <= 0) return null;
  const kk = ease(k);
  return (
    <g opacity={kk}>
      <Minimap f={f} k={k} {...map} />
      <Bars hp={hp * kk} st={st * kk} f={f} hit={hit} />
      <Stars n={stars} f={f} flash={flash} pop0={starPop} />
      {money !== undefined ? <Money value={money} /> : null}
    </g>
  );
};

/** Short RGB-split glitch overlay (k 0..1 strength). */
export const GlitchBars: React.FC<{ f: number; k: number }> = ({ f, k }) => {
  if (k <= 0) return null;
  const r = rng(Math.floor(f / 2) * 13 + 5);
  return (
    <g opacity={clamp(k)}>
      {Array.from({ length: 9 }).map((_, i) => {
        const y = r() * 1920, h = 10 + r() * 70, dx = (r() - 0.5) * 120 * k;
        return <rect key={i} x={dx} y={y} width={1080} height={h} fill={i % 3 === 0 ? GU.pink : i % 3 === 1 ? GU.cy : "#ffffff"} opacity={0.22 + r() * 0.3} style={{ mixBlendMode: "screen" }} />;
      })}
    </g>
  );
};
