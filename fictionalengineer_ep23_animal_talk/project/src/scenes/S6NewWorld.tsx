// S6 — WHO WOULD YOU TALK TO? (1:05–1:18). The protagonist stands in a green landscape with his dog; birds cross
// the sky, an elephant walks far off, a deer waits at the forest edge, butterflies drift over flowers. Subtle signal
// marks appear around the animals; the camera pulls back to a wide aerial view; question; end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { AnimalDefs, Dog, Elephant, Decoded, SoundArcs, Rumble } from "../doc/animals";
import { Deer } from "../doc/ep22props";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.9} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". Animals really communicate with calls, body language,</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">scents and vibrations, but no one can translate them into human sentences.</text>
  </g>
);

const Bird: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => {
  const w = Math.sin(f * 0.5) * 16;
  return <path d={`M${x - 30 * s},${y + w * s} Q${x - 14 * s},${y - 6 * s} ${x},${y} Q${x + 14 * s},${y - 6 * s} ${x + 30 * s},${y + w * s}`} stroke="#2a2a30" strokeWidth={4 * s} fill="none" strokeLinecap="round" />;
};
const Butterfly: React.FC<{ x: number; y: number; f: number; c: string }> = ({ x, y, f, c }) => {
  const o = Math.abs(Math.sin(f * 0.6));
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={-10 * o} cy={-4} rx={12 * o + 2} ry={10} fill={c} /><ellipse cx={10 * o} cy={-4} rx={12 * o + 2} ry={10} fill={c} />
      <ellipse cx={-8 * o} cy={8} rx={8 * o + 1} ry={6} fill={c} opacity={0.8} /><ellipse cx={8 * o} cy={8} rx={8 * o + 1} ry={6} fill={c} opacity={0.8} />
      <rect x={-1.5} y={-12} width={3} height={24} fill="#2a1a10" />
    </g>
  );
};

const Meadow: React.FC<{ f: number }> = ({ f }) => {
  const r = rng(31);
  return (
    <g>
      <defs>
        <linearGradient id="m6-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f9fd8" /><stop offset="0.7" stopColor="#bfe0f0" /><stop offset="1" stopColor="#f4ecd0" /></linearGradient>
        <linearGradient id="m6-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7ab84e" /><stop offset="1" stopColor="#3a7a2a" /></linearGradient>
      </defs>
      <rect x={-1400} y={-1400} width={3900} height={2500} fill="url(#m6-sky)" />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 520 + f * 0.5) % 2600) - 800} cy={200 + i * 110} rx={190} ry={46} fill="#fff" opacity={0.75} />)}
      <path d="M-1400,1000 Q-600,700 100,900 T1400,820 T2500,950 L2500,1400 L-1400,1400 Z" fill="#7a9ab0" opacity={0.6} />
      <path d="M-1400,1080 Q-400,880 400,1010 T2500,980 L2500,1500 L-1400,1500 Z" fill="#5a9a5a" />
      {/* forest edge on the left */}
      {Array.from({ length: 22 }).map((_, i) => { const x = -1200 + i * 60, h = 260 + r() * 160; return <g key={i}><rect x={x + 24} y={1100 - h * 0.3} width={12} height={h * 0.3} fill="#3a2a1a" /><path d={`M${x},${1110 - h * 0.25} L${x + 30},${1100 - h} L${x + 60},${1110 - h * 0.25} Z`} fill={i % 2 ? "#2e5a32" : "#24502a"} /></g>; })}
      <rect x={-1400} y={1100} width={3900} height={2000} fill="url(#m6-g)" />
      {Array.from({ length: 140 }).map((_, i) => { const x = -1200 + r() * 3600, y = 1140 + r() * 1400, s = 0.6 + (y - 1100) / 700; return <circle key={i} cx={x + Math.sin(f * 0.05 + i) * 2} cy={y} r={5 * s} fill={["#ffd23f", "#ff8aa8", "#ffffff", "#c88aff"][i % 4]} />; })}
      {Array.from({ length: 60 }).map((_, i) => { const x = -1200 + r() * 3600, y = 1160 + r() * 1400; return <path key={`g${i}`} d={`M${x},${y} q${4 + Math.sin(f * 0.06 + i) * 6},-30 ${8},-46`} stroke="#4a8a36" strokeWidth={4} fill="none" />; })}
    </g>
  );
};

export const S6NewWorld: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c14 = wcue(14, 0, "S6");
  const c15 = wcue(15, 0, "S6");
  const end = wcue(15, 7, "S6") + 16;
  const pull = eio(ramp(f, c15 - 20, end));
  const z = lerp(lerp(1.35, 1.0, eio(ramp(f, 0, c14))), 0.62, pull);
  const cy = lerp(1300, 1050, pull);
  const endK = ease(ramp(f, end, end + 14));
  const qK = pop(f - (c15 + 4), 10);
  const tag = (i: number) => ramp(f, c14 + i * 14, c14 + i * 14 + 14) * (1 - ramp(f, c15 + 10, c15 + 24));
  const deerWalk = f * 0.08;
  const eleX = 1300 - f * 0.6;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><AnimalDefs /></defs>
        <g transform={cam(z, 540, cy)}>
          <Meadow f={f} />
          <Elephant x={eleX} y={1090} s={0.28} walk={f * 0.12} ear={f * 0.1} flip />
          <Elephant x={eleX + 170} y={1095} s={0.16} walk={f * 0.12} flip calf />
          <Rumble x={eleX} y={1092} f={f} k={0.5 * tag(2)} maxR={260} />
          <Deer x={120} y={1130} s={0.6} walk={deerWalk} />
          <SoundArcs x={180} y={1010} f={f} dir={-60} k={0.6 * tag(1)} spread={30} n={3} />
          {Array.from({ length: 7 }).map((_, i) => <Bird key={i} x={((i * 160 + f * (3 + (i % 3))) % 2200) - 600} y={420 + (i % 4) * 70 + Math.sin(f * 0.05 + i) * 20} f={f + i * 7} s={0.8 + (i % 3) * 0.2} />)}
          {Array.from({ length: 6 }).map((_, i) => <Butterfly key={i} x={300 + i * 110 + Math.sin(f * 0.04 + i) * 60} y={1480 + (i % 3) * 60 + Math.cos(f * 0.05 + i * 2) * 40} f={f + i * 5} c={["#ffb02a", "#ff7ab0", "#9fe8ff"][i % 3]} />)}
          <Person {...CAST.listener} x={560} y={1640} h={600} t={f} mood="smile" />
          <Dog x={780} y={1650} s={0.62} pose="sit" look={-10} tail={f * 0.3} flip />
          <SoundArcs x={720} y={1460} f={f} dir={-110} k={0.7 * tag(0)} spread={30} n={3} />
        </g>
        {/* subtle decoded-signal markers (fictional) */}
        <g opacity={1 - pull}>
          <Decoded x={540} y={240} text="SAFE HERE." k={tag(0)} w={480} small="DOG · DECODED · FICTIONAL" />
          <Decoded x={540} y={380} text="WE SEE YOU." k={tag(1)} w={480} small="DEER · DECODED · FICTIONAL" />
          <Decoded x={540} y={520} text="THIS WAY, FAMILY." k={tag(2)} w={600} small="ELEPHANT · DECODED · FICTIONAL" />
        </g>
        {qK > 0 ? (
          <g transform={`translate(540 300) scale(${qK}) translate(-540 -300)`} opacity={1 - endK}>
            <text x={540} y={260} textAnchor="middle" fontFamily={SERIF} fontSize={112} fill="#fff" stroke="#1a2a1a" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">WHO WOULD YOU</text>
            <text x={540} y={385} textAnchor="middle" fontFamily={SERIF} fontSize={112} fill="#ffd23f" stroke="#1a2a1a" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">TALK TO?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
