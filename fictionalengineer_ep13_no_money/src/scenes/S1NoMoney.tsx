// S1 — A world without money. Hook: Kai at a breakfast stall holding bread, patting empty pockets.
// Pull back over a woodblock modern city at sunrise; his wallet is empty, the bank's sign and columns
// fade into a plain building, coins / notes / cards / tap-to-pay waves dissolve into petals, the price
// tag flutters off. "So… how would you get anything?" — and back at the stall: "Wait! You mean I can't
// even buy breakfast?"
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { UK, UK_MIST, UkiDefs, UkiPrint, Mountain } from "../kit/uki";
import { Pagoda } from "../kit/x_s67";
import { Bread, Kai, Person } from "../kit/people";
import { clamp, ease, eio, lerp, pop, ramp, rng } from "../kit/common";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { wcue } from "../timing";

const sumi = UK.sumi;
const ink = { stroke: sumi, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const Coin: React.FC<{ x: number; y: number; r?: number; rot?: number; k?: number }> = ({ x, y, r = 30, rot = 0, k = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <circle r={r} fill={UK.ochre} {...ink} /><rect x={-r * 0.25} y={-r * 0.25} width={r * 0.5} height={r * 0.5} fill={UK.cream} {...ink} strokeWidth={3} />
  </g>
);
const Note: React.FC<{ x: number; y: number; rot?: number; k?: number }> = ({ x, y, rot = 0, k = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-60} y={-30} width={120} height={60} fill={UK.sage} {...ink} /><circle r={16} fill="none" {...ink} strokeWidth={3} /><rect x={30} y={-20} width={20} height={20} fill={UK.ver} />
  </g>
);
const Card: React.FC<{ x: number; y: number; rot?: number; k?: number }> = ({ x, y, rot = 0, k = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-60} y={-38} width={120} height={76} rx={10} fill={UK.indigo} {...ink} /><rect x={-44} y={-16} width={26} height={20} rx={4} fill={UK.ochre} {...ink} strokeWidth={2.4} />
    <path d="M-44,22 H40" stroke={UK.cream} strokeWidth={5} />
  </g>
);
const Tap: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} fill="none" stroke={sumi} strokeWidth={6} strokeLinecap="round">
    {[16, 32, 48].map((r) => <path key={r} d={`M${r * 0.5},${-r * 0.86} A${r},${r} 0 0 1 ${r * 0.5},${r * 0.86}`} />)}
  </g>
);
// a petal (money dissolves into drifting petals)
const Petal: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} d="M0,-12 Q10,-4 0,12 Q-10,-4 0,-12 Z" fill={UK.rose} stroke={sumi} strokeWidth={2} />
);

// Modern woodblock tower: flat colour, window grid, a tiled cap.
const Tower: React.FC<{ x: number; y: number; w: number; h: number; c: string; seed?: number }> = ({ x, y, w, h, c, seed = 1 }) => {
  const r = rng(seed);
  const cols = Math.max(2, Math.floor(w / 46)), rows = Math.floor(h / 60);
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} fill={c} {...ink} />
      <path d={`M${x - 10},${y - h} L${x + w / 2},${y - h - 26} L${x + w + 10},${y - h} Z`} fill={UK.sumi} />
      {Array.from({ length: cols * rows }, (_, i) => (
        <rect key={i} x={x + 12 + (i % cols) * ((w - 24) / cols)} y={y - h + 18 + Math.floor(i / cols) * 60} width={(w - 24) / cols - 10} height={34}
          fill={r() < 0.3 ? UK.ochre : UK.cream} opacity={0.9} stroke={sumi} strokeWidth={2} />
      ))}
    </g>
  );
};

// Breakfast stall (close-up set)
const Stall: React.FC<{ tag: number; f: number }> = ({ tag, f }) => (
  <g>
    <rect x={-40} y={0} width={1160} height={1920} fill={UK.cream} />
    <rect x={-40} y={0} width={1160} height={560} fill="url(#uk-sky)" />
    {/* noren curtain + awning */}
    <path d="M-20,420 H1100 L1060,520 H20 Z" fill={UK.ver} {...ink} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${60 + i * 200},520 h180 v${130 + Math.sin(f * 0.08 + i) * 6} h-180 Z`} fill={UK.indigo} {...ink} />)}
    {[0, 1, 2, 3, 4].map((i) => <circle key={"c" + i} cx={150 + i * 200} cy={590} r={28} fill="none" stroke={UK.cream} strokeWidth={5} />)}
    {/* counter */}
    <rect x={-20} y={900} width={1120} height={1100} fill={UK.tan} {...ink} />
    <path d="M-20,900 H1100" stroke={sumi} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 200 - 20},930 V1960`} stroke="#8a5e32" strokeWidth={4} />)}
    {/* trays of food */}
    {[[180, 880], [330, 880], [820, 880], [950, 880]].map(([x, y], i) => (
      <g key={i}><ellipse cx={x} cy={y} rx={60} ry={16} fill={UK.cream} {...ink} /><g transform={`translate(${x} ${y - 16})`}><Bread s={0.9} /></g></g>
    ))}
    {/* price tag on a string */}
    {tag < 1 ? (
      <g transform={`translate(${560 + tag * 260} ${820 - tag * 520}) rotate(${-12 + tag * 200})`} opacity={1 - tag * 0.6}>
        <path d="M0,0 L-40,-50" stroke={sumi} strokeWidth={3} />
        <path d="M-40,-50 h80 l20,24 l-20,24 h-80 Z" fill={UK.cream} {...ink} />
        <circle cx={-26} cy={-26} r={6} fill={UK.cream} {...ink} strokeWidth={2.4} />
        <text x={14} y={-14} textAnchor="middle" fontFamily="Gloock" fontSize={30} fill={UK.ver}>¥120</text>
      </g>
    ) : null}
  </g>
);

export const S1NoMoney: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cNever = wcue(0, 6, "S1"), cNo = wcue(1, 0, "S1"), cCash = wcue(1, 1, "S1"), cBanks = wcue(1, 3, "S1"), cCards = wcue(1, 6, "S1"), cPrice = wcue(1, 10, "S1");
  const cSo = wcue(2, 0, "S1"), cAny = wcue(2, 5, "S1"), cWait = wcue(3, 0, "S1"), cBreak = wcue(3, 7, "S1");
  const line3End = cBreak + 22;
  // shots: A stall hook → B city pull-back → C wallet + money vanishing → D street shrug → E stall dialogue
  const B0 = 58, C0 = cNo - 4, D0 = cSo - 4, E0 = cWait - 6;
  const shot = f < B0 ? "A" : f < C0 ? "B" : f < D0 ? "C" : f < E0 ? "D" : "E";
  const petalsAt = (t0: number, x: number, y: number, n: number, seed: number) => {
    if (f < t0) return null;
    const r = rng(seed);
    return Array.from({ length: n }, (_, i) => {
      const a = r() * Math.PI * 2, sp = 3 + r() * 5, age = f - t0;
      return <Petal key={i} x={x + Math.cos(a) * sp * age + Math.sin(age * 0.2 + i) * 10} y={y + Math.sin(a) * sp * age * 0.6 + age * 2.2} rot={age * 9 + i * 40} s={1.4} />;
    });
  };
  return (
    <AbsoluteFill style={{ background: UK.cream }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><UkiDefs f={f} /></defs>
        {shot === "A" || shot === "E" ? (() => {
          const age = shot === "A" ? f : f - E0;
          const z = shot === "A" ? lerp(1.08, 1.0, ease(ramp(f, 0, B0))) : lerp(1.0, 1.12, ease(ramp(f, E0, dur)));
          const pat = shot === "A" ? Math.max(0, Math.sin(f * 0.35)) : 0;
          const talking = shot === "E" && f >= cWait && f < line3End;
          return (
            <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
              <Stall tag={shot === "E" ? 1 : 0} f={f} />
              {/* shopkeeper behind the counter: waiting, then just as puzzled */}
              <Person x={800} y={1010} s={1.75} robe={UK.ver} outfit="apron" hair="bun" face={shot === "E" && f > cBreak - 6 ? "think" : "smile"} armL={shot === "E" && f > cBreak ? 70 : 20} armR={shot === "E" && f > cBreak ? 70 : 20} bob={Math.sin(age * 0.1) * 2} />
              {/* Kai with bread + tea, patting his pockets */}
              <Kai x={320} y={1290} s={2.1} face={shot === "A" ? (f > 30 ? "shock" : "think") : talking ? "talk" : "shock"} talk={talking} t={f}
                armL={shot === "A" ? 10 + pat * 20 : 45} armR={shot === "A" ? 60 : 110 + Math.sin(f * 0.3) * 8}
                holdR={<g transform="translate(14 -10)"><Bread s={1.2} /></g>} bob={Math.sin(age * 0.2) * 2} />
              {/* question marks */}
              {(shot === "A" && f > 26) || shot === "E" ? [0, 1, 2].map((i) => {
                const k = pop((shot === "A" ? f - 26 : f - E0) - i * 6, 14);
                return <text key={i} x={180 + i * 110} y={560 - i * 30 + Math.sin(f * 0.15 + i) * 8} fontFamily="Gloock" fontSize={110 * k} fill={i === 1 ? UK.ver : sumi}>?</text>;
              }) : null}
              {shot === "A" ? <g transform={`translate(420 980) rotate(-8)`} opacity={ramp(f, 30, 36)}><path d="M-50,0 Q-30,30 0,10 Q30,30 50,0" fill="none" stroke={sumi} strokeWidth={4} /></g> : null}
            </g>
          );
        })() : null}
        {shot === "B" || shot === "C" || shot === "D" ? (() => {
          const k = ramp(f, B0, D0 + 40);
          const panX = lerp(0, -160, eio(k));
          const z = shot === "B" ? lerp(1.45, 1.0, eio(ramp(f, B0, B0 + 50))) : lerp(1.0, 1.06, ramp(f, C0, E0));
          const bankFade = eio(ramp(f, cBanks, cBanks + 22));
          return (
            <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
              <rect x={-200} y={-100} width={1480} height={1300} fill="url(#uk-sky)" />
              <circle cx={820 + panX * 0.2} cy={360} r={110} fill={UK.ver} />
              <g transform={`translate(${panX * 0.3} 0)`}>
                <Mountain x={300} y={900} w={760} h={420} />
              </g>
              {UK_MIST.map((d, i) => <g key={i} transform={`translate(${((f * (i % 2 ? -0.6 : 0.6)) % 200) + panX * 0.4} ${[160, 220, 380, 420][i]})`} opacity={0.9}><path d={d} fill={UK.cream} stroke={sumi} strokeWidth={2.5} /></g>)}
              <g transform={`translate(${panX} 0)`}>
                <Tower x={-40} y={1180} w={200} h={620} c={UK.sage} seed={1} />
                <Tower x={180} y={1180} w={170} h={760} c={UK.indigo} seed={2} />
                <Pagoda x={470} y={1180} s={1.1} />
                {/* the bank: columns + sign fade into a plain building */}
                <g>
                  <rect x={640} y={720} width={340} height={460} fill={lerp(0, 1, bankFade) > 0.5 ? UK.tan : UK.cream} {...ink} />
                  <g opacity={1 - bankFade}>
                    <path d="M620,720 L810,600 L1000,720 Z" fill={UK.cream} {...ink} />
                    {[680, 760, 840, 920].map((x) => <rect key={x} x={x} y={760} width={34} height={400} fill={UK.cream} {...ink} strokeWidth={3} />)}
                    <rect x={700} y={650} width={220} height={56} fill={UK.indigo} {...ink} />
                    <text x={810} y={692} textAnchor="middle" fontFamily="Gloock" fontSize={40} fill={UK.cream} letterSpacing={6}>BANK</text>
                  </g>
                  <g opacity={bankFade}>
                    {[0, 1, 2, 3].map((i) => <rect key={i} x={670 + (i % 2) * 160} y={770 + Math.floor(i / 2) * 170} width={120} height={110} fill={UK.cream} {...ink} strokeWidth={3} />)}
                    <path d="M800,1180 v-120 h80 v120" fill={UK.sumi} />
                  </g>
                  {petalsAt(cBanks + 4, 810, 680, 14, 3)}
                </g>
                <Tower x={1000} y={1180} w={200} h={540} c={UK.ver} seed={3} />
              </g>
              {/* street */}
              <rect x={-200} y={1180} width={1480} height={800} fill={UK.iron} />
              <path d="M-200,1180 H1280" stroke={sumi} strokeWidth={8} />
              {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={((i * 260 - f * 3) % 1560 + 1560) % 1560 - 240} y={1250} width={120} height={14} fill={UK.cream} />)}
              <rect x={-200} y={1560} width={1480} height={500} fill="url(#uk-sei)" />
              <rect x={-200} y={1540} width={1480} height={30} fill={UK.tan} {...ink} />
              {/* morning commuters */}
              {[0, 1, 2, 3].map((i) => {
                const x = ((i * 330 + f * (i % 2 ? 2.2 : -2.0)) % 1400 + 1400) % 1400 - 160;
                return <Person key={i} x={x} y={1190} s={0.55} flip={i % 2 === 1} robe={[UK.rose, UK.sage, UK.ochre, UK.indigo][i]} outfit={i % 2 ? "modern" : "coat"} hair={i === 2 ? "long" : "short"} walk={f * 0.25 + i} face="calm" />;
              })}
              {/* Kai in the street (shot D shrug) */}
              {shot !== "B" ? <Kai x={540} y={1200} s={shot === "D" ? 1.25 : 0.8} face={shot === "D" ? "think" : "shock"}
                armL={shot === "D" ? 80 + Math.sin(f * 0.2) * 6 : 20} armR={shot === "D" ? 80 + Math.sin(f * 0.2) * 6 : 20} /> : null}
              {shot === "D" ? <text x={540} y={760 + Math.sin(f * 0.1) * 10} textAnchor="middle" fontFamily="Gloock" fontSize={260 * pop(f - D0 - 4, 16)} fill={UK.ver} stroke={sumi} strokeWidth={6}>?</text> : null}
            </g>
          );
        })() : null}
        {/* wallet close-up + money vanishing (inset over the city) */}
        {shot === "C" ? (() => {
          const k = pop(f - C0, 14);
          const open = eio(ramp(f, cCash - 6, cCash + 6));
          const vanish = (t0: number) => eio(ramp(f, t0, t0 + 14));
          return (
            <g transform={`translate(540 760) scale(${k}) translate(-540 -760)`}>
              <rect x={160} y={480} width={760} height={560} rx={20} fill={UK.cream} {...ink} strokeWidth={6} />
              <rect x={176} y={496} width={728} height={528} rx={14} fill="none" stroke={UK.ver} strokeWidth={4} />
              {/* wallet opening: empty */}
              <g transform="translate(540 820)">
                <path d={`M-150,-80 h300 v160 h-300 Z`} fill="#6b4a2a" {...ink} />
                <path d={`M-150,-80 L0,${-80 - open * 90} L150,-80`} fill="#8a5e32" {...ink} />
                <path d="M-130,-60 h260 v120 h-260 Z" fill="#3a2a1a" opacity={open} />
                {open > 0.6 ? <g transform={`translate(${Math.sin(f * 0.3) * 30} ${-90 - (f - cCash) * 3})`}><path d="M0,0 q-20,-20 -30,0 q10,14 30,0 q20,-20 30,0 q-10,14 -30,0" fill={UK.iron} {...ink} strokeWidth={2.4} /></g> : null}
              </g>
              {/* coins, notes, cards, tap-to-pay — each dissolves into petals on its word */}
              <g opacity={1 - vanish(cCash)}><Coin x={270} y={590} rot={f * 2} /><Coin x={330} y={640} r={24} rot={-f * 2} /><Note x={800} y={600} rot={8} /></g>
              {petalsAt(cCash, 300, 610, 10, 5)}{petalsAt(cCash, 800, 600, 8, 6)}
              <g opacity={1 - vanish(cCards)}><Card x={300} y={940} rot={-10} /><Tap x={800} y={940} k={1.3} /></g>
              {petalsAt(cCards, 300, 940, 10, 7)}{petalsAt(cCards, 800, 940, 8, 8)}
              <text x={540} y={560} textAnchor="middle" fontFamily="Gloock" fontSize={44} fill={UK.ver} letterSpacing={4}>{f < cBanks ? "NO CASH" : f < cCards ? "NO BANKS" : f < cPrice ? "NO CARDS" : "NO PRICES"}</text>
              {/* price tag flies off */}
              {f >= cPrice - 6 ? <g transform={`translate(${540 + (f - cPrice) * 14} ${980 - (f - cPrice) * 16}) rotate(${(f - cPrice) * 12})`} opacity={1 - ramp(f, cPrice + 10, cPrice + 24)}>
                <path d="M-40,-24 h80 l20,24 l-20,24 h-80 Z" fill={UK.cream} {...ink} />
                <text x={6} y={12} textAnchor="middle" fontFamily="Gloock" fontSize={30} fill={UK.ver}>¥120</text>
              </g> : null}
            </g>
          );
        })() : null}
        <UkiPrint />
      </svg>
      <Title text="WHAT IF MONEY NEVER EXISTED?" f={f} from={4} to={cNo - 8} look="uki" y={190} size={76} />
      <Title text="HOW WOULD YOU GET ANYTHING?" f={f} from={cSo + 2} to={E0 - 4} look="uki" y={200} size={70} />
      <Title text="BREAKFAST?!" f={f} from={cBreak - 2} to={dur - 10} look="uki" y={200} size={100} />
      <LightCut f={f} dur={dur} inF={0} outF={12} color={UK.cream} />
    </AbsoluteFill>
  );
};
