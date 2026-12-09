// S5 — NEVER GET STUCK MID-PHASE! (0:51–1:06). Darker. He's halfway through a thick concrete wall when a red-amber
// warning flicker crackles over him — he pulls straight back to his own side, safe. Abstract science card: two solid
// lattices in the same space flashing red ("COLLISION — TWO SOLIDS, ONE SPACE"). Then a layered metal-concrete-metal
// barrier: he starts to phase, the field flickers, his phase energy drains, he backs off exhausted. Close-up of his
// tired face with the low meter; brief impact and fade. No injury shown.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PhaseDefs, PhasingPerson, Wall, Boundary } from "../doc/phase";
import { EnergyMeter } from "../doc/electric";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { AtomDefs, AtomLattice, WarnCrackle, Tag } from "../doc/x_s45";

const FLOOR = 1600;

const DarkRoom: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-1500} y={-1500} width={4000} height={FLOOR + 1500} fill="#1a1d24" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-900 + i * 520} y={300} width={200} height={16} rx={6} fill="#cfd8e4" opacity={0.35 + 0.1 * Math.sin(f * 0.05 + i)} />)}
    <rect x={-1500} y={FLOOR} width={4000} height={1500} fill="#24272c" />
    {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={-1500 + i * 140} y1={FLOOR} x2={-1700 + i * 140} y2={FLOOR + 600} stroke="#1a1c20" strokeWidth={3} />)}
  </g>
);

export const S5Danger: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cWarn = wcue(9, 8, "S5") - 4;         // "perfectly"
  const cSci = wcue(10, 0, "S5") - 8;         // "Switch it off inside a wall"
  const cDanger = wcue(10, 10, "S5");         // "serious danger"
  const cBar = wcue(11, 0, "S5") - 10;        // "And complex barriers"
  const cDrain = wcue(11, 4, "S5");           // "drain"
  const cFace = dur - 58;
  const titleK = pop(f - 6, 10);

  let shot: React.ReactNode;
  let meterK = 0, level = 0.7;
  if (f < cSci) {
    const fwd = lerp(500, 590, ease(ramp(f, 0, cWarn)));
    const back = ease(ramp(f, cWarn + 10, cWarn + 34));
    const x = lerp(fwd, 250, back);
    const warnK = ramp(f, cWarn, cWarn + 4) * (1 - ramp(f, cWarn + 30, cWarn + 40));
    const phase = x < 380 ? 1 - ramp(x, 380, 300) : 1;
    shot = (
      <g transform={cam(lerp(1.15, 1.25, ramp(f, 0, cSci)), 520, 1200)}>
        <DarkRoom f={f} />
        <PhasingPerson id="s5a" who={CAST.phaser} x={x} y={FLOOR} h={760} f={f} walk={back > 0 && back < 1 ? -f * 0.3 : undefined} wx0={440} wx1={700} wy0={-1500} wy1={FLOOR + 40} mat="concrete" phase={phase} mood={warnK > 0 ? "worried" : "neutral"} />
        <WarnCrackle x={x} y={FLOOR} h={760} f={f} k={warnK} />
        {warnK > 0 ? <rect x={-1500} y={-1500} width={4000} height={4000} fill="#ff2a1a" opacity={0.08 * warnK * (Math.floor(f / 3) % 2)} /> : null}
      </g>
    );
  } else if (f < cBar) {
    // abstract collision: two lattices overlapping in one space, flashing red
    const u = ramp(f, cSci, cBar);
    const merge = ease(ramp(f, cSci, cSci + 40));
    const flash = Math.floor(f / 4) % 2;
    shot = (
      <g>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#x-bg)" />
        <g transform={cam(lerp(1.0, 1.08, u), 540, 860)}>
          <AtomLattice x={170} y={470} cols={7} rows={8} d={110} r={58} f={f} kind="W" seed={4} jitter={2} />
          <AtomLattice x={lerp(-500, 225, merge)} y={510} cols={7} rows={7} d={110} r={52} f={f + 5} kind={merge > 0.95 && flash ? "R" : "H"} seed={9} jitter={6 * merge} op={0.85} />
          {merge > 0.95 ? <rect x={120} y={400} width={880} height={860} rx={40} fill="none" stroke="#ff3a2a" strokeWidth={8} opacity={flash ? 0.9 : 0.4} /> : null}
        </g>
        <Tag x={540} y={1290} text="COLLISION — TWO SOLIDS, ONE SPACE" k={ramp(f, cSci + 30, cSci + 40)} c="#ff5a4a" size={28} bg="rgba(40,6,6,0.88)" />
        <Tag x={540} y={1660} text="SERIOUS DANGER — NEVER SOLIDIFY INSIDE" k={ramp(f, cDanger, cDanger + 8)} c="#ffb02a" size={24} />
        <Tag x={540} y={1760} text="SIMPLIFIED VISUAL · FICTIONAL POWER" k={ramp(f, cSci + 10, cSci + 20)} c="#8a96a8" size={18} />
      </g>
    );
  } else if (f < cFace) {
    // layered barrier: metal | concrete | metal; field flickers, energy drains, he backs off
    const approach = ease(ramp(f, cBar, cBar + 30));
    const back = ease(ramp(f, cDrain + 22, cFace - 4));
    const x = lerp(lerp(250, 430, approach), 220, back);
    const flick = f > cBar + 26 && f < cDrain + 24 ? (Math.floor(f / 3) % 3 === 0 ? 0.15 : 0.75) : 0.2 * (1 - back);
    meterK = ramp(f, cBar, cBar + 10);
    level = lerp(0.7, 0.12, ease(ramp(f, cBar + 26, cDrain + 16)));
    shot = (
      <g transform={cam(lerp(1.1, 1.2, ramp(f, cBar, cFace)), 520, 1200)}>
        <DarkRoom f={f} />
        <Wall x={500} y={-1500} w={50} h={FLOOR + 1540} mat="metal" f={f} />
        <Wall x={550} y={-1500} w={180} h={FLOOR + 1540} mat="concrete" f={f} seed={6} />
        <Wall x={730} y={-1500} w={50} h={FLOOR + 1540} mat="metal" f={f} seed={8} />
        <PhasingPerson id="s5b" who={CAST.phaser} x={x} y={FLOOR} h={760} f={f} walk={approach < 1 || (back > 0 && back < 1) ? f * 0.22 : undefined} wx0={500} wx1={780} wy0={-1500} wy1={FLOOR + 40} mat="metal" phase={flick} sweep={flick > 0.5 ? (f % 20) / 20 : 0} mood={back > 0 ? "worried" : "neutral"} wallSeed={7} />
        <g opacity={0.92}><Wall x={550} y={-1500} w={180} h={FLOOR + 1540} mat="concrete" f={f} seed={6} /><Wall x={730} y={-1500} w={50} h={FLOOR + 1540} mat="metal" f={f} seed={8} /></g>
        <Boundary x={500} y0={900} y1={1600} f={f} mat="metal" k={x > 380 ? flick : 0} />
        <Dust f={f} n={20} />
      </g>
    );
  } else {
    // tired close-up with low meter; brief impact, then fade
    const u = ramp(f, cFace, dur);
    meterK = 1; level = 0.08;
    shot = (
      <g transform={cam(lerp(1.0, 1.08, eio(u)), 540, 900)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#16181e" />
        <g transform={`translate(540 ${3500 + Math.sin(f * 0.2) * 6})`}><Person {...CAST.phaser} x={0} y={0} h={3300} t={f} mood="worried" /></g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.25} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#ff2a1a" opacity={0.05 * (Math.floor(f / 6) % 2)} />
      </g>
    );
  }

  const endFade = ramp(f, dur - 14, dur - 2);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><PhaseDefs /><AtomDefs /></defs>
        {shot}
        {titleK > 0 && f < cSci ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">NEVER GET STUCK</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#ff6a4a" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">MID-PHASE!</text>
          </g>
        ) : null}
        <Tag x={540} y={420} text="LAYERED BARRIER: METAL · CONCRETE · METAL" k={f >= cBar && f < cFace ? ramp(f, cBar + 4, cBar + 14) : 0} c="#cfd8e4" size={24} />
        <EnergyMeter x={540} y={1690} level={level} k={meterK} label="PHASE ENERGY (FICTIONAL)" s={0.9} />
        <FilmLook f={f} grain={0.05} />
        {f >= dur - 14 && f < dur - 11 ? <rect width={1080} height={1920} fill="#ffe8e0" opacity={0.6} /> : null}
        {endFade > 0 ? <rect width={1080} height={1920} fill="#000" opacity={0.92 * endFade} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
