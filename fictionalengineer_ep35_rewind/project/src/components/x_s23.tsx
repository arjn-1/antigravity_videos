// Ep.35 S2/S3 helpers: the urban-sketch crossing (Style 09), rain that can run backwards, a sketched car,
// sketched interiors for the retry montage, speech bubbles, an engraved-style counter (Style 29 hatched lettering),
// and a gold one-line sweep that links vignettes (Style 13).
import React from "react";
import { GOLD, INK, OneLine, PAPER, Pt, Wash, InkLayer, ellipsePts, hash, lerp, lineD, sk, skBox, skPath, scanHatch, timelinePts } from "../styles/ep35/kit";

const P = (x: number, y: number): Pt => ({ x, y });

/* ---------------- the crossing ---------------- */
type Bld = { x: number; w: number; top: number; c: string };
const BLDS: Bld[] = (() => {
  const out: Bld[] = [];
  let x = -60, i = 0;
  const cols = ["#4f95cf", "#d9401d", "#e8a93f", "#8fa070", "#7a6a9a", "#c76e3c", "#47708f"];
  while (x < 1300) { const w = 150 + hash(i * 3.3) * 170; out.push({ x, w, top: 380 + hash(i * 7.1) * 420, c: cols[i % cols.length] }); x += w + 8; i++; }
  return out;
})();
export const HORIZON = 1060;

export const CityCrossing: React.FC<{ f: number; seed: number; pan?: number; door?: number; lit?: number }> = ({ f, seed, pan = 0, door = 1, lit = 1 }) => {
  void f;
  const far = -pan * 0.35, near = -pan;
  return (
    <g>
      {/* sky wash */}
      <Wash><path d="M40,60 L1060,40 L1060,560 L30,620 Z" fill="#4f6f9f" opacity={0.75} /></Wash>
      {/* far buildings: wash, then fineliner */}
        <Wash><g transform={`translate(${far} 0)`}>{BLDS.map((b, i) => <rect key={i} x={b.x} y={b.top} width={b.w} height={HORIZON - b.top} fill={b.c} opacity={0.62} />)}</g></Wash>
        <Wash><g transform={`translate(${far} 0)`}>{BLDS.map((b, i) => Array.from({ length: 10 }, (_, k) => {
          const on = hash(i * 13 + k * 3.1) > 0.45;
          return on ? <rect key={`${i}-${k}`} x={b.x + 18 + (k % 3) * (b.w - 36) / 3} y={b.top + 30 + Math.floor(k / 3) * 70} width={(b.w - 60) / 3} height={40} fill="#ffd77a" opacity={0.85 * lit} /> : null;
        }))}</g></Wash>
        <InkLayer><g transform={`translate(${far} 0)`}>
          {BLDS.map((b, i) => <path key={i} d={skBox(b.x, b.top, b.x + b.w, HORIZON, seed * 50 + i)} stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}
          {BLDS.map((b, i) => Array.from({ length: 10 }, (_, k) => (
            <path key={`${i}w${k}`} d={skBox(b.x + 18 + (k % 3) * (b.w - 36) / 3, b.top + 30 + Math.floor(k / 3) * 70, b.x + 18 + (k % 3) * (b.w - 36) / 3 + (b.w - 60) / 3, b.top + 70 + Math.floor(k / 3) * 70, seed * 70 + i * 11 + k)} stroke={INK} strokeWidth={1.6} fill="none" />
          )))}
        </g></InkLayer>
      {/* street level: far sidewalk, road, crossing, near sidewalk */}
        <Wash><g transform={`translate(${near} 0)`}>
          <path d="M-400,1040 L1500,1030 L1500,1080 L-400,1092 Z" fill="#9c8f78" opacity={0.8} />
          <path d="M-400,1090 L1500,1078 L1500,1560 L-400,1580 Z" fill="#3e4a5e" opacity={0.85} />
          <path d="M-400,1570 L1500,1552 L1500,1920 L-400,1920 Z" fill="#8f7f68" opacity={0.75} />
          {/* puddles */}
          <ellipse cx={250} cy={1640} rx={130} ry={20} fill="#6f9fd0" opacity={0.7} />
          <ellipse cx={820} cy={1700} rx={170} ry={24} fill="#6f9fd0" opacity={0.7} />
        </g></Wash>
        {/* zebra stripes: paper showing through */}
        <g transform={`translate(${near} 0)`}>{Array.from({ length: 7 }, (_, i) => {
          const y0 = 1110 + i * 62, h = 34 + i * 3;
          return <path key={i} d={`M${200 - i * 30},${y0} L${880 + i * 30},${y0 - 4} L${880 + i * 32},${y0 + h} L${200 - i * 32},${y0 + h + 4} Z`} fill={PAPER} opacity={0.88} />;
        })}</g>
        <InkLayer><g transform={`translate(${near} 0)`}>
          <path d={sk([P(-400, 1088), P(1500, 1076)], seed + 3)} stroke={INK} strokeWidth={3} fill="none" />
          <path d={sk([P(-400, 1574), P(1500, 1556)], seed + 4)} stroke={INK} strokeWidth={3} fill="none" />
          {Array.from({ length: 7 }, (_, i) => {
            const y0 = 1110 + i * 62, h = 34 + i * 3;
            return <path key={i} d={sk([P(200 - i * 30, y0), P(880 + i * 30, y0 - 4), P(880 + i * 32, y0 + h), P(200 - i * 32, y0 + h + 4), P(200 - i * 30, y0)], seed * 9 + i)} stroke={INK} strokeWidth={2} fill="none" />;
          })}
          {/* traffic light pole */}
          <path d={sk([P(960, 1060), P(958, 640)], seed + 7)} stroke={INK} strokeWidth={5} fill="none" />
          <path d={skBox(930, 600, 990, 760, seed + 8)} stroke={INK} strokeWidth={3} fill="none" />
          {/* shop door on the left building at street level */}
          <path d={skBox(70, 860, 210, 1040, seed + 9)} stroke={INK} strokeWidth={3} fill="none" />
          <path d={sk([P(70, 860), P(70 + 140 * door, 860 + 18 * (1 - door)), P(70 + 140 * door, 1040 - 10 * (1 - door)), P(70, 1040)], seed + 10)} stroke={INK} strokeWidth={3.5} fill="none" />
          <path d={scanHatch([P(560, 1580), P(1060, 1572), P(1060, 1900), P(560, 1900)], 22, 62)} stroke={INK} strokeWidth={1.4} opacity={0.5} fill="none" />
        </g></InkLayer>
        <Wash><g transform={`translate(${near} 0)`}><path d={`M70,860 L${70 + 140 * door},${860 + 18 * (1 - door)} L${70 + 140 * door},${1040 - 10 * (1 - door)} L70,1040 Z`} fill="#c76e3c" opacity={0.8} /></g></Wash>
        <g transform={`translate(${near} 0)`}><circle cx={960} cy={640} r={14} fill="#e04a2a" /></g>
    </g>
  );
};

/* ---------------- rain: v > 0 falls, v < 0 rises (time running backwards) ---------------- */
export const Rain: React.FC<{ t: number; v: number; n?: number; op?: number; ground?: number; freeze?: boolean }> = ({ t, v, n = 140, op = 0.55, ground = 1600 }) => {
  const span = ground + 200;
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={op}>
      {Array.from({ length: n }, (_, i) => {
        const x = hash(i * 1.7) * 1140 - 30;
        const y = (((hash(i * 4.3) * span + t * 26) % span) + span) % span - 200;
        const len = 34 + hash(i) * 30;
        return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + len * Math.sign(v || 1)} stroke="#cfe4ff" strokeWidth={2.2} />;
      })}
      {/* splashes on the pavement: rings that grow (forward) or shrink back into droplets (reverse) */}
      {Array.from({ length: 26 }, (_, i) => {
        const x = 60 + hash(i * 9.1) * 960, y = 1590 + hash(i * 2.2) * 280;
        const ph = (((t * 0.06 + hash(i * 5.5)) % 1) + 1) % 1;
        const k = v >= 0 ? ph : 1 - ph;
        return (
          <g key={`s${i}`}>
            <ellipse cx={x} cy={y} rx={4 + 40 * k} ry={1.5 + 8 * k} fill="none" stroke="#cfe4ff" strokeWidth={2} opacity={1 - k} />
            {[-1, 1].map((sx) => <circle key={sx} cx={x + sx * 22 * k} cy={y - 40 * Math.sin(Math.PI * k)} r={3} fill="#e8f2ff" opacity={1 - k} />)}
          </g>
        );
      })}
    </g>
  );
};

/* ---------------- a sketched car (side view) ---------------- */
export const Car: React.FC<{ x: number; y: number; s?: number; wheel?: number; lights?: number; seed: number; dir?: 1 | -1; color?: string }> = ({ x, y, s = 1, wheel = 0, lights = 1, seed, dir = 1, color = "#d9401d" }) => (
  <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
    <ellipse cx={0} cy={6} rx={240} ry={20} fill="#000" opacity={0.25} />
    <g style={{ mixBlendMode: "multiply" }}><path d="M-228,-24 L-206,-94 L-116,-96 L-56,-176 L96,-164 L154,-96 L226,-84 L224,-36 Z" fill={color} opacity={0.88} /><path d="M-50,-160 L80,-160 L130,-104 L-110,-104 Z" fill="#9fc4e8" opacity={0.8} /></g>
    <g opacity={0.9}>
      <path d={sk([P(-220, -30), P(-210, -90), P(-120, -100), P(-60, -170), P(90, -170), P(150, -100), P(220, -90), P(230, -30), P(-220, -30)], seed)} stroke={INK} strokeWidth={4} fill="none" />
      <path d={sk([P(-50, -160), P(80, -160), P(130, -104), P(-110, -104), P(-50, -160)], seed + 1)} stroke={INK} strokeWidth={2.6} fill="none" />
      <path d={sk([P(15, -165), P(15, -104)], seed + 2)} stroke={INK} strokeWidth={2.6} fill="none" />
    </g>
    {[-130, 140].map((wx, i) => (
      <g key={i} transform={`translate(${wx} -26) rotate(${wheel})`}>
        <circle r={44} fill="#1e1a17" /><circle r={22} fill="#9a9a9a" />
        <path d="M0,-22 L0,22 M-22,0 L22,0" stroke="#1e1a17" strokeWidth={5} />
      </g>
    ))}
    {lights > 0 ? <g style={{ mixBlendMode: "screen" }}>
      <ellipse cx={226} cy={-70} rx={16} ry={12} fill="#fff6c8" opacity={lights} />
      <path d={`M226,-70 L700,-160 L700,40 Z`} fill="#fff1b0" opacity={0.22 * lights} />
    </g> : null}
  </g>
);

/* ---------------- speech bubble ---------------- */
export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; text: string; k: number; seed: number; tail?: number; strike?: number; fs?: number; fill?: string }> = ({ x, y, w, h, text, k, seed, tail = -1, strike = 0, fs = 40, fill = "#fffaf0" }) =>
  k > 0.01 ? (
    <g opacity={Math.min(1, k * 1.5)} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * Math.min(1, k)}) translate(${-x} ${-y})`}>
      <path d={`M${x - w / 2},${y - h / 2} L${x + w / 2},${y - h / 2} L${x + w / 2},${y + h / 2} L${x + tail * w * 0.15 + 30},${y + h / 2} L${x + tail * w * 0.32},${y + h / 2 + 50} L${x + tail * w * 0.15 - 20},${y + h / 2} L${x - w / 2},${y + h / 2} Z`} fill={fill} />
      <path d={sk([P(x - w / 2, y - h / 2), P(x + w / 2, y - h / 2), P(x + w / 2, y + h / 2), P(x + tail * w * 0.15 + 30, y + h / 2), P(x + tail * w * 0.32, y + h / 2 + 50), P(x + tail * w * 0.15 - 20, y + h / 2), P(x - w / 2, y + h / 2), P(x - w / 2, y - h / 2)], seed)} stroke={INK} strokeWidth={3.5} fill="none" />
      <text x={x} y={y + fs * 0.35} textAnchor="middle" fontFamily="'Patrick Hand', 'Montserrat', sans-serif" fontWeight={800} fontSize={fs} fill={INK}>{text}</text>
      {strike > 0 ? <path d={`M${x - w * 0.42},${y} L${x - w * 0.42 + w * 0.84 * strike},${y - 6 * strike}`} stroke="#c8321e" strokeWidth={8} strokeLinecap="round" /> : null}
    </g>
  ) : null;

/* ---------------- engraved-style counter: lettering filled with fine hatching (Style 29) ---------------- */
export const EngravedText: React.FC<{ x: number; y: number; text: string; size: number; id: string; op?: number; anchor?: "middle" | "start" }> = ({ x, y, text, size, id, op = 1, anchor = "middle" }) => (
  <g opacity={op}>
    <defs>
      <pattern id={`${id}-h`} patternUnits="userSpaceOnUse" width={6} height={6} patternTransform="rotate(-30)">
        <rect width={6} height={6} fill="#5a4418" /><line x1={0} y1={0} x2={0} y2={6} stroke="#ffd77a" strokeWidth={3.2} />
      </pattern>
    </defs>
    <text x={x} y={y} textAnchor={anchor} fontFamily="'Lilita One', serif" fontSize={size} fill={`url(#${id}-h)`} stroke="#ffe3a0" strokeWidth={2} letterSpacing={4}>{text}</text>
  </g>
);
export const Plate: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode }> = ({ x, y, w, h, children }) => (
  <g>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill="#0b0906" opacity={0.9} />
    <rect x={x - w / 2 + 8} y={y - h / 2 + 8} width={w - 16} height={h - 16} rx={6} fill="none" stroke="#e2ba62" strokeWidth={2} />
    {children}
  </g>
);

/* ---------------- gold one-line sweep across the frame (vignette link) ---------------- */
export const GoldSweep: React.FC<{ k: number; y?: number; seed?: number; reverse?: boolean }> = ({ k, y = 980, seed = 1, reverse }) => {
  if (k <= 0 || k >= 1.4) return null;
  const pts0 = timelinePts(y, 360, 1.5, -80, 1160, 400, seed);
  const pts = reverse ? [...pts0].reverse() : pts0;
  return <OneLine pts={pts} a={Math.max(0, k - 0.45)} b={Math.min(1, k)} w={10} />;
};

/* ---------------- sketched interiors for the montage ---------------- */
export const Office: React.FC<{ seed: number }> = ({ seed }) => (
  <g>
    <Wash>
      <path d="M40,80 L1060,60 L1060,1120 L30,1140 Z" fill="#e8a93f" opacity={0.45} />
      <path d="M560,180 L980,170 L990,640 L560,650 Z" fill="#4f95cf" opacity={0.7} />
      <path d="M30,1140 L1060,1120 L1060,1920 L30,1920 Z" fill="#8f5430" opacity={0.6} />
      <path d="M140,1180 L940,1170 L960,1300 L120,1310 Z" fill="#6f4a30" opacity={0.8} />
    </Wash>
    <InkLayer>
      <path d={skBox(560, 180, 990, 650, seed)} stroke={INK} strokeWidth={3} fill="none" />
      <path d={sk([P(775, 180), P(775, 650)], seed + 1)} stroke={INK} strokeWidth={2.4} fill="none" />
      <path d={sk([P(560, 415), P(990, 415)], seed + 2)} stroke={INK} strokeWidth={2.4} fill="none" />
      <path d={sk([P(140, 1180), P(940, 1170), P(960, 1300), P(120, 1310), P(140, 1180)], seed + 3)} stroke={INK} strokeWidth={3.5} fill="none" />
      <path d={sk([P(30, 1140), P(1060, 1120)], seed + 4)} stroke={INK} strokeWidth={2.6} fill="none" />
      <path d={skBox(140, 260, 380, 560, seed + 5)} stroke={INK} strokeWidth={2.4} fill="none" />
      {[300, 380, 460].map((y, i) => <path key={i} d={sk([P(150, y), P(370, y)], seed + 6 + i)} stroke={INK} strokeWidth={2} fill="none" />)}
    </InkLayer>
  </g>
);
export const Room: React.FC<{ seed: number; tint?: string }> = ({ seed, tint = "#8fa070" }) => (
  <g>
    <Wash>
      <path d="M40,80 L1060,60 L1060,1240 L30,1260 Z" fill={tint} opacity={0.45} />
      <path d="M30,1260 L1060,1240 L1060,1920 L30,1920 Z" fill="#c76e3c" opacity={0.5} />
    </Wash>
    <InkLayer>
      <path d={sk([P(30, 1260), P(1060, 1240)], seed)} stroke={INK} strokeWidth={2.6} fill="none" />
      <path d={skBox(120, 220, 420, 560, seed + 1)} stroke={INK} strokeWidth={2.6} fill="none" />
      <path d={scanHatch([P(30, 1260), P(1060, 1240), P(1060, 1920), P(30, 1920)], 26, 120)} stroke={INK} strokeWidth={1.3} opacity={0.35} fill="none" />
    </InkLayer>
  </g>
);
export const Corner: React.FC<{ text: string; k?: number }> = ({ text, k = 1 }) => (
  <g opacity={k}>
    <rect x={70} y={150} width={250} height={56} rx={8} fill="#0b0906" opacity={0.85} />
    <text x={195} y={189} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={28} fill="#ffd77a">{text}</text>
  </g>
);
export const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; ring?: number; text?: string; seed: number; screen?: string }> = ({ x, y, s = 1, rot = 0, ring = 0, text, seed, screen = "#9fc4e8" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-130} width={140} height={260} rx={22} fill="#1e1a17" />
    <rect x={-58} y={-112} width={116} height={222} rx={10} fill={screen} />
    <path d={skBox(-70, -130, 70, 130, seed)} stroke={INK} strokeWidth={3} fill="none" />
    {text ? <text x={0} y={-30} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={20} fill={INK}>{text}</text> : null}
    {ring > 0 ? [1, 2, 3].map((k) => <path key={k} d={`M${88 + k * 18},-60 Q${100 + k * 22},0 ${88 + k * 18},60 M${-88 - k * 18},-60 Q${-100 - k * 22},0 ${-88 - k * 18},60`} stroke={INK} strokeWidth={4} fill="none" opacity={ring * (k % 2 ? 1 : 0.6)} />) : null}
  </g>
);
export const Mug: React.FC<{ x: number; y: number; rot?: number; seed: number; s?: number }> = ({ x, y, rot = 0, seed, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-64,-66 L58,-74 L56,72 L-50,66 Z" fill="#d9401d" opacity={0.88} style={{ mixBlendMode: "multiply" }} />
    <g opacity={0.95}>
      <path d={sk([P(-60, -70), P(60, -70), P(54, 70), P(-54, 70), P(-60, -70)], seed)} stroke={INK} strokeWidth={4} fill="none" />
      <path d={lineD(ellipsePts(78, 0, 26, 34, 18).slice(4, 15))} stroke={INK} strokeWidth={8} fill="none" />
    </g>
  </g>
);
export { lerp, skPath, GOLD };
