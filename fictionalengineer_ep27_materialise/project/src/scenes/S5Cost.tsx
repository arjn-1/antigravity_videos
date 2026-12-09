// S5 — EVERY CREATION HAS A COST! (0:52–1:06). Dusk, a huge open plain. He imagines a futuristic sports car;
// matter streams up out of the surrounding ground (craters open where it's taken) and a point cloud assembles
// chassis → wheels → body → windows while the camera circles. Then it slows: the field flickers, ENERGY and LOCAL
// MATERIAL meters drop into the red, the car is left unfinished and he lowers his hand, exhausted. Comparison card:
// a 0.2 kg phone vs a 1,500 kg car. Low warning tones; short impact at the end.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MatterDefs, Materialise, Swirl, SportsCar, CAR_SHAPES, Phone } from "../doc/matter";
import { EnergyMeter } from "../doc/electric";
import { X45Defs, DuskPlain, Pill, CompareCard } from "../doc/x_s45";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const GY = 1300;
// sources on the ground (car-local units: car centre at 0,0, ground at y≈60)
const SRC: [number, number][] = [[-700, 110], [-480, 150], [-260, 120], [280, 130], [520, 160], [760, 110], [-860, 180], [900, 190]];

export const S5Cost: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cHuge = wcue(10, 3, "S5");            // "huge"
  const cEnergy = wcue(10, 11, "S5");         // "energy"
  const cDrain = wcue(11, 6, "S5");           // "drain"
  const cExh = wcue(11, 10, "S5");            // "exhaust"
  const cCard = wcue(11, 11, "S5") + 18;      // comparison card
  const titleK = pop(f - 6, 10);

  // build progress: fast at first, slows after "energy", stalls before "drain"
  const prog = Math.min(ramp(f, 4, cEnergy + 20) * 0.56 + ramp(f, cEnergy + 20, cDrain) * 0.16, 0.72);
  const parts = Math.min(3, Math.floor(prog / 0.72 * 3.6));   // 0..4: chassis, wheels, body, windows (no lights/interior)
  const weak = ramp(f, cEnergy + 10, cDrain + 10);            // 0 → 1 weakening
  const flick = weak > 0.2 ? (Math.sin(f * 1.7) * Math.sin(f * 0.53) > 0.1 ? 1 : 0.45) : 1;
  const energy = lerp(0.95, 0.06, ease(ramp(f, cHuge, cExh + 6)));
  const mat = lerp(0.9, 0.12, ease(ramp(f, cHuge + 10, cDrain + 12)));
  const handUp = 1 - ease(ramp(f, cExh - 2, cExh + 16));
  const orbit = Math.sin(f / dur * Math.PI * 0.9) * 0.9;
  const carSX = 1 - 0.18 * Math.abs(Math.sin(f / dur * Math.PI));

  let shot: React.ReactNode;
  let card = 0;
  if (f < cCard) {
    const z = lerp(1.0, 1.12, eio(ramp(f, 0, cCard)));
    shot = (
      <g transform={cam(z, 600 + orbit * 40, 1120)}>
        <DuskPlain f={f} orbit={orbit} dep={mat < 0.9 ? (0.9 - mat) / 0.78 : 0} gy={GY} craters={SRC.map(([x, y]) => [660 + x * 0.95, GY + y * 0.6] as [number, number])} />
        <Dust f={f} n={30} />
        <g transform={`translate(${660 - orbit * 60} ${GY - 70}) scale(${carSX} 1) translate(${-660} ${-(GY - 70)})`} opacity={flick}>
          <Materialise x={660} y={GY - 70} s={0.95} u={prog} f={f} shapes={CAR_SHAPES} n={300} seed={21} style="stream" sources={SRC} solidFrom={0.35} blue={0.45} dotR={7}>
            <SportsCar parts={parts} />
          </Materialise>
        </g>
        {/* the matter field above the build, flickering as energy runs out */}
        <ellipse cx={660} cy={GY - 150} rx={420} ry={150} fill="url(#m-core)" opacity={0.35 * (1 - weak * 0.8) * flick} />
        <Person {...CAST.maker} x={270} y={GY + 40} h={430} t={f} mood={weak > 0.5 ? "worried" : "neutral"} aR={lerp(10, 125, handUp)} eR={lerp(10, 35, handUp)} />
        <Swirl x={335} y={GY - 300} f={f} k={handUp * (1 - weak * 0.7)} R={50} n={20} />
        <Pill x={620} y={GY - 400} text="UNFINISHED — OUT OF ENERGY & MATERIAL" k={ramp(f, cDrain + 6, cDrain + 18)} c="#ff7a4a" fs={22} />
      </g>
    );
  } else {
    card = ramp(f, cCard, cCard + 12);
    shot = (
      <g transform={cam(1.0, 540, 960)}>
        <DuskPlain f={f} orbit={orbit} dep={1} gy={GY} craters={SRC.map(([x, y]) => [660 + x * 0.95, GY + y * 0.6] as [number, number])} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#05070c" opacity={0.6} />
      </g>
    );
  }
  const warnK = f > cDrain - 6 && f < cCard ? (Math.floor(f / 8) % 2 ? 1 : 0.3) : 0;
  const outK = ramp(f, dur - 10, dur);

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><MatterDefs /><X45Defs /></defs>
        {shot}
        <CompareCard k={card} g={ease(ramp(f, cCard + 8, cCard + 40))} phone={<Phone />} car={<SportsCar parts={5} />} />
        {titleK > 0 ? (
          <g transform={`translate(540 220) scale(${titleK}) translate(-540 -220)`}>
            <text x={540} y={210} textAnchor="middle" fontFamily={SERIF} fontSize={88} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">EVERY CREATION</text>
            <text x={540} y={315} textAnchor="middle" fontFamily={SERIF} fontSize={88} fill="#ff7a4a" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">HAS A COST!</text>
          </g>
        ) : null}
        {f < cCard ? (
          <g opacity={ramp(f, cHuge - 6, cHuge + 6)}>
            <EnergyMeter x={300} y={470} level={energy} s={0.78} label="ENERGY (FICTIONAL)" />
            <EnergyMeter x={790} y={470} level={mat} s={0.78} label="LOCAL MATERIAL" />
          </g>
        ) : null}
        {warnK > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="none" stroke="#ff3a2a" strokeWidth={18} opacity={0.5 * warnK} /> : null}
        <FilmLook f={f} grain={0.05} />
        {f >= dur - 10 && f < dur - 6 ? <rect width={1080} height={1920} fill="#fff" opacity={0.7} /> : null}
        {outK > 0 ? <rect width={1080} height={1920} fill="#000" opacity={outK * 0.9} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
