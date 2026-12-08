// S4 — ONE POWER. ENDLESS POSSIBILITIES. (0:35–0:49).
// A) "Need to inspect tiny machines? Shrink." — at an open maintenance panel she shrinks to 5 cm; macro inside:
//    rotating gears, cables, circuit traces.
// B) "Need to see across a huge landscape? Grow." — in a safe open rough landscape she grows from 1.7 m to 30 m,
//    raises a signal light; a far-off rescue team spots it.
// C) "The world would become your playground!" — she shrinks into a storage cubby, then steps out and grows back.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ScaleDefs, ShiftFX, HeightTag } from "../doc/scale";
import { MachineRoom, MACHINE, RoughLand, CubbyRoom, CUBBY, Cap } from "../doc/x_s45";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { eio, lerp, pop, clamp } from "../kit/common";
import { wcue } from "../timing";

const NORMAL = 680, TINY = 20;
const logLerp = (a: number, b: number, u: number) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * clamp(u));

export const S4Uses: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cShrink = wcue(6, 5, "S4");          // "Shrink"
  const cMacro = cShrink + 24;
  const cLand = wcue(7, 0, "S4") - 8;        // "Need to see…"
  const cGrow = wcue(7, 7, "S4") - 4;        // "Grow"
  const cSignal = cGrow + 34;
  const cRoom = wcue(8, 0, "S4") - 8;        // "The world…"
  const cCubby = cRoom + 34;
  const cOut = cCubby + 46;

  let shot: React.ReactNode;
  let cm = 170, tagK = 1;
  const flash = [cMacro, cLand, cCubby, cOut].some((c) => f >= c && f < c + 3);

  if (f < cMacro) {
    // A1: at the machine, then shrink
    const u = eio(ramp(f, cShrink - 4, cMacro - 2));
    const h = logLerp(NORMAL, TINY, u);
    cm = h / 4;
    const z = Math.min(7, lerp(0.95, 1.1, ramp(f, 0, cShrink)) * (NORMAL / h) ** 0.85);
    shot = (
      <g transform={cam(z, lerp(420, 180, u), 1700 - h * 0.55 - (1 - u) * 120)}>
        <MachineRoom f={f} />
        <ShiftFX x={180} y={1700} h={h} f={f} k={u > 0 && u < 1 ? 0.9 : 0} dir={-1} />
        <Person {...CAST.shifter} x={180} y={1700} h={h} t={f} facing={0.5} mood="neutral" aR={f < cShrink ? 40 : 8} eR={f < cShrink ? 50 : 8} />
      </g>
    );
  } else if (f < cLand) {
    // A2: macro inside the panel, walking along the ledge among gears
    const u = ramp(f, cMacro, cLand);
    const x = lerp(MACHINE.panelX0 + 30, MACHINE.panelX0 + 150, u);
    cm = 5;
    shot = (
      <g transform={cam(lerp(9.5, 7.2, eio(u)), lerp(MACHINE.panelX0 + 60, MACHINE.panelX0 + 140, u), lerp(1418, 1405, u))}>
        <MachineRoom f={f} />
        <Person {...CAST.shifter} x={x} y={MACHINE.ledge - 4} h={TINY} t={f} walk={f * 0.35} mood="smile" />
      </g>
    );
  } else if (f < cRoom) {
    // B: landscape — normal, then grow to 30 m, then signal
    const Y = 1500, pxm = 18;
    const u = eio(ramp(f, cGrow, cGrow + 30));
    const h = logLerp(1.7 * pxm, 30 * pxm, u);
    cm = h / pxm * 100;
    const pan = eio(ramp(f, cSignal, cSignal + 30));
    const z0 = Math.max(1.2, Math.min(8, 250 / h));
    const z = lerp(z0, 0.85, pan);
    const sig = ramp(f, cSignal, cSignal + 10);
    const handX = 540 + h * 0.2, handY = Y - h * 1.08;
    shot = (
      <g transform={cam(z * lerp(1, 0.96, ramp(f, cLand, cGrow)), lerp(540, 980, pan), lerp(Y - h * 0.55, Y - 380, pan))}>
        <RoughLand f={f} y={Y} pxm={pxm} spotted={ramp(f, cSignal + 22, cSignal + 30)} />
        <ShiftFX x={540} y={Y} h={h} f={f} k={u > 0 && u < 1 ? 0.85 : 0} dir={1} />
        <Person {...CAST.shifter} x={540} y={Y} h={h} t={f} mood="smile" aR={sig > 0 ? lerp(8, 165, sig) : 8} eR={sig > 0 ? 10 : 8} />
        {sig > 0 ? <g opacity={sig}>
          <circle cx={handX} cy={handY} r={h * 0.05} fill="#fff6c8" />
          <circle cx={handX} cy={handY} r={h * (0.12 + 0.04 * Math.sin(f * 0.6))} fill="#fff6c8" opacity={0.35} />
          <path d={`M${handX},${handY} L${1450},${Y - 120}`} stroke="#fff6c8" strokeWidth={4} opacity={0.25} strokeDasharray="20 16" strokeDashoffset={-f * 4} />
        </g> : null}
      </g>
    );
  } else if (f < cCubby) {
    // C1: in the room, she shrinks next to the cubby shelf
    const u = eio(ramp(f, cRoom + 10, cCubby - 2));
    const h = logLerp(NORMAL, TINY, u);
    cm = h / 4;
    const z = Math.min(6, (NORMAL / h) ** 0.8);
    shot = (
      <g transform={cam(z, lerp(560, 700, u), 1700 - h * 0.6 - (1 - u) * 60)}>
        <CubbyRoom f={f} />
        <ShiftFX x={700} y={1700} h={h} f={f} k={u > 0 && u < 1 ? 0.9 : 0} dir={-1} />
        <Person {...CAST.shifter} x={700} y={1700} h={h} t={f} mood="smile" />
      </g>
    );
  } else if (f < cOut) {
    // C2: tucked inside the storage cubby
    const u = ramp(f, cCubby, cOut);
    cm = 5;
    shot = (
      <g transform={cam(lerp(5.6, 4.8, u), (CUBBY.x0 + CUBBY.x1) / 2, CUBBY.y1 - 50)}>
        <CubbyRoom f={f} />
        <Person {...CAST.shifter} x={CUBBY.x0 + 40} y={CUBBY.y1} h={TINY} t={f} mood="smile" aR={30 + 30 * Math.sin(f * 0.4)} eR={40} />
      </g>
    );
  } else {
    // C3: steps out onto the floor and grows back to normal in the open room
    const u = eio(ramp(f, cOut + 4, cOut + 40));
    const h = logLerp(TINY, NORMAL, u);
    cm = h / 4;
    const z = Math.max(0.95, Math.min(6, (NORMAL / h) ** 0.8));
    shot = (
      <g transform={cam(z, lerp(600, 560, u), 1700 - h * 0.55 - u * 80)}>
        <CubbyRoom f={f} />
        <ShiftFX x={620} y={1700} h={h} f={f} k={u > 0 && u < 1 ? 0.9 : 0} dir={1} />
        <Person {...CAST.shifter} x={620} y={1700} h={h} t={f} mood="smile" />
      </g>
    );
  }

  const titleK = Math.max(pop(f - 6, 12) * (1 - ramp(f, cMacro + 20, cMacro + 30)), pop(f - (cRoom + 30), 12));
  const spottedK = f >= cSignal + 24 && f < cRoom ? ramp(f, cSignal + 24, cSignal + 32) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ScaleDefs /></defs>
        {shot}
        {titleK > 0 ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#fff" stroke="#10141a" strokeOpacity={0.65} strokeWidth={10} paintOrder="stroke">ONE POWER.</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={88} fill="#ffd23f" stroke="#10141a" strokeOpacity={0.65} strokeWidth={10} paintOrder="stroke">ENDLESS POSSIBILITIES.</text>
          </g>
        ) : null}
        {f >= cMacro && f < cLand ? <Cap x={540} y={1640} text="INSPECTING THE MACHINE — 5 CM" k={ramp(f, cMacro + 6, cMacro + 14)} size={30} /> : null}
        {spottedK > 0 ? <Cap x={540} y={300} text="RESCUE TEAM: SIGNAL SPOTTED" k={spottedK} c="#ffd23f" size={34} /> : null}
        <HeightTag x={540} y={1760} cm={cm} k={tagK} />
        <FilmLook f={f} grain={0.04} />
        {flash ? <rect width={1080} height={1920} fill="#fff" opacity={0.85} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
