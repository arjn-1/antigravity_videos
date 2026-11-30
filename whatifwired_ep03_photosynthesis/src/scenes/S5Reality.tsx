import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, mixColor, springish } from "../popup/kit";
import { Beams, Cloud, Food, Icon, Meter, Person, PotPlant, Sun } from "../popup/shapes";
import { wcue } from "../timing";

const Fork: React.FC = () => (
  <g transform="rotate(160)">
    <rect x={-4} y={0} width={8} height={60} rx={3} fill="#c8ccd2" stroke={PU.card} strokeWidth={3} />
    <path d="M-10,60 v22 M-3,60 v22 M4,60 v22 M10,60 v22" stroke="#c8ccd2" strokeWidth={4} />
    <circle cx={0} cy={88} r={10} fill={PU.red} />
  </g>
);

export const S5Reality: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S5");
  const cWed = c(10, 5), cStill = c(10, 7), cMight = c(11, 0), cReplace = c(11, 6);
  const splitAt = cMight - 6;

  // ---- part A: clouds roll over the sun; the meter empties; off to the food ----
  if (f < splitAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [splitAt - 7, splitAt], [0, 1], clamp));
    const cover = interpolate(f, [8, 28], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const run = interpolate(f, [cWed, cWed + 16], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
    const eat = f >= cStill - 4;
    const level = eat ? interpolate(f, [cStill, splitAt], [0.04, 0.55], clamp) : interpolate(f, [10, 50], [0.22, 0.03], clamp);
    const tired = eat ? interpolate(f, [cStill, cStill + 20], [1, 0], clamp) : interpolate(f, [24, 50], [0, 1], clamp);
    const chew = eat ? Math.abs(Math.sin((f - cStill) * 0.35)) : 0;
    const px = 330 + run * 280;
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${mixColor("#2f5f72", "#3a3a4a", cover)} 0%, #0b1020 75%)` }}>
        <Book open={open} zoom={1.12} y={60} top={150} backFill="#a8dcf2" floorFill="#5f9a4a"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill={mixColor("#a8dcf2", "#7f8ea0", cover)} /><path d="M58,1100 V860 C220,820 380,840 540,860 C700,830 860,820 1022,840 V1100 Z" fill={mixColor("#86c98a", "#6a8a6a", cover)} /></g>}>
          <Card z={20}><Sun cx={760} cy={220} r={85} spin={f * 0.008} /></Card>
          <Card z={40} tf={`translateX(${interpolate(cover, [0, 1], [-560, 0])}px)`}>
            <Cloud cx={720} cy={230} s={1.6} fill="#c9d2da" shade="#9aa6b2" />
            <Cloud cx={900} cy={300} s={1.1} fill="#b9c3cb" shade="#8e9aa4" />
          </Card>
          <Card z={90} shadow={false} opacity={1 - cover}><Beams sx={760} sy={220} tx={330} ty={760} n={4} spread={200} t={f} /></Card>
          <Card z={170} rise={springish(f + 4)}>
            <Person x={px} y={1060} s={1.35} green={1} leaves={1} tired={tired} smile={eat ? 1 : -0.8} mouthOpen={eat ? chew : 0}
              pose={eat ? { aL: 20, aR: 30, bR: 140 } : { aL: 15 + run * 30, aR: 15 + run * 30 }} hand={eat ? <Fork /> : undefined} />
            {tired > 0.6 && !eat ? <text x={px + 90} y={640} fontFamily="Lilita One" fontSize={60} fill={PU.card} stroke={PU.ink} strokeWidth={8} paintOrder="stroke">z z</text> : null}
          </Card>
          <Card z={230} rise={springish(f - 2)}><Meter x={190} y={430} s={1.0} level={level} /></Card>
          <Card z={250} rise={springish(f - cWed + 10)}>
            <path d="M690,1100 L700,880 L720,880 L710,1100 Z M920,1100 L910,880 L930,880 L940,1100 Z" fill="#6b4428" {...edge} strokeWidth={6} />
            <rect x={650} y={850} width={330} height={40} rx={8} fill="#8a5a36" {...edge} />
            <ellipse cx={815} cy={842} rx={140} ry={24} fill={PU.card} stroke="#d8cfba" strokeWidth={4} />
            <Food kind="egg" x={770} y={815} s={1.0} />
            <Food kind="bread" x={880} y={808} s={0.85} />
          </Card>
        </Book>
      </AbsoluteFill>
    );
  }

  // ---- part B: split screen — the plant on sunlight alone, the person eating in the sun ----
  const g = f - splitAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const chew = Math.abs(Math.sin(g * 0.35));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #3f6f6a 0%, #0f1f22 75%)" }}>
      <Book open={open} zoom={1.1} y={120} top={330} backFill="#a8dcf2" floorFill="#5f9a4a"
        back={<g>
          <rect x={0} y={0} width={540} height={1100} fill="#ffe3a0" />
          <rect x={540} y={0} width={540} height={1100} fill="#a8dcf2" />
          <path d="M58,1100 V870 C200,840 400,850 540,870 C700,845 860,840 1022,860 V1100 Z" fill="#86c98a" />
        </g>}>
        <Card z={20}>
          <Sun cx={290} cy={230} r={80} spin={f * 0.01} />
          <Sun cx={820} cy={230} r={80} spin={-f * 0.01} />
        </Card>
        <Card z={80} shadow={false}>
          <Beams sx={290} sy={230} tx={290} ty={760} n={4} spread={200} t={f} />
          <Beams sx={820} sy={230} tx={800} ty={760} n={4} spread={180} t={f} />
        </Card>
        {/* the paper divider */}
        <Card z={120}><rect x={530} y={112} width={20} height={988} fill={PU.card} stroke={PU.ink} strokeWidth={3} /></Card>
        <Card z={170} rise={springish(g + 2)}>
          <PotPlant x={290} y={1060} s={2.1} happy={1} />
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 90} ${560 + (i % 2) * 40}) scale(${0.5 + 0.4 * Math.abs(Math.sin(f * 0.25 + i))})`}><Icon kind="spark" /></g>)}
        </Card>
        <Card z={190} rise={springish(g - 2)}>
          <Person x={800} y={1060} s={1.25} green={1} leaves={1} glow={0.5} smile={1} mouthOpen={chew} pose={{ aL: 20, aR: 30, bR: 140 }} hand={<Fork />} />
          <ellipse cx={880} cy={790} rx={0} ry={0} />
        </Card>
        <Card z={230} rise={springish(g - 6)}>
          <rect x={860} y={860} width={150} height={30} rx={8} fill="#8a5a36" {...edge} strokeWidth={8} />
          <path d="M880,890 V1100 M990,890 V1100" stroke="#6b4428" strokeWidth={12} />
          <ellipse cx={935} cy={852} rx={72} ry={16} fill={PU.card} stroke="#d8cfba" strokeWidth={4} />
          <Food kind="apple" x={935} y={830} s={0.7} />
        </Card>
      </Book>
      <PopLine f={f} inAt={splitAt + 4} outAt={dur - 8} y={290} size={118} fill={PU.yellow} text="SUNLIGHT ALONE" tilt={-2} />
      <PopLine f={f} inAt={cReplace - 6} outAt={dur - 6} y={430} size={96} fill={PU.card} edgeColor={PU.ink} text="WOULDN'T BE ENOUGH!" tilt={2} />
    </AbsoluteFill>
  );
};
