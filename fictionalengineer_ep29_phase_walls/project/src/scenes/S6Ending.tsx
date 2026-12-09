// S6 — WOULD YOU WALK THROUGH WALLS? (1:06–1:18). The same concrete wall from the opening. He smiles and activates
// (sweep over his body), walks through it in one continuous shot; the camera follows and reveals a glass wall with a
// city skyline at dusk beyond; he solidifies again and looks back at us; wide shot; question; end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PhaseDefs, PhasingPerson } from "../doc/phase";
import { NightDefs, NightCity } from "../doc/night";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { Room } from "./S1Wall";

const FLOOR = 1600, WX0 = 540, WX1 = 760;

const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.9} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". Electromagnetic forces and quantum rules keep solids</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">from passing through each other; the phase field shown is imagined.</text>
  </g>
);

/** The room beyond the wall: a floor-to-ceiling glass facade with the city at dusk. */
const SkyRoom: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <clipPath id="s6win"><rect x={WX1} y={-1500} width={3000} height={FLOOR + 1500} /></clipPath>
    <g clipPath="url(#s6win)">
      <g transform="translate(0 260)"><NightCity f={f} lights={0.85} baseY={1500} cars={false} /></g>
      <rect x={WX1} y={-1500} width={3000} height={FLOOR + 1500} fill="#ff9a5a" opacity={0.12} />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={WX1 + 120 + i * 320} y={-1500} width={10} height={FLOOR + 1500} fill="#1a1e26" />)}
      <rect x={WX1} y={FLOOR - 20} width={3000} height={20} fill="#1a1e26" />
    </g>
  </g>
);

export const S6Ending: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cGo = wcue(12, 4, "S6") - 6;          // "walls could never stop you"
  const cWide = wcue(13, 7, "S6") - 4;        // "knowing one mistake…"
  const end = wcue(13, 13, "S6") + 22;
  const endK = ease(ramp(f, end, end + 14));
  const qK = pop(f - cWide - 2, 10);
  const walkU = ramp(f, cGo, cWide - 6);
  const x = f < cGo ? 400 : lerp(400, 1020, eio(walkU));
  const phase = f < cGo ? 0.4 * ramp(f, cGo - 24, cGo) : x > 830 ? 1 - ramp(x, 840, 980) : Math.max(0.4, ramp(x, 400, 470));
  const walking = f >= cGo && f < cWide - 6;
  const z = f < cGo ? lerp(1.5, 1.35, ramp(f, 0, cGo)) : f < cWide ? 1.35 : lerp(1.35, 0.8, eio(ramp(f, cWide, end)));
  const cx = f < cGo ? 430 : f < cWide ? lerp(430, x, 0.85) : lerp(lerp(430, 1020, 0.85), 900, eio(ramp(f, cWide, end)));
  const cy = f < cWide ? 1180 : lerp(1180, 1050, eio(ramp(f, cWide, end)));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><PhaseDefs /><NightDefs /></defs>
        <g transform={cam(z, cx, cy)}>
          <Room f={f} />
          <SkyRoom f={f} />
          <PhasingPerson id="e" who={CAST.phaser} x={x} y={FLOOR} h={760} f={f} walk={walking ? f * 0.25 : undefined} flip={f > cWide + 6} wx0={WX0} wx1={WX1} wy0={-1500} wy1={FLOOR + 40} mat="concrete" phase={phase} sweep={ramp(f, cGo - 24, cGo + 6)} mood="smile" />
        </g>
        {qK > 0 ? (
          <g transform={`translate(540 280) scale(${qK}) translate(-540 -280)`} opacity={1 - endK}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#fff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">WOULD YOU WALK</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#7fd8ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">THROUGH WALLS?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
