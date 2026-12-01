import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HERO_BALANCE, money, outCubic, ramp, rnd, shotAt } from "../film/common";
import { HC, HT, HudFrame, HudPanel, Balance, Glitch } from "../film/hud";
import { NR, NewsFrame, Headline, NewsPerson, NewsWipe, Skyline, SpinPaper } from "../film/news";
import { SC, StickerFrame, Sticker, WordSticker, ICoin, IWallet, IFactory, ITruck, IShop, StickerDefs } from "../film/sticker";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

// --- local sepia drawings for the recovery montage ---
const Hospital: React.FC<{ x: number; y: number; lit: number }> = ({ x, y, lit }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-170} y={-300} width={340} height={300} fill={NR.stone} stroke={NR.black} strokeWidth={6} />
    <rect x={-60} y={-370} width={120} height={80} fill={NR.light} stroke={NR.black} strokeWidth={6} />
    <path d="M-14,-360 h28 v22 h22 v28 h-22 v22 h-28 v-22 h-22 v-28 h22 z" fill={NR.black} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-140 + (i % 3) * 100} y={-260 + Math.floor(i / 3) * 110} width={70} height={60} fill={i / 6 < lit ? "#efe2b8" : NR.black} stroke={NR.black} strokeWidth={4} />)}
    <rect x={-40} y={-90} width={80} height={90} fill={NR.dark} stroke={NR.black} strokeWidth={5} />
  </g>
);
const Farm: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-150,0 V-170 L0,-260 L150,-170 V0 Z" fill={NR.mid} stroke={NR.black} strokeWidth={6} />
    <path d="M-50,0 V-110 H50 V0" fill={NR.dark} stroke={NR.black} strokeWidth={5} />
    <path d="M-50,-110 L50,0 M50,-110 L-50,0" stroke={NR.light} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${170 + i * 28},0 q${Math.sin(t * 0.15 + i) * 8},-50 0,-90`} stroke={NR.light} strokeWidth={6} fill="none" />)}
  </g>
);
const NTruck: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-160} width={260} height={150} fill={NR.light} stroke={NR.black} strokeWidth={6} />
    <text x={-70} y={-70} textAnchor="middle" fontFamily="Anton" fontSize={40} fill={NR.black}>FOOD</text>
    <path d="M60,-120 H130 L180,-60 V-10 H60 Z" fill={NR.stone} stroke={NR.black} strokeWidth={6} />
    <circle cx={-130} cy={0} r={34} fill={NR.black} /><circle cx={-130} cy={0} r={12} fill={NR.stone} />
    <circle cx={120} cy={0} r={34} fill={NR.black} /><circle cx={120} cy={0} r={12} fill={NR.stone} />
  </g>
);

export const S6Needs: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S6");
  const cYour = c(27, 0), cPay = c(27, 4), cRestart = c(27, 6), cDeliver = c(27, 8), cRebuild = c(27, 11);
  const cYou = c(28, 0), cAlive = c(28, 7);
  const cYou2 = c(29, 0), cMost = c(29, 6), cImportant = c(29, 7);

  const SHOTS = [
    { a: 0, k: "crowd" }, { a: cYour - 6, k: "look" }, { a: cPay - 8, k: "flow" },
    { a: cYou - 4, k: "recover" }, { a: cYou2 - 6, k: "paper" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode = null;

  if (shot.k === "crowd") {
    // people gather around YOU, asking for help
    const ring = Array.from({ length: 10 }, (_, i) => {
      const left = i < 5, k = left ? i : i - 5;
      return { x: left ? 70 + k * 85 : 1010 - k * 85, y: 1230 - (k % 2) * 40, s: 0.78 + (k % 3) * 0.06, up: k % 2 === 0 };
    });
    view = (
      <NewsFrame f={f} age={age} sc={1.05} cy={900} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#2b2520" />
          <Skyline y={880} lit={0.15} seed={6} tone="#3a322a" night={false} />
          <rect x={-300} y={880} width={1700} height={800} fill="#26211c" />
          {ring.map((p, i) => <NewsPerson key={i} x={p.x} y={p.y} s={p.s} armUp={p.up && age > 6 + i * 2} seed={i} coat={i % 3 === 0} hat={i === 7} />)}
        </g>
      } hero={<Hero x={540} y={1260} s={0.95} mood={age < 30 ? "worried" : "confused"} look={Math.sin(age * 0.08)} aL={18} aR={18} t={f} />}
        over={<Headline age={age} text="THE WORLD NEEDS HELP." y={420} size={90} delay={6} />} />
    );
  } else if (shot.k === "look") {
    // he looks at his balance… then at the people
    const k = outCubic(ramp(age, 0, 12));
    view = (
      <HudFrame f={f} under={<g>
        <g opacity={0.5}>{Array.from({ length: 7 }, (_, i) => <NewsPerson key={i} x={90 + i * 150} y={1290} s={0.62} armUp={i % 2 === 0} seed={i} />)}</g>
        <Hero x={540} y={1290} s={0.82} mood={age < 20 ? "neutral" : "determined"} phone="R" look={age < 20 ? 0 : -0.8} t={f} />
      </g>}>
        <g opacity={k}>
          <HudPanel x={140} y={260} w={800} h={330} title="MY BALANCE">
            <Balance x={540} y={470} value={money(HERO_BALANCE)} s={96} label="AVAILABLE" sub="WHAT COULD IT DO?" subC={HC.or} />
          </HudPanel>
          <path d={`M540,600 L540,${600 + 100 * k}`} stroke={HC.cy} strokeWidth={4} strokeDasharray="10 10" />
        </g>
      </HudFrame>
    );
  } else if (shot.k === "flow") {
    // his money flows out to restart the economy
    const hx = 540, hy = 1060;
    const T = [
      { t0: cPay, x: 270, y: 470, label: "PAY WORKERS", el: <IWallet /> , fill: SC.yellow },
      { t0: cRestart, x: 810, y: 470, label: "RESTART FACTORIES", el: <IFactory smoke={ramp(f, cRestart + 6, cRestart + 20)} />, fill: SC.mint },
      { t0: cDeliver, x: 270, y: 830, label: "DELIVER FOOD", el: <ITruck />, fill: SC.rose },
      { t0: cRebuild, x: 810, y: 830, label: "REBUILD BUSINESSES", el: <IShop label="OPEN" c={SC.green} />, fill: SC.cream },
    ];
    view = (
      <StickerFrame f={f} bg={SC.blue}>
        {/* glowing money lines with coins travelling along them */}
        {T.map((d, i) => {
          if (f < d.t0) return null;
          const p = ramp(f, d.t0, d.t0 + 10);
          const ex = hx + (d.x - hx) * p, ey = hy - 160 + (d.y + 80 - (hy - 160)) * p;
          return (
            <g key={i}>
              <path d={`M${hx},${hy - 160} L${ex},${ey}`} stroke={SC.yellow} strokeWidth={14} strokeDasharray="4 22" strokeLinecap="round" opacity={0.9} />
              {[0, 1, 2].map((j) => {
                const u = ((f - d.t0) * 0.04 + j / 3) % 1;
                if (p < 1) return null;
                return <g key={j} transform={`translate(${hx + (d.x - hx) * u} ${hy - 160 + (d.y + 80 - (hy - 160)) * u}) scale(0.32)`}><ICoin r={70} /></g>;
              })}
            </g>
          );
        })}
        {T.map((d, i) => (
          <React.Fragment key={i}>
            <Sticker f={f} t0={d.t0} x={d.x} y={d.y} s={0.95} rot={i % 2 ? 5 : -5}>{d.el}</Sticker>
            <WordSticker f={f} t0={d.t0 + 3} x={d.x} y={d.y + 160} text={d.label} fill={d.fill} size={d.label.length > 14 ? 50 : 62} rot={i % 2 ? 3 : -3} />
          </React.Fragment>
        ))}
        <Sticker f={f} t0={shot.a + 2} x={hx} y={hy + 210} s={0.62}><Hero x={0} y={0} mood={f > cDeliver ? "happy" : "determined"} aL={f > cPay ? 130 : 20} aR={f > cPay ? 130 : 20} t={f} /></Sticker>
      </StickerFrame>
    );
  } else if (shot.k === "recover") {
    // the sepia world starts again — hospital, farm, deliveries — with a warm glow creeping in
    const warm = ramp(age, 0, 60);
    view = (
      <NewsFrame f={f} age={age} sc={1.0} cy={900} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#2e2720" />
          <Skyline y={760} lit={0.2 + warm * 0.6} seed={9} tone="#3a322a" night={false} />
          <rect x={-300} y={760} width={1700} height={900} fill="#2a241e" />
          <Hospital x={230} y={1040} lit={warm} />
          <Farm x={720} y={1040} t={f} />
          <rect x={-300} y={1040} width={1700} height={40} fill={NR.dark} />
          <NTruck x={-200 + age * 9} y={1180} s={0.8} />
          <rect x={-300} y={-300} width={1700} height={2000} fill="#e8b45a" opacity={0.22 * warm} style={{ mixBlendMode: "screen" }} />
        </g>
      } hero={<Hero x={880} y={1270} s={0.62} mood="proud" aL={20} aR={20} t={f} />}
        over={<g>
          <Headline age={age} text="YOUR MONEY COULD" y={360} size={92} delay={2} />
          <Headline age={age} text="REBUILD EVERYTHING." y={500} size={92} delay={7} tilt={-2} />
        </g>} />
    );
  } else {
    // front page: the person who helped restart everything
    view = (
      <NewsFrame f={f} age={age} sc={1.0} cy={860} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={2200} fill="#3e3a36" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-300 + i * 160},-300 L${-100 + i * 160},1700`} stroke="#35302b" strokeWidth={30} />)}
        </g>
      } over={<g>
        <SpinPaper age={age} title="THE HELPER" sub="ONE PERSON RESTARTS A CITY" y={690} s={0.98} kicker="THE DAILY WIRE" />
        {age > 16 ? <g transform={`translate(0 ${(1 - outCubic(ramp(age, 16, 26))) * 300})`}>
          <StickerDefs />
          <Sticker f={f} t0={shot.a + 16} x={780} y={1280} s={0.62}><Hero x={0} y={0} mood="proud" aL={f > cImportant ? 150 : 20} aR={20} t={f} /></Sticker>
          <WordSticker f={f} t0={cMost} x={540} y={225} text="MOST IMPORTANT?" fill={SC.yellow} size={70} rot={-6} />
        </g> : null}
      </g>} />
    );
  }
  return (
    <AbsoluteFill>
      {view}
      {SHOTS.slice(1).map((s) => <NewsWipe key={s.a} f={f} at={s.a} />)}
      <Glitch f={f} k={f >= cYour - 8 && f < cYour - 2 ? 1 : 0} />
    </AbsoluteFill>
  );
};
