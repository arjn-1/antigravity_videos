// Ep.30 S4/S5 props: scientific void backdrop, task chips, research-lab backdrop, flashing screens, abstract speech
// bubbles, cognitive-load meter (fills toward red), energy-share card, closed-eye overlay, moon/rest icon.
import React from "react";
import { rng, clamp } from "../kit/common";

/** Dark scientific space with a faint grid and drifting motes. */
export const SciVoid: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(45);
  return (
    <g>
      <rect x={-600} y={-600} width={2300} height={3200} fill="#04070e" />
      <radialGradient id="x45-v" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#12233f" /><stop offset="1" stopColor="#04070e" stopOpacity={0} /></radialGradient>
      <rect x={-600} y={-600} width={2300} height={3200} fill="url(#x45-v)" />
      {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={-200 + i * 80} y1={1250} x2={540 + (i - 11) * 260} y2={1950} stroke="#1c3354" strokeWidth={1.5} opacity={0.6} />)}
      {Array.from({ length: 8 }).map((_, i) => <line key={`h${i}`} x1={-400} x2={1500} y1={1260 + i * i * 14} y2={1260 + i * i * 14} stroke="#1c3354" strokeWidth={1.5} opacity={0.6} />)}
      {Array.from({ length: 50 }).map((_, i) => { const x = r() * 1080, y = ((r() * 1900 - f * (0.4 + r())) % 1900 + 1900) % 1900; return <circle key={`m${i}`} cx={x} cy={y} r={1 + r() * 2} fill="#9fd0ff" opacity={0.3 + 0.3 * r()} />; })}
    </g>
  );
};

/** Task chip: an icon + label used to show which task drives which region. */
export const TaskChip: React.FC<{ x: number; y: number; icon: "eye" | "memory" | "focus" | "complex"; text: string; k: number; c?: string }> = ({ x, y, icon, text, k, c = "#cfe8ff" }) => {
  if (k <= 0) return null;
  const w = text.length * 21 + 130;
  return (
    <g opacity={clamp(k * 1.5)} transform={`translate(${x} ${y}) scale(${0.9 + 0.1 * clamp(k)})`}>
      <rect x={-w / 2} y={-38} width={w} height={76} rx={38} fill="rgba(6,12,22,0.8)" stroke={c} strokeWidth={2.5} />
      <g transform={`translate(${-w / 2 + 42} 0)`} stroke={c} strokeWidth={4} fill="none">
        {icon === "eye" ? <><path d="M-22,0 Q0,-18 22,0 Q0,18 -22,0 Z" /><circle cx={0} cy={0} r={7} fill={c} /></> : null}
        {icon === "memory" ? <><rect x={-18} y={-16} width={36} height={32} rx={4} /><path d="M-10,-6 h20 M-10,4 h14" /></> : null}
        {icon === "focus" ? <><circle cx={0} cy={0} r={18} /><circle cx={0} cy={0} r={7} fill={c} /></> : null}
        {icon === "complex" ? <><circle cx={-12} cy={-8} r={7} /><circle cx={12} cy={-8} r={7} /><circle cx={0} cy={12} r={7} /><path d="M-6,-6 L6,-6 M-8,-2 L-3,8 M8,-2 L3,8" /></> : null}
      </g>
      <text x={30} y={11} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} letterSpacing={2} fill={c}>{text}</text>
    </g>
  );
};

/** Busy research lab: benches, glass partitions, wall screens. busy 0..1 increases flicker. */
export const LabBG: React.FC<{ f: number; busy?: number; dark?: number }> = ({ f, busy = 0, dark = 0 }) => {
  const r = rng(77);
  return (
    <g>
      <rect x={-800} y={-800} width={2700} height={3600} fill="#101722" />
      <rect x={-800} y={1480} width={2700} height={1400} fill="#1a212c" />
      {Array.from({ length: 6 }).map((_, i) => {
        const x = -220 + i * 290, y = 380 + (i % 2) * 60, fl = busy > 0 && Math.sin(f * (0.6 + i * 0.3) + i) > 1 - busy * 1.2;
        return (
          <g key={i}>
            <rect x={x} y={y} width={230} height={150} rx={10} fill="#0a1220" stroke="#2a3a52" strokeWidth={4} />
            <rect x={x + 12} y={y + 12} width={206} height={126} fill={fl ? ["#ff5a4a", "#ffd23f", "#5affb0", "#7fd0ff"][i % 4] : "#163a5a"} opacity={fl ? 0.9 : 0.8} />
            {Array.from({ length: 4 }).map((_, j) => <rect key={j} x={x + 24} y={y + 26 + j * 26} width={60 + ((j * 37 + i * 13 + Math.floor(f / 6)) % 100)} height={10} fill="#9fe0ff" opacity={0.5} />)}
          </g>
        );
      })}
      {Array.from({ length: 5 }).map((_, i) => <rect key={`p${i}`} x={-300 + i * 400} y={660} width={14} height={820} fill="#2a3a4a" opacity={0.6} />)}
      <rect x={-800} y={1180} width={2700} height={40} fill="#2c3644" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={`b${i}`} x={-400 + r() * 1800} y={1120 + r() * 40} width={30 + r() * 50} height={40 + r() * 40} rx={6} fill={["#5a7a9a", "#9a7a5a", "#7a9a7a"][i % 3]} />)}
      {dark > 0 ? <rect x={-800} y={-800} width={2700} height={3600} fill="#000" opacity={clamp(dark)} /> : null}
    </g>
  );
};

/** Abstract speech bubbles (no words) popping around — overlapping conversations. */
export const Bubbles: React.FC<{ f: number; k: number; n?: number; seed?: number }> = ({ f, k, n = 7, seed = 9 }) => {
  if (k <= 0) return null;
  const r = rng(seed);
  return (
    <g opacity={clamp(k)}>
      {Array.from({ length: n }).map((_, i) => {
        const x = 80 + r() * 920, y = 300 + r() * 900, ph = (f * 0.05 + r()) % 1, s = 0.6 + 0.6 * Math.sin(Math.PI * ph);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-90} y={-40} width={180} height={80} rx={30} fill="#eef4fa" opacity={0.85} />
            <path d="M-30,38 l-14,28 l40,-28 Z" fill="#eef4fa" opacity={0.85} />
            {[0, 1, 2].map((j) => <rect key={j} x={-62} y={-20 + j * 16} width={50 + ((i * 31 + j * 17) % 70)} height={8} rx={4} fill="#5a6a7a" />)}
          </g>
        );
      })}
    </g>
  );
};

/** Vertical cognitive-load meter; level 0..1 fills from blue → amber → red. */
export const LoadMeter: React.FC<{ x: number; y: number; level: number; k: number; label?: string }> = ({ x, y, level, k, label = "COGNITIVE LOAD (FICTIONAL)" }) => {
  if (k <= 0) return null;
  const L = clamp(level), c = L > 0.8 ? "#ff3a2a" : L > 0.55 ? "#ffb02a" : "#5fe0ff";
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-210} y={-44} width={420} height={88} rx={16} fill="rgba(6,10,18,0.82)" stroke={c} strokeWidth={3} />
      <rect x={-196} y={-30} width={392 * L} height={60} rx={10} fill={c} opacity={0.85} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-196 + (i + 1) * 39.2} y1={-30} x2={-196 + (i + 1) * 39.2} y2={30} stroke="#06101a" strokeWidth={3} opacity={0.5} />)}
      <text x={0} y={13} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={36} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={4} paintOrder="stroke">{Math.round(L * 100)}%</text>
      <text x={0} y={80} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={22} letterSpacing={3} fill={c}>{label}</text>
    </g>
  );
};

/** Closed/heavy eyelids drawn over a Person's eyes (person at x,y with height h). lid 0 open .. 1 closed. */
export const Lids: React.FC<{ x: number; y: number; h: number; lid: number; skin: string }> = ({ x, y, h, lid, skin }) => {
  if (lid <= 0) return null;
  const s = h / 790, L = clamp(lid);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-17, 17].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-700 - 7 + 7 * L} rx={11} ry={7 * L + 0.5} fill={skin} />
          <path d={`M${ex - 9},${-700 + 2 * L - 1} q9,${3 * L} 18,0`} stroke="#3a2418" strokeWidth={2.5} fill="none" opacity={L} />
        </g>
      ))}
    </g>
  );
};

/** "THE BRAIN USES ~20% OF THE BODY'S ENERGY — REAL" card with a pie slice. */
export const EnergyShare: React.FC<{ x: number; y: number; k: number; f: number }> = ({ x, y, k, f }) => {
  if (k <= 0) return null;
  const a = 2 * Math.PI * 0.2 * clamp(k * 1.4);
  const ex = Math.sin(a) * 70, ey = -Math.cos(a) * 70;
  return (
    <g opacity={clamp(k * 2)} transform={`translate(${x} ${y})`}>
      <rect x={-440} y={-80} width={880} height={160} rx={20} fill="rgba(6,10,18,0.82)" stroke="#5affb0" strokeWidth={2.5} />
      <g transform="translate(-340 0)">
        <circle cx={0} cy={0} r={70} fill="#24324a" />
        <path d={`M0,0 L0,-70 A70,70 0 0 1 ${ex},${ey} Z`} fill="#ffcf5a" opacity={0.85 + 0.15 * Math.sin(f * 0.2)} />
        <text x={0} y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#fff">20%</text>
      </g>
      <text x={60} y={-14} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#fff">THE BRAIN USES ~20%</text>
      <text x={60} y={26} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#fff">OF THE BODY'S ENERGY</text>
      <text x={60} y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={20} letterSpacing={4} fill="#5affb0">REAL SCIENCE</text>
    </g>
  );
};

/** Moon + "SLEEP · RECOVERY" rest icon. */
export const RestIcon: React.FC<{ x: number; y: number; k: number; f: number }> = ({ x, y, k, f }) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={0} r={70} fill="#f2e8c8" />
      <circle cx={30} cy={-20} r={64} fill="#070a12" />
      {[0, 1, 2].map((i) => <text key={i} x={70 + i * 34} y={-40 - i * 30 - ((f * 0.6 + i * 10) % 20)} fontFamily="Montserrat" fontWeight={800} fontSize={30 - i * 4} fill="#cfe0f0" opacity={0.8}>z</text>)}
      <text x={0} y={130} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} letterSpacing={4} fill="#cfe0f0">SLEEP · RECOVERY</text>
    </g>
  );
};
