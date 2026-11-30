import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, mixColor, springish } from "../popup/kit";
import { Berry, Earth, Farmer, Food, FruitTree, Grain, PriceTag, Stars } from "../popup/shapes";
import { wcue } from "../timing";

// foods on the table, in the order they disappear (bread and rice — wind-pollinated grains — stay)
const FOODS = [
  { kind: "strawberry", x: 150, y: 690, z: 230 },
  { kind: "apple", x: 290, y: 680, z: 240 },
  { kind: "cherries", x: 430, y: 690, z: 230 },
  { kind: "almonds", x: 820, y: 700, z: 240 },
  { kind: "tomato", x: 930, y: 690, z: 230 },
  { kind: "pumpkin", x: 680, y: 690, z: 235 },
  { kind: "bread", x: 560, y: 690, z: 245, keep: true },
  { kind: "rice", x: 380, y: 700, z: 250, keep: true },
];

export const S5Table: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const fb = Math.floor(f / 2) * 2;
  const c = (l: number, w: number) => wcue(l, w, "S5");
  const cShort = c(10, 4), cRising = c(10, 5), cPrices = c(10, 7), cDamaged = c(10, 9);
  const cSome = c(11, 0), cSurvive = c(11, 3), cBut = c(11, 4), cVuln = c(11, 12);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const farmAt = cDamaged - 4;
  const earthAt = cBut - 4;
  const end = interpolate(f, [dur - 7, dur], [1, 0], clamp);

  // ---- part A: the dinner table ----
  if (f < farmAt) {
    const open = Math.min(springish(f + 4, 150, 14), 1 - interpolate(f, [farmAt - 7, farmAt], [0, 1], clamp));
    const gone = (i: number) => interpolate(f, [cShort - 4 + i * 6, cShort + 4 + i * 6], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    const up = interpolate(f, [cRising, cPrices + 14], [0, 1], clamp);
    const zoom = interpolate(f, [0, cShort, cPrices, farmAt], [1.0, 1.25, 1.35, 1.3], io);
    const camY = interpolate(f, [0, cShort, cPrices], [140, 60, 40], io);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #6a4a3a 0%, #24140f 75%)" }}>
        <Book open={open} zoom={zoom} y={camY} top={330} backFill="#f3dfb8" floorFill="#a8764a"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#f2d7a6" />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={58 + i * 82} y={0} width={40} height={1100} fill="#e9c88f" />)}
            <rect x={340} y={200} width={400} height={300} rx={12} fill="#9fd8f0" stroke={PU.card} strokeWidth={14} />
            <path d="M540,200 V500 M340,350 H740" stroke={PU.card} strokeWidth={12} />
          </g>}>
          {/* table with a gingham cloth */}
          <Card z={200} rise={springish(f + 2)}>
            <path d="M80,1100 L110,760 L970,760 L1000,1100 Z" fill="#8a5a36" {...edge} />
            <path d="M70,740 H1010 V900 C900,930 800,900 700,930 C600,900 480,930 380,900 C280,930 180,900 70,930 Z" fill="#d84a3e" {...edge} />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={86 + i * 78} y={740} width={39} height={170} fill="#fbeee0" opacity={0.55} />)}
            {[0, 1, 2].map((i) => <rect key={`h${i}`} x={70} y={760 + i * 56} width={940} height={26} fill="#fbeee0" opacity={0.35} />)}
          </Card>
          {/* plates */}
          <Card z={220} rise={springish(f - 2)}>
            {FOODS.map((fd, i) => <ellipse key={i} cx={fd.x} cy={742} rx={68} ry={16} fill={PU.card} stroke="#d8cfba" strokeWidth={4} />)}
          </Card>
          {FOODS.map((fd, i) => {
            const k = fd.keep ? 0 : gone(i);
            return (
              <Card key={i} z={fd.z} rise={springish(f - 4 - i * 2) * (1 - k)} origin={`${fd.x}px 740px`}
                tf={`translateY(${-60 * k}px) rotateZ(${(i % 2 ? 20 : -20) * k}deg)`}>
                <Food kind={fd.kind} x={fd.x} y={fd.y - 10} s={1.6} />
              </Card>
            );
          })}
          <Card z={270} rise={springish(f - cRising + 6)}>
            <PriceTag x={600} y={560} s={1.3} up={up} />
          </Card>
        </Book>
        <PopLine f={f} inAt={4} outAt={farmAt - 8} y={290} size={118} fill={PU.card} edgeColor={PU.ink} text="HUMANITY WOULD" tilt={-2} />
        <PopLine f={f} inAt={14} outAt={farmAt - 6} y={430} size={128} fill={PU.yellow} text="FEEL IT TOO." tilt={2} />
      </AbsoluteFill>
    );
  }

  // ---- part B: the farmer beside damaged crops; only the grains survive ----
  if (f < earthAt) {
    const g = f - farmAt;
    const open = Math.min(springish(g, 150, 14), 1 - interpolate(f, [earthAt - 7, earthAt], [0, 1], clamp));
    const grains = springish(f - cSome + 2, 120, 12);
    const glow = f > cSurvive ? 0.5 + 0.5 * Math.sin((f - cSurvive) * 0.3) : 0;
    const zoom = interpolate(g, [0, 30, earthAt - farmAt], [1.4, 1.12, 1.18], io);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #6a5a3a 0%, #201a10 75%)" }}>
        <Book open={open} zoom={zoom} y={60} top={150} backFill="#e8d2a0" floorFill="#8a7a4a"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill="#e6cf9e" /><path d="M58,1100 V860 C220,820 380,840 540,860 C700,830 860,820 1022,840 V1100 Z" fill="#c8b070" /></g>}>
          <Card z={80}><FruitTree x={220} y={1050} s={0.95} fruit="apple" count={1} wilt={0.8} seed={3} /></Card>
          <Card z={110}><FruitTree x={880} y={1050} s={0.9} fruit="almond" count={1} wilt={0.8} seed={8} /></Card>
          <Card z={160} rise={grains}>
            {Array.from({ length: 11 }, (_, i) => (
              <Grain key={i} x={120 + i * 84} y={1080} h={230 + (i % 3) * 30} sway={Math.sin(fb * 0.08 + i) * 14} />
            ))}
            {glow > 0 ? <ellipse cx={540} cy={900} rx={480} ry={120} fill="#fff6c8" opacity={0.18 * glow} /> : null}
          </Card>
          <Card z={230} rise={springish(g - 4)}>
            <Farmer x={540} y={1060} s={1.5} worry={f < cSome + 10 ? 1 : 0} />
          </Card>
          <Card z={290} rise={springish(g - 6)}>
            <path d="M40,1100 V1030 C240,1010 420,1020 540,1030 C700,1012 880,1006 1040,1030 V1100 Z" fill="#b09a58" {...edge} />
            {[130, 300, 780, 950].map((x, i) => <Berry key={i} x={x} y={1080} s={0.85} count={i % 2} wilt={0.9} />)}
          </Card>
        </Book>
      </AbsoluteFill>
    );
  }

  // ---- part C: the paper Earth, ecosystems getting damaged ----
  const g = f - earthAt;
  const damage = interpolate(f, [earthAt, cVuln + 10], [0.15, 0.85], clamp);
  const zoom = interpolate(g, [0, dur - earthAt], [1.0, 1.25], clamp);
  const sh = f >= cVuln ? Math.exp(-(f - cVuln) / 8) * 10 : 0;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #2a3a52 0%, #0b1020 60%, #04060c 100%)" }}>
      <Book open={Math.min(springish(g, 150, 14), end)} zoom={zoom} x={(hash(f) - 0.5) * sh} y={80} top={150} backFill="#0f1a2c"
        back={<Stars n={60} t={f} w={1080} h={1100} />} floorFill="#2a3a4a">
        <Card z={140}>
          <Earth cx={540} cy={560} r={320} id="s5e" rot={0.4 + f * 0.0015} damage={damage} />
          <path d="M522,876 L514,1100 L566,1100 L558,876 Z" fill={PU.card} />
        </Card>
        {/* little warning flags planted in the damaged regions */}
        <Card z={190} rise={springish(g - 8)}>
          {[[380, 420], [700, 470], [500, 720], [650, 650]].map(([x, y], i) => {
            const k = Math.min(1, springish(g - 10 - i * 8, 240, 13));
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
                <path d="M0,0 V-70" stroke={PU.ink} strokeWidth={6} />
                <path d="M0,-70 L46,-56 L0,-42 Z" fill={mixColor(PU.orange, PU.red, damage)} stroke={PU.card} strokeWidth={5} />
              </g>
            );
          })}
        </Card>
      </Book>
    </AbsoluteFill>
  );
};
