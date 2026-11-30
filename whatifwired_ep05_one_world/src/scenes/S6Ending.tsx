import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, springish } from "../popup/kit";
import { CAST, Person, Stars, WorldGlobe } from "../popup/shapes";
import { Logo } from "../components/Logo";
import { wcue } from "../timing";

export const S6Ending: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
    const cOr = wcue(10, 0, "S6");
  const cSep = wcue(10, 4, "S6");
  const spaceAt = cOr - 8;
  const L0 = cSep + 26;
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };

  const titles = (
    <>
      <PopLine f={f} inAt={4} outAt={cSep + 4} y={290} size={118} fill={PU.card} edgeColor={PU.ink} text="WOULD ONE WORLD" />
      <PopLine f={f} inAt={14} outAt={cSep + 6} y={440} size={140} fill={PU.yellow} text="BE BETTER?" tilt={-2} />
    </>
  );

  // part A: the connected globe, with people from every region standing around it
  if (f < spaceAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [spaceAt - 7, spaceAt], [0, 1], clamp));
    const together = springish(f - 10);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, #3d5a4a 0%, #142028 60%, #070b10 100%)" }}>
        <Book open={open} zoom={interpolate(f, [0, spaceAt], [1.2, 1.08], io)} y={90} top={330} backFill="#0f1a2c"
          back={<Stars n={60} t={f} w={1080} h={1100} />} floorFill="#2a3a3a">
          <Card z={120} rise={springish(f + 4)}>
            <WorldGlobe cx={540} cy={430} r={240} id="s6g" rot={0.3 + f * 0.0016} borders={0} unify={1} glow={0.8 + 0.2 * Math.sin(f * 0.2)} t={f} />
            <path d="M522,668 L514,900 L566,900 L558,668 Z" fill={PU.card} />
          </Card>
          <Card z={220} rise={together}>
            <path d="M60,940 V880 C260,850 820,850 1020,880 V940 Z" fill="#3f6f5a" {...edge} />
            {CAST.map((cs, i) => {
              const x = 110 + i * 123;
              const lift = i === 3 || i === 4 ? 0 : Math.abs(i - 3.5) * 6;
              return <Person key={i} x={x} y={900 - lift} s={0.62} {...cs} pose={{ aL: 70, aR: 70 }} smile={1} />;
            })}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // part B: zoom out to the planet floating in space; the book closes; the channel card
  const g = f - spaceAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [cSep - 2, cSep + 20], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  const fade = interpolate(f, [cSep + 10, cSep + 24], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#05080f" }}>
      <AbsoluteFill style={{ opacity: fade, background: "radial-gradient(ellipse at 50% 42%, #2a3a52 0%, #0b1020 60%, #04060c 100%)" }}>
        <Book open={open} zoom={interpolate(g, [0, 24], [1.4, 0.95], { ...clamp, easing: Easing.out(Easing.cubic) })} cam={interpolate(f, [spaceAt, cSep + 20], [-19, -34], clamp)}
          y={100} top={330} backFill="#0b1020" back={<Stars n={80} t={f} w={1080} h={1100} />} floorFill="#1a2a3a">
          <Card z={140}>
            <WorldGlobe cx={540} cy={560} r={200} id="s6g2" rot={0.5 + f * 0.0016} borders={0} unify={1} glow={0.9} t={f} />
          </Card>
        </Book>
      </AbsoluteFill>
      {titles}
      <Logo f={f} L0={L0} />
    </AbsoluteFill>
  );
};
