// S1 — CREATE ANYTHING? (0:00–0:09). Dark futuristic room; slow push on him as he raises a hand; golden-blue
// particles spiral off his fingertips and assemble a smartphone in midair (frame → screen → lenses → glass), which
// drops into his palm; a faster vortex makes a glass of water (macro on the settling surface); a machine flashes
// into being behind him.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MatterDefs, Materialise, Swirl, Lab27, Phone, PHONE_SHAPES, WaterGlass, GLASS_SHAPES, Machine, MACHINE_SHAPES } from "../doc/matter";
import { BigHand } from "../doc/electric";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#9a6a46", SLEEVE = "#e8e6e0";

export const S1Create: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cPhone = 26;
  const cMeal = wcue(1, 3, "S1") - 6;       // "meal"
  const cMach = wcue(1, 6, "S1") - 4;       // "machine"
  const titleK = pop(f - 4, 10);

  let shot: React.ReactNode;
  if (f < cPhone) {
    const u = ramp(f, 0, cPhone);
    shot = (
      <g transform={cam(lerp(1.0, 1.5, eio(u)), 540, lerp(1150, 900, u))}>
        <Lab27 f={f} glow={u * 0.5} />
        <Person {...CAST.maker} x={540} y={1520} h={900} t={f} mood="neutral" aR={lerp(10, 150, ease(u))} eR={lerp(10, 40, u)} />
        <Swirl x={660} y={760} f={f} k={ramp(f, 8, 20)} R={90} />
      </g>
    );
  } else if (f < cMeal) {
    const u = ramp(f, cPhone, cMeal - 18);
    const drop = ease(ramp(f, cMeal - 22, cMeal - 8));
    const py = lerp(820, 1080, drop);
    shot = (
      <g transform={cam(lerp(1.0, 1.06, ramp(f, cPhone, cMeal)), 540, 960)}>
        <Lab27 f={f} glow={0.6} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.3} />
        <BigHand x={540} y={1560} s={1.5} rot={0} skin={SKIN} sleeve={SLEEVE} curl={0.25} spread={0.08} />
        <Materialise x={540} y={py} s={2.0} u={u} f={f} shapes={PHONE_SHAPES} n={220} seed={3} style="spiral" spread={420}>
          <Phone />
        </Materialise>
        <Swirl x={540} y={1150} f={f} k={1 - ramp(f, cPhone + 30, cPhone + 50)} R={160} />
      </g>
    );
  } else if (f < cMach) {
    const u = ramp(f, cMeal, cMach - 6);
    shot = (
      <g transform={cam(lerp(1.1, 1.5, eio(ramp(f, cMeal, cMach))), 540, lerp(1000, 820, ramp(f, cMeal, cMach)))}>
        <Lab27 f={f} glow={0.5} />
        <rect x={-500} y={1150} width={2100} height={30} fill="#1a2230" />
        <Materialise x={540} y={1150} s={3.2} u={u} f={f} shapes={GLASS_SHAPES} n={200} seed={5} style="vortex" spread={300} blue={0.7}>
          <WaterGlass f={f} />
        </Materialise>
      </g>
    );
  } else {
    const u = ramp(f, cMach, dur - 6);
    shot = (
      <g transform={cam(lerp(1.0, 1.1, eio(ramp(f, cMach, dur))), 540, 1100)}>
        <Lab27 f={f} glow={0.8} />
        <Materialise x={540} y={1300} s={1.0} u={u} f={f} shapes={MACHINE_SHAPES} n={260} seed={8} style="cloud">
          <Machine f={f} />
        </Materialise>
        <Person {...CAST.maker} x={300} y={1560} h={700} t={f} mood="smile" aR={120} eR={30} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><MatterDefs /></defs>
        {shot}
        {titleK > 0 && f < cMeal ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={300} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill="#ffd23f" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">CREATE ANYTHING?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {f < 4 ? <rect width={1080} height={1920} fill="#fff" opacity={0.8 * (1 - f / 4)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
