// S4 — THE INDESTRUCTIBLE HUMAN BODY (0:36–0:52). Push toward her and "through the skin" into a clean anatomy view
// (skin, muscles, skeleton, organs) synced to "cells, bones, organs"; zoom into tissue: cells wrapped in a FICTIONAL
// protective lattice that spreads a stress wave like a net; a bone takes a huge load without fracturing; then a
// slow-motion concrete block hits her and a subtle field spreads the force — she slides back (momentum), unharmed.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ImpactDefs, TestHall, Chunks, DustBurst, DamageReadout } from "../doc/impact";
import { ClimateDefs, Shield } from "../doc/climate";
import { X45Defs, Anatomy, CellField, BoneInset, Chip } from "../doc/x_s45";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

export const S4Body: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cCells = wcue(8, 1, "S4"), cBones = wcue(8, 2, "S4"), cOrg = wcue(8, 4, "S4");
  const cMicro = wcue(9, 0, "S4") - 4;
  const cDef = wcue(9, 3, "S4"), cPrev = wcue(9, 6, "S4"), cExt = wcue(9, 7, "S4");
  const cImpact = wcue(9, 10, "S4") - 6;
  const titleK = pop(f - 30, 10) * (1 - ramp(f, cMicro - 8, cMicro));

  let shot: React.ReactNode;
  let over: React.ReactNode = null;
  if (f < cMicro) {
    const reveal = ease(ramp(f, 14, 34));                // through the skin
    const zoomIn = eio(ramp(f, cMicro - 40, cMicro));    // into the arm tissue at the end
    const FX = 540, FY = 1840, H = 1150;
    const tx = FX + (-150 * H) / 1000, ty = FY + (-620 * H) / 1000;
    const z = lerp(lerp(1.0, 1.06, ramp(f, 34, cMicro - 40)), 9, zoomIn);
    const hi = f >= cOrg ? "organs" : f >= cBones ? "bones" : f >= cCells ? "cells" : "";
    shot = (
      <g transform={cam(z, lerp(540, tx, zoomIn), lerp(lerp(960, 1010, reveal), ty, zoomIn))}>
        <rect x={-1200} y={-1200} width={3500} height={4400} fill="url(#x5-lab)" />
        {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-200 + i * 110} y1={-200} x2={-200 + i * 110} y2={2400} stroke="#12324a" strokeWidth={2} opacity={0.6} />)}
        {Array.from({ length: 24 }).map((_, i) => <line key={`h${i}`} x1={-300} y1={-200 + i * 110} x2={1400} y2={-200 + i * 110} stroke="#12324a" strokeWidth={2} opacity={0.6} />)}
        <g opacity={1 - reveal}><Person {...CAST.iron} x={FX} y={FY} h={H * 0.98} t={f} mood="neutral" /></g>
        <g opacity={reveal}><Anatomy x={FX} y={FY} H={H} f={f} hi={hi} /></g>
        {/* reveal ring sweeping down the body */}
        {reveal > 0 && reveal < 1 ? <line x1={200} x2={880} y1={FY - H + H * reveal} y2={FY - H + H * reveal} stroke="#9fe8ff" strokeWidth={4} opacity={0.8} /> : null}
      </g>
    );
    over = (
      <g opacity={1 - zoomIn}>
        <Chip x={830} y={560} text="CELLS" k={ramp(f, cCells, cCells + 6) * (f < cBones + 30 ? 1 : 0.4)} c="#ffd98a" />
        <Chip x={830} y={660} text="BONES" k={ramp(f, cBones, cBones + 6) * (f < cOrg + 20 ? 1 : 0.4)} c="#fff6d8" />
        <Chip x={830} y={760} text="ORGANS" k={ramp(f, cOrg, cOrg + 6)} c="#ff9aa8" />
      </g>
    );
  } else if (f < cImpact) {
    const u = ramp(f, cMicro, cImpact);
    const lat = ease(ramp(f, cDef - 6, cDef + 10));
    const stress = ramp(f, cPrev, cPrev + 70);
    const press = ease(ramp(f, cPrev - 4, cPrev + 10)) * (1 - ramp(f, cPrev + 70, cPrev + 84));
    shot = (
      <g transform={cam(lerp(1.15, 1.0, eio(u)), 540, 900)}>
        <CellField cx={540} cy={900} f={f} lattice={lat} stress={stress} press={press} />
        {/* external force pressing from the left */}
        {press > 0 ? <g opacity={press}>{[0, 1, 2].map((i) => <path key={i} d={`M${-40 + Math.sin(f * 0.3 + i) * 6},${600 + i * 200} l120,0 m-30,-26 l30,26 l-30,26`} stroke="#ff7a5a" strokeWidth={14} fill="none" strokeLinecap="round" />)}</g> : null}
      </g>
    );
    over = (
      <g>
        <Chip x={540} y={200} text="FICTIONAL PROTECTIVE STRUCTURE" k={lat} c="#9fe8ff" size={30} />
        <Chip x={540} y={270} text="NOT REAL BIOLOGY" k={lat} c="#ffd98a" size={24} />
        <Chip x={540} y={1260} text="STRESS SPREADS · CELLS KEEP THEIR SHAPE" k={press} c="#ffd98a" size={24} />
        <BoneInset x={540} y={1720} load={ease(ramp(f, cExt, cExt + 20))} f={f} k={ramp(f, cExt - 6, cExt + 4)} />
      </g>
    );
  } else {
    // slow-motion impact: a huge concrete block hits her; the field spreads the force; she slides back
    const t = f - cImpact;
    const HIT = 44;
    const bx = t < HIT ? lerp(1500, 690, eio(ramp(t, 0, HIT))) : 690 + (t - HIT) * 0.6;
    const slide = t > HIT ? Math.min(90, (t - HIT) * 2.4) : 0;
    const fieldK = ease(ramp(t, 10, 30));
    const ringU = ramp(t, HIT, HIT + 40);
    shot = (
      <g transform={cam(lerp(1.25, 1.1, ramp(t, 0, dur - cImpact)), 520, 1180)}>
        <TestHall f={f} />
        <g transform={`translate(${-slide} 0)`}>
          <Shield x={480} y={1560} h={600} f={f} k={fieldK * 0.9} />
          {ringU > 0 && ringU < 1 ? [0, 1, 2].map((i) => <ellipse key={i} cx={480} cy={1260} rx={200 + 260 * ringU + i * 30} ry={330 + 200 * ringU + i * 24} fill="none" stroke="#bff4ff" strokeWidth={6 * (1 - ringU)} opacity={0.7 * (1 - ringU)} />) : null}
          <Person {...CAST.iron} x={480} y={1560} h={580} t={f} mood="stern" aL={t > HIT ? 40 : 8} aR={t > HIT ? 40 : 8} />
        </g>
        {t < HIT + 4 ? (
          <g transform={`translate(${bx} 1200) rotate(${-8 + t * 0.2})`}>
            <rect x={-150} y={-180} width={300} height={360} fill="#7a766c" stroke="#3a3832" strokeWidth={8} />
            <path d="M-120,-140 L-40,-60 L-80,40 M60,-160 L20,-40 L90,60" stroke="#4a463e" strokeWidth={6} fill="none" />
          </g>
        ) : null}
        {t >= HIT ? <Chunks ox={640} oy={1200} t={(t - HIT) * 0.35} n={24} spread={900} size={60} seed={21} g={0.25} /> : null}
        <DustBurst x={640} y={1500} u={ramp(t, HIT, HIT + 60)} s={1} />
        {/* slide marks on the floor */}
        {slide > 4 ? <path d={`M${480 - slide - 40},1566 L${480},1566`} stroke="#1e1c18" strokeWidth={6} opacity={0.6} /> : null}
      </g>
    );
    over = (
      <g>
        <Chip x={540} y={200} text="SLOW MOTION" k={ramp(t, 0, 8) * (1 - ramp(t, HIT, HIT + 6))} c="#cfd8e0" size={24} />
        <DamageReadout x={540} y={300} k={ramp(t, HIT + 20, HIT + 30)} label="BODY DAMAGE" value="NONE" />
        <Chip x={540} y={400} text="FORCE SPREAD · BODY STILL PUSHED BACK" k={ramp(t, HIT + 30, HIT + 40)} c="#ffd98a" size={24} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ImpactDefs /><ClimateDefs /><X45Defs /></defs>
        {shot}
        {over}
        {titleK > 0 ? (
          <g transform={`translate(540 260) scale(${titleK}) translate(-540 -260)`}>
            <text x={540} y={220} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#fff" stroke="#06121c" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">THE INDESTRUCTIBLE</text>
            <text x={540} y={330} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#9fe8ff" stroke="#06121c" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">HUMAN BODY</text>
          </g>
        ) : null}
        <Dust f={f} n={20} op={0.25} />
        <FilmLook f={f} grain={0.04} />
        {f >= cMicro - 2 && f < cMicro + 2 ? <rect width={1080} height={1920} fill="#fff" opacity={0.4} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
