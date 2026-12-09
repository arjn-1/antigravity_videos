// Ep.27 S4/S5 props: atoms (colour-coded elements), micro-world backdrop, a wrench object, the dusk plain with
// depletion craters, small labels, and the small-vs-giant cost comparison card.
import React from "react";
import { rng, clamp } from "../kit/common";
import type { Shape } from "./matter";

export const ELEM: Record<string, { c: string; r: number; t: string }> = {
  H: { c: "#f2f4f8", r: 14, t: "#333" }, C: { c: "#4a4e56", r: 20, t: "#fff" }, N: { c: "#3a6ae8", r: 19, t: "#fff" },
  O: { c: "#e83a3a", r: 19, t: "#fff" }, Si: { c: "#d8b878", r: 23, t: "#3a2a10" }, Fe: { c: "#c8743a", r: 25, t: "#fff" },
  Al: { c: "#b8c4d0", r: 23, t: "#1a2028" }, Cu: { c: "#d88a4a", r: 24, t: "#fff" },
};

export const X45Defs: React.FC = () => (
  <>
    <radialGradient id="x45-shine" cx="0.35" cy="0.3" r="0.7"><stop offset="0" stopColor="#ffffff" stopOpacity={0.85} /><stop offset="0.35" stopColor="#ffffff" stopOpacity={0.15} /><stop offset="1" stopColor="#000000" stopOpacity={0.35} /></radialGradient>
    <radialGradient id="x45-micro" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#14284a" /><stop offset="0.6" stopColor="#0a1428" /><stop offset="1" stopColor="#04070e" /></radialGradient>
    <linearGradient id="x45-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e1226" /><stop offset="0.45" stopColor="#3a2a4a" /><stop offset="0.8" stopColor="#a8564a" /><stop offset="1" stopColor="#e8905a" /></linearGradient>
    <linearGradient id="x45-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3028" /><stop offset="1" stopColor="#1a1612" /></linearGradient>
    <radialGradient id="x45-field" cx="0.5" cy="0.5" r="0.5"><stop offset="0.7" stopColor="#ffcf5a" stopOpacity={0} /><stop offset="0.95" stopColor="#ffcf5a" stopOpacity={0.35} /><stop offset="1" stopColor="#ffcf5a" stopOpacity={0} /></radialGradient>
  </>
);

/** One atom sphere with its element symbol. */
export const Atom: React.FC<{ x: number; y: number; el: string; s?: number; op?: number; glow?: number }> = ({ x, y, el, s = 1, op = 1, glow = 0 }) => {
  const E = ELEM[el] || ELEM.C;
  const r = E.r * s;
  return (
    <g opacity={op}>
      {glow > 0 ? <circle cx={x} cy={y} r={r * 1.9} fill={E.c} opacity={0.25 * glow} /> : null}
      <circle cx={x} cy={y} r={r} fill={E.c} />
      <circle cx={x} cy={y} r={r} fill="url(#x45-shine)" />
      {r > 13 ? <text x={x} y={y + r * 0.36} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={r * 0.95} fill={E.t}>{el}</text> : null}
    </g>
  );
};

/** Microscopic backdrop with faint drifting haze-bubbles. */
export const MicroBG: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(45);
  return (
    <g>
      <rect x={-800} y={-800} width={2700} height={3600} fill="url(#x45-micro)" />
      {Array.from({ length: 40 }).map((_, i) => {
        const x = r() * 1080, y = ((r() * 1920 - f * (0.2 + r() * 0.5)) % 1920 + 1920) % 1920, R = 4 + r() * 22;
        return <circle key={i} cx={x + Math.sin(f * 0.02 + i) * 14} cy={y} r={R} fill="#5a8ad8" opacity={0.06 + r() * 0.08} />;
      })}
    </g>
  );
};

/** A forged steel wrench (object units, centred). */
export const WRENCH_SHAPES: Shape[] = [{ kind: "rect", x: -40, y: -230, w: 80, h: 460 }, { kind: "ellipse", cx: 0, cy: -230, rx: 80, ry: 70 }];
export const Wrench: React.FC = () => (
  <g>
    <rect x={-28} y={-190} width={56} height={400} rx={22} fill="url(#m-metal)" />
    <rect x={-10} y={-150} width={20} height={300} rx={8} fill="#7a828a" opacity={0.6} />
    <path d="M-80,-250 C-90,-300 -40,-320 -20,-300 L-20,-250 L20,-250 L20,-300 C40,-320 90,-300 80,-250 C76,-200 40,-180 28,-180 L-28,-180 C-40,-180 -76,-200 -80,-250 Z" fill="url(#m-metal)" />
    <circle cx={0} cy={215} r={46} fill="url(#m-metal)" />
    <circle cx={0} cy={215} r={24} fill="#0a0c10" />
    <rect x={-24} y={-150} width={6} height={300} fill="#fff" opacity={0.45} />
  </g>
);

/** Dusk plain seen wide; orbit shifts layers for a fake camera circle; dep = depletion 0..1 (craters grow). */
export const DuskPlain: React.FC<{ f: number; orbit: number; dep: number; gy?: number; craters?: [number, number][] }> = ({ f, orbit, dep, gy = 1300, craters = [] }) => {
  const r = rng(77);
  return (
    <g>
      <rect x={-1400} y={-1400} width={3900} height={gy + 1400} fill="url(#x45-dusk)" />
      {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={r() * 1080} cy={r() * 700} r={1 + r() * 1.6} fill="#fff" opacity={0.3 + 0.3 * Math.sin(f * 0.05 + i)} />)}
      <g transform={`translate(${-orbit * 120} 0)`}>
        <path d={`M-800,${gy - 30} L-500,${gy - 170} L-250,${gy - 90} L50,${gy - 220} L380,${gy - 80} L700,${gy - 190} L1050,${gy - 70} L1400,${gy - 160} L1900,${gy - 40} L1900,${gy} L-800,${gy} Z`} fill="#1e1a26" />
      </g>
      <g transform={`translate(${-orbit * 320} 0)`}>
        <path d={`M-900,${gy - 10} L-600,${gy - 70} L-200,${gy - 30} L250,${gy - 90} L700,${gy - 20} L1200,${gy - 80} L1900,${gy - 10} L1900,${gy} L-900,${gy} Z`} fill="#2a2228" />
      </g>
      <rect x={-1400} y={gy} width={3900} height={1800} fill="url(#x45-ground)" />
      <g transform={`translate(${-orbit * 700} 0)`}>
        {Array.from({ length: 50 }).map((_, i) => <ellipse key={i} cx={-600 + r() * 2400} cy={gy + 20 + r() * 600} rx={10 + r() * 50} ry={3 + r() * 8} fill="#4a3e32" opacity={0.6} />)}
        {craters.map(([x, y], i) => {
          const k = clamp(dep * 1.4 - i * 0.07);
          if (k <= 0) return null;
          return (
            <g key={`c${i}`}>
              <ellipse cx={x} cy={y} rx={70 * k + 10} ry={16 * k + 3} fill="#0c0a08" opacity={0.85} />
              <ellipse cx={x} cy={y - 3} rx={70 * k + 14} ry={16 * k + 5} fill="none" stroke="#5a4a3a" strokeWidth={3} opacity={0.7} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

/** Small pill label. */
export const Pill: React.FC<{ x: number; y: number; text: string; k?: number; c?: string; fs?: number }> = ({ x, y, text, k = 1, c = "#ffcf5a", fs = 24 }) => {
  if (k <= 0) return null;
  const w = text.length * (fs * 0.7 + 2) + 48;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-fs * 0.95} width={w} height={fs * 1.7} rx={fs * 0.85} fill="rgba(6,10,18,0.78)" stroke={c} strokeWidth={2.5} />
      <text x={0} y={fs * 0.32} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={fs} letterSpacing={2} fill={c}>{text}</text>
    </g>
  );
};

/** Bar with value text. */
const Bar: React.FC<{ x: number; y: number; w: number; max: number; c: string; label: string; val: string }> = ({ x, y, w, max, c, label, val }) => (
  <g>
    <text x={x} y={y - 12} fontFamily="Montserrat" fontWeight={700} fontSize={22} letterSpacing={2} fill="#aeb8c8">{label}</text>
    <rect x={x} y={y} width={max} height={30} rx={8} fill="#1a2030" />
    <rect x={x} y={y} width={Math.max(4, w)} height={30} rx={8} fill={c} />
    <text x={x + Math.max(4, w) + 12} y={y + 23} fontFamily="Montserrat" fontWeight={800} fontSize={24} fill="#fff">{val}</text>
  </g>
);

/** SMALL OBJECT vs GIANT MACHINE comparison; k = reveal 0..1, g = bar growth 0..1. */
export const CompareCard: React.FC<{ k: number; g: number; phone: React.ReactNode; car: React.ReactNode }> = ({ k, g, phone, car }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      <rect x={70} y={420} width={940} height={860} rx={30} fill="rgba(8,12,22,0.88)" stroke="#3a4a66" strokeWidth={3} />
      <text x={540} y={490} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} letterSpacing={5} fill="#ffcf5a">MATTER + ENERGY NEEDED</text>
      {/* small */}
      <text x={130} y={570} fontFamily="Montserrat" fontWeight={800} fontSize={32} fill="#fff">SMALL OBJECT</text>
      <text x={130} y={606} fontFamily="Montserrat" fontWeight={600} fontSize={24} fill="#aeb8c8">phone ≈ 0.2 kg</text>
      <g transform="translate(880 600) scale(0.42)">{phone}</g>
      <Bar x={130} y={680} w={6 * g} max={640} c="#5fe0ff" label="MATTER" val="0.2 kg" />
      <Bar x={130} y={760} w={8 * g} max={640} c="#ffcf5a" label="ENERGY" val="small" />
      <line x1={110} y1={830} x2={970} y2={830} stroke="#2a3446" strokeWidth={3} />
      {/* giant */}
      <text x={130} y={890} fontFamily="Montserrat" fontWeight={800} fontSize={32} fill="#fff">GIANT MACHINE</text>
      <text x={130} y={926} fontFamily="Montserrat" fontWeight={600} fontSize={24} fill="#aeb8c8">sports car ≈ 1,500 kg</text>
      <g transform="translate(800 960) scale(0.34)">{car}</g>
      <Bar x={130} y={1080} w={640 * g} max={640} c="#5fe0ff" label="MATTER" val="" />
      <Bar x={130} y={1170} w={640 * g} max={640} c="#ff7a4a" label="ENERGY" val="" />
      <text x={780} y={1135} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#fff" opacity={clamp(g * 2 - 1)}>≈ 7,500× MORE</text>
      <text x={780} y={1225} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#fff" opacity={clamp(g * 2 - 1)}>ENORMOUS</text>
    </g>
  );
};
