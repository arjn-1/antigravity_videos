// S1 — 100% BRAIN POWER? (0:00–0:10). Extreme close-up of her eyes in a dark room; they open wider; the camera rushes
// in and through into a 3D brain where pathways light up region by region in coordinated patterns (never all at
// once); back to her sitting in the dark room, looking around in total concentration; HUD "COGNITIVE POTENTIAL:
// UNLOCKED"; she's astonished.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BrainDefs, Brain, NeuralWeb, HudLabel, Region } from "../doc/brain";
import { MemDefs, Eye } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

export const DarkRoom: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-1500} y={-1500} width={4000} height={4800} fill="#070a12" />
    <rect x={620} y={300} width={360} height={560} fill="#0c1426" stroke="#141c2c" strokeWidth={10} />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={650 + (i % 3) * 110} y={560 + Math.floor(i / 3) * 70} width={50} height={14} fill="#ffcf80" opacity={0.2 + 0.1 * Math.sin(f * 0.03 + i)} />)}
    <rect x={-1500} y={1560} width={4000} height={1600} fill="#05070c" />
    <rect x={180} y={1180} width={620} height={80} rx={20} fill="#1a1e28" /><rect x={160} y={1250} width={660} height={310} rx={30} fill="#141820" />
  </g>
);

export const S1Unlock: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cBrain = 28;
  const cBack = wcue(1, 0, "S1") - 6;
  const titleK = pop(f - wcue(0, 5, "S1"), 10);
  let shot: React.ReactNode;
  if (f < cBrain) {
    const u = ramp(f, 0, cBrain);
    shot = (
      <g transform={cam(lerp(1.0, 2.6, Math.pow(u, 2.2)), 540, 900)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#5a3e2c" />
        <Eye x={540} y={900} R={250} dil={lerp(0.3, 0.75, ease(ramp(f, 8, 18)))} skin="#8a5e40" />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.45} />
        <circle cx={540} cy={900} r={60} fill="#7fd0ff" opacity={0.3 * ramp(f, 12, 28)} />
      </g>
    );
  } else if (f < cBack) {
    const u = ramp(f, cBrain, cBack);
    const seq: Region[] = ["occipital", "parietal", "frontal", "prefrontal", "temporal", "hippocampus", "motor", "cerebellum"];
    const act: Partial<Record<Region, number>> = {};
    seq.forEach((r, i) => { const t0 = 0.1 + i * 0.09; act[r] = 0.25 + 0.75 * Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (u - t0) / 0.3)))); });
    const paths = [0, 1, 2, 5, 3, 4, 7, 6].slice(0, 1 + Math.floor(u * 8));
    shot = (
      <g transform={cam(lerp(2.2, 1.0, eio(ramp(f, cBrain, cBrain + 30))), 540, 960)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#04060c" />
        <NeuralWeb x={-100} y={200} w={1280} h={1600} f={f} n={48} organised={u} k={0.35} />
        <Brain x={540} y={920} s={1.05} f={f} act={act} paths={paths} holo={1} rot={-4 + u * 6} />
      </g>
    );
  } else {
    const u = ramp(f, cBack, dur);
    shot = (
      <g transform={cam(lerp(1.3, 1.5, eio(u)), 500, 900)}>
        <DarkRoom f={f} />
        <NeuralWeb x={0} y={250} w={1080} h={700} f={f} n={36} organised={1} k={0.25} />
        <Person {...CAST.mind} x={490} y={1560} h={1000} t={f} mood={u > 0.3 ? "surprised" : "neutral"} flip={Math.sin(f * 0.08) > 0.6} />
        <ellipse cx={490} cy={700} rx={260} ry={200} fill="#7fd0ff" opacity={0.08} />
      </g>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><BrainDefs /><MemDefs /></defs>
        {shot}
        {titleK > 0 && f < cBack ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={300} textAnchor="middle" fontFamily={SERIF} fontSize={110} fill="#ffd23f" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">100% BRAIN</text>
            <text x={540} y={420} textAnchor="middle" fontFamily={SERIF} fontSize={110} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">POWER?</text>
          </g>
        ) : null}
        <HudLabel x={540} y={260} text="COGNITIVE POTENTIAL: UNLOCKED" k={ramp(f, cBack + 10, cBack + 40)} size={36} />
        <FilmLook f={f} grain={0.05} />
        {f >= cBrain - 2 && f < cBrain + 2 ? <rect width={1080} height={1920} fill="#dff4ff" opacity={0.7} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
