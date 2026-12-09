// S3 — THE WORLD HAS NO WALLS! (0:22–0:35). A tall modern building: from the street he steps through its outer
// wall and the camera follows him through the wall into an office ("places with no entrances"); a locked SECURITY
// DRILL test room — he studies the wall, touches it, steps through into the corridor ("escape locked rooms"); an
// abandoned underground structure: concrete, wood and metal barriers in a row, then a wide reveal of a huge cistern.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PhaseDefs, PhasingPerson, Wall, Mat, ContactRipple } from "../doc/phase";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { eio, lerp, pop } from "../kit/common";
import { RoomBand, Lockset, Sign, StreetOffice, Bunker, Cistern } from "../doc/x_s23";
import { phaseFor } from "./S2Doors";

export const S3Open: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cRoom = 84, cUnder = 176, cWide = 330;
  const titleK = pop(f - 4, 10);
  let shot: React.ReactNode;

  if (f < cRoom) {
    const FL = 1600, W0 = 520, W1 = 700, h = 700;
    const u = ramp(f, 0, cRoom);
    const x = lerp(140, 980, eio(u));
    shot = (
      <g transform={cam(lerp(0.62, 1.2, eio(ramp(f, 0, 50))), lerp(560, x + 40, eio(ramp(f, 10, 60))), lerp(900, 1230, eio(ramp(f, 0, 50))))}>
        <StreetOffice f={f} fy={FL} wall0={W0} wall1={W1} />
        <rect x={W0 - 10} y={FL} width={W1 - W0 + 20} height={2000} fill="#7a7068" />
        <PhasingPerson id="ta" who={CAST.phaser} x={x} y={FL} h={h} f={f} walk={f * 0.3} wx0={W0} wx1={W1} wy0={FL - 1100} wy1={FL + 40} mat="concrete" phase={phaseFor(x, W0, W1, h * 0.3)} sweep={ramp(x, W0 - 420, W0 - 220)} mood="smile" />
        <Sign x={W0 - 230} y={FL - 820} text="NO ENTRANCE THIS SIDE" c="#ffcf3a" w={400} />
      </g>
    );
  } else if (f < cUnder) {
    const FL = 1600, W0 = 520, W1 = 700, h = 720;
    const u = ramp(f, cRoom, cUnder);
    const step = ramp(f, cRoom + 40, cUnder - 6);
    const x = lerp(360, 900, eio(step));
    const touch = f < cRoom + 40;
    shot = (
      <g transform={cam(lerp(1.3, 1.15, u), lerp(470, 720, eio(step)), 1230)}>
        <RoomBand x0={-2500} x1={W0} fy={FL} wall="#2c3236" f={f} />
        <RoomBand x0={W1} x1={3000} fy={FL} wall="#464c54" floor="#3e4248" f={f} seed={6} />
        <rect x={-120} y={760} width={220} height={FL - 760} fill="#1a1e22" stroke="#3a4048" strokeWidth={6} />
        <Lockset x={150} y={1060} f={f} />
        <Sign x={330} y={680} text="SECURITY DRILL" c="#ffcf3a" w={360} />
        <text x={330} y={745} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={18} fill="#cfd8e0">TEST ROOM · DOOR LOCKED</text>
        {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={W1 + 120 + i * 300} y={700} width={8} height={500} fill="#5a626c" opacity={0.5} />)}
        <rect x={-3000} y={FL} width={9000} height={2000} fill="#3a3e44" />
        <PhasingPerson id="tb" who={CAST.phaser} x={x} y={FL} h={h} f={f} walk={touch ? undefined : f * 0.28} wx0={W0} wx1={W1} wy0={-1500} wy1={FL + 40} mat="concrete" phase={touch ? 0.3 * ramp(f, cRoom + 14, cRoom + 30) : phaseFor(x, W0, W1, h * 0.3)} sweep={ramp(f, cRoom + 16, cRoom + 40)} mood={touch ? "worried" : "neutral"} />
        <ContactRipple x={W0} y={FL - h * 0.55} f={f} k={touch ? ramp(f, cRoom + 14, cRoom + 20) : 0} R={120} />
        <text x={W1 + 40} y={600} fontFamily="Montserrat" fontWeight={700} fontSize={22} fill="#9fe8ff" opacity={ramp(f, cUnder - 30, cUnder - 20)}>CORRIDOR</text>
      </g>
    );
  } else if (f < cWide) {
    const FL = 1600, h = 700;
    const walls: { x0: number; x1: number; mat: Mat }[] = [{ x0: 900, x1: 1060, mat: "concrete" }, { x0: 1900, x1: 1980, mat: "wood" }, { x0: 2900, x1: 3010, mat: "metal" }];
    const u = ramp(f, cUnder, cWide);
    const x = lerp(250, 3500, u);
    let ai = 0, best = 1e9;
    walls.forEach((w, i) => { const d = Math.abs((w.x0 + w.x1) / 2 - x); if (d < best) { best = d; ai = i; } });
    const aw = walls[ai];
    shot = (
      <g transform={cam(1.2, x + 80, 1230)}>
        {[0, 1, 2, 3].map((i) => <Bunker key={i} x0={i === 0 ? -2500 : walls[i - 1].x1} x1={i < 3 ? walls[i].x0 : 6000} fy={FL} f={f} tone={["#2a2622", "#262a28", "#2c2620", "#22262a"][i]} seed={i + 4} />)}
        <rect x={-3000} y={FL} width={9000} height={2000} fill="#1e1a16" />
        {walls.map((w, i) => (i === ai ? null : <Wall key={i} x={w.x0} y={-1500} w={w.x1 - w.x0} h={FL + 1540} mat={w.mat} f={f} seed={i + 3} />))}
        <PhasingPerson id="tc" who={CAST.phaser} x={x} y={FL} h={h} f={f} walk={f * 0.33} wx0={aw.x0} wx1={aw.x1} wy0={-1500} wy1={FL + 40} mat={aw.mat} phase={Math.max(0, phaseFor(x, aw.x0, aw.x1, h * 0.3))} wallSeed={ai + 3} />
        <Dust f={f} n={30} c="#d8c8a8" op={0.3} />
        <Sign x={560} y={700} text="ABANDONED · NO ACCESS" c="#c8b48a" w={420} />
      </g>
    );
  } else {
    const u = ramp(f, cWide, dur);
    const FL = 1500;
    shot = (
      <g transform={cam(lerp(1.7, 0.85, eio(u)), lerp(520, 540, u), lerp(1300, 1050, eio(u)))}>
        <Cistern f={f} fy={FL} />
        <Wall x={240} y={-2000} w={90} h={FL + 2030} mat="metal" f={f} />
        <Person {...CAST.phaser} x={lerp(420, 560, u)} y={FL} h={200} t={f} walk={f * 0.25} mood="smile" />
        <Dust f={f} n={50} c="#ffe8b0" op={0.35} />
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
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">THE WORLD HAS</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill="#7fd8ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">NO WALLS!</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        {[cRoom, cUnder, cWide].map((c, i) => (f >= c && f < c + 3 ? <rect key={i} width={1080} height={1920} fill="#dff2ff" opacity={0.35 * (1 - (f - c) / 3)} /> : null))}
      </svg>
    </AbsoluteFill>
  );
};
