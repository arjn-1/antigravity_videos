// Ep.25 electricity kit (vertical 1080x1920). Arcs are brief, thin, branching blue-white discharges that ALWAYS run
// between two points (a real conductive path: fingertip → metal, contact → contact), redrawn every couple of frames
// so they flicker. Also: fingertip charge glints, skin "threads", an energy meter (battery-style graphic, separate
// from the body), a dark modern room with a metal door handle, an LED lamp and a low-power beacon.
import React from "react";
import { rng, clamp } from "../kit/common";

export const ElecDefs: React.FC = () => (
  <>
    <radialGradient id="e-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#e8f6ff" stopOpacity={0.95} /><stop offset="0.25" stopColor="#7fd0ff" stopOpacity={0.55} /><stop offset="1" stopColor="#3a8aff" stopOpacity={0} /></radialGradient>
    <radialGradient id="e-led" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff8e8" stopOpacity={1} /><stop offset="0.3" stopColor="#fff0c8" stopOpacity={0.6} /><stop offset="1" stopColor="#ffd890" stopOpacity={0} /></radialGradient>
    <linearGradient id="e-room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1018" /><stop offset="1" stopColor="#161c26" /></linearGradient>
    <linearGradient id="e-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8eef4" /><stop offset="0.5" stopColor="#9aa6b2" /><stop offset="1" stopColor="#5a6470" /></linearGradient>
  </>
);

const jag = (x1: number, y1: number, x2: number, y2: number, seed: number, rough: number, n = 12) => {
  const r = rng(seed);
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, off = i === 0 || i === n ? 0 : (r() - 0.5) * rough * L * Math.sin(Math.PI * u) * 0.35;
    pts.push([x1 + dx * u + nx * off, y1 + dy * u + ny * off]);
  }
  return pts;
};

/**
 * One discharge between (x1,y1) and (x2,y2). k = brightness 0..1 (fade it quickly: arcs are brief). f drives the
 * flicker (shape changes every `hold` frames). branches = number of small forks.
 */
export const Arc: React.FC<{ x1: number; y1: number; x2: number; y2: number; f: number; k?: number; w?: number; rough?: number; branches?: number; hold?: number; seed?: number }> = ({ x1, y1, x2, y2, f, k = 1, w = 3, rough = 0.6, branches = 3, hold = 2, seed = 1 }) => {
  if (k <= 0.01) return null;
  const s = seed * 97 + Math.floor(f / hold);
  const pts = jag(x1, y1, x2, y2, s, rough, Math.max(6, Math.round(Math.hypot(x2 - x1, y2 - y1) / 22)));
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join("");
  const r = rng(s + 5);
  const forks = Array.from({ length: branches }).map((_, i) => {
    const p = pts[1 + Math.floor(r() * (pts.length - 2))];
    const a = Math.atan2(y2 - y1, x2 - x1) + (r() - 0.5) * 2.2, len = Math.hypot(x2 - x1, y2 - y1) * (0.12 + r() * 0.2);
    const q = jag(p[0], p[1], p[0] + Math.cos(a) * len, p[1] + Math.sin(a) * len, s + 11 + i, 0.9, 5);
    return q.map((pp, j) => `${j ? "L" : "M"}${pp[0].toFixed(1)},${pp[1].toFixed(1)}`).join("");
  });
  const kk = clamp(k);
  return (
    <g opacity={kk} style={{ mixBlendMode: "screen" }}>
      <path d={d} stroke="#3a8aff" strokeWidth={w * 6} fill="none" opacity={0.18} strokeLinejoin="round" />
      <path d={d} stroke="#8fd8ff" strokeWidth={w * 2.2} fill="none" opacity={0.55} strokeLinejoin="round" />
      <path d={d} stroke="#ffffff" strokeWidth={w} fill="none" strokeLinejoin="round" />
      {forks.map((fd, i) => <path key={i} d={fd} stroke="#bfe8ff" strokeWidth={w * 0.6} fill="none" opacity={0.8} />)}
      <circle cx={x1} cy={y1} r={w * 7} fill="url(#e-glow)" />
      <circle cx={x2} cy={y2} r={w * 9} fill="url(#e-glow)" />
    </g>
  );
};

/** Tiny charge glints dancing ON the skin around a fingertip point (no free-flying sparks). */
export const FingerCharge: React.FC<{ x: number; y: number; f: number; k: number; r?: number }> = ({ x, y, f, k, r = 26 }) => {
  if (k <= 0.01) return null;
  const R = rng(Math.floor(f / 2) + 3);
  return (
    <g opacity={clamp(k)} style={{ mixBlendMode: "screen" }}>
      <circle cx={x} cy={y} r={r * (1.6 + 0.2 * Math.sin(f * 0.6))} fill="url(#e-glow)" opacity={0.7} />
      {Array.from({ length: 3 }).map((_, i) => {
        const a = R() * Math.PI * 2, a2 = a + 0.6 + R() * 0.8;
        return <Arc key={i} x1={x + Math.cos(a) * r * 0.5} y1={y + Math.sin(a) * r * 0.5} x2={x + Math.cos(a2) * r} y2={y + Math.sin(a2) * r} f={f} w={1.2} rough={1.2} branches={0} hold={1} seed={i + 7} />;
      })}
    </g>
  );
};

/** Faint branching "threads" travelling along a path of points on the skin (e.g. fingers → wrist). */
export const SkinThreads: React.FC<{ path: [number, number][]; f: number; k: number; w?: number }> = ({ path, f, k, w = 1.4 }) => {
  if (k <= 0.01 || path.length < 2) return null;
  const n = path.length - 1, u = ((f * 0.05) % 1) * n, i = Math.floor(u);
  return (
    <g opacity={clamp(k)}>
      {path.slice(0, -1).map((p, j) => <Arc key={j} x1={p[0]} y1={p[1]} x2={path[j + 1][0]} y2={path[j + 1][1]} f={f} w={w} rough={0.8} branches={1} hold={2} seed={j + 3} k={0.35 + 0.65 * (j === i ? 1 : 0)} />)}
    </g>
  );
};

/** Battery-style energy graphic (separate on-screen element). level 0..1. */
export const EnergyMeter: React.FC<{ x: number; y: number; level: number; k?: number; label?: string; s?: number }> = ({ x, y, level, k = 1, label = "STORED BIO-ENERGY (FICTIONAL)", s = 1 }) => {
  if (k <= 0) return null;
  const L = clamp(level), c = L < 0.2 ? "#ff4a3a" : L < 0.45 ? "#ffb02a" : "#5fe0ff";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={clamp(k)}>
      <rect x={-170} y={-50} width={320} height={100} rx={18} fill="rgba(6,10,18,0.75)" stroke="#cfe8ff" strokeWidth={4} />
      <rect x={154} y={-20} width={18} height={40} rx={5} fill="#cfe8ff" />
      <rect x={-158} y={-38} width={296 * L} height={76} rx={10} fill={c} opacity={0.9} />
      {[1, 2, 3].map((i) => <line key={i} x1={-158 + i * 74} y1={-38} x2={-158 + i * 74} y2={38} stroke="#06101a" strokeWidth={4} opacity={0.6} />)}
      <text x={-10} y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={38} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={4} paintOrder="stroke">{Math.round(L * 100)}%</text>
      <text x={0} y={86} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={20} letterSpacing={3} fill="#cfe8ff">{label}</text>
    </g>
  );
};

/** Dark modern room with a door (metal lever handle at DOOR_HANDLE). light = ambient 0..1 (from a lamp/arc). */
export const DOOR_HANDLE = { x: 700, y: 1060 };
export const DarkRoom: React.FC<{ f: number; light?: number; lx?: number; ly?: number }> = ({ f, light = 0, lx = 540, ly = 1000 }) => (
  <g>
    <rect x={-1200} y={-1200} width={3500} height={4400} fill="url(#e-room)" />
    {/* window with faint city glow */}
    <rect x={80} y={380} width={320} height={480} fill="#141c2e" stroke="#222a38" strokeWidth={10} />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={100 + (i % 4) * 75} y={640 + Math.floor(i / 4) * 60} width={30} height={10} fill="#ffcf80" opacity={0.25 + 0.15 * Math.sin(f * 0.02 + i)} />)}
    {/* door */}
    <rect x={560} y={560} width={360} height={1040} fill="#1e2430" stroke="#2a3240" strokeWidth={8} />
    <rect x={600} y={610} width={280} height={420} fill="none" stroke="#262e3c" strokeWidth={4} />
    <rect x={600} y={1110} width={280} height={440} fill="none" stroke="#262e3c" strokeWidth={4} />
    <circle cx={DOOR_HANDLE.x - 20} cy={DOOR_HANDLE.y} r={18} fill="url(#e-metal)" />
    <rect x={DOOR_HANDLE.x - 20} y={DOOR_HANDLE.y - 8} width={110} height={16} rx={8} fill="url(#e-metal)" />
    {/* floor */}
    <rect x={-1200} y={1600} width={3500} height={1600} fill="#0a0d14" />
    <rect x={-1200} y={1600} width={3500} height={6} fill="#1a2030" />
    {/* side table + metal contacts + LED lamp */}
    <rect x={-60} y={1300} width={420} height={20} fill="#2a2420" />
    <rect x={-30} y={1320} width={16} height={280} fill="#1e1a16" /><rect x={320} y={1320} width={16} height={280} fill="#1e1a16" />
    {light > 0 ? <circle cx={lx} cy={ly} r={900} fill="url(#e-glow)" opacity={0.25 * clamp(light)} style={{ mixBlendMode: "screen" }} /> : null}
  </g>
);

/** Small LED desk lamp on a surface at (x,y). on 0..1. Wires lead to two contact pads at (x-90..) for a hand. */
export const LEDLamp: React.FC<{ x: number; y: number; on: number; s?: number }> = ({ x, y, on, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 ? <circle cx={0} cy={-150} r={420 * clamp(on)} fill="url(#e-led)" opacity={0.55 * clamp(on)} style={{ mixBlendMode: "screen" }} /> : null}
    <rect x={-40} y={-12} width={80} height={12} rx={4} fill="#2a2e36" />
    <rect x={-5} y={-130} width={10} height={120} fill="#3a3e46" />
    <path d="M-50,-130 L50,-130 L34,-170 L-34,-170 Z" fill="#3a3e46" />
    <ellipse cx={0} cy={-130} rx={44} ry={8} fill={on > 0.05 ? "#fff6dc" : "#5a5e66"} opacity={0.4 + 0.6 * clamp(on)} />
    {/* demo device: wire to two copper pads */}
    <path d="M-40,-6 C-80,-6 -100,-6 -140,-6" stroke="#c8662a" strokeWidth={4} fill="none" />
    <rect x={-210} y={-14} width={70} height={14} rx={3} fill="#c8862a" />
    <rect x={-290} y={-14} width={70} height={14} rx={3} fill="#c8862a" />
    <text x={-215} y={24} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={16} letterSpacing={2} fill="#8a96a8">LOW-POWER DEMO DEVICE</text>
  </g>
);

/** Emergency beacon (low-power) at (x,y); on 0..1 makes it blink/glow amber. */
export const Beacon: React.FC<{ x: number; y: number; on: number; f: number; s?: number }> = ({ x, y, on, f, s = 1 }) => {
  const blink = on * (Math.sin(f * 0.5) > 0 ? 1 : 0.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {blink > 0 ? <circle cx={0} cy={-60} r={260 * blink} fill="url(#e-led)" opacity={0.6 * blink} style={{ mixBlendMode: "screen" }} /> : null}
      <rect x={-36} y={-30} width={72} height={30} rx={6} fill="#e8a82a" />
      <rect x={-26} y={-80} width={52} height={52} rx={20} fill={blink > 0.5 ? "#fff2c8" : "#8a6a2a"} />
      <rect x={-30} y={-86} width={60} height={10} rx={4} fill="#3a3a3a" />
    </g>
  );
};

/** Finger layout (hand pointing up, palm facing camera): base x, base y (from palm top), length. */
const FINGERS = [{ bx: -66, l: 150, w: 40 }, { bx: -22, l: 180, w: 44 }, { bx: 24, l: 170, w: 43 }, { bx: 66, l: 130, w: 38 }];
/** World positions of the fingertips (index 0..3 = little→index? order: left→right) and thumb tip for a BigHand. */
export const handTips = (x: number, y: number, s = 1, rot = 0, spread = 0.15) => {
  const a = (rot * Math.PI) / 180;
  const P = (px: number, py: number): [number, number] => [x + (px * Math.cos(a) - py * Math.sin(a)) * s, y + (px * Math.sin(a) + py * Math.cos(a)) * s];
  const tips = FINGERS.map((fi, i) => { const ang = (i - 1.5) * spread; return P(fi.bx + Math.sin(ang) * fi.l, -100 - Math.cos(ang) * fi.l); });
  return { tips, thumb: P(-150, -40) };
};
/**
 * A large realistic-ish hand for close-ups: palm facing camera, fingers up. (x,y) = wrist centre; s scale (s=1 →
 * ~480px tall); rot degrees; curl 0..1 relaxes the fingers; glow 0..1 adds a cool rim light from the charge.
 */
export const BigHand: React.FC<{ x: number; y: number; s?: number; rot?: number; skin?: string; sleeve?: string; curl?: number; spread?: number; glow?: number }> = ({ x, y, s = 1, rot = 0, skin = "#b07a56", sleeve = "#1e2a44", curl = 0, spread = 0.15, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-110,0 L110,0 L120,160 L-120,160 Z" fill={sleeve} />
    <rect x={-118} y={-8} width={236} height={24} rx={8} fill={sleeve} opacity={0.8} />
    {/* palm */}
    <path d="M-96,0 C-110,-60 -100,-110 -88,-120 L88,-120 C100,-100 104,-50 92,0 Z" fill={skin} />
    <path d="M-60,-30 C-20,-50 30,-50 70,-36" stroke="#000" strokeOpacity={0.12} strokeWidth={4} fill="none" />
    <path d="M-70,-70 C-30,-85 20,-88 60,-80" stroke="#000" strokeOpacity={0.1} strokeWidth={3} fill="none" />
    {FINGERS.map((fi, i) => {
      const ang = ((i - 1.5) * spread * 180) / Math.PI, L = fi.l * (1 - curl * 0.45);
      return (
        <g key={i} transform={`translate(${fi.bx} -104) rotate(${ang})`}>
          <rect x={-fi.w / 2} y={-L} width={fi.w} height={L + 20} rx={fi.w / 2} fill={skin} />
          <line x1={-fi.w * 0.3} y1={-L * 0.4} x2={fi.w * 0.3} y2={-L * 0.4} stroke="#000" strokeOpacity={0.14} strokeWidth={2.5} />
          <line x1={-fi.w * 0.3} y1={-L * 0.7} x2={fi.w * 0.3} y2={-L * 0.7} stroke="#000" strokeOpacity={0.12} strokeWidth={2} />
          {glow > 0 ? <rect x={-fi.w / 2} y={-L} width={fi.w} height={L * 0.5} rx={fi.w / 2} fill="#9fdcff" opacity={0.35 * glow} style={{ mixBlendMode: "screen" }} /> : null}
        </g>
      );
    })}
    {/* thumb */}
    <g transform="translate(-92 -30) rotate(-55)">
      <rect x={-22} y={-120 * (1 - curl * 0.4)} width={44} height={130 * (1 - curl * 0.4)} rx={22} fill={skin} />
    </g>
    {glow > 0 ? <path d="M-96,0 C-110,-60 -100,-110 -88,-120 L88,-120 C100,-100 104,-50 92,0 Z" fill="#7fd0ff" opacity={0.18 * glow} style={{ mixBlendMode: "screen" }} /> : null}
  </g>
);
