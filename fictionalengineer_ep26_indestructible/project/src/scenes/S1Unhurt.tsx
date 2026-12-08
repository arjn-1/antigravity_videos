// S1 — NOTHING CAN HURT YOU! (0:00–0:11). She stands alone in a vast abandoned test hall; a controlled structural
// test collapses in the distance and a wall of dust and debris rushes at the camera — slow motion as it engulfs her —
// she's unharmed. Extreme close-up of her calm face in drifting dust; her hand on rough broken concrete, skin
// intact, "PHYSICAL DAMAGE: ZERO"; powerful push-in.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ImpactDefs, TestHall, DustWave, Chunks, DustBurst, Shockwave, Concrete, DamageReadout } from "../doc/impact";
import { BigHand } from "../doc/electric";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#c08a64", SLEEVE = "#5a6a3a";

export const S1Unhurt: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const COL = 12;                                  // collapse starts
  const cFace = wcue(1, 0, "S1") - 6;              // "Fire, crushing…"
  const cHand = wcue(1, 5, "S1") - 4;              // "your body would survive"
  const cPush = wcue(2, 0, "S1") - 4;              // "You'd become completely indestructible"
  const titleK = pop(f - 6, 10);
  // slow motion: time runs at 0.3× while the wave engulfs her
  const slow = (t: number) => (t < 50 ? t : 50 + (t - 50) * 0.3);
  const tt = slow(Math.max(0, f - COL));

  let shot: React.ReactNode;
  let readK = 0;
  if (f < cFace) {
    const front = lerp(1500, -700, ramp(tt, 10, 90));
    shot = (
      <g transform={cam(lerp(1.0, 1.12, f / cFace), 540, 1150)}>
        <TestHall f={f} />
        <Chunks ox={680} oy={1000} t={tt} n={22} spread={700} size={50} g={0.5} />
        <DustBurst x={680} y={1500} u={ramp(tt, 0, 40)} s={1.3} />
        <Shockwave x={680} y={1500} u={ramp(tt, 2, 30)} R={1400} />
        <Person {...CAST.iron} x={420} y={1560} h={560} t={f} mood="neutral" />
        <DustWave f={f} frontX={front} k={ramp(tt, 8, 20)} y0={500} y1={1900} dir={-1} />
        <DustWave f={f + 40} frontX={front + 300} k={0.7 * ramp(tt, 14, 26)} y0={900} y1={1900} dir={-1} />
        <Chunks ox={900} oy={1250} t={Math.max(0, tt - 30)} n={12} spread={1100} size={36} seed={9} g={0.2} />
      </g>
    );
  } else if (f < cHand) {
    const u = ramp(f, cFace, cHand);
    shot = (
      <g transform={cam(lerp(1.0, 1.08, u), 540, 960)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#6a6458" />
        <g transform="translate(540 3600)"><Person {...CAST.iron} x={0} y={0} h={3400} t={f} mood="neutral" /></g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#9a8c78" opacity={0.25} />
        <Dust f={f} n={90} />
        <Chunks ox={-80} oy={700} t={(f - cFace) * 0.25 + 10} n={10} spread={1500} size={24} seed={13} g={0.05} />
      </g>
    );
  } else if (f < cPush) {
    const u = ramp(f, cHand, cPush);
    readK = ease(ramp(f, cHand + 10, cHand + 20));
    shot = (
      <g transform={cam(lerp(1.15, 1.0, eio(u)), 540, 1000)}>
        <Concrete x={-500} y={-500} w={2100} h={2900} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.2} />
        <BigHand x={lerp(520, 540, u)} y={lerp(1520, 1460, ease(ramp(f, cHand, cHand + 12)))} s={1.7} rot={-8} skin={SKIN} sleeve={SLEEVE} spread={0.12} />
        <Dust f={f} n={40} />
      </g>
    );
  } else {
    const u = ramp(f, cPush, dur);
    shot = (
      <g transform={cam(lerp(1.0, 2.0, eio(u)), lerp(540, 420, u), lerp(1150, 1170, u))}>
        <TestHall f={f} />
        <DustWave f={f} frontX={-1600} k={0.35} y0={900} y1={1900} />
        <Person {...CAST.iron} x={420} y={1560} h={560} t={f} mood="neutral" />
        <Dust f={f} n={60} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ImpactDefs /></defs>
        {shot}
        {titleK > 0 && f < cFace ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={112} fill="#fff" stroke="#1a1610" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">NOTHING CAN</text>
            <text x={540} y={350} textAnchor="middle" fontFamily={SERIF} fontSize={112} fill="#ffd23f" stroke="#1a1610" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">HURT YOU!</text>
          </g>
        ) : null}
        <DamageReadout x={540} y={300} k={readK} />
        <FilmLook f={f} grain={0.05} />
        {f >= COL && f < COL + 3 ? <rect width={1080} height={1920} fill="#fff" opacity={0.5} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
