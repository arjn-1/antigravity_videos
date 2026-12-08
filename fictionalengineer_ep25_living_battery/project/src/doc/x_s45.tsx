// Ep.25 S4/S5 props: electric eel (spine-built body with the electric organ highlighted), electrocyte stacks with
// ions and nerve firing, a neuron + oscilloscope for real nerve signals, a lab warning monitor, a wet night street
// with puddles and a metal railing.
import React from "react";
import { rng, clamp } from "../kit/common";

export const X45Defs: React.FC = () => (
  <>
    <linearGradient id="x5-river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e3a2a" /><stop offset="0.5" stopColor="#0e2218" /><stop offset="1" stopColor="#050c08" /></linearGradient>
    <linearGradient id="x5-tissue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a0e18" /><stop offset="1" stopColor="#14040a" /></linearGradient>
    <linearGradient id="x5-cell" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c86a7a" /><stop offset="0.5" stopColor="#e8a0a8" /><stop offset="1" stopColor="#b05a6a" /></linearGradient>
    <linearGradient id="x5-street" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0e16" /><stop offset="1" stopColor="#161c26" /></linearGradient>
    <radialGradient id="x5-puddle" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#3a4a66" stopOpacity={0.9} /><stop offset="1" stopColor="#1a2230" stopOpacity={0.6} /></radialGradient>
    <radialGradient id="x5-org" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#9fe8ff" stopOpacity={0.7} /><stop offset="1" stopColor="#3a8aff" stopOpacity={0} /></radialGradient>
  </>
);

/**
 * Electric eel swimming to the left (head at x,y). len = body length px. f animates the swim wave.
 * organ 0..1 brightens the electric organ band (rear ~80% of the body); pulse 0..1 = a discharge moment.
 */
export const Eel: React.FC<{ x: number; y: number; len?: number; f: number; organ?: number; pulse?: number }> = ({ x, y, len = 900, f, organ = 0, pulse = 0 }) => {
  const N = 40;
  const sp = Array.from({ length: N + 1 }).map((_, i) => {
    const u = i / N;
    return { x: x + u * len, y: y + Math.sin(u * 7 - f * 0.18) * (10 + 60 * u), u };
  });
  const rad = (u: number) => len * (u < 0.08 ? 0.035 + u * 0.35 : 0.065 * (1 - u) ** 0.8 + 0.006);
  const top: string[] = [], bot: string[] = [];
  sp.forEach((p, i) => {
    const q = sp[Math.min(N, i + 1)], o = sp[Math.max(0, i - 1)];
    const dx = q.x - o.x, dy = q.y - o.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, r = rad(p.u);
    top.push(`${(p.x + nx * r).toFixed(1)},${(p.y + ny * r).toFixed(1)}`);
    bot.push(`${(p.x - nx * r).toFixed(1)},${(p.y - ny * r).toFixed(1)}`);
  });
  const body = `M${top.join(" L")} L${bot.reverse().join(" L")} Z`;
  const organPts = sp.filter((p) => p.u > 0.18 && p.u < 0.96);
  const od = organPts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${(p.y + rad(p.u) * 0.35).toFixed(1)}`).join("");
  const glow = clamp(organ) * (0.75 + 0.25 * Math.sin(f * 0.4)) + clamp(pulse);
  return (
    <g>
      {pulse > 0 ? <ellipse cx={x + len * 0.55} cy={y} rx={len * 0.8 * (1 + pulse * 0.2)} ry={len * 0.28} fill="url(#x5-org)" opacity={0.5 * clamp(pulse)} style={{ mixBlendMode: "screen" }} /> : null}
      <path d={body} fill="#3a3a26" />
      {/* lighter belly + mottling */}
      <path d={od} stroke="#c8a85a" strokeWidth={len * 0.03} fill="none" opacity={0.35} strokeLinecap="round" />
      {organPts.filter((_, i) => i % 3 === 0).map((p, i) => <ellipse key={i} cx={p.x} cy={p.y - rad(p.u) * 0.3} rx={len * 0.012} ry={len * 0.008} fill="#22241a" />)}
      {glow > 0.02 ? <path d={od} stroke="#8fe0ff" strokeWidth={len * 0.04} fill="none" opacity={0.55 * Math.min(1, glow)} strokeLinecap="round" style={{ mixBlendMode: "screen" }} /> : null}
      {glow > 0.02 ? <path d={od} stroke="#ffffff" strokeWidth={len * 0.008} fill="none" opacity={0.8 * Math.min(1, glow)} strokeLinecap="round" /> : null}
      {/* head: eye + mouth */}
      <circle cx={x + len * 0.03} cy={y - len * 0.012} r={len * 0.006} fill="#0a0a06" />
      <path d={`M${x - len * 0.005},${y + len * 0.012} q${len * 0.03},${len * 0.006} ${len * 0.05},0`} stroke="#14140c" strokeWidth={len * 0.004} fill="none" />
      {/* long anal fin ribbon along the belly */}
      <path d={sp.filter((p) => p.u > 0.2).map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${(p.y + rad(p.u) + 6 + Math.sin(p.u * 30 - f * 0.6) * 4).toFixed(1)}`).join("")} stroke="#5a5a3a" strokeWidth={len * 0.01} fill="none" opacity={0.8} />
    </g>
  );
};

/**
 * A stack of flattened electrocyte-like cells: rows × cols discs in a tissue block centred at (cx,cy).
 * fire: 0..1 wave front (cells light when fire passes their column); charge 0..1 = stored energy (dims cells);
 * f animates ions.
 */
export const ElectrocyteStack: React.FC<{ cx: number; cy: number; w: number; h: number; rows?: number; cols?: number; f: number; fire?: number; charge?: number; ions?: number }> = ({ cx, cy, w, h, rows = 5, cols = 9, f, fire = -1, charge = 1, ions = 1 }) => {
  const cw = w / cols, ch = h / rows;
  const r = rng(45);
  return (
    <g>
      <rect x={cx - w / 2 - 30} y={cy - h / 2 - 30} width={w + 60} height={h + 60} rx={40} fill="url(#x5-tissue)" />
      {Array.from({ length: rows }).map((_, i) => Array.from({ length: cols }).map((__, j) => {
        const x = cx - w / 2 + j * cw + cw / 2, y = cy - h / 2 + i * ch + ch / 2;
        const lit = fire >= 0 ? clamp(1 - Math.abs(fire * (cols + 2) - 1 - j) / 1.5) : 0;
        return (
          <g key={`${i}-${j}`}>
            <rect x={x - cw * 0.18} y={y - ch * 0.42} width={cw * 0.36} height={ch * 0.84} rx={cw * 0.12} fill="url(#x5-cell)" opacity={0.35 + 0.65 * clamp(charge)} />
            {/* membrane faces: + on one side, − on the other */}
            <line x1={x - cw * 0.2} y1={y - ch * 0.4} x2={x - cw * 0.2} y2={y + ch * 0.4} stroke="#ffd0d8" strokeWidth={2} opacity={0.6} />
            <line x1={x + cw * 0.2} y1={y - ch * 0.4} x2={x + cw * 0.2} y2={y + ch * 0.4} stroke="#ffd0d8" strokeWidth={2} opacity={0.6} />
            {lit > 0.01 ? <rect x={x - cw * 0.22} y={y - ch * 0.45} width={cw * 0.44} height={ch * 0.9} rx={cw * 0.14} fill="#9fe8ff" opacity={0.75 * lit * (0.3 + 0.7 * charge)} style={{ mixBlendMode: "screen" }} /> : null}
          </g>
        );
      }))}
      {/* ions drifting across membranes */}
      {ions > 0 ? Array.from({ length: 34 }).map((_, i) => {
        const row = Math.floor(r() * rows), col = Math.floor(r() * cols);
        const x0 = cx - w / 2 + col * cw + cw * 0.5, y0 = cy - h / 2 + row * ch + ch * (0.2 + r() * 0.6);
        const u = ((f * (0.012 + r() * 0.01) + r()) % 1), pos = r() < 0.5;
        const x = x0 - cw * 0.45 + u * cw * 0.9;
        return (
          <g key={i} opacity={ions * Math.sin(Math.PI * u)}>
            <circle cx={x} cy={y0} r={11} fill={pos ? "#ffd23f" : "#7fd0ff"} />
            <text x={x} y={y0 + 6} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={16} fill="#1a1a1a">{pos ? "+" : "−"}</text>
          </g>
        );
      }) : null}
    </g>
  );
};

/** Oscilloscope trace box (x,y top-left, w,h). spikes: list of local times (frames) of action potentials; f = now. */
export const Scope: React.FC<{ x: number; y: number; w: number; h: number; f: number; spikes: number[]; amp?: number; c?: string; label?: string; window?: number }> = ({ x, y, w, h, f, spikes, amp = 0.6, c = "#7fffa0", label, window: win = 90 }) => {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const t = f - win + (i / 120) * win;
    let v = Math.sin(t * 0.7) * 0.02;
    spikes.forEach((s) => { const d = t - s; if (d > 0 && d < 6) v += d < 2 ? d / 2 : d < 3.5 ? 1 - (d - 2) * 0.9 : -0.25 * (1 - (d - 3.5) / 2.5); });
    pts.push(`${(x + (i / 120) * w).toFixed(1)},${(y + h * 0.6 - v * h * amp).toFixed(1)}`);
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="rgba(4,12,10,0.85)" stroke="#2a5a4a" strokeWidth={3} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={x + (i * w) / 6} y1={y} x2={x + (i * w) / 6} y2={y + h} stroke="#1a3a2e" strokeWidth={1.5} />)}
      <polyline points={pts.join(" ")} stroke={c} strokeWidth={4} fill="none" />
      {label ? <text x={x + 20} y={y + 36} fontFamily="Montserrat" fontWeight={700} fontSize={22} letterSpacing={2} fill={c}>{label}</text> : null}
    </g>
  );
};

/** A neuron: soma at (x,y), axon running to (x2,y2); blips = list of 0..1 positions of signals travelling along. */
export const Neuron: React.FC<{ x: number; y: number; x2: number; y2: number; blips: number[] }> = ({ x, y, x2, y2, blips }) => {
  const mx = (x + x2) / 2, my = (y + y2) / 2 - 80;
  const at = (t: number) => ({ x: (1 - t) * (1 - t) * x + 2 * (1 - t) * t * mx + t * t * x2, y: (1 - t) * (1 - t) * y + 2 * (1 - t) * t * my + t * t * y2 });
  return (
    <g>
      {Array.from({ length: 7 }).map((_, i) => { const a = (i / 7) * Math.PI * 2 + 0.4; return <path key={i} d={`M${x},${y} q${Math.cos(a) * 60},${Math.sin(a) * 60 - 20} ${Math.cos(a) * 130},${Math.sin(a) * 120}`} stroke="#b8c8a0" strokeWidth={8} fill="none" strokeLinecap="round" />; })}
      <path d={`M${x},${y} Q${mx},${my} ${x2},${y2}`} stroke="#b8c8a0" strokeWidth={12} fill="none" />
      {Array.from({ length: 8 }).map((_, i) => { const p = at(0.12 + i * 0.1); return <ellipse key={i} cx={p.x} cy={p.y} rx={26} ry={16} fill="#e8e0c8" opacity={0.6} />; })}
      <circle cx={x} cy={y} r={54} fill="#d8c8a0" /><circle cx={x} cy={y} r={20} fill="#8a6a4a" />
      {blips.map((b, i) => { if (b < 0 || b > 1) return null; const p = at(b); return <g key={i}><circle cx={p.x} cy={p.y} r={26} fill="#7fffa0" opacity={0.3} /><circle cx={p.x} cy={p.y} r={10} fill="#e8ffe8" /></g>; })}
    </g>
  );
};

/** Lab warning monitor centred at (cx,cy). f animates; flash blinks the header. */
export const WarnMonitor: React.FC<{ cx: number; cy: number; f: number; level: number }> = ({ cx, cy, f, level }) => {
  const blink = Math.sin(f * 0.45) > 0;
  const pts: string[] = [];
  for (let i = 0; i <= 100; i++) {
    const t = f * 2 + i * 3; const beat = t % 34;
    const v = beat < 3 ? beat * 0.3 : beat < 5 ? 1.2 - (beat - 3) * 1.1 : beat < 7 ? -0.4 + (beat - 5) * 0.2 : 0;
    pts.push(`${(cx - 360 + i * 7.2).toFixed(1)},${(cy + 40 - v * 70).toFixed(1)}`);
  }
  return (
    <g>
      <rect x={cx - 420} y={cy - 300} width={840} height={600} rx={30} fill="#0a0e14" stroke="#3a4250" strokeWidth={10} />
      <rect x={cx - 390} y={cy - 270} width={780} height={110} rx={12} fill={blink ? "#c8261e" : "#5a1410"} />
      <text x={cx} y={cy - 228} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={36} fill="#fff">⚠ BIOLOGICAL STRESS</text>
      <text x={cx} y={cy - 186} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={24} letterSpacing={3} fill="#ffd8d0">DISCHARGE LIMIT EXCEEDED</text>
      <polyline points={pts.join(" ")} stroke="#ff6a5a" strokeWidth={5} fill="none" />
      <text x={cx - 370} y={cy + 170} fontFamily="Montserrat" fontWeight={700} fontSize={24} fill="#8a96a8">HEART RATE</text>
      <text x={cx - 370} y={cy + 230} fontFamily="Montserrat" fontWeight={800} fontSize={54} fill="#ff6a5a">{Math.round(118 + 20 * level)} BPM</text>
      <text x={cx + 60} y={cy + 170} fontFamily="Montserrat" fontWeight={700} fontSize={24} fill="#8a96a8">STORED ENERGY</text>
      <rect x={cx + 60} y={cy + 190} width={300} height={44} rx={8} fill="#1a1e26" />
      <rect x={cx + 60} y={cy + 190} width={300 * 0.06} height={44} rx={8} fill="#ff4a3a" />
      <text x={cx + 210} y={cy + 222} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={28} fill="#fff">6%</text>
    </g>
  );
};

/** Wet night street: wall, kerb, a metal railing, reflective ground and puddles (positions exported). */
export const PUDDLES = [{ x: 300, y: 1690, rx: 200, ry: 34 }, { x: 640, y: 1760, rx: 240, ry: 40 }, { x: 900, y: 1660, rx: 160, ry: 26 }];
export const RAIL = { x0: 620, x1: 1200, y: 1340, base: 1600 };
export const WetStreet: React.FC<{ f: number; glow?: number }> = ({ f, glow = 0 }) => {
  const r = rng(12);
  return (
    <g>
      <rect x={-600} y={-600} width={2300} height={3200} fill="url(#x5-street)" />
      {/* building wall with windows */}
      <rect x={-300} y={200} width={760} height={1400} fill="#141822" />
      {Array.from({ length: 18 }).map((_, i) => <rect key={i} x={-260 + (i % 6) * 120} y={260 + Math.floor(i / 6) * 200} width={60} height={100} fill="#ffcf80" opacity={r() < 0.4 ? 0.35 : 0.05} />)}
      {/* street lamp */}
      <rect x={520} y={500} width={10} height={1100} fill="#2a2e36" />
      <circle cx={525} cy={500} r={180} fill="#ffd9a0" opacity={0.08} />
      <circle cx={525} cy={500} r={14} fill="#fff0d0" />
      {/* ground */}
      <rect x={-600} y={1600} width={2300} height={1400} fill="#10141c" />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-200 + i * 160} y1={1600} x2={-600 + i * 260} y2={2000} stroke="#1a2030" strokeWidth={3} />)}
      {PUDDLES.map((p, i) => <g key={i}><ellipse cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} fill="url(#x5-puddle)" /><ellipse cx={p.x - p.rx * 0.2} cy={p.y - p.ry * 0.1} rx={p.rx * 0.3} ry={p.ry * 0.2} fill="#ffd9a0" opacity={0.12} />{[0, 1].map((k) => { const u = ((f * 0.04 + k * 0.5 + i * 0.3) % 1); return <ellipse key={k} cx={p.x + (k - 0.5) * p.rx * 0.6} cy={p.y} rx={10 + u * 40} ry={(10 + u * 40) * 0.2} fill="none" stroke="#9fb8d8" strokeWidth={1.5} opacity={0.6 * (1 - u)} />; })}</g>)}
      {/* metal railing */}
      <rect x={RAIL.x0} y={RAIL.y} width={RAIL.x1 - RAIL.x0} height={12} rx={6} fill="#9aa6b2" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={RAIL.x0 + 20 + i * 100} y={RAIL.y} width={10} height={RAIL.base - RAIL.y} fill="#7a8692" />)}
      {glow > 0 ? <rect x={RAIL.x0} y={RAIL.y - 4} width={RAIL.x1 - RAIL.x0} height={20} fill="#9fe8ff" opacity={0.5 * clamp(glow)} style={{ mixBlendMode: "screen" }} /> : null}
    </g>
  );
};
