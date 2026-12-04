// Ep.16 environment / architecture kit — painterly 2.5D (flat shapes, soft gradients, lit & shadow
// sides, atmospheric haze). No heavy filters: everything is plain fills so frames render fast.
// Conventions: every prop draws with its BASE at (x, y) and scale s; `haze` 0..1 mixes colours toward
// D.haze (use for distant layers). Put <ArchDefs /> once inside the scene's <defs>.
import React from "react";
import { D, SERIF, SANS } from "./palette";

// ---------------------------------------------------------------- helpers
const rng = (seed: number) => {
  let s = (seed * 9301 + 49297) % 233280 || 1;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
};
const hex = (c: string) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
/** mix two #rrggbb colours (t = amount of b) */
export const mix = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, "0")).join("");
};
export const hz = (c: string, haze = 0) => (haze ? mix(c, D.haze, haze) : c);
const lit = (c: string, k = 0.18) => mix(c, "#ffffff", k);
const shd = (c: string, k = 0.28) => mix(c, "#000000", k);
const G: React.FC<{ x: number; y: number; s?: number; children: React.ReactNode; o?: number }> = ({ x, y, s = 1, children, o }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{children}</g>
);

/** Shared gradients (place once inside <defs>). */
export const ArchDefs: React.FC = () => (
  <>
    {([
      ["dawn", D.skyDawn0, D.skyDawn1, D.skyDawn2],
      ["day", D.skyDay0, D.skyDay1, D.skyDay2],
      ["dusk", D.skyDusk0, D.skyDusk1, D.skyDusk2],
      ["storm", "#3a3e44", "#6a6a66", "#a89a80"],
      ["night", "#070a14", "#141c30", "#2a3048"],
    ] as const).map(([k, a, b, c]) => (
      <linearGradient key={k} id={`ar-sky-${k}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={a} /><stop offset="0.62" stopColor={b} /><stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
    <radialGradient id="ar-sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor={D.sun} stopOpacity={1} /><stop offset="0.18" stopColor={D.sun} stopOpacity={0.85} />
      <stop offset="0.45" stopColor={D.sun} stopOpacity={0.22} /><stop offset="1" stopColor={D.sun} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="ar-shaft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff4d6" stopOpacity={0.55} /><stop offset="1" stopColor="#fff4d6" stopOpacity={0} />
    </linearGradient>
    <linearGradient id="ar-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#bcd6e2" /><stop offset="0.5" stopColor="#6f97ad" /><stop offset="1" stopColor="#3d5a6c" />
    </linearGradient>
    <linearGradient id="ar-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5a3e28" /><stop offset="1" stopColor="#2e1f14" />
    </linearGradient>
    <linearGradient id="ar-fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={D.haze} stopOpacity={0} /><stop offset="1" stopColor={D.haze} stopOpacity={0.55} />
    </linearGradient>
    <linearGradient id="ar-smoke" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor="#5a5550" stopOpacity={0.75} /><stop offset="1" stopColor="#8a8278" stopOpacity={0} />
    </linearGradient>
  </>
);

// ---------------------------------------------------------------- sky, land
export const Sky: React.FC<{ tone?: "dawn" | "day" | "dusk" | "storm" | "night"; sun?: { x: number; y: number }; seed?: number; drift?: number }> = ({ tone = "day", sun, seed = 3, drift = 0 }) => {
  const r = rng(seed);
  const cloudC = tone === "storm" ? "#55585c" : tone === "night" ? "#1c2438" : tone === "dusk" ? "#c07a6a" : tone === "dawn" ? "#e8b494" : "#f4efe4";
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#ar-sky-${tone})`} />
      {tone === "night" ? Array.from({ length: 70 }).map((_, i) => <circle key={i} cx={r() * 1920} cy={r() * 600} r={r() * 1.8 + 0.4} fill="#fff" opacity={0.3 + r() * 0.6} />) : null}
      {sun ? <circle cx={sun.x} cy={sun.y} r={tone === "day" ? 260 : 360} fill="url(#ar-sun)" /> : null}
      {sun && tone !== "storm" ? <circle cx={sun.x} cy={sun.y} r={tone === "day" ? 34 : 56} fill={D.sun} opacity={0.95} /> : null}
      {Array.from({ length: 7 }).map((_, i) => {
        const cx = ((r() * 2200 + drift * (0.4 + i * 0.1)) % 2400) - 240, cy = 80 + r() * 380, w = 220 + r() * 380;
        return (
          <g key={i} opacity={tone === "storm" ? 0.85 : 0.42 + r() * 0.3}>
            <ellipse cx={cx} cy={cy} rx={w / 2} ry={w * 0.07} fill={cloudC} />
            <ellipse cx={cx - w * 0.15} cy={cy - w * 0.05} rx={w * 0.22} ry={w * 0.08} fill={cloudC} />
            <ellipse cx={cx + w * 0.12} cy={cy - w * 0.04} rx={w * 0.18} ry={w * 0.06} fill={lit(cloudC, 0.15)} />
          </g>
        );
      })}
    </g>
  );
};

/** Layered distant ridges whose bottom edge sits at y. */
export const Hills: React.FC<{ y: number; c?: string; haze?: number; seed?: number; amp?: number; layers?: number }> = ({ y, c = D.green, haze = 0.5, seed = 1, amp = 90, layers = 3 }) => (
  <g>
    {Array.from({ length: layers }).map((_, L) => {
      const r = rng(seed + L * 7);
      const hzL = Math.min(1, haze + (layers - 1 - L) * 0.18);
      const a = amp * (1 - L * 0.22), top = y - 40 - (layers - L) * 26;
      let d = `M-20,${y + 10} L-20,${top}`;
      for (let x = 0; x <= 1960; x += 120) d += ` Q${x + 60},${top - r() * a} ${x + 120},${top - r() * a * 0.5}`;
      d += ` L1960,${y + 10} Z`;
      return <path key={L} d={d} fill={hz(c, hzL)} />;
    })}
  </g>
);
export const Horizon = Hills;

export const Ground: React.FC<{ y: number; c?: string; haze?: number; h?: number }> = ({ y, c = D.earth, haze = 0, h = 1080 }) => (
  <g>
    <rect x={-50} y={y} width={2020} height={h} fill={hz(c, haze)} />
    <rect x={-50} y={y} width={2020} height={26} fill={hz(lit(c, 0.12), haze)} />
    <rect x={-50} y={y} width={2020} height={h} fill="url(#ar-fade)" opacity={0.3} transform={`scale(1 -1) translate(0 ${-2 * y - h})`} />
  </g>
);

// ---------------------------------------------------------------- architectural pieces
const Arch: React.FC<{ x: number; y: number; w: number; h: number; c: string }> = ({ x, y, w, h, c }) => (
  <path d={`M${x},${y} V${y - h + w / 2} Q${x},${y - h} ${x + w / 2},${y - h - w * 0.15} Q${x + w},${y - h} ${x + w},${y - h + w / 2} V${y} Z`} fill={c} />
);
/** Onion/ribbed dome with finial; base centre (x,y), width w */
const Dome: React.FC<{ x: number; y: number; w: number; c: string; haze?: number }> = ({ x, y, w, c, haze = 0 }) => (
  <g>
    <rect x={x - w * 0.55} y={y - w * 0.12} width={w * 1.1} height={w * 0.14} fill={hz(shd(c, 0.12), haze)} />
    <path d={`M${x - w / 2},${y - w * 0.12} C${x - w * 0.62},${y - w * 0.75} ${x - w * 0.12},${y - w * 0.9} ${x},${y - w * 1.08} C${x + w * 0.12},${y - w * 0.9} ${x + w * 0.62},${y - w * 0.75} ${x + w / 2},${y - w * 0.12} Z`} fill={hz(c, haze)} />
    <path d={`M${x},${y - w * 1.08} C${x + w * 0.12},${y - w * 0.9} ${x + w * 0.62},${y - w * 0.75} ${x + w / 2},${y - w * 0.12} L${x + w * 0.1},${y - w * 0.12} C${x + w * 0.2},${y - w * 0.6} ${x + w * 0.08},${y - w * 0.9} ${x},${y - w * 1.08} Z`} fill={hz(shd(c, 0.22), haze)} />
    <path d={`M${x - w * 0.3},${y - w * 0.5} Q${x - w * 0.2},${y - w * 0.8} ${x - w * 0.05},${y - w * 0.95}`} stroke={hz(lit(c, 0.35), haze)} strokeWidth={w * 0.04} fill="none" />
    <path d={`M${x},${y - w * 1.08} V${y - w * 1.3}`} stroke={hz(D.brass, haze)} strokeWidth={Math.max(2, w * 0.035)} />
    <circle cx={x} cy={y - w * 1.18} r={w * 0.035} fill={hz(D.brass, haze)} />
  </g>
);
/** Small open pavilion (chhatri) */
const Chhatri: React.FC<{ x: number; y: number; w: number; c: string; haze?: number }> = ({ x, y, w, c, haze = 0 }) => (
  <g>
    <rect x={x - w / 2} y={y - w * 0.08} width={w} height={w * 0.08} fill={hz(shd(c, 0.1), haze)} />
    {[-0.38, 0.38].map((k) => <rect key={k} x={x + k * w - w * 0.05} y={y - w * 0.6} width={w * 0.1} height={w * 0.52} fill={hz(c, haze)} />)}
    <path d={`M${x - w * 0.6},${y - w * 0.6} L${x + w * 0.6},${y - w * 0.6} L${x + w * 0.5},${y - w * 0.68} L${x - w * 0.5},${y - w * 0.68} Z`} fill={hz(shd(c, 0.15), haze)} />
    <Dome x={x} y={y - w * 0.66} w={w * 0.75} c={c} haze={haze} />
  </g>
);

/**
 * Indo-Saracenic public building. variant "secretariat" (central dome + wings), "station" (clock tower
 * + long arcade) or "court" (twin towers + arched portico). ~1400 px wide at s=1.
 */
export const ColonialBuilding: React.FC<{ x: number; y: number; s?: number; variant?: "secretariat" | "station" | "court"; haze?: number; c?: string; flag?: boolean }> = ({ x, y, s = 1, variant = "secretariat", haze = 0, c = D.sand, flag }) => {
  const C = (k: string) => hz(k, haze);
  const wall = c, wallD = shd(c, 0.2), trim = D.red, glass = shd(c, 0.6);
  const wing = (x0: number, w: number, h: number, n: number) => (
    <g>
      <rect x={x0} y={-h} width={w} height={h} fill={C(wall)} />
      <rect x={x0} y={-h} width={w} height={14} fill={C(lit(wall, 0.2))} />
      <rect x={x0} y={-h * 0.52} width={w} height={10} fill={C(trim)} />
      {Array.from({ length: n }).map((_, i) => {
        const aw = (w - 20) / n;
        return <g key={i}>
          <Arch x={x0 + 10 + i * aw + aw * 0.14} y={-10} w={aw * 0.72} h={h * 0.4} c={C(glass)} />
          <Arch x={x0 + 10 + i * aw + aw * 0.2} y={-h * 0.58} w={aw * 0.6} h={h * 0.3} c={C(glass)} />
        </g>;
      })}
      {Array.from({ length: Math.floor(w / 26) }).map((_, i) => <rect key={i} x={x0 + 4 + i * 26} y={-h - 16} width={14} height={16} fill={C(wallD)} />)}
    </g>
  );
  return (
    <G x={x} y={y} s={s}>
      {variant === "secretariat" ? <g>
        {wing(-700, 480, 300, 8)}{wing(220, 480, 300, 8)}
        <rect x={-700} y={-300} width={480} height={300} fill={C("#000")} opacity={0.0} />
        <rect x={220} y={-300} width={480} height={300} fill={C(wallD)} opacity={0.35} />
        <rect x={-220} y={-420} width={440} height={420} fill={C(wall)} />
        <rect x={60} y={-420} width={160} height={420} fill={C(wallD)} opacity={0.45} />
        {Array.from({ length: 5 }).map((_, i) => <Arch key={i} x={-190 + i * 80} y={0} w={56} h={200} c={C(glass)} />)}
        <rect x={-220} y={-250} width={440} height={14} fill={C(trim)} />
        {Array.from({ length: 5 }).map((_, i) => <Arch key={i} x={-185 + i * 80} y={-270} w={46} h={110} c={C(glass)} />)}
        <rect x={-150} y={-470} width={300} height={50} fill={C(shd(wall, 0.08))} />
        <Dome x={0} y={-470} w={300} c={lit(wall, 0.05)} haze={haze} />
        <Chhatri x={-680} y={-300} w={90} c={wall} haze={haze} /><Chhatri x={680} y={-300} w={90} c={wall} haze={haze} />
        <Chhatri x={-240} y={-420} w={80} c={wall} haze={haze} /><Chhatri x={240} y={-420} w={80} c={wall} haze={haze} />
      </g> : null}
      {variant === "station" ? <g>
        {wing(-720, 1000, 230, 14)}
        <rect x={280} y={-230} width={440} height={230} fill={C(wallD)} />
        {Array.from({ length: 6 }).map((_, i) => <Arch key={i} x={300 + i * 70} y={0} w={48} h={140} c={C(glass)} />)}
        <rect x={-120} y={-560} width={180} height={560} fill={C(wall)} />
        <rect x={0} y={-560} width={60} height={560} fill={C(wallD)} opacity={0.5} />
        <circle cx={-30} cy={-470} r={56} fill={C(D.white)} stroke={C(trim)} strokeWidth={10} />
        <path d="M-30,-470 L-30,-505 M-30,-470 L-6,-462" stroke={C(D.ink)} strokeWidth={6} strokeLinecap="round" />
        <path d="M-140,-560 L-30,-690 L80,-560 Z" fill={C(trim)} />
        <path d="M-30,-690 L80,-560 L20,-560 Z" fill={C(shd(trim, 0.25))} />
        <Chhatri x={-700} y={-230} w={80} c={wall} haze={haze} /><Chhatri x={700} y={-230} w={80} c={wall} haze={haze} />
        <Dome x={420} y={-230} w={160} c={wall} haze={haze} />
      </g> : null}
      {variant === "court" ? <g>
        {wing(-620, 1240, 280, 16)}
        <rect x={0} y={-280} width={620} height={280} fill={C(wallD)} opacity={0.3} />
        {[-470, 330].map((tx) => <g key={tx}>
          <rect x={tx} y={-520} width={140} height={520} fill={C(wall)} />
          <rect x={tx + 90} y={-520} width={50} height={520} fill={C(wallD)} opacity={0.5} />
          {[0, 1, 2].map((k) => <Arch key={k} x={tx + 40} y={-120 - k * 130} w={60} h={80} c={C(glass)} />)}
          <Dome x={tx + 70} y={-520} w={150} c={wall} haze={haze} />
        </g>)}
        <path d="M-200,0 V-300 Q0,-430 200,-300 V0 Z" fill={C(lit(wall, 0.08))} />
        <Arch x={-110} y={0} w={220} h={250} c={C(glass)} />
      </g> : null}
      {flag ? <g><path d="M0,-760 V-620" stroke={C(D.iron)} strokeWidth={5} /><path d="M0,-760 L70,-748 L0,-734 Z" fill={C(D.britRed)} /></g> : null}
      <rect x={-760} y={-6} width={1520} height={12} fill={C(shd(wall, 0.35))} />
    </G>
  );
};

/** Gothic-revival parliament silhouette with a clock tower (generic). ~1500 wide at s=1, base y. */
export const Parliament: React.FC<{ x: number; y: number; s?: number; haze?: number; c?: string; lightOn?: boolean }> = ({ x, y, s = 1, haze = 0, c = "#c9b48a", lightOn }) => {
  const C = (k: string) => hz(k, haze);
  const win = lightOn ? "#ffd98a" : shd(c, 0.55);
  const spires = (x0: number, n: number, h: number) => Array.from({ length: n }).map((_, i) => (
    <g key={i}><rect x={x0 + i * 38} y={-h - 40} width={10} height={40} fill={C(shd(c, 0.1))} /><path d={`M${x0 + i * 38 - 2},${-h - 40} L${x0 + i * 38 + 5},${-h - 64} L${x0 + i * 38 + 12},${-h - 40} Z`} fill={C(shd(c, 0.1))} /></g>
  ));
  return (
    <G x={x} y={y} s={s}>
      <rect x={-760} y={-240} width={1340} height={240} fill={C(c)} />
      <rect x={-760} y={-240} width={1340} height={10} fill={C(lit(c, 0.2))} />
      {Array.from({ length: 30 }).map((_, i) => <g key={i}>
        <rect x={-740 + i * 44} y={-200} width={16} height={60} rx={8} fill={C(win)} />
        <rect x={-740 + i * 44} y={-110} width={16} height={60} rx={8} fill={C(win)} />
        <rect x={-722 + i * 44} y={-240} width={4} height={240} fill={C(shd(c, 0.15))} />
      </g>)}
      {spires(-750, 36, 240)}
      {/* victoria-style big square tower left */}
      <rect x={-880} y={-560} width={180} height={560} fill={C(c)} />
      <rect x={-760} y={-560} width={60} height={560} fill={C(shd(c, 0.22))} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-850} y={-520 + k * 110} width={20} height={70} rx={10} fill={C(win)} />)}
      {spires(-880, 5, 560)}
      {/* clock tower right */}
      <rect x={560} y={-700} width={120} height={700} fill={C(c)} />
      <rect x={640} y={-700} width={40} height={700} fill={C(shd(c, 0.22))} />
      <rect x={550} y={-770} width={140} height={90} fill={C(lit(c, 0.08))} />
      <circle cx={620} cy={-725} r={34} fill={C(lightOn ? "#ffe9b8" : D.white)} stroke={C(D.brass)} strokeWidth={6} />
      <path d="M620,-725 V-748 M620,-725 L636,-718" stroke={C(D.ink)} strokeWidth={4} />
      <path d="M548,-770 L620,-900 L692,-770 Z" fill={C(shd(c, 0.3))} />
      <path d="M620,-900 V-960" stroke={C(D.brass)} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={590} y={-650 + k * 120} width={14} height={60} rx={7} fill={C(win)} />)}
      <rect x={-900} y={-6} width={1620} height={12} fill={C(shd(c, 0.4))} />
    </G>
  );
};

/**
 * Seat positions for AssemblyHall people, back row first (paint in this order). Coordinates are in screen
 * space for camX = 0; add the same camX shift you pass to AssemblyHall. s = suggested person scale.
 */
export const assemblySeats = (n = 60, rows = 5) => {
  const out: { x: number; y: number; s: number; row: number }[] = [];
  const per = Math.ceil(n / rows);
  for (let r = 0; r < rows; r++) {
    const ry = 560 + r * 95, rs = 0.42 + r * 0.12, half = 520 + r * 150;
    for (let i = 0; i < per && out.length < n; i++) {
      const u = per === 1 ? 0.5 : i / (per - 1);
      const xx = 960 - half + u * half * 2;
      out.push({ x: xx, y: ry + Math.pow((u - 0.5) * 2, 2) * -40 * (1 - r * 0.15), s: rs, row: r });
    }
  }
  return out;
};

/** Grand legislative chamber interior (full frame). camX shifts the view horizontally (parallax). */
export const AssemblyHall: React.FC<{ camX?: number; rows?: number; f?: number; tone?: "warm" | "cool" }> = ({ camX = 0, rows = 5, f = 0, tone = "warm" }) => {
  const wall = tone === "warm" ? "#b89a6a" : "#8a8a80", wallD = shd(wall, 0.35);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={shd(wall, 0.5)} />
      <g transform={`translate(${camX * 0.4} 0)`}>
        {/* back wall with arches, high windows + gallery */}
        <rect x={-200} y={0} width={2320} height={520} fill={wall} />
        {Array.from({ length: 9 }).map((_, i) => {
          const wx = 60 + i * 230;
          return <g key={i}>
            <rect x={wx - 14} y={0} width={28} height={520} fill={wallD} />
            <path d={`M${wx + 40},300 V120 Q${wx + 115},50 ${wx + 190},120 V300 Z`} fill="#e9dcb8" opacity={0.9} />
            <path d={`M${wx + 115},60 V300 M${wx + 40},200 H${wx + 190}`} stroke={wallD} strokeWidth={5} />
          </g>;
        })}
        <rect x={-200} y={330} width={2320} height={22} fill={D.wood} />
        <rect x={-200} y={352} width={2320} height={60} fill={D.woodD} />
        {Array.from({ length: 50 }).map((_, i) => <rect key={i} x={-190 + i * 48} y={352} width={8} height={60} fill={D.wood} />)}
        {/* speaker's dais + canopy */}
        <rect x={860} y={300} width={200} height={230} fill={D.woodD} />
        <path d="M840,300 Q960,220 1080,300 Z" fill={D.maroon} />
        <rect x={900} y={380} width={120} height={130} fill={D.maroon} />
        <rect x={880} y={500} width={160} height={40} fill={D.wood} />
      </g>
      {/* light shafts from the high windows */}
      {Array.from({ length: 5 }).map((_, i) => {
        const x0 = 200 + i * 380 + camX * 0.4 + Math.sin(f * 0.01 + i) * 6;
        return <path key={i} d={`M${x0},60 L${x0 + 160},60 L${x0 + 420},1080 L${x0 + 120},1080 Z`} fill="url(#ar-shaft)" opacity={0.35} />;
      })}
      {/* tiered curved benches */}
      <g transform={`translate(${camX} 0)`}>
        {Array.from({ length: rows }).map((_, r) => {
          const ry = 580 + r * 95, half = 560 + r * 160, sag = -40 * (1 - r * 0.15);
          const d = `M${960 - half},${ry + sag} Q960,${ry - sag * 1.2} ${960 + half},${ry + sag}`;
          return <g key={r}>
            <path d={`${d} L${960 + half},${ry + sag + 70} Q960,${ry - sag * 1.2 + 70} ${960 - half},${ry + sag + 70} Z`} fill={shd(D.wood, 0.15 + (rows - r) * 0.05)} />
            <path d={d} fill="none" stroke={lit(D.wood, 0.25)} strokeWidth={6 + r * 2} />
            <path d={`M${960 - half},${ry + sag + 30} Q960,${ry - sag * 1.2 + 30} ${960 + half},${ry + sag + 30}`} fill="none" stroke="#5a2a22" strokeWidth={10 + r * 3} opacity={0.9} />
          </g>;
        })}
        {/* central floor + despatch table */}
        <path d="M660,1080 L860,650 L1060,650 L1260,1080 Z" fill="url(#ar-floor)" />
        <rect x={880} y={640} width={160} height={50} fill={D.wood} />
        <rect x={900} y={622} width={50} height={22} fill={D.brass} />
      </g>
      {/* columns in the foreground for depth */}
      {[-40, 1800].map((cx) => <g key={cx} transform={`translate(${cx + camX * 1.4} 0)`}>
        <rect x={0} y={0} width={150} height={1080} fill={shd(wall, 0.45)} />
        <rect x={0} y={0} width={36} height={1080} fill={shd(wall, 0.25)} />
        <rect x={-20} y={0} width={190} height={60} fill={shd(wall, 0.55)} />
      </g>)}
    </g>
  );
};

// ---------------------------------------------------------------- town & village
const Awning: React.FC<{ x: number; y: number; w: number; c: string; c2: string }> = ({ x, y, w, c, c2 }) => (
  <g>
    <path d={`M${x},${y} L${x + w},${y} L${x + w + 16},${y + 50} L${x - 16},${y + 50} Z`} fill={c} />
    {Array.from({ length: Math.floor(w / 30) }).map((_, i) => <path key={i} d={`M${x + i * 30 + 15},${y} L${x + i * 30 + 15 - 4},${y + 50} L${x + i * 30 + 30},${y + 50} L${x + i * 30 + 30},${y} Z`} fill={c2} opacity={0.75} />)}
    <path d={`M${x - 16},${y + 50} ${Array.from({ length: Math.floor((w + 32) / 20) }).map((_, i) => `Q${x - 16 + i * 20 + 10},${y + 62} ${x - 16 + (i + 1) * 20},${y + 50}`).join(" ")}`} fill={c} />
  </g>
);

/** A row of bazaar shopfronts ~ (n*260) wide. Base y. */
export const MarketStreet: React.FC<{ x: number; y: number; s?: number; seed?: number; n?: number; haze?: number; f?: number }> = ({ x, y, s = 1, seed = 2, n = 6, haze = 0, f = 0 }) => {
  const r = rng(seed);
  const walls = [D.sandL, D.white, "#d9a878", "#c9b090", "#e0c49a", "#b8a07a"];
  const cloth = [D.saffron, D.indigo, D.maroon, "#3a6a5a", D.ochre, "#8a3a6a"];
  const C = (k: string) => hz(k, haze);
  return (
    <G x={x} y={y} s={s}>
      {Array.from({ length: n }).map((_, i) => {
        const w = 240 + Math.floor(r() * 40), x0 = i * 262, h = 380 + r() * 160;
        const wc = walls[Math.floor(r() * walls.length)], cl = cloth[Math.floor(r() * cloth.length)], cl2 = cloth[Math.floor(r() * cloth.length)];
        return <g key={i}>
          <rect x={x0} y={-h} width={w} height={h} fill={C(wc)} />
          <rect x={x0 + w - 30} y={-h} width={30} height={h} fill={C(shd(wc, 0.2))} />
          <rect x={x0 - 6} y={-h - 14} width={w + 12} height={14} fill={C(shd(wc, 0.25))} />
          {/* jharokha balcony */}
          <g>
            <rect x={x0 + w * 0.22} y={-h + 50} width={w * 0.56} height={110} fill={C(D.wood)} />
            <path d={`M${x0 + w * 0.22},${-h + 50} Q${x0 + w * 0.5},${-h + 6} ${x0 + w * 0.78},${-h + 50} Z`} fill={C(D.woodD)} />
            {[0, 1, 2].map((k) => <Arch key={k} x={x0 + w * 0.26 + k * w * 0.17} y={-h + 150} w={w * 0.12} h={80} c={C(shd(wc, 0.6))} />)}
            <rect x={x0 + w * 0.18} y={-h + 160} width={w * 0.64} height={14} fill={C(D.woodD)} />
          </g>
          {/* shop opening */}
          <rect x={x0 + 20} y={-200} width={w - 40} height={200} fill={C(shd(wc, 0.6))} />
          {Array.from({ length: 4 }).map((_, k) => <rect key={k} x={x0 + 34 + k * ((w - 68) / 4)} y={-170 + (k % 2) * 10} width={(w - 68) / 4 - 8} height={60} fill={C(cloth[(i + k) % cloth.length])} />)}
          <rect x={x0 + 20} y={-100} width={w - 40} height={22} fill={C(D.wood)} />
          {/* baskets on the counter */}
          {[0, 1, 2].map((k) => <g key={k}><ellipse cx={x0 + 60 + k * 70} cy={-100} rx={28} ry={10} fill={C(["#c9302a", "#e0b030", "#7a9a3a"][k])} /><path d={`M${x0 + 32 + k * 70},-100 Q${x0 + 60 + k * 70},-70 ${x0 + 88 + k * 70},-100 Z`} fill={C("#a87a4a")} /></g>)}
          <Awning x={x0 + 10} y={-250} w={w - 20} c={C(cl)} c2={C(lit(cl2, 0.3))} />
          {/* hanging lantern */}
          <g transform={`rotate(${Math.sin(f * 0.04 + i) * 3} ${x0 + w / 2} ${-260})`}>
            <path d={`M${x0 + w / 2},-262 V-238`} stroke={C(D.iron)} strokeWidth={2} />
            <rect x={x0 + w / 2 - 10} y={-238} width={20} height={28} rx={4} fill={C(D.brass)} />
          </g>
        </g>;
      })}
      <rect x={-20} y={-4} width={n * 262 + 40} height={10} fill={C(shd(D.dust, 0.3))} />
    </G>
  );
};
export const Bazaar = MarketStreet;

export const Hut: React.FC<{ x: number; y: number; s?: number; haze?: number; c?: string }> = ({ x, y, s = 1, haze = 0, c = "#b88a5a" }) => (
  <G x={x} y={y} s={s}>
    <rect x={-110} y={-130} width={220} height={130} fill={hz(c, haze)} />
    <rect x={40} y={-130} width={70} height={130} fill={hz(shd(c, 0.2), haze)} />
    <rect x={-30} y={-90} width={56} height={90} fill={hz(shd(c, 0.6), haze)} />
    <path d="M-140,-120 L0,-230 L140,-120 Z" fill={hz("#c9a860", haze)} />
    <path d="M0,-230 L140,-120 L60,-120 Z" fill={hz("#a88a48", haze)} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-130 + i * 23},-122 L${-118 + i * 23},-108`} stroke={hz("#8a6a38", haze)} strokeWidth={3} />)}
  </G>
);
export const Well: React.FC<{ x: number; y: number; s?: number; haze?: number }> = ({ x, y, s = 1, haze = 0 }) => (
  <G x={x} y={y} s={s}>
    <ellipse cx={0} cy={-60} rx={70} ry={18} fill={hz(D.stoneD, haze)} />
    <path d="M-70,-60 V0 H70 V-60 Z" fill={hz(D.stone, haze)} />
    <path d="M20,-60 V0 H70 V-60 Z" fill={hz(D.stoneD, haze)} />
    <path d="M-60,-60 V-170 M60,-60 V-170 M-70,-170 H70" stroke={hz(D.wood, haze)} strokeWidth={10} />
    <circle cx={0} cy={-160} r={14} fill={hz(D.woodD, haze)} />
    <path d="M0,-160 V-90" stroke={hz("#8a7a5a", haze)} strokeWidth={3} />
    <path d="M-14,-90 h28 l-4,22 h-20 Z" fill={hz("#a8702a", haze)} />
  </G>
);
/** Rounded-canopy tree (neem). */
export const NeemTree: React.FC<{ x: number; y: number; s?: number; haze?: number; seed?: number; sway?: number }> = ({ x, y, s = 1, haze = 0, seed = 4, sway = 0 }) => {
  const r = rng(seed);
  const leaf = hz(D.green, haze), leafD = hz(D.greenD, haze), leafL = hz(lit(D.green, 0.2), haze);
  return (
    <G x={x} y={y} s={s}>
      <path d="M-18,0 C-14,-80 -30,-140 -10,-220 L12,-220 C24,-140 16,-80 20,0 Z" fill={hz("#5a4028", haze)} />
      <path d="M-4,-180 L-70,-250 M8,-190 L80,-260" stroke={hz("#5a4028", haze)} strokeWidth={12} />
      <g transform={`rotate(${sway} 0 -220)`}>
        {Array.from({ length: 9 }).map((_, i) => { const a = r() * Math.PI * 2, d = r() * 90; return <ellipse key={i} cx={Math.cos(a) * d} cy={-290 + Math.sin(a) * d * 0.55} rx={90 + r() * 30} ry={60 + r() * 20} fill={i < 3 ? leafD : leaf} />; })}
        {Array.from({ length: 5 }).map((_, i) => <ellipse key={i} cx={-60 + i * 30} cy={-340 + (i % 2) * 20} rx={40} ry={24} fill={leafL} />)}
      </g>
    </G>
  );
};
export const Palm: React.FC<{ x: number; y: number; s?: number; haze?: number; sway?: number }> = ({ x, y, s = 1, haze = 0, sway = 0 }) => (
  <G x={x} y={y} s={s}>
    <path d="M-10,0 Q-30,-200 10,-400 L22,-398 Q-14,-200 12,0 Z" fill={hz("#7a5a3a", haze)} />
    <g transform={`translate(16 -400) rotate(${sway})`}>
      {[-150, -110, -70, -30, 10, 50, 90, 130, 170].map((a, i) => (
        <path key={i} transform={`rotate(${a})`} d="M0,0 Q70,-30 170,20 Q80,-10 0,8 Z" fill={hz(i % 2 ? D.green : D.greenD, haze)} />
      ))}
    </g>
  </G>
);
export const Banyan: React.FC<{ x: number; y: number; s?: number; haze?: number }> = ({ x, y, s = 1, haze = 0 }) => (
  <G x={x} y={y} s={s}>
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-220 + i * 50},-300 Q${-210 + i * 50},-150 ${-215 + i * 50},0`} stroke={hz("#6a5038", haze)} strokeWidth={4} fill="none" />)}
    <path d="M-50,0 C-40,-120 -90,-220 -40,-320 L50,-320 C80,-220 40,-120 60,0 Z" fill={hz("#6a5038", haze)} />
    {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={-260 + i * 75} cy={-360 + (i % 3) * 20} rx={120} ry={80} fill={hz(i % 2 ? D.greenD : D.green, haze)} />)}
  </G>
);
export const Haystack: React.FC<{ x: number; y: number; s?: number; haze?: number }> = ({ x, y, s = 1, haze = 0 }) => (
  <G x={x} y={y} s={s}>
    <path d="M-70,0 Q-80,-90 0,-130 Q80,-90 70,0 Z" fill={hz("#d8b45a", haze)} />
    <path d="M0,-130 Q80,-90 70,0 L20,0 Q40,-80 0,-130 Z" fill={hz("#b8923a", haze)} />
  </G>
);
/** A village cluster: huts, a well, a neem tree, haystacks. ~1500 wide. */
export const Village: React.FC<{ x: number; y: number; s?: number; seed?: number; haze?: number }> = ({ x, y, s = 1, seed = 5, haze = 0 }) => {
  const r = rng(seed);
  return (
    <G x={x} y={y} s={s}>
      <NeemTree x={-520} y={-20} s={1.1} haze={haze} seed={seed} />
      {[-640, -300, 60, 420].map((hx, i) => <Hut key={i} x={hx + r() * 60} y={-10 - (i % 2) * 30} s={0.9 + r() * 0.3} haze={haze} c={["#b88a5a", "#c49a6a", "#a87a4a", "#c8a070"][i]} />)}
      <Haystack x={240} y={0} haze={haze} /><Haystack x={330} y={10} s={0.8} haze={haze} />
      <Well x={-120} y={20} s={0.9} haze={haze} />
      <Palm x={680} y={0} s={0.9} haze={haze} />
    </G>
  );
};

// ---------------------------------------------------------------- railway
export const Track: React.FC<{ y: number; x0?: number; x1?: number; scroll?: number; haze?: number }> = ({ y, x0 = -100, x1 = 2020, scroll = 0, haze = 0 }) => (
  <g>
    <rect x={x0} y={y - 4} width={x1 - x0} height={26} fill={hz("#8a7a62", haze)} />
    {Array.from({ length: Math.ceil((x1 - x0) / 40) + 2 }).map((_, i) => {
      const sx = x0 + ((i * 40 - scroll) % ((x1 - x0) + 80) + ((x1 - x0) + 80)) % ((x1 - x0) + 80) - 40;
      return <rect key={i} x={sx} y={y + 2} width={22} height={12} fill={hz(D.woodD, haze)} />;
    })}
    <rect x={x0} y={y - 2} width={x1 - x0} height={6} fill={hz("#5a5a5e", haze)} />
    <rect x={x0} y={y - 2} width={x1 - x0} height={2} fill={hz("#a8a8aa", haze)} />
  </g>
);

/** Rising, expanding steam/smoke puffs from (x,y). f = frame. dark for coal smoke. */
export const SteamPuffs: React.FC<{ x: number; y: number; f: number; n?: number; dark?: boolean; wind?: number; size?: number; haze?: number }> = ({ x, y, f, n = 8, dark, wind = -2.2, size = 1, haze = 0 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const life = 60, t = ((f + i * (life / n)) % life) / life;
      const px = x + wind * t * life * 1.6, py = y - t * 180 * size;
      const rr = (16 + t * 70) * size;
      const c = dark ? "#4a4642" : "#f2ede4";
      return <circle key={i} cx={px} cy={py} r={rr} fill={hz(c, haze)} opacity={(1 - t) * (dark ? 0.55 : 0.7)} />;
    })}
  </g>
);

/** 19th-century steam locomotive facing right (+tender + `cars` carriages behind it). Loco ~520 wide at s=1. */
export const SteamTrain: React.FC<{ x: number; y: number; s?: number; f?: number; wheelPhase?: number; cars?: number; haze?: number; smoke?: boolean }> = ({ x, y, s = 1, f = 0, wheelPhase = 0, cars = 3, haze = 0, smoke = true }) => {
  const C = (k: string) => hz(k, haze);
  const body = "#2c3a34", bodyL = "#46584e", brass = D.brass, red = "#8a2a22";
  const wheel = (cx: number, r: number) => (
    <g key={cx} transform={`translate(${cx} ${-r - 6})`}>
      <circle r={r} fill={C("#1e1e20")} />
      <circle r={r - 8} fill={C(red)} />
      {[0, 1, 2, 3, 4, 5].map((k) => { const a = wheelPhase + (k * Math.PI) / 3; return <path key={k} d={`M0,0 L${Math.cos(a) * (r - 8)},${Math.sin(a) * (r - 8)}`} stroke={C("#1e1e20")} strokeWidth={4} />; })}
      <circle r={r * 0.2} fill={C(brass)} />
    </g>
  );
  const carriage = (cx: number, i: number) => (
    <g key={`c${i}`} transform={`translate(${cx} 0)`}>
      <rect x={-200} y={-200} width={400} height={150} rx={8} fill={C(i % 2 ? "#6a2a22" : "#5a3a28")} />
      <path d="M-210,-200 Q0,-240 210,-200 Z" fill={C("#3a2a22")} />
      {Array.from({ length: 6 }).map((_, k) => <rect key={k} x={-180 + k * 62} y={-180} width={44} height={50} rx={4} fill={C("#e8d2a0")} opacity={0.85} />)}
      <rect x={-200} y={-110} width={400} height={8} fill={C(D.brass)} />
      {[-130, 130].map((wx) => <g key={wx} transform={`translate(${wx} 0)`}>{[-30, 30].map((dx) => <g key={dx}><circle cx={dx} cy={-26} r={22} fill={C("#1e1e20")} /><circle cx={dx} cy={-26} r={6} fill={C(brass)} /></g>)}</g>)}
      <rect x={-210} y={-56} width={420} height={12} fill={C("#1e1e20")} />
    </g>
  );
  const pr = Math.sin(wheelPhase) * 22, pr2 = Math.cos(wheelPhase) * 22;
  return (
    <G x={x} y={y} s={s}>
      {Array.from({ length: cars }).map((_, i) => carriage(-560 - i * 440, i))}
      {/* tender */}
      <g transform="translate(-300 0)">
        <rect x={-110} y={-180} width={220} height={130} rx={6} fill={C(body)} />
        <path d="M-100,-180 Q0,-215 100,-180 Z" fill={C("#1a1a1a")} />
        <rect x={-110} y={-120} width={220} height={8} fill={C(brass)} />
        {[-60, 60].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={26} fill={C("#1e1e20")} /><circle cx={wx} cy={-30} r={7} fill={C(brass)} /></g>)}
      </g>
      {/* frame */}
      <rect x={-190} y={-80} width={430} height={24} fill={C("#1e1e20")} />
      {/* boiler */}
      <rect x={-40} y={-210} width={260} height={110} rx={50} fill={C(body)} />
      <rect x={-40} y={-210} width={260} height={30} rx={14} fill={C(bodyL)} />
      {[10, 80, 150].map((bx) => <rect key={bx} x={bx} y={-212} width={10} height={114} fill={C(brass)} />)}
      <circle cx={222} cy={-156} r={52} fill={C("#1e2622")} />
      <circle cx={222} cy={-156} r={14} fill={C(brass)} />
      {/* tall chimney + dome + bell */}
      <path d="M170,-210 L160,-330 L220,-330 L208,-210 Z" fill={C("#1a1a1a")} />
      <path d="M150,-330 L230,-330 L218,-350 L162,-350 Z" fill={C("#1a1a1a")} />
      <path d="M60,-210 Q60,-268 90,-268 Q120,-268 120,-210 Z" fill={C(brass)} />
      <path d="M-10,-210 Q-10,-240 10,-240 Q30,-240 30,-210 Z" fill={C(brass)} />
      {/* cab */}
      <rect x={-190} y={-290} width={160} height={210} fill={C(red)} />
      <rect x={-200} y={-300} width={180} height={22} fill={C("#1a1a1a")} />
      <rect x={-170} y={-260} width={60} height={60} rx={6} fill={C("#e8c890")} opacity={0.8} />
      {/* headlamp + cowcatcher */}
      <path d="M200,-260 h36 v40 h-36 Z" fill={C("#2a2a2a")} />
      <circle cx={236} cy={-240} r={14} fill={C("#fff2c0")} />
      <path d="M240,-60 L330,-6 L240,-6 Z" fill={C(red)} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${248 + k * 18},-54 L${262 + k * 18},-6`} stroke={C("#1e1e20")} strokeWidth={4} />)}
      {/* wheels + connecting rod */}
      {wheel(-120, 34)}{wheel(-10, 56)}{wheel(120, 56)}{wheel(210, 28)}
      <path d={`M${-10 + pr},${-62 + pr2} L${120 + pr},${-62 + pr2}`} stroke={C("#b8b8b0")} strokeWidth={10} strokeLinecap="round" />
      <path d={`M${120 + pr},${-62 + pr2} L210,-110`} stroke={C("#b8b8b0")} strokeWidth={7} strokeLinecap="round" />
      <rect x={150} y={-122} width={90} height={30} rx={8} fill={C("#1e1e20")} />
      {smoke ? <SteamPuffs x={190} y={-350} f={f} n={9} dark haze={haze} /> : null}
      {smoke ? <SteamPuffs x={-60} y={-60} f={f + 13} n={5} wind={-3} size={0.5} haze={haze} /> : null}
    </G>
  );
};

/** Iron-trussed station shed over a platform. ~1600 wide, base y (platform top). */
export const StationShed: React.FC<{ x: number; y: number; s?: number; haze?: number }> = ({ x, y, s = 1, haze = 0 }) => {
  const C = (k: string) => hz(k, haze);
  return (
    <G x={x} y={y} s={s}>
      <rect x={-820} y={0} width={1640} height={40} fill={C(D.stone)} />
      <rect x={-820} y={0} width={1640} height={10} fill={C(lit(D.stone, 0.25))} />
      <path d="M-860,-520 Q0,-760 860,-520 L860,-490 Q0,-730 -860,-490 Z" fill={C(D.iron)} />
      <path d="M-860,-505 Q0,-745 860,-505" fill="none" stroke={C("#e9e2d0")} strokeWidth={30} opacity={0.18} />
      {Array.from({ length: 9 }).map((_, i) => {
        const px = -800 + i * 200;
        return <g key={i}>
          <rect x={px - 8} y={-560} width={16} height={560} fill={C(D.iron)} />
          <path d={`M${px},-420 L${px + 100},-520 L${px + 200},-420`} stroke={C(D.iron)} strokeWidth={6} fill="none" />
          <circle cx={px} cy={-420} r={14} fill={C(D.iron)} />
          {i % 3 === 1 ? <g><path d={`M${px},-420 V-340`} stroke={C(D.iron)} strokeWidth={3} /><circle cx={px} cy={-326} r={22} fill={C(D.white)} stroke={C(D.iron)} strokeWidth={4} /></g> : null}
        </g>;
      })}
      <path d="M-860,-560 H860" stroke={C(D.iron)} strokeWidth={10} />
    </G>
  );
};

// ---------------------------------------------------------------- industry & ports
/** Brick textile mill with saw-tooth roof and chimneys. ~1200 wide. */
export const Mill: React.FC<{ x: number; y: number; s?: number; f?: number; chimneys?: number; smoke?: boolean; haze?: number; lit?: boolean }> = ({ x, y, s = 1, f = 0, chimneys = 2, smoke = true, haze = 0, lit: lightOn }) => {
  const C = (k: string) => hz(k, haze);
  const brick = D.red, brickD = D.redD;
  return (
    <G x={x} y={y} s={s}>
      {Array.from({ length: chimneys }).map((_, i) => {
        const cx = -420 + i * 640;
        return <g key={i}>
          <path d={`M${cx - 34},0 L${cx - 22},-640 L${cx + 22},-640 L${cx + 34},0 Z`} fill={C(brickD)} />
          <path d={`M${cx},0 L${cx + 22},-640 L${cx + 34},0 Z`} fill={C(shd(brickD, 0.2))} />
          <rect x={cx - 30} y={-660} width={60} height={24} fill={C("#3a2018")} />
          {smoke ? <SteamPuffs x={cx} y={-670} f={f + i * 17} n={10} dark wind={-2} size={1.3} haze={haze} /> : null}
        </g>;
      })}
      <rect x={-600} y={-300} width={1200} height={300} fill={C(brick)} />
      <rect x={300} y={-300} width={300} height={300} fill={C(brickD)} opacity={0.5} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-600 + i * 150},-300 L${-600 + i * 150},-400 L${-450 + i * 150},-300 Z`} fill={C(i % 2 ? brickD : shd(brick, 0.1))} />)}
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-596 + i * 150},-306 L${-596 + i * 150},-390 L${-560 + i * 150},-366 L${-560 + i * 150},-306 Z`} fill={C(lightOn ? "#ffd98a" : "#9ab0b8")} opacity={0.85} />)}
      {Array.from({ length: 2 }).map((_, row) => Array.from({ length: 12 }).map((_, i) => (
        <rect key={`${row}-${i}`} x={-570 + i * 98} y={-260 + row * 120} width={56} height={80} rx={26} fill={C(lightOn ? "#ffcf78" : "#3a2a26")} />
      )))}
      <rect x={-600} y={-160} width={1200} height={8} fill={C(D.white)} opacity={0.5} />
      <rect x={-60} y={-130} width={120} height={130} fill={C("#2a1a14")} />
      <text x={0} y={-276} textAnchor="middle" fontFamily={SERIF} fontSize={36} fill={C(D.white)} opacity={0.9} letterSpacing={6}>SPINNING &amp; WEAVING MILLS</text>
    </G>
  );
};

/** A row of looms (interior), shuttles moving with f. ~ n*200 wide. */
export const LoomRow: React.FC<{ x: number; y: number; s?: number; f?: number; n?: number; haze?: number }> = ({ x, y, s = 1, f = 0, n = 5, haze = 0 }) => {
  const C = (k: string) => hz(k, haze);
  return (
    <G x={x} y={y} s={s}>
      {Array.from({ length: n }).map((_, i) => {
        const lx = i * 210, sh = Math.sin(f * 0.35 + i) * 60;
        return <g key={i}>
          <rect x={lx} y={-200} width={170} height={200} fill="none" stroke={C(D.woodD)} strokeWidth={12} />
          <rect x={lx + 10} y={-160} width={150} height={80} fill={C(D.cotton)} />
          {Array.from({ length: 12 }).map((_, k) => <path key={k} d={`M${lx + 14 + k * 12},-200 V-160`} stroke={C("#c9c2b0")} strokeWidth={1.5} />)}
          <rect x={lx + 85 + sh - 14} y={-166} width={28} height={10} rx={4} fill={C(D.brass)} />
          <rect x={lx - 6} y={-90} width={182} height={14} fill={C(D.wood)} />
          <rect x={lx + 20} y={-60} width={130} height={20} fill={C(D.iron)} />
        </g>;
      })}
    </G>
  );
};

/** Overhead line shaft with belts + gear (workshop prop). */
export const BeltDrive: React.FC<{ x: number; y: number; s?: number; f?: number; n?: number }> = ({ x, y, s = 1, f = 0, n = 4 }) => (
  <G x={x} y={y} s={s}>
    <rect x={-40} y={-8} width={n * 240 + 80} height={16} fill={D.iron} />
    {Array.from({ length: n }).map((_, i) => <g key={i}>
      <circle cx={i * 240 + 60} cy={0} r={40} fill="none" stroke={D.iron} strokeWidth={10} />
      <path d={`M${i * 240 + 22},0 L${i * 240 + 40},320 M${i * 240 + 98},0 L${i * 240 + 80},320`} stroke="#6a4a2a" strokeWidth={8} strokeDasharray="30 14" strokeDashoffset={-f * 6} />
    </g>)}
  </G>
);
export const Gear: React.FC<{ x: number; y: number; r?: number; f?: number; c?: string; teeth?: number }> = ({ x, y, r = 80, f = 0, c = D.iron, teeth = 12 }) => (
  <g transform={`translate(${x} ${y}) rotate(${f * 2})`}>
    {Array.from({ length: teeth }).map((_, i) => <rect key={i} x={-r * 0.12} y={-r - r * 0.18} width={r * 0.24} height={r * 0.3} fill={c} transform={`rotate(${(i * 360) / teeth})`} />)}
    <circle r={r} fill={c} />
    <circle r={r * 0.6} fill={lit(c, 0.2)} />
    <circle r={r * 0.18} fill={shd(c, 0.3)} />
  </g>
);

/** Ship facing right. kind "steamer" (funnel, smoke) or "sailing" (three-master). ~600 wide; y = waterline. */
export const Ship: React.FC<{ x: number; y: number; s?: number; kind?: "steamer" | "sailing"; f?: number; haze?: number }> = ({ x, y, s = 1, kind = "steamer", f = 0, haze = 0 }) => {
  const C = (k: string) => hz(k, haze);
  const bob = Math.sin(f * 0.05) * 4;
  return (
    <G x={x} y={y + bob} s={s}>
      <path d="M-300,-80 L300,-80 L260,10 L-270,10 Z" fill={C("#2a2a2c")} />
      <path d="M-300,-80 L300,-80 L292,-62 L-296,-62 Z" fill={C(D.white)} />
      <path d="M-280,-20 L270,-20" stroke={C(D.britRed)} strokeWidth={10} />
      {kind === "steamer" ? <g>
        <rect x={-160} y={-140} width={300} height={60} fill={C(D.white)} />
        {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={-140 + i * 36} cy={-110} r={7} fill={C(D.slate)} />)}
        <path d="M-10,-140 L-20,-260 L40,-260 L36,-140 Z" fill={C("#c9a24a")} />
        <rect x={-24} y={-270} width={68} height={22} fill={C("#1a1a1a")} />
        <SteamPuffs x={8} y={-280} f={f} n={8} dark wind={-2.5} size={1.1} haze={haze} />
        <path d="M-240,-80 V-220 M200,-80 V-200" stroke={C(D.woodD)} strokeWidth={6} />
      </g> : <g>
        {[-180, 0, 170].map((mx, i) => <g key={mx}>
          <path d={`M${mx},-80 V${-380 + i * 30}`} stroke={C(D.woodD)} strokeWidth={8} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${mx - 90 + k * 12},${-350 + i * 30 + k * 95} Q${mx + Math.sin(f * 0.04) * 6},${-300 + i * 30 + k * 95} ${mx + 90 - k * 12},${-350 + i * 30 + k * 95} L${mx + 80 - k * 12},${-270 + i * 30 + k * 95} Q${mx},${-250 + i * 30 + k * 95} ${mx - 80 + k * 12},${-270 + i * 30 + k * 95} Z`} fill={C(D.cotton)} />)}
        </g>)}
      </g>}
    </G>
  );
};

/** Harbour: water band, stone quay, cranes, crates & sacks. Quay top at y. */
export const Port: React.FC<{ x?: number; y: number; f?: number; haze?: number; cranes?: number }> = ({ x = 0, y, f = 0, haze = 0, cranes = 3 }) => {
  const C = (k: string) => hz(k, haze);
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={-100} y={y - 120} width={2120} height={140} fill={C(D.water)} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${(i * 160 + f * 0.8) % 2120 - 100},${y - 70 + (i % 3) * 20} q30,-8 60,0`} stroke={C(lit(D.water, 0.3))} strokeWidth={3} fill="none" />)}
      <rect x={-100} y={y} width={2120} height={400} fill={C(D.stone)} />
      <rect x={-100} y={y} width={2120} height={16} fill={C(lit(D.stone, 0.25))} />
      {Array.from({ length: cranes }).map((_, i) => {
        const cx = 300 + i * 620, a = Math.sin(f * 0.01 + i) * 8;
        return <g key={i}>
          <path d={`M${cx - 50},${y} L${cx},${y - 380} L${cx + 50},${y}`} stroke={C(D.iron)} strokeWidth={12} fill="none" />
          <path d={`M${cx - 30},${y - 120} H${cx + 30} M${cx - 20},${y - 240} H${cx + 20}`} stroke={C(D.iron)} strokeWidth={6} />
          <g transform={`rotate(${a - 20} ${cx} ${y - 380})`}><path d={`M${cx},${y - 380} L${cx + 300},${y - 400}`} stroke={C(D.iron)} strokeWidth={10} /><path d={`M${cx + 290},${y - 400} V${y - 220}`} stroke={C("#5a5a5a")} strokeWidth={3} /><rect x={cx + 260} y={y - 222} width={60} height={44} fill={C(D.wood)} /></g>
        </g>;
      })}
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={120 + i * 170} y={y - 50 - (i % 2) * 40} width={70} height={50} fill={C(i % 3 ? D.wood : D.khaki)} stroke={C(D.woodD)} strokeWidth={3} />)}
    </g>
  );
};
export const Dock = Port;

/** Irrigation canal band with flowing highlights; centre line y. */
export const IrrigationCanal: React.FC<{ y: number; x0?: number; x1?: number; flow?: number; w?: number; haze?: number; fill?: number }> = ({ y, x0 = -50, x1 = 1970, flow = 0, w = 60, haze = 0, fill = 1 }) => {
  const xe = x0 + (x1 - x0) * fill;
  return (
    <g>
      <rect x={x0} y={y - w / 2 - 10} width={x1 - x0} height={w + 20} fill={hz(D.earthD, haze)} />
      <rect x={x0} y={y - w / 2} width={xe - x0} height={w} fill={hz(D.water, haze)} />
      {Array.from({ length: Math.floor((xe - x0) / 90) }).map((_, i) => <path key={i} d={`M${x0 + ((i * 90 + flow * 3) % Math.max(1, xe - x0))},${y - w * 0.2 + (i % 2) * w * 0.3} h36`} stroke={hz(lit(D.water, 0.4), haze)} strokeWidth={3} />)}
    </g>
  );
};

// ---------------------------------------------------------------- education & today
export const School: React.FC<{ x: number; y: number; s?: number; haze?: number; label?: string }> = ({ x, y, s = 1, haze = 0, label = "COLLEGE OF ENGINEERING" }) => {
  const C = (k: string) => hz(k, haze);
  return (
    <G x={x} y={y} s={s}>
      <rect x={-520} y={-260} width={1040} height={260} fill={C(D.white)} />
      <rect x={240} y={-260} width={280} height={260} fill={C(D.whiteD)} />
      <path d="M-200,-260 L0,-380 L200,-260 Z" fill={C(D.red)} />
      <path d="M0,-380 L200,-260 L100,-260 Z" fill={C(D.redD)} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-180 + i * 50} y={-250} width={22} height={240} fill={C(lit(D.white, 0.3))} stroke={C(D.whiteD)} strokeWidth={3} />)}
      {Array.from({ length: 6 }).map((_, i) => <g key={i}><Arch x={-490 + i * 50} y={-40} w={30} h={90} c={C(D.slate)} /><Arch x={260 + i * 42} y={-40} w={26} h={90} c={C(D.slate)} /></g>)}
      <rect x={-520} y={-150} width={1040} height={8} fill={C(D.red)} />
      <text x={0} y={-284} textAnchor="middle" fontFamily={SERIF} fontSize={24} fill={C(D.white)} letterSpacing={4}>{label}</text>
      <path d="M0,-380 V-430" stroke={C(D.iron)} strokeWidth={4} />
      <rect x={-560} y={-6} width={1120} height={12} fill={C(D.stoneD)} />
    </G>
  );
};

/** Original generic modern skyline (glass towers). ~1900 wide, base y. lit adds window lights. */
export const ModernSkyline: React.FC<{ x: number; y: number; s?: number; lit?: number; seed?: number; haze?: number }> = ({ x, y, s = 1, lit: L = 0, seed = 9, haze = 0 }) => {
  const r = rng(seed);
  const C = (k: string) => hz(k, haze);
  return (
    <G x={x} y={y} s={s}>
      {Array.from({ length: 16 }).map((_, i) => {
        const bw = 90 + r() * 80, bh = 260 + r() * 520, bx = -950 + i * 120 + r() * 30, kind = Math.floor(r() * 3);
        return <g key={i}>
          {kind === 0 ? <rect x={bx} y={-bh} width={bw} height={bh} fill={C("#5a7a8c")} /> :
            kind === 1 ? <path d={`M${bx},0 V${-bh + 40} L${bx + bw / 2},${-bh} L${bx + bw},${-bh + 40} V0 Z`} fill={C("#6a8798")} /> :
              <path d={`M${bx},0 V${-bh} Q${bx + bw},${-bh - 30} ${bx + bw},${-bh + 60} V0 Z`} fill={C("#4e6a7c")} />}
          <rect x={bx + bw * 0.6} y={-bh + 40} width={bw * 0.4} height={bh - 40} fill={C("#2e4250")} opacity={0.45} />
          <rect x={bx + 6} y={-bh + 50} width={bw * 0.25} height={bh - 60} fill="url(#ar-glass)" opacity={0.35} />
          {Array.from({ length: Math.floor(bh / 34) }).map((_, k) => <rect key={k} x={bx + 6} y={-bh + 50 + k * 34} width={bw - 12} height={3} fill={C("#a8c4d2")} opacity={0.4} />)}
          {L > 0 ? Array.from({ length: 10 }).map((_, k) => <rect key={`l${k}`} x={bx + 8 + r() * (bw - 24)} y={-bh + 60 + r() * (bh - 80)} width={10} height={8} fill="#ffe2a0" opacity={L * (0.5 + r() * 0.5)} />) : null}
        </g>;
      })}
    </G>
  );
};

/** Modern station / transport hub with a curved roof and a metro train; base y. */
export const ModernStation: React.FC<{ x: number; y: number; s?: number; f?: number; haze?: number }> = ({ x, y, s = 1, f = 0, haze = 0 }) => {
  const C = (k: string) => hz(k, haze);
  const tx = ((f * 8) % 2400) - 1200;
  return (
    <G x={x} y={y} s={s}>
      <path d="M-800,-120 Q0,-520 800,-120 L800,-90 Q0,-490 -800,-90 Z" fill={C("#e8eef0")} />
      <path d="M-760,-110 Q0,-480 760,-110 L760,0 L-760,0 Z" fill="url(#ar-glass)" opacity={0.45} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-700 + i * 128},0 L${-700 + i * 128},${-150 - Math.sin((i / 11) * Math.PI) * 300}`} stroke={C("#cfd8dc")} strokeWidth={8} />)}
      <rect x={-820} y={-20} width={1640} height={20} fill={C("#9aa4a8")} />
      <g transform={`translate(${tx} 0)`}>
        <path d="M-420,-150 H360 Q420,-150 440,-80 L440,-24 H-420 Z" fill={C("#f2f4f4")} />
        <rect x={-420} y={-70} width={860} height={14} fill={C(D.alt)} />
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-400 + i * 88} y={-132} width={64} height={46} rx={6} fill={C("#2a3a46")} />)}
      </g>
      <rect x={-820} y={-26} width={1640} height={6} fill={C("#5a6266")} />
    </G>
  );
};

/** Modern campus: low glass blocks + solar panels + trees; base y. */
export const ModernCampus: React.FC<{ x: number; y: number; s?: number; haze?: number }> = ({ x, y, s = 1, haze = 0 }) => {
  const C = (k: string) => hz(k, haze);
  return (
    <G x={x} y={y} s={s}>
      <rect x={-620} y={-260} width={560} height={260} fill="url(#ar-glass)" />
      <rect x={-620} y={-270} width={560} height={14} fill={C("#e8eef0")} />
      {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-610 + i * 80} y={-256} width={4} height={256} fill={C("#e8eef0")} />)}
      <path d="M-20,0 V-340 Q160,-420 340,-340 V0 Z" fill={C("#d8dee0")} />
      {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={10 + i * 80} y={-300} width={50} height={280} fill="url(#ar-glass)" opacity={0.8} />)}
      {Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${380 + i * 70} -40) skewX(-20)`}><rect x={0} y={0} width={60} height={34} fill={C("#2a3f6a")} stroke={C("#c9d4dc")} strokeWidth={2} /><path d="M20,0 V34 M40,0 V34 M0,17 H60" stroke={C("#5a7aa8")} strokeWidth={1.5} /></g>)}
      <NeemTree x={-700} y={0} s={0.6} haze={haze} /><NeemTree x={760} y={0} s={0.55} haze={haze} seed={8} />
    </G>
  );
};

// ---------------------------------------------------------------- First World War props (no gore)
export const Tent: React.FC<{ x: number; y: number; s?: number; haze?: number }> = ({ x, y, s = 1, haze = 0 }) => (
  <G x={x} y={y} s={s}>
    <path d="M-160,0 L0,-170 L160,0 Z" fill={hz(D.khaki, haze)} />
    <path d="M0,-170 L160,0 L60,0 Z" fill={hz(shd(D.khaki, 0.25), haze)} />
    <path d="M-30,0 L0,-110 L30,0 Z" fill={hz(shd(D.khaki, 0.55), haze)} />
    <path d="M0,-170 V-200" stroke={hz(D.woodD, haze)} strokeWidth={5} />
  </G>
);
export const Sandbags: React.FC<{ x: number; y: number; s?: number; n?: number; rows?: number; haze?: number }> = ({ x, y, s = 1, n = 8, rows = 3, haze = 0 }) => (
  <G x={x} y={y} s={s}>
    {Array.from({ length: rows }).map((_, r) => Array.from({ length: n - r }).map((_, i) => (
      <g key={`${r}-${i}`}><rect x={i * 70 + r * 35} y={-34 - r * 32} width={66} height={34} rx={14} fill={hz((i + r) % 2 ? "#a8946a" : "#988458", haze)} /><rect x={i * 70 + r * 35 + 4} y={-34 - r * 32} width={58} height={8} rx={4} fill={hz("#bca880", haze)} /></g>
    )))}
  </G>
);
export const RifleStack: React.FC<{ x: number; y: number; s?: number; haze?: number }> = ({ x, y, s = 1, haze = 0 }) => (
  <G x={x} y={y} s={s}>
    {[-20, 0, 20].map((a, i) => <g key={i} transform={`rotate(${a})`}><rect x={-4} y={-220} width={8} height={170} fill={hz("#3a3a3a", haze)} /><path d="M-8,-50 L8,-50 L14,0 L-10,0 Z" fill={hz(D.wood, haze)} /></g>)}
  </G>
);
/** Tear-off wall calendar showing month/year (big year). tear 0..1 peels the top page. */
export const Calendar: React.FC<{ x: number; y: number; s?: number; month?: string; year?: string | number; tear?: number }> = ({ x, y, s = 1, month = "AUGUST", year = 1914, tear = 0 }) => (
  <G x={x} y={y} s={s}>
    <rect x={-160} y={-420} width={320} height={420} fill={D.paperD} />
    <rect x={-160} y={-420} width={320} height={70} fill={D.britRed} />
    <circle cx={-80} cy={-420} r={10} fill={D.iron} /><circle cx={80} cy={-420} r={10} fill={D.iron} />
    <text x={0} y={-372} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={D.paper} letterSpacing={4}>{month}</text>
    <text x={0} y={-180} textAnchor="middle" fontFamily={SERIF} fontSize={150} fill={D.ink}>{year}</text>
    {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 7 }).map((_, c) => <rect key={`${r}${c}`} x={-130 + c * 38} y={-130 + r * 28} width={28} height={18} fill={D.sepia} opacity={0.25} />))}
    {tear > 0 ? <path d={`M-160,-350 L160,-350 L160,${-350 + 350 * (1 - tear)} L-160,0 Z`} fill={D.paper} opacity={1 - tear} transform={`rotate(${tear * 25} 160 -350)`} /> : null}
  </G>
);
/** Writing desk with papers + optional lamp & telegraph key. Top surface at y. */
export const Desk: React.FC<{ x: number; y: number; s?: number; lamp?: boolean; telegraph?: boolean; papers?: number }> = ({ x, y, s = 1, lamp = true, telegraph, papers = 4 }) => (
  <G x={x} y={y} s={s}>
    <rect x={-360} y={0} width={720} height={30} fill={D.wood} />
    <rect x={-360} y={0} width={720} height={6} fill={lit(D.wood, 0.25)} />
    <rect x={-330} y={30} width={40} height={300} fill={D.woodD} /><rect x={290} y={30} width={40} height={300} fill={D.woodD} />
    <rect x={-300} y={30} width={600} height={70} fill={shd(D.wood, 0.2)} />
    {Array.from({ length: papers }).map((_, i) => <g key={i} transform={`translate(${-200 + i * 70} -4) rotate(${-8 + i * 5})`}><rect x={-60} y={-6} width={120} height={8} fill={D.paper} /><rect x={-50} y={-4} width={70} height={2} fill={D.sepia} opacity={0.5} /></g>)}
    {lamp ? <Lamp x={250} y={0} /> : null}
    {telegraph ? <Telegraph x={-250} y={0} /> : null}
  </G>
);
export const Lamp: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => (
  <G x={x} y={y} s={s}>
    {on ? <circle cx={0} cy={-90} r={140} fill="url(#ar-sun)" opacity={0.5} /> : null}
    <path d="M-34,0 h68 l-10,-20 h-48 Z" fill={D.brass} />
    <rect x={-6} y={-60} width={12} height={40} fill={D.brass} />
    <path d="M-30,-60 Q-36,-120 0,-130 Q36,-120 30,-60 Z" fill={on ? "#ffe8b0" : "#d8d0c0"} opacity={0.9} />
    <path d="M-40,-128 h80 l-14,-30 h-52 Z" fill="#2a5a3a" />
  </G>
);
export const Telegraph: React.FC<{ x: number; y: number; s?: number; press?: number }> = ({ x, y, s = 1, press = 0 }) => (
  <G x={x} y={y} s={s}>
    <rect x={-70} y={-16} width={140} height={16} fill={D.woodD} />
    <rect x={-50} y={-30} width={100} height={14} fill={D.brass} />
    <g transform={`rotate(${press * 6} 30 -30)`}><rect x={-40} y={-44} width={80} height={8} fill={D.brass} /><circle cx={-40} cy={-46} r={10} fill={D.black} /></g>
  </G>
);

// ---------------------------------------------------------------- drought & relief (respectful)
/** Cracked dry field strip, w wide, top at y. */
export const DryField: React.FC<{ x: number; y: number; w?: number; h?: number; seed?: number; haze?: number }> = ({ x, y, w = 1920, h = 400, seed = 7, haze = 0 }) => {
  const r = rng(seed);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={hz(D.dust, haze)} />
      <rect x={x} y={y} width={w} height={h} fill="url(#ar-fade)" opacity={0.25} />
      {Array.from({ length: Math.floor(w / 30) }).map((_, i) => {
        const cx = x + r() * w, cy = y + 20 + r() * (h - 30), sc = 0.4 + ((cy - y) / h) * 1.2;
        let d = `M${cx},${cy}`; let px = cx, py = cy;
        for (let k = 0; k < 4; k++) { px += (r() - 0.5) * 70 * sc; py += (r() - 0.5) * 16 * sc; d += ` L${px},${py}`; }
        return <path key={i} d={d} stroke={hz(D.earthD, haze)} strokeWidth={1 + sc * 1.6} fill="none" opacity={0.7} />;
      })}
      {Array.from({ length: 30 }).map((_, i) => { const sx = x + r() * w, sy = y + 30 + r() * (h - 40); return <path key={`s${i}`} d={`M${sx},${sy} l-6,-18 M${sx},${sy} l2,-22 M${sx},${sy} l8,-16`} stroke={hz("#a8905a", haze)} strokeWidth={2} />; })}
    </g>
  );
};
export const GrainSacks: React.FC<{ x: number; y: number; s?: number; n?: number; haze?: number }> = ({ x, y, s = 1, n = 5, haze = 0 }) => (
  <G x={x} y={y} s={s}>
    {Array.from({ length: n }).map((_, i) => {
      const sx = (i % 3) * 110 + Math.floor(i / 3) * 55, sy = -Math.floor(i / 3) * 70;
      return <g key={i} transform={`translate(${sx} ${sy})`}>
        <path d="M-58,0 Q-70,-50 -40,-70 Q-20,-84 0,-86 Q20,-84 40,-70 Q70,-50 58,0 Z" fill={hz("#b8955e", haze)} />
        <path d="M14,-84 Q44,-74 52,-50 Q66,-22 58,0 L24,0 Q40,-40 14,-84 Z" fill={hz("#957444", haze)} />
        <path d="M-16,-86 Q-10,-100 0,-104 Q10,-100 16,-86" fill={hz("#a8854e", haze)} />
        <path d="M-14,-88 Q0,-80 14,-88" stroke={hz("#6a5030", haze)} strokeWidth={4} fill="none" />
        <path d="M-40,-40 Q0,-30 40,-40" stroke={hz("#d8bf8a", haze)} strokeWidth={3} fill="none" opacity={0.6} />
      </g>;
    })}
  </G>
);
/** Relief kitchen: an awning over large cooking pots with soft steam. ~800 wide. */
export const ReliefKitchen: React.FC<{ x: number; y: number; s?: number; f?: number; haze?: number }> = ({ x, y, s = 1, f = 0, haze = 0 }) => {
  const C = (k: string) => hz(k, haze);
  return (
    <G x={x} y={y} s={s}>
      {[-380, 380].map((px) => <rect key={px} x={px - 8} y={-320} width={16} height={320} fill={C(D.woodD)} />)}
      <path d="M-420,-320 L420,-320 L440,-260 L-440,-260 Z" fill={C(D.khadi)} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-440 + i * 63},-260 q31,22 63,0`} fill={C(D.khadi)} />)}
      {[-220, 0, 220].map((px, i) => <g key={px}>
        <rect x={px - 70} y={-40} width={140} height={40} fill={C(D.stoneD)} />
        <path d={`M${px - 90},-130 Q${px - 96},-40 ${px},-40 Q${px + 96},-40 ${px + 90},-130 Z`} fill={C("#5a4a3a")} />
        <ellipse cx={px} cy={-130} rx={90} ry={16} fill={C("#3a2e24")} />
        <ellipse cx={px} cy={-130} rx={78} ry={11} fill={C("#e8d8a8")} />
        <circle cx={px - 40} cy={-30} r={10} fill="#ff9a3a" opacity={0.7 + Math.sin(f * 0.3 + i) * 0.2} />
        <SteamPuffs x={px} y={-140} f={f + i * 20} n={5} wind={-0.6} size={0.7} haze={haze} />
      </g>)}
    </G>
  );
};
/** Bullock cart facing right with two oxen; wheel = rotation (radians). ~520 wide. */
export const BullockCart: React.FC<{ x: number; y: number; s?: number; wheel?: number; load?: "sacks" | "hay" | "none"; haze?: number; walk?: number }> = ({ x, y, s = 1, wheel = 0, load = "sacks", haze = 0, walk = 0 }) => {
  const C = (k: string) => hz(k, haze);
  const ox = (ox0: number, ph: number) => (
    <g transform={`translate(${ox0} 0)`}>
      {[-50, -30, 40, 60].map((lx, i) => <path key={i} d={`M${lx},-60 L${lx + Math.sin(walk + ph + i * 1.7) * 10},0`} stroke={C("#d8d0c0")} strokeWidth={14} strokeLinecap="round" />)}
      <ellipse cx={5} cy={-90} rx={80} ry={42} fill={C("#e8e0d0")} />
      <path d="M-10,-130 Q10,-150 30,-128 Z" fill={C("#d8d0c0")} />
      <ellipse cx={92} cy={-112} rx={32} ry={24} fill={C("#e0d8c8")} />
      <path d="M86,-130 L76,-162 M100,-132 L110,-164" stroke={C("#5a4a3a")} strokeWidth={6} strokeLinecap="round" />
      <circle cx={104} cy={-114} r={4} fill={C(D.ink)} />
    </g>
  );
  return (
    <G x={x} y={y} s={s}>
      <path d="M-60,-120 L230,-110" stroke={C(D.woodD)} strokeWidth={8} />
      {ox(260, 0)}{ox(200, 1.4)}
      <rect x={-260} y={-150} width={240} height={30} fill={C(D.wood)} />
      <path d="M-260,-150 L-280,-220 M-20,-150 L0,-220" stroke={C(D.woodD)} strokeWidth={6} />
      {load === "sacks" ? <GrainSacks x={-180} y={-150} s={0.55} n={4} haze={haze} /> : load === "hay" ? <path d="M-260,-150 Q-140,-260 -20,-150 Z" fill={C("#d8b45a")} /> : null}
      <g transform={`translate(-140 -70)`}>
        <circle r={66} fill="none" stroke={C(D.woodD)} strokeWidth={12} />
        {[0, 1, 2, 3, 4, 5].map((k) => { const a = wheel + (k * Math.PI) / 3; return <path key={k} d={`M0,0 L${Math.cos(a) * 62},${Math.sin(a) * 62}`} stroke={C(D.wood)} strokeWidth={7} />; })}
        <circle r={12} fill={C(D.woodD)} />
      </g>
    </G>
  );
};

// keep SANS referenced for consumers that import it from here
export const ARCH_FONTS = { SERIF, SANS };
