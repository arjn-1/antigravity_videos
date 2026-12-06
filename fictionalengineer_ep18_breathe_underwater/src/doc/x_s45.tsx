// Ep.18 S4/S5 helpers: shark, deep-sea organisms, instrument readouts, depth bar, and the
// semi-transparent anatomy model used in the biology visualisation. No SVG filters (render speed).
import React from "react";
import { clamp, rng } from "../kit/common";

/** A large shark (side view, faces right; flip faces left). Realistic proportions, ~1000 px long at s=1. */
export const Shark: React.FC<{ x: number; y: number; s?: number; f?: number; flip?: boolean; op?: number; silhouette?: boolean }> = ({ x, y, s = 1, f = 0, flip, op = 1, silhouette }) => {
  const w = Math.sin(f * 0.12) * 1;
  const tail = Math.sin(f * 0.12) * 40;
  const top = silhouette ? "#0a1a26" : "#5d6e7a";
  const belly = silhouette ? "#0a1a26" : "#c9d3d8";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={op}>
      {/* tail (heterocercal) */}
      <path d={`M-430,${-10 + w * 10} L${-560},${-170 + tail} L${-530},${-10 + tail * 0.4} L${-560},${110 + tail * 0.6} Z`} fill={top} />
      {/* body */}
      <path d={`M500,10 Q470,-60 340,-90 Q120,-130 -150,-90 Q-330,-55 -440,-10 Q-330,40 -150,70 Q120,100 330,70 Q470,50 500,10 Z`} fill={top} />
      {!silhouette ? <path d={`M480,30 Q420,60 330,72 Q120,98 -150,70 Q-320,42 -430,0 Q-300,20 -150,30 Q120,40 330,34 Q440,30 480,30 Z`} fill={belly} /> : null}
      {/* dorsal + pectoral + small fins */}
      <path d="M40,-112 L-60,-300 L-120,-104 Z" fill={top} />
      <path d={`M180,50 L60,${210 + w * 20} L40,60 Z`} fill={top} />
      <path d="M-300,-60 L-340,-120 L-350,-50 Z" fill={top} />
      <path d="M-280,40 L-330,90 L-330,40 Z" fill={top} />
      {!silhouette ? <>
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${290 - i * 22},-40 q-10,40 0,80`} stroke="#3a4a54" strokeWidth={5} fill="none" />)}
        <circle cx={400} cy={-24} r={11} fill="#0b0f12" />
        <circle cx={403} cy={-27} r={3} fill="#cfe" />
        <path d="M430,24 Q400,36 360,30" stroke="#3a4a54" strokeWidth={5} fill="none" />
        <path d="M-150,-90 Q100,-120 330,-88" stroke="#7d8e98" strokeWidth={6} fill="none" opacity={0.5} />
      </> : null}
    </g>
  );
};

/** Glowing jellyfish. */
export const Jelly: React.FC<{ x: number; y: number; s?: number; f?: number; c?: string }> = ({ x, y, s = 1, f = 0, c = "#7ff6ff" }) => {
  const p = Math.sin(f * 0.08);
  return (
    <g transform={`translate(${x} ${y + Math.sin(f * 0.04) * 20}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={140} ry={140} fill={c} opacity={0.08} />
      <path d={`M-70,0 Q-70,-${80 + p * 8} 0,-${86 + p * 8} Q70,-${80 + p * 8} 70,0 Q35,${10 - p * 6} 0,4 Q-35,${10 - p * 6} -70,0 Z`} fill={c} opacity={0.55} />
      <path d={`M-40,-20 Q0,-60 40,-20`} stroke="#fff" strokeOpacity={0.6} strokeWidth={4} fill="none" />
      {Array.from({ length: 7 }).map((_, i) => {
        const xx = -54 + i * 18;
        return <path key={i} d={`M${xx},4 q${10 * Math.sin(f * 0.1 + i)},60 0,120 t${8 * Math.sin(f * 0.1 + i + 1)},120`} stroke={c} strokeOpacity={0.6} strokeWidth={3} fill="none" />;
      })}
    </g>
  );
};

/** Anglerfish-like deep-sea fish with a glowing lure (faces left). */
export const Angler: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => {
  const g = 0.6 + 0.4 * Math.sin(f * 0.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={-150} cy={-120} r={60} fill="#bff8ff" opacity={0.18 * g} />
      <circle cx={-150} cy={-120} r={30} fill="#bff8ff" opacity={0.3 * g} />
      <circle cx={-150} cy={-120} r={11} fill="#effeff" />
      <path d="M-40,-60 Q-80,-150 -140,-122" stroke="#1d2226" strokeWidth={5} fill="none" />
      <path d="M90,0 L160,-50 L160,50 Z" fill="#14181b" />
      <ellipse cx={0} cy={0} rx={110} ry={74} fill="#181d21" />
      <path d="M-100,10 Q-60,50 -10,34" stroke="#0a0c0e" strokeWidth={8} fill="#0a0c0e" />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-96 + i * 12},12 l5,${i % 2 ? 16 : 10} l5,${i % 2 ? -16 : -10}`} fill="#dcd6c8" />)}
      <circle cx={-50} cy={-22} r={9} fill="#9fe" opacity={0.7} />
    </g>
  );
};

/** Instrument panel: depth / temperature / pressure readouts with highlight on the active one. */
export const Readouts: React.FC<{ x: number; y: number; depth: number; temp: number; atm: number; active?: number; k?: number }> = ({ x, y, depth, temp, atm, active = -1, k = 1 }) => {
  if (k <= 0) return null;
  const rows = [["DEPTH", `${Math.round(depth)} m`], ["WATER TEMP", `${temp.toFixed(0)} °C`], ["PRESSURE", `${atm.toFixed(0)} atm`]];
  return (
    <g transform={`translate(${x} ${y})`} opacity={k}>
      <rect x={0} y={0} width={390} height={250} rx={14} fill="rgba(2,10,18,0.72)" stroke="#5fdcff" strokeOpacity={0.6} strokeWidth={2} />
      {rows.map(([a, b], i) => (
        <g key={a} transform={`translate(24 ${54 + i * 72})`}>
          {active === i ? <rect x={-14} y={-38} width={362} height={60} rx={8} fill="#ff6a4a" opacity={0.22} /> : null}
          <text x={0} y={0} fontFamily="Montserrat" fontWeight={700} fontSize={22} letterSpacing={3} fill={active === i ? "#ffb39a" : "#8fd8ee"}>{a}</text>
          <text x={340} y={2} textAnchor="end" fontFamily="'JetBrains Mono'" fontSize={38} fill="#fff">{b}</text>
        </g>
      ))}
    </g>
  );
};

/** Vertical depth bar 0 → 11,000 m with pressure marks; p = fill progress; danger mark at the bottom. */
export const DepthBar: React.FC<{ x: number; y: number; h: number; p: number; k?: number; danger?: number }> = ({ x, y, h, p, k = 1, danger = 0 }) => {
  if (k <= 0) return null;
  // log-ish scale so 10 m … 11,000 m all fit
  const pos = (m: number) => (Math.log10(1 + m) / Math.log10(11001)) * h;
  const marks: [number, string, string][] = [[10, "10 m", "2 atm"], [100, "100 m", "11 atm"], [1000, "1,000 m", "≈100 atm"], [4000, "4,000 m", "≈400 atm"], [11000, "11,000 m", "≈1,100 atm"]];
  return (
    <g transform={`translate(${x} ${y})`} opacity={k}>
      <rect x={-14} y={0} width={28} height={h} rx={14} fill="rgba(255,255,255,0.08)" stroke="#5fdcff" strokeOpacity={0.5} strokeWidth={2} />
      <rect x={-10} y={4} width={20} height={Math.max(0, pos(11000 * p) - 8)} rx={10} fill="#5fdcff" opacity={0.8} />
      {marks.map(([m, a, b]) => (
        <g key={m} transform={`translate(0 ${pos(m)})`} opacity={p * 11000 >= m * 0.8 ? 1 : 0.35}>
          <rect x={-24} y={-2} width={48} height={4} fill="#cfefff" />
          <text x={-40} y={10} textAnchor="end" fontFamily="'JetBrains Mono'" fontSize={28} fill="#fff">{a}</text>
          <text x={40} y={10} fontFamily="'JetBrains Mono'" fontSize={24} fill="#8fd8ee">{b}</text>
        </g>
      ))}
      {danger > 0 ? (
        <g transform={`translate(0 ${pos(11000) + 70})`} opacity={danger}>
          <rect x={-250} y={-40} width={500} height={64} rx={8} fill="#7a0e14" opacity={0.85} />
          <text x={0} y={5} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} letterSpacing={4} fill="#fff">NOT SURVIVABLE</text>
        </g>
      ) : null}
    </g>
  );
};

/** Diagonal current streaks sweeping right; k strength. */
export const CurrentStreaks: React.FC<{ f: number; k: number; seed?: number }> = ({ f, k, seed = 7 }) => {
  if (k <= 0) return null;
  const r = rng(seed);
  return (
    <g opacity={k}>
      {Array.from({ length: 40 }).map((_, i) => {
        const y0 = r() * 2200 - 140, sp = 26 + r() * 30, len = 160 + r() * 260, ph = r() * 1600;
        const x = ((f * sp + ph) % 1800) - 400;
        return <path key={i} d={`M${x},${y0} q${len / 2},${-18} ${len},${-10}`} stroke="#cfefff" strokeWidth={2 + r() * 3} strokeLinecap="round" fill="none" opacity={0.25 + r() * 0.35} />;
      })}
    </g>
  );
};

/**
 * Semi-transparent anatomical model (front view, head/neck/chest) centred at (x,y) = base of the neck.
 * lungs/gills/heart glow 0..1; beat = heartbeat 0..1; flow = water-flow phase (frames); circ = blood circulation 0..1.
 */
export const Anatomy: React.FC<{ x: number; y: number; s?: number; f: number; lungs?: number; gills?: number; beat?: number; flow?: number; circ?: number }> = ({ x, y, s = 1, f, lungs = 0.5, gills = 0.5, beat = 0, flow = 0, circ = 0 }) => {
  const line = "#7fe8ff";
  const r = rng(3);
  // water particles: enter mouth, travel down the throat, exit through the gill slits on both sides
  const water = flow > 0 ? Array.from({ length: 26 }).map((_, i) => {
    const t = ((f * 0.018 + i / 26) % 1);
    const side = i % 2 ? 1 : -1;
    let px, py;
    if (t < 0.35) { const u = t / 0.35; px = (r() - 0.5) * 30 * (1 - u); py = -520 + u * 210; }
    else if (t < 0.55) { const u = (t - 0.35) / 0.2; px = side * u * 40; py = -310 + u * 90; }
    else { const u = (t - 0.55) / 0.45; px = side * (40 + u * 280); py = -220 + u * 40 + Math.sin(u * 6 + i) * 14; }
    return <circle key={i} cx={px} cy={py} r={6 + (i % 3) * 2} fill="#bff4ff" opacity={flow * (t < 0.55 ? 0.9 : 0.9 * (1 - (t - 0.55) / 0.45))} />;
  }) : null;
  const bp = 1 + 0.08 * beat;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* body outline: head, neck, shoulders, torso */}
      <path d="M-40,-160 L-40,-100 Q-300,-80 -360,40 L-380,700 L380,700 L360,40 Q300,-80 40,-100 L40,-160" fill="rgba(127,232,255,0.06)" stroke={line} strokeWidth={4} strokeOpacity={0.7} />
      <ellipse cx={0} cy={-370} rx={160} ry={200} fill="rgba(127,232,255,0.06)" stroke={line} strokeWidth={4} strokeOpacity={0.7} />
      <path d="M-70,-180 Q-60,-240 -40,-170 M70,-180 Q60,-240 40,-170" stroke={line} strokeOpacity={0.5} strokeWidth={3} fill="none" />
      {/* face hints */}
      <ellipse cx={-55} cy={-400} rx={18} ry={10} fill="none" stroke={line} strokeOpacity={0.6} strokeWidth={3} />
      <ellipse cx={55} cy={-400} rx={18} ry={10} fill="none" stroke={line} strokeOpacity={0.6} strokeWidth={3} />
      <path d="M-40,-280 Q0,-262 40,-280" stroke={line} strokeOpacity={0.8} strokeWidth={4} fill="none" />
      {/* throat + trachea + bronchi */}
      <path d="M0,-270 V60 M0,60 Q-60,100 -120,160 M0,60 Q60,100 120,160" stroke="#cfefff" strokeOpacity={0.55} strokeWidth={14} fill="none" strokeLinecap="round" />
      {/* lungs */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M${sd * 30},40 Q${sd * 260},0 ${sd * 290},300 Q${sd * 300},560 ${sd * 170},580 Q${sd * 60},590 ${sd * 40},420 Z`} fill="#ff8aa0" opacity={0.18 + 0.45 * lungs} stroke="#ffb3c1" strokeOpacity={0.4 + 0.5 * lungs} strokeWidth={4} />
          {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${sd * 120},${170 + i * 10} q${sd * (40 + i * 18)},${40 + i * 30} ${sd * (60 + i * 20)},${110 + i * 30}`} stroke="#ffc3cf" strokeOpacity={0.35} strokeWidth={3} fill="none" />)}
        </g>
      ))}
      {/* heart */}
      <g transform={`translate(-50 330) scale(${bp})`}>
        <path d="M0,40 C-80,-10 -60,-90 0,-50 C60,-90 80,-10 0,40 Z" fill="#e8304a" opacity={0.85} />
      </g>
      {/* blood circulation loops */}
      {circ > 0 ? [-1, 1].map((sd) => {
        const d = `M-50,320 Q${sd * 200},250 ${sd * 300},420 Q${sd * 330},620 ${sd * 150},650 Q-50,640 -50,360`;
        return <g key={sd} opacity={circ}>
          <path d={d} stroke="#c81e36" strokeWidth={10} fill="none" opacity={0.5} />
          <path d={d} stroke="#ff4a62" strokeWidth={10} fill="none" strokeDasharray="30 60" strokeDashoffset={-f * 6 * sd} />
        </g>;
      }) : null}
      {circ > 0 ? <g opacity={circ}>
        <path d="M-50,320 Q-30,40 -60,-190" stroke="#ff4a62" strokeWidth={8} fill="none" strokeDasharray="24 48" strokeDashoffset={f * 5} />
        <path d="M-50,320 Q30,40 60,-190" stroke="#ff4a62" strokeWidth={8} fill="none" strokeDasharray="24 48" strokeDashoffset={f * 5} />
      </g> : null}
      {/* hypothetical gills on both sides of the neck: feathery filament fans */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * 52} -215)`}>
          {[0, 1, 2].map((k) => (
            <g key={k} transform={`translate(0 ${k * 32})`}>
              {Array.from({ length: 9 }).map((_, j) => (
                <path key={j} d={`M0,0 q${sd * 30},${-10 + j * 2.5} ${sd * (60 + gills * 40)},${-16 + j * 4}`} stroke="#ff7a8a" strokeOpacity={0.35 + 0.6 * gills} strokeWidth={3} fill="none" />
              ))}
              <path d={`M0,-6 q${sd * 20},6 0,14`} stroke="#ffb3c1" strokeWidth={4} fill="none" />
            </g>
          ))}
          <ellipse cx={sd * 70} cy={30} rx={90} ry={70} fill="#ff7a8a" opacity={0.12 * gills} />
        </g>
      ))}
      {water}
    </g>
  );
};

/** O₂ molecule (two joined spheres) */
export const O2: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#7ff6ff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-12} cy={0} r={16} fill={c} />
    <circle cx={12} cy={0} r={16} fill={c} />
    <circle cx={-17} cy={-5} r={5} fill="#fff" opacity={0.7} />
    <text x={0} y={42} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={20} fill={c}>O₂</text>
  </g>
);

export const fade = (f: number, a: number, b: number, e = 12) => Math.min(clamp((f - a) / e), clamp((b - f) / e));
