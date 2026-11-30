import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, mixColor, springish } from "../popup/kit";
import { Alien, Building, Escort, Monitor, Mothership, Person, RadarDish, Stars } from "../popup/shapes";
import { wcue } from "../timing";

const Beam: React.FC<{ x: number; y0: number; y1: number; w0: number; w1: number; k: number; t: number; color?: string }> = ({ x, y0, y1, w0, w1, k, t, color = "#7fe8ff" }) => {
  const yb = y0 + (y1 - y0) * k;
  const wb = w0 + (w1 - w0) * k;
  return k <= 0 ? null : (
    <g>
      <path d={`M${x - w0 / 2},${y0} L${x + w0 / 2},${y0} L${x + wb / 2},${yb} L${x - wb / 2},${yb} Z`} fill={color} opacity={0.35} />
      <path d={`M${x - w0 / 4},${y0} L${x + w0 / 4},${y0} L${x + wb / 4},${yb} L${x - wb / 4},${yb} Z`} fill="#e9fbff" opacity={0.35} />
      {Array.from({ length: 6 }, (_, i) => {
        const p = ((t * 0.02 + i / 6) % 1);
        const yy = y0 + (yb - y0) * p;
        const ww = w0 + (wb - w0) * p * (yb === y0 ? 0 : 1);
        return <ellipse key={i} cx={x} cy={yy} rx={ww / 2} ry={10} fill="none" stroke="#e9fbff" strokeWidth={3} opacity={0.5 * (1 - p)} />;
      })}
    </g>
  );
};

export const S3Contact: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S3");
  const cBiggest = c(5, 3), cMystery = c(5, 4), cAre = c(6, 0), cComm = c(6, 4), cConquer = c(6, 5), cTake = c(6, 8), cPlanet = c(6, 12);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const labAt = cAre - 4;

  const titles = (
    <>
      <PopLine f={f} inAt={cBiggest - 4} outAt={cComm - 6} y={290} size={112} fill={PU.card} edgeColor={PU.ink} text="BUT WHAT DO THEY" tilt={-2} />
      <PopLine f={f} inAt={cMystery + 2} outAt={cComm - 4} y={445} size={140} fill={PU.cyan} text="REALLY WANT?" tilt={2} />
    </>
  );

  // ---- part A: a beam comes down; something stands inside it ----
  if (f < labAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [labAt - 7, labAt], [0, 1], clamp));
    const beam = interpolate(f, [4, 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const alien = interpolate(f, [20, 40], [0, 1], clamp);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #1f2a52 0%, #070a18 75%)" }}>
        <Book open={open} zoom={interpolate(f, [0, labAt], [1.1, 1.3], io)} y={interpolate(f, [0, labAt], [60, -40], io)} top={330} backFill="#141a3a" floorFill="#2a2f48"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill="#141a3a" /><Stars n={40} t={f} w={1080} h={600} /></g>}>
          <Card z={30} shadow={false}><Mothership x={540} y={190} s={0.9} t={f} open={beam * 0.6} /></Card>
          <Card z={70} rise={springish(f + 2)}>
            {[[70, 130, 420], [210, 110, 520], [770, 120, 480], [900, 140, 400]].map(([x, w, h], i) => (
              <Building key={i} x={x} w={w} h={h} color="#2f3a5a" seed={i + 10} lit={0.3} base={1060} />
            ))}
          </Card>
          <Card z={120} shadow={false}><Beam x={540} y0={320} y1={1040} w0={110} w1={360} k={beam} t={f} /></Card>
          <Card z={160} shadow opacity={alien}>
            <Alien x={540} y={1040} s={1.25} t={f} glow={0.7 + 0.3 * Math.sin(f * 0.3)} />
          </Card>
          {/* people watching from a safe distance */}
          <Card z={290} rise={springish(f - 4)}>
            <path d="M40,1100 V1050 C200,1030 300,1036 360,1050 L360,1100 Z M1040,1100 V1050 C880,1030 780,1036 720,1050 L720,1100 Z" fill="#1a1f30" {...edge} />
            {[110, 200, 290].map((x, i) => <Person key={i} x={x} y={1065} s={0.5} shirt="#2a2f48" pose={{ aL: 12, aR: i === 1 ? 130 : 12, bR: i === 1 ? 40 : 0 }} smile={-0.5} />)}
            {[800, 890, 980].map((x, i) => <Person key={i} x={x} y={1065} s={0.5} shirt="#2a2f48" pose={{ aL: i === 2 ? 130 : 12, aR: 12 }} smile={-0.5} />)}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part B: the lab — signals, a communication wave, and three possibilities ----
  const g = f - labAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const red = interpolate(f, [cConquer - 2, cConquer + 6, cTake - 4, cTake + 2], [0, 1, 1, 0], clamp);
  const take = interpolate(f, [cTake, cPlanet + 10], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const coat = "#eef2f5";
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${mixColor("#1f3a52", "#5a1f2a", red)} 0%, #070a18 75%)` }}>
      <Book open={open} zoom={interpolate(g, [0, dur - labAt], [1.2, 1.1])} y={20} top={330} backFill="#cfd8de" floorFill="#5a6470"
        back={<g>
          <rect x={0} y={0} width={1080} height={1100} fill="#c4ced6" />
          {/* big lab window onto the night sky */}
          <rect x={160} y={150} width={760} height={420} rx={16} fill="#141a3a" stroke={PU.card} strokeWidth={16} />
          <g transform="translate(160 150)"><Stars n={20} t={f} w={760} h={420} /></g>
        </g>}>
        <Card z={20} shadow={false}>
          <Mothership x={640} y={290} s={0.45} t={f} open={take} />
          {red > 0.05 ? [[330, 330], [470, 250], [800, 420]].map(([x, y], i) => <Escort key={i} x={x} y={y} s={0.25 * red} t={f} />) : null}
          {/* something lifted up from our planet */}
          {take > 0 ? (
            <g>
              <path d={`M${640 - 30},350 L${640 + 30},350 L${640 + 70},560 L${640 - 70},560 Z`} fill="#7fe8ff" opacity={0.3 * Math.min(1, take * 3)} />
              <path d={`M${640 - 34},${540 - take * 170} l34,-24 l30,18 l-6,30 l-40,8 Z`} fill="#8a6a4a" stroke={PU.card} strokeWidth={4} />
            </g>
          ) : null}
          {/* the communication wave: rings travelling from Earth's dish to the ship */}
          {f > cComm - 6 && f < cConquer + 4 ? Array.from({ length: 4 }, (_, i) => {
            const p = ((f - cComm + 6) * 0.03 + i * 0.25) % 1;
            const x = 260 + (600 - 260) * p, y = 540 - (540 - 320) * p;
            return <path key={i} d={`M${x - 46},${y + 18} Q${x},${y - 44} ${x + 46},${y + 18}`} fill="none" stroke={PU.cyan} strokeWidth={10} strokeLinecap="round" opacity={1 - p * 0.7} transform={`rotate(50 ${x} ${y})`} />;
          }) : null}
          <RadarDish x={250} y={570} s={0.6} rot={30 + Math.sin(f * 0.1) * 6} />
        </Card>
        <Card z={150} rise={springish(g + 2)}>
          <rect x={80} y={860} width={920} height={60} rx={10} fill="#8a96a2" {...edge} />
          <Monitor x={230} y={760} s={0.95} t={f} kind={red > 0.5 ? "pulse" : "wave"} />
          <Monitor x={540} y={760} s={0.95} t={f} kind="radar" />
          <Monitor x={850} y={760} s={0.95} t={f + 9} kind="wave" />
          {red > 0.05 ? <rect x={80} y={660} width={920} height={200} fill={PU.red} opacity={0.25 * red} /> : null}
        </Card>
        <Card z={230} rise={springish(g - 2)}>
          <Person x={330} y={1080} s={0.85} shirt={coat} pose={{ aL: 30, aR: 50, bR: 60 }} smile={0} />
          <Person x={740} y={1080} s={0.85} shirt={coat} pose={{ aL: 50, aR: 30, bL: 60 }} smile={red > 0.5 ? -0.8 : 0} />
        </Card>
      </Book>
      {titles}
    </AbsoluteFill>
  );
};
