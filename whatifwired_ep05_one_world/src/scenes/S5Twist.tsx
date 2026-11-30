import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, springish } from "../popup/kit";
import { CAST, Hall, NeedIcon, Person, SmallGov, Stars, WorldGlobe } from "../popup/shapes";
import { wcue } from "../timing";

const REG = [PU.red, PU.orange, "#8e6bd1", PU.yellow, PU.leaf, PU.turq];

export const S5Twist: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S5");
  const cBest = c(8, 2), cWouldnt = c(8, 4), cOne = c(8, 6), cControl = c(8, 8), cEvery = c(8, 9), cBut = c(8, 10);
  const cUnited = c(8, 12), cRegions = c(8, 15), cKeep = c(8, 16), cFree = c(8, 18), cWhile = c(8, 19), cCoop = c(8, 20), cGlob = c(8, 21);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const unitedAt = cBut - 4;
  const coopAt = cWhile - 4;
  const bgWarm = "radial-gradient(ellipse at 50% 40%, #ffd99a 0%, #e8874a 45%, #6a2a3a 100%)";

  const titles = (
    <>
      <PopLine f={f} inAt={cUnited - 2} outAt={dur - 9} y={290} size={98} fill={PU.card} edgeColor={PU.ink} text="UNITY DOESN'T MEAN" tilt={-2} />
      <PopLine f={f} inAt={cUnited + 10} outAt={dur - 7} y={440} size={136} fill={PU.yellow} text="UNIFORMITY!" tilt={2} />
    </>
  );

  // ---- part A: one government pulling every string… which then snap ----
  if (f < unitedAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [unitedAt - 7, unitedAt], [0, 1], clamp));
    const bulb = springish(f - cBest + 4, 220, 12) * (1 - interpolate(f, [cOne - 6, cOne], [0, 1], clamp));
    const hq = springish(f - cOne + 4, 180, 13);
    const strings = interpolate(f, [cControl - 2, cControl + 12], [0, 1], clamp);
    const snap = interpolate(f, [cBut - 22, cBut - 12], [0, 1], clamp);
    const tug = f > cEvery ? Math.sin(f * 0.5) * 10 * (1 - snap) : 0;
    const pts = [[330, 620], [450, 820], [620, 560], [760, 760], [540, 690]];
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #3a3560 0%, #12101f 80%)" }}>
        <Book open={open} zoom={interpolate(f, [0, unitedAt], [1.08, 1.16], io)} y={70} top={150} backFill="#1d1a36"
          back={<Stars n={50} t={f} w={1080} h={1100} />} floorFill="#2a2848">
          <Card z={100} rise={springish(f + 4)}>
            <g transform={`translate(0 ${tug})`}>
              <WorldGlobe cx={540} cy={700} r={260} id="s5a" rot={0.05 + f * 0.0012} borders={0} unify={0.15} t={f} />
            </g>
          </Card>
          {/* a single central government above it */}
          <Card z={60} rise={hq}>
            <g transform="translate(540 330) scale(0.42) translate(-540 -330)">
              <Hall x={540} y={330} s={1} color="#c9c2d8" />
            </g>
            <rect x={300} y={330} width={480} height={18} rx={9} fill="#6b5a80" />
          </Card>
          {/* control strings */}
          <Card z={140} shadow={false} opacity={strings}>
            {pts.map(([x, y], i) => {
              const sx = 340 + i * 100, sy = 340;
              if (snap > 0) {
                const cut = 0.5;
                const mx = sx + (x - sx) * cut, my = sy + (y - sy) * cut;
                const drop = snap * 60;
                return (
                  <g key={i} opacity={1 - snap * 0.7}>
                    <path d={`M${sx},${sy} L${mx},${my - drop * 0.5 - 20}`} stroke={PU.card} strokeWidth={5} />
                    <path d={`M${mx},${my + drop} L${x},${y + tug}`} stroke={PU.card} strokeWidth={5} />
                  </g>
                );
              }
              return (
                <g key={i}>
                  <path d={`M${sx},${sy} L${x},${y + tug}`} stroke={PU.card} strokeWidth={5} strokeDasharray={`${strings * 900} 900`} />
                  <circle cx={x} cy={y + tug} r={10} fill={PU.red} stroke={PU.card} strokeWidth={4} />
                </g>
              );
            })}
          </Card>
          {/* the idea: "maybe the best solution…" */}
          <Card z={220} rise={bulb} shadow>
            <g transform={`translate(830 330) rotate(${Math.sin(f * 0.15) * 6})`}>
              <circle r={120} fill="#fff3b0" opacity={0.35} />
              <circle cy={-10} r={70} fill={PU.yellow} {...edge} strokeWidth={10} />
              <rect x={-30} y={52} width={60} height={46} rx={8} fill="#8a96a2" {...edge} strokeWidth={6} />
              <path d="M-20,-10 l12,24 l8,-30 l8,30 l12,-24" stroke={PU.orange} strokeWidth={6} fill="none" strokeLinejoin="round" />
            </g>
          </Card>
          {/* scissors-style red slash when the strings snap */}
          <Card z={260} shadow={false} opacity={snap > 0 ? Math.min(1, (1 - snap) * 3 + 0.2) : 0}>
            <path d="M240,560 L860,520" stroke={PU.yellow} strokeWidth={10} strokeDasharray="20 14" strokeLinecap="round" opacity={0.9} />
          </Card>
        </Book>
      </AbsoluteFill>
    );
  }

  // ---- part B: the globe splits into autonomous regions, each with local reps, joined by a council ----
  if (f < coopAt) {
    const g = f - unitedAt;
    const open = Math.min(springish(g, 150, 14), 1 - interpolate(f, [coopAt - 7, coopAt], [0, 1], clamp));
    const split = interpolate(f, [cRegions - 6, cRegions + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
    const ring = interpolate(f, [cUnited, cUnited + 20], [0, 1], clamp);
    const reps = [[150, 0], [300, 1], [780, 2], [930, 3]];
    return (
      <AbsoluteFill style={{ background: bgWarm }}>
        <Book open={open} zoom={interpolate(g, [0, coopAt - unitedAt], [1.06, 1.14], io)} y={70} top={330} backFill="#f3d9a8"
          back={<g>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M540,560 L${540 + Math.cos(i * 0.52) * 900},${560 + Math.sin(i * 0.52) * 900}`} stroke="#ffe9b8" strokeWidth={40} opacity={0.5} />)}</g>}
          floorFill="#e8b878">
          {/* council ring orbit behind the globe */}
          <Card z={70} shadow={false} opacity={ring}>
            <ellipse cx={540} cy={530} rx={420 * ring} ry={150 * ring} fill="none" stroke={PU.yellow} strokeWidth={10} strokeDasharray="22 14" strokeDashoffset={-f * 2} />
          </Card>
          <Card z={110} rise={springish(g + 2)}>
            <WorldGlobe cx={540} cy={530} r={260} id="s5b" rot={0.1 + f * 0.001} borders={0} unify={0} split={split} glow={split * 0.6} t={f} />
            <path d="M522,790 L514,1100 L566,1100 L558,790 Z" fill={PU.card} />
          </Card>
          {/* local representatives with their own town halls */}
          {reps.map(([x, k], i) => {
            const k2 = springish(f - cRegions - i * 5, 200, 12);
            const cast = CAST[(k * 2 + 1) % CAST.length];
            return (
              <Card key={i} z={180 + i * 6} rise={k2}>
                <SmallGov x={x} y={740} s={0.45} color={REG[(i * 2 + 1) % REG.length]} roof={(["dome", "peak", "flat", "dome"] as const)[i]} />
                <Person x={x} y={920} s={0.42} {...cast} pose={{ aL: 15, aR: f > cFree ? 150 : 30 }} smile={1} />
              </Card>
            );
          })}
          {/* links from each region to the central council */}
          <Card z={250} shadow={false} opacity={interpolate(f, [cFree - 6, cFree + 6], [0, 1], clamp)}>
            {reps.map(([x], i) => (
              <g key={i}>
                <path d={`M${x},640 Q${(x + 540) / 2},${560} 540,530`} fill="none" stroke="#fff6b0" strokeWidth={14} opacity={0.4} />
                <path d={`M${x},640 Q${(x + 540) / 2},${560} 540,530`} fill="none" stroke={PU.yellow} strokeWidth={5} strokeDasharray="12 10" strokeDashoffset={-f * 2} />
              </g>
            ))}
            <circle cx={540} cy={530} r={34} fill={PU.yellow} stroke={PU.card} strokeWidth={8} />
            {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={540 + Math.cos(i * 1.047) * 24} cy={530 + Math.sin(i * 1.047) * 24} r={7} fill={PU.ink} />)}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part C: people cooperating on climate, science, health and space; the globe glows ----
  const g = f - coopAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const glow = interpolate(f, [cGlob - 6, cGlob + 14], [0.4, 1], clamp);
  const icons = [
    { kind: "climate" as const, x: 170, y: 460 },
    { kind: "science" as const, x: 360, y: 290 },
    { kind: "health" as const, x: 720, y: 290 },
    { kind: "space" as const, x: 910, y: 460 },
  ];
  return (
    <AbsoluteFill style={{ background: bgWarm }}>
      <Book open={open} zoom={interpolate(g, [0, dur - coopAt], [1.08, 1.16], io)} y={70} top={330} backFill="#f3d9a8"
        back={<g>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M540,560 L${540 + Math.cos(i * 0.52 + f * 0.004) * 900},${560 + Math.sin(i * 0.52 + f * 0.004) * 900}`} stroke="#ffe9b8" strokeWidth={40} opacity={0.5} />)}</g>}
        floorFill="#e8b878">
        <Card z={70} rise={springish(g + 2)}>
          <WorldGlobe cx={540} cy={560} r={220} id="s5c" rot={0.3 + f * 0.0015} borders={0} split={1} glow={glow} t={f} />
        </Card>
        <Card z={150} shadow={false}>
          {icons.map((ic, i) => {
            const k = springish(f - cCoop - i * 4 + 4, 220, 12);
            if (k <= 0.01) return null;
            return (
              <g key={i}>
                <path d={`M${ic.x},${ic.y} L540,560`} stroke={PU.yellow} strokeWidth={5} strokeDasharray="12 10" strokeDashoffset={-f * 2} opacity={0.9 * Math.min(1, k)} />
                <g transform={`translate(${ic.x} ${ic.y + Math.sin(f * 0.12 + i) * 8}) scale(${k * 1.15})`}><NeedIcon kind={ic.kind} x={0} y={0} /></g>
              </g>
            );
          })}
        </Card>
        {/* a mixed team working together, arms linked up */}
        <Card z={220} rise={springish(g - 2)}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const cast = CAST[(i + 2) % CAST.length];
            const cheer = f > cGlob ? 160 : 60 + Math.sin(f * 0.2 + i) * 10;
            return <Person key={i} x={165 + i * 150} y={930} s={0.5} {...cast} pose={{ aL: i === 0 ? cheer : 60, aR: i === 5 ? cheer : 60, bL: 0, bR: 0 }} smile={1} />;
          })}
        </Card>
        {/* sparkles */}
        <Card z={280} shadow={false} opacity={interpolate(f, [cGlob - 4, cGlob + 6], [0, 1], clamp)}>
          {Array.from({ length: 10 }, (_, i) => {
            const a = i * 0.628 + f * 0.02;
            const rr = 290 + Math.sin(f * 0.1 + i) * 20;
            const s = 0.6 + 0.4 * Math.sin(f * 0.3 + i);
            return <path key={i} transform={`translate(${540 + Math.cos(a) * rr} ${560 + Math.sin(a) * rr}) scale(${s})`} d="M0,-22 L6,-6 L22,0 L6,6 L0,22 L-6,6 L-22,0 L-6,-6 Z" fill="#fff8d0" stroke={PU.yellow} strokeWidth={3} />;
          })}
        </Card>
      </Book>
      {titles}
    </AbsoluteFill>
  );
};
