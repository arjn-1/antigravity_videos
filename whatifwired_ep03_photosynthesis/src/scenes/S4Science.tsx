import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, blob, clamp, edge, springish } from "../popup/kit";
import { Beams, Food, Icon, Magnifier, Meter, Person, Sun } from "../popup/shapes";
import { wcue } from "../timing";

// A big leafy plant: lots of broad leaves = lots of surface for catching light
const BigPlant: React.FC<{ x: number; y: number; s?: number; glow?: number; t?: number }> = ({ x, y, s = 1, glow = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-14,0 L-10,-300 L10,-300 L14,0 Z" fill="#6b8a3a" {...edge} strokeWidth={8} />
    {Array.from({ length: 11 }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      const yy = -60 - i * 26;
      const len = 190 - i * 7;
      const sway = Math.sin(t * 0.05 + i) * 4;
      return (
        <g key={i} transform={`translate(0 ${yy}) rotate(${side * (35 + i * 3) + sway})`}>
          <path d={`M0,0 C${len * 0.3},${-len * 0.35} ${len * 0.8},${-len * 0.35} ${len},0 C${len * 0.8},${len * 0.3} ${len * 0.3},${len * 0.3} 0,0 Z`} transform={side < 0 ? "scale(-1 1)" : ""} fill={i % 3 === 0 ? PU.leafL : PU.leaf} {...edge} strokeWidth={7} />
        </g>
      );
    })}
    {glow > 0 ? <circle cx={0} cy={-200} r={230} fill="#e9ff9a" opacity={0.15 * glow} /> : null}
  </g>
);

export const S4Science: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S4");
  const cPlants = c(8, 0), cSpec = c(8, 2), cCapt = c(8, 4);
  const cHumans = c(9, 0), cLess = c(9, 2), cMuscles = c(9, 9), cBurn = c(9, 12), cAmounts = c(9, 14);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const humanAt = cHumans - 6;

  // ---- part A: "Why?" then the plant and its light-catching structures ----
  if (f < humanAt) {
    const open = Math.min(springish(f - cPlants + 10, 150, 14), 1 - interpolate(f, [humanAt - 7, humanAt], [0, 1], clamp));
    const mag = springish(f - cSpec + 2);
    const beams = interpolate(f, [cCapt - 6, cCapt + 8], [0.4, 1], clamp);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2f5f52 0%, #0f1f1a 75%)" }}>
        {f >= cPlants - 12 ? (
          <Book open={open} zoom={interpolate(f, [cPlants, humanAt], [1.15, 1.3], io)} y={40} top={150} backFill="#a8dcf2" floorFill="#5f9a4a"
            back={<g><rect x={0} y={0} width={1080} height={1100} fill="#a8dcf2" /><path d="M58,1100 V840 C220,790 380,820 540,840 C700,810 860,790 1022,820 V1100 Z" fill="#86c98a" /></g>}>
            <Card z={20}><Sun cx={860} cy={220} r={90} spin={f * 0.008} /></Card>
            <Card z={90} shadow={false} opacity={beams}><Beams sx={860} sy={220} tx={420} ty={700} n={7} spread={520} t={f} /></Card>
            <Card z={160} rise={springish(f - cPlants + 8)}>
              <BigPlant x={400} y={1080} s={1.85} glow={beams} t={f} />
            </Card>
            <Card z={250} rise={mag}>
              <Magnifier x={780} y={640} r={170} t={f} />
              <path d="M650,580 L520,520" stroke={PU.card} strokeWidth={8} strokeDasharray="14 10" />
            </Card>
          </Book>
        ) : null}
        <PopLine f={f} inAt={0} outAt={cPlants - 10} y={980} size={300} fill={PU.yellow} text="WHY?" tilt={-4} />
      </AbsoluteFill>
    );
  }

  // ---- part B: the person, the meter that barely moves, energy-hungry muscles and brain ----
  const g = f - humanAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const charge = interpolate(f, [humanAt + 8, cLess + 10], [0.04, 0.22], { ...clamp, easing: Easing.out(Easing.cubic) });
  const drain = interpolate(f, [cBurn - 4, cAmounts + 20], [0, 1], clamp);
  const level = charge - drain * 0.17;
  const icons = springish(f - cMuscles + 4);
  const tired = interpolate(f, [cBurn, cAmounts + 6], [0, 1], clamp);
  const food = springish(f - cAmounts + 2);
  const zoom = interpolate(f, [humanAt, cLess, cMuscles, cAmounts, dur], [1.2, 1.1, 1.18, 1.1, 1.12], io);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${drain > 0.3 ? "#3a2a3a" : "#2f4f62"} 0%, #0b1020 75%)` }}>
      <Book open={open} zoom={zoom} y={110} top={330} backFill="#a8dcf2" floorFill="#5f9a4a"
        back={<g><rect x={0} y={0} width={1080} height={1100} fill={drain > 0.3 ? "#9ab4c4" : "#a8dcf2"} /><path d="M58,1100 V860 C220,820 380,840 540,860 C700,830 860,820 1022,840 V1100 Z" fill="#86c98a" /></g>}>
        <Card z={20}><Sun cx={860} cy={200} r={85} spin={f * 0.008} /></Card>
        <Card z={90} shadow={false} opacity={1 - drain * 0.5}><Beams sx={860} sy={200} tx={380} ty={760} n={4} spread={180} t={f} /></Card>
        {/* the comparison: a plant's many leaves next to one person's skin */}
        <Card z={120} rise={Math.min(springish(f - cLess + 4), 1 - interpolate(f, [cMuscles - 6, cMuscles], [0, 1], clamp))}>
          <BigPlant x={150} y={1080} s={1.05} glow={1} t={f} />
        </Card>
        <Card z={170} rise={springish(g + 2)}>
          <Person x={420} y={1070} s={1.4} green={1} leaves={1} glow={(1 - tired) * 0.5} tired={tired} smile={tired > 0.5 ? -0.8 : 0.6}
            pose={{ aL: 20, aR: food > 0.5 ? 70 : 20, bR: food > 0.5 ? -10 : 0 }} />
        </Card>
        <Card z={210} rise={icons}>
          <g transform={`translate(420 490) scale(${Math.min(1, icons)})`}><Icon kind="brain" s={0.9} /></g>
          <g transform={`translate(240 720) scale(${Math.min(1, icons)})`}><Icon kind="muscle" s={0.9} /></g>
          {f > cBurn - 2 ? [[480, 420], [300, 650]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + 0.15 * Math.sin(f * 0.6 + i)})`}><Icon kind="flame" /></g>
          )) : null}
        </Card>
        <Card z={230} rise={springish(g - 4)}>
          <Meter x={820} y={420} s={1.15} level={level} />
        </Card>
        <Card z={260} rise={food}>
          <path d="M640,1100 L650,860 L670,860 L660,1100 Z M880,1100 L870,860 L890,860 L900,1100 Z" fill="#6b4428" {...edge} strokeWidth={6} />
          <rect x={600} y={830} width={340} height={40} rx={8} fill="#8a5a36" {...edge} />
          <ellipse cx={770} cy={822} rx={140} ry={24} fill={PU.card} stroke="#d8cfba" strokeWidth={4} />
          <Food kind="bread" x={710} y={790} s={1.0} />
          <Food kind="apple" x={830} y={790} s={1.0} />
        </Card>
      </Book>
      <PopLine f={f} inAt={cBurn} outAt={dur - 8} y={290} size={130} fill={PU.card} edgeColor={PU.ink} text="NOT ENOUGH" tilt={-2} />
      <PopLine f={f} inAt={cBurn + 8} outAt={dur - 6} y={440} size={140} fill={PU.red} text="ENERGY!" tilt={2} />
    </AbsoluteFill>
  );
};
