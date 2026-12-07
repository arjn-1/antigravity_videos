// S6 — A WORLD WITHOUT DARKNESS (1:06–1:20). Back in the blacked-out city: everyone else uses phone lights while
// she walks calmly through; her POV toward the distant skyline; a wide shot of the sleeping dark city; a final
// atmospheric eye close-up with the question; FictionalEngineer end card with the fictional-premise note.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { NightDefs, NightCity, Dark, Sensed, PhoneLight, POVFrame, IRHalo, IRPulse } from "../doc/night";
import { MemDefs, Eye } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { Street } from "./S1Blackout";

const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.9} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". Real human eyes need light to see;</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">the infrared sensing shown here is imagined, inspired by real night-vision tech.</text>
  </g>
);

const CROWD = [
  { x: 150, y: 1640, h: 760, c: "#5a3a3a", skin: "#c89a74", ang: 35, flip: false },
  { x: 900, y: 1660, h: 780, c: "#3a4a6a", skin: "#7a4e30", ang: 145, flip: true },
  { x: 330, y: 1480, h: 560, c: "#4a4a3a", skin: "#e0b48c", ang: 60, flip: false },
  { x: 760, y: 1470, h: 540, c: "#6a5a4a", skin: "#a87650", ang: 120, flip: true },
];

export const S6NoDarkness: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cPov = wcue(14, 0, "S6") - 4;
  const cWide = wcue(14, 6, "S6") - 4;
  const cEye = wcue(15, 0, "S6") - 6;
  const end = wcue(15, 4, "S6") + 16;
  const endK = ease(ramp(f, end, end + 14));
  const qK = pop(f - (cEye + 6), 10);

  let shot: React.ReactNode;
  if (f < cPov) {
    const u = ramp(f, 0, cPov);
    const h = lerp(700, 980, eio(u));
    const people = (bright: boolean) => CROWD.map((p, i) => (
      <Person key={i} outfit="modern" x={p.x + Math.sin(f * 0.04 + i) * 10} y={p.y} h={p.h} c={p.c} c2="#222" skin={p.skin} hair="#1a1410" flip={p.flip} t={f} mood="worried" aR={bright ? 70 : 70} eR={bright ? 60 : 60} />
    ));
    shot = (
      <g transform={cam(lerp(1.0, 1.06, u), 540, 960)}>
        <Street f={f} />
        {people(false)}
        <Person {...CAST.seer} x={540} y={lerp(1560, 1820, eio(u))} h={h} walk={f * 0.25} t={f} mood="neutral" />
        <Dark k={0.84} />
        {CROWD.map((p, i) => <PhoneLight key={i} x={p.x + (p.flip ? -40 : 40) + Math.sin(f * 0.04 + i) * 10} y={p.y - p.h * 0.6} ang={p.ang + Math.sin(f * 0.07 + i) * 12} len={p.h * 0.9} op={0.55} />)}
        {/* she is calm and sure-footed: faint rim so we can read her */}
        <g opacity={0.45}><Person {...CAST.seer} x={540} y={lerp(1560, 1820, eio(u))} h={h} walk={f * 0.25} t={f} mood="neutral" /></g>
        <IRHalo x={540} y={lerp(1560, 1820, eio(u)) - h * 0.9} R={30} f={f} k={0.7} />
      </g>
    );
  } else if (f < cWide) {
    const u = ease(ramp(f, cPov, cPov + 16));
    shot = (
      <g transform={cam(lerp(1.0, 1.15, ramp(f, cPov, cWide)), 540, 1000)}>
        <NightCity f={f} lights={0} baseY={1250} cars={false} />
        <Dark k={0.94} />
        <Sensed k={u} id="s6" cx={540} cy={1000}><NightCity f={f} lights={0} baseY={1250} cars={false} /></Sensed>
        <POVFrame f={f} k={u} />
      </g>
    );
  } else if (f < cEye) {
    const u = ramp(f, cWide, cEye);
    shot = (
      <g transform={cam(lerp(1.5, 1.0, eio(u)), 540, 1150)}>
        <g transform="translate(540 1380) scale(1.25) translate(-540 -1380)"><NightCity f={f} lights={0} baseY={1380} /></g>
        <rect x={-600} y={1380} width={2300} height={1200} fill="#05070c" />
        <circle cx={840} cy={360} r={60} fill="#e8eef8" opacity={0.9} />
        <circle cx={840} cy={360} r={160} fill="#e8eef8" opacity={0.06} />
        <IRPulse x={540} y={1500} f={f} period={30} maxR={1400} k={0.5} c="#9fe8ff" />
      </g>
    );
  } else {
    const u = ramp(f, cEye, dur);
    shot = (
      <g transform={cam(lerp(1.0, 1.1, u), 540, 900)}>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#6a4a32" />
        <Eye x={540} y={900} R={260} dil={0.8} skin="#7a5438" />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={0.5} />
        <IRHalo x={540} y={900} R={420} f={f} k={0.5} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><NightDefs /><MemDefs /></defs>
        {shot}
        {qK > 0 ? (
          <g transform={`translate(540 300) scale(${qK}) translate(-540 -300)`} opacity={1 - endK}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">WOULD YOU CHOOSE</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#9fe8ff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">PERFECT NIGHT</text>
            <text x={540} y={460} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#9fe8ff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">VISION?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
