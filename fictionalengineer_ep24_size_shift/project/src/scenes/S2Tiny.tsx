// S2 — JUST 5 CENTIMETRES! (0:09–0:21). Macro world on the desk at true scale (camera zoom ×6–×12): she walks under
// the pencils standing like columns, past the mug and a droplet as big as her chest, climbs over the eraser; then on
// the floor her golden retriever approaches and its nose towers over her.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ScaleDefs, Bedroom24, Droplet, HeightTag, PX, FLOOR, DESK_TOP } from "../doc/scale";
import { X23Defs, SoftFG, ShaftS } from "../doc/x_s23";
import { AnimalDefs, Dog } from "../doc/animals";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { eio, lerp, pop, clamp } from "../kit/common";
import { wcue } from "../timing";

const TINY = 5 * PX; // 20 px
const DOG_S = 0.9;   // ≈ 58 cm at the shoulder in the 4 px/cm world

export const S2Tiny: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cB = 62;
  const cC = 125;
  const cD = wcue(3, 0, "S2") - 6;      // "Even your pet dog…"
  const cD2 = Math.max(cD + 70, wcue(3, 8, "S2") + 34);
  const titleK = pop(f - 6, 10) * (1 - ramp(f, cD - 14, cD - 2));
  const tagK = ramp(f, 2, 10) * (1 - ramp(f, cC - 8, cC));

  let shot: React.ReactNode;
  let fg: React.ReactNode = null;
  if (f < cB) {
    // A: low angle among the pencils — they rise like columns
    const u = ramp(f, 0, cB);
    const x = lerp(213, 236, u);
    shot = (
      <g transform={cam(lerp(12.5, 11.5, u), lerp(203, 222, u), DESK_TOP - 40)}>
        <Bedroom24 f={f} />
        <Person {...CAST.shifter} x={x} y={DESK_TOP} h={TINY} walk={f * 0.32} t={f} mood="smile" />
      </g>
    );
    fg = <><ShaftS f={f} x={120} /><Dust f={f} n={50} op={0.7} /><SoftFG f={f} seed={3} /></>;
  } else if (f < cC) {
    // B: past the mug to a droplet as big as her chest; pull back to reveal the enormous desk
    const u = ramp(f, cB, cC);
    const walkU = clamp(u / 0.55);
    const x = lerp(270, 291, eio(walkU));
    const pull = eio(ramp(f, cB + 30, cC));
    shot = (
      <g transform={cam(lerp(11, 5.6, pull), lerp(286, 330, pull), lerp(DESK_TOP - 18, DESK_TOP - 38, pull))}>
        <Bedroom24 f={f} />
        <Droplet x={302} y={DESK_TOP - 0.3} r={6.5} f={f} />
        <Person {...CAST.shifter} x={x} y={DESK_TOP} h={TINY} walk={walkU < 1 ? f * 0.32 : undefined} t={f} mood="smile" aR={walkU >= 1 ? 70 : 8} eR={walkU >= 1 ? 20 : 10} />
      </g>
    );
    fg = <><ShaftS f={f} x={60} op={0.8} /><Dust f={f} n={60} op={0.65} seed={4} /><SoftFG f={f} seed={7} k={1 - pull * 0.6} /></>;
  } else if (f < cD) {
    // C: climbing over the eraser (4.8 px = 1.2 cm high)
    const u = ramp(f, cC, cD);
    const x = lerp(330, 378, u);
    const lift = 4.8 * clamp((x - 340) / 5) * clamp((366 - x) / 5);
    const climbing = x > 338 && x < 346;
    shot = (
      <g transform={cam(10.5, lerp(338, 366, u), DESK_TOP - 22)}>
        <Bedroom24 f={f} />
        <Droplet x={302} y={DESK_TOP - 0.3} r={6.5} f={f} />
        <Person {...CAST.shifter} x={x} y={DESK_TOP - lift} h={TINY} walk={f * (climbing ? 0.18 : 0.3)} t={f} mood="smile" aL={climbing ? 140 : 8} aR={climbing ? 140 : 8} />
      </g>
    );
    fg = <><Dust f={f} n={40} op={0.55} seed={5} /><SoftFG f={f} seed={11} k={0.7} /></>;
  } else if (f < cD2) {
    // D1: on the floor — the retriever trots in and stops, nose lowered toward her
    const u = ramp(f, cD, cD + 64);
    const dogX = lerp(260, -113, eio(u));
    const sniff = u >= 1 ? Math.sin(f * 0.6) * 1.5 : 0;
    shot = (
      <g transform={cam(lerp(3.3, 3.8, ramp(f, cD, cD2)), -290, FLOOR - 98)}>
        <Bedroom24 f={f} />
        <Person {...CAST.shifter} x={-400} y={FLOOR} h={TINY} t={f} mood="smile" aL={-30} aR={-30} />
        <Dog x={dogX} y={FLOOR} s={DOG_S} pose="stand" walk={u < 1 ? f * 0.35 : undefined} look={u < 1 ? 4 : 16 + sniff} tail={f * 0.35} flip />
      </g>
    );
  } else {
    // D2: from just behind her — the dog's face fills the frame above the tiny human
    const u = ramp(f, cD2, dur);
    const sniff = Math.sin(f * 0.6) * 1.5;
    shot = (
      <g transform={cam(lerp(5.2, 6.2, eio(u)), lerp(-360, -340, u), FLOOR - 92)}>
        <Bedroom24 f={f} />
        <Dog x={-113} y={FLOOR} s={DOG_S} pose="stand" look={18 + sniff} tail={f * 0.45} flip breath={Math.sin(f * 0.2)} />
        <Person {...CAST.shifter} x={-400} y={FLOOR} h={TINY} t={f} mood="smile" aL={-30} aR={130} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ScaleDefs /><X23Defs /><AnimalDefs /></defs>
        {shot}
        {fg}
        {titleK > 0 ? (
          <g transform={`translate(540 260) scale(${titleK}) translate(-540 -260)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={112} fill="#fff" stroke="#2a1a10" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">JUST 5</text>
            <text x={540} y={350} textAnchor="middle" fontFamily={SERIF} fontSize={112} fill="#ffd23f" stroke="#2a1a10" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">CENTIMETRES!</text>
          </g>
        ) : null}
        <HeightTag x={540} y={1700} cm={5} k={tagK} />
        <FilmLook f={f} grain={0.04} />
        {(f >= cD && f < cD + 3) ? <rect width={1080} height={1920} fill="#fff" opacity={0.7} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
