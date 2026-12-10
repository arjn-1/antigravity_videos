// S6 — WOULD YOU SEE YOUR FUTURE? (1:07–1:19). Rooftop at sunset over the city. He activates the ability once more:
// a translucent version of the same skyline one hour later (night, lights on) overlays the real sunset; he looks to
// the horizon; the vision fades; a big glowing "60 MINUTES" countdown; he lowers his hand with a slight smile; the
// camera pulls away into an aerial view; question; end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FutureDefs, Echo, VisionRing, Countdown } from "../doc/future";
import { ScaleDefs, OpenField } from "../doc/scale";
import { NightDefs, NightCity } from "../doc/night";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const GY = 1250;
const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.9} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". Nobody can see the future;</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">real forecasts are predictions from patterns and</text>
    <text x={540} y={1156} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">probabilities, and they change as the present does.</text>
  </g>
);

/** City at time t: 0 = sunset now, 1 = one hour later (night). */
const City: React.FC<{ f: number; t: number }> = ({ f, t }) => t < 0.5
  ? <OpenField f={f} y={GY} pxm={14} sunset={1} cars={false} />
  : <g><NightCity f={f} lights={1} baseY={GY} cars={false} /></g>;

const Roof: React.FC = () => (
  <g>
    <rect x={-1500} y={1600} width={4000} height={1500} fill="#1a1820" />
    <rect x={-1500} y={1590} width={4000} height={16} fill="#2e2a34" />
    <rect x={-1500} y={1500} width={4000} height={10} fill="#3a3640" opacity={0.8} />
    {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={-1500 + i * 140} y={1500} width={6} height={95} fill="#3a3640" />)}
  </g>
);

export const S6Know: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cAct = wcue(11, 3, "S6") - 4;
  const cFade = wcue(12, 9, "S6") - 4;        // "or would knowing…"
  const end = wcue(12, 16, "S6") + 20;
  const endK = ease(ramp(f, end, end + 14));
  const qK = pop(f - cFade - 4, 10);
  const vis = ramp(f, cAct + 6, cAct + 18) * (1 - ramp(f, cFade, cFade + 20));
  const raise = ramp(f, cAct - 6, cAct + 6) * (1 - ramp(f, cFade + 10, cFade + 30));
  const z = f < cFade ? lerp(1.25, 1.1, ramp(f, 0, cFade)) : lerp(1.1, 0.7, eio(ramp(f, cFade, end)));
  const cy = f < cFade ? 1250 : lerp(1250, 1100, eio(ramp(f, cFade, end)));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><FutureDefs /><ScaleDefs /><NightDefs /></defs>
        <g transform={cam(z, 560, cy)}>
          <City f={f} t={0} />
          <Echo render={(t) => <City f={f} t={1} />} t={1} k={vis * 0.9} f={f} trails={0} />
          <Roof />
          <Person {...CAST.foresight} x={560} y={1600} h={420} t={f} mood={f > cFade + 10 ? "smile" : "neutral"} aR={lerp(10, 150, raise)} eR={lerp(10, 30, raise)} />
          <VisionRing x={560} y={1600 - 420 * 0.86} s={0.8} f={f} k={vis} />
        </g>
        <Countdown x={540} y={520} text="+60:00" k={vis} label="SKYLINE · ONE HOUR LATER (PREVIEW)" size={60} />
        <Countdown x={540} y={560} text="60 MINUTES" k={ramp(f, cFade + 4, cFade + 16) * (1 - ramp(f, cFade + 40, cFade + 54))} label="THE LIMIT" size={84} c="#ffd86a" />
        {qK > 0 && f > cFade + 50 ? (
          <g transform={`translate(540 270) scale(${qK}) translate(-540 -270)`} opacity={1 - endK}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#fff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">WOULD YOU SEE</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#ffd86a" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">YOUR FUTURE?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
