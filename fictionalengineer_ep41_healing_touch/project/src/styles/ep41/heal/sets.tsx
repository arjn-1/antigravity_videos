// Ep.41 sets and props in the channel's cel treatment: a quiet city street, a community park with a bench, a paramedic
// bay, the sunset park; forearms / sleeves for the macro hand shots; a fallen bicycle; a speech bubble; the energy meter.
// Backgrounds can be thrown out of focus (rack focus) with `blur`.
import React from "react";
import { Hand, LOOK } from "../../../components/cel";

export const W = 1080, H = 1920;
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ramp = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
export const sm = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const INK = "#1e1a17";
export const BlurDefs: React.FC = () => (
  <defs>{[2, 4, 7, 12].map((b) => <filter key={b} id={`bl${b}`} filterUnits="userSpaceOnUse" x={-400} y={-400} width={1900} height={2800}><feGaussianBlur stdDeviation={b} /></filter>)}</defs>
);
export const Blur: React.FC<{ b: number; children: React.ReactNode }> = ({ b, children }) => {
  const k = b < 1 ? 0 : b < 3 ? 2 : b < 5.5 ? 4 : b < 9 ? 7 : 12;
  return k ? <g filter={`url(#bl${k})`}>{children}</g> : <g>{children}</g>;
};
// ---------- quiet city street (morning) ----------
export const Street: React.FC<{ f: number; ground?: number; px?: number; tone?: number }> = ({ f, ground = 1300, px = 0, tone = 0 }) => (
  <g>
    <defs><linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb4d4" /><stop offset="1" stopColor="#e8e2d2" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#st-sky)" />
    <g transform={`translate(${-px * 0.3} 0)`}>
      {Array.from({ length: 9 }, (_, i) => { const x = -200 + i * 190, h = 520 + hash(i) * 380; return <g key={i}><rect x={x} y={ground - h} width={180} height={h} fill={["#b6a796", "#c9b8a0", "#9aa6b0", "#bba08a"][i % 4]} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={x + 20 + (k % 3) * 52} y={ground - h + 40 + Math.floor(k / 3) * 110} width={34} height={60} fill="#5a6a7a" opacity={0.55} />)}</g>; })}
    </g>
    <g transform={`translate(${-px * 0.6} 0)`}>
      {[60, 520, 980].map((x, i) => <g key={i}><rect x={x - 6} y={ground - 420} width={12} height={420} fill="#3a3e44" /><ellipse cx={x} cy={ground - 430} rx={110} ry={130} fill={i % 2 ? "#5e8a4a" : "#6a9a52"} /><ellipse cx={x - 30} cy={ground - 470} rx={70} ry={80} fill="#7aaa5e" opacity={0.7} /></g>)}
    </g>
    <rect y={ground} width={W} height={H - ground} fill="#b8b2a6" />
    <rect y={ground + 90} width={W} height={H - ground} fill="#5a5c60" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 220 - px) % 1320 + 1320) % 1320 - 120} y={ground + 2} width={4} height={88} fill="#9a9488" />)}
    <path d={`M0,${ground + 90} H${W}`} stroke="#e8e2d6" strokeWidth={10} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={((i * 260 - px * 1.2) % 1560 + 1560) % 1560 - 200} y={ground + 260} width={140} height={14} fill="#e8e0c8" opacity={0.7} />)}
    {tone ? <rect width={W} height={H} fill="#1a2030" opacity={tone} /> : null}
  </g>
);
// ---------- community park ----------
export const Park: React.FC<{ f: number; ground?: number; px?: number; warm?: number; sunset?: number }> = ({ f, ground = 1240, px = 0, warm = 0, sunset = 0 }) => {
  const sky0 = sunset ? "#5a4a7a" : "#7fb2dc", sky1 = sunset ? "#ffb070" : "#e6f0e8";
  return (
    <g>
      <defs><linearGradient id={`pk-sky${sunset}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky0} /><stop offset="0.7" stopColor={sky1} /></linearGradient>
        <radialGradient id="pk-sun"><stop offset="0" stopColor="#fff2c0" stopOpacity={0.95} /><stop offset="0.3" stopColor="#ffc070" stopOpacity={0.5} /><stop offset="1" stopColor="#ff9040" stopOpacity={0} /></radialGradient></defs>
      <rect width={W} height={H} fill={`url(#pk-sky${sunset})`} />
      {sunset ? <g><circle cx={760} cy={ground - 260} r={420} fill="url(#pk-sun)" /><circle cx={760} cy={ground - 260} r={60} fill="#fff4d0" /></g> : null}
      <g transform={`translate(${-px * 0.2} 0)`}>
        {Array.from({ length: 12 }, (_, i) => { const x = -100 + i * 110, r = 90 + hash(i) * 60; return <ellipse key={i} cx={x} cy={ground - 120 - hash(i * 3) * 60} rx={r} ry={r * 1.1} fill={sunset ? "#4a3a4a" : i % 2 ? "#6c9a64" : "#5a8a56"} opacity={0.85} />; })}
      </g>
      <g transform={`translate(${-px * 0.5} 0)`}>
        {[120, 860].map((x, i) => <g key={i}><path d={`M${x - 16},${ground} L${x - 10},${ground - 360} L${x + 10},${ground - 360} L${x + 16},${ground} Z`} fill={sunset ? "#2a1e24" : "#5a4030"} /><ellipse cx={x} cy={ground - 430} rx={190} ry={170} fill={sunset ? "#3a2a34" : "#4e8048"} /><ellipse cx={x - 60} cy={ground - 480} rx={110} ry={90} fill={sunset ? "#4a3640" : "#68a05a"} /></g>)}
      </g>
      <rect y={ground} width={W} height={H - ground} fill={sunset ? "#6a5a3a" : "#7aaa58"} />
      <path d={`M${-px * 0.8 - 200},${H} Q540,${ground + 60} ${1400 - px * 0.8},${ground + 30} L${1400},${ground + 80} Q560,${ground + 160} ${-px * 0.8 + 300},${H} Z`} fill={sunset ? "#b89068" : "#d8c8a4"} />
      {Array.from({ length: 50 }, (_, i) => { const x = ((hash(i) * 1300 - px) % 1300 + 1300) % 1300 - 110, y = ground + 20 + hash(i * 3) * 640; return <path key={i} d={`M${x},${y} l4,-${14 + y * 0.01} l4,${14 + y * 0.01}`} fill={sunset ? "#8a7a46" : "#5a8a40"} />; })}
      {warm ? <rect width={W} height={H} fill="#ff9a40" opacity={warm * 0.12} /> : null}
    </g>
  );
};
export const Bench: React.FC<{ x: number; y: number; s?: number; dark?: boolean }> = ({ x, y, s = 1, dark }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-200} width={460} height={26} rx={6} fill={dark ? "#3a2a24" : "#8a5a36"} stroke={INK} strokeWidth={5} />
    <rect x={-230} y={-160} width={460} height={26} rx={6} fill={dark ? "#3a2a24" : "#8a5a36"} stroke={INK} strokeWidth={5} />
    <rect x={-240} y={-100} width={480} height={30} rx={6} fill={dark ? "#4a3a30" : "#a06a40"} stroke={INK} strokeWidth={5} />
    {[-210, 210].map((lx) => <path key={lx} d={`M${lx},-210 L${lx},0 M${lx - 20},-70 L${lx + 20},-70 L${lx + 14},0`} stroke="#2a2a2e" strokeWidth={14} fill="none" />)}
  </g>
);
export const Bicycle: React.FC<{ x: number; y: number; s?: number; rot?: number; f: number; spin?: number }> = ({ x, y, s = 1, rot = 0, f, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" strokeLinecap="round">
    {[-170, 170].map((wx) => <g key={wx}><circle cx={wx} cy={0} r={110} stroke={INK} strokeWidth={14} /><circle cx={wx} cy={0} r={100} stroke="#3a3a40" strokeWidth={4} />{Array.from({ length: 8 }, (_, i) => { const a = i * 0.785 + f * spin; return <path key={i} d={`M${wx},0 L${wx + Math.cos(a) * 100},${Math.sin(a) * 100}`} stroke="#8a8a90" strokeWidth={2} />; })}</g>)}
    <path d="M-170,0 L-50,-150 L120,-150 L170,0 M-50,-150 L0,0 L120,-150 M0,0 L-170,0" stroke="#2a7ab0" strokeWidth={14} strokeLinejoin="round" />
    <path d="M-60,-150 L-70,-190 M-100,-195 L-40,-195 M120,-150 L110,-210 L150,-220" stroke={INK} strokeWidth={10} />
  </g>
);
// a forearm coming in from off-frame to a wrist, then a hand (back or palm view); sleeve colour from the LOOK
export const Arm: React.FC<{ who: keyof typeof LOOK; from: [number, number]; wrist: [number, number]; s?: number; curl?: number[]; spread?: number; back?: boolean; flip?: boolean; handRot?: number; watch?: boolean; sleeve?: string; tremble?: number; f?: number }> = (p) => {
  const L = LOOK[p.who], s = p.s ?? 1;
  const tr = (p.tremble ?? 0) * Math.sin((p.f ?? 0) * 2.3) * 3;
  const [fx, fy] = p.from, [wx, wy] = [p.wrist[0] + tr, p.wrist[1] + tr * 0.5];
  const ang = (Math.atan2(wy - fy, wx - fx) * 180) / Math.PI;
  const len = Math.hypot(wx - fx, wy - fy);
  const sleeve = p.sleeve ?? L.jacket;
  return (
    <g>
      <g transform={`translate(${fx} ${fy}) rotate(${ang})`}>
        <rect x={0} y={-70 * s} width={len} height={140 * s} rx={60 * s} fill={L.skin} stroke={INK} strokeWidth={6} />
        <rect x={0} y={-70 * s} width={len} height={50 * s} rx={30 * s} fill={L.skinS} opacity={0.45} />
        <rect x={-40} y={-86 * s} width={Math.max(0, len * 0.6)} height={172 * s} rx={50 * s} fill={sleeve} stroke={INK} strokeWidth={6} />
        <rect x={len * 0.6 - 60 * s} y={-90 * s} width={40 * s} height={180 * s} rx={14 * s} fill={L.jacketS} stroke={INK} strokeWidth={5} />
      </g>
      <Hand x={wx} y={wy} s={s * 0.95} rot={(p.handRot ?? ang + 90)} curl={p.curl ?? [0.25, 0.15, 0.15, 0.2, 0.25]} spread={p.spread ?? 0.35} back={p.back} flip={p.flip} skin={L.skin} skinS={L.skinS} watch={p.watch} />
    </g>
  );
};
export const Bubble: React.FC<{ x: number; y: number; t: string; k: number; tail?: number; w?: number }> = ({ x, y, t, k, tail = 0, w }) => {
  if (k < 0.01) return null;
  const ww = w ?? t.length * 28 + 90;
  return (
    <g opacity={clamp(k * 1.5)} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * sm(k)})`}>
      <path d={`M${-ww / 2},-56 h${ww} a30,30 0 0 1 30,30 v52 a30,30 0 0 1 -30,30 h${-ww / 2 + 60 + tail} l-34,46 l6,-46 h${-ww / 2 - 32 - tail} a30,30 0 0 1 -30,-30 v-52 a30,30 0 0 1 30,-30 Z`} fill="#fffaf0" stroke={INK} strokeWidth={6} />
      <text x={0} y={18} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill={INK}>{t}</text>
    </g>
  );
};
// energy meter: segmented golden bar with a heart-pulse icon
export const EnergyMeter: React.FC<{ x: number; y: number; v: number; k: number; label?: string; f: number }> = ({ x, y, v, k, label = "ENERGY", f }) => {
  if (k < 0.01) return null;
  const segs = 10, on = v * segs;
  const low = v < 0.3;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-20} y={-60} width={560} height={130} rx={24} fill="#0b1020" opacity={0.78} />
      <text x={8} y={-16} fontFamily="Montserrat" fontWeight={900} fontSize={30} letterSpacing={4} fill="#ffe0a0">{label}</text>
      <text x={516} y={-16} textAnchor="end" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={low ? "#ff7a5a" : "#fff"}>{`${Math.round(v * 100)}%`}</text>
      {Array.from({ length: segs }, (_, i) => {
        const fill = clamp(on - i);
        const flick = low && i === Math.floor(on) - 1 ? 0.5 + 0.5 * Math.sin(f * 0.8) : 1;
        return <g key={i}><rect x={8 + i * 51} y={4} width={44} height={46} rx={8} fill="#2a2e3a" /><rect x={8 + i * 51} y={4} width={44 * fill} height={46} rx={8} fill={low ? "#ff8a4a" : "#ffc45c"} opacity={flick} /></g>;
      })}
    </g>
  );
};
export const Label: React.FC<{ x: number; y: number; t: string; k: number; c?: string; size?: number }> = ({ x, y, t, k, c = "#ffd27a", size = 38 }) =>
  k > 0.01 ? (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <path d={`M-40,0 H-12`} stroke={c} strokeWidth={4} />
      <circle cx={-46} cy={0} r={7} fill={c} />
      <text x={0} y={13} fontFamily="Montserrat" fontWeight={900} fontSize={size} letterSpacing={5} fill="#fff" stroke="#02040a" strokeWidth={6} paintOrder="stroke">{t}</text>
    </g>
  ) : null;
export const Vignette: React.FC<{ k?: number; id?: string }> = ({ k = 0.5, id = "vg" }) => (
  <g><defs><radialGradient id={id} cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={k} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>
);
