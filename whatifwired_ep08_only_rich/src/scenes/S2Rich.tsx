import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HERO_BALANCE, money, outCubic, ramp, rnd, shotAt } from "../film/common";
import { HC, HT, HudFrame, HudPanel, Balance, HoloPhone, Glitch } from "../film/hud";
import { NR, NewsFrame, NewsWipe } from "../film/news";
import { SC, StickerFrame, Sticker, WordSticker, BurstSticker, ICar, IHouse, IWatch, IIsland, ICoin, INote } from "../film/sticker";
import { EG, EngraveFrame, Banknote, EngCoin } from "../film/engrave";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

// a small kitchen/bedroom corner in sepia
const Room: React.FC = () => (
  <g>
    <rect x={-300} y={-300} width={1700} height={1500} fill="#3e3a36" />
    <rect x={120} y={360} width={320} height={300} fill="#8d8780" stroke={NR.black} strokeWidth={8} />
    <path d="M280,360 V660 M120,510 H440" stroke={NR.black} strokeWidth={6} />
    <rect x={640} y={300} width={240} height={150} fill="#5c5144" stroke={NR.black} strokeWidth={6} />
    <circle cx={760} cy={375} r={40} fill="#c9c0b0" stroke={NR.black} strokeWidth={5} />
    <rect x={-300} y={1130} width={1700} height={600} fill="#26211c" />
    <rect x={620} y={900} width={380} height={30} fill="#4a4036" stroke={NR.black} strokeWidth={6} />
    <rect x={650} y={930} width={24} height={200} fill="#4a4036" /><rect x={950} y={930} width={24} height={200} fill="#4a4036" />
    <rect x={700} y={840} width={70} height={60} fill="#c9c0b0" stroke={NR.black} strokeWidth={5} />
  </g>
);

export const S2Rich: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S2");
  const cSavings = c(5, 1), cInv = c(5, 2), cBank = c(5, 4), cStill = c(5, 7);
  const cOther = c(6, 0), cDisappeared = c(6, 5);
  const cLook = c(7, 0), cAgain1 = c(7, 5), cAgain2 = c(7, 7);
  const cReal0 = c(8, 0), cReal = c(8, 1);
  const cYou = c(9, 0), cLux = c(9, 3), cDream = c(9, 5), cAlmost = c(9, 8), cAnything = c(9, 9), cYouve = c(9, 10);

  const SHOTS = [
    { a: 0, k: "engrave" }, { a: cBank - 4, k: "stare" }, { a: cOther - 4, k: "split" },
    { a: cLook - 4, k: "check" }, { a: cReal0 - 4, k: "real" }, { a: cYou - 4, k: "fantasy" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode = null;

  if (shot.k === "stare") {
    // the hero stares up at a giant glowing balance
    const count = Math.min(1, age / 10);
    view = (
      <HudFrame f={f} under={<Hero x={540} y={1260} s={1.05} mood="shocked" phone="R" look={0} t={f} />}>
        <Balance x={540} y={500} value={money(HERO_BALANCE * (0.98 + 0.02 * count))} s={130} label="BANK BALANCE" sub={f >= cStill ? "✓ STILL THERE" : "CHECKING…"} subC={f >= cStill ? HC.green : HC.dim} />
        <circle cx={540} cy={460} r={300 + (age % 20) * 8} fill="none" stroke={HC.cy} strokeWidth={3} opacity={1 - (age % 20) / 20} />
      </HudFrame>
    );
  } else if (shot.k === "engrave") {
    // engraved close-up: savings, investments, bank balance — all still there
    const lab = (t0: number, y: number, txt: string) => {
      const k = outCubic(ramp(f, t0, t0 + 8));
      return k > 0 ? (
        <g opacity={k} transform={`translate(${(1 - k) * -80} 0)`}>
          <rect x={140} y={y - 52} width={800} height={74} fill={EG.bg} stroke={EG.gold} strokeWidth={2.5} />
          <text x={540} y={y} textAnchor="middle" fontFamily="Gloock" fontSize={52} letterSpacing={10} fill={EG.goldL}>{txt}</text>
        </g>
      ) : null;
    };
    const stamp = f >= cInv + 14 ? outCubic(ramp(f, cInv + 14, cInv + 20)) : 0;
    view = (
      <EngraveFrame f={f} zoom={1 + age * 0.0015} spin={age * 0.05}>
        {[0, 1, 2].map((i) => {
          const k = outCubic(ramp(age, i * 5, i * 5 + 12));
          return (
            <g key={i} transform={`translate(540 ${640 + i * 26}) rotate(${-10 + i * 9}) scale(${0.95 * k})`} opacity={k}>
              <Banknote value={["50", "100", "20"][i]} serial={`WW ${String(4271 + i * 113).padStart(6, "0")} A`} />
            </g>
          );
        })}
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${300 + i * 160} ${1060 - (i % 2) * 30}) scale(${outCubic(ramp(age, 10 + i * 4, 20 + i * 4))})`}>
            <EngCoin r={95} rot={age * 1.5 + i * 30} label={["1", "5", "10", "2"][i]} />
          </g>
        ))}
        {lab(cSavings, 300, "SAVINGS")}
        {f >= cInv ? lab(cInv, 1240, "INVESTMENTS") : null}
        {stamp > 0 ? (
          <g transform={`translate(780 900) rotate(-14) scale(${2 - stamp})`} opacity={stamp}>
            <rect x={-230} y={-60} width={460} height={110} rx={12} fill="none" stroke={EG.goldL} strokeWidth={9} />
            <text y={28} textAnchor="middle" fontFamily="Gloock" fontSize={72} letterSpacing={6} fill={EG.goldL}>UNTOUCHED</text>
          </g>
        ) : null}
      </EngraveFrame>
    );
  } else if (shot.k === "split") {
    // split screen: your money stays, everyone else's collapses
    const k = ramp(f, cOther + 10, cDisappeared + 12);
    const others = 52340 * Math.pow(1 - k, 3) + 0.07 * k;
    const vis = (t0: number) => outCubic(ramp(f, t0, t0 + 8));
    view = (
      <HudFrame f={f} red={k * 0.4}>
        <path d="M540,330 V1250" stroke={HC.dim} strokeWidth={3} strokeDasharray="14 10" />
        <HudPanel x={70} y={380} w={440} h={820} c={HC.green} title="YOU">
          <HT x={290} y={560} s={30} a="middle" c={HC.dim}>BALANCE</HT>
          <HT x={290} y={650} s={62} a="middle" c={HC.green} mono ls={0}>{money(HERO_BALANCE, 0)}</HT>
          <rect x={150} y={1150 - 420} width={280} height={420} fill={HC.green} opacity={0.25} stroke={HC.green} strokeWidth={4} />
        </HudPanel>
        <HudPanel x={570} y={380} w={440} h={820} c={k > 0.5 ? HC.red : HC.cy} title="EVERYONE ELSE">
          <HT x={790} y={560} s={30} a="middle" c={HC.dim}>AVG BALANCE</HT>
          <HT x={790} y={650} s={62} a="middle" c={k > 0.5 ? HC.red : HC.cy} mono ls={0}>{money(others, others < 100 ? 2 : 0)}</HT>
          <rect x={650} y={1150 - 420 * (1 - k * 0.98)} width={280} height={420 * (1 - k * 0.98)} fill={k > 0.5 ? HC.red : HC.cy} opacity={0.25} stroke={k > 0.5 ? HC.red : HC.cy} strokeWidth={4} />
        </HudPanel>
        <g opacity={vis(cOther)}><HT x={540} y={230} s={46} a="middle" c={HC.green}>YOUR MONEY: UNTOUCHED.</HT></g>
        <g opacity={vis(cDisappeared)}><HT x={540} y={300} s={46} a="middle" c={HC.red}>EVERYONE ELSE: ALMOST ZERO.</HT></g>
      </HudFrame>
    );
  } else if (shot.k === "check") {
    // checking again... and again: rubbing eyes, re-checking the phone
    const flash = (t0: number) => f >= t0 && f < t0 + 10;
    const rub = (f >= cAgain1 - 4 && f < cAgain1 + 6) || (f >= cAgain2 - 4 && f < cAgain2 + 6);
    view = (
      <>
        <NewsFrame f={f} age={age} sc={1.1} cy={880} world={<Room />}
          hero={<Hero x={440} y={1160} s={1.0} mood={rub ? "confused" : f > cAgain2 ? "shocked" : "worried"} phone={rub ? undefined : "R"} aL={rub ? 165 : 14} aR={rub ? 30 : 14} look={0.6} t={f} />} />
        {flash(cAgain1) || flash(cAgain2) ? (
          <HudFrame f={f} bg={false} noFrame>
            <HoloPhone x={720} y={640} w={460} h={560}>
              <Balance x={230} y={320} value={money(HERO_BALANCE)} s={64} label="STILL THERE" sub="✓ VERIFIED" />
            </HoloPhone>
          </HudFrame>
        ) : null}
      </>
    );
  } else if (shot.k === "real") {
    // IT'S REAL!
    view = (
      <StickerFrame f={f} bg={SC.blue}>
        {Array.from({ length: 10 }, (_, i) => (
          <Sticker key={i} f={f} t0={cReal0 + 2 + i * 2} x={120 + rnd(i * 3) * 840} y={250 + rnd(i * 7) * 900} rot={(rnd(i) - 0.5) * 40} s={0.6}>{i % 2 ? <ICoin r={70} /> : <INote />}</Sticker>
        ))}
        <Sticker f={f} t0={cReal0 - 2} x={540} y={1250}><Hero x={0} y={0} s={1.2} mood="ecstatic" aL={165} aR={165} jump={Math.abs(Math.sin(age * 0.2)) * 60} t={f} /></Sticker>
        <WordSticker f={f} t0={cReal} x={540} y={330} text="IT'S REAL!" fill={SC.yellow} size={150} rot={-6} />
      </StickerFrame>
    );
  } else {
    // the fantasy: luxury car, dream house, watch, island — slapped in around the jumping hero
    view = (
      <StickerFrame f={f} bg="#2b3fd8" zoom={1 + age * 0.0008}>
        <Sticker f={f} t0={cLux} x={270} y={700} rot={-8} s={0.95}><ICar c={SC.red} /></Sticker>
        <WordSticker f={f} t0={cLux + 6} x={270} y={530} text="LUXURY CAR" fill={SC.mint} size={56} rot={-8} />
        <Sticker f={f} t0={cDream} x={810} y={720} rot={6} s={0.85}><IHouse c={SC.mint} /></Sticker>
        <WordSticker f={f} t0={cDream + 6} x={800} y={530} text="DREAM HOUSE" fill={SC.rose} size={52} rot={6} />
        <Sticker f={f} t0={cAlmost} x={170} y={1040} rot={-12} s={0.7}><IWatch /></Sticker>
        <Sticker f={f} t0={cAnything} x={900} y={1080} rot={10} s={0.75}><IIsland /></Sticker>
        <Sticker f={f} t0={cYou - 2} x={540} y={1260}><Hero x={0} y={0} s={0.95} mood="ecstatic" aL={160} aR={160} jump={Math.abs(Math.sin(age * 0.22)) * 50} t={f} /></Sticker>
        <BurstSticker f={f} t0={cYouve} x={540} y={270} text="YOU'RE RICH!" r={180} size={58} fill={SC.pink} rot={-4} />
      </StickerFrame>
    );
  }
  return (
    <AbsoluteFill>
      {view}
      {SHOTS.slice(1).map((s) => <NewsWipe key={s.a} f={f} at={s.a} />)}
      <Glitch f={f} k={(f >= cAgain1 - 2 && f < cAgain1 + 2) || (f >= cAgain2 - 2 && f < cAgain2 + 2) ? 1 : 0} />
      {f > dur - 4 ? <AbsoluteFill style={{ background: NR.paper, opacity: (f - (dur - 4)) / 4 }} /> : null}
    </AbsoluteFill>
  );
};
