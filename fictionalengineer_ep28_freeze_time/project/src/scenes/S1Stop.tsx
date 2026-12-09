// S1 — TIME HAS STOPPED! (0:00–0:10). A busy rainy intersection: cars, a cyclist, pedestrians, birds, rain, a puddle
// splash. On "freeze" a time ripple leaves her and the whole street stops mid-motion; on "One second, everything is
// normal" it runs again; on "The next" it freezes for good. The camera drifts through the frozen street; she looks
// around and takes a step — the only thing moving.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TimeDefs, CityIntersection, worldClock, TimeRipple, TimeField, FreezeTint } from "../doc/timefreeze";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const HY = 1100, SX = 900, SY = 1820, SH = 640;

export const S1Stop: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const s1 = wcue(0, 4, "S1") - 2;            // "freeze"
  const r1 = wcue(1, 0, "S1") - 2;            // "One second, everything is normal"
  const s2 = wcue(2, 0, "S1") - 2;            // "The next"
  const cStep = wcue(2, 4, "S1");             // "only one moving"
  // world clock: freeze, resume, freeze again
  const t = f < r1 ? worldClock(f, s1) : worldClock(f - r1, s2 - r1) + worldClock(r1, s1);
  const frozen = (f >= s1 && f < r1) || f >= s2 ? 1 : 0;
  const titleK = pop(f - s2 - 6, 10);
  const walking = f >= cStep;
  const sx = SX - (walking ? (f - cStep) * 2.2 : 0);
  const z = f < s2 ? lerp(1.0, 1.08, f / s2) : lerp(1.08, 1.45, eio(ramp(f, s2 + 6, dur)));
  const cx = f < s2 ? 560 : lerp(560, sx - 60, eio(ramp(f, s2 + 6, dur)));
  const cy = f < s2 ? 1150 : lerp(1150, SY - 230, eio(ramp(f, s2 + 6, dur)));
  const lookFlip = f > s2 + 14 && f < s2 + 34;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><TimeDefs /></defs>
        <g transform={cam(z, cx, cy)}>
          <CityIntersection t={t} frozen={frozen} hy={HY} />
          <FreezeTint k={frozen} />
          <TimeField x={sx} y={SY} h={SH} f={f} k={frozen ? 0.55 : 0} />
          <Person {...CAST.still} x={sx} y={SY} h={SH} t={f} mood={frozen ? "worried" : "neutral"} flip={!lookFlip && frozen > 0} walk={walking ? f * 0.25 : undefined} />
          <TimeRipple x={SX} y={SY - SH * 0.5} u={ramp(f, s1, s1 + 18)} />
          <TimeRipple x={SX} y={SY - SH * 0.5} u={ramp(f, s2, s2 + 18)} />
        </g>
        {titleK > 0 ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={300} textAnchor="middle" fontFamily={SERIF} fontSize={86} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">TIME HAS STOPPED!</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        {(f >= s1 && f < s1 + 3) || (f >= s2 && f < s2 + 3) ? <rect width={1080} height={1920} fill="#eaf6ff" opacity={0.6} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
