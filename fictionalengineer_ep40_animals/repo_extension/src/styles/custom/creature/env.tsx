// Custom style 91 · WILDLIFE DOCUMENTARY REALISM — environment plates (SVG, layered for parallax) that sit behind and in
// front of the 3D creature canvas: golden-hour mountains & cliffs, river valley, savanna grassland, shoreline, underwater
// with god rays, rock pool, sunset. Everything is deterministic in the frame number.
import React from "react";

export const W = 1080, H = 1920;
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
export const sm = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x: number, seed: number) => { const i = Math.floor(x), t = x - i, u = t * t * (3 - 2 * t); return lerp(hash(i + seed * 101), hash(i + 1 + seed * 101), u); };
export const fbm = (x: number, seed: number, oct = 5) => { let a = 0, amp = 0.5, fr = 1; for (let o = 0; o < oct; o++) { a += amp * vn(x * fr, seed + o * 17); fr *= 2.03; amp *= 0.5; } return a; };

// A mountain/hill ridge as a closed path. `off` scrolls the ridge (parallax), `scale` = feature width in px.
export const ridge = (y: number, amp: number, scale: number, seed: number, off = 0, sharp = 0, x0 = -60, x1 = W + 60, bottom = H + 10) => {
  let d = `M${x0},${bottom} `;
  for (let x = x0; x <= x1; x += 10) {
    let n = fbm((x + off) / scale, seed);
    if (sharp) n = lerp(n, 1 - Math.abs(n * 2 - 1), sharp);
    d += `L${x},${(y - n * amp).toFixed(1)} `;
  }
  return d + `L${x1},${bottom} Z`;
};
export const Sky: React.FC<{ id: string; stops: [number, string][]; sun?: { x: number; y: number; r: number; c: string; glow: string; k?: number } }> = ({ id, stops, sun }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />)}</linearGradient>
      {sun ? <radialGradient id={`${id}-sun`}><stop offset="0" stopColor={sun.glow} stopOpacity={0.95} /><stop offset="0.25" stopColor={sun.glow} stopOpacity={0.45} /><stop offset="1" stopColor={sun.glow} stopOpacity={0} /></radialGradient> : null}
    </defs>
    <rect width={W} height={H} fill={`url(#${id}-sky)`} />
    {sun ? <g><circle cx={sun.x} cy={sun.y} r={sun.r * 9 * (sun.k ?? 1)} fill={`url(#${id}-sun)`} /><circle cx={sun.x} cy={sun.y} r={sun.r} fill={sun.c} /></g> : null}
  </g>
);
// soft cloud bands
export const Clouds: React.FC<{ f: number; y: number; c: string; op?: number; seed?: number; speed?: number; n?: number }> = ({ f, y, c, op = 0.5, seed = 3, speed = 0.3, n = 7 }) => (
  <g opacity={op} filter="url(#cloudblur)">
    <defs><filter id="cloudblur" filterUnits="userSpaceOnUse" x={-500} y={-500} width={2200} height={3000}><feGaussianBlur stdDeviation="10" /></filter></defs>
    {Array.from({ length: n }, (_, i) => {
      const w = 220 + hash(i + seed) * 380, x = ((hash(i * 3 + seed) * 1600 + f * speed * (0.6 + hash(i)) ) % 1700) - 300, yy = y + (hash(i * 7 + seed) - 0.5) * 260;
      return <ellipse key={i} cx={x} cy={yy} rx={w} ry={14 + hash(i * 5) * 20} fill={c} />;
    })}
  </g>
);
export type Layer = { y: number; amp: number; scale: number; c: string; sharp?: number; seed: number; par: number; rim?: string };
// stacked ridges with atmospheric perspective; `pan` is the horizontal camera position in px, `lift` vertical
export const Ranges: React.FC<{ layers: Layer[]; pan: number; lift?: number; id: string }> = ({ layers, pan, lift = 0, id }) => (
  <g>
    {layers.map((L, i) => (
      <g key={i} transform={`translate(0 ${lift * L.par})`}>
        <path d={ridge(L.y, L.amp, L.scale, L.seed, pan * L.par, L.sharp ?? 0)} fill={L.c} />
        {L.rim ? <path d={ridge(L.y, L.amp, L.scale, L.seed, pan * L.par, L.sharp ?? 0)} fill="none" stroke={L.rim} strokeWidth={2.5} opacity={0.55} /> : null}
      </g>
    ))}
    <defs><linearGradient id={`${id}-haze`} x1="0" y1="0" x2="0" y2="1"><stop offset="0.35" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.25} /></linearGradient></defs>
  </g>
);
// a rocky cliff; flat-ish top from x0 to x1 at y; the drop face is on the x1 side (or the x0 side when `flip`)
export const Cliff: React.FC<{ x0: number; x1: number; y: number; c: string; light: string; dark: string; seed?: number; flip?: boolean }> = ({ x0, x1, y, c, light, dark, seed = 4, flip }) => {
  const top = (xx: number) => y + (fbm(xx / 60, seed + 3) - 0.5) * 10;
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 12) pts.push(`${x},${top(x).toFixed(1)}`);
  const face: string[] = [];
  const edge = flip ? x0 : x1, sgn = flip ? -1 : 1;
  for (let k = 0; k <= 30; k++) {
    const t = k / 30;
    face.push(`${(edge + sgn * (fbm(t * 6, seed) * 70 - 30 - t * 80)).toFixed(1)},${(y + t * (H - y + 20)).toFixed(1)}`);
  }
  const d = flip
    ? `M${x1 + 60},${H + 20} L${x1 + 60},${top(x1)} L${pts.slice().reverse().join(" L")} L${face.join(" L")} Z`
    : `M${x0 - 60},${H + 20} L${x0 - 60},${top(x0)} L${pts.join(" L")} L${face.join(" L")} Z`;
  return (
    <g>
      <path d={d} fill={c} />
      {Array.from({ length: 14 }, (_, i) => {
        const yy = y + 30 + i * 70 + hash(i + seed) * 40, xx = lerp(x0, x1, hash(i * 3 + seed));
        return <path key={i} d={`M${xx - 120},${yy} q60,${-14 - hash(i) * 10} 150,${4} t140,${-6}`} stroke={i % 2 ? dark : light} strokeWidth={3 + hash(i * 9) * 4} fill="none" opacity={0.3} />;
      })}
      <path d={`M${pts.join(" L")}`.replace("M", "M")} stroke={light} strokeWidth={5} fill="none" opacity={0.7} />
    </g>
  );
};
// grass tufts band (foreground), scrolling with `pan`
export const Grass: React.FC<{ y: number; pan: number; c: string; tip: string; n?: number; h?: number; seed?: number; sway?: number; f: number }> = ({ y, pan, c, tip, n = 90, h = 60, seed = 1, sway = 1, f }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const base = (hash(i * 13 + seed) * (W + 200) - pan) % (W + 200);
      const x = base < -100 ? base + W + 200 : base - 100;
      const hh = h * (0.5 + hash(i * 7 + seed));
      const yy = y + hash(i * 5 + seed) * 30;
      const s = Math.sin(f * 0.08 + i) * 6 * sway;
      return <path key={i} d={`M${x - 6},${yy} Q${x + s * 0.5},${yy - hh * 0.6} ${x + s},${yy - hh} Q${x + 2},${yy - hh * 0.5} ${x + 6},${yy} Z`} fill={i % 3 ? c : tip} />;
    })}
  </g>
);
// flat-topped acacia
export const Acacia: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M-6,0 L-4,-70 L-30,-110 L-26,-112 L-2,-82 L4,-120 L8,-120 L6,-80 L34,-108 L38,-104 L8,-66 L6,0 Z" />
    <ellipse cx={0} cy={-122} rx={92} ry={16} /><ellipse cx={-40} cy={-114} rx={44} ry={12} /><ellipse cx={44} cy={-112} rx={48} ry={12} />
  </g>
);
// dust puffs behind a runner (screen space)
export const Dust: React.FC<{ f: number; pts: { x: number; y: number; t: number }[]; c: string }> = ({ pts, c }) => (
  <g>
    {pts.map((p, i) => {
      const a = clamp(p.t);
      return <circle key={i} cx={p.x} cy={p.y - a * 40} r={10 + a * 50} fill={c} opacity={(1 - a) * 0.35} />;
    })}
  </g>
);
// underwater: gradient, animated god rays, floating particles
export const Underwater: React.FC<{ f: number; id: string; pan?: number; depth?: number }> = ({ f, id, pan = 0, depth = 0 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-uw`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={depth > 0.5 ? "#1f7d93" : "#3cb6c8"} /><stop offset="0.45" stopColor="#0f5d78" /><stop offset="1" stopColor="#04223a" />
      </linearGradient>
      <linearGradient id={`${id}-ray`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8fbff" stopOpacity={0.5} /><stop offset="1" stopColor="#d8fbff" stopOpacity={0} /></linearGradient>
      <filter id={`${id}-rb`} x="-50%" y="-10%" width="200%" height="120%"><feGaussianBlur stdDeviation="14" /></filter>
    </defs>
    <rect width={W} height={H} fill={`url(#${id}-uw)`} />
    <g filter={`url(#${id}-rb)`} style={{ mixBlendMode: "screen" }}>
      {Array.from({ length: 9 }, (_, i) => {
        const x = ((i * 157 + 80 - pan * 0.2) % 1300 + 1300) % 1300 - 110;
        const w = 40 + hash(i) * 70, op = 0.35 + 0.35 * Math.sin(f * 0.05 + i * 1.7);
        return <path key={i} d={`M${x},-40 L${x + w},-40 L${x + w + 260},${H * 0.85} L${x + 180},${H * 0.85} Z`} fill={`url(#${id}-ray)`} opacity={op} />;
      })}
    </g>
    {/* surface shimmer */}
    <g opacity={0.5}>{Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx={((i * 97 - pan * 0.3 + f * 0.6) % 1200 + 1200) % 1200 - 60} cy={30 + hash(i) * 50} rx={40 + hash(i * 3) * 60} ry={5} fill="#e8ffff" opacity={0.3 + 0.3 * Math.sin(f * 0.1 + i)} />)}</g>
    {/* marine snow */}
    {Array.from({ length: 70 }, (_, i) => {
      const x = ((hash(i) * 1300 - pan * (0.3 + hash(i * 2) * 0.6) + f * 0.2) % 1300 + 1300) % 1300 - 110;
      const y = ((hash(i * 5) * 2000 - f * (0.2 + hash(i * 7) * 0.4)) % 2000 + 2000) % 2000 - 40;
      return <circle key={i} cx={x} cy={y} r={1 + hash(i * 9) * 2.5} fill="#cdeff5" opacity={0.25 + hash(i * 11) * 0.4} />;
    })}
  </g>
);
export const Seabed: React.FC<{ y: number; pan: number; f: number }> = ({ y, pan, f }) => (
  <g>
    <path d={ridge(y, 90, 300, 41, pan * 0.6, 0, -60, W + 60)} fill="#0b3a4a" />
    <path d={ridge(y + 120, 70, 200, 43, pan, 0, -60, W + 60)} fill="#08283a" />
    {Array.from({ length: 16 }, (_, i) => {
      const x = ((hash(i * 3) * 1400 - pan) % 1400 + 1400) % 1400 - 160, yy = y + 70 + hash(i) * 120;
      return <path key={i} d={`M${x},${yy} q${Math.sin(f * 0.05 + i) * 18},-70 ${Math.sin(f * 0.04 + i) * 10},-150`} stroke={i % 2 ? "#2f7a5a" : "#3b8a6a"} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />;
    })}
  </g>
);
export const Bubbles: React.FC<{ f: number; x: number; y: number; n?: number; t0?: number; spread?: number }> = ({ f, x, y, n = 14, t0 = 0, spread = 40 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const age = (f - t0 - i * 3);
      if (age < 0 || age > 90) return null;
      const yy = y - age * (3 + hash(i) * 3), xx = x + Math.sin(age * 0.15 + i) * 10 + (hash(i * 3) - 0.5) * spread;
      const r = 3 + hash(i * 5) * 8;
      return <g key={i} opacity={1 - age / 90}><circle cx={xx} cy={yy} r={r} fill="none" stroke="#e8ffff" strokeWidth={2} /><circle cx={xx - r * 0.35} cy={yy - r * 0.35} r={r * 0.25} fill="#fff" /></g>;
    })}
  </g>
);
// echolocation arcs from a point in direction `dir` (radians, screen)
export const Echo: React.FC<{ f: number; x: number; y: number; dir: number; t0: number; c?: string }> = ({ f, x, y, dir, t0, c = "#bff6ff" }) => (
  <g>
    {Array.from({ length: 5 }, (_, i) => {
      const age = f - t0 - i * 8;
      if (age < 0 || age > 60) return null;
      const r = 30 + age * 9, a = 0.5;
      const p1 = [x + Math.cos(dir - a) * r, y + Math.sin(dir - a) * r], p2 = [x + Math.cos(dir + a) * r, y + Math.sin(dir + a) * r];
      return <path key={i} d={`M${p1[0]},${p1[1]} A${r},${r} 0 0 1 ${p2[0]},${p2[1]}`} stroke={c} strokeWidth={4} fill="none" opacity={(1 - age / 60) * 0.8} strokeLinecap="round" />;
    })}
  </g>
);
// Simple 2D wide-shot birds (V silhouettes)
export const FarBird: React.FC<{ x: number; y: number; s: number; f: number; c?: string }> = ({ x, y, s, f, c = "#2a1e16" }) => {
  const k = Math.sin(f * 0.35) * 10;
  return <path d={`M${x - 22 * s},${y - k * s * 0.4} Q${x - 10 * s},${y - 6 * s - k * s * 0.2} ${x},${y} Q${x + 10 * s},${y - 6 * s - k * s * 0.2} ${x + 22 * s},${y - k * s * 0.4}`} stroke={c} strokeWidth={3 * s} fill="none" strokeLinecap="round" />;
};
export const Vignette: React.FC<{ k?: number; id?: string }> = ({ k = 0.5, id = "vg" }) => (
  <g>
    <defs><radialGradient id={id} cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={k} /></radialGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </g>
);
// documentary letterbox + caption plate
export const DocBars: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <g><rect width={W} height={70 * k} fill="#000" /><rect y={H - 70 * k} width={W} height={70 * k} fill="#000" /></g>
);
export const Label: React.FC<{ x: number; y: number; t: string; sub?: string; k: number; c?: string }> = ({ x, y, t, sub, k, c = "#ffd23f" }) =>
  k > 0.01 ? (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-6} y={-40} width={6} height={sub ? 76 : 48} fill={c} />
      <text x={14} y={0} fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff" stroke="#02040a" strokeWidth={6} paintOrder="stroke" letterSpacing={2}>{t}</text>
      {sub ? <text x={16} y={32} fontFamily="Montserrat" fontWeight={700} fontSize={22} fill="#dfe6ee" stroke="#02040a" strokeWidth={4} paintOrder="stroke" letterSpacing={3}>{sub}</text> : null}
    </g>
  ) : null;
