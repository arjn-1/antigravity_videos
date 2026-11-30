import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, springish } from "../popup/kit";
import { Butterfly, Cloud, Earth, Flower, Stars } from "../popup/shapes";
import { Logo } from "../components/Logo";
import { wcue } from "../timing";

export const S6Ending: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cWorld = wcue(12, 2, "S6");
  const cReally = wcue(12, 6, "S6");
  const cThink = wcue(13, 0, "S6");
  const earthAt = cReally - 6;
  const L0 = cThink + 18;

  // part A: one flower alone in a quiet landscape; a butterfly's outline appears and fades
  if (f < earthAt) {
    const open = Math.min(springish(f + 4, 150, 14), 1 - interpolate(f, [earthAt - 7, earthAt], [0, 1], clamp));
    const ghost = interpolate(f, [10, 20, 34, 44], [0, 1, 1, 0], clamp);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #5a4a5a 0%, #1a1420 75%)" }}>
        <Book open={open} zoom={interpolate(f, [0, earthAt], [1.3, 1.1])} y={140} top={330} backFill="#e8b9a0"
          floorFill="#6a7a4a"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#eab7a0" />
            <rect x={0} y={500} width={1080} height={600} fill="#f2cba0" />
            <path d="M58,1100 V820 C220,780 380,800 540,820 C700,790 860,780 1022,800 V1100 Z" fill="#8a9a6a" />
          </g>}>
          <Card z={40}><Cloud cx={250} cy={300} s={0.7} fill="#f8e8de" shade="#e8cfc0" /></Card>
          <Card z={180} rise={springish(f + 2)}>
            <Flower x={540} y={1080} h={460} s={1.3} color={PU.coralP} sway={Math.sin(f * 0.04) * 10} />
          </Card>
          <Card z={220} shadow={false} opacity={ghost}>
            <Butterfly x={700 - f * 2} y={380 + Math.sin(f * 0.2) * 20} s={1.0} flap={f * 0.3} ghost />
          </Card>
          <Card z={280} rise={springish(f - 2)}>
            <path d="M40,1100 V1040 C240,1020 420,1030 540,1040 C700,1022 880,1016 1040,1040 V1100 Z" fill="#7a8a5a" {...edge} />
          </Card>
        </Book>
        <PopLine f={f} inAt={cWorld} outAt={earthAt + 30} y={290} size={130} fill={PU.card} edgeColor={PU.ink} text="A WORLD" />
        <PopLine f={f} inAt={cWorld + 8} outAt={earthAt + 32} y={430} size={108} fill={PU.yellow} text="WITHOUT INSECTS." />
      </AbsoluteFill>
    );
  }

  // part B: zoom out to the whole Earth, the pop-up book closes, then the channel card
  const g = f - earthAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [cThink - 8, cThink + 14], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  const fade = interpolate(f, [cThink + 4, cThink + 18], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#05080f" }}>
      <AbsoluteFill style={{ opacity: fade, background: "radial-gradient(ellipse at 50% 42%, #3d6a5a 0%, #1d3a3a 60%, #0b1a1e 100%)" }}>
        <Book open={open} zoom={interpolate(g, [0, 30], [1.35, 0.95], { ...clamp, easing: Easing.out(Easing.cubic) })} cam={interpolate(f, [earthAt, cThink + 14], [-19, -34], clamp)}
          y={100} top={330} backFill="#123040" back={<Stars n={50} t={f} w={1080} h={1100} />} floorFill="#3f7a52">
          <Card z={140}>
            <Earth cx={540} cy={540} r={270} id="s6e" rot={0.7 + f * 0.0016} damage={0.35} />
            <path d="M522,806 L514,1100 L566,1100 L558,806 Z" fill={PU.card} />
          </Card>
          <Card z={250}>
            <Flower x={760} y={1080} h={200} s={0.8} color={PU.coralP} />
          </Card>
        </Book>
      </AbsoluteFill>
      <PopLine f={f} inAt={cWorld} outAt={earthAt + 30} y={290} size={130} fill={PU.card} edgeColor={PU.ink} text="A WORLD" />
      <PopLine f={f} inAt={cWorld + 8} outAt={earthAt + 32} y={430} size={108} fill={PU.yellow} text="WITHOUT INSECTS." />
      <Logo f={f} L0={L0} />
    </AbsoluteFill>
  );
};
