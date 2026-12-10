// S4 — THE 10% MYTH IS FALSE! (0:36–0:52). A brain floats in a dark scientific space, slowly turning. Different
// tasks light different regions (vision → occipital, memory → hippocampus + temporal, attention → frontal) with
// signals travelling between them; the 10% myth card is struck through; several regions cooperate on a complex task
// (never all at max); finally the same network fires faster and more in sync — labelled as the FICTIONAL superpower.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BrainDefs, Brain, NeuralWeb, HudLabel, MythCard, Region } from "../doc/brain";
import { SciVoid, TaskChip } from "../doc/x_s45";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

type Act = Partial<Record<Region, number>>;
const BASE: Act = { prefrontal: 0.12, frontal: 0.12, motor: 0.1, parietal: 0.12, temporal: 0.12, hippocampus: 0.1, occipital: 0.12, cerebellum: 0.1 };
const mix = (a: Act, b: Act, u: number): Act => {
  const o: Act = {};
  (Object.keys(BASE) as Region[]).forEach((r) => { o[r] = lerp(a[r] ?? BASE[r] ?? 0, b[r] ?? BASE[r] ?? 0, u); });
  return o;
};
const TASKS: { act: Act; paths: number[]; chip: string; icon: "eye" | "memory" | "focus" | "complex"; c: string }[] = [
  { act: { ...BASE, occipital: 0.95, parietal: 0.35 }, paths: [0], chip: "TASK: SEEING A FACE", icon: "eye", c: "#5affb0" },
  { act: { ...BASE, hippocampus: 0.95, temporal: 0.75 }, paths: [3, 5], chip: "TASK: REMEMBERING", icon: "memory", c: "#ff7ad8" },
  { act: { ...BASE, frontal: 0.9, prefrontal: 0.8 }, paths: [2, 1], chip: "TASK: PAYING ATTENTION", icon: "focus", c: "#ffcf5a" },
  { act: { ...BASE, occipital: 0.7, parietal: 0.7, prefrontal: 0.75, frontal: 0.6, hippocampus: 0.6, temporal: 0.55, motor: 0.4, cerebellum: 0.35 }, paths: [0, 1, 2, 3, 4, 5, 8], chip: "COMPLEX TASK: NETWORKS TOGETHER", icon: "complex", c: "#7fe8ff" },
];

export const S4Truth: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c1 = wcue(7, 4, "S4") - 4;          // "The ten percent myth…"
  const cStrike0 = wcue(7, 7, "S4"), cStrike1 = wcue(7, 9, "S4") + 6;
  const cAll = wcue(7, 10, "S4");           // "We use virtually all…"
  const c2 = wcue(8, 0, "S4") - 4;          // "Different regions work together"
  const c3 = wcue(9, 0, "S4") - 4;          // "The real superpower…"
  const titleK = pop(f - 4, 10);

  let act: Act = BASE, paths: number[] = [], speed = 1, chip: React.ReactNode = null, labels = true;
  let bx = 540, by = 820, bs = 1.0;
  if (f < c1) {
    const half = c1 / 2, i = f < half ? 0 : 1, lf = f - i * half;
    act = mix(i === 0 ? BASE : TASKS[0].act, TASKS[i].act, ease(ramp(lf, 0, 10)));
    paths = TASKS[i].paths;
    chip = <TaskChip x={540} y={1270} icon={TASKS[i].icon} text={TASKS[i].chip} k={ramp(lf, 0, 8)} c={TASKS[i].c} />;
  } else if (f < c2) {
    const u = ease(ramp(f, c1, c1 + 14));
    bs = lerp(1.0, 0.72, u); by = lerp(820, 640, u);
    labels = false;
    if (f < cAll) { act = mix(TASKS[1].act, BASE, u); }
    else {
      // every region takes its turn over time — virtually all of it gets used
      const order: Region[] = ["occipital", "parietal", "motor", "frontal", "prefrontal", "temporal", "hippocampus", "cerebellum"];
      const k = (f - cAll) / 5;
      act = { ...BASE };
      order.forEach((r, i) => { const d = Math.abs(((k - i) % 8 + 8) % 8); act[r] = 0.15 + 0.75 * Math.max(0, 1 - Math.min(d, 8 - d) / 1.6); });
      paths = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    }
  } else if (f < c3) {
    const seg = (c3 - c2) / 4, i = Math.min(3, Math.floor((f - c2) / seg)), lf = f - c2 - i * seg;
    const prev = i === 0 ? BASE : TASKS[i - 1].act;
    act = mix(prev, TASKS[i].act, ease(ramp(lf, 0, 10)));
    paths = TASKS[i].paths;
    chip = <TaskChip x={540} y={1270} icon={TASKS[i].icon} text={TASKS[i].chip} k={ramp(lf, 0, 8)} c={TASKS[i].c} />;
  } else {
    const sync = 0.5 + 0.5 * Math.sin(f * 0.35);
    act = { ...TASKS[3].act };
    (Object.keys(act) as Region[]).forEach((r) => { act[r] = Math.min(0.85, (TASKS[3].act[r] ?? 0.2) * (0.75 + 0.3 * sync)); });
    paths = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    speed = lerp(1, 2.6, ease(ramp(f, c3, c3 + 30)));
    labels = false;
  }
  const wob = 1 + 0.05 * Math.sin(f * 0.04);
  const pf = f * speed;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><BrainDefs /></defs>
        <g transform={cam(lerp(1.08, 1.0, eio(ramp(f, 0, 40))) + 0.03 * Math.sin(f * 0.02), 540, 960)}>
          <SciVoid f={f} />
          <NeuralWeb x={-60} y={250} w={1200} h={1200} f={pf} n={42} organised={1} k={f >= c3 ? 0.35 : 0.18} />
          <g transform={`translate(${bx} ${by}) scale(${wob} 1) translate(${-bx} ${-by})`}>
            <Brain x={bx} y={by} s={bs} f={pf} act={act} paths={paths} holo={1} labels={labels} rot={-3 + 3 * Math.sin(f * 0.03)} />
          </g>
        </g>
        {chip}
        <MythCard x={540} y={1150} k={ramp(f, c1, c1 + 10) * (1 - ramp(f, c2 - 6, c2 + 4))} strike={ramp(f, cStrike0, cStrike1)} />
        <HudLabel x={540} y={1270} text="FICTIONAL: BETTER COORDINATION, NOT MORE NEURONS" k={ramp(f, c3 + 30, c3 + 70)} size={24} c="#ffcf5a" />
        {titleK > 0 ? (
          <g transform={`translate(540 230) scale(${titleK}) translate(-540 -230)`}>
            <text x={540} y={200} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">THE 10% MYTH</text>
            <text x={540} y={312} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill="#ff7a6a" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">IS FALSE!</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {f < 3 ? <rect width={1080} height={1920} fill="#dff4ff" opacity={0.6 * (1 - f / 3)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
