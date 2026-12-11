// Ep.34 style kit — the four repository styles, extended for a 1080×1920 film.
//  · Style 21 80s CEL ANIME (src/styles/toon-and-paper/toon.tsx): cels held on threes with a tiny registration
//    jitter, hard two-tone cel shading with ink lines (#1a1233), a painted background (fractal-noise displaced
//    blobs), airbrush blur, a screen-blended bloom pass of the whole scene, 4-point star glints, film grain.
//  · Style 16 CEL LINE BOIL (src/styles/drawn/line.tsx + core.ts): every ink line is a tapered brush shape built
//    from the path's points with wobble(), re-drawn with a different seed every 2 frames so it "boils".
//  · Style 08 HAND-DRAWN PENCIL SKETCH (src/styles/originals/originals.tsx): warm paper + grain, graphite lines drawn
//    twice (offset copy), diagonal hatching clipped to shapes, a Rough displacement whose seed changes on twos.
//  · Style 02 CHALKBOARD (src/styles/drawn/boards.tsx): green-black slate with smudges and blurred eraser smears,
//    chalk lines through the ck-line filter (broken grain + dust halo), side-of-chalk fills through ck-side
//    (scan-line hatching), falling dust, a vignette, a wooden frame and tray with chalk sticks.
import React from "react";

export const W = 1080, H = 1920;
export const region = { filterUnits: "userSpaceOnUse", x: 0, y: 0, width: W, height: H } as const;
export const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
export const sm = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/* ---------------- shared filters (repo kit.tsx) ---------------- */
export const Rough: React.FC<{ id: string; seed: number; freq: number; scale: number; shadow?: boolean }> = ({ id, seed, freq, scale, shadow }) => (
  <filter id={id} {...region}>
    <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={2} seed={seed} result="n" />
    <feDisplacementMap in="SourceGraphic" in2="n" scale={scale} xChannelSelector="R" yChannelSelector="G" result="d" />
    {shadow ? <feDropShadow in="d" dx={5} dy={9} stdDeviation={5} floodColor="#2a1a0c" floodOpacity={0.42} /> : null}
  </filter>
);
export const PaperGrain: React.FC<{ id: string; opacity: number; freq?: number }> = ({ id, opacity, freq = 0.8 }) => (
  <>
    <filter id={id} {...region}>
      <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={3} seed={7} />
      <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.9 -0.32" />
    </filter>
    <rect width={W} height={H} filter={`url(#${id})`} opacity={opacity} />
  </>
);

/* ---------------- Style 16: boiling ink (repo ink() = sample → wobble → brush) ---------------- */
type Pt = { x: number; y: number };
const h1 = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise1 = (x: number, seed: number) => {
  const i = Math.floor(x), t = x - i, u = t * t * (3 - 2 * t);
  return (h1(i + seed * 17.3) * (1 - u) + h1(i + 1 + seed * 17.3) * u) * 2 - 1;
};
const scache = new Map<string, Pt[]>();
let PATH_EL: SVGPathElement | null = null;
// The repo samples with @remotion/paths; the browser's own SVGPathElement gives the same points.
export const sample = (d: string, step = 6): Pt[] => {
  const key = `${step}|${d}`;
  const hit = scache.get(key);
  if (hit) return hit;
  if (!PATH_EL) PATH_EL = document.createElementNS("http://www.w3.org/2000/svg", "path");
  PATH_EL.setAttribute("d", d);
  const L = PATH_EL.getTotalLength();
  const n = Math.max(2, Math.ceil(L / step));
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) { const p = PATH_EL.getPointAtLength(Math.min(L - 0.001, (L * i) / n)); out.push({ x: p.x, y: p.y }); }
  scache.set(key, out);
  return out;
};
export const wobble = (pts: Pt[], seed: number, amp: number, wave = 9): Pt[] =>
  pts.map((p, i) => ({ x: p.x + noise1(i / wave, seed) * amp, y: p.y + noise1(i / wave, seed + 41) * amp }));
export const lineD = (pts: Pt[], close = false) => {
  let d = "";
  for (let i = 0; i < pts.length; i++) d += `${i ? "L" : "M"}${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)}`;
  return close ? `${d}Z` : d;
};
export const brush = (pts: Pt[], width: (t: number, i: number) => number): string => {
  const L: Pt[] = [], R: Pt[] = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y, m = Math.hypot(dx, dy) || 1;
    const w = width(i / (n - 1), i) / 2;
    L.push({ x: pts[i].x - (dy / m) * w, y: pts[i].y + (dx / m) * w });
    R.push({ x: pts[i].x + (dy / m) * w, y: pts[i].y - (dx / m) * w });
  }
  return lineD([...L, ...R.reverse()], true);
};
const icache = new Map<string, string>();
// One boiling ink stroke: the repo's ink(d, w, seed). `amp` is the wobble (repo 1.1) — kept small on faces.
export const ink = (d: string, w: number, seed: number, amp = 1.1, step = 5) => {
  const key = `${d}|${w}|${seed}|${amp}`;
  const hit = icache.get(key);
  if (hit) return hit;
  const pts = sample(d, step);
  const out = brush(wobble(pts, seed, amp, 6), (t, i) => w * (0.38 + 0.62 * Math.sin(Math.PI * t) ** 0.7) * (1 + 0.3 * noise1(i / 5, seed + 3)));
  if (icache.size > 4000) icache.clear();
  icache.set(key, out);
  return out;
};
export const boilSeed = (f: number, k = 0) => ((Math.floor(f / 2) % 4) + 1) * 3 + k;
export const Ink: React.FC<{ d: string; w: number; f: number; k?: number; c?: string; amp?: number; op?: number }> = ({ d, w, f, k = 0, c = "#14121a", amp = 1.1, op = 1 }) => (
  <path d={ink(d, w, boilSeed(f, k), amp)} fill={c} opacity={op} />
);

/* ---------------- Style 21: 80s cel anime ---------------- */
export const AN = { line: "#1a1233", glow: "#bfe8ff", pink: "#ff8fbb" };
export const held3 = (f: number) => Math.floor(f / 3) * 3;
export const celJit = (f: number) => { const sf = held3(f); return { x: (hash(sf * 1.9) - 0.5) * 1.6, y: (hash(sf * 2.7) - 0.5) * 1.6 }; };
export const CelDefs: React.FC<{ f: number; id?: string }> = ({ f, id = "an" }) => (
  <>
    <filter id={`${id}-paint`} {...region}>
      <feTurbulence type="fractalNoise" baseFrequency="0.006 0.022" numOctaves={3} seed={21} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={90} xChannelSelector="R" yChannelSelector="G" result="d" />
      <feGaussianBlur in="d" stdDeviation={7} />
    </filter>
    <filter id={`${id}-air`} {...region}><feGaussianBlur stdDeviation={11} /></filter>
    <filter id={`${id}-bloom`} {...region}>
      <feColorMatrix values="1.4 0 0 0 -0.55  0 1.4 0 0 -0.55  0 0 1.4 0 -0.55  0 0 0 1 0" />
      <feGaussianBlur stdDeviation={20} />
    </filter>
    <filter id={`${id}-glint`} {...region}>
      <feGaussianBlur stdDeviation={5} result="b" />
      <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    <filter id={`${id}-grain`} {...region}>
      <feTurbulence type="fractalNoise" baseFrequency={0.75} numOctaves={2} seed={held3(f) + 2} />
      <feColorMatrix values="0 0 0 0 0.75  0 0 0 0 0.7  0 0 0 0 0.8  0 0 0 1.9 -0.82" />
    </filter>
    <filter id={`${id}-boil`} {...region}>
      <feTurbulence type="fractalNoise" baseFrequency={0.04} numOctaves={2} seed={(Math.floor(f / 2) % 4) + 1} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={2.6} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </>
);
export const Star4: React.FC<{ x: number; y: number; s: number; rot?: number; c?: string }> = ({ x, y, s, rot = 0, c = "#fff" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0,-100 Q6,-6 100,0 Q6,6 0,100 Q-6,6 -100,0 Q-6,-6 0,-100 Z" fill={c} />
    <circle r={16} fill={c} />
  </g>
);
// The repo's bloom: the whole scene again, thresholded and blurred, screen-blended on top.
export const CelBloom: React.FC<{ href: string; id?: string; op?: number }> = ({ href, id = "an", op = 0.72 }) => (
  <use href={`#${href}`} filter={`url(#${id}-bloom)`} style={{ mixBlendMode: "screen" }} opacity={op} />
);
export const CelGrain: React.FC<{ id?: string; op?: number }> = ({ id = "an", op = 0.3 }) => <rect width={W} height={H} filter={`url(#${id}-grain)`} opacity={op} />;
export const Motes: React.FC<{ f: number; n?: number; c?: string; y0?: number; span?: number }> = ({ f, n = 14, c = "#ffe7c2", y0 = 1500, span = 1100 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const t = (f / 150 + hash(i * 2.1)) % 1;
      return <circle key={i} cx={hash(i * 3.3) * W + Math.sin(f * 0.04 + i) * 16} cy={y0 - t * span} r={2 + hash(i) * 3} fill={c} opacity={0.65 * Math.sin(t * Math.PI)} />;
    })}
  </g>
);

// Painted backgrounds held still while cels move (repo: painted dusk sky, skyline with lit windows).
const TOWN = (() => { const b: { x: number; y: number; w: number }[] = []; let x = -40, i = 0; while (x < W + 300) { const w = 62 + hash(i * 3.3) * 110; b.push({ x, w, y: 780 + hash(i * 7.1) * 180 }); x += w; i++; } return b; })();
export const DuskRoom: React.FC<{ f: number; id?: string; dark?: number }> = ({ f, id = "an", dark = 0 }) => {
  const pan = f * 0.2;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#23185c" /><stop offset="30%" stopColor="#6a2a8c" /><stop offset="56%" stopColor="#e24e80" /><stop offset="74%" stopColor="#ffa763" /><stop offset="86%" stopColor="#ffdf9e" />
        </linearGradient>
        <radialGradient id={`${id}-sun`}><stop offset="0%" stopColor="#fffbe0" /><stop offset="42%" stopColor="#ffe9a8" stopOpacity={0.95} /><stop offset="100%" stopColor="#ff9a6a" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="#1d1236" />
      {/* the window */}
      <g>
        <rect x={120} y={220} width={840} height={1000} fill={`url(#${id}-sky)`} />
        <circle cx={330} cy={820} r={300} fill={`url(#${id}-sun)`} />
        <g filter={`url(#${id}-paint)`} transform={`translate(${-pan} 0)`}>
          <ellipse cx={360} cy={420} rx={420} ry={40} fill="#ff7fa8" opacity={0.85} />
          <ellipse cx={850} cy={520} rx={380} ry={50} fill="#c94d9a" opacity={0.9} />
          <ellipse cx={300} cy={660} rx={340} ry={36} fill="#ffc48a" opacity={0.95} />
          <ellipse cx={760} cy={740} rx={460} ry={40} fill="#ff9d7a" opacity={0.92} />
        </g>
        <g transform={`translate(${-pan * 0.4} 140)`}>
          {TOWN.map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width={b.w + 1} height={1100 - b.y} fill={i % 3 ? "#3a2466" : "#2d1b58"} />
              {Array.from({ length: 9 }, (_, k) => (hash(i * 13 + k * 3.1) > 0.68 ? <rect key={k} x={b.x + 12 + (k % 3) * ((b.w - 24) / 3)} y={b.y + 18 + Math.floor(k / 3) * 34} width={12} height={16} fill="#ffd77a" /> : null))}
            </g>
          ))}
        </g>
        <path fillRule="evenodd" d="M80,180 H1000 V1260 H80 Z M120,220 V1220 H960 V220 Z" fill="#2a1840" />
        <rect x={530} y={220} width={20} height={1000} fill="#2a1840" />
        <rect x={120} y={700} width={840} height={18} fill="#2a1840" />
      </g>
      <rect y={1260} width={W} height={660} fill="#2c1740" />
      <rect y={1260} width={W} height={7} fill="#ffb892" opacity={0.7} />
      <rect width={W} height={H} fill="#05030c" opacity={dark} />
    </g>
  );
};
// A dark futuristic lab in the same painted manner: blue-violet walls, light strips, glowing panels.
export const CelLab: React.FC<{ f: number; id?: string; tone?: number; glowY?: number }> = ({ f, id = "an", tone = 0, glowY = 900 }) => {
  const pan = f * 0.25;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tone ? "#120a22" : "#0e1636"} /><stop offset="60%" stopColor={tone ? "#2a0f2e" : "#1d2a5e"} /><stop offset="100%" stopColor={tone ? "#3a1226" : "#283a78"} />
        </linearGradient>
        <radialGradient id={`${id}-pool`} cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor={tone ? "#ff6a7a" : "#7fd8ff"} stopOpacity={0.55} /><stop offset="100%" stopColor="#000" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-wall)`} />
      <g filter={`url(#${id}-paint)`} transform={`translate(${-pan} 0)`} opacity={0.75}>
        <ellipse cx={300} cy={420} rx={420} ry={40} fill={tone ? "#7a2a5a" : "#3a5ab4"} />
        <ellipse cx={900} cy={620} rx={380} ry={50} fill={tone ? "#5a1a3a" : "#2a4a9a"} />
        <ellipse cx={500} cy={1000} rx={500} ry={40} fill={tone ? "#4a1430" : "#33509a"} />
      </g>
      <g transform={`translate(${-pan * 0.5} 0)`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={i * 300 - 60} y={260} width={14} height={1100} fill={tone ? "#ff8a9a" : "#8fe6ff"} opacity={0.55} />
            <rect x={i * 300 + 40} y={520} width={170} height={110} rx={8} fill="#0a0f24" stroke={tone ? "#ff6a7a" : "#5fd0ff"} strokeWidth={3} />
            {[0, 1, 2].map((k) => <rect key={k} x={i * 300 + 56} y={540 + k * 28} width={40 + hash(i * 7 + k + Math.floor(f / 9)) * 110} height={8} fill={tone ? "#ff8a9a" : "#7fdcff"} opacity={0.8} />)}
          </g>
        ))}
      </g>
      <rect y={1380} width={W} height={540} fill={tone ? "#1a0a16" : "#0b1028"} />
      <rect y={1380} width={W} height={6} fill={tone ? "#ff8a9a" : "#8fe6ff"} opacity={0.6} />
      <ellipse cx={540} cy={glowY} rx={520} ry={560} fill={`url(#${id}-pool)`} />
    </g>
  );
};

/* ---------------- Style 08: pencil sketch ---------------- */
export const GRAPHITE = "#39352f";
export const hatch = (x0: number, x1: number, y0: number, y1: number, gap: number, slant = 46) => {
  let d = "";
  for (let x = x0; x < x1 + slant; x += gap) d += `M${x},${y0} L${x - slant},${y1} `;
  return d;
};
export const pencilSeed = (f: number) => (Math.floor(Math.floor(f / 2) * 2 / 2) % 6) + 1;
export const PencilDefs: React.FC<{ f: number; id?: string }> = ({ f, id = "pn" }) => (
  <>
    <Rough id={`${id}-a`} seed={pencilSeed(f)} freq={0.035} scale={9} />
    <Rough id={`${id}-b`} seed={pencilSeed(f) + 10} freq={0.035} scale={5} />
  </>
);
export const pencil = { fill: "none", stroke: GRAPHITE, strokeLinecap: "round", strokeLinejoin: "round" } as const;
// The repo's Twice(): each graphite line drawn twice, the second lighter and offset.
export const Twice: React.FC<{ d: string; w?: number; c?: string; op?: number; dash?: number }> = ({ d, w = 5, c = GRAPHITE, op = 1, dash }) => (
  <g opacity={op}>
    <path d={d} {...pencil} stroke={c} strokeWidth={w} opacity={0.85} pathLength={dash !== undefined ? 1 : undefined} strokeDasharray={dash !== undefined ? `${dash} 1` : undefined} />
    <path d={d} {...pencil} stroke={c} strokeWidth={w * 0.55} opacity={0.5} transform="translate(3 -2)" pathLength={dash !== undefined ? 1 : undefined} strokeDasharray={dash !== undefined ? `${dash} 1` : undefined} />
  </g>
);
export const PencilPaper: React.FC<{ id?: string }> = ({ id = "pn" }) => (
  <g>
    <rect width={W} height={H} fill="#efe6d3" />
    <PaperGrain id={`${id}-p`} opacity={0.75} />
  </g>
);

/* ---------------- Style 02: chalkboard ---------------- */
export const CHALK = { white: "#f6f2e6", yellow: "#f4c04e", blue: "#7cc6e2", pink: "#f2a7b8", orange: "#ef8a58", green: "#a8e0a0" };
export const ChalkDefs: React.FC<{ f: number; id?: string }> = ({ f, id = "ck" }) => {
  const k = (Math.floor(f / 2)) % 5;
  return (
    <>
      <filter id={`${id}-smudge`} {...region}>
        <feTurbulence type="fractalNoise" baseFrequency="0.005 0.012" numOctaves={4} seed={21} />
        <feColorMatrix values="0 0 0 0 0.82  0 0 0 0 0.88  0 0 0 0 0.84  1.5 0 0 0 -0.62" />
      </filter>
      <filter id={`${id}-blur`} {...region}><feGaussianBlur stdDeviation={26} /></filter>
      <filter id={`${id}-line`} {...region}>
        <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves={3} seed={3 + k} result="n" />
        <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  7 0 0 0 -2.7" result="m" />
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={11 + k} result="w" />
        <feDisplacementMap in="SourceGraphic" in2="w" scale={6} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feComposite in="d" in2="m" operator="in" result="c" />
        <feGaussianBlur in="d" stdDeviation={8} result="b" />
        <feComponentTransfer in="b" result="dust"><feFuncA type="linear" slope={0.42} /></feComponentTransfer>
        <feMerge><feMergeNode in="dust" /><feMergeNode in="c" /></feMerge>
      </filter>
      <filter id={`${id}-side`} {...region}>
        <feTurbulence type="fractalNoise" baseFrequency="0.3 0.42" numOctaves={3} seed={30 + k} result="n" />
        <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  8 0 0 0 -3.6" result="m" />
        <feComposite in="SourceGraphic" in2="m" operator="in" result="c" />
        <feGaussianBlur in="SourceGraphic" stdDeviation={12} result="b" />
        <feComponentTransfer in="b" result="dust"><feFuncA type="linear" slope={0.24} /></feComponentTransfer>
        <feMerge><feMergeNode in="dust" /><feMergeNode in="c" /></feMerge>
      </filter>
      <radialGradient id={`${id}-vig`} cx="50%" cy="46%" r="72%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.55} /></radialGradient>
      <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a33" /><stop offset="1" stopColor="#4e2f18" /></linearGradient>
    </>
  );
};
const SMEARS = ["M90,300 C300,180 620,210 960,320", "M60,720 C340,630 700,670 1020,800", "M80,1300 C380,1200 720,1310 1010,1230", "M120,1040 C260,970 340,1000 450,930", "M640,240 C760,180 900,220 1000,180"];
export const ChalkBoard: React.FC<{ f: number; id?: string; children?: React.ReactNode; top?: React.ReactNode }> = ({ f, id = "ck", children, top }) => {
  const sf = Math.floor(f / 2) * 2;
  const white = CHALK.white;
  const stick = (x: number, y: number, c: string, r: number) => (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-58} y={-10} width={116} height={20} rx={9} fill={c} />
      <rect x={-58} y={-10} width={116} height={7} rx={4} fill="#fff" opacity={0.35} />
    </g>
  );
  let s = 7;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  return (
    <g>
      <rect width={W} height={H} fill="#1b2925" />
      <rect width={W} height={H} filter={`url(#${id}-smudge)`} opacity={0.13} />
      <g filter={`url(#${id}-blur)`} opacity={0.09}>{SMEARS.map((d, i) => <path key={i} d={d} stroke="#dfe8e0" strokeWidth={120} {...round} />)}</g>
      {children}
      {Array.from({ length: 30 }, (_, i) => {
        const x = 70 + r() * 940, sp = 0.5 + r() * 1.3, y = (120 + r() * 1600 + sf * sp) % 1660;
        return <circle key={i} cx={x + Math.sin(sf * 0.05 + i) * 8} cy={40 + y} r={1 + r() * 2} fill={white} opacity={0.18 + r() * 0.3} />;
      })}
      {top}
      <rect width={W} height={H} fill={`url(#${id}-vig)`} />
      <path fillRule="evenodd" d={`M0,0H${W}V${H}H0Z M46,46H${W - 46}V1736H46Z`} fill={`url(#${id}-wood)`} />
      <rect x={46} y={1736} width={W - 92} height={16} fill="#2a1a0d" opacity={0.75} />
      <rect x={20} y={1762} width={W - 40} height={46} rx={8} fill="#6b4324" />
      {stick(300, 1784, white, -4)}{stick(520, 1786, CHALK.yellow, 3)}{stick(740, 1782, CHALK.blue, -2)}
    </g>
  );
};
export const chalkLine = (id = "ck") => `url(#${id}-line)`;
export const chalkSide = (id = "ck") => `url(#${id}-side)`;
// Side-of-chalk fill: scan-line hatch of a rect/ellipse region (repo scan()).
export const scanHatch = (x0: number, y0: number, x1: number, y1: number, gap: number, ang = 66) => {
  const a = (ang * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  let d = "";
  const L = Math.hypot(x1 - x0, y1 - y0);
  for (let t = -L; t < L; t += gap) {
    const cx = (x0 + x1) / 2 + ca * t, cy = (y0 + y1) / 2 - sa * t;
    d += `M${(cx - sa * L).toFixed(1)},${(cy - ca * L).toFixed(1)}L${(cx + sa * L).toFixed(1)},${(cy + ca * L).toFixed(1)}`;
  }
  return d;
};

/* ---------------- titles / end card ---------------- */
export const Title: React.FC<{ lines: [string, string][]; k: number; y?: number; size?: number; font?: string }> = ({ lines, k, y = 250, size = 70, font = "'Montserrat', sans-serif" }) =>
  k > 0.01 ? (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp(k)} transform={`translate(540 ${y}) scale(${0.85 + 0.15 * sm(k)}) translate(-540 ${-y})`}>
        {lines.map(([t, c], i) => (
          <text key={i} x={540} y={y + i * size * 1.12} textAnchor="middle" fontFamily={font} fontWeight={900} fontSize={size}
            fill={c} stroke="#120a22" strokeOpacity={0.92} strokeWidth={10} paintOrder="stroke" letterSpacing={1}>{t}</text>
        ))}
      </g>
    </svg>
  ) : null;
