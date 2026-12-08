// S1 — SHRINK OR GROW AT WILL! (0:00–0:09). She stands in her bedroom and looks at her hands; a subtle ripple runs
// through her; she shrinks continuously (room stays the same size) — match cut to her, now 5 cm, beside the coffee
// mug on the desk; macro pull-back reveals pencils, keyboard, phone; she grows back to normal and keeps growing until
// her head nears the ceiling — flash cut.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ScaleDefs, Bedroom24, ShiftFX, HeightTag, PX, FLOOR, DESK, DESK_TOP } from "../doc/scale";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const NORMAL = 170 * PX;   // 680 px
const TINY = 5 * PX;       // 20 px
const logLerp = (a: number, b: number, u: number) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * u);

export const S1Shift: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cShrink = wcue(1, 4, "S1") - 6;      // "the next"
  const cDesk = wcue(1, 7, "S1") - 2;        // "smaller"
  const cGrow = dur - 32;
  const titleK = pop(f - 8, 10);
  const X = 880;                              // where she stands in the room

  let shot: React.ReactNode;
  let tagCm = 170, tagK = 0;
  if (f < cDesk) {
    const u = eio(ramp(f, cShrink, cDesk - 2));
    const h = logLerp(NORMAL, TINY, u);
    tagCm = h / PX; tagK = ramp(f, cShrink - 6, cShrink + 4);
    // camera keeps her body filling ~45% of the frame as she shrinks (zoom grows as she shrinks)
    const z = Math.min(9, lerp(1.0, 1.25, ramp(f, 0, cShrink)) * (NORMAL / h) ** 0.9);
    const cy = FLOOR - h * 0.55;
    const look = f > 18 && f < cShrink;
    shot = (
      <g transform={cam(z, X - 40 * (1 - u), cy)}>
        <Bedroom24 f={f} />
        <ShiftFX x={X} y={FLOOR} h={h} f={f} k={Math.max(ramp(f, 22, 30) * (1 - ramp(f, 40, 52)) * 0.6, u > 0 && u < 1 ? 0.9 : 0)} dir={-1} />
        <Person {...CAST.shifter} x={X} y={FLOOR} h={h} t={f} mood={u > 0.3 ? "smile" : "neutral"} aL={look ? 55 : 8} aR={look ? 55 : 8} eL={look ? 80 : 10} eR={look ? 80 : 10} />
      </g>
    );
  } else if (f < cGrow) {
    const u = ramp(f, cDesk, cGrow);
    const z = logLerp(10, 2.2, eio(u));
    const x = DESK.drop - 24;
    shot = (
      <g transform={cam(z, lerp(x, 420, eio(u)), lerp(DESK_TOP - 12, DESK_TOP - 60, eio(u)))}>
        <Bedroom24 f={f} />
        <Dust f={f} n={40} />
        <Person {...CAST.shifter} x={x} y={DESK_TOP} h={TINY} t={f} mood="smile" aL={-30} aR={-30} />
      </g>
    );
    tagCm = 5; tagK = 1 - ramp(f, cDesk + 40, cDesk + 50);
  } else {
    // back on the floor: grows back to normal… and keeps going to ~2.6 m, head nearly at the ceiling
    const u = ramp(f, cGrow, dur - 4);
    const h = u < 0.45 ? logLerp(TINY, NORMAL, eio(u / 0.45)) : lerp(NORMAL, 255 * PX, eio((u - 0.45) / 0.55));
    const z = Math.min(8, Math.max(0.62, 1.15 * NORMAL / Math.max(h, 1) ** 1));
    shot = (
      <g transform={cam(Math.max(0.6, Math.min(z, 7)), X - 80, FLOOR - Math.max(h, 300) * 0.55)}>
        <Bedroom24 f={f} />
        <ShiftFX x={X} y={FLOOR} h={h} f={f} k={0.8} dir={1} />
        <Person {...CAST.shifter} x={X} y={FLOOR} h={h} t={f} mood="smile" />
      </g>
    );
    tagCm = h / PX; tagK = 1;
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ScaleDefs /></defs>
        {shot}
        {titleK > 0 && f < cShrink + 10 ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`} opacity={1 - ramp(f, cShrink, cShrink + 10)}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={108} fill="#fff" stroke="#2a1a10" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">SHRINK OR GROW</text>
            <text x={540} y={350} textAnchor="middle" fontFamily={SERIF} fontSize={108} fill="#ffd23f" stroke="#2a1a10" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">AT WILL!</text>
          </g>
        ) : null}
        <HeightTag x={540} y={1700} cm={tagCm} k={tagK} />
        <FilmLook f={f} grain={0.04} />
        {(f >= cDesk && f < cDesk + 3) || (f >= cGrow && f < cGrow + 3) || f > dur - 3 ? <rect width={1080} height={1920} fill="#fff" opacity={0.85} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
