// Ep.42 environments (built on the Ep.40 documentary plates in ./env): an alpine lake, a shallow turquoise reef with
// coral, a rock arch, a little cave, fish schools and the surface seen from below; snow mountains with a rocky trail,
// clouds below the ridge and wind; the research facility with its sealed chamber and monitors; the four danger panels.
import React from "react";
import { Body } from "./mat";
import { LOOK } from "../../components/cel";
import { fbm, hash, lerp, ridge } from "./env";

export const W = 1080, H = 1920;
const INK = "#1e1a17";
// ---------- swimmer: the cel body turned horizontal, flutter kick, arms forward or sweeping ----------
export const Swimmer: React.FC<{ who: keyof typeof LOOK; f: number; x: number; y: number; s?: number; dir?: 1 | -1; ang?: number; kick?: number; stroke?: number; id: string; expr?: any; look?: [number, number] }> = ({ who, f, x, y, s = 0.5, dir = 1, ang = 0, kick = 1, stroke = 0, id, expr = "neutral", look = [0.6, 0] }) => {
  const k = Math.sin(f * 0.35) * 16 * kick;
  const sw = stroke ? (Math.sin(f * 0.12) * 0.5 + 0.5) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir} 1) rotate(${68 + ang}) scale(${s})`}>
      <Body who={who} f={f} x={0} y={500} s={1} id={id} expr={expr} look={look} faceTurn={0.2} pose={{ la: lerp(170, 100, sw), lb: lerp(10, 40, sw), ra: lerp(168, 100, sw), rb: lerp(10, 40, sw), ll: 6 + k * 0.6, rl: 6 - k * 0.6, lk: Math.max(0, k), rk: Math.max(0, -k) }} />
    </g>
  );
};
// ---------- reef ----------
export const Coral: React.FC<{ x: number; y: number; s: number; kind: number; c: string; f: number }> = ({ x, y, s, kind, c, f }) => {
  const sway = Math.sin(f * 0.04 + x) * 4;
  if (kind === 0) // branching coral
    return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} strokeLinecap="round" fill="none">
      {Array.from({ length: 7 }, (_, i) => { const a = -90 + (i - 3) * 18; const r = (a * Math.PI) / 180; const L = 90 + hash(i + x) * 60; const ex = Math.cos(r) * L + sway, ey = Math.sin(r) * L; return <g key={i}><path d={`M0,0 Q${ex * 0.4},${ey * 0.6} ${ex},${ey}`} strokeWidth={16} /><path d={`M${ex * 0.6},${ey * 0.6} l${(i - 3) * 8},-36`} strokeWidth={11} /><circle cx={ex} cy={ey} r={9} fill={c} /></g>; })}
    </g>;
  if (kind === 1) // fan coral
    return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway * 0.6})`}>
      <path d="M0,0 C-120,-40 -150,-180 -60,-230 C0,-260 60,-260 120,-220 C180,-170 130,-40 0,0 Z" fill={c} opacity={0.85} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0,0 Q${(i - 4) * 20},-120 ${(i - 4) * 34},-225`} stroke="#00000033" strokeWidth={4} fill="none" />)}
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-130 + hash(i) * 250},${-30 - hash(i * 3) * 190} l${(hash(i * 5) - 0.5) * 60},${(hash(i * 7) - 0.5) * 40}`} stroke="#00000022" strokeWidth={2} />)}
    </g>;
  if (kind === 2) // brain / boulder coral
    return <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-50} rx={120} ry={70} fill={c} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-100 + i * 6},${-60 + i * 10} q30,-30 60,0 t60,0 t60,0`} stroke="#00000030" strokeWidth={5} fill="none" />)}
      <ellipse cx={-30} cy={-80} rx={60} ry={20} fill="#ffffff22" />
    </g>;
  // anemone
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 16 }, (_, i) => { const a = -Math.PI + (i / 15) * Math.PI; const w = Math.sin(f * 0.08 + i) * 10; return <path key={i} d={`M0,0 q${Math.cos(a) * 40 + w},${-50} ${Math.cos(a) * 70 + w * 1.5},${-90 - Math.sin(a) * -10}`} stroke={c} strokeWidth={10} strokeLinecap="round" fill="none" />; })}
    <ellipse cx={0} cy={0} rx={40} ry={16} fill="#8a3a4a" />
  </g>;
};
export const Reef: React.FC<{ f: number; y: number; pan: number; seed?: number; dense?: number }> = ({ f, y, pan, seed = 1, dense = 1 }) => {
  const cols = ["#ff7a6a", "#ffb04a", "#c86ad8", "#ff5a8a", "#f2d24a", "#4ad8c8"];
  const n = Math.round(22 * dense);
  return (
    <g>
      <path d={ridge(y + 40, 60, 260, 31 + seed, pan * 0.9, 0, -60, W + 60)} fill="#c8b48a" />
      <path d={ridge(y + 120, 40, 180, 33 + seed, pan, 0, -60, W + 60)} fill="#b09a72" />
      {Array.from({ length: 8 }, (_, i) => { const x = ((hash(i * 9 + seed) * 1500 - pan) % 1500 + 1500) % 1500 - 200; return <ellipse key={i} cx={x} cy={y + 60 + hash(i) * 80} rx={90 + hash(i * 3) * 90} ry={50 + hash(i * 5) * 40} fill={i % 2 ? "#5a6a6a" : "#6a7672"} />; })}
      {Array.from({ length: n }, (_, i) => { const x = ((hash(i * 3 + seed) * 1600 - pan * (0.9 + hash(i) * 0.2)) % 1600 + 1600) % 1600 - 260; const yy = y + 50 + hash(i * 5 + seed) * 220; return <Coral key={i} x={x} y={yy} s={0.28 + hash(i * 7) * 0.3 + (yy - y) * 0.0014} kind={i % 4} c={cols[(i + seed) % cols.length]} f={f} />; })}
    </g>
  );
};
export const Fish: React.FC<{ x: number; y: number; s: number; c: string; f: number; dir?: number }> = ({ x, y, s, c, f, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <path d={`M-40,0 C-20,-24 30,-24 44,0 C30,24 -20,24 -40,0 Z`} fill={c} />
    <path d={`M-38,0 L-64,${-18 + Math.sin(f * 0.6) * 6} L-60,0 L-64,${18 + Math.sin(f * 0.6) * 6} Z`} fill={c} />
    <path d="M-4,-18 Q4,-6 -4,18" stroke="#ffffff88" strokeWidth={4} fill="none" />
    <circle cx={28} cy={-5} r={5} fill="#111" /><circle cx={29} cy={-6} r={1.6} fill="#fff" />
  </g>
);
export const School: React.FC<{ f: number; cx: number; cy: number; n?: number; c?: string; s?: number; speed?: number; seed?: number; spread?: number }> = ({ f, cx, cy, n = 16, c = "#ffd24a", s = 0.5, speed = 3, seed = 1, spread = 160 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const ph = f * 0.05 + i * 0.6;
    const x = cx + (hash(i + seed) - 0.5) * spread * 2 + Math.sin(ph) * 20 + f * speed;
    const y = cy + (hash(i * 3 + seed) - 0.5) * spread + Math.cos(ph * 1.3) * 14;
    return <Fish key={i} x={((x % 1500) + 1500) % 1500 - 200} y={y} s={s * (0.8 + hash(i * 7) * 0.4)} c={c} f={f + i * 3} dir={speed >= 0 ? 1 : -1} />;
  })}</g>
);
export const RockArch: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-420,0 C-440,-300 -360,-620 -80,-660 C200,-690 420,-420 420,0 L260,0 C260,-300 140,-470 -40,-470 C-200,-470 -260,-260 -260,0 Z" fill="#4a5a5e" />
    <path d="M-400,-200 C-380,-460 -200,-620 0,-640" stroke="#7a8a88" strokeWidth={14} fill="none" opacity={0.6} />
    {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={-380 + i * 84} cy={-40 - hash(i) * 500 * (1 - Math.abs(i - 4.5) / 6)} rx={26} ry={12} fill={["#ff7a6a", "#c86ad8", "#f2d24a"][i % 3]} opacity={0.8} />)}
  </g>
);
export const Cave: React.FC<{ x: number; y: number; s: number; glow?: number }> = ({ x, y, s, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-500,200 C-520,-200 -300,-420 0,-430 C300,-420 520,-200 500,200 Z" fill="#3a484c" />
    <path d="M-260,200 C-280,-80 -140,-230 0,-230 C140,-230 280,-80 260,200 Z" fill="#06141c" />
    <ellipse cx={0} cy={-20} rx={140} ry={120} fill="#2a8aa8" opacity={0.2 + glow * 0.4} />
  </g>
);
// the surface from below: Snell's window and ripples
export const SurfaceBelow: React.FC<{ f: number; y: number; cx?: number }> = ({ f, y, cx = 540 }) => (
  <g>
    <defs><radialGradient id="snell"><stop offset="0" stopColor="#e8fbff" stopOpacity={0.95} /><stop offset="0.7" stopColor="#9be4f4" stopOpacity={0.5} /><stop offset="1" stopColor="#5ac8e0" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={cx} cy={y} rx={520} ry={160} fill="url(#snell)" />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${hash(i) * 1080 + Math.sin(f * 0.05 + i) * 20},${y - 60 + hash(i * 3) * 120} q30,-8 60,0 t60,0`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.35} />)}
  </g>
);
// alpine lake wide shot
export const Lake: React.FC<{ f: number; water: number; px?: number }> = ({ f, water, px = 0 }) => (
  <g>
    <defs><linearGradient id="lk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f8fd0" /><stop offset="1" stopColor="#d6ecf4" /></linearGradient>
      <linearGradient id="lk-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4ab8c8" /><stop offset="1" stopColor="#0e6a86" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#lk-sky)" />
    <path d={ridge(water - 40, 520, 260, 61, px * 0.2, 0.7)} fill="#7a8ca0" />
    <Snow d={ridge(water - 40, 520, 260, 61, px * 0.2, 0.7)} line={water - 320} />
    <path d={ridge(water + 10, 260, 200, 63, px * 0.4, 0.4)} fill="#2e5a3e" />
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${i * 28 - 20 - px * 0.4},${water + 6} l14,-${40 + hash(i) * 50} l14,${40 + hash(i) * 50} Z`} fill={i % 2 ? "#1e4a30" : "#24583a"} />)}
    <rect y={water} width={W} height={H - water} fill="url(#lk-w)" />
    {/* reflection of the mountains */}
    <g opacity={0.35} transform={`translate(0 ${water * 2}) scale(1 -1)`}><path d={ridge(water - 40, 520, 260, 61, px * 0.2, 0.7)} fill="#9aaabc" /></g>
    {Array.from({ length: 40 }, (_, i) => { const yy = water + 10 + Math.pow(hash(i), 1.5) * (H - water); return <path key={i} d={`M${((hash(i * 3) * 1300 + f * (0.3 + yy * 0.0005)) % 1300) - 110},${yy} h${40 + yy * 0.05}`} stroke="#e8fbff" strokeWidth={2 + (yy - water) * 0.004} opacity={0.5} />; })}
  </g>
);
// snow on a ridge above a snow line
export const Snow: React.FC<{ d: string; line: number; id?: string }> = ({ d, line, id }) => {
  const cid = id ?? `sn${Math.round(line)}${d.length}`;
  return (
    <g>
      <clipPath id={cid}><path d={d} /></clipPath>
      <g clipPath={`url(#${cid})`}>
        <path d={`M-60,${line} ${Array.from({ length: 40 }, (_, i) => `L${i * 30 - 60},${line + (fbm(i * 0.4, 7) - 0.3) * 160}`).join(" ")} L1200,${line} L1200,-100 L-60,-100 Z`} fill="#f4f8fc" />
        <path d={`M-60,${line} ${Array.from({ length: 40 }, (_, i) => `L${i * 30 - 60},${line + (fbm(i * 0.4, 7) - 0.3) * 160}`).join(" ")} L1200,${line}`} stroke="#c8d8e8" strokeWidth={10} fill="none" />
      </g>
    </g>
  );
};
export const WindStreaks: React.FC<{ f: number; k: number; n?: number }> = ({ f, k, n = 40 }) => (
  <g opacity={k}>{Array.from({ length: n }, (_, i) => { const y = hash(i * 3) * H, x = ((hash(i) * 1600 + f * (18 + hash(i * 5) * 20)) % 1600) - 300; return <path key={i} d={`M${x},${y} q60,-6 ${140 + hash(i * 7) * 120},0`} stroke="#ffffff" strokeWidth={2} fill="none" opacity={0.5} strokeLinecap="round" />; })}
    {Array.from({ length: 50 }, (_, i) => { const y = ((hash(i * 9) * H + f * 2) % H), x = ((hash(i * 11) * 1400 + f * (22 + hash(i) * 14)) % 1400) - 160; return <circle key={i} cx={x} cy={y} r={2 + hash(i) * 3} fill="#fff" opacity={0.7} />; })}
  </g>
);
// ---------- research facility ----------
export const Lab: React.FC<{ f: number; chamber?: boolean; tone?: string; door?: number }> = ({ f, chamber = true, tone = "#0c1a26" }) => (
  <g>
    <defs><linearGradient id="lab-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14283a" /><stop offset="1" stopColor={tone} /></linearGradient>
      <linearGradient id="lab-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24384a" /><stop offset="1" stopColor="#0a1420" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#lab-bg)" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={i * 170 - 30} y={0} width={10} height={1300} fill="#1e3448" />)}
    {[0, 1, 2].map((i) => <rect key={i} x={80 + i * 330} y={120} width={250} height={14} rx={7} fill="#cfefff" opacity={0.85} />)}
    <rect y={1300} width={W} height={620} fill="url(#lab-fl)" />
    <path d="M0,1300 H1080" stroke="#4ab8e8" strokeWidth={3} opacity={0.6} />
    {chamber ? <g>
      <rect x={150} y={360} width={780} height={940} rx={30} fill="#9fe6ff" opacity={0.07} stroke="#9fe6ff" strokeOpacity={0.55} strokeWidth={8} />
      <rect x={150} y={330} width={780} height={40} rx={12} fill="#3a5670" />
      <rect x={150} y={1290} width={780} height={30} rx={8} fill="#3a5670" />
      {[[200, 420], [300, 520]].map(([x, y], i) => <path key={i} d={`M${x},${y} l120,-60`} stroke="#ffffff" strokeWidth={6} opacity={0.18} />)}
      <rect x={470} y={340} width={140} height={20} rx={6} fill={Math.floor(f / 20) % 2 ? "#5af0a0" : "#2a8a5a"} />
      <text x={540} y={405} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} letterSpacing={6} fill="#9fe6ff" opacity={0.8}>DEMONSTRATION CHAMBER</text>
    </g> : null}
  </g>
);
export const Monitor: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode; title?: string }> = ({ x, y, w, h, children, title }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-10} y={-10} width={w + 20} height={h + 20} rx={18} fill="#0a121c" stroke="#3a5a78" strokeWidth={4} />
    <rect width={w} height={h} rx={10} fill="#06101a" />
    {title ? <text x={20} y={40} fontFamily="Montserrat" fontWeight={800} fontSize={24} letterSpacing={4} fill="#7fd8ff">{title}</text> : null}
    {children}
  </g>
);
// abstract oxygen indicator (illustrative only)
export const O2Gauge: React.FC<{ x: number; y: number; v: number; r?: number; f: number }> = ({ x, y, v, r = 120, f }) => {
  const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25, a = a0 + (a1 - a0) * v;
  const arc = (from: number, to: number) => `M${x + Math.cos(from) * r},${y + Math.sin(from) * r} A${r},${r} 0 ${to - from > Math.PI ? 1 : 0} 1 ${x + Math.cos(to) * r},${y + Math.sin(to) * r}`;
  return (
    <g>
      <path d={arc(a0, a1)} stroke="#1e3448" strokeWidth={22} fill="none" strokeLinecap="round" />
      {v > 0.005 ? <path d={arc(a0, a)} stroke={v < 0.2 ? "#ff7a5a" : "#5ae0ff"} strokeWidth={22} fill="none" strokeLinecap="round" /> : null}
      <text x={x} y={y + 8} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={r * 0.42} fill="#e6faff">O<tspan fontSize={r * 0.22} dy={10}>2</tspan></text>
      <text x={x} y={y + r * 0.55} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={r * 0.17} fill={v < 0.2 ? "#ff9a7a" : "#9fe6ff"}>{v < 0.02 ? "NONE" : `${Math.round(v * 100)}%`}</text>
      {v < 0.02 ? <circle cx={x + r * 0.62} cy={y - r * 0.62} r={10} fill="#ff5a4a" opacity={0.5 + 0.5 * Math.sin(f * 0.3)} /> : null}
    </g>
  );
};
export const Vital: React.FC<{ x: number; y: number; w: number; f: number; c?: string; label: string; val: string }> = ({ x, y, w, f, c = "#5af0a0", label, val }) => (
  <g transform={`translate(${x} ${y})`}>
    <text x={0} y={-12} fontFamily="Montserrat" fontWeight={800} fontSize={20} letterSpacing={3} fill="#7fa8c8">{label}</text>
    <text x={w} y={-12} textAnchor="end" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={c}>{val}</text>
    <path d={`M0,30 ${Array.from({ length: 60 }, (_, i) => { const t = (i + f * 0.6) % 20; const yy = t > 8 && t < 10 ? -30 : t >= 10 && t < 11 ? 20 : 0; return `L${(i / 59) * w},${30 + yy + Math.sin(i + f * 0.1) * 2}`; }).join(" ")}`} stroke={c} strokeWidth={3} fill="none" />
  </g>
);
// danger panels for S6
export const Hazard: React.FC<{ kind: "heat" | "pressure" | "toxic" | "radiation"; x: number; y: number; s?: number; f: number }> = ({ kind, x, y, s = 1, f }) => {
  const c = { heat: "#ff7a2a", pressure: "#4a8aff", toxic: "#9ae030", radiation: "#ffd23f" }[kind];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0,-120 L110,80 L-110,80 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {kind === "heat" ? <path d="M0,-50 C30,-10 -10,10 20,50 C-30,50 -40,10 -20,-10 C-20,10 0,10 0,-50 Z" fill={INK} /> : null}
      {kind === "pressure" ? <g fill={INK}><path d="M-50,-10 L-10,10 L-50,30 Z" /><path d="M50,-10 L10,10 L50,30 Z" /><path d="M-20,-40 L0,0 L20,-40 Z" /><rect x={-60} y={46} width={120} height={10} /></g> : null}
      {kind === "toxic" ? <g fill={INK}><circle cx={0} cy={0} r={34} /><circle cx={-12} cy={-6} r={8} fill={c} /><circle cx={12} cy={-6} r={8} fill={c} /><path d="M-40,40 L40,62 M40,40 L-40,62" stroke={INK} strokeWidth={10} /></g> : null}
      {kind === "radiation" ? <g fill={INK} transform={`translate(0 10) rotate(${f * 0.5})`}><circle r={10} />{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M-16,-20 L-34,-50 A60,60 0 0 1 34,-50 L16,-20 A26,26 0 0 0 -16,-20 Z" />)}</g> : null}
    </g>
  );
};
