// S2 — DOORS? WHO NEEDS THEM? (0:09–0:21). Locked metal security door (keypad, red LED, bolt) — he walks straight
// through, door intact; close-up crossing a glass wall (face + hand translucent, reflections intact); slow side view
// half inside thick concrete with dust at the contact line; fast tracking run room → room → room through wood,
// concrete and glass walls without opening a single door.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PhaseDefs, PhasingPerson, Wall, Mat } from "../doc/phase";
import { BigHand } from "../doc/electric";
import { CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { eio, lerp, pop } from "../kit/common";
import { RoomBand, Lockset, Sign } from "../doc/x_s23";

const SKIN = "#c89068", SLEEVE = "#3e5068";
/** phase level for a body centred at x with half-width hw crossing [wx0, wx1]. */
export const phaseFor = (x: number, wx0: number, wx1: number, hw: number) =>
  x < (wx0 + wx1) / 2 ? ramp(x, wx0 - hw - 160, wx0 - hw) : 1 - ramp(x, wx1 + hw, wx1 + hw + 160);

export const S2Doors: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cGlass = 44, cConc = 92, cRooms = 196;
  const titleK = pop(f - 4, 10);
  let shot: React.ReactNode;

  if (f < cGlass) {
    // A — locked metal security door
    const FL = 1600, WX0 = 520, WX1 = 600, h = 760;
    const u = ramp(f, 0, cGlass);
    const x = lerp(220, 880, eio(u));
    const ph = phaseFor(x, WX0, WX1, h * 0.3);
    shot = (
      <g transform={cam(lerp(1.05, 1.18, u), lerp(420, 700, eio(u)), 1230)}>
        <RoomBand x0={-2500} x1={WX0} fy={FL} wall="#2a3038" f={f} />
        <RoomBand x0={WX1} x1={3000} fy={FL} wall="#3a3228" floor="#4a4238" f={f} seed={3} />
        <rect x={-3000} y={FL} width={9000} height={2000} fill="#3a3e44" />
        <rect x={WX0 - 30} y={500} width={WX1 - WX0 + 60} height={FL - 500} fill="#1a1e24" />
        <Lockset x={WX0 - 70} y={1060} f={f} />
        <PhasingPerson id="sa" who={CAST.phaser} x={x} y={FL} h={h} f={f} walk={f * 0.3} wx0={WX0} wx1={WX1} wy0={520} wy1={FL} mat="metal" phase={ph} sweep={ramp(x, WX0 - 420, WX0 - 200)} />
        <Sign x={WX0 - 200} y={860} text="AUTHORISED ONLY" c="#ff6a5a" w={360} />
        <text x={WX1 + 40} y={720} fontFamily="Montserrat" fontWeight={700} fontSize={22} fill="#9fe8ff" opacity={ramp(f, 30, 40)}>DOOR: INTACT · STILL LOCKED</text>
      </g>
    );
  } else if (f < cConc) {
    // B — close-up through a glass wall: face + hand translucent, glass reflections intact
    const FL = 3300, WX0 = 520, WX1 = 556, h = 2600;
    const u = ramp(f, cGlass, cConc);
    const x = lerp(260, 820, eio(u));
    const ph = phaseFor(x, WX0, WX1, h * 0.16);
    const hx = x + 230, hy = 1180;
    shot = (
      <g transform={cam(1.0 + 0.05 * u, 540 + 30 * u, 1000)}>
        <RoomBand x0={-2500} x1={WX0} fy={FL} wall="#26323c" f={f} lamps={false} />
        <RoomBand x0={WX1} x1={3000} fy={FL} wall="#30404a" f={f} lamps={false} seed={5} />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-200 + i * 260} y={300 + (i % 2) * 120} width={160} height={260} fill="#5fb8e0" opacity={0.06} />)}
        <PhasingPerson id="sb" who={CAST.phaser} x={x} y={FL} h={h} f={f} wx0={WX0} wx1={WX1} wy0={-1000} wy1={FL} mat="glass" phase={ph} mood="worried" />
        <g opacity={0.85}><BigHand x={hx - 160} y={hy + 120} s={0.9} rot={90} skin={SKIN} sleeve={SLEEVE} glow={ph} spread={0.06} /></g>
        <g filter="url(#ph-blue)" opacity={0.45 * ph} style={{ mixBlendMode: "screen" }}><BigHand x={hx - 160} y={hy + 120} s={0.9} rot={90} skin={SKIN} sleeve={SLEEVE} spread={0.06} /></g>
        <Wall x={WX0} y={-1000} w={WX1 - WX0} h={4400} mat="glass" f={f} />
        <text x={WX1 + 30} y={1700} fontFamily="Montserrat" fontWeight={700} fontSize={22} fill="#dff4ff" opacity={0.8}>GLASS: UNBROKEN</text>
      </g>
    );
  } else if (f < cRooms) {
    // C — slow side view, body half inside thick concrete
    const FL = 1620, WX0 = 420, WX1 = 680, h = 900;
    const u = ramp(f, cConc, cRooms);
    const x = lerp(400, 700, u);
    shot = (
      <g transform={cam(lerp(1.15, 1.35, u), lerp(520, 600, u), 1190)}>
        <RoomBand x0={-2500} x1={WX0} fy={FL} wall="#262a30" f={f} />
        <RoomBand x0={WX1} x1={3000} fy={FL} wall="#2e2a26" floor="#3a3632" f={f} seed={7} />
        <rect x={-3000} y={FL} width={9000} height={2000} fill="#36383c" />
        <PhasingPerson id="sc" who={CAST.phaser} x={x} y={FL} h={h} f={f} walk={f * 0.12} wx0={WX0} wx1={WX1} wy0={-1500} wy1={FL + 40} mat="concrete" phase={1} mood="neutral" />
        <Dust f={f} n={40} c="#d8d0c0" op={0.35} />
        <text x={WX0 + 10} y={640} fontFamily="Montserrat" fontWeight={700} fontSize={22} fill="#e8e0d0" opacity={0.75}>CONCRETE · 26 cm</text>
      </g>
    );
  } else {
    // D — tracking run through three walls (wood, concrete, glass)
    const FL = 1600, h = 720;
    const walls: { x0: number; x1: number; mat: Mat }[] = [{ x0: 700, x1: 780, mat: "wood" }, { x0: 1700, x1: 1840, mat: "concrete" }, { x0: 2760, x1: 2800, mat: "glass" }];
    const u = ramp(f, cRooms, dur);
    const x = lerp(150, 3350, u);
    let ai = 0, best = 1e9;
    walls.forEach((w, i) => { const d = Math.abs((w.x0 + w.x1) / 2 - x); if (d < best) { best = d; ai = i; } });
    const aw = walls[ai];
    const tints = ["#2a3440", "#3a3024", "#24343a", "#33303c"];
    shot = (
      <g transform={cam(1.25, x + 60, 1240)}>
        {tints.map((t, i) => <RoomBand key={i} x0={i === 0 ? -2500 : walls[i - 1].x1} x1={i < 3 ? walls[i].x0 : 6000} fy={FL} wall={t} f={f} seed={i + 2} />)}
        <rect x={-3000} y={FL} width={9000} height={2000} fill="#36383c" />
        {walls.map((w, i) => (i === ai ? null : <Wall key={i} x={w.x0} y={-1500} w={w.x1 - w.x0} h={FL + 1540} mat={w.mat} f={f} />))}
        <PhasingPerson id="sd" who={CAST.phaser} x={x} y={FL} h={h} f={f} walk={f * 0.33} wx0={aw.x0} wx1={aw.x1} wy0={-1500} wy1={FL + 40} mat={aw.mat} phase={Math.max(0, phaseFor(x, aw.x0, aw.x1, h * 0.3))} mood="smile" />
        {walls.map((w, i) => <text key={`t${i}`} x={w.x0 - 10} y={420} textAnchor="end" fontFamily="Montserrat" fontWeight={700} fontSize={22} fill="#cfe8f4" opacity={0.7}>{w.mat.toUpperCase()}</text>)}
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><PhaseDefs /></defs>
        {shot}
        {titleK > 0 && f < 118 ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`} opacity={1 - ramp(f, 104, 118)}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">DOORS?</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill="#7fd8ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">WHO NEEDS THEM?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        {[cGlass, cConc, cRooms].map((c, i) => (f >= c && f < c + 3 ? <rect key={i} width={1080} height={1920} fill="#dff2ff" opacity={0.35 * (1 - (f - c) / 3)} /> : null))}
      </svg>
    </AbsoluteFill>
  );
};
