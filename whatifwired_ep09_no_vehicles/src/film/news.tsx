// 71 Newsreel: sepia 1940s reportage — handheld punch-ins, flicker, scratches, slammed headline banners.
import React from "react";
import { AbsoluteFill } from "remotion";
import { H, W, lerp, outCubic, ramp, rnd } from "./common";

export const NR = { black: "#0a0806", dark: "#1c1712", mid: "#4a4036", stone: "#8d8780", light: "#c9c0b0", paper: "#efe9dc", cream: "#f4eee1", ink: "#16130f" };

const Damage: React.FC<{ f: number; grain?: number; scratch?: number; fleck?: number; tone?: string }> = ({ f, grain = 0.6, scratch = 11, fleck = 16, tone = "#f4eee1" }) => {
  const n = Math.floor(f / 2);
  return (
    <>
      <filter id="nr-grain" filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
        <feTurbulence type="fractalNoise" baseFrequency={0.82} numOctaves={2} seed={(n % 23) + 1} />
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 -0.55" />
      </filter>
      <rect width={W} height={H} filter="url(#nr-grain)" opacity={grain} style={{ mixBlendMode: "overlay" }} />
      {Array.from({ length: scratch }, (_, i) => {
        const x = rnd(n * 3 + i * 7.3) * W;
        if (rnd(n * 5 + i) <= 0.4) return null;
        return <line key={i} x1={x} x2={x + (rnd(i + n) - 0.5) * 18} y1={rnd(n + i * 2) * 300 - 100} y2={H - rnd(n + i * 4) * 300 + 100} stroke={i % 3 ? tone : "#000"} strokeWidth={0.8 + rnd(i + n * 2) * 2.2} opacity={0.25 + rnd(i * 9 + n) * 0.4} />;
      })}
      {Array.from({ length: fleck }, (_, i) => {
        const r = 1 + rnd(n + i * 8) * 6;
        return <ellipse key={i} cx={rnd(n * 11 + i * 3.1) * W} cy={rnd(n * 13 + i * 5.7) * H} rx={r} ry={r * (0.4 + rnd(i) * 0.9)} fill={i % 4 === 0 ? "#000" : tone} opacity={0.8} />;
      })}
      <path d={`M${rnd(n + 77) * W},${rnd(n + 78) * 500 + 200} q${(rnd(n) - 0.5) * 240},${80 + rnd(n + 2) * 100} ${(rnd(n + 3) - 0.5) * 160},${200 + rnd(n + 4) * 200}`} fill="none" stroke="#14110d" strokeWidth={3} />
    </>
  );
};

/**
 * A newsreel shot. `world` is drawn in sepia (draw it with NR colours), inside a jittering
 * punch-in camera (zoom sc centred on cx,cy). `hero` is drawn with the SAME camera but kept
 * in full colour (YOU are the only colour in a sepia world). `over` sits above (headlines).
 */
export const NewsFrame: React.FC<{ f: number; age?: number; sc?: number; cx?: number; cy?: number; world: React.ReactNode; hero?: React.ReactNode; over?: React.ReactNode; dark?: number; still?: boolean }> = ({ f, age = 0, sc = 1, cx = 540, cy = 860, world, hero, over, dark = 0, still }) => {
  const n = Math.floor(f / 2);
  const hx = still ? 0 : (rnd(n + 1) - 0.5) * 10 + Math.sin(f * 0.21) * 3;
  const hy = still ? 0 : (rnd(n + 5) - 0.5) * 10 + Math.cos(f * 0.17) * 3;
  const z = sc * (1 + age * 0.0014);
  const cam = `translate(${540 + hx} ${860 + hy}) scale(${z}) translate(${-cx} ${-cy})`;
  const lum = 0.04 + rnd(n + 9) * 0.1;
  return (
    <AbsoluteFill style={{ background: NR.black }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="nr-vig" cx="50%" cy="46%" r="72%"><stop offset="58%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.85} /></radialGradient>
          <radialGradient id="nr-flash" cx="42%" cy="32%" r="62%"><stop offset="0" stopColor="#fff" stopOpacity={0.3} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
          <filter id="nr-rough" filterUnits="userSpaceOnUse" x={-400} y={-400} width={W + 800} height={H + 800}>
            <feTurbulence type="fractalNoise" baseFrequency={0.14} numOctaves={2} seed={(n % 5) + 2} result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale={3} />
          </filter>
        </defs>
        <g transform={cam} filter="url(#nr-rough)">{world}</g>
        <rect width={W} height={H} fill="url(#nr-flash)" />
        <rect width={W} height={H} fill="#b89b6a" opacity={0.24} style={{ mixBlendMode: "multiply" }} />
        {dark > 0 ? <rect width={W} height={H} fill="#000" opacity={dark} /> : null}
        {hero ? <g transform={cam}>{hero}</g> : null}
        {over}
        <rect width={W} height={H} fill="#000" opacity={lum} />
        <rect width={W} height={H} fill="url(#nr-vig)" />
        <Damage f={f} />
      </svg>
    </AbsoluteFill>
  );
};

// A slanted headline banner that slams in from the left (age = frames since shot start).
export const Headline: React.FC<{ age: number; text: string; y?: number; size?: number; delay?: number; tilt?: number; fill?: string; ink?: string }> = ({ age, text, y = 470, size = 104, delay = 2, tilt = -3, fill = NR.black, ink = NR.cream }) => {
  const k = outCubic(ramp(age, delay, delay + 7));
  if (k <= 0) return null;
  const h = size * 1.45;
  return (
    <g transform={`translate(${(1 - k) * -1300} 0) rotate(${tilt} 540 ${y})`}>
      <rect x={-60} y={y - h / 2} width={1200} height={h} fill={fill} />
      <rect x={-60} y={y - h / 2} width={1200} height={9} fill={ink} />
      <rect x={-60} y={y + h / 2 - 9} width={1200} height={9} fill={ink} />
      <text x={540} y={y + size * 0.36} textAnchor="middle" fontFamily="Anton" fontSize={size} letterSpacing={2} fill={ink}>{text}</text>
    </g>
  );
};

// A newspaper that spins in to the centre (the classic newsreel insert).
export const SpinPaper: React.FC<{ age: number; title: string; sub?: string; y?: number; s?: number; kicker?: string }> = ({ age, title, sub = "", y = 820, s = 1, kicker = "THE DAILY WIRE" }) => {
  const k = outCubic(ramp(age, 0, 14));
  if (k <= 0) return null;
  const rot = (1 - k) * 900 - 4;
  const lines = Array.from({ length: 24 }, (_, i) => ({ x: 26 + (i % 3) * 198, y: 360 + Math.floor(i / 3) * 40, w: 150 + rnd(i) * 30 }));
  const big = title.length > 9 ? Math.min(118, 1100 / title.length) : 150;
  return (
    <g transform={`translate(540 ${y}) rotate(${rot}) scale(${k * s})`}>
      <g transform="translate(-320 -400)">
        <rect x={10} y={14} width={640} height={800} fill="#000" opacity={0.5} />
        <rect width={640} height={800} fill="#dcd6c8" />
        <rect x={24} y={24} width={592} height={10} fill={NR.ink} />
        <text x={320} y={68} textAnchor="middle" fontFamily="Gloock" fontSize={34} fill={NR.ink}>{kicker}</text>
        <rect x={24} y={84} width={592} height={4} fill={NR.ink} />
        <text x={320} y={110 + big} textAnchor="middle" fontFamily="Archivo Black" fontSize={big} fill={NR.ink}>{title}</text>
        <text x={320} y={170 + big + 20} textAnchor="middle" fontFamily="Anton" fontSize={40} letterSpacing={2} fill={NR.ink}>{sub}</text>
        {lines.map((g, i) => <rect key={i} x={g.x} y={g.y + big - 40} width={g.w} height={9} fill={NR.ink} opacity={0.5} />)}
        <rect x={26} y={680} width={588} height={96} fill={NR.ink} opacity={0.7} />
      </g>
    </g>
  );
};

// The cream diagonal wipe between newsreel shots (centre at frame `at`).
export const NewsWipe: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  if (f < at - 3 || f >= at + 3) return null;
  const x = lerp(-300, 1500, (f - (at - 3)) / 6);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}><polygon points={`${x - 260},0 ${x + 620},0 ${x + 260},${H} ${x - 620},${H}`} fill={NR.paper} /></svg>
    </AbsoluteFill>
  );
};

// Generic sepia silhouette person (crowds, workers). Feet at x,y. phone shows a lit phone at the face.
export const NewsPerson: React.FC<{ x: number; y: number; s?: number; tone?: number; phone?: boolean; hat?: boolean; armUp?: boolean; seed?: number; coat?: boolean }> = ({ x, y, s = 1, tone = 0, phone, hat, armUp, seed = 0, coat }) => {
  const c = [NR.mid, NR.dark, "#5c5144", "#3a322a"][(seed + tone) % 4];
  const sk = "#a59a8a";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-34} y={-150} width={28} height={150} fill={NR.dark} />
      <rect x={6} y={-150} width={28} height={150} fill={NR.dark} />
      <path d={coat ? "M-58,-330 Q0,-350 58,-330 L70,-120 L-70,-120 Z" : "M-54,-330 Q0,-350 54,-330 L54,-140 L-54,-140 Z"} fill={c} stroke={NR.ink} strokeWidth={4} />
      <path d={armUp ? "M-50,-320 L-90,-430" : "M-52,-320 L-64,-180"} stroke={c} strokeWidth={24} strokeLinecap="round" />
      <path d={phone ? "M50,-320 L40,-390" : "M52,-320 L62,-180"} stroke={c} strokeWidth={24} strokeLinecap="round" />
      <circle cy={-385} r={46} fill={sk} stroke={NR.ink} strokeWidth={4} />
      {hat ? <path d="M-62,-410 H62 M-40,-410 V-450 H40 V-410" stroke={NR.ink} strokeWidth={10} fill={NR.dark} /> : <path d="M-46,-395 Q-40,-440 0,-438 Q42,-440 46,-395 Q20,-420 -46,-395 Z" fill={NR.ink} />}
      {phone ? <>
        <rect x={20} y={-420} width={30} height={48} rx={5} fill={NR.ink} />
        <rect x={24} y={-415} width={22} height={36} fill={NR.cream} opacity={0.85} />
        <ellipse cx={10} cy={-385} rx={40} ry={34} fill={NR.cream} opacity={0.18} />
      </> : null}
      <circle cx={-14} cy={-388} r={5} fill={NR.ink} /><circle cx={14} cy={-388} r={5} fill={NR.ink} />
      <ellipse cy={-362} rx={9} ry={phone ? 9 : 4} fill={NR.ink} />
    </g>
  );
};

// a sepia city skyline (buildings with some lit windows), base at y
export const Skyline: React.FC<{ y?: number; lit?: number; seed?: number; tone?: string; night?: boolean }> = ({ y = 1100, lit = 0.5, seed = 1, tone = NR.dark, night = true }) => (
  <g>
    {Array.from({ length: 11 }, (_, i) => {
      const w = 80 + rnd(i * 3 + seed) * 70, h = 220 + rnd(i * 7 + seed) * 420, x = -60 + i * 110;
      return (
        <g key={i}>
          <rect x={x} y={y - h} width={w} height={h} fill={tone} stroke={NR.black} strokeWidth={3} />
          {Array.from({ length: Math.floor(h / 46) * 2 }, (_, j) => {
            const on = rnd(i * 31 + j * 7 + seed) < lit;
            return <rect key={j} x={x + 14 + (j % 2) * (w / 2 - 6)} y={y - h + 20 + Math.floor(j / 2) * 46} width={w / 2 - 26} height={22} fill={on ? (night ? "#efe2b8" : NR.light) : NR.black} opacity={on ? 0.9 : 0.6} />;
          })}
        </g>
      );
    })}
  </g>
);

// ---- sepia vehicles for the newsreel world (origin = ground contact, centre). vanish 0..1 fades them out in a flash.
const vanishT = (v: number) => ({ opacity: 1 - v, transform: v > 0 ? `scale(${1 + v * 0.15}, ${1 - v * 0.6})` : undefined });
export const NewsCar: React.FC<{ x: number; y: number; s?: number; tone?: string; flip?: boolean; vanish?: number }> = ({ x, y, s = 1, tone = NR.stone, flip, vanish = 0 }) => vanish >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><g style={vanishT(vanish)}>
    <path d="M-110,-20 L-100,-50 Q-90,-62 -60,-64 L-36,-92 Q-10,-102 36,-100 Q66,-98 80,-64 L104,-58 Q118,-50 116,-20 Z" fill={tone} stroke={NR.black} strokeWidth={5} />
    <path d="M-28,-86 L-10,-66 H32 L28,-90 Q0,-94 -28,-86 Z M44,-90 L48,-66 H72 Q66,-86 44,-90 Z" fill={NR.light} stroke={NR.black} strokeWidth={3} />
    <circle cx={-64} cy={-16} r={20} fill={NR.black} /><circle cx={70} cy={-16} r={20} fill={NR.black} />
    <circle cx={-64} cy={-16} r={8} fill={NR.stone} /><circle cx={70} cy={-16} r={8} fill={NR.stone} />
  </g></g>
);
export const NewsBus: React.FC<{ x: number; y: number; s?: number; flip?: boolean; vanish?: number }> = ({ x, y, s = 1, flip, vanish = 0 }) => vanish >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><g style={vanishT(vanish)}>
    <rect x={-210} y={-190} width={420} height={170} rx={18} fill={NR.light} stroke={NR.black} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-190 + i * 64} y={-170} width={50} height={60} fill={NR.dark} />)}
    <rect x={-210} y={-90} width={420} height={14} fill={NR.mid} />
    <circle cx={-130} cy={-18} r={26} fill={NR.black} /><circle cx={130} cy={-18} r={26} fill={NR.black} />
  </g></g>
);
export const NewsMoto: React.FC<{ x: number; y: number; s?: number; flip?: boolean; vanish?: number }> = ({ x, y, s = 1, flip, vanish = 0 }) => vanish >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><g style={vanishT(vanish)}>
    <circle cx={-60} cy={-28} r={28} fill="none" stroke={NR.black} strokeWidth={10} /><circle cx={60} cy={-28} r={28} fill="none" stroke={NR.black} strokeWidth={10} />
    <path d="M-60,-28 L-10,-70 H40 L60,-28 M40,-70 L50,-100 H70" stroke={NR.dark} strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M-30,-80 H30 Q36,-60 0,-58 Q-30,-60 -30,-80 Z" fill={NR.mid} stroke={NR.black} strokeWidth={4} />
    <circle cx={-6} cy={-130} r={20} fill={NR.dark} /><path d="M-6,-110 L10,-80" stroke={NR.dark} strokeWidth={16} strokeLinecap="round" />
  </g></g>
);
export const NewsTrain: React.FC<{ x: number; y: number; s?: number; cars?: number; vanish?: number }> = ({ x, y, s = 1, cars = 4, vanish = 0 }) => vanish >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g style={vanishT(vanish)}>
    <path d="M0,-20 V-150 Q0,-180 40,-186 L200,-186 V-20 Z" fill={NR.mid} stroke={NR.black} strokeWidth={6} />
    <rect x={30} y={-160} width={60} height={50} fill={NR.light} stroke={NR.black} strokeWidth={3} />
    {Array.from({ length: cars }, (_, i) => (
      <g key={i} transform={`translate(${210 + i * 230} 0)`}>
        <rect x={0} y={-180} width={220} height={160} rx={10} fill={i % 2 ? NR.stone : NR.light} stroke={NR.black} strokeWidth={6} />
        {[20, 80, 140].map((wx) => <rect key={wx} x={wx} y={-160} width={46} height={44} fill={NR.dark} />)}
        <circle cx={40} cy={-14} r={16} fill={NR.black} /><circle cx={180} cy={-14} r={16} fill={NR.black} />
      </g>
    ))}
    <circle cx={50} cy={-14} r={16} fill={NR.black} /><circle cx={160} cy={-14} r={16} fill={NR.black} />
  </g></g>
);
export const NewsPlane: React.FC<{ x: number; y: number; s?: number; vanish?: number; rot?: number }> = ({ x, y, s = 1, vanish = 0, rot = -6 }) => vanish >= 1 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><g style={vanishT(vanish)}>
    <path d="M-200,0 Q-200,-26 -150,-26 L170,-22 Q210,-14 214,0 Q210,14 170,18 L-150,20 Q-200,20 -200,0 Z" fill={NR.light} stroke={NR.black} strokeWidth={5} />
    <path d="M-20,-10 L-90,-120 L-50,-120 L60,-10 Z M-20,10 L-90,110 L-50,110 L60,10 Z M-180,-10 L-210,-80 L-180,-80 L-140,-14 Z" fill={NR.stone} stroke={NR.black} strokeWidth={4} />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-100 + i * 30} cy={-4} r={5} fill={NR.dark} />)}
  </g></g>
);
// the "vanishing" sparkle-pop where a vehicle was (k 0..1)
export const Poof: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 120 }) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - k}>
      <circle r={r * (0.3 + k)} fill="none" stroke={NR.cream} strokeWidth={8 * (1 - k)} />
      {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <path key={i} d={`M${Math.cos(a) * r * 0.4 * (1 + k)},${Math.sin(a) * r * 0.4 * (1 + k)} L${Math.cos(a) * r * (0.7 + k)},${Math.sin(a) * r * (0.7 + k)}`} stroke={NR.cream} strokeWidth={6} strokeLinecap="round" />; })}
    </g>
  );
};
