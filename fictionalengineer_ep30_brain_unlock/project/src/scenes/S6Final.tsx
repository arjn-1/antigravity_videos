// S6 — WOULD YOU UNLOCK YOUR BRAIN? (1:08–1:21). Back in the dark room, a faint neural network behind her; push in
// to her face; her eye reflects glowing interconnected pathways; quick montage (equation solved, memory frames,
// 3D network, coordinated brain); final close-up looking straight at us as the background fades to black; end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BrainDefs, Brain, NeuralWeb } from "../doc/brain";
import { MemDefs, Eye } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { DarkRoom } from "./S1Unlock";

const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.92} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". The "10% of your brain" claim is a myth: we use</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">virtually all of it. No pill or trick unlocks hidden brain capacity.</text>
  </g>
);

const Equation: React.FC<{ u: number }> = ({ u }) => (
  <g>
    <rect x={140} y={600} width={800} height={420} rx={20} fill="#0a1424" stroke="#2a5a8a" strokeWidth={4} />
    <text x={540} y={760} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={52} fill="#cfe8ff">∫ (3x² + 2x) dx</text>
    <text x={540} y={880} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={58} fill="#5affb0" opacity={ramp(u, 0.4, 0.7)}>= x³ + x² + C</text>
  </g>
);

export const S6Final: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cEye = wcue(12, 3, "S6") - 4;
  const cMont = wcue(12, 7, "S6") - 4;
  const cFace = wcue(13, 0, "S6") - 4;
  const end = wcue(13, 14, "S6") + 22;
  const endK = ease(ramp(f, end, end + 14));
  const qK = pop(f - (wcue(13, 8, "S6") - 4), 10);
  let shot: React.ReactNode;
  if (f < cEye) {
    const u = ramp(f, 0, cEye);
    shot = (
      <g transform={cam(lerp(1.3, 2.4, eio(u)), 490, lerp(900, 680, eio(u)))}>
        <DarkRoom f={f} />
        <NeuralWeb x={-100} y={200} w={1280} h={900} f={f} n={48} organised={1} k={0.45} />
        <Person {...CAST.mind} x={490} y={1560} h={1000} t={f} mood="neutral" />
      </g>
    );
  } else if (f < cMont) {
    const u = ramp(f, cEye, cMont);
    shot = (
      <g transform={cam(lerp(1.0, 1.15, eio(u)), 540, 900)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#5a3e2c" />
        <Eye x={540} y={900} R={260} dil={0.45} skin="#8a5e40" />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.4} />
        <clipPath id="s6iris"><circle cx={540} cy={900} r={120} /></clipPath>
        <g clipPath="url(#s6iris)"><NeuralWeb x={420} y={780} w={240} h={240} f={f} n={30} organised={1} k={0.9} /></g>
      </g>
    );
  } else if (f < cFace) {
    const n = 4, seg = (cFace - cMont) / n, i = Math.min(n - 1, Math.floor((f - cMont) / seg)), lu = (f - cMont - i * seg) / seg;
    const shots = [
      <g key="eq"><rect x={-500} y={-500} width={2100} height={2900} fill="#04060c" /><Equation u={lu} /><NeuralWeb x={100} y={1050} w={880} h={300} f={f} n={18} k={0.5} /></g>,
      <g key="mem"><rect x={-500} y={-500} width={2100} height={2900} fill="#06040c" />{[0, 1, 2, 3].map((k) => <rect key={k} x={140 + k * 60} y={560 + k * 90} width={520} height={330} rx={14} fill="#1a2a4a" stroke="#9fd0ff" strokeWidth={3} opacity={0.35 + k * 0.15} transform={`translate(${Math.sin(f * 0.05 + k) * 20} 0)`} />)}</g>,
      <g key="net"><rect x={-500} y={-500} width={2100} height={2900} fill="#04060c" /><NeuralWeb x={60} y={400} w={960} h={1000} f={f} n={60} organised={1} k={1} /></g>,
      <g key="brain"><rect x={-500} y={-500} width={2100} height={2900} fill="#04060c" /><Brain x={540} y={950} s={1.0} f={f} act={{ prefrontal: 0.9, parietal: 0.8, hippocampus: 0.85, occipital: 0.6, temporal: 0.4 }} paths={[0, 1, 2, 3, 4]} holo={1} /></g>,
    ];
    shot = <g transform={cam(1.0 + lu * 0.06, 540, 960)}>{shots[i]}</g>;
  } else {
    const u = ramp(f, cFace, end);
    shot = (
      <g transform={cam(lerp(1.0, 1.08, eio(u)), 540, 900)}>
        <g opacity={1 - ramp(f, cFace, cFace + 60) * 0.85}><DarkRoom f={f} /><NeuralWeb x={-100} y={200} w={1280} h={900} f={f} n={48} k={0.4} /></g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={ramp(f, cFace, cFace + 60) * 0.9} />
        <g transform="translate(540 3500)"><Person {...CAST.mind} x={0} y={0} h={3300} t={f} mood="neutral" /></g>
        <ellipse cx={540} cy={780} rx={420} ry={420} fill="#7fd0ff" opacity={0.06} />
      </g>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><BrainDefs /><MemDefs /></defs>
        {shot}
        {qK > 0 ? (
          <g transform={`translate(540 270) scale(${qK}) translate(-540 -270)`} opacity={1 - endK}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={86} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">WOULD YOU UNLOCK</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={86} fill="#ffd23f" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">YOUR BRAIN?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
