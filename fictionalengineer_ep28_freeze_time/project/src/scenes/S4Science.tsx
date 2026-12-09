// S4 — A FIELD THAT BENDS TIME? (0:36–0:52). Camera pushes in to her raised hand in the frozen street as the
// FICTIONAL time field becomes visible. "If absolutely everything stopped…" → blueprint diagram (REAL physics
// framing): a light ray frozen halfway to her eye, air molecules frozen outside her nose → can't see or breathe.
// "Your power would need a special field…" → the city split by her bubble: outside, rain and people frozen; inside,
// rain falls, air flows into her lungs, light reaches her eyes, a droplet falls through; the boundary pulses.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TimeDefs, CityIntersection, Rain, TimeField, FreezeTint, Raindrop } from "../doc/timefreeze";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";
import { Blueprint, Tag, Profile, PROFILE } from "../doc/x_s45";

const T0 = 400;                      // the frozen world-clock instant
const SX = 540, SY = 1820, SH = 640;

export const S4Science: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cDiag = wcue(8, 0, "S4") - 8;          // "If absolutely everything stopped"
  const cLight = wcue(8, 5, "S4");
  const cAir = wcue(8, 7, "S4");
  const cSee = wcue(8, 13, "S4");
  const cSplit = wcue(9, 0, "S4") - 8;         // "Your power would need a special field"
  const cField = wcue(9, 6, "S4");
  const titleA = pop(f - 8, 10);
  const titleC = pop(f - cSplit - 4, 10);

  let shot: React.ReactNode;
  if (f < cDiag) {
    const u = eio(ramp(f, 0, cDiag - 4));
    const hy = SY - SH * 0.47;
    shot = (
      <g transform={cam(lerp(1.0, 1.9, u), lerp(540, 610, u), lerp(1150, hy, u))}>
        <CityIntersection t={T0} frozen={1} hy={1100} />
        <FreezeTint k={1} />
        <TimeField x={SX} y={SY} h={SH} f={f} k={ease(ramp(f, 30, 60))} />
        <Person {...CAST.still} x={SX} y={SY} h={SH} t={f} mood="neutral" aR={lerp(10, 70, ease(ramp(f, 10, 40)))} eR={lerp(10, 80, ease(ramp(f, 10, 40)))} />
        <Dust f={f} n={30} op={0.4} />
      </g>
    );
  } else if (f < cSplit) {
    // blueprint: if ALL of time stopped
    const u = ramp(f, cDiag, cSplit);
    const px = 660, py = 780, ps = 1.1;
    const eye = [px + PROFILE.eye[0] * ps, py + PROFILE.eye[1] * ps];
    const nose = [px + PROFILE.nose[0] * ps, py + PROFILE.nose[1] * ps];
    const lamp = [110, 640];
    const half = [lamp[0] + (eye[0] - lamp[0]) * 0.5, lamp[1] + (eye[1] - lamp[1]) * 0.5];
    const R = rng(4);
    const lk = ease(ramp(f, cLight - 4, cLight + 8)), ak = ease(ramp(f, cAir - 4, cAir + 8)), xk = ease(ramp(f, cSee - 4, cSee + 6));
    shot = (
      <g transform={cam(lerp(1.0, 1.06, eio(u)), 540, 960)}>
        <Blueprint f={f} />
        <Profile x={px} y={py} s={ps} eyeLit={0} lungFill={0} />
        {/* lamp + frozen ray */}
        <g transform={`translate(${lamp[0]} ${lamp[1]})`}><circle r={34} fill="#fff2c0" /><circle r={70} fill="#fff2c0" opacity={0.2} /><rect x={-14} y={30} width={28} height={60} fill="#3a4a5a" /></g>
        <line x1={lamp[0]} y1={lamp[1]} x2={half[0]} y2={half[1]} stroke="#fff2c0" strokeWidth={6} strokeDasharray="22 14" opacity={0.9} />
        {Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={lamp[0] + (half[0] - lamp[0]) * (0.2 + i * 0.2)} cy={lamp[1] + (half[1] - lamp[1]) * (0.2 + i * 0.2)} r={9} fill="#fffbe8" />)}
        <line x1={half[0]} y1={half[1]} x2={eye[0] - 20} y2={eye[1]} stroke="#fff2c0" strokeWidth={3} strokeDasharray="4 16" opacity={0.25} />
        <text x={half[0]} y={half[1] - 30} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#fff2c0" opacity={lk}>LIGHT · STOPPED</text>
        {/* frozen air molecules outside the nose */}
        {Array.from({ length: 22 }).map((_, i) => { const x = nose[0] - 60 - R() * 280, y = nose[1] - 80 + R() * 200; return <g key={i} opacity={0.4 + 0.6 * ak}><circle cx={x} cy={y} r={10} fill="#7fd0ff" /><circle cx={x + 14} cy={y + 4} r={10} fill="#7fd0ff" opacity={0.8} /></g>; })}
        {/* X marks on eye + lungs */}
        {xk > 0 ? <g opacity={xk} stroke="#ff4a3a" strokeWidth={10} strokeLinecap="round">
          <path d={`M${eye[0] - 34},${eye[1] - 34} L${eye[0] + 34},${eye[1] + 34} M${eye[0] + 34},${eye[1] - 34} L${eye[0] - 34},${eye[1] + 34}`} />
          <path d={`M${px - 60},${py + 420} L${px + 60},${py + 540} M${px + 60},${py + 420} L${px - 60},${py + 540}`} />
        </g> : null}
        <Tag x={540} y={300} text="IF ALL OF TIME STOPPED" c="#ffcf5a" size={40} sub="REAL PHYSICS: LIGHT & AIR WOULD FREEZE TOO" k={ease(ramp(f, cDiag, cDiag + 10))} />
        <Tag x={540} y={1640} text="NO LIGHT REACHES THE EYE" c="#fff2c0" size={32} k={lk} />
        <Tag x={540} y={1760} text="NO AIR INTO THE LUNGS" c="#7fd0ff" size={32} k={ak} />
      </g>
    );
  } else {
    // split: outside frozen vs inside flowing
    const u = ramp(f, cSplit, dur);
    const fy = 1400, Rr = 360 * (1 + 0.12 * ease(ramp(f, cField, cField + 12)) * Math.sin(Math.PI * ramp(f, cField, cField + 30))) * (1 + 0.025 * Math.sin(f * 0.12));
    const R = rng(7);
    const dropY = lerp(1080, 1700, ((f - cSplit) % 50) / 50);
    shot = (
      <g transform={cam(lerp(1.08, 1.0, eio(u)), 540, lerp(1060, 1000, u))}>
        <CityIntersection t={T0} frozen={1} hy={1100} />
        <FreezeTint k={1} />
        <rect x={-1000} y={-1000} width={3080} height={3920} fill="#04080e" opacity={0.35} />
        <clipPath id="s4in"><circle cx={SX} cy={fy} r={Rr} /></clipPath>
        <g clipPath="url(#s4in)">
          <rect x={0} y={0} width={1080} height={1920} fill="#2a3a4a" opacity={0.35} />
          <Rain t={f} frozen={0} n={120} op={0.9} />
          {/* air flowing into her nose */}
          {Array.from({ length: 16 }).map((_, i) => { const p = ((f * 0.02 + i / 16) % 1); const sx = 260 + R() * 160, sy = 1160 + R() * 260; const nx = SX - 30, ny = SY - SH * 0.83; return <circle key={i} cx={sx + (nx - sx) * p} cy={sy + (ny - sy) * p} r={7} fill="#7fd0ff" opacity={0.9 * (1 - p * 0.5)} />; })}
          {/* light rays reaching her eye */}
          {[0, 1, 2].map((i) => <line key={`l${i}`} x1={860} y1={1080 + i * 40} x2={SX + 20} y2={SY - SH * 0.865} stroke="#fff2c0" strokeWidth={4} strokeDasharray="20 18" strokeDashoffset={-f * 6} opacity={0.8} />)}
          <Raindrop x={720} y={dropY} r={16} />
        </g>
        <circle cx={SX} cy={fy} r={Rr} fill="none" stroke="#dff2ff" strokeWidth={4} strokeDasharray="10 14" strokeDashoffset={-f * 2} opacity={0.85} />
        {Array.from({ length: 24 }).map((_, i) => { const a = (i / 24) * Math.PI * 2 + f * 0.015; return <circle key={i} cx={SX + Math.cos(a) * Rr} cy={fy + Math.sin(a) * Rr} r={4} fill="#fff" opacity={0.75} />; })}
        <Person {...CAST.still} x={SX} y={SY} h={SH * 0.9} t={f} mood="neutral" aR={40 + 25 * Math.sin(f * 0.08)} eR={50} />
        <Tag x={300} y={560} text="OUTSIDE: FROZEN" c="#cfd8e0" size={30} k={ease(ramp(f, cSplit + 6, cSplit + 16))} />
        <Tag x={540} y={1760} text="INSIDE: TIME FLOWS" c="#7fd0ff" size={34} sub="FICTIONAL TIME FIELD — AIR, LIGHT & WATER KEEP MOVING" k={ease(ramp(f, cField - 6, cField + 6))} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><TimeDefs /></defs>
        {shot}
        {f < cDiag && titleA > 0 ? (
          <g transform={`translate(540 260) scale(${titleA}) translate(-540 -260)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">A FIELD THAT</text>
            <text x={540} y={340} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#7fd0ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">BENDS TIME?</text>
          </g>
        ) : null}
        {f < cDiag && f > 40 ? <Tag x={540} y={1700} text="FICTIONAL TIME FIELD" c="#7fd0ff" size={32} k={ease(ramp(f, 40, 52))} /> : null}
        {f >= cSplit && titleC > 0 ? (
          <g transform={`translate(540 260) scale(${titleC}) translate(-540 -260)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">A FIELD THAT</text>
            <text x={540} y={325} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill="#7fd0ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">BENDS TIME?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        {(f >= cDiag && f < cDiag + 3) || (f >= cSplit && f < cSplit + 3) ? <rect width={1080} height={1920} fill="#dff2ff" opacity={0.35} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
