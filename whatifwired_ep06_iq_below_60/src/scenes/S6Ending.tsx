import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, springish } from "../popup/kit";
import { Brain, CAST, Person, Stars, WorldGlobe } from "../popup/shapes";
import { Logo } from "../components/Logo";
import { wcue } from "../timing";

// small paper houses and towers being built on the globe's horizon
const Rebuild: React.FC<{ f: number }> = ({ f }) => {
  const B = [
    { x: 200, w: 90, h: 150, c: "#e0a43a" }, { x: 300, w: 70, h: 210, c: "#3f8ec9" }, { x: 390, w: 100, h: 120, c: PU.leaf },
    { x: 590, w: 100, h: 140, c: PU.coralP }, { x: 700, w: 80, h: 230, c: "#8e6bd1" }, { x: 790, w: 100, h: 160, c: PU.turq },
  ];
  return (
    <g>
      {B.map((b, i) => {
        const k = Math.max(0, Math.min(1, springish(f - 4 - i * 5)));
        const h = b.h * k;
        return (
          <g key={i}>
            <rect x={b.x} y={900 - h} width={b.w} height={h} fill={b.c} {...edge} strokeWidth={8} />
            {h > 60 ? Array.from({ length: Math.floor(h / 50) }, (_, j) => (
              <rect key={j} x={b.x + 16} y={900 - h + 18 + j * 50} width={b.w - 32} height={22} rx={3} fill="#ffe9a8" opacity={0.9} />
            )) : null}
          </g>
        );
      })}
      {/* a crane lifting a block */}
      <g transform={`translate(520 ${900 - 300 * Math.min(1, springish(f - 2))})`}>
        <path d="M0,0 V300 M0,0 H160 M0,30 L40,0" stroke="#f5a623" strokeWidth={12} fill="none" {...{ strokeLinecap: "round" }} />
        <path d={`M140,0 V${60 + 20 * Math.sin(f * 0.15)}`} stroke={PU.ink} strokeWidth={4} />
        <rect x={115} y={58 + 20 * Math.sin(f * 0.15)} width={50} height={36} fill="#3f8ec9" {...edge} strokeWidth={5} />
      </g>
    </g>
  );
};

export const S6Ending: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cWhat = wcue(11, 0, "S6");
  const cThink = wcue(11, 3, "S6");
  const spaceAt = cWhat - 6;
  const L0 = cThink + 24;
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };

  const titles = (
    <>
      <PopLine f={f} inAt={4} outAt={cThink + 4} y={270} size={90} fill={PU.card} edgeColor={PU.ink} text="COULD CIVILISATION" />
      <PopLine f={f} inAt={12} outAt={cThink + 6} y={410} size={150} fill={PU.yellow} text="SURVIVE?" tilt={-2} />
    </>
  );

  if (f < spaceAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [spaceAt - 7, spaceAt], [0, 1], clamp));
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, #3a5a3a 0%, #13202a 60%, #070b10 100%)" }}>
        <Book open={open} zoom={interpolate(f, [0, spaceAt], [1.16, 1.06], io)} y={90} top={330} backFill="#0f1a2c"
          back={<Stars n={60} t={f} w={1080} h={1100} />} floorFill="#2a3a30">
          <Card z={110} rise={springish(f + 4)}>
            <WorldGlobe cx={540} cy={900} r={420} id="s6g" rot={0.2 + f * 0.001} borders={0} unify={0.25} glow={0.6} t={f} />
          </Card>
          <Card z={170} rise={springish(f)}>
            <g transform="translate(0 -180)"><Rebuild f={f} /></g>
          </Card>
          <Card z={230} rise={springish(f - 6)}>
            {CAST.slice(0, 6).map((cs, i) => (
              <Person key={i} x={180 + i * 144} y={830} s={0.5} {...cs} pose={{ aL: i % 2 ? 120 : 60, aR: i % 2 ? 60 : 120 }} />
            ))}
          </Card>
          <Card z={260} rise={springish(f - 10)}>
            <Brain x={540} y={300} s={0.75} glow={1} t={f} />
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  const g = f - spaceAt;
  const open = Math.min(springish(g + 8, 150, 14), interpolate(f, [cThink - 4, cThink + 18], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  const fade = interpolate(f, [cThink + 8, cThink + 22], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#05080f" }}>
      <AbsoluteFill style={{ opacity: fade, background: "radial-gradient(ellipse at 50% 42%, #2a3a52 0%, #0b1020 60%, #04060c 100%)" }}>
        <Book open={open} zoom={interpolate(g, [0, 24], [1.4, 0.95], { ...clamp, easing: Easing.out(Easing.cubic) })} cam={interpolate(f, [spaceAt, cThink + 18], [-19, -34], clamp)}
          y={100} top={330} backFill="#0b1020" back={<Stars n={80} t={f} w={1080} h={1100} />} floorFill="#1a2a3a">
          <Card z={140}>
            <WorldGlobe cx={540} cy={640} r={190} id="s6g2" rot={0.4 + f * 0.0015} borders={0} unify={0.25} glow={0.9} t={f} />
            <Brain x={540} y={330} s={0.55} glow={1} t={f} />
          </Card>
        </Book>
      </AbsoluteFill>
      {titles}
      <Logo f={f} L0={L0} />
    </AbsoluteFill>
  );
};
