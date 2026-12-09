// S4 — IT'S NOT JUST EMPTY SPACE! (0:35–0:51). Camera pushes into his hand entering concrete and dives into the
// boundary → simplified atomic view: wall atoms and hand atoms as fuzzy electron clouds. The naive "tiny balls with
// gaps" picture is crossed out. As his lattice approaches, electromagnetic repulsion pushes back (Pauli / quantum
// rules tag; tunnelling note). Then the FICTIONAL phase field wraps his lattice, the interactions switch off and it
// slides through the wall lattice without disturbing it; zoom back out as he emerges on the far side, intact.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PhaseDefs, PhasingPerson, Wall, ContactRipple, Boundary } from "../doc/phase";
import { BigHand } from "../doc/electric";
import { CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { AtomDefs, AtomLattice, NaiveAtoms, Repulsion, FieldOutline, Tag } from "../doc/x_s45";

const SKIN = "#c89068", SLEEVE = "#3e5068";
const D = 110, WALLX = 620, ROWY = 430, ROWS = 9;

export const S4Atoms: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cAtoms = 78;
  const cNaive = wcue(7, 0, "S4");            // "Atoms"
  const cSpace = wcue(7, 3, "S4");            // "empty space"
  const cEM = wcue(8, 1, "S4");               // "electromagnetic"
  const cQ = wcue(8, 4, "S4");                // "quantum"
  const cField = wcue(8, 10, "S4") + 6;       // "passing through"
  const cOut = dur - 40;
  const titleK = pop(f - wcue(6, 3, "S4"), 10);

  let shot: React.ReactNode;
  let fade = 0;
  if (f < cAtoms) {
    const u = ramp(f, 0, cAtoms);
    const push = ease(ramp(f, 0, 40));
    const wx = lerp(280, 470, push);
    const z = lerp(1.0, 5.5, eio(ramp(f, 30, cAtoms)));
    fade = ramp(f, cAtoms - 10, cAtoms);
    shot = (
      <g transform={cam(z, lerp(540, 548, u), 1000)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#2a2e36" />
        <clipPath id="s4h1"><rect x={-500} y={-500} width={1040} height={2900} /></clipPath>
        <clipPath id="s4h2"><rect x={540} y={-500} width={1500} height={2900} /></clipPath>
        <g clipPath="url(#s4h1)"><BigHand x={wx} y={1000} s={1.6} rot={90} skin={SKIN} sleeve={SLEEVE} spread={0.05} glow={0.6} /></g>
        <Wall x={540} y={-500} w={1100} h={2900} mat="concrete" f={f} />
        <g clipPath="url(#s4h2)" opacity={0.45}><g filter="url(#ph-blue)"><BigHand x={wx} y={1000} s={1.6} rot={90} skin={SKIN} sleeve={SLEEVE} spread={0.05} /></g></g>
        <Boundary x={540} y0={780} y1={1240} f={f} mat="concrete" k={1} />
        <ContactRipple x={545} y={1000} f={f} k={0.6} R={260} />
        <Dust f={f} n={30} />
      </g>
    );
  } else if (f < cOut) {
    // hand lattice position: approach → repelled jiggle → field on → slides through
    const approach = ease(ramp(f, cAtoms, cEM - 10));
    let hx = lerp(-420, 120, approach);
    const rep = f >= cEM - 14 && f < cField ? 1 : 0;
    if (rep) hx = 120 - 18 * Math.abs(Math.sin((f - cEM) * 0.18));
    const slide = eio(ramp(f, cField + 8, cOut - 4));
    if (f >= cField) hx = lerp(hx, 900, slide);
    const fieldK = ease(ramp(f, cField - 4, cField + 8));
    const front = hx + 3 * D + D / 2;
    const zz = lerp(1.08, 1.0, ramp(f, cAtoms, cOut));
    shot = (
      <g>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#x-bg)" />
        <g transform={cam(zz, 540, 900)}>
          <AtomLattice x={WALLX} y={ROWY} cols={6} rows={ROWS} d={D} r={62} f={f} kind="W" seed={4} />
          <AtomLattice x={hx} y={ROWY + 20} cols={4} rows={ROWS - 1} d={D} r={58} f={f + 9} kind="H" seed={7} op={f >= cField ? 0.9 : 1} />
          <FieldOutline x={hx - 70} y={ROWY - 60} w={4 * D + 130} h={(ROWS - 1) * D * 0.88 + 160} f={f} k={fieldK} />
          <Repulsion x0={front} x1={WALLX} ys={[ROWY + 110, ROWY + 300, ROWY + 490, ROWY + 680]} f={f} k={rep * ease(ramp(f, cEM - 14, cEM))} />
        </g>
        <NaiveAtoms x={220} y={560} w={640} h={420} k={ramp(f, cNaive, cNaive + 8) * (1 - ramp(f, cEM - 30, cEM - 18))} cross={ramp(f, cSpace, cSpace + 16)} />
        <Tag x={540} y={1060} text="✗ NOT JUST GAPS" k={ramp(f, cSpace + 8, cSpace + 16) * (1 - ramp(f, cEM - 30, cEM - 18))} c="#ff6a5a" size={30} />
        <Tag x={540} y={1290} text="ELECTROMAGNETIC REPULSION" k={ramp(f, cEM, cEM + 8) * (1 - ramp(f, cField - 6, cField + 2))} c="#ffcf5a" size={28} />
        <Tag x={540} y={1290} text="FICTIONAL PHASE FIELD" k={fieldK} c="#7fe8ff" size={30} />
        <Tag x={540} y={1640} text="PAULI EXCLUSION · QUANTUM RULES" k={ramp(f, cQ, cQ + 8) * (1 - ramp(f, cField - 6, cField + 2))} c="#c8b4ff" size={26} />
        <g opacity={ramp(f, cQ + 30, cQ + 40) * (1 - ramp(f, cField - 6, cField + 2))}>
          <text x={540} y={1730} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={26} fill="#cfd8e4">Quantum tunnelling is real for particles —</text>
          <text x={540} y={1768} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={26} fill="#cfd8e4">for a whole human, effectively impossible.</text>
        </g>
        <Tag x={540} y={1650} text="INTERACTIONS OFF · WALL UNDISTURBED" k={ramp(f, cField + 14, cField + 24)} c="#7fe8ff" size={24} />
        <Tag x={540} y={1840} text="SIMPLIFIED VISUAL — NOT A LITERAL VIEW OF ATOMS" k={ramp(f, cAtoms, cAtoms + 10) * (1 - ramp(f, cQ + 20, cQ + 28)) + ramp(f, cField + 30, cField + 40)} c="#8a96a8" size={18} />
      </g>
    );
    fade = 1 - ramp(f, cAtoms, cAtoms + 8);
  } else {
    // zoom back out: he emerges on the far side of the concrete wall, intact
    const u = ramp(f, cOut, dur);
    const x = lerp(640, 900, eio(u));
    fade = 1 - ramp(f, cOut, cOut + 6);
    shot = (
      <g transform={cam(lerp(1.8, 1.1, eio(u)), lerp(660, 700, u), 1180)}>
        <rect x={-1500} y={-1500} width={4000} height={3100} fill="#2a2e36" />
        <rect x={760} y={-1500} width={2000} height={3100} fill="#384050" opacity={0.6} />
        <rect x={-1500} y={1600} width={4000} height={1500} fill="#3a3e44" />
        <PhasingPerson id="s4o" who={CAST.phaser} x={x} y={1600} h={760} f={f} walk={f * 0.25} wx0={540} wx1={760} wy0={-1500} wy1={1640} mat="concrete" phase={1 - ramp(x, 800, 900)} mood="smile" />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><PhaseDefs /><AtomDefs /></defs>
        {shot}
        {titleK > 0 && f < cOut ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">IT'S NOT JUST</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#7fd8ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">EMPTY SPACE!</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        {fade > 0 ? <rect width={1080} height={1920} fill="#dff2ff" opacity={0.7 * fade * (f < cAtoms + 8 ? 1 : 0.6)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
