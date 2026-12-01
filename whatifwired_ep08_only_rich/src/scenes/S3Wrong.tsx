import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HERO_BALANCE, money, outCubic, ramp, rnd, shotAt } from "../film/common";
import { NR, NewsFrame, Headline, NewsPerson, NewsWipe, Skyline, SpinPaper } from "../film/news";
import { SC, StickerDefs, StickerFrame, Sticker, WordSticker, IFactory, ITruck, IShop, IWallet } from "../film/sticker";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

const ink = { stroke: NR.black, strokeWidth: 6 } as const;

// --- sepia scenery ---
const Street: React.FC = () => (
  <g>
    <rect x={-300} y={-300} width={1700} height={1500} fill="#4a4036" />
    <Skyline y={980} lit={0.15} seed={7} tone="#3a322a" night={false} />
    <rect x={-300} y={980} width={1700} height={700} fill="#2b2520" />
    <path d="M-300,1180 H1400" stroke="#8d8780" strokeWidth={8} strokeDasharray="60 40" />
    {/* the hero's front door */}
    <rect x={80} y={640} width={220} height={340} fill="#5c5144" {...ink} />
    <rect x={60} y={620} width={260} height={30} fill="#3a322a" {...ink} />
    <circle cx={270} cy={820} r={10} fill={NR.light} />
  </g>
);

const SportsCar: React.FC = () => (
  <g>
    <path d="M-260,40 L-240,-30 Q-200,-60 -120,-66 L-70,-120 Q-20,-140 80,-136 Q160,-130 200,-70 L250,-56 Q280,-40 280,10 L280,40 Z" fill="#c9c0b0" {...ink} />
    <path d="M-60,-112 L-30,-74 H80 L74,-118 Q10,-124 -60,-112 Z" fill="#4a4036" {...ink} strokeWidth={4} />
    <circle cx={-160} cy={44} r={50} fill={NR.black} /><circle cx={-160} cy={44} r={22} fill="#8d8780" />
    <circle cx={180} cy={44} r={50} fill={NR.black} /><circle cx={180} cy={44} r={22} fill="#8d8780" />
  </g>
);

const Showroom: React.FC<{ shutter: number; sign: number }> = ({ shutter, sign }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={1500} fill="#3a322a" />
    <rect x={40} y={250} width={1000} height={90} fill={NR.dark} {...ink} />
    <text x={540} y={318} textAnchor="middle" fontFamily="Anton" fontSize={64} letterSpacing={10} fill={NR.cream}>MOTOR SHOWROOM</text>
    <rect x={60} y={340} width={960} height={700} fill="#8d8780" {...ink} />
    <rect x={80} y={360} width={920} height={660} fill="#5c5144" />
    <g transform="translate(540 900) scale(1.3)"><SportsCar /></g>
    {/* the shutter rolls down */}
    <rect x={70} y={350} width={940} height={680 * shutter} fill="#4a4036" />
    {Array.from({ length: Math.floor(17 * shutter) }, (_, i) => <path key={i} d={`M70,${350 + i * 40} H1010`} stroke={NR.black} strokeWidth={4} />)}
    <rect x={-300} y={1040} width={1700} height={700} fill="#26211c" />
    {sign > 0 ? (
      <g transform={`translate(540 640) scale(1 ${Math.cos((1 - sign) * Math.PI / 2)})`}>
        <path d="M-120,-170 L0,-240 L120,-170" fill="none" stroke={NR.black} strokeWidth={5} />
        <rect x={-210} y={-170} width={420} height={150} rx={10} fill={NR.cream} {...ink} strokeWidth={8} />
        <text y={-62} textAnchor="middle" fontFamily="Archivo Black" fontSize={90} fill={NR.ink}>CLOSED</text>
      </g>
    ) : null}
  </g>
);

const Restaurant: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={1500} fill="#3e3a36" />
    <rect x={0} y={260} width={1080} height={100} fill={NR.dark} {...ink} />
    <text x={540} y={333} textAnchor="middle" fontFamily="Anton" fontSize={66} letterSpacing={8} fill={NR.cream}>RESTAURANT</text>
    <rect x={40} y={360} width={620} height={560} fill="#5c5144" {...ink} />
    {/* chairs stacked on tables inside the window */}
    {[180, 420].map((x, i) => (
      <g key={i}>
        <rect x={x - 90} y={760} width={180} height={20} fill="#2b2520" />
        <rect x={x - 10} y={780} width={20} height={120} fill="#2b2520" />
        <path d={`M${x - 70},760 V660 H${x - 20} V760 M${x + 20},760 V660 H${x + 70} V760`} stroke="#2b2520" strokeWidth={10} fill="none" />
      </g>
    ))}
    <rect x={100} y={420} width={500} height={110} rx={8} fill={NR.cream} {...ink} />
    <text x={350} y={468} textAnchor="middle" fontFamily="Anton" fontSize={40} fill={NR.ink}>SORRY — NO SUPPLIES</text>
    <text x={350} y={512} textAnchor="middle" fontFamily="Anton" fontSize={32} fill={NR.ink}>KITCHEN CLOSED TODAY</text>
    <rect x={700} y={480} width={240} height={440} fill="#2b2520" {...ink} />
    <rect x={-300} y={920} width={1700} height={800} fill="#26211c" />
    {/* owner in the door, hand up; customers turned away */}
    <NewsPerson x={820} y={1080} s={1.0} armUp seed={2} />
    <NewsPerson x={540} y={1180} s={0.95} seed={5} coat />
    <NewsPerson x={420} y={1200} s={0.9} seed={1} hat />
    {Math.floor(f / 8) % 2 ? <path d="M890,640 l30,-30 M900,680 l40,-10" stroke={NR.cream} strokeWidth={5} /> : null}
  </g>
);

const Supermarket: React.FC = () => (
  <g>
    <rect x={-300} y={-300} width={1700} height={1500} fill="#4a4036" />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-40 + r * 390} y={420 + k * 190} width={360} height={18} fill="#8d8780" {...ink} strokeWidth={4} />)}
        <rect x={-40 + r * 390} y={400} width={14} height={790} fill="#2b2520" />
        {/* a few last items */}
        {rnd(r * 3) > 0.4 ? <rect x={60 + r * 390} y={570} width={40} height={38} fill="#c9c0b0" {...ink} strokeWidth={3} /> : null}
        {rnd(r * 5 + 1) > 0.5 ? <rect x={190 + r * 390} y={950} width={34} height={48} fill="#c9c0b0" {...ink} strokeWidth={3} /> : null}
      </g>
    ))}
    <rect x={-300} y={330} width={1700} height={50} fill={NR.dark} />
    <text x={540} y={367} textAnchor="middle" fontFamily="Anton" fontSize={40} letterSpacing={10} fill={NR.cream}>AISLE 4 · GROCERIES</text>
    <rect x={-300} y={1200} width={1700} height={600} fill="#2b2520" />
  </g>
);

export const S3Wrong: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S3");
  const cStep = c(10, 3);
  const cThe = c(11, 0), cClosed = c(11, 4);
  const cRest = c(12, 0), cStrug = c(12, 2);
  const cShops = c(13, 0), cEmpty = c(13, 2);
  const cWhy = c(14, 0);
  const cBecause = c(15, 0), cMake = c(15, 4), cTrans = c(15, 5), cSell = c(15, 7), cAlso = c(15, 11), cLost = c(15, 12);

  const SHOTS = [
    { a: 0, k: "street" }, { a: cThe - 4, k: "showroom" }, { a: cRest - 4, k: "restaurant" },
    { a: cShops - 4, k: "shelves" }, { a: cWhy - 4, k: "why" }, { a: cBecause - 4, k: "chain" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode = null;

  if (shot.k === "street") {
    const walk = outCubic(ramp(age, 8, 60));
    view = (
      <NewsFrame f={f} age={age} sc={1.0} cy={860} world={<Street />}
        hero={<Hero x={190 + walk * 420} y={1150} s={0.95} mood="happy" aL={12 + Math.sin(f * 0.4) * 14} aR={12 - Math.sin(f * 0.4) * 14} t={f} />}
        over={<Headline age={f - cStep + 6} text="YOU HAVE MONEY." y={430} size={110} delay={0} />} />
    );
  } else if (shot.k === "showroom") {
    const shutter = outCubic(ramp(f, cClosed - 4, cClosed + 8));
    const sign = outCubic(ramp(f, cClosed + 2, cClosed + 10));
    view = (
      <NewsFrame f={f} age={age} sc={1.0} cy={880} world={<g><Showroom shutter={shutter} sign={sign} /><NewsPerson x={880} y={1220} s={1.0} armUp={f > cClosed} seed={3} coat /></g>}
        hero={
          <g>
            <Hero x={330} y={1240} s={0.92} mood={f > cClosed ? "confused" : "proud"} phone="R" look={0.8} t={f} />
            {f < cClosed + 4 ? (
              <g transform="translate(560 640)">
                <rect x={-170} y={-60} width={340} height={110} rx={18} fill="#04151f" stroke="#49e8ff" strokeWidth={5} />
                <text y={18} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={46} fill="#49e8ff">{money(HERO_BALANCE, 0)}</text>
              </g>
            ) : null}
          </g>
        } />
    );
  } else if (shot.k === "restaurant") {
    view = (
      <NewsFrame f={f} age={age} sc={1.0} cy={860} world={<Restaurant f={f} />}
        hero={<Hero x={160} y={1240} s={0.8} mood="worried" look={1} t={f} />}
        over={<g><StickerDefs /><WordSticker f={f} t0={cStrug} x={760} y={1220} text="STRUGGLING" fill={SC.orange} size={78} rot={-6} /></g>} />
    );
  } else if (shot.k === "shelves") {
    view = (
      <NewsFrame f={f} age={age} sc={1.0 + outCubic(ramp(age, 0, 50)) * 0.06} cy={860} world={<Supermarket />}
        hero={<Hero x={540} y={1250} s={0.95} mood="confused" aL={60} aR={60} look={Math.sin(f * 0.08)} t={f} />}
        over={<Headline age={f - cEmpty + 4} text="EMPTY SHELVES." y={240} size={100} delay={0} />} />
    );
  } else if (shot.k === "why") {
    view = (
      <NewsFrame f={f} age={age} sc={1.05} cy={860} still={false} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#2b2520" />
          {Array.from({ length: 7 }, (_, i) => <NewsPerson key={i} x={80 + i * 155} y={1300} s={0.85} seed={i + 2} phone={i % 2 === 0} hat={i === 3} />)}
        </g>
      } dark={0.25}
        over={
          <g>
            <SpinPaper age={age} title="WHY?" sub="WHERE DID THE MONEY GO?" y={760} s={0.95} />
            <Headline age={age - 12} text="BUT WHERE IS" y={260} size={86} delay={0} />
          </g>
        } />
    );
  } else {
    // sticker explainer: the people who make, transport and sell — all lost their money
    const stages = [
      { t0: cMake, y: 460, el: <IFactory smoke={f > cLost ? 0 : 1} />, word: "MAKE", fill: SC.mint },
      { t0: cTrans, y: 780, el: <ITruck />, word: "TRANSPORT", fill: SC.yellow },
      { t0: cSell, y: 1090, el: <IShop label="SHOP" empty={f > cLost} />, word: "SELL", fill: SC.rose },
    ];
    view = (
      <StickerFrame f={f} bg="#1d2f9e">
        <WordSticker f={f} t0={cBecause} x={540} y={185} text="WHERE DID IT GO?" fill={SC.cream} size={80} rot={-2} />
        {stages.map((st, i) => (
          <g key={i}>
            <Sticker f={f} t0={st.t0} x={320} y={st.y} s={1.0} rot={i % 2 ? 4 : -4}>{st.el}</Sticker>
            <WordSticker f={f} t0={st.t0 + 4} x={790} y={st.y - 40} text={st.word} fill={st.fill} size={80} rot={i % 2 ? -5 : 5} />
            {i < 2 && f > stages[i + 1].t0 - 6 ? (
              <path d={`M330,${st.y + 130} V${stages[i + 1].y - 140}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeDasharray="4 26" />
            ) : null}
            <Sticker f={f} t0={cAlso + i * 4} x={730} y={st.y + 80} s={0.5} rot={-8}><IWallet empty /></Sticker>
            {f >= cLost + i * 3 ? (
              <g transform={`translate(900 ${st.y + 60}) rotate(10) scale(${outCubic(ramp(f, cLost + i * 3, cLost + i * 3 + 5))})`}>
                <rect x={-70} y={-42} width={140} height={84} rx={16} fill={SC.red} stroke="#fff" strokeWidth={8} />
                <text y={22} textAnchor="middle" fontFamily="Lilita One" fontSize={60} fill="#fff">$0</text>
              </g>
            ) : null}
          </g>
        ))}
        <rect width={1080} height={1920} fill="#000" opacity={ramp(f, cLost, cLost + 20) * 0.25} />
      </StickerFrame>
    );
  }
  return (
    <AbsoluteFill>
      {view}
      {SHOTS.slice(1).map((s) => <NewsWipe key={s.a} f={f} at={s.a} />)}
      {/* second headline on the WHY shot (separate so it sits under the first) */}
      {shot.k === "why" ? (
        <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}><Headline age={age - 18} text="EVERYONE ELSE'S MONEY?" y={1190} size={80} delay={0} tilt={2} /></svg></AbsoluteFill>
      ) : null}
      {f < 4 ? <AbsoluteFill style={{ background: NR.paper, opacity: 1 - f / 4 }} /> : null}
    </AbsoluteFill>
  );
};
