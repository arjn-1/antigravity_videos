import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, mixColor, springish } from "../popup/kit";
import { Bee, Berry, Butterfly, Cloud, Farmer, Flower, FruitTree, Sun } from "../popup/shapes";
import { wcue } from "../timing";

export const S2Pollinators: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const fb = Math.floor(f / 2) * 2;
  const cProblem = wcue(3, 3, "S2");
  const cPlants = wcue(4, 1, "S2");
  const cDepend = wcue(4, 2, "S2");
  const cPoll = wcue(4, 6, "S2");
  const cWithout = wcue(5, 0, "S2");
  const cApples = wcue(5, 4, "S2");
  const cAlmonds = wcue(5, 5, "S2");
  const cFoods = wcue(5, 9, "S2");
  const cBecome = wcue(5, 11, "S2");
  const cHarder = wcue(5, 12, "S2");
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };

  const farmAt = cWithout - 4;
  const open = interpolate(f, [dur - 7, dur], [1, 0], clamp);
  // phase A: the flower meadow; phase B: the farm
  const meadow = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [farmAt - 8, farmAt], [0, 1], clamp));
  const farm = springish(f - farmAt, 150, 14);
  const vanish = (i: number) => interpolate(f, [cProblem + i * 2, cProblem + i * 2 + 8], [1, 0], clamp);
  const ghost = interpolate(f, [cDepend, cDepend + 10], [0, 1], clamp) * (1 - interpolate(f, [cPoll + 18, farmAt - 8], [0, 1], clamp));
  const trail = interpolate(f, [cDepend + 4, cPoll], [0, 1], clamp);
  const xmark = springish(f - cPoll - 6, 260, 15);

  const zoom = f < farmAt
    ? interpolate(f, [0, cPlants, cDepend, farmAt], [1.05, 1.1, 1.3, 1.3], io)
    : interpolate(f, [farmAt, cApples, cAlmonds, cFoods, cBecome, dur], [1.15, 1.4, 1.4, 1.25, 1.12, 1.15], io);
  const camX = f < farmAt ? 0 : interpolate(f, [farmAt, cApples, cAlmonds, cFoods], [0, 170, -170, 0], io);
  const camY = f < farmAt ? interpolate(f, [cPlants, cDepend], [60, 20], io) : interpolate(f, [farmAt, cApples, cFoods, cBecome], [-60, -60, -110, 40], io);

  // crops struggling
  const apples = interpolate(f, [cApples + 6, cAlmonds + 6], [8, 2], clamp);
  const almonds = interpolate(f, [cAlmonds + 6, cFoods + 10], [8, 2], clamp);
  const berries = interpolate(f, [cFoods, cBecome + 10], [5, 1], clamp);
  const wilt = interpolate(f, [cFoods, cHarder + 10], [0, 0.75], clamp);

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${mixColor("#4f8a6a", "#6a6a4a", wilt)} 0%, #18302a 75%)` }}>
      {f < farmAt + 2 ? (
        <Book open={Math.min(open, meadow)} zoom={zoom} x={camX} y={camY} top={150} backFill="#8fd0ec"
          floorFill="#4f9a5a"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill="#9fd8f0" /><path d="M58,1100 V820 C220,760 380,800 540,820 C700,780 860,760 1022,800 V1100 Z" fill="#7cc48a" /></g>}>
          <Card z={40}><Cloud cx={280} cy={300} s={0.8} /><Cloud cx={820} cy={240} s={0.6} /></Card>
          <Card z={140} rise={springish(f + 2)}>
            <Flower x={300} y={1080} h={420} s={1.15} color={PU.coralP} sway={Math.sin(f * 0.05) * 14} />
            <Flower x={780} y={1080} h={360} s={1.1} color={PU.yellow} center={PU.orange} sway={Math.sin(f * 0.05 + 2) * 14} />
          </Card>
          <Card z={220} rise={springish(f - 2)}>
            <Flower x={540} y={1090} h={300} s={1.25} color="#8e6bd1" sway={Math.sin(f * 0.05 + 1) * 12} />
            <Flower x={130} y={1090} h={200} s={0.8} color={PU.orange} sway={Math.sin(f * 0.05 + 3) * 10} />
            <Flower x={960} y={1090} h={220} s={0.8} color={PU.coralP} sway={Math.sin(f * 0.05 + 4) * 10} />
          </Card>
          {/* the pollinators — gone on "the problem" */}
          <Card z={260} shadow>
            {[[330, 520, "bee"], [760, 600, "fly"], [520, 700, "bee"], [200, 760, "fly"], [880, 420, "bee"]].map(([x, y, k], i) => {
              const v = vanish(i);
              if (v <= 0) {
                const p = interpolate(f, [cProblem + i * 2 + 8, cProblem + i * 2 + 16], [0, 1], clamp);
                return p > 0 && p < 1 ? <circle key={i} cx={x as number} cy={y as number} r={20 + p * 60} fill="none" stroke={PU.card} strokeWidth={8 * (1 - p)} /> : null;
              }
              const bx = (x as number) + Math.sin(fb * 0.08 + i) * 28, by = (y as number) + Math.cos(fb * 0.1 + i) * 18;
              return k === "bee" ? <Bee key={i} x={bx} y={by} s={1.2 * v} flap={f * 1.3 + i} flip={i % 2 === 1} />
                : <Butterfly key={i} x={bx} y={by} s={1.1 * v} flap={f * 0.35 + i} color={i === 1 ? PU.orange : PU.turq} color2={i === 1 ? PU.yellow : PU.cyan} />;
            })}
          </Card>
          {/* pollination: pollen from flower to flower — now with nobody to carry it */}
          <Card z={280} shadow={false} opacity={ghost}>
            <path d="M300,640 C380,420 650,420 780,700" fill="none" stroke={PU.card} strokeWidth={8} strokeDasharray="16 14" strokeDashoffset={-f * 2} opacity={trail} />
            {Array.from({ length: 6 }, (_, i) => {
              const t = Math.min(trail, (i + 1) / 6);
              const x = 300 + (780 - 300) * t, y = 640 - Math.sin(t * Math.PI) * 220 + t * 60;
              return <circle key={i} cx={x} cy={y} r={9} fill={PU.yellow} stroke={PU.card} strokeWidth={4} opacity={t >= (i + 1) / 6 - 0.01 ? 1 : 0} />;
            })}
            <Butterfly x={540} y={430} s={0.9} ghost />
            {f > cPoll + 6 ? (
              <g transform={`translate(540 520) scale(${xmark})`}>
                <path d="M-70,-70 L70,70 M70,-70 L-70,70" stroke={PU.card} strokeWidth={46} strokeLinecap="round" />
                <path d="M-70,-70 L70,70 M70,-70 L-70,70" stroke={PU.red} strokeWidth={30} strokeLinecap="round" />
              </g>
            ) : null}
          </Card>
        </Book>
      ) : (
        <Book open={Math.min(open, farm)} zoom={zoom} x={camX} y={camY} top={330} backFill="#9fd8f0" floorFill="#7a9a4a"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill={mixColor("#a8dcf2", "#e8d2a0", wilt)} /><path d="M58,1100 V860 C220,820 380,840 540,860 C700,830 860,820 1022,840 V1100 Z" fill={mixColor("#8ccf8a", "#c8b070", wilt)} /></g>}>
          <Card z={20}><Sun cx={860} cy={260} r={70} heat={wilt * 0.5} spin={f * 0.005} /></Card>
          <Card z={50} rise={springish(f - farmAt - 2)}>
            {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M58,${900 + i * 30} C300,${880 + i * 30} 700,${890 + i * 30} 1022,${880 + i * 30}`} fill="none" stroke={mixColor("#5a9a4a", "#a8904a", wilt)} strokeWidth={14} strokeLinecap="round" />)}
          </Card>
          <Card z={130} rise={springish(f - farmAt - 4)}>
            <FruitTree x={290} y={1060} s={1.15} fruit="apple" count={apples} wilt={wilt * 0.7} seed={3} />
          </Card>
          <Card z={160} rise={springish(f - farmAt - 7)}>
            <FruitTree x={790} y={1060} s={1.05} fruit="almond" count={almonds} wilt={wilt * 0.7} seed={8} />
          </Card>
          {/* fallen fruit that never formed properly */}
          <Card z={190} rise={springish(f - farmAt - 9)}>
            {Array.from({ length: Math.round(8 - apples) }, (_, i) => <circle key={i} cx={210 + i * 26} cy={1070 - (i % 2) * 8} r={13} fill="#8a3a2a" stroke={PU.card} strokeWidth={4} />)}
          </Card>
          <Card z={230} rise={springish(f - farmAt - 10)}>
            <Farmer x={545} y={1030} s={1.45} worry={wilt > 0.2 ? 1 : 0} />
          </Card>
          <Card z={290} rise={springish(f - farmAt - 12)}>
            <path d="M40,1100 V1030 C240,1010 420,1020 540,1030 C700,1012 880,1006 1040,1030 V1100 Z" fill={mixColor("#6aa64e", "#b09a58", wilt)} {...edge} />
            {[120, 280, 800, 960].map((x, i) => <Berry key={i} x={x} y={1075} s={0.8} count={berries} wilt={wilt} />)}
          </Card>
        </Book>
      )}
      <PopLine f={f} inAt={cBecome} outAt={dur - 9} y={300} size={110} fill={PU.yellow} text="NO POLLINATORS." tilt={-2} />
      <PopLine f={f} inAt={cHarder} outAt={dur - 7} y={440} size={110} fill={PU.card} edgeColor={PU.ink} text="FEWER CROPS." tilt={2} />
    </AbsoluteFill>
  );
};
