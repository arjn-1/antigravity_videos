import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, mixColor, springish } from "../popup/kit";
import { CAST, Hall, Magnifier, NeedIcon, Person, Scale, Speech, WorldMap } from "../popup/shapes";
import { wcue } from "../timing";

// Latin-script words only (the paper font has no other glyphs)
const WORDS = ["HOLA!", "BONJOUR!", "JAMBO!", "CIAO!", "OLÁ!", "MERHABA!", "HALLO!", "SALAMA!", "NAMASTE!", "HEJ!"];
const BUBBLE = ["#fff3c4", "#d8f0ff", "#e3f6d6", "#ffe0d6", "#efe3ff"];

// a ballot box: accountability, kept abstract
const BallotBox: React.FC<{ x: number; y: number; s?: number; drop?: number }> = ({ x, y, s = 1, drop = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(0 ${-200 + drop * 150})`} opacity={drop < 0.98 ? 1 : 0}>
      <rect x={-40} y={-60} width={80} height={100} rx={6} fill={PU.card} stroke={PU.ink} strokeWidth={5} />
      <path d="M-22,-30 l14,14 l26,-30" stroke={PU.leaf} strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
    <rect x={-120} y={-160} width={240} height={160} rx={12} fill="#3f6fb8" {...edge} />
    <rect x={-130} y={-180} width={260} height={34} rx={8} fill="#2f5a98" {...edge} strokeWidth={8} />
    <rect x={-60} y={-170} width={120} height={14} rx={7} fill={PU.ink} />
    <path d="M-40,-80 l24,24 l50,-54" stroke={PU.card} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const S4Problems: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S4");
  const cLang = c(6, 1), cCult = c(6, 2), cRel = c(6, 3), cEcon = c(6, 5), cNeeds = c(6, 6);
  const cDec = c(6, 9), cDiff = c(6, 11);
  const cAnd = c(7, 0), cSingle = c(7, 2), cPower = c(7, 3), cDanger = c(7, 7), cHeld = c(7, 11), cAcc = c(7, 12);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const mapAt = cEcon - 6;
  const scaleAt = cDec - 8;
  const powerAt = cAnd - 6;
  const partOpen = (g: number, end: number) => Math.min(springish(g, 150, 14), 1 - interpolate(f, [end - 7, end], [0, 1], clamp));

  const titles = (
    <>
      <PopLine f={f} inAt={4} outAt={powerAt - 8} y={290} size={112} fill={PU.card} edgeColor={PU.ink} text="ONE GOVERNMENT." tilt={-2} />
      <PopLine f={f} inAt={16} outAt={powerAt - 6} y={430} size={84} fill={PU.yellow} text="BILLIONS OF OPINIONS." tilt={1.5} />
    </>
  );
  const bg = "radial-gradient(ellipse at 50% 40%, #23305a 0%, #0a0f22 75%)";

  // ---- part A: a packed assembly hall; everyone talks at once ----
  if (f < mapAt) {
    const open = partOpen(f + 6, mapAt);
    const rows = [
      { y: 640, s: 0.4, n: 7, z: 110, x0: 160, dx: 127 },
      { y: 800, s: 0.48, n: 6, z: 170, x0: 175, dx: 146 },
      { y: 970, s: 0.56, n: 5, z: 230, x0: 200, dx: 170 },
    ];
    // bubbles: more pile up with each word (languages → cultures → religions)
    const bubbles = [
      [250, 410, cLang], [790, 400, cLang + 5], [520, 360, cLang + 10],
      [160, 560, cCult], [900, 560, cCult + 4], [400, 540, cCult + 9],
      [680, 520, cRel], [300, 300, cRel + 3], [820, 260, cRel + 6], [560, 640, cRel + 9],
    ] as const;
    return (
      <AbsoluteFill style={{ background: bg }}>
        <Book open={open} zoom={interpolate(f, [0, mapAt], [1.05, 1.13], io)} y={110} top={330} backFill="#1c2546"
          back={<g>
            {[150, 330, 510, 690, 870].map((x) => <path key={x} d={`M${x - 70},1100 V420 C${x - 70},330 ${x + 70},330 ${x + 70},420 V1100`} fill="#26315a" />)}
            <circle cx={540} cy={250} r={90} fill="none" stroke="#3f4f86" strokeWidth={14} />
            <ellipse cx={540} cy={250} rx={36} ry={90} fill="none" stroke="#3f4f86" strokeWidth={8} />
          </g>} floorFill="#2a2f4a">
          {/* speaker's podium */}
          <Card z={60} rise={springish(f + 2)}>
            <path d="M440,1100 L460,560 L620,560 L640,1100 Z" fill="#6b4428" {...edge} />
            <circle cx={540} cy={640} r={44} fill="#2f6fb8" stroke={PU.card} strokeWidth={6} />
            <ellipse cx={540} cy={640} rx={18} ry={44} fill="none" stroke={PU.card} strokeWidth={4} />
          </Card>
          {rows.map((row, ri) => (
            <Card key={ri} z={row.z} rise={springish(f - ri * 3)}>
              {Array.from({ length: row.n }, (_, i) => {
                const k = ri * 7 + i;
                const cast = CAST[k % CAST.length];
                const arguing = f > cLang - 4 + ((k * 7) % 30);
                const wave = arguing ? 110 + Math.sin(f * 0.35 + k) * 40 : 15;
                return (
                  <Person key={i} x={row.x0 + i * row.dx} y={row.y} s={row.s} {...cast}
                    pose={{ aL: 15, aR: k % 2 ? wave : 20, bR: arguing ? 30 : 0 }}
                    mouthOpen={arguing ? 0.6 + 0.4 * Math.abs(Math.sin(f * 0.5 + k)) : 0} smile={0.3} />
                );
              })}
              <rect x={60} y={row.y - 40} width={960} height={40 + ri * 8} rx={8} fill={["#8a5a36", "#7a4e30", "#6b4428"][ri]} {...edge} strokeWidth={8} />
            </Card>
          ))}
          <Card z={300} shadow={false}>
            {bubbles.map(([x, y, at], i) => {
              const k = springish(f - at, 220, 12);
              if (k <= 0.01) return null;
              return (
                <g key={i} transform={`translate(${x} ${y}) scale(${k}) rotate(${Math.sin(f * 0.15 + i) * 4})`}>
                  <Speech x={0} y={0} s={0.85} text={WORDS[i]} color={BUBBLE[i % BUBBLE.length]} flip={i % 2 === 1} />
                </g>
              );
            })}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part B1: one map, regions with very different needs ----
  if (f < scaleAt) {
    const g = f - mapAt;
    const open = partOpen(g, scaleAt);
    const icons = [
      { kind: "tech" as const, x: 780, y: 420, at: cEcon, label: "TECH" },
      { kind: "health" as const, x: 520, y: 640, at: cEcon + 8, label: "HEALTH" },
      { kind: "resources" as const, x: 260, y: 720, at: cNeeds, label: "RESOURCES" },
    ];
    return (
      <AbsoluteFill style={{ background: bg }}>
        <Book open={open} zoom={interpolate(g, [0, scaleAt - mapAt], [1.1, 1.18], io)} y={110} top={330} backFill="#1c2546" floorFill="#2a2f4a">
          <Card z={80} rise={springish(g + 2)}>
            <WorldMap x={48} y={170} s={0.9} colors={[PU.red, PU.orange, "#8e6bd1", PU.yellow, PU.leaf, PU.turq]} />
            {/* region dividers pulse: everyone pulls their own way */}
            {[[330, 260, 330, 940], [620, 260, 620, 940]].map(([x1, y1, x2, y2], i) => (
              <path key={i} d={`M${x1},${y1} L${x2},${y2}`} stroke={PU.card} strokeWidth={8} strokeDasharray="16 12" opacity={0.6 + 0.4 * Math.sin(f * 0.3 + i)} />
            ))}
          </Card>
          <Card z={170} shadow>
            {icons.map((ic, i) => {
              const k = springish(f - ic.at, 220, 12);
              if (k <= 0.01) return null;
              const pull = Math.sin(f * 0.25 + i * 2) * 8;
              return (
                <g key={i} transform={`translate(${ic.x + pull} ${ic.y}) scale(${k * 1.3})`}>
                  <NeedIcon kind={ic.kind} x={0} y={0} s={1} />
                  <rect x={-78} y={68} width={156} height={40} rx={10} fill={PU.ink} stroke={PU.card} strokeWidth={4} />
                  <text y={98} textAnchor="middle" fontFamily="Lilita One" fontSize={ic.label.length > 6 ? 24 : 30} fill={PU.yellow}>{ic.label}</text>
                </g>
              );
            })}
          </Card>
          {/* tug arrows pointing in different directions */}
          <Card z={230} shadow={false} rise={springish(f - cNeeds - 4)}>
            {[[780, 420, 980, 320], [520, 640, 520, 880], [260, 720, 90, 600]].map(([x1, y1, x2, y2], i) => (
              <path key={i} d={`M${x1 + (x2 - x1) * 0.45},${y1 + (y2 - y1) * 0.45} L${x2},${y2}`} stroke={PU.yellow} strokeWidth={14} strokeLinecap="round" markerEnd="" opacity={0.85} />
            ))}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part B2: the scale of decisions can't find a balance ----
  if (f < powerAt) {
    const g = f - scaleAt;
    const open = partOpen(g, powerAt);
    const amp = interpolate(f, [scaleAt, cDiff, cDiff + 12], [10, 16, 26], clamp);
    const tilt = Math.sin(g * 0.22) * amp;
    const shake = f > cDiff ? Math.sin(f * 1.7) * 6 : 0;
    return (
      <AbsoluteFill style={{ background: bg }}>
        <Book open={open} zoom={interpolate(g, [0, powerAt - scaleAt], [1.12, 1.2], io)} y={110 + shake} top={330} backFill="#1c2546" floorFill="#2a2f4a">
          <Card z={110} rise={springish(g + 2)}>
            <Scale x={540} y={330} s={1.3} tilt={tilt}
              left={<g><NeedIcon kind="tech" x={-40} y={-50} s={0.7} /><NeedIcon kind="resources" x={40} y={-50} s={0.7} /></g>}
              right={<g><NeedIcon kind="health" x={-40} y={-50} s={0.7} /><NeedIcon kind="climate" x={40} y={-50} s={0.7} /></g>} />
          </Card>
          <Card z={200} rise={springish(g - 4)}>
            {[[140, 0], [290, 1], [790, 2], [940, 3]].map(([x, k]) => {
              const cast = CAST[(k * 3 + 1) % CAST.length];
              const left = x < 540;
              return (
                <Person key={x} x={x} y={1060} s={0.5} {...cast} smile={-0.4}
                  pose={left ? { aL: 15, aR: 120 + Math.sin(f * 0.3 + k) * 20, bR: 20 } : { aL: 120 + Math.sin(f * 0.3 + k) * 20, aR: 15, bL: 20 }} />
              );
            })}
          </Card>
          <Card z={260} shadow={false}>
            {[[215, 620, "!"], [865, 620, "?"]].map(([x, y, t], i) => {
              const k = springish(f - cDec - i * 6, 220, 12);
              return k > 0.01 ? (
                <text key={i} x={x as number} y={y as number} textAnchor="middle" fontFamily="Lilita One" fontSize={150 * k} fill={PU.yellow} stroke={PU.ink} strokeWidth={12} paintOrder="stroke"
                  transform={`rotate(${Math.sin(f * 0.3 + i) * 10} ${x} ${y})`}>{t}</text>
              ) : null;
            })}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part C: one huge, unchecked power — then the checks that keep it accountable ----
  const g = f - powerAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const grow = interpolate(f, [cSingle - 4, cPower + 10], [0.8, 1.25], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const dark = interpolate(f, [cDanger - 6, cDanger + 10], [0, 1], clamp) * (1 - 0.6 * interpolate(f, [cAcc, cAcc + 14], [0, 1], clamp));
  const check = springish(f - cHeld + 2, 200, 12);
  const mag = springish(f - cAcc + 2, 200, 12);
  const hallCol = mixColor("#e8dcc4", "#3a3550", dark);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, ${mixColor("#23305a", "#4a1420", dark)} 0%, #07091a 75%)` }}>
      <Book open={open} zoom={interpolate(f, [powerAt, cDanger, dur], [1.05, 1.14, 1.1], io)} y={40} top={150} backFill={mixColor("#1c2546", "#2a0e18", dark)}
        back={<g opacity={dark}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M540,300 L${60 + i * 120},1100`} stroke="#d4483a" strokeWidth={4} opacity={0.35} />)}</g>}
        floorFill="#20223a">
        {/* the single giant headquarters */}
        <Card z={90} rise={springish(g + 2)}>
          <g transform={`translate(540 900) scale(${grow}) translate(-540 -900)`}>
            <Hall x={540} y={900} s={1.05} color={hallCol} />
            {/* glowing windows turn into watching eyes as it darkens */}
            {[-120, 0, 120].map((dx) => (
              <ellipse key={dx} cx={540 + dx} cy={520} rx={30} ry={14 * (0.3 + dark * 0.7)} fill={mixColor(PU.yellow, PU.red, dark)} opacity={0.4 + 0.6 * dark} />
            ))}
          </g>
        </Card>
        {/* a long shadow falls over the people in front */}
        <Card z={150} shadow={false} opacity={dark * 0.8}>
          <path d="M240,860 L840,860 L1040,1100 L40,1100 Z" fill="#05060f" opacity={0.55} />
        </Card>
        <Card z={170} rise={springish(g - 4)}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const cast = CAST[(i * 5 + 2) % CAST.length];
            return <Person key={i} x={170 + i * 148} y={1070} s={0.46} {...cast} smile={dark > 0.5 ? -0.5 : 0.2} pose={{ aL: 10, aR: 10 }} />;
          })}
        </Card>
        {/* accountability: votes go in, and the magnifier keeps watch */}
        <Card z={240} rise={check}>
          <BallotBox x={190} y={760} s={0.85} drop={interpolate(f, [cHeld + 4, cHeld + 18], [0, 1], clamp)} />
        </Card>
        <Card z={260} rise={mag} shadow>
          <g transform={`translate(800 420) rotate(${Math.sin(f * 0.1) * 6})`}>
            <path d="M80,80 L170,170" stroke="#6b4428" strokeWidth={34} strokeLinecap="round" />
            <circle r={130} fill={PU.ink} />
            <circle r={116} fill="#cfe7f5" opacity={0.85} />
            <circle r={116} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={10} strokeDasharray="60 400" transform="rotate(-140)" />
            <text y={30} textAnchor="middle" fontFamily="Lilita One" fontSize={82} fill={PU.ink}>?!</text>
          </g>
        </Card>
      </Book>
    </AbsoluteFill>
  );
};
