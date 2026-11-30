import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, springish } from "../popup/kit";
import { Earth, Escort, Mothership, Person, SolarSystem, Stars } from "../popup/shapes";
import { Logo } from "../components/Logo";
import { wcue } from "../timing";

export const S6Ending: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cWould = wcue(12, 4, "S6");
  const cWhat = wcue(13, 0, "S6");
  const sysAt = cWould + 24;
  const L0 = cWhat + 22;
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };

  const titles = (
    <>
      <PopLine f={f} inAt={cWould - 4} outAt={cWhat + 4} y={290} size={122} fill={PU.card} edgeColor={PU.ink} text="WOULD HUMANITY" />
      <PopLine f={f} inAt={cWould + 6} outAt={cWhat + 6} y={440} size={150} fill={PU.yellow} text="SURVIVE?" tilt={-2} />
    </>
  );

  // part A: Earth surrounded; one tiny person stands on top, looking out
  if (f < sysAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [sysAt - 7, sysAt], [0, 1], clamp));
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #2a2350 0%, #07061a 75%)" }}>
        <Book open={open} zoom={interpolate(f, [0, sysAt], [1.3, 1.12], io)} y={100} top={330} backFill="#0b0a1c"
          back={<Stars n={70} t={f} w={1080} h={1100} />} floorFill="#1a1638">
          <Card z={50} shadow={false}><Mothership x={540} y={200} s={0.6} t={f} /></Card>
          <Card z={120}>
            <Earth cx={540} cy={680} r={240} id="s6e" rot={0.4 + f * 0.0015} />
            <path d="M522,915 L514,1100 L566,1100 L558,915 Z" fill={PU.card} />
          </Card>
          <Card z={150}>
            <Person x={540} y={448} s={0.32} shirt="#3f8ec9" pose={{ aL: 12, aR: 12 }} smile={0} />
          </Card>
          <Card z={190} shadow>
            {[[180, 520, -15], [900, 500, 15], [140, 860, -5], [940, 880, 5], [300, 380, -10], [780, 380, 10]].map(([x, y, r], i) => (
              <Escort key={i} x={x + Math.sin(f * 0.04 + i) * 10} y={y + Math.cos(f * 0.05 + i) * 8} s={0.45} t={f + i} rot={r} />
            ))}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // part B: zoom out to the whole solar system, then the book closes
  const g = f - sysAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [cWhat - 4, cWhat + 18], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  const fade = interpolate(f, [cWhat + 8, cWhat + 22], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#05040c" }}>
      <AbsoluteFill style={{ opacity: fade, background: "radial-gradient(ellipse at 50% 45%, #2a2350 0%, #07061a 75%)" }}>
        <Book open={open} zoom={interpolate(g, [0, 24], [1.4, 0.98], { ...clamp, easing: Easing.out(Easing.cubic) })} cam={interpolate(f, [sysAt, cWhat + 18], [-19, -34], clamp)}
          y={100} top={330} backFill="#0b0a1c" back={<Stars n={70} t={f} w={1080} h={1100} />} floorFill="#1a1638">
          <Card z={120}>
            <SolarSystem cx={540} cy={600} s={0.95} t={f + 300} />
          </Card>
          <Card z={170} shadow={false}>
            {Array.from({ length: 10 }, (_, i) => {
              const a = (f + 300) * 0.01 * (1.5 - 2 * 0.15) + 2 * 1.7;
              const ex = 540 + Math.cos(a) * 195 * 0.95, ey = 600 + Math.sin(a) * 195 * 0.42 * 0.95;
              const b = i * 0.63 + f * 0.03;
              return <circle key={i} cx={ex + Math.cos(b) * 40} cy={ey + Math.sin(b) * 18} r={5} fill="#3fe0ff" />;
            })}
          </Card>
        </Book>
      </AbsoluteFill>
      {titles}
      <Logo f={f} L0={L0} />
    </AbsoluteFill>
  );
};
