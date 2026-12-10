// S3 — ALWAYS ONE STEP AHEAD (0:22–0:36). Decisions: two options branch into future timelines, the likelier one
// glows "MOST LIKELY". Meeting: an echo shows the boss's tough question (+02:00) — he writes the answer first.
// Street: an echo shows a flower pot falling from a balcony — he stops, and it smashes a step ahead of him. Chess:
// echo pieces show his queen's winning move three moves ahead — CHECKMATE — while a clock keeps ticking.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FutureDefs, Echo, VisionRing, TimelineTree, Countdown } from "../doc/future";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { lerp, eio, pop } from "../kit/common";
import { wcue } from "../timing";
import { Bubble, Chip, Title, Office, Clock, Chess, Piece, BalconyStreet, boardXY } from "../doc/x_s23";

const Card: React.FC<{ x: number; y: number; title: string; sub: string; k: number; glow: boolean; c: string }> = ({ x, y, title, sub, k, glow, c }) => k <= 0 ? null : (
  <g opacity={k} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * k})`}>
    <rect x={-200} y={-90} width={400} height={180} rx={22} fill="rgba(6,14,28,0.85)" stroke={glow ? "#ffd86a" : "#5a7aa0"} strokeWidth={glow ? 7 : 3} />
    <text x={0} y={-22} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={44} fill="#fff">{title}</text>
    <text x={0} y={42} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={38} fill={c}>{sub}</text>
  </g>
);

export const S3Game: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cDec = wcue(5, 1, "S3"), cEasy = wcue(5, 4, "S3");
  const cConv = wcue(6, 0, "S3") - 6, cConvW = wcue(6, 4, "S3");
  const cDanger = wcue(6, 5, "S3") - 2, cSit = wcue(6, 7, "S3");
  const cPlan = wcue(6, 8, "S3") - 2, cMove = wcue(6, 12, "S3"), cComing = wcue(6, 18, "S3");
  let shot: React.ReactNode, overlay: React.ReactNode = null, cut = 0;

  if (f < cConv) {
    // --- decisions: branching timelines from his head ---
    const hx = 540, hy = 1840, hh = 620, head = hy - hh * 0.873;
    const grow = ramp(f, 4, cDec + 26);
    const pick = f >= cEasy + 8;
    shot = (
      <g transform={cam(lerp(1.0, 1.05, ramp(f, 0, cConv)), 540, 960)}>
        <rect x={-500} y={-500} width={2080} height={2920} fill="#071226" />
        {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 263) % 1080} cy={(i * 431) % 1920} r={2 + (i % 3)} fill="#9fc8ff" opacity={0.3} />)}
        <TimelineTree x0={hx} y0={head - 80} yTop={620} f={f} grow={grow} likely={6} depth={3} spread={760} who={CAST.foresight} />
        <Person {...CAST.foresight} x={hx} y={hy} h={hh} t={f} mood={pick ? "smile" : "neutral"} />
        <VisionRing x={hx} y={head} s={1} f={f} k={ramp(f, 0, 8)} />
      </g>
    );
    overlay = (
      <g>
        <Card x={290} y={480} title="OPTION A" sub="32%" k={pop(f - cDec - 10, 10) * (pick ? 0.5 : 1)} glow={false} c="#8ab0d8" />
        <Card x={790} y={480} title="OPTION B" sub="68% ✓" k={pop(f - cDec - 16, 10)} glow={pick} c="#ffd86a" />
        {pick ? <g opacity={pop(f - cEasy - 8, 8)}><Chip x={790} y={620} text="MOST LIKELY" k={1} c="#ffd86a" /></g> : null}
        <Title y={250} text="DECISIONS MADE EASY" k={pop(f - 6, 10) * (1 - ramp(f, cConv - 10, cConv))} size={70} />
      </g>
    );
  } else if (f < cDanger) {
    // --- meeting: prepare for the conversation ---
    cut = cConv;
    const note = ramp(f, cConvW + 6, cConvW + 14);
    shot = (
      <g transform={cam(lerp(1.06, 1.0, ramp(f, cConv, cDanger)), 540, 1100)}>
        <Office />
        <Clock x={810} y={270} r={84} f={f * 8} />
        <Person outfit="suitM" x={820} y={1900} h={900} c="#2a3040" c2="#2a3040" skin="#c8a07a" hair="#5a5a5a" t={f} flip mood="stern" talk={f > cDanger - 14} />
        <Person {...CAST.foresight} x={270} y={1900} h={900} t={f} hold="paper" aR={30} mood={note > 0.5 ? "smile" : "neutral"} />
        <rect x={-100} y={1560} width={1280} height={60} fill="#5a4a3a" />
        <VisionRing x={270} y={1900 - 900 * 0.873} s={1.2} f={f} k={ramp(f, cConv, cConv + 8) * (1 - ramp(f, cDanger - 14, cDanger))} />
      </g>
    );
    overlay = (
      <g>
        <Bubble x={640} y={420} text="What about the costs?" k={ramp(f, cConv + 4, cConv + 12)} tx={780} ty={1000} echo size={44} />
        <Chip x={640} y={316} text="+02:00" k={ramp(f, cConv + 4, cConv + 12)} />
        {note > 0 ? <g opacity={note} transform={`translate(160 1150) rotate(-4)`}>
          <rect x={0} y={0} width={360} height={170} rx={8} fill="#fff8d8" stroke="#c8a84a" strokeWidth={4} />
          <text x={20} y={56} fontFamily="Montserrat" fontWeight={800} fontSize={34} fill="#2a2a30">COSTS:</text>
          <text x={20} y={120} fontFamily="Montserrat" fontWeight={800} fontSize={40} fill="#2a8a5a">−18%  ✓</text>
        </g> : null}
        <Title x={390} y={92} text="READY BEFORE THEY ASK" k={pop(f - cConvW, 10)} size={52} />
      </g>
    );
  } else if (f < cPlan) {
    // --- danger: the falling flower pot ---
    cut = cDanger;
    const stopAt = cDanger + 14;
    const x = 160 + Math.min(f, stopAt) * 0 + (Math.min(f, stopAt) - cDanger) * 14;
    const walking = f < stopAt;
    const realFall = ramp(f, cSit - 6, cSit + 6);
    shot = (
      <g transform={cam(1.0, 540, 960)}>
        <BalconyStreet fall={realFall} groundY={1800} px={600} />
        <Echo render={(t) => <BalconyStreet potOnly fall={ramp(t, cDanger + 2, cDanger + 18)} groundY={1800} px={600} />} t={f} k={ramp(f, cDanger, cDanger + 4) * (1 - ramp(f, cSit - 10, cSit - 4))} f={f} trails={1} gap={2} />
        <Person {...CAST.foresight} x={x} y={1880} h={700} t={f} walk={walking ? f * 0.3 : undefined} mood={f > stopAt ? "worried" : "neutral"} aR={walking ? 8 : 40} />
      </g>
    );
    overlay = (
      <g>
        <Chip x={600} y={300} text="+00:05" k={ramp(f, cDanger, cDanger + 4) * (1 - ramp(f, cSit - 10, cSit - 4))} c="#ff8a7a" />
        {f >= cSit + 6 ? <g opacity={pop(f - cSit - 6, 6)}><Chip x={600} y={300} text="AVOIDED ✓" k={1} c="#7fffb0" /></g> : null}
      </g>
    );
  } else {
    // --- chess: plan the next move ---
    cut = cPlan;
    const BX = 540, BY = 560, BW = 900;
    const qU = eio(ramp(f, cMove - 2, cMove + 10));
    const from = boardXY(BX, BY, BW, 3, 6), to = boardXY(BX, BY, BW, 6, 1);
    const base: Piece[] = [
      { c: 6, r: 0, k: "K", w: false }, { c: 5, r: 1, k: "P", w: false }, { c: 7, r: 1, k: "P", w: false }, { c: 1, r: 1, k: "R", w: false },
      { c: 2, r: 3, k: "N", w: false }, { c: 4, r: 2, k: "P", w: false }, { c: 5, r: 5, k: "N", w: true }, { c: 6, r: 6, k: "P", w: true },
      { c: 6, r: 7, k: "K", w: true }, { c: 0, r: 6, k: "R", w: true },
    ];
    const mate = f >= cComing - 2;
    const echoK = ramp(f, cPlan + 4, cPlan + 12) * (1 - ramp(f, cMove, cMove + 8));
    shot = (
      <g transform={cam(lerp(1.0, 1.06, ramp(f, cPlan, dur)), 540, 960)}>
        <rect x={-500} y={-500} width={2080} height={2920} fill="#1a1410" />
        <ellipse cx={540} cy={820} rx={700} ry={420} fill="#3a2a1e" />
        <Chess x={BX} y={BY} w={BW} pieces={base} hi={echoK > 0 ? [[3, 6], [6, 1]] : mate ? [[6, 0]] : []} />
        {/* the white queen sliding along the planned diagonal */}
        <text x={lerp(from.x, to.x, qU)} y={lerp(from.y, to.y, qU) + 8} textAnchor="middle" fontSize={92 * lerp(from.s, to.s, qU)} fill="#fbf6ea" stroke="#2a1c14" strokeWidth={2.5} fontFamily="DejaVu Sans, sans-serif">♛</text>
        {echoK > 0 ? <g opacity={echoK}>
          <path d={`M${from.x},${from.y} L${to.x},${to.y}`} stroke="#9fe0ff" strokeWidth={6} strokeDasharray="16 12" />
          <Echo render={() => <text x={to.x} y={to.y + 8} textAnchor="middle" fontSize={92 * to.s} fill="#fbf6ea" fontFamily="DejaVu Sans, sans-serif">♛</text>} t={0} k={1} f={f} trails={0} />
        </g> : null}
        <Person {...CAST.foresight} x={150} y={1900} h={820} t={f} mood={mate ? "smile" : "neutral"} aR={f > cMove - 6 && f < cMove + 12 ? 120 : 10} />
        <Person outfit="modern" x={930} y={1900} h={820} c="#3a4a6a" c2="#2a2a30" skin="#e0b48c" hair="#8a6a3a" t={f} flip mood={mate ? "worried" : "stern"} />
        <VisionRing x={150} y={1900 - 820 * 0.873} s={1.1} f={f} k={ramp(f, cPlan, cPlan + 8) * (1 - ramp(f, cMove + 8, cMove + 16))} />
      </g>
    );
    overlay = (
      <g>
        <Chip x={540} y={1240} text="+3 MOVES" k={echoK} />
        <Clock x={90} y={150} r={58} f={(f - cPlan) * 15} />
        {mate ? <g opacity={pop(f - cComing + 2, 8)}><Countdown x={540} y={1260} text="CHECKMATE" k={1} label="SAW IT COMING" size={58} c="#ffd86a" /></g> : null}
        <Title y={260} text="ALWAYS ONE" k={pop(f - (cPlan + 30), 10)} size={90} />
        <Title y={370} text="STEP AHEAD" k={pop(f - (cPlan + 36), 10)} size={90} c="#9fe0ff" />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><FutureDefs /></defs>
        {shot}
        {overlay}
        <FilmLook f={f} grain={0.04} />
        {cut > 0 && f >= cut && f < cut + 3 ? <rect width={1080} height={1920} fill="#fff" opacity={0.6} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
