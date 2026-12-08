// S3 — 30 METRES TALL! (0:21–0:35). Open, reinforced concrete pad outside a modern city (18 px per metre). She looks
// toward the skyline, then grows continuously 1.7 m → house height → above the trees → 30 m while the camera tracks
// up and pulls back. The distant city is drawn with a pinhole horizon at her eye level, so as she rises the skyline
// sinks toward her eye line; cars on the road shrink to toys; birds cross at shoulder height. Nothing is touched.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ScaleDefs, ShiftFX, HeightTag } from "../doc/scale";
import { X23Defs, FarCity, NearField, Flock } from "../doc/x_s23";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop, clamp } from "../kit/common";
import { wcue } from "../timing";

const PXM = 18, GY = 1500, CX = 540;
const logLerp = (a: number, b: number, u: number) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * u);

export const S3Giant: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cClose = 46;
  const g0 = wcue(5, 0, "S3") - 8;           // "Grow"
  const g1 = wcue(5, 6, "S3") + 4;           // reaches 30 m on "buildings"
  const cTiny = wcue(5, 8, "S3");            // "tiny"
  const cCity = wcue(5, 12, "S3");           // "city opens up"
  const gu = eio(ramp(f, g0, g1));
  const Hm = logLerp(1.7, 30, gu);
  const h = Hm * PXM;

  // camera
  let z: number, cy: number, cx = CX;
  if (f < cClose) {
    const u = ramp(f, 0, cClose);
    z = lerp(2.0, 2.6, u); cy = GY - 140; cx = lerp(560, 540, u);
  } else if (f < g1) {
    const K = lerp(640, 520, gu);            // her on-screen height while growing
    z = K / h; cy = GY - 0.55 * h;
  } else {
    const u = eio(ramp(f, g1, dur));
    z = lerp(520 / h, 0.74, u);
    cy = lerp(GY - 0.55 * h, GY - 0.6 * h, u);
    cx = CX + Math.sin(ramp(f, g1, dur) * Math.PI) * 40;
  }
  const sy = (wy: number) => 960 + (wy - cy) * z;
  const eyeM = Math.max(1.6, 0.93 * Hm);
  const hy = sy(GY - eyeM * PXM);

  const growing = f >= g0 - 4 && f <= g1 + 6;
  const tagK = ramp(f, g0 - 10, g0);
  const titleK = pop(f - (g1 - 6), 10);
  const mark = (m: number, label: string) => {
    const k = ramp(f, g0, g0 + 6) * (1 - ramp(f, g1 + 6, g1 + 20)) * (Hm > m * 0.8 ? 1 : 0.4);
    if (k <= 0) return null;
    const y = GY - m * PXM;
    return (
      <g opacity={k}>
        <line x1={CX - 30 * PXM} y1={y} x2={CX + 30 * PXM} y2={y} stroke="#ffffff" strokeWidth={2 / z} strokeDasharray={`${12 / z} ${10 / z}`} opacity={0.75} />
        <text x={CX + 24 * PXM} y={y - 8 / z} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={30 / z} fill="#fff" stroke="#1a2a3a" strokeOpacity={0.6} strokeWidth={5 / z} paintOrder="stroke">{label}</text>
      </g>
    );
  };

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ScaleDefs /><X23Defs /></defs>
        <FarCity f={f} hy={hy} eye={eyeM} />
        <g transform={cam(z, cx, cy)}>
          <NearField f={f} gy={GY} cx={CX} pxm={PXM} />
          {mark(9, "HOUSE ≈ 9 m")}
          {mark(12, "TREES ≈ 12 m")}
          <ShiftFX x={CX} y={GY} h={h} f={f} k={growing ? 0.85 : 0} dir={1} />
          <Person {...CAST.shifter} x={CX} y={GY} h={h} t={f} mood={f > g1 ? "smile" : "neutral"} aL={f > cCity ? 20 : 6} aR={f > cCity ? 20 : 6} />
          {f > g1 - 10 ? <Flock f={f - g1} x0={CX - 60 * PXM} y={GY - 0.8 * 30 * PXM} s={9} n={7} sp={5.5} /> : null}
          {f > cCity - 20 ? <Flock f={f - cCity} x0={CX + 50 * PXM} y={GY - 0.68 * 30 * PXM} s={8} n={5} dir={-1} sp={4.5} /> : null}
        </g>
        {/* a few low clouds drifting past her head once she is tall */}
        {f > g1 ? [0, 1].map((i) => <ellipse key={i} cx={((i * 700 + (f - g1) * 3) % 1600) - 300} cy={sy(GY - (31 + i * 4) * PXM)} rx={220} ry={34} fill="#fff" opacity={0.35 * ease(ramp(f, g1, g1 + 20))} />) : null}
        {titleK > 0 ? (
          <g transform={`translate(540 250) scale(${titleK}) translate(-540 -250)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={124} fill="#fff" stroke="#1a2a3a" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">30 METRES</text>
            <text x={540} y={355} textAnchor="middle" fontFamily={SERIF} fontSize={124} fill="#ffd23f" stroke="#1a2a3a" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">TALL!</text>
          </g>
        ) : null}
        {f > cTiny - 4 && f < cTiny + 60 ? (
          <text x={540} y={1640} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={3} fill="#fff" stroke="#1a2a3a" strokeOpacity={0.6} strokeWidth={5} paintOrder="stroke" opacity={ease(ramp(f, cTiny - 4, cTiny + 6)) * (1 - ramp(f, cTiny + 48, cTiny + 60))}>CARS ≈ 4.5 m · HER ≈ 30 m</text>
        ) : null}
        <HeightTag x={540} y={1760} cm={Hm * 100} k={tagK} />
        <FilmLook f={f} grain={0.04} />
        {f < 3 ? <rect width={1080} height={1920} fill="#fff" opacity={0.8 * (1 - f / 3)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
export const _unused = clamp;
