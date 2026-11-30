import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, springish } from "../popup/kit";
import { Earth, Flag, Mothership, Person, RadarDish, Satellite, Soldier, Stars } from "../popup/shapes";
import { wcue } from "../timing";

const FLAGS = [["#8e6bd1", "#8e6bd1", "#8e6bd1"], [PU.turq, PU.turq, PU.turq], ["#e0a43a", "#e0a43a", "#e0a43a"], ["#d84a3e", "#d84a3e", "#d84a3e"]];
const EMBLEM = ["star", "circle", "diamond", "ring"];
const SHIRTS = ["#3f8ec9", PU.red, PU.leaf, "#8e6bd1", PU.orange];

export const S4Unite: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S4");
  const cCountries = c(7, 2), cWork = c(7, 6), cSci = c(8, 0), cUnderstand = c(8, 4), cTech = c(8, 5), cWhile = c(8, 7), cEnemy = c(8, 11), cCap = c(8, 13), cPredict = c(8, 17);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const techAt = cSci - 4;
  const vsAt = cWhile - 4;

  const titles = (
    <>
      <PopLine f={f} inAt={cWork - 2} outAt={cTech} y={290} size={130} fill={PU.card} edgeColor={PU.ink} text="HUMANITY" tilt={-2} />
      <PopLine f={f} inAt={cWork + 6} outAt={cTech + 2} y={440} size={136} fill={PU.yellow} text="MUST UNITE!" tilt={2} />
    </>
  );

  // ---- part A: a divided globe; borders and flags fold away; one table ----
  if (f < techAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [techAt - 7, techAt], [0, 1], clamp));
    const apart = 1 - interpolate(f, [cWork - 4, cWork + 10], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    const table = springish(f - cWork - 4);
    const borders = 1 - interpolate(f, [cWork, cWork + 14], [0, 1], clamp);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2a2350 0%, #0b0a1c 75%)" }}>
        <Book open={open} zoom={interpolate(f, [0, cWork, techAt], [1.15, 1.1, 1.05], io)} y={110} top={330} backFill="#0f0d24"
          back={<Stars n={50} t={f} w={1080} h={1100} />} floorFill="#2a2848">
          <Card z={120} rise={springish(f + 4)}>
            <Earth cx={540} cy={520} r={260} id="s4e" rot={0.1 + f * 0.0015} />
            <clipPath id="s4b"><circle cx={540} cy={520} r={256} /></clipPath>
            <g clipPath="url(#s4b)" opacity={borders}>
              {[[-0.4, 0.5], [0.15, -0.3], [0.5, 0.6]].map(([a, b], i) => (
                <path key={i} d={`M${540 + a * 400},${200} C${540 + b * 300},${400} ${540 - b * 200},${640} ${540 + a * 260},${820}`} fill="none" stroke={PU.red} strokeWidth={6} strokeDasharray="16 12" />
              ))}
            </g>
            <path d="M522,780 L514,1100 L566,1100 L558,780 Z" fill={PU.card} />
          </Card>
          {/* separate forces on different sides */}
          {[[170, 0], [910, 1], [300, 2], [780, 3]].map(([x, k], i) => (
            <Card key={i} z={180 + i * 10} rise={springish(f - i * 3) * apart}>
              <Flag x={x} y={i < 2 ? 760 : 980} s={1.1} colors={FLAGS[k]} wave={Math.sin(f * 0.2 + i)} />
              {/* invented emblems: these are fictional nations */}
              <g transform={`translate(${x + 50} ${(i < 2 ? 760 : 980) - 128})`}>
                {EMBLEM[k] === "star" ? <path d="M0,-18 L5,-5 L18,-5 L8,3 L12,16 L0,8 L-12,16 L-8,3 L-18,-5 L-5,-5 Z" fill={PU.card} /> :
                  EMBLEM[k] === "circle" ? <circle r={14} fill={PU.card} /> :
                  EMBLEM[k] === "diamond" ? <path d="M0,-18 L14,0 L0,18 L-14,0 Z" fill={PU.card} /> :
                  <circle r={13} fill="none" stroke={PU.card} strokeWidth={6} />}
              </g>
              <Soldier x={x + 50} y={i < 2 ? 800 : 1060} s={0.6} color={["#5a6a3a", "#6a5a3a", "#3a5a6a", "#5a3a4a"][i]} />
            </Card>
          ))}
          {/* one giant table, many nations */}
          <Card z={260} rise={table}>
            <path d="M300,1100 L330,900 L750,900 L780,1100 Z" fill="#6b4428" />
            <ellipse cx={540} cy={890} rx={400} ry={64} fill="#8a5a36" {...edge} />
            <ellipse cx={540} cy={882} rx={360} ry={44} fill="#a8764a" />
            {SHIRTS.map((sh, i) => (
              <Person key={i} x={220 + i * 160} y={870} s={0.75} shirt={sh} pose={{ aL: 40, aR: 40 }} smile={0.6} />
            ))}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part B: satellites, radar, and a blueprint of the ship ----
  if (f < vsAt) {
    const g = f - techAt;
    const open = Math.min(springish(g, 150, 14), 1 - interpolate(f, [vsAt - 7, vsAt], [0, 1], clamp));
    const bp = springish(f - cTech + 4);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #1f3a52 0%, #070a18 75%)" }}>
        <Book open={open} zoom={interpolate(g, [0, vsAt - techAt], [1.25, 1.12], io)} y={20} top={150} backFill="#0f1a30"
          back={<Stars n={50} t={f} w={1080} h={1100} />} floorFill="#2a3a48">
          <Card z={60}>
            <Earth cx={540} cy={1060} r={420} id="s4e2" rot={f * 0.001} />
          </Card>
          <Card z={110} shadow>
            {[0, 1, 2].map((i) => {
              const a = f * 0.012 + i * 2.1;
              return <Satellite key={i} x={540 + Math.cos(a) * 430} y={560 + Math.sin(a) * 140} s={0.7} rot={a * 20} />;
            })}
            {/* signal lines between satellites and the ground */}
            {[0, 1, 2].map((i) => {
              const a = f * 0.012 + i * 2.1;
              const on = Math.floor(f / 6 + i) % 2;
              return on ? <path key={`l${i}`} d={`M${540 + Math.cos(a) * 430},${560 + Math.sin(a) * 140} L540,700`} stroke={PU.cyan} strokeWidth={4} strokeDasharray="10 10" opacity={0.7} /> : null;
            })}
          </Card>
          <Card z={170} rise={springish(g + 2)}>
            <RadarDish x={220} y={1060} s={1.1} rot={Math.sin(f * 0.08) * 30} />
            <RadarDish x={860} y={1060} s={1.1} rot={-Math.sin(f * 0.08) * 30} />
          </Card>
          <Card z={230} rise={bp}>
            <rect x={300} y={260} width={480} height={300} rx={18} fill="#1a3f6a" {...edge} />
            {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${320 + i * 44},270 V550`} stroke="#3f6fa8" strokeWidth={2} />)}
            {Array.from({ length: 6 }, (_, i) => <path key={`h${i}`} d={`M310,${290 + i * 48} H770`} stroke="#3f6fa8" strokeWidth={2} />)}
            <g opacity={0.9}><Mothership x={540} y={410} s={0.38} t={f} /></g>
            <text x={540} y={545} textAnchor="middle" fontFamily="Lilita One" fontSize={30} fill={PU.card}>UNKNOWN TECHNOLOGY</text>
            <circle cx={540 + Math.cos(f * 0.2) * 150} cy={410 + Math.sin(f * 0.27) * 60} r={20} fill="none" stroke={PU.yellow} strokeWidth={5} />
          </Card>
          <Card z={270} shadow={false}>
            {[[400, 820], [620, 760], [720, 900], [470, 960]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill={Math.floor(f / 5 + i) % 3 === 0 ? PU.yellow : PU.cyan} stroke={PU.card} strokeWidth={4} />)}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part C: our technology vs. the enormous ship, which raises a shield ----
  const g = f - vsAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const shield = interpolate(f, [cCap - 4, cCap + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const q = springish(f - cPredict + 2, 220, 12);
  const zoom = interpolate(f, [vsAt, cEnemy, cCap, dur], [1.0, 1.08, 1.15, 1.18], io);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2a1f52 0%, #07061a 75%)" }}>
      <Book open={open} zoom={zoom} y={60} top={150} backFill="#0b0a1c" back={<Stars n={60} t={f} w={1080} h={1100} />} floorFill="#1a1638">
        <Card z={50} shadow={false}>
          <Earth cx={170} cy={940} r={120} id="s4e3" rot={f * 0.002} />
        </Card>
        <Card z={90} shadow>
          <Satellite x={330} y={800} s={0.35} rot={f} />
          {/* a tiny jet for scale */}
          <path transform={`translate(${380 + g * 1.2} 900) scale(0.5)`} d="M-60,0 L40,-10 L70,0 L40,10 Z M0,-6 L-20,-40 L10,-6 Z M0,6 L-20,40 L10,6 Z" fill="#c8ccd2" stroke={PU.card} strokeWidth={6} />
        </Card>
        <Card z={160} rise={springish(g + 2)}>
          <Mothership x={640} y={460} s={1.2} t={f} shield={shield} />
        </Card>
        <Card z={240} rise={q} opacity={f > cPredict - 4 ? 1 : 0}>
          {[[380, 300, 1.0], [860, 240, 0.8], [960, 680, 0.9]].map(([x, y, s], i) => (
            <text key={i} x={x} y={y} textAnchor="middle" fontFamily="Lilita One" fontSize={140 * s} fill={PU.yellow} stroke={PU.ink} strokeWidth={12} paintOrder="stroke" transform={`rotate(${Math.sin(f * 0.25 + i) * 10} ${x} ${y})`}>?</text>
          ))}
        </Card>
      </Book>
    </AbsoluteFill>
  );
};
