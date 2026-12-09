// S6 — WOULD YOU STOP TIME? (1:07–1:20). Back at the opening intersection, frozen in exactly the same instant as
// Scene 1. She looks around; a ripple gathers around her; she raises a hand — the ripple sweeps the screen and time
// restarts: rain falls, birds fly off, cars, the cyclist and pedestrians move on. She stands still for a moment; the
// camera pushes in to her face; question; end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TimeDefs, CityIntersection, worldClock, TimeRipple, TimeField, FreezeTint } from "../doc/timefreeze";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const HY = 1100, SX = 760, SY = 1820, SH = 640;

const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.9} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". No one can stop time; if everything truly stopped,</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">even light and air would freeze. The "time field" here is imagined.</text>
  </g>
);

export const S6Restart: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // the exact frozen instant from Scene 1
  const s1 = wcue(0, 4, "S1") - 2, r1 = wcue(1, 0, "S1") - 2, s2 = wcue(2, 0, "S1") - 2;
  const T0 = worldClock(100000, s2 - r1) + worldClock(r1, s1);
  const cRaise = wcue(13, 2, "S6") - 4;             // "control the world's clock"
  const R = wcue(13, 6, "S6") - 2;                  // restart on "but never escape time yourself"
  const cFace = wcue(14, 0, "S6") - 4;
  const end = wcue(14, 11, "S6") + 22;
  const t = f < R ? T0 : T0 + (f - R);
  const frozen = f < R ? 1 : 0;
  const raise = ease(ramp(f, cRaise, R));
  const fieldK = 0.5 + 0.5 * raise;
  const endK = ease(ramp(f, end, end + 14));
  const qK = pop(f - cFace - 4, 10);
  const z = f < cFace ? lerp(1.15, 1.0, eio(ramp(f, 0, R))) : lerp(1.0, 2.1, eio(ramp(f, cFace, end)));
  const cx = f < cFace ? lerp(620, 560, ramp(f, 0, R)) : lerp(560, SX, eio(ramp(f, cFace, end)));
  const cy = f < cFace ? 1250 : lerp(1250, SY - SH * 0.86, eio(ramp(f, cFace, end)));
  const lookFlip = f > 10 && f < 34;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><TimeDefs /></defs>
        <g transform={cam(z, cx, cy)}>
          <CityIntersection t={t} frozen={frozen} hy={HY} />
          <FreezeTint k={frozen} />
          <TimeField x={SX} y={SY} h={SH} f={f} k={f < R ? fieldK : 1 - ramp(f, R, R + 12)} R={SH * (0.55 + 0.15 * raise)} />
          <Person {...CAST.still} x={SX} y={SY} h={SH} t={f} mood={f < R ? "neutral" : "smile"} flip={lookFlip} aR={lerp(8, 160, raise) * (f < R + 20 ? 1 : 1 - ramp(f, R + 20, R + 40))} eR={lerp(10, 20, raise)} />
          <TimeRipple x={SX} y={SY - SH * 0.55} u={ramp(f, R - 2, R + 22)} R={2400} />
          <TimeRipple x={SX} y={SY - SH * 0.55} u={ramp(f, R + 4, R + 30)} R={2400} />
        </g>
        {qK > 0 ? (
          <g transform={`translate(540 280) scale(${qK}) translate(-540 -280)`} opacity={1 - endK}>
            <text x={540} y={240} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">WOULD YOU</text>
            <text x={540} y={360} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#ffd23f" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">STOP TIME?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        {f >= R && f < R + 3 ? <rect width={1080} height={1920} fill="#eaf6ff" opacity={0.6} /> : null}
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
