// Ep39 strength kit: cinematic sets (gym, test yard, café, training hall, construction site), deformable props
// (a bending steel bar, a crushable paper cup, a bendable door handle, a cracking table, a liftable car with suspension,
// a steel I-beam), HUD overlays, and Style 22 Stick figure (toon.tsx StickFigure) adapted to 1080×1920.
import React from "react";
import { clamp, hash, lerp, sm, W, H } from "./kit";

/* ======================= sets ======================= */
export const Gym: React.FC<{ floor?: number; px?: number }> = ({ floor = 1500, px = 0 }) => (
  <g>
    <defs>
      <linearGradient id="gym-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14171d" /><stop offset="1" stopColor="#23272f" /></linearGradient>
      <radialGradient id="gym-spot" cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#ffe6b8" stopOpacity={0.35} /><stop offset="1" stopColor="#ffe6b8" stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#gym-wall)" />
    <g transform={`translate(${px} 0)`}>
      {/* back wall panels + mirror strip */}
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-200 + i * 220} y={300} width={210} height={floor - 520} fill="#1b1f27" stroke="#0e1015" strokeWidth={6} />)}
      <rect x={-200} y={620} width={1800} height={360} fill="#2c3440" opacity={0.6} />
      <rect x={-200} y={620} width={1800} height={8} fill="#8a96a8" opacity={0.4} />
      {/* dumbbell rack silhouette */}
      <rect x={760} y={floor - 300} width={420} height={18} fill="#3a3f48" />
      {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={780 + i * 64} y={floor - 336} width={14} height={40} rx={4} fill="#0c0d10" /><rect x={810 + i * 64} y={floor - 336} width={14} height={40} rx={4} fill="#0c0d10" /><rect x={790 + i * 64} y={floor - 322} width={30} height={10} fill="#6a707a" /></g>)}
      <rect x={780} y={floor - 282} width={16} height={282} fill="#2a2e36" /><rect x={1150} y={floor - 282} width={16} height={282} fill="#2a2e36" />
      {/* banner */}
      <rect x={60} y={360} width={360} height={150} fill="#b8361e" />
      <text x={240} y={462} textAnchor="middle" fontFamily="Anton" fontSize={78} fill="#f2ede4" letterSpacing={6}>IRON</text>
    </g>
    {[200, 540, 880].map((x, i) => <g key={i}><rect x={x - 90} y={0} width={180} height={24} fill="#dfe6ee" /><path d={`M${x - 90},24 L${x - 320},${floor} L${x + 320},${floor} L${x + 90},24 Z`} fill="url(#gym-spot)" /></g>)}
    <rect y={floor} width={W} height={H - floor} fill="#1a1c21" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={0} y={floor + 30 + i * 60} width={W} height={3} fill="#24272e" />)}
    <rect y={floor} width={W} height={6} fill="#3a3e46" />
  </g>
);
export const Yard: React.FC<{ ground?: number; px?: number }> = ({ ground = 1400, px = 0 }) => (
  <g>
    <defs>
      <linearGradient id="yd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f8fc0" /><stop offset="0.7" stopColor="#c8d8e6" /><stop offset="1" stopColor="#efe4cf" /></linearGradient>
      <linearGradient id="yd-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9a958c" /><stop offset="1" stopColor="#6e6a62" /></linearGradient>
    </defs>
    <rect width={W} height={ground} fill="url(#yd-sky)" />
    <g transform={`translate(${px * 0.4} 0)`}>
      {[[-120, 420], [260, 520], [620, 380], [980, 460]].map(([x, h], i) => <rect key={i} x={x} y={ground - h} width={340} height={h} fill={["#7b8a9a", "#6d7b8b", "#8494a4", "#728090"][i]} />)}
      {/* hangar */}
      <path d={`M120,${ground} V${ground - 380} Q420,${ground - 560} 720,${ground - 380} V${ground} Z`} fill="#5a6470" />
      <rect x={260} y={ground - 300} width={320} height={300} fill="#2e353e" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={260} y={ground - 300 + i * 38} width={320} height={4} fill="#454f5a" />)}
    </g>
    <rect y={ground} width={W} height={H - ground} fill="url(#yd-gr)" />
    <g transform={`translate(${px} 0)`}>
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-200 + i * 220} y={ground + 140} width={120} height={14} fill="#f2c94c" opacity={0.85} />)}
      <text x={540} y={ground + 360} textAnchor="middle" fontFamily="Anton" fontSize={64} fill="#f2ede4" opacity={0.35} letterSpacing={10}>TEST AREA 3</text>
    </g>
  </g>
);
export const CafeSet: React.FC<{ px?: number }> = ({ px = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#2e211a" />
    <g transform={`translate(${px} 0)`}>
      {[80, 620].map((x, i) => (
        <g key={i}>
          <rect x={x} y={260} width={420} height={720} rx={8} fill="#9fc6e4" />
          <rect x={x} y={760} width={420} height={220} fill="#6f8f6a" />
          <rect x={x + 40} y={520} width={120} height={240} fill="#b9c8d6" /><rect x={x + 220} y={460} width={160} height={300} fill="#a8b8c8" />
          <rect x={x} y={260} width={420} height={720} rx={8} fill="none" stroke="#5a3e2c" strokeWidth={18} />
          <path d={`M${x + 210},260 V980 M${x},620 H${x + 420}`} stroke="#5a3e2c" strokeWidth={10} />
        </g>
      ))}
      {[260, 540, 820].map((x, i) => <g key={i}><line x1={x} y1={0} x2={x} y2={150} stroke="#111" strokeWidth={4} /><path d={`M${x - 60},200 Q${x},120 ${x + 60},200 Z`} fill="#c9a24a" /><ellipse cx={x} cy={210} rx={140} ry={90} fill="#ffd38a" opacity={0.12} /></g>)}
    </g>
    <rect y={1040} width={W} height={880} fill="#3b2a20" />
  </g>
);
export const Hall: React.FC<{ floor?: number; tone?: string }> = ({ floor = 1500, tone = "#171b22" }) => (
  <g>
    <rect width={W} height={H} fill={tone} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130} y={0} width={10} height={floor} fill="#20252e" />)}
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={0} y={160 + i * 260} width={W} height={8} fill="#20252e" />)}
    {[180, 540, 900].map((x, i) => <g key={i}><rect x={x - 80} y={60} width={160} height={20} fill="#e6eef6" /><path d={`M${x - 80},80 L${x - 260},${floor} L${x + 260},${floor} L${x + 80},80 Z`} fill="#e6eef6" opacity={0.04} /></g>)}
    <rect y={floor} width={W} height={H - floor} fill="#2a2f38" />
    <rect y={floor} width={W} height={6} fill="#4a5262" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 100 - 40},${floor + 6} l60,0 l-30,40 z`} fill="#f2c94c" opacity={0.0} />)}
  </g>
);
export const Site: React.FC<{ ground?: number; px?: number; f: number }> = ({ ground = 1450, px = 0, f }) => (
  <g>
    <defs><linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8a85c" /><stop offset="1" stopColor="#f6dcb0" /></linearGradient></defs>
    <rect width={W} height={ground} fill="url(#st-sky)" />
    <g transform={`translate(${px * 0.5} 0)`}>
      {/* steel skeleton of a building */}
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={80 + i * 170} y={ground - 1100} width={22} height={1100} fill="#5a5048" />)}
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={80} y={ground - 1100 + i * 200} width={872} height={20} fill="#6a5e54" />)}
      {/* crane */}
      <rect x={880} y={140} width={30} height={ground - 140} fill="#e0a21a" />
      <rect x={300} y={140} width={700} height={24} fill="#e0a21a" />
      <line x1={420} y1={164} x2={420} y2={520 + Math.sin(f * 0.05) * 10} stroke="#333" strokeWidth={4} />
    </g>
    <rect y={ground} width={W} height={H - ground} fill="#8a7a66" />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={hash(i * 3.1) * W} cy={ground + 30 + hash(i * 7.7) * 400} r={3 + hash(i) * 6} fill="#6e604e" />)}
    {/* barrier stripes */}
    <g transform={`translate(${px} 0)`}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-100 + i * 190} y={ground - 60} width={160} height={30} fill={i % 2 ? "#f2f2f2" : "#d43a2a"} />)}</g>
  </g>
);

/* ======================= props ======================= */
// A gym machine with a steel grip bar; `bend` 0..1 sags it into a V at the hands
export const Machine: React.FC<{ x: number; y: number; s?: number; bend: number; grip?: [number, number] }> = ({ x, y, s = 1, bend }) => {
  const sag = 130 * bend;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-1100} width={36} height={1100} fill="#2a2e36" stroke="#0e1015" strokeWidth={5} />
      <rect x={294} y={-1100} width={36} height={1100} fill="#2a2e36" stroke="#0e1015" strokeWidth={5} />
      <rect x={-330} y={-1120} width={660} height={36} fill="#2a2e36" />
      {/* weight stack */}
      <rect x={-90} y={-560} width={180} height={540} fill="#1a1c21" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-84} y={-550 + i * 44} width={168} height={38} fill="#3a3e46" stroke="#111" strokeWidth={3} />)}
      <line x1={0} y1={-1084} x2={0} y2={-560} stroke="#8a929c" strokeWidth={6} />
      {/* the bar */}
      <defs><linearGradient id="bar-chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f8fb" /><stop offset="0.5" stopColor="#8994a0" /><stop offset="1" stopColor="#3a414a" /></linearGradient></defs>
      <path d={`M-300,-760 Q-120,${-760 + sag * 0.2} -40,${-760 + sag} L40,${-760 + sag} Q120,${-760 + sag * 0.2} 300,-760`} fill="none" stroke="#0e1015" strokeWidth={34} strokeLinecap="round" />
      <path d={`M-300,-760 Q-120,${-760 + sag * 0.2} -40,${-760 + sag} L40,${-760 + sag} Q120,${-760 + sag * 0.2} 300,-760`} fill="none" stroke="url(#bar-chrome)" strokeWidth={24} strokeLinecap="round" />
      {bend > 0.05 ? <path d={`M-60,${-760 + sag - 10} l20,-6 M40,${-760 + sag - 10} l20,-6`} stroke="#fff" strokeWidth={4} opacity={0.7} /> : null}
    </g>
  );
};
// Side-view car with separate wheels: lift raises the body; the suspension extends so wheels hang lower relative to the body.
export const LiftCar: React.FC<{ x: number; y: number; s?: number; lift: number; tilt?: number; c?: string; id: string; shake?: number }> = ({ x, y, s = 1, lift, tilt = 0, c = "#2f6fb0", id, shake = 0 }) => {
  const droop = Math.min(26, lift * 0.25);
  const wheel = (wx: number) => (
    <g transform={`translate(${wx} ${-44 + droop})`}>
      <circle r={48} fill="#0b0d10" /><circle r={28} fill="#9aa0a8" /><circle r={9} fill="#2a2e34" />
      {[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-3} y={-26} width={6} height={20} fill="#3a3f46" transform={`rotate(${a})`} />)}
    </g>
  );
  return (
    <g transform={`translate(${x + shake} ${y - lift}) rotate(${tilt}) scale(${s})`}>
      <defs><linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.5} /><stop offset="0.35" stopColor={c} stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.35} /></linearGradient></defs>
      {/* suspension struts */}
      <path d={`M-150,-80 L-150,${-44 + droop} M160,-80 L160,${-44 + droop}`} stroke="#555b63" strokeWidth={10} />
      {wheel(-150)}{wheel(160)}
      <path d="M-250,-60 C-252,-110 -230,-132 -160,-140 L-96,-214 C-64,-240 66,-240 108,-214 L184,-144 C238,-140 256,-116 256,-78 L256,-58 Z" fill={c} />
      <path d="M-250,-60 C-252,-110 -230,-132 -160,-140 L-96,-214 C-64,-240 66,-240 108,-214 L184,-144 C238,-140 256,-116 256,-78 L256,-58 Z" fill={`url(#${id}-b)`} />
      <path d="M-86,-204 C-58,-226 54,-226 96,-206 L160,-146 L-144,-146 Z" fill="#1b2633" />
      <path d="M8,-222 L10,-146" stroke={c} strokeWidth={10} />
      <rect x={-262} y={-74} width={530} height={20} rx={8} fill="#1a1c20" />
      {/* reinforced lifting points */}
      <rect x={-210} y={-56} width={40} height={16} fill="#f2c94c" /><rect x={170} y={-56} width={40} height={16} fill="#f2c94c" />
      <rect x={236} y={-112} width={22} height={18} rx={6} fill="#fff6d8" /><rect x={-256} y={-112} width={16} height={20} rx={5} fill="#ff3b30" />
    </g>
  );
};
// A paper cup that collapses with `crush` 0..1 (and can be held perfectly at 0)
export const PaperCup: React.FC<{ x: number; y: number; s?: number; crush?: number; lid?: boolean; spill?: number }> = ({ x, y, s = 1, crush = 0, lid = true, spill = 0 }) => {
  const k = clamp(crush);
  const wTop = lerp(56, 30, k), wBot = lerp(42, 26, k), h = lerp(150, 110, k);
  const dent = 22 * k;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M${-wTop},${-h} L${wTop},${-h} L${wBot + (k > 0 ? 6 : 0)},0 L${-wBot},0 Z`} fill="#f4efe6" stroke="#2a2018" strokeWidth={4} />
      {k > 0.05 ? <path d={`M${-wTop + 4},${-h * 0.6} l${dent},10 l${-dent * 0.6},14 l${dent},12 M${wTop - 6},${-h * 0.5} l${-dent},8 l${dent * 0.7},16`} stroke="#9a8e7e" strokeWidth={3} fill="none" /> : null}
      <rect x={-wTop - 2} y={-h * 0.62} width={(wTop + 2) * 2} height={h * 0.3} fill="#6b4a32" opacity={0.85} />
      {lid ? <rect x={-wTop - 6} y={-h - 18} width={(wTop + 6) * 2} height={20} rx={6} fill="#3a2a22" transform={`rotate(${k * 24} 0 ${-h})`} /> : null}
      {spill > 0 ? Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={(hash(i) - 0.5) * 140 * spill} cy={-h - 10 - hash(i * 3) * 80 * spill + spill * spill * 160} rx={9} ry={12} fill="#6b4a32" opacity={1 - spill * 0.6} />) : null}
    </g>
  );
};
// Lever door handle that bends down with `bend` 0..1
export const DoorWithHandle: React.FC<{ x: number; y: number; s?: number; bend: number; handleOnly?: boolean }> = ({ x, y, s = 1, bend, handleOnly }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {handleOnly ? null : <><rect x={-300} y={-900} width={600} height={1800} fill="#7a5a3c" stroke="#3a2a1c" strokeWidth={10} />
    <rect x={-240} y={-820} width={480} height={700} fill="#86664a" stroke="#5a3e2a" strokeWidth={6} />
    <rect x={-240} y={60} width={480} height={700} fill="#86664a" stroke="#5a3e2a" strokeWidth={6} /></>}
    <g transform="translate(180 0)">
      {handleOnly ? null : <rect x={-30} y={-70} width={60} height={200} rx={20} fill="#c0c6ce" stroke="#555" strokeWidth={4} />}
      <circle cx={0} cy={0} r={26} fill="#dfe4ea" stroke="#555" strokeWidth={4} />
      <path d={`M0,0 Q${-90},${bend * 30} ${-170},${bend * 150}`} fill="none" stroke="#555" strokeWidth={36} strokeLinecap="round" />
      <path d={`M0,0 Q${-90},${bend * 30} ${-170},${bend * 150}`} fill="none" stroke="#dfe4ea" strokeWidth={26} strokeLinecap="round" />
      {bend > 0.2 ? <path d={`M-70,${bend * 10 - 14} l10,-12 l6,10`} stroke="#fff" strokeWidth={3} fill="none" /> : null}
    </g>
  </g>
);
// Steel I-beam, horizontal, centred at (x,y), length L, with tilt and a little flex
export const IBeam: React.FC<{ x: number; y: number; L: number; tilt?: number; flex?: number; c?: string; h?: number }> = ({ x, y, L, tilt = 0, flex = 0, c = "#7c8794", h = 70 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d={`M${-L / 2},${-h / 2} Q0,${-h / 2 + flex} ${L / 2},${-h / 2} V${h / 2} Q0,${h / 2 + flex} ${-L / 2},${h / 2} Z`} fill={c} stroke="#1c2026" strokeWidth={5} />
    <path d={`M${-L / 2},${-h / 2 + 14} Q0,${-h / 2 + 14 + flex} ${L / 2},${-h / 2 + 14}`} stroke="#3a414a" strokeWidth={5} fill="none" />
    <path d={`M${-L / 2},${h / 2 - 14} Q0,${h / 2 - 14 + flex} ${L / 2},${h / 2 - 14}`} stroke="#3a414a" strokeWidth={5} fill="none" />
    <path d={`M${-L / 2},${-h / 2 + 4} Q0,${-h / 2 + 4 + flex} ${L / 2},${-h / 2 + 4}`} stroke="#dfe6ee" strokeWidth={4} fill="none" opacity={0.7} />
    {Array.from({ length: Math.floor(L / 120) }, (_, i) => <circle key={i} cx={-L / 2 + 60 + i * 120} cy={flex * (1 - Math.pow((-L / 2 + 60 + i * 120) / (L / 2), 2))} r={7} fill="#3a414a" />)}
  </g>
);
// Big steel training weight block
export const SteelWeight: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label = "10 t" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><linearGradient id="sw-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a414a" /><stop offset="0.3" stopColor="#aab4c0" /><stop offset="0.5" stopColor="#e8eef4" /><stop offset="0.7" stopColor="#7c8794" /><stop offset="1" stopColor="#2e343b" /></linearGradient></defs>
    <rect x={-200} y={-260} width={400} height={260} rx={14} fill="url(#sw-g)" stroke="#1c2026" strokeWidth={6} />
    <rect x={-60} y={-330} width={120} height={80} rx={20} fill="none" stroke="#3a414a" strokeWidth={26} />
    <text x={0} y={-100} textAnchor="middle" fontFamily="Anton" fontSize={96} fill="#1c2026" opacity={0.75}>{label}</text>
  </g>
);
export const HardHat: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#f2c21a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-90,0 Q-90,-90 0,-96 Q90,-90 90,0 Z" fill={c} stroke="#1e1a17" strokeWidth={6} /><rect x={-110} y={-8} width={220} height={18} rx={8} fill={c} stroke="#1e1a17" strokeWidth={5} /><path d="M0,-96 V-10" stroke="#1e1a17" strokeWidth={4} opacity={0.4} /></g>
);
export const Dust: React.FC<{ x: number; y: number; t: number; n?: number; spread?: number; c?: string }> = ({ x, y, t, n = 12, spread = 220, c = "#c8bca8" }) => {
  if (t < 0 || t > 40) return null;
  return <g>{Array.from({ length: n }, (_, i) => { const a = Math.PI + hash(i) * Math.PI, r = (spread * t) / 40 * (0.5 + hash(i * 3) * 0.6); return <circle key={i} cx={x + Math.cos(a) * r * 1.6} cy={y + Math.sin(a) * r * 0.3} r={14 + t * 1.2} fill={c} opacity={0.5 * (1 - t / 40)} />; })}</g>;
};

/* ======================= HUD ======================= */
export const StatBar: React.FC<{ x: number; y: number; label: string; value: string; k: number; level: number; c: string }> = ({ x, y, label, value, k, level, c }) => (
  <g opacity={k} transform={`translate(${x + (1 - k) * -60} ${y})`}>
    <rect x={0} y={0} width={900} height={120} rx={20} fill="#0b0e14" opacity={0.78} stroke={c} strokeWidth={3} />
    <text x={34} y={56} fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#f2efe8" letterSpacing={3}>{label}</text>
    <text x={866} y={56} textAnchor="end" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={c}>{value}</text>
    <rect x={34} y={76} width={832} height={18} rx={9} fill="#1f2530" />
    <rect x={34} y={76} width={832 * level * k} height={18} rx={9} fill={c} />
  </g>
);

/* ======================= Style 22 Stick figure ======================= */
export const SK = { ink: "#0b0c10", white: "#f5f3ec", wallLit: "#7b7360", wall: "#14171f", floor: "#22242b", amber: "#e8912a", shirt: "#c8412b" };
export const ik = (ax: number, ay: number, bx: number, by: number, l1: number, l2: number, bendSign: number) => {
  const dx = bx - ax, dy = by - ay; const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01);
  const a = Math.atan2(dy, dx), c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), t = Math.acos(clamp(c, -1, 1)) * bendSign;
  return { x: ax + Math.cos(a + t) * l1, y: ay + Math.sin(a + t) * l1 };
};
// A white round-headed stick figure: hands to (hl, hr), squat 0..1, strain 0..1 (wobble + sweat), shirt colour.
export const Stick: React.FC<{ x: number; floor: number; s?: number; hl: { x: number; y: number }; hr: { x: number; y: number }; squat?: number; strain?: number; glad?: number; shirt?: string; f: number }> = ({ x, floor, s = 1, hl, hr, squat = 0, strain = 0, glad = 0, shirt = SK.shirt, f }) => {
  const sf = Math.floor(f / 2) * 2;
  const wob = strain * Math.sin(sf * 1.3) * 6;
  const hipY = floor - lerp(500, 380, squat), shY = hipY - 250;
  const hip = { x: x + wob, y: hipY }, sh = { x: x + wob, y: shY };
  const head = { x: sh.x, y: shY - 112 };
  const fA = { x: x - 80, y: floor }, fB = { x: x + 90, y: floor };
  const kA = ik(hip.x - 12, hip.y, fA.x, fA.y - 22, 262 * 0.95, 262 * 0.95, 1), kB = ik(hip.x + 12, hip.y, fB.x, fB.y - 22, 262 * 0.95, 262 * 0.95, -1);
  const eA = ik(sh.x - 22, sh.y + 8, hl.x, hl.y, 150, 150, 1), eB = ik(sh.x + 22, sh.y + 8, hr.x, hr.y, 150, 150, -1);
  const st = { fill: "none", stroke: SK.ink, strokeWidth: 11, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const limb = (a: { x: number; y: number }, m: { x: number; y: number }, b: { x: number; y: number }) => `M${a.x},${a.y} L${m.x},${m.y} L${b.x},${b.y}`;
  const blink = sf % 58 < 4;
  return (
    <g transform={`translate(${x} ${floor}) scale(${s}) translate(${-x} ${-floor})`}>
      <ellipse cx={x} cy={floor + 4} rx={170} ry={18} fill="#000" opacity={0.35} />
      <path d={limb({ x: hip.x + 12, y: hip.y }, kB, { x: fB.x, y: fB.y - 22 })} {...st} />
      <path d={limb({ x: hip.x - 12, y: hip.y }, kA, { x: fA.x, y: fA.y - 22 })} {...st} />
      <path d={`M${sh.x - 44},${sh.y - 4} L${sh.x + 44},${sh.y - 4} L${hip.x + 30},${hip.y + 14} L${hip.x - 30},${hip.y + 14} Z`} fill={shirt} stroke={SK.ink} strokeWidth={9} strokeLinejoin="round" />
      <path d={limb({ x: sh.x - 22, y: sh.y + 8 }, eA, hl)} {...st} />
      <path d={limb({ x: sh.x + 22, y: sh.y + 8 }, eB, hr)} {...st} />
      {[fA, fB].map((ft, i) => <path key={i} d={`M${ft.x - 44},${ft.y} Q${ft.x - 44},${ft.y - 28} ${ft.x - 8},${ft.y - 30} L${ft.x + 26},${ft.y - 30} Q${ft.x + 30},${ft.y} ${ft.x + 30},${ft.y} Z`} fill={SK.white} stroke={SK.ink} strokeWidth={9} strokeLinejoin="round" />)}
      <circle cx={hl.x} cy={hl.y} r={19} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
      <circle cx={hr.x} cy={hr.y} r={19} fill={SK.white} stroke={SK.ink} strokeWidth={8} />
      <circle cx={head.x} cy={head.y} r={84} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
      {blink ? <><path d={`M${head.x - 44},${head.y - 6} h22`} {...st} strokeWidth={7} /><path d={`M${head.x + 4},${head.y - 6} h22`} {...st} strokeWidth={7} /></> : <><circle cx={head.x - 30} cy={head.y - 5} r={9} fill={SK.ink} /><circle cx={head.x + 22} cy={head.y - 5} r={9} fill={SK.ink} /></>}
      <path d={`M${head.x - 52},${head.y - 32 + strain * 10} L${head.x - 18},${head.y - 32 - glad * 8 - strain * 4}`} {...st} strokeWidth={6} />
      <path d={`M${head.x + 10},${head.y - 32 - glad * 8 - strain * 4} L${head.x + 44},${head.y - 32 + strain * 10}`} {...st} strokeWidth={6} />
      {strain > 0.3 ? <path d={`M${head.x - 26},${head.y + 40} h52`} {...st} strokeWidth={6} /> : <path d={`M${head.x - 26},${head.y + 34} Q${head.x},${head.y + 40 + glad * 22} ${head.x + 26},${head.y + 34}`} {...st} strokeWidth={6} />}
      {strain > 0.3 ? [0, 1].map((k) => <path key={k} d={`M${head.x + 76 + k * 16},${head.y - 50 + ((sf * 3 + k * 20) % 50)} q8,14 0,22 q-8,-8 0,-22 Z`} fill="#7fd0ff" />) : null}
    </g>
  );
};
export { clamp, hash, lerp, sm };
