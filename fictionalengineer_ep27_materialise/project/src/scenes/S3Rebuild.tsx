// S3 — REBUILD THE WORLD (0:21–0:35). A disaster zone at dusk (non-graphic: damaged buildings, rubble, relief
// tents). Beside a rescue team he stretches both hands toward an empty lot; streams of particles rise from the rubble
// and soil and build an emergency shelter stage by stage (foundation → beams → walls → roof → windows & door →
// finished); the rescuers walk over to inspect it. A remote village: a solar panel, a water pump and a generator
// materialise, each its own way. A futuristic construction site: a bridge span assembles from glowing streams as
// the camera pulls back into a wide aerial reveal.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MatterDefs, Materialise, Swirl, Shelter, Bridge } from "../doc/matter";
import type { Shape } from "../doc/matter";
import { Person, CAST } from "../doc/people";
import { Worker, DisasterBG, groundSources, Village, SolarPanel, SOLAR_SH, WaterPump, PUMP_SH, Generator, GEN_SH, ConstructionSite } from "../doc/x_s23";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const GY = 1250;
/** world points → object-local units for Materialise sources */
const toLocal = (pts: [number, number][], x: number, y: number, s: number): [number, number][] => pts.map(([a, b]) => [(a - x) / s, (b - y) / s]);

// Shelter stages: the region each stage occupies (object units) — streams land there
const STAGE_SH: Shape[][] = [
  [{ kind: "rect", x: -320, y: -10, w: 640, h: 30 }],
  [{ kind: "rect", x: -300, y: -300, w: 30, h: 290 }, { kind: "rect", x: -110, y: -300, w: 30, h: 290 }, { kind: "rect", x: 80, y: -300, w: 30, h: 290 }, { kind: "rect", x: 270, y: -300, w: 30, h: 290 }],
  [{ kind: "rect", x: -300, y: -260, w: 600, h: 250 }],
  [{ kind: "rect", x: -330, y: -340, w: 660, h: 90 }],
  [{ kind: "rect", x: -40, y: -150, w: 80, h: 140 }, { kind: "rect", x: -220, y: -200, w: 80, h: 60 }, { kind: "rect", x: 140, y: -200, w: 80, h: 60 }],
  [{ kind: "rect", x: -110, y: -240, w: 220, h: 30 }],
];

const Label: React.FC<{ y: number; text: string; k: number }> = ({ y, text, k }) => k > 0 ? (
  <g opacity={clamp(k)}>
    <rect x={540 - text.length * 9.5 - 24} y={y - 30} width={text.length * 19 + 48} height={46} rx={23} fill="rgba(8,10,16,0.7)" stroke="#ffcf5a" strokeWidth={2} />
    <text x={540} y={y + 2} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={3} fill="#ffe8b0">{text}</text>
  </g>
) : null;

export const S3Rebuild: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cVil = wcue(5, 0, "S3") - 6;         // "Remote communities…"
  const cEquip = wcue(5, 5, "S3");          // "equipment"
  const cSite = wcue(6, 0, "S3") - 6;        // "Even construction…"
  const titleK = pop(f - 6, 10) * (1 - ramp(f, cVil - 8, cVil));

  let shot: React.ReactNode;
  let label: React.ReactNode = null;
  if (f < cVil) {
    // ---- disaster zone: shelter built stage by stage ----
    const SX = 760, SS = 0.62;
    const a0 = 14, stepF = 16;              // 6 stages from frame 14
    const stageF = (f - a0) / stepF;
    const done = Math.max(0, Math.min(6, Math.floor(stageF)));
    const cur = Math.min(5, Math.max(0, Math.floor(stageF)));
    const src = toLocal(groundSources(420, 1100, GY, 16, 5), SX, GY, SS);
    const inspect = ramp(f, 112, cVil);
    const reach = ease(ramp(f, 4, 14)) * (1 - ease(ramp(f, a0 + 6 * stepF + 4, a0 + 6 * stepF + 14)));
    shot = (
      <g transform={cam(lerp(1.05, 1.15, eio(ramp(f, 0, cVil))), lerp(560, 600, ramp(f, 0, cVil)), 1020)}>
        <DisasterBG f={f} y={GY} />
        {/* shelter: completed stages solid, current stage fading in */}
        <g transform={`translate(${SX} ${GY}) scale(${SS})`}>
          {done > 0 ? <Shelter stage={done} /> : null}
          {f >= a0 && done < 6 ? <g opacity={clamp(stageF - cur)}><Shelter stage={cur + 1} /></g> : null}
        </g>
        {f >= a0 && f < a0 + 6 * stepF + 10 ? (
          <Materialise x={SX} y={GY} s={SS} u={clamp(stageF - cur) * 0.95} f={f} shapes={STAGE_SH[cur]} n={110} seed={40 + cur} style="stream" sources={src} solidFrom={0.99} dotR={9} blue={0.3} />
        ) : null}
        <Worker x={lerp(70, 520, ease(inspect))} y={GY + 40} h={390} t={f} seed={0} walk={inspect > 0 && inspect < 1 ? f * 0.3 : undefined} />
        <Worker x={lerp(170, 640, ease(inspect))} y={GY + 30} h={380} t={f} seed={1} walk={inspect > 0 && inspect < 1 ? f * 0.3 + 1 : undefined} aR={inspect > 0.9 ? 120 : 8} />
        <Person {...CAST.maker} x={330} y={GY + 50} h={420} t={f} mood={done >= 6 ? "smile" : "neutral"} aR={lerp(8, 100, reach)} aL={lerp(8, -70, reach)} eR={lerp(8, 10, reach)} />
        <Swirl x={480} y={GY - 210} f={f} k={reach * 0.8} R={70} />
        <Dust f={f} n={40} op={0.5} />
      </g>
    );
    label = <Label y={1640} text="MATTER GATHERED FROM RUBBLE & SOIL" k={ramp(f, a0 + 10, a0 + 20) * (1 - ramp(f, cVil - 10, cVil))} />;
  } else if (f < cSite) {
    // ---- remote village: essential equipment ----
    const pan = ramp(f, cVil, cSite);
    const s1 = toLocal(groundSources(300, 700, GY + 20, 10, 8), 480, GY, 0.7);
    shot = (
      <g transform={cam(lerp(1.15, 1.02, eio(pan)), lerp(500, 600, pan), 1030)}>
        <Village f={f} y={GY} />
        <Materialise x={480} y={GY} s={0.7} u={ramp(f, cVil + 6, cVil + 40)} f={f} shapes={SOLAR_SH} n={150} seed={51} style="stream" sources={s1} dotR={8} blue={0.6}>
          <SolarPanel />
        </Materialise>
        <Materialise x={700} y={GY + 20} s={0.75} u={ramp(f, cVil + 22, cVil + 58)} f={f} shapes={PUMP_SH} n={150} seed={52} style="vortex" spread={300} dotR={8} blue={0.3}>
          <WaterPump f={f} />
        </Materialise>
        <Materialise x={910} y={GY + 40} s={0.7} u={ramp(f, cEquip - 20, cEquip + 12)} f={f} shapes={GEN_SH} n={150} seed={53} style="spiral" spread={320} dotR={8} blue={0.2}>
          <Generator f={f} />
        </Materialise>
        <Person {...CAST.maker} x={220} y={GY + 60} h={420} t={f} mood="smile" aR={lerp(10, 95, ease(ramp(f, cVil, cVil + 10)))} />
        <Person outfit="kurta" x={1010} y={GY + 70} h={360} c="#c86a3a" c2="#e8dcc0" skin="#8a5a3a" hair="#1a1410" t={f} mood="smile" />
      </g>
    );
    label = <Label y={1640} text="ESSENTIAL EQUIPMENT · MADE ON SITE" k={ramp(f, cVil + 20, cVil + 30)} />;
  } else {
    // ---- construction site: bridge from streams, aerial pull-back ----
    const u = ramp(f, cSite + 6, dur - 40);
    const k = clamp(eio(u));
    const pyl = ease(ramp(f, cSite, cSite + 30));
    const z = lerp(2.3, 0.55, eio(ramp(f, cSite, dur - 6)));
    const src = toLocal([...groundSources(-700, -60, GY, 10, 61), ...groundSources(1140, 1800, GY, 10, 62), ...groundSources(100, 980, GY + 720, 10, 63)], 540, GY, 1.0);
    const bShape: Shape[] = [{ kind: "rect", x: -600, y: -30, w: Math.max(20, 1200 * Math.min(1, k + 0.08)), h: 50 }];
    shot = (
      <g transform={cam(z, lerp(160, 540, eio(ramp(f, cSite, dur))), lerp(1180, 1050, eio(ramp(f, cSite, dur))))}>
        <ConstructionSite f={f} y={GY} x0={-100} x1={1180} />
        <g transform={`translate(540 ${GY})`} opacity={0.3 + 0.7 * pyl}><Bridge k={k} /></g>
        {/* bright assembly front */}
        <circle cx={-60 + 1200 * k} cy={GY} r={40} fill="url(#m-core)" opacity={u > 0 && u < 1 ? 0.9 : 0} />
        <Materialise x={540} y={GY} s={1.0} u={0.15 + 0.8 * ((f * 0.012) % 1)} f={f} shapes={bShape} n={140} seed={70 + Math.floor(f / 30)} style="stream" sources={src} solidFrom={0.99} dotR={7} blue={0.35} />
        <Person {...CAST.maker} x={-260} y={GY} h={90} t={f} mood="neutral" aR={95} />
      </g>
    );
    label = <Label y={1640} text="BRIDGE SECTION · BUILT FROM SITE MATERIALS" k={ramp(f, cSite + 40, cSite + 52)} />;
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><MatterDefs /></defs>
        {shot}
        {label}
        {titleK > 0 ? (
          <g transform={`translate(540 260) scale(${clamp(titleK)}) translate(-540 -260)`} opacity={clamp(titleK)}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">REBUILD</text>
            <text x={540} y={350} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#ffd23f" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">THE WORLD</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
      </svg>
    </AbsoluteFill>
  );
};
