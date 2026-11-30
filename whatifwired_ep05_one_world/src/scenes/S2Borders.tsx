import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, springish } from "../popup/kit";
import { Booth, CAST, Cloud, Food, Person, Sun, Train, WorldMap } from "../popup/shapes";
import { wcue } from "../timing";

const io = { ...clamp, easing: Easing.inOut(Easing.sin) };

// a small paper plane (for the airport window and the route map)
const Plane: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-90,0 C-60,-14 60,-16 90,-4 C96,0 96,6 90,8 C60,16 -60,14 -90,0 Z" fill="#f4f6f8" {...edge} strokeWidth={7} />
    <path d="M-10,0 L-40,-60 L-16,-60 L30,-2 Z M-10,4 L-40,60 L-16,60 L30,6 Z" fill="#3f8ec9" stroke={PU.card} strokeWidth={5} />
    <path d="M-80,-2 L-96,-40 L-80,-40 L-60,-4 Z" fill={PU.red} stroke={PU.card} strokeWidth={5} />
  </g>
);

const Suitcase: React.FC<{ x: number; y: number; color: string; s?: number }> = ({ x, y, color, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-26} y={-70} width={52} height={64} rx={8} fill={color} {...edge} strokeWidth={6} />
    <path d="M-10,-70 v-14 h20 v14" fill="none" stroke={PU.ink} strokeWidth={5} />
    <circle cx={-16} cy={-2} r={6} fill={PU.ink} /><circle cx={16} cy={-2} r={6} fill={PU.ink} />
  </g>
);

// a light bulb for "ideas"
const Bulb: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={60} fill="#fff6b0" opacity={0.35 * glow} />
    <path d="M0,-40 C26,-40 38,-20 34,0 C30,16 18,20 16,34 H-16 C-18,20 -30,16 -34,0 C-38,-20 -26,-40 0,-40 Z" fill={PU.yellow} {...edge} strokeWidth={7} />
    <rect x={-16} y={34} width={32} height={18} rx={4} fill="#8a96a2" stroke={PU.card} strokeWidth={4} />
  </g>
);

const Crate: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-34} y={-60} width={68} height={60} rx={4} fill={c} {...edge} strokeWidth={6} />
    <path d="M-34,-60 L34,0 M34,-60 L-34,0" stroke="#00000033" strokeWidth={5} />
  </g>
);

export const S2Borders: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S2");
  const cTravel = c(2, 2), cWithout = c(2, 4), cInter = c(2, 5), cBorders = c(2, 6);
  const cPeople = c(3, 0), cGoods = c(3, 1), cIdeas = c(3, 3), cMove = c(3, 5), cFreely = c(3, 7), cConnect = c(3, 8), cPlanet = c(3, 11);
  const trainAt = cPeople - 2;
  const partyAt = cMove + 2;
  const mapAt = cConnect - 4;

  // ---- part A: the airport; passport control folds away ----
  if (f < trainAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [trainAt - 7, trainAt], [0, 1], clamp));
    const gone = (i: number) => 1 - interpolate(f, [cWithout + 4 + i * 5, cWithout + 16 + i * 5], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
    const walk = interpolate(f, [cBorders - 6, trainAt], [0, 1], io);
    const titles = (
      <>
        <PopLine f={f} inAt={cInter - 3} outAt={trainAt - 9} y={250} size={84} fill={PU.card} edgeColor={PU.ink} text="NO MORE INTERNATIONAL" tilt={-2} />
        <PopLine f={f} inAt={cBorders - 2} outAt={trainAt - 8} y={420} size={160} fill={PU.yellow} text="BORDERS!" tilt={2} />
      </>
    );
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2f6f8a 0%, #0c2232 78%)" }}>
        <Book open={open} zoom={interpolate(f, [0, trainAt], [1.18, 1.3], io)} y={interpolate(f, [0, trainAt], [-230, -290], io)} top={330} backFill="#d9e6ee" floorFill="#9aa6b2"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#cfdde6" />
            {/* the big window onto the runway */}
            <rect x={110} y={170} width={860} height={380} rx={14} fill="#8fd0ef" stroke={PU.card} strokeWidth={14} />
            {[325, 540, 755].map((x) => <rect key={x} x={x - 6} y={170} width={12} height={380} fill={PU.card} />)}
            <rect x={110} y={480} width={860} height={70} fill="#7b8a96" />
            <Plane x={interpolate(f, [0, trainAt], [260, 780])} y={interpolate(f, [0, trainAt], [470, 330])} s={1.1} rot={interpolate(f, [0, trainAt], [0, -14])} />
            <Cloud cx={800} cy={240} s={0.7} />
            {/* departures board */}
            <rect x={300} y={600} width={480} height={130} rx={10} fill={PU.ink} stroke={PU.card} strokeWidth={8} />
            <text x={540} y={648} textAnchor="middle" fontFamily="Lilita One" fontSize={34} fill={PU.yellow}>DEPARTURES</text>
            {[0, 1].map((r) => <rect key={r} x={330} y={668 + r * 28} width={420} height={16} rx={4} fill={r === 0 ? "#6fd08a" : "#5a6a7a"} />)}
          </g>}>
          {/* passport-control booths with their red barrier */}
          {[[260, 0], [820, 1]].map(([x, i]) => (
            <Card key={i} z={110} rise={Math.min(springish(f + 2 - i * 2), gone(i))}>
              <Booth x={x} y={1030} s={1.05} />
            </Card>
          ))}
          <Card z={140} rise={Math.min(springish(f), gone(0.5))}>
            <path d="M120,980 H960" stroke={PU.card} strokeWidth={26} strokeLinecap="round" />
            <path d="M120,980 H960" stroke={PU.red} strokeWidth={14} strokeLinecap="round" />
            {[120, 400, 680, 960].map((x) => <g key={x}><rect x={x - 10} y={980} width={20} height={110} fill={PU.ink} /><circle cx={x} cy={980} r={16} fill="#c9a04c" stroke={PU.card} strokeWidth={4} /></g>)}
            <rect x={420} y={890} width={240} height={60} rx={10} fill={PU.red} {...edge} strokeWidth={6} />
            <text x={540} y={932} textAnchor="middle" fontFamily="Lilita One" fontSize={36} fill={PU.card}>STOP</text>
          </Card>
          {/* travellers: waiting in line, then walking straight through */}
          <Card z={220} rise={springish(f - 4)}>
            {[0, 1, 2, 3, 4].map((i) => {
              const p = CAST[(i * 3 + 1) % 8];
              const x0 = 130 + i * 120;
              const x = x0 + walk * (420 + i * 30);
              const bob = walk > 0.02 && walk < 0.98 ? Math.abs(Math.sin(f * 0.45 + i)) * -10 : 0;
              const swing = walk > 0.02 && walk < 0.98 ? Math.sin(f * 0.45 + i) * 22 : 0;
              return (
                <g key={i} transform={`translate(0 ${bob})`}>
                  <Suitcase x={x + 62} y={1092} color={["#3f8ec9", PU.orange, PU.leaf, "#8e6bd1", PU.red][i]} s={0.9} />
                  <Person x={x} y={1092} s={0.62} {...p} pose={{ aL: 14 + swing, aR: walk > 0.5 && i % 2 ? 150 : 20 - swing, bR: walk > 0.5 && i % 2 ? 20 : 0 }} smile={walk > 0.3 ? 1 : 0.2} />
                </g>
              );
            })}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part B: a train with goods and ideas rolls through open country ----
  if (f < partyAt) {
    const g = f - trainAt;
    const open = Math.min(springish(g, 150, 14), 1 - interpolate(f, [partyAt - 7, partyAt], [0, 1], clamp));
    const tx = interpolate(f, [trainAt, partyAt], [1150, -780]);
    const sign = 1 - interpolate(f, [cGoods - 2, cGoods + 8], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
    const idea = (i: number) => springish(f - cIdeas + 2 - i * 3, 200, 12);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #8fd0ef 0%, #2f6f8a 80%)" }}>
        <Book open={open} zoom={interpolate(g, [0, 60], [1.4, 1.3], io)} y={-210} top={150} backFill="#9fdcf5" floorFill="#7cc48a"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#a8e0f5" />
            <Sun cx={850} cy={250} r={80} spin={f} />
            <Cloud cx={250} cy={260} s={0.8} /><Cloud cx={620} cy={180} s={0.55} />
            <path d="M0,760 C200,640 360,700 540,650 C720,600 880,690 1080,630 V1100 H0 Z" fill="#8bcf8f" />
          </g>}>
          {/* the old border post folds flat as the train comes */}
          <Card z={60} rise={Math.min(springish(g + 4), sign)}>
            <rect x={530} y={620} width={20} height={200} fill={PU.ink} />
            <rect x={420} y={560} width={240} height={80} rx={10} fill={PU.red} {...edge} strokeWidth={7} />
            <text x={540} y={614} textAnchor="middle" fontFamily="Lilita One" fontSize={38} fill={PU.card}>BORDER</text>
          </Card>
          <Card z={110} rise={springish(g + 2)}>
            <path d="M0,860 C220,800 420,840 600,800 C780,760 920,820 1080,790 V1100 H0 Z" fill={PU.leaf} {...edge} />
            {[120, 330, 760, 960].map((x, i) => <circle key={i} cx={x} cy={840 - (i % 2) * 20} r={38} fill={PU.leafD} stroke={PU.card} strokeWidth={6} />)}
          </Card>
          <Card z={170} rise={springish(g)}>
            <rect x={0} y={930} width={1080} height={22} fill="#6b4a2e" />
            {Array.from({ length: 22 }, (_, i) => <rect key={i} x={i * 52 - 10} y={946} width={30} height={14} fill="#8a6440" />)}
            <g transform={`translate(${tx} 0)`}>
              {[0, 1, 2].map((i) => <Crate key={i} x={180 + i * 180 + 85} y={798} c={["#c58a4e", "#d99a52", "#a8764a"][i]} />)}
              {[0, 1, 2].map((i) => idea(i) > 0.02 ? (
                <Bulb key={i} x={180 + i * 180 + 85} y={720 - idea(i) * 120 - Math.sin(f * 0.2 + i) * 8} s={0.8 * idea(i)} glow={0.6 + 0.4 * Math.sin(f * 0.4 + i)} />
              ) : null)}
              <Train x={0} y={930} s={1} cars={3} />
              {/* passengers in the windows */}
              {[0, 1, 2].map((i) => [16, 66, 116].map((wx, j) => (
                <circle key={`${i}${j}`} cx={180 + i * 180 + wx + 20} cy={-82 + 930 + 4} r={12} fill={CAST[(i * 3 + j) % 8].skinTone} />
              )))}
              {/* steam puffs */}
              {[0, 1, 2].map((i) => {
                const p = ((f * 0.04 + i / 3) % 1);
                return <circle key={i} cx={40 + p * 120} cy={790 - p * 120} r={20 + p * 30} fill="#fff" opacity={0.7 * (1 - p)} />;
              })}
            </g>
          </Card>
        </Book>
      </AbsoluteFill>
    );
  }

  // ---- part C: people from everywhere meet, share food and celebrate ----
  if (f < mapAt) {
    const g = f - partyAt;
    const open = Math.min(springish(g, 150, 14), 1 - interpolate(f, [mapAt - 7, mapAt], [0, 1], clamp));
    const cheer = springish(f - cFreely, 200, 12);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #f2b05a 0%, #6a2a3a 80%)" }}>
        <Book open={open} zoom={interpolate(g, [0, 40], [1.45, 1.35], io)} y={-200} top={150} backFill="#f7d79a" floorFill="#c9a04c"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#f5d590" />
            {/* string of paper bunting (plain colours) and lights */}
            {[0, 1].map((r) => (
              <g key={r}>
                <path d={`M60,${220 + r * 160} Q540,${330 + r * 160} 1020,${220 + r * 160}`} fill="none" stroke={PU.ink} strokeWidth={4} />
                {Array.from({ length: 11 }, (_, i) => {
                  const u = (i + 0.5) / 11, x = 60 + u * 960, y = (1 - u) * (1 - u) * (220 + r * 160) + 2 * (1 - u) * u * (330 + r * 160) + u * u * (220 + r * 160);
                  return <path key={i} d={`M${x - 28},${y} L${x + 28},${y} L${x},${y + 52} Z`} fill={[PU.red, PU.yellow, "#3f8ec9", PU.leaf, "#8e6bd1", PU.orange][(i + r) % 6]} stroke={PU.card} strokeWidth={4} />;
                })}
              </g>
            ))}
          </g>}>
          <Card z={120} rise={springish(g + 2)}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const p = CAST[(i + 2) % 8];
              const x = 140 + i * 160;
              const up = i % 2 === 0 ? cheer : cheer * 0.6;
              return <Person key={i} x={x} y={1000} s={0.66} {...p} pose={{ aL: 20 + 140 * up, aR: 20 + 150 * up, bL: 10, bR: 10 }} smile={1} mouthOpen={cheer > 0.5 && i % 2 ? 0.8 : 0} />;
            })}
          </Card>
          {/* the long shared table */}
          <Card z={200} rise={springish(g)}>
            <rect x={70} y={900} width={940} height={44} rx={10} fill="#a8764a" {...edge} />
            <rect x={110} y={944} width={30} height={156} fill="#8a5a36" /><rect x={940} y={944} width={30} height={156} fill="#8a5a36" />
            {["rice", "bread", "tomato", "banana", "pumpkin", "cherries", "egg"].map((k, i) => {
              const pop = springish(g - 4 - i * 2, 220, 12);
              return <Food key={k} kind={k} x={150 + i * 130} y={884 - (k === "bread" || k === "rice" ? 0 : 20)} s={1.1 * pop} />;
            })}
          </Card>
          {/* confetti */}
          <Card z={260} shadow={false} opacity={Math.min(1, cheer * 2)}>
            {Array.from({ length: 40 }, (_, i) => {
              const x = hash(i) * 1080, y0 = -40 + hash(i + 50) * 300;
              const y = y0 + (f - cFreely) * (6 + hash(i + 9) * 6);
              return <rect key={i} x={x + Math.sin(f * 0.2 + i) * 20} y={y} width={18} height={10} rx={2} fill={[PU.red, PU.yellow, PU.turq, "#8e6bd1", PU.orange, PU.leafL][i % 6]} transform={`rotate(${f * 8 + i * 40} ${x} ${y})`} />;
            })}
          </Card>
        </Book>
      </AbsoluteFill>
    );
  }

  // ---- part D: the map lights up with routes between every continent ----
  const g = f - mapAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const routes = interpolate(f, [cConnect, cPlanet + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const glow = interpolate(f, [cPlanet, cPlanet + 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #245e70 0%, #0b1626 80%)" }}>
      <Book open={open} zoom={interpolate(f, [mapAt, dur], [1.05, 1.15], io)} y={-40} top={150} backFill="#16404f" floorFill="#245e70"
        back={<g><rect x={0} y={0} width={1080} height={1100} fill="#16404f" />{glow > 0 ? <circle cx={540} cy={470} r={520} fill="#fff3b0" opacity={0.18 * glow} /> : null}</g>}>
        <Card z={60} rise={springish(g + 2)}>
          <WorldMap x={0} y={-40} s={1} colors={[PU.leafL, PU.orange, PU.yellow, "#e85d8f", "#8e6bd1", PU.turq]} routes={routes} t={f} />
        </Card>
        <Card z={200} rise={springish(g - 4)}>
          {[0, 1, 2, 3, 4].map((i) => {
            const p = CAST[(i * 5 + 2) % 8];
            const wave = Math.sin(f * 0.3 + i) * 20;
            return <Person key={i} x={160 + i * 190} y={1090} s={0.5} {...p} pose={{ aL: 14, aR: 150 + wave, bR: 20 }} smile={1} />;
          })}
        </Card>
      </Book>
    </AbsoluteFill>
  );
};
