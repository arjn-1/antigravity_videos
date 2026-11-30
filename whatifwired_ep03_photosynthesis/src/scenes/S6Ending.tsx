import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, springish } from "../popup/kit";
import { Beams, Earth, Food, Icon, Person, PotPlant, Stars, Sun, Tree } from "../popup/shapes";
import { Logo } from "../components/Logo";
import { wcue } from "../timing";

export const S6Ending: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cMeals = wcue(12, 3, "S6");
  const cThink = wcue(13, 0, "S6");
  const earthAt = cMeals + 26;
  const L0 = cThink + 22;

  const titles = (
    <>
      <PopLine f={f} inAt={3} outAt={earthAt + 28} y={290} size={118} fill={PU.card} edgeColor={PU.ink} text="WOULD YOU STILL" />
      <PopLine f={f} inAt={12} outAt={earthAt + 30} y={440} size={140} fill={PU.yellow} text="EAT FOOD?" tilt={-2} />
    </>
  );

  // part A: lunch under a tree, sun on green skin — and the little plant winks
  if (f < earthAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [earthAt - 7, earthAt], [0, 1], clamp));
    const chew = Math.abs(Math.sin(f * 0.35));
    const wink = f > cMeals - 2 && f < cMeals + 10 ? 1 : 0;
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #4f7a5a 0%, #12201a 75%)" }}>
        <Book open={open} zoom={interpolate(f, [0, earthAt], [1.25, 1.1])} y={20} top={330} backFill="#ffe3a0" floorFill="#5f9a4a"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill="#ffe7b0" /><path d="M58,1100 V860 C220,820 380,840 540,860 C700,830 860,820 1022,840 V1100 Z" fill="#86c98a" /></g>}>
          <Card z={20}><Sun cx={850} cy={220} r={85} spin={f * 0.008} /></Card>
          <Card z={60} shadow={false}><Beams sx={850} sy={220} tx={560} ty={820} n={5} spread={260} t={f} /></Card>
          <Card z={110} rise={springish(f + 4)}><Tree x={230} y={1080} s={1.7} seed={7} /></Card>
          <Card z={180} rise={springish(f + 2)}>
            <path d="M420,1100 L440,940 L470,940 L460,1100 Z" fill="#8a5a36" />
            <rect x={360} y={900} width={460} height={56} rx={12} fill="#d84a3e" {...edge} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={380 + i * 110} y={904} width={55} height={48} fill="#fbeee0" opacity={0.5} />)}
            <Person x={560} y={900} s={1.35} sit green={1} leaves={1} glow={0.6} smile={1} mouthOpen={chew} pose={{ aL: 25, aR: 30, bR: 140 }} />
            <ellipse cx={730} cy={892} rx={70} ry={15} fill={PU.card} stroke="#d8cfba" strokeWidth={4} />
            <Food kind="apple" x={720} y={872} s={0.65} />
          </Card>
          <Card z={240} rise={springish(f - 2)}>
            <PotPlant x={890} y={960} s={1.45} wink={wink} />
            {wink ? <g transform="translate(970 760)"><Icon kind="spark" s={1.2} /></g> : null}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // part B: zoom out to the whole Earth, the book closes, the channel card
  const g = f - earthAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [cThink - 6, cThink + 16], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  const fade = interpolate(f, [cThink + 6, cThink + 20], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#05080f" }}>
      <AbsoluteFill style={{ opacity: fade, background: "radial-gradient(ellipse at 50% 42%, #3d6a5a 0%, #1d3a3a 60%, #0b1a1e 100%)" }}>
        <Book open={open} zoom={interpolate(g, [0, 26], [1.4, 0.95], { ...clamp, easing: Easing.out(Easing.cubic) })} cam={interpolate(f, [earthAt, cThink + 16], [-19, -34], clamp)}
          y={100} top={330} backFill="#123040" back={<Stars n={50} t={f} w={1080} h={1100} />} floorFill="#3f7a52">
          <Card z={20}><Sun cx={880} cy={220} r={70} spin={f * 0.01} /></Card>
          <Card z={140}>
            <Earth cx={540} cy={560} r={270} id="s6e" rot={0.2 + f * 0.0016} />
            <path d="M522,826 L514,1100 L566,1100 L558,826 Z" fill={PU.card} />
          </Card>
          <Card z={220}>
            <Person x={540} y={300} s={0.35} green={1} leaves={1} glow={0.8} pose={{ aL: 150, aR: 150 }} />
          </Card>
        </Book>
      </AbsoluteFill>
      {titles}
      <Logo f={f} L0={L0} />
    </AbsoluteFill>
  );
};
