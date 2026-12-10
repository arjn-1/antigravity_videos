// S2 — THINK FASTER. LEARN FASTER. (0:10–0:23). Equation on a screen: symbols stream toward her eyes and connect,
// solved almost instantly; high-angle city traffic with pathways linking cars and walkers and an optimal route;
// a scattered diagram self-organising into a clear tree; a busy café where she focuses on one task while the room
// softens around her. Small region-specific brain insets.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BrainDefs, HudLabel } from "../doc/brain";
import { TimeDefs, CityIntersection } from "../doc/timefreeze";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { BrainInset, EquationScreen, SymbolFlow, TrafficPaths, Cafe, IdeaTree } from "../doc/x_s23";

export const S2Super: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cTraffic = wcue(3, 0, "S2") - 8;      // "Patterns"
  const cTree = wcue(4, 2, "S2") - 6;         // "absorb information, connect ideas"
  const cCafe = wcue(4, 7, "S2") - 6;         // "focus"
  const titleK = pop(f - 4, 10) * (1 - ramp(f, 100, 112));

  let shot: React.ReactNode;
  if (f < cTraffic) {
    const solve = ramp(f, wcue(2, 3, "S2") - 4, wcue(2, 4, "S2") + 10);   // solved on "effortless"
    const flow = ramp(f, 8, wcue(2, 4, "S2"));
    shot = (
      <g transform={cam(lerp(1.0, 1.08, f / cTraffic), 540, 960)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#070b14" />
        <EquationScreen x={540} y={560} w={860} h={420} f={f} solve={solve} />
        <g transform="translate(540 3000)"><Person {...CAST.mind} x={0} y={0} h={2000} t={f} mood={solve >= 1 ? "smile" : "neutral"} /></g>
        <rect x={-500} y={1300} width={2100} height={1900} fill="#000" opacity={0.2} />
        <SymbolFlow sx={540} sy={560} ex={540} ey={1170} f={f} u={flow} />
        <HudLabel x={540} y={830} text="SOLVED" k={ramp(f, wcue(2, 4, "S2") + 8, wcue(2, 4, "S2") + 24)} c="#5affb0" size={30} />
        <BrainInset x={890} y={1730} f={f} act={{ parietal: 0.95, prefrontal: 0.85, frontal: 0.4 }} paths={[1, 2]} label="PARIETAL + PREFRONTAL" k={ramp(f, 20, 30)} />
      </g>
    );
  } else if (f < cTree) {
    const u = ramp(f, cTraffic, cTree);
    const t = 300 + f;
    shot = (
      <g>
        <g transform={cam(lerp(0.8, 0.86, u), 540, 1200)}>
          <CityIntersection t={t} frozen={0} hy={900} rain={false} />
          <TrafficPaths t={t} hy={900} k={ramp(f, cTraffic + 4, cTraffic + 14)} route={ramp(f, wcue(3, 3, "S2") - 6, wcue(3, 3, "S2") + 24)} f={f} />
        </g>
        <HudLabel x={540} y={1240} text="OPTIMAL ROUTE FOUND" k={ramp(f, wcue(3, 3, "S2") + 10, wcue(3, 3, "S2") + 26)} c="#5affb0" size={28} />
        <BrainInset x={890} y={1730} f={f} act={{ occipital: 0.95, parietal: 0.8 }} paths={[0]} label="VISUAL + SPATIAL" />
      </g>
    );
  } else if (f < cCafe) {
    const u = ramp(f, cTree, cCafe - 4);
    shot = (
      <g transform={cam(lerp(1.0, 1.06, u), 540, 960)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#060a12" />
        <IdeaTree x={540} y={760} f={f} u={ease(ramp(f, cTree + 6, wcue(4, 5, "S2") + 6))} />
        <g transform="translate(540 2550)"><Person {...CAST.mind} x={0} y={0} h={1500} t={f} mood="neutral" /></g>
        <BrainInset x={890} y={1730} f={f} act={{ temporal: 0.9, hippocampus: 0.85, prefrontal: 0.6 }} paths={[3, 4]} label="LEARNING NETWORK" />
      </g>
    );
  } else {
    // café: the room blurs/softens while she focuses on her notebook
    const u = ramp(f, cCafe, dur);
    const soft = ease(ramp(f, cCafe + 4, cCafe + 30));
    shot = (
      <g>
        <g transform={cam(lerp(1.0, 1.1, eio(u)), 540, 1000)}>
          <Cafe f={f} fall={ramp(f, cCafe + 8, cCafe + 26)} />
          <rect x={-600} y={-600} width={2300} height={3200} fill="#141018" opacity={0.5 * soft} />
          <rect x={-600} y={-600} width={2300} height={3200} fill="#8a8a8a" opacity={0.25 * soft} style={{ mixBlendMode: "saturation" }} />
          <ellipse cx={460} cy={1100} rx={360} ry={560} fill="#ffe8b0" opacity={0.08 * soft} />
          <Person {...CAST.mind} x={460} y={1500} h={820} t={f} mood="neutral" hold="book" />
        </g>
        <HudLabel x={540} y={260} text="FOCUS: 1 TASK" k={soft} size={32} />
        <BrainInset x={890} y={1730} f={f} act={{ frontal: 0.95, prefrontal: 0.7 }} paths={[2]} label="ATTENTION NETWORK" />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><BrainDefs /><TimeDefs /></defs>
        {shot}
        {titleK > 0 ? (
          <g transform={`translate(540 230) scale(${pop(f - 4, 10)}) translate(-540 -230)`} opacity={titleK}>
            <text x={540} y={200} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">THINK FASTER.</text>
            <text x={540} y={310} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#7fe8ff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">LEARN FASTER.</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
      </svg>
    </AbsoluteFill>
  );
};
