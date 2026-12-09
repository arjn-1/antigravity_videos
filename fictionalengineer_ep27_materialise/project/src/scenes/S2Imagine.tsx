// S2 — IMAGINATION = CREATION (0:09–0:21). A tablet spirals together in his open hand (slow fake orbit, glass
// highlight sweep) and settles; a flashlight forms from a vortex, drops onto the table and switches on; a meal
// builds ingredient by ingredient on the table; a backpack and tools resolve from a point cloud midair and drop to
// the floor. Wide closing shot of everything he made.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MatterDefs, Materialise, Swirl, Lab27, Tablet, TABLET_SHAPES, Flashlight, TORCH_SHAPES, FoodPlate, Backpack, PACK_SHAPES, Toolset } from "../doc/matter";
import type { Shape } from "../doc/matter";
import { BigHand } from "../doc/electric";
import { Person, CAST } from "../doc/people";
import { Table, PlateOnly, Rice, Grill, Veg, PLATE_SH, RICE_SH, GRILL_SH, VEG_SH } from "../doc/x_s23";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#9a6a46", SLEEVE = "#e8e6e0";
const TOOL_SHAPES: Shape[] = [{ kind: "rect", x: -150, y: -160, w: 300, h: 230 }];
const FLOOR = 1500;

/** Gravity drop with one small bounce: from y0 to y1 over t∈[0,1]. */
const drop = (t: number, y0: number, y1: number) => {
  if (t <= 0) return y0;
  if (t < 0.7) { const u = t / 0.7; return y0 + (y1 - y0) * u * u; }
  const b = (t - 0.7) / 0.3; return y1 - Math.sin(Math.PI * b) * (y1 - y0) * 0.06;
};

/** Tablet with a glass highlight sweeping across. */
const TabletLive: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Tablet />
    <clipPath id="s2tab"><rect x={-150} y={-100} width={300} height={200} rx={8} /></clipPath>
    <g clipPath="url(#s2tab)"><rect x={-260 + ((f * 6) % 600)} y={-160} width={60} height={320} fill="#fff" opacity={0.22} transform="rotate(20)" /></g>
  </g>
);

export const S2Imagine: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cTorch = 98;
  const cFood = wcue(3, 2, "S2") - 6;        // "food"
  const cPack = cFood + 68;
  const cSec = wcue(3, 12, "S2");             // "seconds"
  const cWide = cSec + 40;
  const titleK = pop(f - 6, 10) * (1 - ramp(f, cFood - 8, cFood));

  let shot: React.ReactNode;
  if (f < cTorch) {
    const u = ramp(f, 6, 78);
    const th = lerp(-0.7, 0.5, eio(ramp(f, 0, cTorch)));
    const settle = ease(ramp(f, 70, 92));
    const ty = lerp(930, 1060, settle);
    shot = (
      <g transform={cam(lerp(1.0, 1.08, ramp(f, 0, cTorch)), 540, 1000)}>
        <Lab27 f={f} glow={0.5} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.25} />
        <BigHand x={540} y={1600} s={1.55} rot={0} skin={SKIN} sleeve={SLEEVE} curl={0.2} spread={0.1} />
        <g transform={`translate(540 ${ty}) scale(${Math.cos(th)} 1) skewY(${Math.sin(th) * 10}) translate(-540 ${-ty})`}>
          <Materialise x={540} y={ty} s={1.6} u={u} f={f} shapes={TABLET_SHAPES} n={240} seed={11} style="spiral" spread={380} blue={0.5} dotR={7}>
            <TabletLive f={f} />
          </Materialise>
        </g>
        <Swirl x={540} y={1180} f={f} k={1 - ramp(f, 40, 70)} R={200} />
      </g>
    );
  } else if (f < cFood) {
    const u = ramp(f, cTorch + 2, cTorch + 32);
    const dt = ramp(f, cTorch + 33, cTorch + 43);
    const top = 1180;
    const ty = drop(dt, 880, top - 34 * 1.4);
    const on = ease(ramp(f, cTorch + 46, cTorch + 50));
    shot = (
      <g transform={cam(lerp(1.15, 1.0, eio(ramp(f, cTorch, cFood))), 540, 1050)}>
        <Lab27 f={f} glow={0.3 + 0.4 * on} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.45 * (1 - on)} />
        <Table x={540} y={top} w={720} />
        <Materialise x={420} y={ty} s={1.4} u={u} f={f} shapes={TORCH_SHAPES} n={200} seed={17} style="vortex" spread={520} blue={0.25}>
          <Flashlight on={on} />
        </Materialise>
        {on > 0 ? <ellipse cx={1000} cy={1000} rx={300} ry={420} fill="#fff6d8" opacity={0.12 * on} /> : null}
        <Dust f={f} n={30} op={0.4 + 0.4 * on} />
      </g>
    );
  } else if (f < cPack) {
    const top = 1180;
    const pieces: { sh: Shape[]; a: number; b: number; el: React.ReactNode; seed: number }[] = [
      { sh: PLATE_SH, a: cFood, b: cFood + 22, el: <PlateOnly />, seed: 21 },
      { sh: RICE_SH, a: cFood + 12, b: cFood + 34, el: <Rice />, seed: 22 },
      { sh: GRILL_SH, a: cFood + 22, b: cFood + 44, el: <Grill />, seed: 23 },
      { sh: VEG_SH, a: cFood + 32, b: cFood + 54, el: <Veg />, seed: 24 },
    ];
    shot = (
      <g transform={cam(lerp(1.35, 1.2, ramp(f, cFood, cPack)), 540, 1110)}>
        <Lab27 f={f} glow={0.5} />
        <Table x={540} y={top} w={760} />
        <ellipse cx={540} cy={top - 20} rx={420} ry={120} fill="#fff2c8" opacity={0.08} />
        {pieces.map((p, i) => (
          <Materialise key={i} x={540} y={top - 70} s={1.4} u={ramp(f, p.a, p.b)} f={f} shapes={p.sh} n={i === 0 ? 160 : 90} seed={p.seed} style="cloud" solidFrom={0.5} dotR={6} blue={0.15}>
            {p.el}
          </Materialise>
        ))}
        {f > cFood + 58 ? <g transform={`translate(540 ${top - 70}) scale(1.4)`} opacity={ramp(f, cFood + 56, cFood + 62)}><FoodPlate /></g> : null}
        {[0, 1, 2].map((i) => <path key={i} d={`M${500 + i * 40},${top - 170} q${Math.sin(f * 0.06 + i) * 12},-40 0,-80`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.2 * ramp(f, cFood + 50, cFood + 60)} />)}
      </g>
    );
  } else {
    const u = ramp(f, cPack, cSec + 2);
    const dt = ramp(f, cSec + 6, cSec + 22);
    const py = drop(dt, 820, FLOOR - 150 * 1.1);
    const tyy = drop(ramp(f, cSec + 10, cSec + 26), 860, FLOOR - 70 * 0.9);
    const wide = eio(ramp(f, cWide, dur));
    shot = (
      <g transform={cam(lerp(1.15, 0.92, wide), lerp(560, 520, wide), lerp(1080, 1120, wide))}>
        <Lab27 f={f} glow={0.6} />
        <Table x={180} y={1180} w={420} />
        <g transform="translate(150 1110) scale(0.6)" opacity={ramp(f, cWide - 10, cWide)}><FoodPlate /></g>
        <g transform="translate(300 1140) scale(0.6)" opacity={ramp(f, cWide - 10, cWide)}><Flashlight on={1} /></g>
        <Materialise x={430} y={py} s={1.1} u={u} f={f} shapes={PACK_SHAPES} n={220} seed={31} style="cloud" solidFrom={0.7} dotR={6} blue={0.4}>
          <Backpack />
        </Materialise>
        <Materialise x={760} y={tyy} s={0.9} u={u} f={f} shapes={TOOL_SHAPES} n={160} seed={33} style="cloud" solidFrom={0.75} dotR={6} blue={0.6}>
          <Toolset />
        </Materialise>
        {dt > 0.68 && dt < 0.95 ? <ellipse cx={430} cy={FLOOR} rx={200} ry={20} fill="#c8b890" opacity={0.25} /> : null}
        <g opacity={wide}><Person {...CAST.maker} x={980} y={1540} h={640} t={f} mood="smile" aR={20} /></g>
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><MatterDefs /></defs>
        {shot}
        {titleK > 0 ? (
          <g transform={`translate(540 260) scale(${clamp(titleK)}) translate(-540 -260)`} opacity={clamp(titleK)}>
            <text x={540} y={205} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">IMAGINATION</text>
            <rect x={505} y={236} width={70} height={12} rx={3} fill="#ffd23f" stroke="#000" strokeOpacity={0.5} strokeWidth={3} />
            <rect x={505} y={258} width={70} height={12} rx={3} fill="#ffd23f" stroke="#000" strokeOpacity={0.5} strokeWidth={3} />
            <text x={540} y={355} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill="#ffd23f" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">CREATION</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
      </svg>
    </AbsoluteFill>
  );
};
