// S5 — TIME STOPS FOR THEM. NOT FOR YOU. (0:52–1:08). Darker. She waves a hand in front of a frozen friend caught
// mid-laugh — no reaction. She throws her weight against a frozen car — it barely moves ("STILL HEAVY"). She sits
// alone on a curb: her watch keeps running (hours pass for her), her energy drains, a little grey creeps into her
// hair. Wide shot of the whole frozen street: only she moves. Subtle impact.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TimeDefs, CityIntersection, FreezeTint, TimeField } from "../doc/timefreeze";
import { EnergyMeter } from "../doc/electric";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { Tag, Watch, CarSide } from "../doc/x_s45";

const T0 = 400;
const mixHex = (a: string, b: string, u: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const c = (sh: number) => Math.round(((pa >> sh) & 255) + ((((pb >> sh) & 255) - ((pa >> sh) & 255)) * u));
  return `rgb(${c(16)},${c(8)},${c(0)})`;
};

export const S5Catch: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cNobody = wcue(10, 4, "S5");
  const cCar = wcue(11, 0, "S5") - 8;
  const cMassive = wcue(11, 4, "S5");
  const cSit = wcue(12, 0, "S5") - 8;
  const cTired = wcue(12, 10, "S5");
  const cAge = wcue(12, 13, "S5");
  const cWide = dur - 78;
  const titleK = pop(f - 6, 10);

  let shot: React.ReactNode;
  let overlay: React.ReactNode = null;
  if (f < cCar) {
    const u = ramp(f, 0, cCar);
    const wave = f > cNobody - 20 ? Math.sin(f * 0.55) * 30 : 0;
    shot = (
      <g transform={cam(lerp(1.15, 1.35, eio(u)), lerp(560, 540, u), 1330)}>
        <CityIntersection t={T0} frozen={1} hy={1100} />
        <FreezeTint k={1} />
        <rect x={-1000} y={-1000} width={3080} height={3920} fill="#04060a" opacity={0.3} />
        <Person outfit="modern" x={390} y={1820} h={660} c="#3a6a8a" c2="#2a2a30" skin="#e0b48c" hair="#6a4a2a" mood="smile" aR={120} eR={50} aL={20} t={T0} />
        <TimeField x={720} y={1820} h={660} f={f} k={0.35} />
        <Person {...CAST.still} x={720} y={1820} h={660} t={f} mood={f > cNobody + 10 ? "worried" : "neutral"} flip aR={95 + wave} eR={40} />
      </g>
    );
    overlay = <Tag x={540} y={1700} text="NO REACTION" c="#cfd8e0" size={34} sub="FROZEN PEOPLE CAN'T SEE OR HEAR YOU" k={ease(ramp(f, cNobody + 6, cNobody + 16))} />;
  } else if (f < cSit) {
    const push = ramp(f, cCar + 6, cMassive + 30), back = ease(ramp(f, cMassive + 36, cMassive + 56));
    const carShift = 4 * ease(push);
    const strain = Math.sin(f * 0.9) * 2 * (1 - back);
    const px = lerp(150, 40, back);
    shot = (
      <g transform={cam(lerp(1.0, 1.08, eio(ramp(f, cCar, cSit))), 520, 1450)}>
        <CityIntersection t={T0} frozen={1} hy={1100} />
        <FreezeTint k={1} />
        <rect x={-1000} y={-1000} width={3080} height={3920} fill="#04060a" opacity={0.25} />
        <CarSide x={560 - carShift} y={1830} s={1.1} c="#2a5ac8" />
        <g transform={`rotate(${lerp(16, 0, back)} ${px} 1830) translate(${strain} 0)`}>
          <Person {...CAST.still} flip x={px} y={1830} h={600} t={f} mood="worried" aR={lerp(92, 10, back)} aL={lerp(30, 10, back)} eR={10} eL={lerp(60, 10, back)} />
        </g>
      </g>
    );
    const gk = ease(ramp(f, cMassive - 4, cMassive + 8));
    overlay = (
      <g opacity={gk}>
        <rect x={110} y={420} width={860} height={300} rx={20} fill="rgba(6,10,18,0.82)" stroke="#cfd8e0" strokeWidth={3} />
        <text x={150} y={490} fontFamily="Montserrat" fontWeight={800} fontSize={32} fill="#ffcf5a">HER PUSH ≈ 300 N</text>
        <rect x={150} y={510} width={60 * gk} height={30} rx={6} fill="#ffcf5a" />
        <text x={150} y={600} fontFamily="Montserrat" fontWeight={800} fontSize={32} fill="#7fd0ff">CAR ≈ 1,500 kg</text>
        <rect x={150} y={620} width={760 * gk} height={30} rx={6} fill="#7fd0ff" />
        <text x={930} y={700} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#ff8a7a">STILL HEAVY — MASS DOESN'T PAUSE</text>
      </g>
    );
  } else if (f < cWide) {
    const u = ramp(f, cSit, cWide);
    const tired = ease(ramp(f, cTired - 10, cTired + 20)), age = ease(ramp(f, cAge - 6, cAge + 30));
    const minutes = (f - cSit) * 9;
    shot = (
      <g transform={cam(lerp(1.0, 1.12, eio(u)), 540, 1250)}>
        <CityIntersection t={T0} frozen={1} hy={1100} />
        <FreezeTint k={1} />
        <rect x={-1000} y={-1000} width={3080} height={3920} fill="#04060a" opacity={0.4} />
        <g transform={`translate(0 ${tired * 18})`}>
          <Person {...CAST.still} hair={mixHex("#16100c", "#8a8680", age * 0.55)} x={540} y={1700} h={640} t={f} mood={tired > 0.3 ? "worried" : "neutral"} aL={14} aR={14} eL={40 - tired * 10} eR={40 - tired * 10} />
        </g>
        {/* the curb she sits on hides her legs; thighs + shins in front */}
        <rect x={-1000} y={1380} width={3080} height={60} fill="#8a8a84" />
        <rect x={-1000} y={1440} width={3080} height={1600} fill="#2a2d32" />
        <g transform={`translate(0 ${tired * 18})`}>
          <rect x={470} y={1352} width={190} height={52} rx={24} fill="#2a3040" />
          <rect x={612} y={1360} width={46} height={200} rx={20} fill="#2a3040" />
          <rect x={470} y={1360} width={44} height={200} rx={20} fill="#2a3040" />
          <ellipse cx={646} cy={1566} rx={40} ry={14} fill="#1a1412" /><ellipse cx={500} cy={1566} rx={40} ry={14} fill="#1a1412" />
        </g>
        <Dust f={f} n={30} op={0.3} />
      </g>
    );
    overlay = (
      <g>
        <g opacity={ease(ramp(f, cSit + 4, cSit + 14))}>
          <Watch x={790} y={560} r={130} minutes={minutes} />
          <text x={790} y={800} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={24} fill="#eaf6ff">HOURS PASS — ONLY FOR HER</text>
        </g>
        <EnergyMeter x={540} y={1700} level={lerp(0.85, 0.15, ramp(f, cSit, cWide - 10))} label="HER ENERGY" k={ease(ramp(f, cSit + 10, cSit + 20))} s={0.9} />
        <Tag x={290} y={560} text="HER CLOCK" c="#ffcf5a" size={30} sub="KEEPS RUNNING" k={age} />
      </g>
    );
  } else {
    const u = ramp(f, cWide, dur);
    shot = (
      <g transform={cam(lerp(0.95, 0.68, eio(u)), 540, lerp(1350, 1300, u))}>
        <CityIntersection t={T0} frozen={1} hy={1100} />
        <rect x={-1000} y={2450} width={3080} height={1000} fill="#24272c" />
        <FreezeTint k={1} />
        <rect x={-1000} y={-1000} width={3080} height={3920} fill="#04060a" opacity={0.3} />
        <TimeField x={300 + (f - cWide) * 1.6} y={1960} h={230} f={f} k={0.6} />
        <Person {...CAST.still} x={300 + (f - cWide) * 1.6} y={1960} h={230} t={f} walk={f * 0.25} mood="neutral" />
      </g>
    );
    overlay = <Tag x={540} y={1720} text="ONLY SHE MOVES" c="#cfd8e0" size={30} k={ease(ramp(f, cWide + 8, cWide + 18))} />;
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><TimeDefs /></defs>
        {shot}
        {overlay}
        {(f < cCar || f >= cWide) && titleK > 0 ? (
          <g transform={`translate(540 250) scale(${titleK}) translate(-540 -250)`}>
            <text x={540} y={220} textAnchor="middle" fontFamily={SERIF} fontSize={78} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">TIME STOPS FOR THEM.</text>
            <text x={540} y={320} textAnchor="middle" fontFamily={SERIF} fontSize={78} fill="#ff8a7a" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">NOT FOR YOU.</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {f > dur - 5 ? <rect width={1080} height={1920} fill="#dff2ff" opacity={0.5 * ramp(f, dur - 5, dur - 3)} /> : null}
        {f > dur - 14 ? <rect width={1080} height={1920} fill="#000" opacity={0.6 * ramp(f, dur - 14, dur)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
