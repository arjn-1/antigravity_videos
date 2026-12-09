// Ep.24 scale kit. Worlds are drawn in REAL units so a size change is just the person's height changing while
// everything else stays put, and the camera (cam zoom) follows:
//  • Bedroom/desk world: PX = 4 px per centimetre. Floor at FLOOR. A 1.7 m person = 680 px; 5 cm = 20 px.
//    Zoom the camera ×8–×12 onto the desk top for macro shots (vector, so detail holds).
//  • Open field by a city: PXM px per metre (default 18). 1.7 m = 31 px; 30 m = 540 px. Skyline in the distance.
// Also: ShiftFX (subtle transformation ripple + motes — not a superhero glow), HeightTag (live height readout).
import React from "react";
import { rng, clamp } from "../kit/common";

export const PX = 4;            // px per cm in the bedroom world
export const FLOOR = 1700;      // floor line in the bedroom world
export const DESK_X0 = 160, DESK_X1 = 160 + 140 * PX;   // 140 cm desk
export const DESK_TOP = FLOOR - 75 * PX;                // 75 cm high
/** Handy desk-top landmarks (x positions on the desk surface, y = DESK_TOP). */
export const DESK = { cup: 195, mug: 262, drop: 318, eraser: 345, keyboard: 400, phone: 600, top: DESK_TOP };

export const ScaleDefs: React.FC = () => (
  <>
    <linearGradient id="z-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8ddd0" /><stop offset="1" stopColor="#d4c6b4" /></linearGradient>
    <linearGradient id="z-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8703e" /><stop offset="1" stopColor="#7a4a26" /></linearGradient>
    <linearGradient id="z-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b88a5a" /><stop offset="1" stopColor="#8a5e36" /></linearGradient>
    <linearGradient id="z-mug" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d8dee4" /><stop offset="0.4" stopColor="#ffffff" /><stop offset="1" stopColor="#a8b0b8" /></linearGradient>
    <linearGradient id="z-shaft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2c8" stopOpacity={0.55} /><stop offset="1" stopColor="#fff2c8" stopOpacity={0} /></linearGradient>
    <linearGradient id="z-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5e9ad6" /><stop offset="0.7" stopColor="#bcdcf0" /><stop offset="1" stopColor="#f2e8d0" /></linearGradient>
    <linearGradient id="z-sunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2a5a" /><stop offset="0.45" stopColor="#c8567a" /><stop offset="0.75" stopColor="#ff9a4a" /><stop offset="1" stopColor="#ffd88a" /></linearGradient>
    <radialGradient id="z-drop" cx="0.35" cy="0.3" r="0.7"><stop offset="0" stopColor="#ffffff" stopOpacity={0.95} /><stop offset="0.35" stopColor="#cfe8f4" stopOpacity={0.55} /><stop offset="1" stopColor="#7aa8c0" stopOpacity={0.35} /></radialGradient>
    <radialGradient id="z-fx" cx="0.5" cy="0.5" r="0.5"><stop offset="0.6" stopColor="#bfeaff" stopOpacity={0} /><stop offset="0.92" stopColor="#bfeaff" stopOpacity={0.45} /><stop offset="1" stopColor="#ffffff" stopOpacity={0} /></radialGradient>
  </>
);

/** A clear water droplet sitting on a surface: centre x, surface y, radius r (px). */
export const Droplet: React.FC<{ x: number; y: number; r: number; f?: number }> = ({ x, y, r, f = 0 }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r * 1.15} ry={r * 0.16} fill="#000" opacity={0.18} />
    <path d={`M${x - r * 1.1},${y} C${x - r * 1.1},${y - r * 0.95} ${x + r * 1.1},${y - r * 0.95} ${x + r * 1.1},${y} Z`} fill="url(#z-drop)" stroke="#9cc8dc" strokeWidth={Math.max(0.3, r * 0.03)} />
    <ellipse cx={x - r * 0.4} cy={y - r * 0.55} rx={r * 0.22} ry={r * 0.12} fill="#fff" opacity={0.9 + 0.1 * Math.sin(f * 0.1)} />
  </g>
);

/** The bedroom with the desk and its objects, in true scale (PX px per cm). */
export const Bedroom24: React.FC<{ f: number; light?: number }> = ({ f, light = 1 }) => {
  const r = rng(24);
  const T = DESK_TOP;
  return (
    <g>
      <rect x={-1600} y={-1600} width={4200} height={FLOOR + 1600} fill="url(#z-wall)" />
      {/* window + sunlight shaft onto the desk */}
      <rect x={260} y={FLOOR - 230 * PX} width={110 * PX} height={130 * PX} fill="#bfe0f4" stroke="#f4f0e8" strokeWidth={14} />
      <line x1={260 + 55 * PX} y1={FLOOR - 230 * PX} x2={260 + 55 * PX} y2={FLOOR - 100 * PX} stroke="#f4f0e8" strokeWidth={10} />
      <path d={`M260,${FLOOR - 230 * PX} L${260 + 110 * PX},${FLOOR - 230 * PX} L${DESK_X1 + 120},${T} L${DESK_X0 + 40},${T} Z`} fill="url(#z-shaft)" opacity={0.5 * light} />
      {/* bed on the right */}
      <rect x={DESK_X1 + 260} y={FLOOR - 50 * PX} width={200 * PX} height={50 * PX} fill="#3a4a6a" />
      <rect x={DESK_X1 + 260} y={FLOOR - 58 * PX} width={200 * PX} height={14 * PX} rx={20} fill="#e8e4dc" />
      <rect x={DESK_X1 + 260} y={FLOOR - 100 * PX} width={14 * PX} height={100 * PX} fill="#5a3a24" />
      {/* floor */}
      <rect x={-1600} y={FLOOR} width={4200} height={1400} fill="url(#z-floor)" />
      {Array.from({ length: 28 }).map((_, i) => <line key={i} x1={-1600 + i * 160} y1={FLOOR} x2={-1600 + i * 160} y2={FLOOR + 1400} stroke="#7a5030" strokeWidth={2} opacity={0.4} />)}
      {/* desk */}
      <rect x={DESK_X0} y={T} width={DESK_X1 - DESK_X0} height={4 * PX} fill="url(#z-wood)" />
      {Array.from({ length: 30 }).map((_, i) => { const y = T + 0.3 + r() * 3.4 * PX; return <path key={i} d={`M${DESK_X0 + r() * 400},${y} q${30 + r() * 60},${-0.6 + r() * 1.2} ${120 + r() * 160},0`} stroke="#6a3e1e" strokeWidth={0.5} fill="none" opacity={0.6} />; })}
      {/* desk top surface (seen a little from above: thin lighter band) */}
      <rect x={DESK_X0} y={T - 1.2} width={DESK_X1 - DESK_X0} height={1.6} fill="#c88a52" />
      <rect x={DESK_X0 + 10} y={T + 4 * PX} width={5 * PX} height={71 * PX} fill="#6a4020" />
      <rect x={DESK_X1 - 30} y={T + 4 * PX} width={5 * PX} height={71 * PX} fill="#6a4020" />
      {/* keyboard: 44 cm × 2 cm, keys */}
      <rect x={DESK.keyboard} y={T - 2 * PX} width={44 * PX} height={2 * PX} rx={2} fill="#2a2c30" />
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={DESK.keyboard + 3 + i * 7.8} y={T - 2 * PX - 3} width={6.4} height={4} rx={1} fill="#3e4046" />)}
      {/* phone lying flat: 15 cm × 0.8 cm */}
      <rect x={DESK.phone} y={T - 0.8 * PX} width={15 * PX} height={0.8 * PX} rx={1.2} fill="#14161a" />
      <rect x={DESK.phone + 2} y={T - 0.8 * PX} width={15 * PX - 4} height={0.6} fill="#5a7aa8" opacity={0.7} />
      {/* pencil cup with standing pencils (cup 10 cm, pencils 17.5 cm, 0.7 cm thick) */}
      {[-9, -3, 3, 8].map((dx, i) => (
        <g key={i} transform={`rotate(${dx * 0.8} ${DESK.cup + dx} ${T - 2})`}>
          <rect x={DESK.cup + dx - 1.4} y={T - 17.5 * PX} width={2.8} height={17.5 * PX} fill={["#f2c230", "#3a7ad8", "#e84a3a", "#f2c230"][i]} />
          <path d={`M${DESK.cup + dx - 1.4},${T - 17.5 * PX} L${DESK.cup + dx},${T - 19 * PX} L${DESK.cup + dx + 1.4},${T - 17.5 * PX} Z`} fill="#e8c8a0" />
          <path d={`M${DESK.cup + dx - 0.5},${T - 18.6 * PX} L${DESK.cup + dx},${T - 19 * PX} L${DESK.cup + dx + 0.5},${T - 18.6 * PX} Z`} fill="#2a2a2a" />
        </g>
      ))}
      <rect x={DESK.cup - 4 * PX} y={T - 10 * PX} width={8 * PX} height={10 * PX} rx={2} fill="#3a5a4a" />
      {/* coffee mug 9 cm × 8 cm */}
      <rect x={DESK.mug - 4 * PX} y={T - 9 * PX} width={8 * PX} height={9 * PX} rx={3} fill="url(#z-mug)" />
      <path d={`M${DESK.mug + 4 * PX},${T - 7 * PX} c${3 * PX},0 ${3 * PX},${5 * PX} 0,${5 * PX}`} stroke="#c8ced4" strokeWidth={1.6 * PX * 0.5} fill="none" />
      <ellipse cx={DESK.mug} cy={T - 9 * PX} rx={4 * PX} ry={1} fill="#5a3a24" />
      {/* steam */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${DESK.mug - 6 + i * 6},${T - 9 * PX - 2} q${Math.sin(f * 0.05 + i) * 6},-14 0,-28 q${-Math.sin(f * 0.05 + i) * 6},-14 0,-28`} stroke="#fff" strokeWidth={1.2} fill="none" opacity={0.35} />)}
      {/* eraser (climbable): 4 × 1.2 cm */}
      <rect x={DESK.eraser} y={T - 1.2 * PX} width={4 * PX} height={1.2 * PX} rx={1} fill="#f28aa0" />
      <rect x={DESK.eraser} y={T - 1.2 * PX} width={1.6 * PX} height={1.2 * PX} rx={1} fill="#3a6ac8" />
      {/* water droplet (0.5 cm radius) */}
      <Droplet x={DESK.drop} y={T} r={0.5 * PX} f={f} />
    </g>
  );
};

/** Open field next to a modern city, in metres (pxm px per m). Ground at y; city skyline far behind. */
export const OpenField: React.FC<{ f: number; y: number; pxm?: number; sunset?: number; cars?: boolean }> = ({ f, y, pxm = 18, sunset = 0, cars = true }) => {
  const r = rng(7);
  return (
    <g>
      <rect x={-3000} y={-3000} width={7000} height={y + 3000} fill="url(#z-sky)" />
      {sunset > 0 ? <rect x={-3000} y={-3000} width={7000} height={y + 3000} fill="url(#z-sunset)" opacity={clamp(sunset)} /> : null}
      {sunset > 0 ? <circle cx={760} cy={y - 140} r={90} fill="#ffe0a0" opacity={clamp(sunset)} /> : null}
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 700 + f * 0.6) % 3600) - 1300} cy={y - 900 - i * 200} rx={260} ry={60} fill="#fff" opacity={0.7 * (1 - sunset * 0.5)} />)}
      {/* distant skyline (≈ 2 km away → drawn small) */}
      {Array.from({ length: 30 }).map((_, i) => { const w = 30 + r() * 50, h = 80 + r() * 260; const x = -900 + i * 100; return <g key={i}><rect x={x} y={y - 30 - h} width={w} height={h + 30} fill={sunset > 0.5 ? "#3a2a3a" : "#8a9ab0"} opacity={0.85} />{Array.from({ length: Math.floor(h / 22) }).map((_, j) => <rect key={j} x={x + 5} y={y - 20 - h + j * 22} width={w - 10} height={4} fill={sunset > 0.5 ? "#ffcf80" : "#bfd0e0"} opacity={0.6} />)}</g>; })}
      <rect x={-3000} y={y - 30} width={7000} height={34} fill="#6a8a5a" opacity={0.7} />
      {/* ground */}
      <rect x={-3000} y={y} width={7000} height={3000} fill={sunset > 0.5 ? "#4a5a3a" : "#7aa850"} />
      {/* reinforced open area: a big concrete pad */}
      <path d={`M${540 - 60 * pxm},${y} L${540 + 60 * pxm},${y} L${540 + 90 * pxm},${y + 900} L${540 - 90 * pxm},${y + 900} Z`} fill="#b8b4a8" opacity={0.85} />
      {/* nearby trees (12 m), a house (8 m), a road with cars (4.5 m) */}
      {[-1200, -1000, 1500, 1720].map((x, i) => <g key={i}><rect x={x - 0.3 * pxm} y={y - 5 * pxm} width={0.6 * pxm} height={5 * pxm} fill="#4a3424" /><circle cx={x} cy={y - 8 * pxm} r={4 * pxm} fill="#3e7a3a" /></g>)}
      <g transform={`translate(${-700} ${y})`}><rect x={0} y={-6 * pxm} width={10 * pxm} height={6 * pxm} fill="#e8d8c0" /><path d={`M${-0.8 * pxm},${-6 * pxm} L${5 * pxm},${-9 * pxm} L${10.8 * pxm},${-6 * pxm} Z`} fill="#8a3a2a" /></g>
      <rect x={-3000} y={y + 80} width={7000} height={2.5 * 7 * pxm * 0.25} fill="#4a4a50" />
      {cars ? Array.from({ length: 6 }).map((_, i) => { const x = ((i * 420 + f * (2 + i % 2)) % 4400) - 2000; return <g key={i}><rect x={x} y={y + 80} width={4.5 * pxm} height={1.4 * pxm} rx={6} fill={["#c83a3a", "#3a6ac8", "#e8e8e8", "#2a2a2a"][i % 4]} /><circle cx={x + 1 * pxm} cy={y + 80 + 1.4 * pxm} r={0.35 * pxm} fill="#111" /><circle cx={x + 3.5 * pxm} cy={y + 80 + 1.4 * pxm} r={0.35 * pxm} fill="#111" /></g>; }) : null}
    </g>
  );
};

/**
 * Subtle transformation effect around a body (centre x, feet y, current height h): a soft refractive ring sliding
 * along the body plus a few drifting motes. k = intensity 0..1, dir = +1 growing (ring rises), −1 shrinking.
 */
export const ShiftFX: React.FC<{ x: number; y: number; h: number; f: number; k: number; dir?: number }> = ({ x, y, h, f, k, dir = 1 }) => {
  if (k <= 0) return null;
  const u = ((f * 0.08) % 1), ry = dir > 0 ? y - h * u : y - h * (1 - u);
  const R = rng(Math.floor(f / 3) + 5);
  return (
    <g opacity={clamp(k)}>
      <ellipse cx={x} cy={y - h * 0.5} rx={h * 0.42} ry={h * 0.62} fill="url(#z-fx)" />
      <ellipse cx={x} cy={ry} rx={h * 0.26} ry={h * 0.05} fill="none" stroke="#dff4ff" strokeWidth={h * 0.012} opacity={0.8} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={x + (R() - 0.5) * h * 0.7} cy={y - R() * h} r={h * 0.006} fill="#fff" opacity={0.7} />)}
    </g>
  );
};

/** Live height readout tag at a screen position. */
export const HeightTag: React.FC<{ x: number; y: number; cm: number; k?: number }> = ({ x, y, cm, k = 1 }) => {
  if (k <= 0) return null;
  const txt = cm >= 100 ? `${(cm / 100).toFixed(cm >= 1000 ? 0 : 2)} m` : `${cm.toFixed(cm < 10 ? 1 : 0)} cm`;
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y})`}>
      <rect x={-150} y={-44} width={300} height={88} rx={16} fill="rgba(8,12,20,0.72)" stroke="#bfeaff" strokeWidth={2.5} />
      <text x={0} y={-14} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={20} letterSpacing={4} fill="#bfeaff">HEIGHT</text>
      <text x={0} y={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={44} fill="#fff">{txt}</text>
    </g>
  );
};
