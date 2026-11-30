import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, mixColor, noise, springish } from "../popup/kit";
import { CAST, Cloud, Flag, GlobalFlag, Hall, NeedIcon, Person, SmallGov, WorldGlobe } from "../popup/shapes";
import { wcue } from "../timing";

const io = { ...clamp, easing: Easing.inOut(Easing.sin) };

// invented flags: plain colour bands only, chosen not to match any real flag
const FLAGS = [
  ["#8e6bd1", "#2ec4b6", "#8e6bd1", "#2ec4b6"],
  ["#f2784b", "#f4c14f", "#f2784b", "#f4c14f"],
  ["#e85d8f", "#69bf7f", "#e85d8f", "#69bf7f"],
  ["#8a6440", "#3fe0ff", "#8a6440", "#3fe0ff"],
  ["#46b8de", "#ffd43b", "#e85d8f", "#46b8de"],
];

// a hypothetical global-currency symbol: a ringed "O" crossed by two bars (invented)
const Currency: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <circle r={78} fill="none" stroke={PU.card} strokeWidth={34} />
    <circle r={78} fill="none" stroke={PU.yellow} strokeWidth={20} />
    <path d="M-120,-18 H120 M-120,22 H120" stroke={PU.card} strokeWidth={26} strokeLinecap="round" />
    <path d="M-120,-18 H120 M-120,22 H120" stroke={PU.yellow} strokeWidth={12} strokeLinecap="round" />
  </g>
);

export const S3Change: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S3");
  const cGlobal = c(4, 1), cGov = c(4, 2), cCoord = c(4, 4), cRes = c(4, 5), cSolve = c(4, 7), cTogether = c(4, 9);
  const cBut = c(5, 0), cQuestion = c(5, 3), cEnormous = c(5, 5), cWho = c(5, 6), cLead = c(5, 9);
  const roomAt = cRes - 4;

  // ---- part A: many invented flags fold into one; local buildings give way to one headquarters ----
  if (f < roomAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [roomAt - 7, roomAt], [0, 1], clamp));
    const flagGone = (i: number) => 1 - interpolate(f, [3 + i * 2, 10 + i * 2], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
    const gflag = springish(f - cGlobal + 2, 160, 11);
    const govGone = (i: number) => 1 - interpolate(f, [cGov - 4 + i * 2, cGov + 4 + i * 2], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
    const hallAt = cGov + 2;
    const hall = springish(f - hallAt, 180, 12);
    const globe = springish(f - hallAt - 6, 140, 12);
    const slide = interpolate(f, [hallAt - 6, hallAt + 6], [0, 1], io);
    const flash = f >= hallAt ? Math.exp(-(f - hallAt) / 5) * 0.35 : 0;
    const shake = f >= hallAt && f < hallAt + 10 ? (noise(f * 0.9, 3) - 0.5) * 22 * (1 - (f - hallAt) / 10) : 0;
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #5fa8d0 0%, #12324a 80%)", transform: `translate(${shake}px, ${shake * 0.6}px)` }}>
        <Book open={open} zoom={interpolate(f, [0, roomAt], [1.2, 1.1], io)} y={-150} top={150} backFill="#a8daf2" floorFill="#9fb07a"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#a8daf2" />
            <Cloud cx={220} cy={230} s={0.7} /><Cloud cx={860} cy={300} s={0.55} />
            {globe > 0.01 ? <circle cx={540} cy={430} r={380} fill="#fff6c0" opacity={0.25 * Math.min(1, globe)} /> : null}
          </g>}>
          {/* a giant globe rises behind the headquarters */}
          <Card z={30} rise={globe} shadow>
            <WorldGlobe cx={540} cy={400} r={300} id="s3g" rot={f * 0.002} borders={0} unify={0.85} glow={0.6} t={f} />
          </Card>
          <Card z={90} rise={hall}>
            <Hall x={540} y={1070} s={1.45} />
            <text x={540} y={680} textAnchor="middle" fontFamily="Lilita One" fontSize={64} fill={PU.ink} stroke={PU.card} strokeWidth={12} paintOrder="stroke">GLOBAL HQ</text>
          </Card>
          {/* many local government buildings fold away */}
          <Card z={120} rise={Math.min(springish(f + 4), govGone(0))}>
            <SmallGov x={180} y={1060} s={1.55} color="#d98a6a" roof="dome" />
            <SmallGov x={900} y={1060} s={1.55} color="#7aa6c9" roof="peak" />
          </Card>
          <Card z={130} rise={Math.min(springish(f + 2), govGone(1.5))}>
            <SmallGov x={420} y={1080} s={1.4} color="#8fbf7a" roof="flat" />
            <SmallGov x={660} y={1080} s={1.4} color="#c9a0d8" roof="peak" />
          </Card>
          {/* invented flags fold down, one shared globe flag rises */}
          {FLAGS.map((cols, i) => (
            <Card key={i} z={220 + i * 6} rise={Math.min(springish(f + 6 - i), flagGone(i))}>
              <Flag x={60 + i * 200} y={1095} s={2.2} colors={cols} wave={Math.sin(f * 0.3 + i)} />
            </Card>
          ))}
          <Card z={260} rise={gflag} tf={`translateX(${-slide * 330}px)`}>
            <GlobalFlag x={400} y={1095} s={2.0 - slide * 0.5} wave={Math.sin(f * 0.25)} />
          </Card>
        </Book>
        <AbsoluteFill style={{ background: PU.yellow, opacity: flash, mixBlendMode: "screen" }} />
      </AbsoluteFill>
    );
  }

  // ---- part B: inside the hall — leaders at one table; then the big question ----
  const g = f - roomAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const dark = interpolate(f, [cBut - 2, cBut + 10], [0, 1], clamp);
  const res = (i: number) => springish(f - cRes - i * 4, 180, 12);
  const cur = springish(f - cSolve + 6, 170, 11);
  const shake = f >= cWho && f < cWho + 16 ? (noise(f * 0.9, 5) - 0.5) * 30 * (1 - (f - cWho) / 16) : 0;
  const flash = f >= cWho ? Math.exp(-(f - cWho) / 6) * 0.45 : 0;
  const q = springish(f - cQuestion, 150, 10);
  const qOut = interpolate(f, [cWho - 8, cWho - 2], [0, 1], clamp);
  const chair = springish(f - cBut - 6, 170, 12);
  const together = springish(f - cTogether, 200, 12) * (1 - dark);
  const look = interpolate(f, [cEnormous, cWho], [0, 1], clamp);
  const zoom = interpolate(f, [roomAt, cBut, cWho, dur], [1.15, 1.22, 1.3, 1.38], io);
  const wall = mixColor("#e8dcc4", "#3a2a3a", dark);
  const titles = (
    <>
      <PopLine f={f} inAt={cWho - 6} y={250} size={130} fill={PU.card} edgeColor={PU.ink} text="BUT WHO WOULD" tilt={-3} />
      <PopLine f={f} inAt={cWho + 4} y={420} size={122} fill={PU.red} text="RULE THE WORLD?" tilt={2} />
    </>
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${mixColor("#c9b48a", "#3a1a2a", dark)} 0%, ${mixColor("#3a2a1a", "#0b0a14", dark)} 80%)`, transform: `translate(${shake}px, ${shake * 0.5}px)` }}>
      <Book open={open} zoom={zoom} y={interpolate(f, [roomAt, cBut, dur], [-200, -210, -250], io)} top={330} backFill={wall} floorFill={mixColor("#a8764a", "#3a2a2a", dark)}
        back={<g>
          <rect x={0} y={0} width={1080} height={1100} fill={wall} />
          {[120, 300, 780, 960].map((x) => <rect key={x} x={x - 30} y={120} width={60} height={980} fill={mixColor("#d8c8a8", "#2a1f2a", dark)} />)}
          {/* the big screen */}
          <rect x={250} y={170} width={580} height={380} rx={16} fill={PU.ink} stroke={PU.card} strokeWidth={14} />
          {dark < 0.5 ? (
            <g opacity={1 - dark * 2}>
              <Currency x={540} y={340} s={0.9} k={Math.min(1.1, cur)} />
              {cur > 0.3 ? <>
                <text x={540} y={485} textAnchor="middle" fontFamily="Lilita One" fontSize={38} fill={PU.card}>ONE GLOBAL CURRENCY?</text>
                <rect x={330} y={190} width={420} height={50} rx={10} fill={PU.red} />
                <text x={540} y={228} textAnchor="middle" fontFamily="Lilita One" fontSize={36} fill={PU.card}>HYPOTHETICAL DESIGN</text>
              </> : <text x={540} y={360} textAnchor="middle" fontFamily="Lilita One" fontSize={64} fill={PU.yellow}>WORLD COUNCIL</text>}
            </g>
          ) : (
            <g opacity={Math.min(1, (dark - 0.5) * 3)}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={270} y={190 + i * 38} width={540} height={14} fill="#3a4250" opacity={0.4 + 0.4 * Math.sin(f * 0.7 + i * 2)} />)}</g>
          )}
          {/* spotlight on the empty seat */}
          {dark > 0.05 ? <path d="M470,0 L610,0 L760,1100 L320,1100 Z" fill="#fff3c0" opacity={0.22 * dark} /> : null}
        </g>}>
        {/* the empty leader's chair rises in the spotlight */}
        <Card z={100} rise={chair}>
          <path d="M440,1000 V600 C440,540 640,540 640,600 V1000 Z" fill="#7a2a22" {...edge} />
          <path d="M470,980 V620 C470,580 610,580 610,620 V980 Z" fill="#a8302a" />
          <circle cx={540} cy={570} r={22} fill={PU.yellow} stroke={PU.card} strokeWidth={6} />
          {q > 0.02 && qOut < 1 ? (
            <g transform={`translate(540 ${470 - q * 40}) scale(${q * (1 - qOut)})`}>
              <circle r={90} fill={PU.card} stroke={PU.ink} strokeWidth={8} />
              <text y={50} textAnchor="middle" fontFamily="Lilita One" fontSize={150} fill={PU.red}>?</text>
            </g>
          ) : null}
        </Card>
        {/* leaders from every region */}
        <Card z={150} rise={springish(g - 2)}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const p = CAST[(i * 3 + 2) % 8];
            const x = i < 3 ? 120 + i * 150 : 660 + (i - 3) * 150;
            const toward = (i < 3 ? 1 : -1);
            const handUp = together > 0.1 ? 120 * together : 0;
            const point = look > 0.1 && i % 2 === 0 ? 70 * look : 0;
            return <Person key={i} x={x + toward * 0} y={1000} s={0.72} {...p}
              pose={{ aL: 20 + (toward < 0 ? handUp : 0) + (toward < 0 ? point : 0), aR: 20 + (toward > 0 ? handUp : 0) + (toward > 0 ? point : 0), bL: 10, bR: 10 }}
              smile={dark > 0.5 ? -0.6 : 1} mouthOpen={look > 0.5 && i % 3 === 1 ? 0.8 : 0} />;
          })}
        </Card>
        {/* the long council table with shared resource tokens */}
        <Card z={210} rise={springish(g)}>
          <rect x={50} y={880} width={980} height={50} rx={12} fill="#6b4428" {...edge} />
          <rect x={80} y={930} width={920} height={170} fill="#8a5a36" stroke={PU.card} strokeWidth={10} />
          {(["resources", "tech", "health"] as const).map((k, i) => res(i) > 0.02 ? (
            <NeedIcon key={k} kind={k} x={interpolate(f, [cRes + i * 4, cSolve], [200 + i * 340, 400 + i * 140], io)} y={850} s={0.55 * res(i) * (1 - dark * 0.3)} />
          ) : null)}
        </Card>
      </Book>
      {titles}
      <AbsoluteFill style={{ background: PU.red, opacity: flash, mixBlendMode: "screen" }} />
      {dark > 0 ? <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 35%, #000 100%)", opacity: 0.5 * dark }} /> : null}
    </AbsoluteFill>
  );
};
