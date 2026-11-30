import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PaperText, blob, clamp, crackPath, edge, hash, mixColor, springish } from "../popup/kit";
import { Cloud, Drop, Sun, Tree } from "../popup/shapes";
import { wcue } from "../timing";

// The water cycle as three paper arrows around a ring; each can tear away.
const arrowArc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number, rr: number) => `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  const w = 34;
  const tip = a1 + 0.22 * Math.sign(a1 - a0);
  const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
  const sweep = a1 > a0 ? 1 : 0;
  return `M${p(a0, r - w)} A${r - w},${r - w} 0 ${large} ${sweep} ${p(a1, r - w)} L${p(a1, r - w - 30)} L${p(tip, r)} L${p(a1, r + w + 30)} L${p(a1, r + w)} A${r + w},${r + w} 0 ${large} ${1 - sweep} ${p(a0, r + w)} Z`;
};

export const S4Planet: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const fb = Math.floor(f / 2) * 2;
  const cWater = wcue(7, 3, "S4");
  const cDev = wcue(7, 7, "S4");
  const cFar = wcue(8, 0, "S4");
  const cEvap = wcue(8, 4, "S4");
  const cAtmo = wcue(8, 7, "S4");
  const cRain = wcue(9, 0, "S4");
  const cRegions = wcue(9, 5, "S4");
  const cEco = wcue(9, 6, "S4");
  const cDry = wcue(9, 8, "S4");
  const cExtreme = wcue(10, 1, "S4");
  const cThreaten = wcue(10, 4, "S4");
  const cPlanet = wcue(10, 8, "S4");

  const open = Math.min(springish(f + 2, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const heat = interpolate(f, [cFar, cPlanet], [0, 1], clamp);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const zoom = interpolate(f, [0, cDev, cFar, cRain, cRegions, cExtreme, dur], [1.3, 1.2, 1.22, 1.28, 1.35, 1.08, 1.16], io);
  const camY = interpolate(f, [0, cDev, cFar, cRain, cRegions, cExtreme, dur], [60, 40, 110, 80, -110, -60, -90], io);
  const camX = interpolate(f, [cRegions, cEco, cDry, cExtreme], [0, -40, 60, 0], io);

  // water-cycle ring
  const ringUp = springish(f - cWater + 8);
  const tear = (i: number) => interpolate(f, [cDev + i * 3, cDev + 26 + i * 3], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  // clouds shrink and fold away as evaporation falls
  const cloudScale = interpolate(f, [cEvap - 6, cAtmo + 20], [1, 0.5], clamp);
  // the rain cloud squeezes out only a few drops
  const rainUp = Math.min(springish(f - cRain + 4), 1 - interpolate(f, [cEco - 4, cEco + 8], [0, 1], clamp));
  const squeeze = f > cRain + 6 && f < cEco ? 1 - 0.12 * Math.abs(Math.sin((f - cRain) * 0.25)) : 1;
  // lake and river shrink in a time-lapse
  const shrink = interpolate(f, [cRegions - 6, cDry + 10], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const dryLand = interpolate(f, [cEco, cThreaten], [0, 1], clamp);
  const cracks = interpolate(f, [cExtreme - 4, cPlanet], [0, 1], clamp);
  const thermo = springish(f - cExtreme + 6);
  const mercury = interpolate(f, [cExtreme, cPlanet + 10], [0.25, 1], clamp);

  const skyTop = mixColor("#7cc4e4", "#f08a3c", heat);
  const skyBot = mixColor("#d6efe9", "#ffd08a", heat);

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${mixColor("#2f5f7a", "#7a3a22", heat)} 0%, ${mixColor("#13283a", "#2a1410", heat)} 75%)`, overflow: "hidden" }}>
      <Book open={open} zoom={zoom} x={camX} y={camY} top={150} backFill={skyTop}
        floorFill={mixColor("#5f8f4a", PU.sandD, dryLand)}
        back={
          <g>
            <defs>
              <linearGradient id="s4sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={skyTop} /><stop offset="100%" stopColor={skyBot} />
              </linearGradient>
            </defs>
            <rect x={0} y={0} width={1080} height={1100} fill="url(#s4sky)" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i / 12) * Math.PI * 2 + f * 0.003;
              return <path key={i} d={`M760,330 L${760 + Math.cos(a - 0.08) * 900},${330 + Math.sin(a - 0.08) * 900} L${760 + Math.cos(a + 0.08) * 900},${330 + Math.sin(a + 0.08) * 900} Z`} fill="#fff" opacity={0.06 + heat * 0.05} />;
            })}
          </g>
        }>
        <Card z={20} rise={springish(f)}>
          <Sun cx={760} cy={330} r={88 + heat * 50} heat={heat} spin={f * 0.006} />
        </Card>
        {/* distant hills */}
        <Card z={40} shadow={false}>
          <path d="M58,1100 V820 C200,760 320,790 440,830 C560,770 700,760 820,810 C900,780 980,790 1022,800 V1100 Z" fill={mixColor("#5aa16f", "#b5875a", dryLand)} />
        </Card>
        {/* clouds */}
        {[[230, 280, 0.9, 0], [560, 220, 1.0, 1], [880, 470, 0.8, 2]].map(([x, y, s, i]) => {
          const gone = i === 0 ? 0 : interpolate(f, [cAtmo - 20 + i * 12, cAtmo - 6 + i * 12], [0, 1], clamp);
          return (
            <Card key={i} z={70 + i * 6} rise={springish(f - i * 3) * (1 - gone)} tf={`translateX(${Math.sin(f * 0.02 + i) * 20}px)`}>
              <Cloud cx={x} cy={y} s={s * cloudScale} />
            </Card>
          );
        })}
        {/* evaporation curls, getting weaker */}
        <Card z={120} shadow={false} opacity={interpolate(f, [cFar, cEvap, cRain], [0, 1, 0], clamp)}>
          {[400, 540, 680].map((x, i) => {
            const p = ((f * 2 + i * 40) % 140) / 140;
            return <path key={i} d={`M${x},${930 - p * 250} q20,-30 0,-60 q-20,-30 0,-60`} fill="none" stroke="#ffffff" strokeWidth={14 * (1 - heat * 0.8)} strokeLinecap="round" opacity={1 - p} />;
          })}
        </Card>
        {/* the water-cycle ring */}
        <Card z={150} rise={ringUp} opacity={1 - interpolate(f, [cDev + 30, cDev + 40], [0, 1], clamp)}>
          {[
            { a0: -0.3, a1: -2.0, c: PU.oceanL, lab: "" },
            { a0: -2.4, a1: -3.9, c: "#ffffff", lab: "" },
            { a0: 2.7, a1: 0.5, c: PU.ocean, lab: "" },
          ].map((s, i) => {
            const t = tear(i);
            return (
              <g key={i} transform={`translate(${(i - 1) * 120 * t} ${t * 700}) rotate(${(i - 1) * 50 * t + 20 * t} 540 560)`} opacity={1 - t * 0.3}>
                <path d={arrowArc(540, 560, 230, s.a0, s.a1)} fill={s.c} {...edge} />
              </g>
            );
          })}
          <g opacity={1 - tear(1)}>
            <PaperText x={540} y={545} size={64} fill={PU.oceanD}>WATER</PaperText>
            <PaperText x={540} y={615} size={64} fill={PU.oceanD}>CYCLE</PaperText>
          </g>
          {tear(0) > 0 ? <path d={crackPath(380, 420, 380, 0.7, 4, 7)} fill="none" stroke={PU.red} strokeWidth={14} strokeLinecap="round" opacity={1 - tear(2)} /> : null}
        </Card>
        {/* the rain cloud that has almost nothing left */}
        <Card z={190} rise={rainUp}>
          <g transform={`translate(540 360) scale(1 ${squeeze}) translate(-540 -360)`}>
            <Cloud cx={540} cy={360} s={1.25} fill="#b9c3cb" shade="#8e9aa4" />
          </g>
          {[0, 1, 2].map((i) => {
            const t0 = cRain + 12 + i * 13;
            const p = interpolate(f, [t0, t0 + 22], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
            return p > 0 && p < 1 ? <Drop key={i} x={500 + i * 40} y={440 + p * 520} s={0.8} /> : null;
          })}
        </Card>
        {/* river and lake */}
        <Card z={230} rise={springish(f - 4)}>
          <path d="M120,780 C260,820 200,900 360,920 C470,935 470,980 540,1000" fill="none" stroke={PU.card} strokeWidth={56 - shrink * 40} strokeLinecap="round" />
          <path d="M120,780 C260,820 200,900 360,920 C470,935 470,980 540,1000" fill="none" stroke={mixColor(PU.ocean, PU.mud, shrink)} strokeWidth={40 - shrink * 34} strokeLinecap="round" />
          <ellipse cx={560} cy={1010} rx={330} ry={70} fill={PU.mudD} {...edge} />
          <ellipse cx={560} cy={1010} rx={300 * (1 - shrink * 0.8)} ry={58 * (1 - shrink * 0.75)} fill={mixColor(PU.ocean, "#6f8a7a", shrink * 0.6)} />
          <ellipse cx={520} cy={996} rx={150 * (1 - shrink)} ry={12} fill={PU.oceanL} opacity={0.8} />
          {shrink > 0.3 ? Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={crackPath(300 + i * 90, 1000 + (i % 2) * 20, 90 * shrink, (i - 3) * 0.3, i + 50, 4)} fill="none" stroke="#3b2717" strokeWidth={4} strokeLinecap="round" />
          )) : null}
        </Card>
        {/* thermometer */}
        <Card z={250} rise={thermo}>
          <g transform="translate(930 330)">
            <rect x={-34} y={-200} width={68} height={400} rx={34} fill={PU.card} stroke={PU.ink} strokeWidth={6} />
            <circle cx={0} cy={220} r={60} fill={PU.red} {...edge} />
            <rect x={-16} y={180 - 360 * mercury} width={32} height={360 * mercury + 20} rx={16} fill={PU.red} />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-34,${-150 + i * 70} h22`} stroke={PU.ink} strokeWidth={5} />)}
          </g>
        </Card>
        {/* trees bending in the heat */}
        <Card z={270} rise={springish(f - 6)}>
          {[[150, 1080, 1.0, 1], [300, 1090, 0.75, 4], [820, 1085, 0.85, 7], [960, 1080, 0.7, 9]].map(([x, y, s, seed], i) => (
            <Tree key={i} x={x} y={y} s={s} seed={seed} dry={dryLand} bend={Math.sin(fb * 0.12 + i) * (2 + heat * 7) + heat * 10 * (i % 2 ? 1 : -1)} />
          ))}
        </Card>
        {/* crop fields, frontmost, drying from green to dust */}
        <Card z={310} rise={springish(f - 8)}>
          <path d="M40,1100 V1040 C200,1010 400,1030 540,1046 C700,1020 880,1010 1040,1040 V1100 Z" fill={mixColor(PU.leaf, "#c49a52", dryLand)} {...edge} />
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${70 + i * 70},1096 L${90 + i * 70},1048`} stroke={mixColor(PU.leafD, "#8f6a32", dryLand)} strokeWidth={10} strokeLinecap="round" />
          ))}
          {cracks > 0 ? Array.from({ length: 8 }, (_, i) => (
            <path key={`c${i}`} d={crackPath(80 + i * 125, 1072, 150 * cracks, (hash(i) - 0.5) * 0.8, i + 70, 5)} fill="none" stroke="#4a2c14" strokeWidth={6} strokeLinecap="round" />
          )) : null}
        </Card>
        {/* heat shimmer */}
        <Card z={330} shadow={false} opacity={cracks}>
          {Array.from({ length: 6 }, (_, i) => {
            const p = ((f * 3 + i * 50) % 300) / 300;
            const x = 160 + i * 150;
            const y = 1000 - p * 500;
            return <path key={i} d={`M${x},${y} q15,-20 0,-40 q-15,-20 0,-40 q15,-20 0,-40`} fill="none" stroke="#fff4d6" strokeWidth={7} strokeLinecap="round" opacity={(1 - p) * 0.8} />;
          })}
        </Card>
      </Book>
    </AbsoluteFill>
  );
};
