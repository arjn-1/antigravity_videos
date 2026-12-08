// Ep.25 S2/S3 props: terminal block with two contacts, handheld emergency light, lab demo apparatus with a circuit
// trace and display, a dark stairwell, plus a helper for the Person right-hand position.
import React from "react";
import { clamp, rng } from "../kit/common";

/** World position of a Person's RIGHT hand (mirrors people.tsx Arm maths). walk = same walk phase passed to Person. */
export const rightHand = (x: number, y: number, h: number, aR = 8, eR = 8, flip = false, walk?: number) => {
  const s = h / 790, sw = walk === undefined ? 0 : Math.sin(walk);
  const bob = walk === undefined ? 0 : Math.abs(Math.cos(walk)) * 6;
  const a1 = ((aR - sw * 16) * Math.PI) / 180, a2 = a1 + (eR * Math.PI) / 180;
  const ex = 70 + Math.sin(a1) * 135, ey = -596 + Math.cos(a1) * 135;
  const hx = ex + Math.sin(a2) * 125, hy = ey + Math.cos(a2) * 125;
  return { x: x + (flip ? -hx : hx) * s, y: y - bob * s + hy * s };
};

/** Soft light pool (screen blend) — reflections of arc/LED light on nearby surfaces and faces. */
export const Pool: React.FC<{ x: number; y: number; rx: number; ry?: number; c?: string; k: number }> = ({ x, y, rx, ry, c = "#6ac0ff", k }) =>
  k > 0.01 ? <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={c === "#6ac0ff" ? "url(#x23-poolB)" : "url(#x23-poolW)"} opacity={0.6 * clamp(k)} style={{ mixBlendMode: "screen" }} /> : null;

/** Wrist position that puts fingertip `i` of a BigHand (scale s, rotation rot) exactly on target (tx,ty). */
export const wristFor = (handTips: (x: number, y: number, s?: number, rot?: number, spread?: number) => { tips: [number, number][] }, i: number, tx: number, ty: number, s: number, rot: number, spread = 0.15) => {
  const t = handTips(0, 0, s, rot, spread).tips[i];
  return { x: tx - t[0], y: ty - t[1] };
};

/** Terminal block: two brass screw contacts A (left) and B (right) with a small gap. Returns geometry via TB(). */
export const TB = (x: number, y: number, s = 1) => ({ a: { x: x - 70 * s, y: y - 40 * s }, b: { x: x + 70 * s, y: y - 40 * s } });
export const TerminalBlock: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-30} width={300} height={60} rx={8} fill="#2a2e36" />
    <rect x={-150} y={-30} width={300} height={10} rx={4} fill="#3a3f4a" />
    {[-70, 70].map((cx, i) => (
      <g key={i}>
        <rect x={cx - 34} y={-58} width={68} height={30} rx={4} fill="#a87a2a" />
        <circle cx={cx} cy={-40} r={18} fill="#d8b060" />
        <line x1={cx - 10} y1={-40} x2={cx + 10} y2={-40} stroke="#6a4a1a" strokeWidth={4} />
      </g>
    ))}
    <text x={0} y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={22} letterSpacing={3} fill="#7a8698">INSULATED TEST CONTACTS</text>
    {glow > 0 ? <ellipse cx={0} cy={-40} rx={200} ry={90} fill="url(#x23-poolB)" opacity={glow} style={{ mixBlendMode: "screen" }} /> : null}
  </g>
);

/** Handheld emergency light (small box lantern with two metal grip contacts). on 0..1. Beam to the right/down. */
export const HandLight: React.FC<{ x: number; y: number; on: number; s?: number; ang?: number }> = ({ x, y, on, s = 1, ang = 15 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0.02 ? (
      <g transform={`rotate(${ang})`} opacity={clamp(on)} style={{ mixBlendMode: "screen" }}>
        <path d="M30,-10 L700,-220 L700,220 L30,10 Z" fill="url(#x23-beam)" />
      </g>
    ) : null}
    <rect x={-30} y={-26} width={60} height={46} rx={8} fill="#e8a82a" />
    <rect x={-20} y={-56} width={40} height={32} rx={4} fill="#3a3a3a" />
    <rect x={-34} y={-8} width={10} height={20} fill="#c8c8d0" /><rect x={24} y={-8} width={10} height={20} fill="#c8c8d0" />
    <circle cx={30} cy={0} r={13} fill={on > 0.1 ? "#fff6dc" : "#6a6a60"} />
    {on > 0.1 ? <circle cx={30} cy={0} r={40} fill="url(#e-led)" opacity={clamp(on)} /> : null}
  </g>
);

export const X23Defs: React.FC = () => (
  <>
    <linearGradient id="x23-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff4d8" stopOpacity={0.55} /><stop offset="1" stopColor="#fff4d8" stopOpacity={0} /></linearGradient>
    <radialGradient id="x23-poolB" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#7fd0ff" stopOpacity={0.6} /><stop offset="1" stopColor="#3a8aff" stopOpacity={0} /></radialGradient>
    <radialGradient id="x23-poolW" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe8b8" stopOpacity={0.6} /><stop offset="1" stopColor="#ffcf80" stopOpacity={0} /></radialGradient>
    <linearGradient id="x23-lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1018" /><stop offset="1" stopColor="#121a26" /></linearGradient>
  </>
);

/** Concrete stairwell during a blackout (draws a big area). */
export const Stairwell: React.FC<{ f: number; scroll?: number }> = ({ f, scroll = 0 }) => {
  const r = rng(4);
  return (
    <g>
      <rect x={-1200} y={-1200} width={3500} height={4400} fill="#181a1e" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-600 + ((i * 260 - scroll) % 2600 + 2600) % 2600 - 600} y={300 + r() * 40} width={4} height={1400} fill="#202328" />)}
      {/* steps rising to the right */}
      {Array.from({ length: 22 }).map((_, i) => { const x = -400 + i * 90 - (scroll % 90), y = 1700 - i * 0; return <g key={`s${i}`}><rect x={x} y={y} width={90} height={300} fill={i % 2 ? "#24272c" : "#212428"} /><rect x={x} y={y} width={90} height={6} fill="#33363c" /></g>; })}
      <rect x={-1200} y={1690} width={3500} height={10} fill="#2a2d33" />
      {/* hand rail + exit sign (unlit) */}
      <path d={`M-400,1100 L1500,1100`} stroke="#3a3e46" strokeWidth={10} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={`p${i}`} x={-300 + i * 240 - (scroll * 1.0) % 240} y={1100} width={8} height={590} fill="#30343a" />)}
      <rect x={760} y={560} width={180} height={70} rx={6} fill="#1e3a26" opacity={0.6} />
      <text x={850} y={608} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} fill="#2a5a36">EXIT</text>
      {Array.from({ length: 30 }).map((_, i) => <circle key={`d${i}`} cx={(r() * 1400 + f * 0.3) % 1300 - 100} cy={300 + r() * 1300} r={1.5 + r() * 2} fill="#c8c0b0" opacity={0.15} />)}
    </g>
  );
};

/**
 * Isolated lab demo apparatus: input electrode plate (left), a zig-zag circuit trace, and a display (right).
 * pulse = position of the travelling pulse along the trace 0..1 (or <0 none); disp = display on 0..1.
 */
export const TRACE: [number, number][] = [[230, 1150], [330, 1150], [330, 950], [520, 950], [520, 1180], [700, 1180], [700, 900], [800, 900]];
const traceLen = () => TRACE.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - TRACE[i][0], p[1] - TRACE[i][1]), 0);
export const tracePoint = (u: number): [number, number] => {
  let d = clamp(u) * traceLen();
  for (let i = 1; i < TRACE.length; i++) {
    const L = Math.hypot(TRACE[i][0] - TRACE[i - 1][0], TRACE[i][1] - TRACE[i - 1][1]);
    if (d <= L) { const t = d / L; return [TRACE[i - 1][0] + (TRACE[i][0] - TRACE[i - 1][0]) * t, TRACE[i - 1][1] + (TRACE[i][1] - TRACE[i - 1][1]) * t]; }
    d -= L;
  }
  return TRACE[TRACE.length - 1];
};
export const Apparatus: React.FC<{ f: number; pulse: number; disp: number }> = ({ f, pulse, disp }) => {
  const d = TRACE.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join("");
  const trail = pulse >= 0 ? Array.from({ length: 10 }).map((_, i) => tracePoint(pulse - i * 0.012)) : [];
  return (
    <g>
      <rect x={-800} y={-800} width={2700} height={3600} fill="url(#x23-lab)" />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={-200 + i * 60} y1={0} x2={-200 + i * 60} y2={1920} stroke="#16202c" strokeWidth={2} />)}
      {/* bench */}
      <rect x={-200} y={1260} width={1500} height={40} fill="#2a3038" />
      <rect x={-200} y={1300} width={1500} height={700} fill="#141a22" />
      {/* board */}
      <rect x={140} y={820} width={800} height={440} rx={12} fill="#0e2a22" stroke="#2a4a3e" strokeWidth={6} />
      <text x={540} y={860} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={22} letterSpacing={4} fill="#6a9a8a">ISOLATED DEMO APPARATUS</text>
      <path d={d} stroke="#c8962a" strokeWidth={10} fill="none" strokeLinejoin="round" />
      <path d={d} stroke="#ffd87a" strokeWidth={3} fill="none" opacity={0.5} />
      {/* input electrode plate */}
      <rect x={170} y={1110} width={80} height={80} rx={6} fill="url(#e-metal)" stroke="#5a6470" strokeWidth={3} />
      <text x={210} y={1235} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={18} fill="#8ab0a0">INPUT</text>
      {/* display */}
      <rect x={760} y={700} width={300} height={200} rx={10} fill="#0a0e14" stroke="#3a4a5a" strokeWidth={5} />
      {disp > 0 ? (
        <g opacity={clamp(disp)}>
          <rect x={770} y={710} width={280} height={180} rx={6} fill="#0e2a3a" />
          <path d={`M780,820 L840,820 L855,${820 - 70 * disp} L870,860 L885,800 L900,820 L1040,820`} stroke="#7fe8ff" strokeWidth={4} fill="none" />
          <text x={910} y={760} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#dff8ff">PULSE RECEIVED</text>
          <ellipse cx={910} cy={800} rx={260} ry={180} fill="#5ac8ff" opacity={0.12} style={{ mixBlendMode: "screen" }} />
        </g>
      ) : <text x={910} y={810} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={22} fill="#3a4a5a">WAITING…</text>}
      {trail.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={(10 - i) * 1.6} fill={i === 0 ? "#ffffff" : "#8fd8ff"} opacity={(1 - i / 10) * 0.9} />)}
      {pulse >= 0 && pulse <= 1 ? <circle cx={trail[0][0]} cy={trail[0][1]} r={60} fill="url(#e-glow)" opacity={0.8} /> : null}
      <circle cx={-100 + (f * 2) % 50} cy={-100} r={1} fill="none" />
    </g>
  );
};
