// S1 — NOTHING CAN BLOCK YOU! (0:00–0:09). Modern building interior. He touches a thick concrete wall; a ripple
// spreads from his palm and a blue-silver sweep runs over his body; his hand sinks into the concrete (it stays
// whole, a faint ghost of the hand visible inside); he walks straight through — side view, body whole, ghosted
// only inside the wall; shocked close-up; then the camera follows him through the wall into the next room.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PhaseDefs, PhasingPerson, Wall, ContactRipple, Boundary } from "../doc/phase";
import { BigHand } from "../doc/electric";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#c89068", SLEEVE = "#3e5068";
const FLOOR = 1600, WX0 = 540, WX1 = 760;

export const Room: React.FC<{ f: number; tint?: string }> = ({ f, tint = "#2a2e36" }) => (
  <g>
    <rect x={-1500} y={-1500} width={4000} height={FLOOR + 1500} fill={tint} />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-1200 + i * 420} y={260} width={260} height={30} rx={8} fill="#e8eef4" opacity={0.85} />)}
    {Array.from({ length: 9 }).map((_, i) => <path key={`s${i}`} d={`M${-1200 + i * 420},290 L${-1300 + i * 420},${FLOOR} L${-800 + i * 420},${FLOOR} L${-940 + i * 420},290 Z`} fill="#fff" opacity={0.035} />)}
    <rect x={-1500} y={FLOOR} width={4000} height={1500} fill="#3a3e44" />
    {Array.from({ length: 30 }).map((_, i) => <line key={`f${i}`} x1={-1500 + i * 140} y1={FLOOR} x2={-1500 + i * 140 - 200} y2={FLOOR + 600} stroke="#2a2e34" strokeWidth={3} />)}
  </g>
);

export const S1Wall: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cHand = 18, cWalk = 52, cFace = wcue(1, 0, "S1") - 6, cFollow = wcue(1, 4, "S1") - 4;
  const titleK = pop(f - 6, 10);

  let shot: React.ReactNode;
  if (f < cHand) {
    // he reaches the wall and touches it (side view); sweep starts
    const u = ramp(f, 0, cHand);
    shot = (
      <g transform={cam(lerp(1.0, 1.15, u), 520, 1250)}>
        <Room f={f} />
        <PhasingPerson id="a" who={CAST.phaser} x={lerp(300, 440, ease(u))} y={FLOOR} h={760} f={f} walk={f * 0.25} wx0={WX0} wx1={WX1} wy0={-1500} wy1={FLOOR + 40} mat="concrete" phase={0.1 * u} sweep={ramp(f, 8, 30)} />
      </g>
    );
  } else if (f < cWalk) {
    // close-up: his hand pushes INTO the concrete (side view): the part inside is a faint ghost
    const u = ease(ramp(f, cHand, cWalk - 4));
    const wx = lerp(300, 520, u);          // wrist x; fingers point right into the wall at x=540
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><DocDefs /><PhaseDefs /></defs>
          <g transform={cam(1.0, 540, 960)}>
            <rect x={-500} y={-500} width={2100} height={2900} fill="#2a2e36" />
            <clipPath id="h1"><rect x={-500} y={-500} width={1040} height={2900} /></clipPath>
            <clipPath id="h2"><rect x={540} y={-500} width={1500} height={2900} /></clipPath>
            <g clipPath="url(#h1)"><BigHand x={wx} y={1000} s={1.6} rot={90} skin={SKIN} sleeve={SLEEVE} spread={0.05} glow={0.6} /></g>
            <Wall x={540} y={-500} w={1100} h={2900} mat="concrete" f={f} />
            <g clipPath="url(#h2)" opacity={0.45}><g filter="url(#ph-blue)"><BigHand x={wx} y={1000} s={1.6} rot={90} skin={SKIN} sleeve={SLEEVE} spread={0.05} /></g></g>
            <Boundary x={540} y0={780} y1={1240} f={f} mat="concrete" k={u > 0.05 ? 1 : 0} />
            <ContactRipple x={545} y={1000} f={f} k={0.6} R={260} />
            <Dust f={f} n={30} />
          </g>
          {titleK > 0 ? <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}><text x={540} y={240} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">NOTHING CAN</text><text x={540} y={360} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#7fd8ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">BLOCK YOU!</text></g> : null}
          <FilmLook f={f} grain={0.04} />
        </svg>
      </AbsoluteFill>
    );
  } else if (f < cFace) {
    // full walk-through, side view
    const u = ramp(f, cWalk, cFace - 2);
    const x = lerp(430, 900, eio(u));
    shot = (
      <g transform={cam(1.08, 620, 1220)}>
        <Room f={f} />
        <PhasingPerson id="b" who={CAST.phaser} x={x} y={FLOOR} h={760} f={f} walk={f * 0.25} wx0={WX0} wx1={WX1} wy0={-1500} wy1={FLOOR + 40} mat="concrete" phase={x > 780 ? 1 - ramp(x, 800, 900) : 1} mood="worried" />
      </g>
    );
  } else if (f < cFollow) {
    const u = ramp(f, cFace, cFollow);
    shot = (
      <g transform={cam(lerp(1.0, 1.08, u), 540, 900)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#2a2e36" />
        <g transform="translate(540 3500)"><Person {...CAST.phaser} x={0} y={0} h={3300} t={f} mood="worried" /></g>
        <Wall x={-500} y={-500} w={300} h={2900} mat="concrete" f={f} />
        <Boundary x={-200} y0={400} y1={1500} f={f} mat="concrete" k={0.5} />
      </g>
    );
  } else {
    // camera follows him through the wall into the next room (track right)
    const u = ramp(f, cFollow, dur);
    const x = lerp(380, 1000, eio(u));
    shot = (
      <g transform={cam(1.35, lerp(420, 1000, eio(u)), 1180)}>
        <Room f={f} />
        <rect x={WX1} y={-1500} width={2000} height={FLOOR + 1500} fill="#384050" opacity={0.6} />
        <PhasingPerson id="c" who={CAST.phaser} x={x} y={FLOOR} h={760} f={f} walk={f * 0.25} wx0={WX0} wx1={WX1} wy0={-1500} wy1={FLOOR} mat="concrete" phase={x > 820 ? 1 - ramp(x, 830, 960) : ramp(x, 380, 480)} mood="smile" />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><PhaseDefs /></defs>
        {shot}
        {titleK > 0 && f < cFace ? <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}><text x={540} y={240} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">NOTHING CAN</text><text x={540} y={360} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#7fd8ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">BLOCK YOU!</text></g> : null}
        <FilmLook f={f} grain={0.04} />
      </svg>
    </AbsoluteFill>
  );
};
