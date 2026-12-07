// S1 — ANIMALS CAN TALK TO YOU? (0:00–0:09). A golden retriever barks at the front gate; its owner ignores it.
// Extreme close-up on the dog's eyes; the decoded meaning appears; an understanding wave travels to him; he
// freezes and turns; a wide shot reveals someone at the gate.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { AnimalDefs, Dog, Decoded, SoundArcs, Link } from "../doc/animals";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

export const Yard: React.FC<{ f: number; gateOpen?: number }> = ({ f, gateOpen = 0 }) => (
  <g>
    <defs>
      <linearGradient id="y-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb4e0" /><stop offset="1" stopColor="#d8ecf4" /></linearGradient>
      <linearGradient id="y-lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6aa24a" /><stop offset="1" stopColor="#3e7a2e" /></linearGradient>
    </defs>
    <rect x={-800} y={-800} width={2700} height={2200} fill="url(#y-sky)" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={((i * 420 + f * 0.4) % 1700) - 300} cy={220 + i * 90} rx={150} ry={40} fill="#fff" opacity={0.7} />)}
    {/* neighbour houses */}
    <rect x={560} y={760} width={420} height={300} fill="#d8c8b0" /><path d="M540,770 L770,600 L1000,770 Z" fill="#8a4a3a" />
    <rect x={-300} y={720} width={360} height={340} fill="#c8d0d8" /><path d="M-320,730 L-120,560 L80,730 Z" fill="#4a5a6a" />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={100 + i * 120} cy={980 + Math.sin(f * 0.03 + i) * 3} r={90} fill={i % 2 ? "#3e7a3a" : "#4a8a42"} />)}
    <rect x={-800} y={1040} width={2700} height={1600} fill="url(#y-lawn)" />
    {/* fence + gate on the right */}
    {Array.from({ length: 26 }).map((_, i) => { const x = -400 + i * 46; return x > 760 && x < 1000 ? null : <path key={i} d={`M${x},1150 l0,-150 l14,-18 l14,18 l0,150 Z`} fill="#f4f0e6" stroke="#cfc8b8" strokeWidth={2} />; })}
    <rect x={-400} y={1030} width={2000} height={14} fill="#e8e2d4" /><rect x={-400} y={1110} width={2000} height={14} fill="#e8e2d4" />
    <g transform={`translate(770 1150) scale(${1 - gateOpen * 0.6} 1)`}>
      <rect x={0} y={-190} width={220} height={190} fill="none" stroke="#5a4030" strokeWidth={10} />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={10 + i * 36} y={-180} width={16} height={170} fill="#6a4a36" />)}
    </g>
    <rect x={760} y={940} width={14} height={220} fill="#4a3424" /><rect x={990} y={940} width={14} height={220} fill="#4a3424" />
    {/* porch steps on the left */}
    <rect x={-300} y={1250} width={520} height={60} fill="#b8a890" /><rect x={-300} y={1310} width={560} height={60} fill="#a8987e" /><rect x={-300} y={1370} width={600} height={70} fill="#98886e" />
  </g>
);

export const S1FirstWords: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cEyes = 62;
  const cTag = wcue(0, 4, "S1") - 4;               // "understand"
  const cTurn = wcue(1, 0, "S1") - 6;
  const cGate = wcue(1, 6, "S1") - 2;
  const bark = (t: number) => Math.max(0, Math.sin(Math.min(Math.PI, ((t % 22) / 8) * Math.PI))) * (t % 22 < 8 ? 1 : 0);
  const b = bark(f);
  const titleK = pop(f - 6, 10);
  const tagK = ramp(f, cTag, cTag + 16);

  let shot: React.ReactNode;
  if (f < cEyes) {
    shot = (
      <g transform={cam(lerp(1.0, 1.08, f / cEyes), 420, 1300)}>
        <Yard f={f} />
        <Person {...CAST.listener} x={140} y={1440} h={640} t={f} mood="neutral" hold="paper" aL={10} />
        <Dog x={470} y={1560} s={1.05} pose="sit" bark={b} look={-8} tail={f * 0.35} />
        <SoundArcs x={720} y={1290} f={f} dir={-25} k={b > 0 ? 1 : 0.3} spread={40} />
      </g>
    );
  } else if (f < cTurn) {
    const u = ramp(f, cEyes, cTurn);
    // extreme close-up: dog's head filling the frame (head centre ≈ dog x+210, y-270 at s)
    const s = 3.6;
    shot = (
      <g transform={cam(lerp(1.0, 1.15, eio(u)), 540, 900)}>
        <Yard f={f} />
        <rect x={-800} y={-800} width={2700} height={3600} fill="#3e7a2e" opacity={0.35} />
        <Dog x={540 - 210 * s + 40} y={900 + 250 * s} s={s} pose="sit" bark={bark(f) * 0.6} look={-8} tail={f * 0.35} />
        <SoundArcs x={540 + 150} y={980} f={f} dir={-15} spread={45} k={0.8} speed={1.4} />
      </g>
    );
  } else if (f < cGate) {
    const u = eio(ramp(f, cTurn, cTurn + 30));
    shot = (
      <g transform={cam(1.25, 330, 1250)}>
        <Yard f={f} />
        <Person {...CAST.listener} x={140} y={1440} h={640} t={f} mood={u > 0.5 ? "worried" : "neutral"} flip={u > 0.5} hold="paper" aL={10} />
        <Dog x={470} y={1560} s={1.05} pose="sit" bark={bark(f) * 0.5} look={-8} tail={f * 0.35} />
        <Link a={{ x: 690, y: 1290 }} b={{ x: 160, y: 900 }} f={f} k={ease(ramp(f, cTurn, cTurn + 10))} />
      </g>
    );
  } else {
    const u = ramp(f, cGate, dur);
    shot = (
      <g transform={cam(lerp(1.0, 1.08, eio(u)), 540, 1150)}>
        <Yard f={f} />
        {/* someone at the gate: a delivery courier with a parcel */}
        <Person outfit="modern" x={880} y={1130} h={420} c="#7a3a2a" c2="#2a2a30" skin="#c89a74" hair="#3a2a1a" t={f} mood="neutral" hold="book" />
        <Person {...CAST.listener} x={140} y={1440} h={640} t={f} mood="worried" flip hold="paper" aL={10} />
        <Dog x={470} y={1560} s={1.05} pose="stand" look={-6} tail={f * 0.5} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><AnimalDefs /></defs>
        {shot}
        {titleK > 0 && f < cTag ? (
          <g transform={`translate(540 260) scale(${titleK}) translate(-540 -260)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#fff" stroke="#1a2a1a" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">ANIMALS CAN</text>
            <text x={540} y={350} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#ffd23f" stroke="#1a2a1a" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">TALK TO YOU?</text>
          </g>
        ) : null}
        <Decoded x={540} y={260} text="SOMEONE'S NEAR THE GATE!" k={tagK} w={860} />
        <FilmLook f={f} grain={0.04} />
      </svg>
    </AbsoluteFill>
  );
};
