import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HERO_BALANCE, money, outCubic, ramp, rnd, shotAt } from "../film/common";
import { HC, HT, HudFrame, HudPanel, Balance, Glitch } from "../film/hud";
import { NR, NewsFrame, Headline, NewsPerson, NewsWipe, Skyline } from "../film/news";
import { EG, EngraveFrame, Banknote, rosette } from "../film/engrave";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

// --- local sepia props ---
const Factory: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-220,0 V-150 L-140,-200 V-150 L-60,-200 V-150 L20,-200 V-150 H220 V0 Z" fill={NR.mid} stroke={NR.black} strokeWidth={6} />
    <rect x={130} y={-330} width={50} height={190} fill={NR.dark} stroke={NR.black} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => {
      const u = ((t * 0.02 + i * 0.25) % 1);
      return <circle key={i} cx={155 + u * 60} cy={-350 - u * 260} r={26 + u * 40} fill={NR.light} opacity={0.7 * (1 - u)} />;
    })}
    {[-180, -100, -20, 60].map((wx) => <rect key={wx} x={wx} y={-110} width={50} height={40} fill="#efe2b8" stroke={NR.black} strokeWidth={4} />)}
  </g>
);
const Truck: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-160} width={260} height={150} fill={NR.light} stroke={NR.black} strokeWidth={6} />
    <path d="M60,-120 H130 L180,-60 V-10 H60 Z" fill={NR.stone} stroke={NR.black} strokeWidth={6} />
    <circle cx={-130} cy={0} r={34} fill={NR.black} /><circle cx={120} cy={0} r={34} fill={NR.black} />
  </g>
);
const Shop: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-170} y={-240} width={340} height={240} fill={NR.stone} stroke={NR.black} strokeWidth={6} />
    <path d="M-190,-240 H190 L170,-190 H-170 Z" fill={NR.dark} stroke={NR.black} strokeWidth={5} />
    <text y={-204} textAnchor="middle" fontFamily="Anton" fontSize={34} fill={NR.cream}>OPEN</text>
    <rect x={-140} y={-170} width={180} height={140} fill={NR.light} stroke={NR.black} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-130 + (i % 4) * 42} y={-160 + Math.floor(i / 4) * 64} width={32} height={50} fill={[NR.mid, NR.dark, NR.stone, NR.ink][i % 4]} />)}
    <rect x={60} y={-150} width={80} height={150} fill={NR.dark} stroke={NR.black} strokeWidth={5} />
  </g>
);
// a vintage broadcast set with the bulletin card
const TVSet: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={140} y={560} width={800} height={640} rx={40} fill={NR.mid} stroke={NR.black} strokeWidth={10} />
    <rect x={190} y={610} width={560} height={460} rx={30} fill="#d8d0c0" stroke={NR.black} strokeWidth={8} />
    {Array.from({ length: 23 }, (_, i) => <rect key={i} x={190} y={610 + i * 20} width={560} height={6} fill={NR.black} opacity={0.08 + rnd(i + Math.floor(f / 2)) * 0.08} />)}
    <text x={470} y={790} textAnchor="middle" fontFamily="Archivo Black" fontSize={66} fill={NR.ink}>SPECIAL</text>
    <text x={470} y={880} textAnchor="middle" fontFamily="Archivo Black" fontSize={66} fill={NR.ink}>BULLETIN</text>
    <circle cx={470} cy={960} r={14} fill={NR.ink} opacity={Math.floor(f / 8) % 2 ? 1 : 0.2} />
    <circle cx={845} cy={720} r={36} fill={NR.dark} stroke={NR.black} strokeWidth={6} />
    <circle cx={845} cy={830} r={36} fill={NR.dark} stroke={NR.black} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={800} y={900 + i * 26} width={90} height={10} fill={NR.black} />)}
    <path d="M400,560 L330,440 M680,560 L750,440" stroke={NR.black} strokeWidth={10} />
    <rect x={300} y={1200} width={60} height={60} fill={NR.black} /><rect x={720} y={1200} width={60} height={60} fill={NR.black} />
  </g>
);
// experts at a round table under a chalkboard
const Experts: React.FC<{ f: number; age: number }> = ({ f, age }) => (
  <g>
    <rect x={190} y={330} width={700} height={330} fill="#2a2a24" stroke={NR.black} strokeWidth={14} />
    <text x={540} y={450} textAnchor="middle" fontFamily="Archivo Black" fontSize={58} fill={NR.cream} opacity={0.9}>POSSIBLE RESET?</text>
    <path d={`M300,520 L${300 + Math.min(1, age / 30) * 480},520`} stroke={NR.cream} strokeWidth={6} />
    <text x={540} y={610} textAnchor="middle" fontFamily="Anton" fontSize={44} fill={NR.light}>OLD SYSTEM → NEW SYSTEM ?</text>
    {[{ x: 190, s: 0.82 }, { x: 370, s: 0.78 }, { x: 710, s: 0.78 }, { x: 890, s: 0.82 }].map((p, i) => (
      <NewsPerson key={i} x={p.x} y={1180} s={p.s} armUp={Math.floor((f + i * 17) / 24) % 3 === 0} seed={i + 2} coat hat={i === 3} />
    ))}
    <ellipse cx={540} cy={1060} rx={470} ry={90} fill={NR.stone} stroke={NR.black} strokeWidth={8} />
    <path d="M140,1060 V1160 M940,1060 V1160" stroke={NR.black} strokeWidth={14} />
    {[360, 540, 720].map((x, i) => <rect key={i} x={x - 50} y={1030} width={100} height={30} fill={NR.paper} stroke={NR.black} strokeWidth={4} transform={`rotate(${(i - 1) * 8} ${x} 1045)`} />)}
  </g>
);

export const S7Final: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S7");
  const cFinal = c(30, 3), cGov = c(31, 0), cInst = c(31, 3), cRedesign = c(31, 7);
  const cYour = c(32, 0), cUnt = c(32, 4);
  const cBut = c(33, 0), cActually = c(33, 4), cBuy = c(33, 5), cNew = c(33, 11);

  const SHOTS = [
    { a: 0, k: "recover" }, { a: cFinal + 6, k: "bulletin" }, { a: cInst - 4, k: "experts" },
    { a: cRedesign - 4, k: "engrave" }, { a: cYour - 4, k: "balance" }, { a: cNew - 16, k: "question" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode = null;

  if (shot.k === "recover") {
    view = (
      <NewsFrame f={f} age={age} sc={1.0} cy={900} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#2e2720" />
          <Skyline y={760} lit={0.7} seed={12} tone="#3a322a" night={false} />
          <rect x={-300} y={760} width={1700} height={900} fill="#2a241e" />
          <Factory x={290} y={1000} t={f} />
          <Shop x={800} y={1000} />
          <rect x={-300} y={1000} width={1700} height={40} fill={NR.dark} />
          <Truck x={1250 - age * 12} y={1150} s={0.75} />
          {[0, 1, 2].map((i) => <NewsPerson key={i} x={120 + i * 110 + ((age * 2) % 60)} y={1270} s={0.55} seed={i + 4} />)}
          <rect x={-300} y={-300} width={1700} height={2000} fill="#e8b45a" opacity={0.18} style={{ mixBlendMode: "screen" }} />
        </g>
      } hero={<Hero x={860} y={1280} s={0.6} mood={f > cFinal ? "confused" : "proud"} phone="R" t={f} />}
        over={<Headline age={age} text="THE WORLD IS RECOVERING" y={400} size={84} delay={2} />} />
    );
  } else if (shot.k === "bulletin") {
    const z = 1 + outCubic(ramp(age, 0, 40)) * 0.08;
    view = (
      <NewsFrame f={f} age={age} sc={z} cy={880} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={2200} fill="#3e3a36" />
          <TVSet f={f} />
        </g>
      } over={<g>
        <Headline age={age} text="GLOBAL CURRENCY SYSTEM" y={300} size={96} delay={10} />
        <Headline age={age} text="UNDER REVIEW" y={440} size={110} delay={16} tilt={-2} fill={NR.cream} ink={NR.black} />
      </g>} />
    );
  } else if (shot.k === "experts") {
    view = (
      <NewsFrame f={f} age={age} sc={1.02} cy={860} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={2200} fill="#3a352f" />
          <Experts f={f} age={age} />
        </g>
      } />
    );
  } else if (shot.k === "engrave") {
    // a fictional banknote's design is taken apart and re-engraved
    const split = outCubic(ramp(age, 4, 24));
    const redraw = ramp(age, 22, 56);
    const ros = rosette(540, 1060, 150, 34, 10 + Math.floor(redraw * 6), 8, 360, age * 0.04);
    view = (
      <EngraveFrame f={f} spin={age * 0.3}>
        <g transform={`translate(540 ${600 - split * 60}) rotate(${-split * 6}) scale(0.95)`}>
          <g opacity={1 - redraw * 0.7}><Banknote value="100" fade={split * 0.5} serial="WW 000427 A" /></g>
        </g>
        <path d={ros} fill="none" stroke={EG.gold} strokeWidth={1.5} strokeDasharray="4000" strokeDashoffset={4000 * (1 - redraw)} opacity={0.95} />
        <circle cx={540} cy={1060} r={104} fill={EG.bg} stroke={EG.goldL} strokeWidth={3} opacity={redraw} />
        <text x={540} y={1090} textAnchor="middle" fontFamily="Gloock" fontSize={92} fill={EG.goldL} opacity={redraw}>?</text>
        <text x={540} y={250} textAnchor="middle" fontFamily="Gloock" fontSize={66} letterSpacing={6} fill={EG.goldL} opacity={outCubic(ramp(age, 6, 16))}>REDESIGN?</text>
        <text x={540} y={1260} textAnchor="middle" fontFamily="Gloock" fontSize={30} letterSpacing={8} fill={EG.gold} opacity={redraw}>A POSSIBLE NEW MONETARY SYSTEM</text>
      </EngraveFrame>
    );
  } else if (shot.k === "balance") {
    // the number stays the same… but what does it buy?
    const unk = f >= cBuy - 4;
    const flick = unk && Math.floor(f / 3) % 4 === 0;
    const bars = unk ? (flick ? 0.2 + rnd(f) * 0.8 : 0) : 0.82;
    view = (
      <HudFrame f={f} red={unk ? 0.5 : 0} under={
        <Hero x={540} y={1290} s={0.78} mood={f >= cBut ? (f >= cActually ? "worried" : "confused") : "neutral"} phone="R" t={f} look={f >= cBut ? -0.6 : 0} />
      }>
        <HudPanel x={110} y={230} w={860} h={290} title="MY BALANCE" c={HC.cy}>
          <Balance x={540} y={420} value={money(HERO_BALANCE)} s={96} label="AS A NUMBER" sub={f >= cUnt ? "UNTOUCHED ✓" : ""} subC={HC.green} />
        </HudPanel>
        <HudPanel x={110} y={570} w={860} h={210} title="WHAT IT CAN BUY" c={unk ? HC.or : HC.cy}>
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={160 + i * 78} y={640} width={60} height={90} fill={i / 10 < bars ? (unk ? HC.or : HC.cy) : "none"} stroke={unk ? HC.or : HC.dim} strokeWidth={3} />
          ))}
          {unk && !flick ? <HT x={540} y={722} s={110} a="middle" c={HC.or} mono>?</HT> : null}
        </HudPanel>
      </HudFrame>
    );
  } else {
    view = (
      <NewsFrame f={f} age={age} sc={1.0 + age * 0.002} cy={900} dark={0.25} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={2200} fill="#2b2520" />
          <Skyline y={900} lit={0.3} seed={15} tone="#3a322a" />
          <rect x={-300} y={900} width={1700} height={800} fill="#1f1a15" />
        </g>
      } hero={<Hero x={540} y={1270} s={0.9} mood="confused" phone="R" look={Math.sin(age * 0.06)} t={f} />}
        over={<g>
          <Headline age={age} text="WHAT IF MONEY" y={330} size={110} delay={3} />
          <Headline age={age} text="ITSELF CHANGED?" y={480} size={110} delay={9} tilt={-2} fill={NR.cream} ink={NR.black} />
        </g>} />
    );
  }
  return (
    <AbsoluteFill>
      {view}
      {SHOTS.slice(1).map((s) => <NewsWipe key={s.a} f={f} at={s.a} />)}
      <Glitch f={f} k={(f >= cYour - 8 && f < cYour - 2) || (f >= cBuy - 4 && f < cBuy + 2) ? 1 : 0} />
      {/* end-of-scene fade into the finale */}
      <AbsoluteFill style={{ background: "#000", opacity: ramp(f, dur - 8, dur) * 0.6 }} />
    </AbsoluteFill>
  );
};
