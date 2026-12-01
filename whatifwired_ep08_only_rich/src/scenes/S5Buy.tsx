import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HERO_BALANCE, money, outCubic, ramp, rnd, shotAt } from "../film/common";
import { HC, HT, HudFrame, HudPanel, HoloPhone, Gauge, Glitch } from "../film/hud";
import { NR, NewsFrame, Headline, NewsWipe } from "../film/news";
import { SC, StickerFrame, Sticker, WordSticker, BurstSticker, IHouse, IIsland, IFactory, IShop } from "../film/sticker";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

const ink = { stroke: SC.ink, strokeWidth: 9, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ---------- local sticker icons ----------
const ITower: React.FC = () => (
  <g>
    <rect x={-90} y={-220} width={180} height={300} fill={SC.sky} {...ink} />
    <rect x={-60} y={-280} width={120} height={70} fill={SC.mint} {...ink} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-66 + (i % 3) * 48} y={-195 + Math.floor(i / 3) * 62} width={36} height={40} fill={SC.cream} stroke={SC.ink} strokeWidth={5} />)}
    <rect x={-46} y={-266} width={92} height={40} rx={6} fill={SC.yellow} stroke={SC.ink} strokeWidth={5} />
    <text y={-236} textAnchor="middle" fontFamily="Lilita One" fontSize={28} fill={SC.ink}>CO.</text>
  </g>
);
const IStadium: React.FC = () => (
  <g>
    <ellipse cy={20} rx={210} ry={90} fill={SC.grey} {...ink} />
    <ellipse cy={10} rx={150} ry={55} fill={SC.green} {...ink} />
    <path d="M-150,10 H150 M0,-45 V65" stroke="#fff" strokeWidth={5} />
    <circle cy={10} r={20} fill="none" stroke="#fff" strokeWidth={5} />
    {[-160, 160].map((x) => <g key={x}><path d={`M${x},-20 V-150`} stroke={SC.ink} strokeWidth={10} /><rect x={x - 26} y={-180} width={52} height={36} fill={SC.yellow} {...ink} strokeWidth={6} /></g>)}
  </g>
);
const IHandshake: React.FC = () => (
  <g>
    <circle r={110} fill={SC.mint} {...ink} />
    <path d="M-90,10 L-30,-30 L20,-10 L80,-40" stroke={SC.ink} strokeWidth={34} fill="none" strokeLinecap="round" />
    <path d="M-90,10 L-30,-30 L20,-10 L80,-40" stroke={SC.cream} strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M-40,40 L10,0 L70,30" stroke={SC.ink} strokeWidth={34} fill="none" strokeLinecap="round" />
    <path d="M-40,40 L10,0 L70,30" stroke={SC.orange} strokeWidth={20} fill="none" strokeLinecap="round" />
  </g>
);
const Bubble: React.FC<{ children: React.ReactNode; r?: number }> = ({ children, r = 200 }) => (
  <g>
    <ellipse rx={r * 1.15} ry={r} fill="#fff" stroke={SC.ink} strokeWidth={8} />
    {children}
  </g>
);
const RedX: React.FC<{ k: number }> = ({ k }) => (k <= 0 ? null : (
  <g transform={`scale(${outCubic(k)})`}>
    <path d="M-110,-110 L110,110 M110,-110 L-110,110" stroke="#fff" strokeWidth={50} strokeLinecap="round" />
    <path d="M-110,-110 L110,110 M110,-110 L-110,110" stroke={SC.red} strokeWidth={30} strokeLinecap="round" />
  </g>
));

export const S5Buy: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S5");
  const cMore = c(23, 3), cEntire = c(23, 6);
  const cBut = c(24, 0), cTrust = c(24, 6), cBiz = c(24, 8), cGoods = c(24, 11), cAvail = c(24, 13);
  const cIf = c(25, 0), cFin = c(25, 2), cSys = c(25, 3), cFreeze = c(25, 4), cMight = c(25, 9), cHelp = c(25, 11), cImag = c(25, 16);

  const SHOTS = [
    { a: 0, k: "mansion" }, { a: cEntire + 4, k: "dream" }, { a: cBut + 30, k: "works" },
    { a: cIf - 6, k: "bank" }, { a: cMight - 10, k: "question" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode = null;

  if (shot.k === "mansion") {
    const bars = outCubic(ramp(f, cMore, cMore + 16));
    view = (
      <>
        <StickerFrame f={f} bg={SC.teal}>
          <Sticker f={f} t0={0} x={600} y={900} s={1.55}><IHouse c={SC.yellow} /></Sticker>
          <Sticker f={f} t0={4} x={270} y={1250} s={0.95}><Hero x={0} y={0} mood="ecstatic" aL={20} aR={150} t={f} /></Sticker>
        </StickerFrame>
        <HudFrame f={f} bg={false} noFrame>
          <g opacity={outCubic(ramp(f, 2, 10))}>
            <HudPanel x={90} y={190} w={900} h={360} c={HC.cy} fill={0.16} title="BALANCE COMPARISON">
              <HT x={130} y={290} s={34} c={HC.white}>YOU</HT>
              <rect x={330} y={252} width={600 * bars} height={50} fill={HC.cy} opacity={0.85} />
              <HT x={930} y={350} s={40} a="end" c={HC.cy} mono ls={0}>{money(HERO_BALANCE)}</HT>
              <HT x={130} y={440} s={26} c={HC.dim}>COMPANY ACCOUNT</HT>
              <rect x={440} y={410} width={Math.max(4, 14 * bars)} height={40} fill={HC.red} />
              <HT x={930} y={500} s={34} a="end" c={HC.red} mono ls={0}>{money(3.17 * bars + 0.02)}</HT>
            </HudPanel>
            {f > cEntire ? <HT x={540} y={620} s={44} a="middle" c={HC.or} ls={4}>MORE THAN ENTIRE COMPANIES</HT> : null}
          </g>
        </HudFrame>
      </>
    );
  } else if (shot.k === "dream") {
    view = (
      <StickerFrame f={f} bg={SC.purple}>
        {/* imagination: buy a company, a stadium, an island */}
        <Sticker f={f} t0={shot.a + 2} x={300} y={420} rot={-6} s={0.9}><Bubble><g transform="translate(0 70) scale(0.85)"><ITower /></g></Bubble></Sticker>
        <Sticker f={f} t0={shot.a + 9} x={790} y={560} rot={5} s={0.85}><Bubble><g transform="translate(0 30) scale(0.8)"><IStadium /></g></Bubble></Sticker>
        <Sticker f={f} t0={shot.a + 16} x={330} y={870} rot={-3} s={0.85}><Bubble><g transform="translate(0 40) scale(0.85)"><IIsland /></g></Bubble></Sticker>
        <WordSticker f={f} t0={shot.a + 3} x={300} y={240} text="A COMPANY?" fill={SC.yellow} size={62} rot={-6} />
        <WordSticker f={f} t0={shot.a + 10} x={800} y={380} text="A STADIUM?" fill={SC.mint} size={62} rot={5} />
        <WordSticker f={f} t0={shot.a + 17} x={340} y={1100} text="AN ISLAND?" fill={SC.rose} size={62} rot={-3} />
        <Sticker f={f} t0={shot.a} x={800} y={1240} s={0.8}><Hero x={0} y={0} mood="happy" aL={150} aR={30} look={-1} t={f} /></Sticker>
        <WordSticker f={f} t0={cBut} x={540} y={760} text="RICH ON PAPER." fill={SC.orange} size={104} rot={-4} />
      </StickerFrame>
    );
  } else if (shot.k === "works") {
    const items = [
      { t: cTrust, label: "PEOPLE TRUST IT", icon: <IHandshake /> },
      { t: cBiz, label: "BUSINESSES OPERATE", icon: <g transform="scale(0.7)"><IFactory /></g> },
      { t: cGoods, label: "GOODS ARE AVAILABLE", icon: <g transform="scale(0.55)"><IShop /></g> },
    ];
    view = (
      <StickerFrame f={f} bg={SC.blue}>
        <WordSticker f={f} t0={shot.a} x={540} y={250} text="MONEY ONLY WORKS IF…" fill={SC.yellow} size={74} rot={-2} />
        {items.map((it, i) => {
          const y = 470 + i * 290;
          const x = ramp(f, cAvail + 14 + i * 4, cAvail + 20 + i * 4);
          return (
            <g key={i}>
              <Sticker f={f} t0={it.t - 2} x={250} y={y} rot={i % 2 ? 5 : -5} s={0.95}>{it.icon}</Sticker>
              <WordSticker f={f} t0={it.t} x={690} y={y + 14} text={it.label} fill={SC.cream} size={i === 2 ? 58 : 62} rot={i % 2 ? 3 : -3} />
              <g transform={`translate(250 ${y})`}><RedX k={x} /></g>
            </g>
          );
        })}
      </StickerFrame>
    );
  } else if (shot.k === "bank") {
    const declined = f >= cFreeze;
    const trust = 0.85 - 0.7 * ramp(f, cFin, cFreeze + 10);
    const press = f >= cFreeze - 6 && f < cFreeze ? 0.92 : 1;
    view = (
      <>
        <HudFrame f={f} red={declined ? 0.6 + 0.4 * Math.sin(f * 0.6) : ramp(f, cSys, cFreeze) * 0.3}>
          <HT x={540} y={210} s={36} a="middle" c={HC.cy} ls={8}>MY BANK · LIVE STATUS</HT>
          <HudPanel x={90} y={270} w={430} h={150} c={f > cFin ? HC.red : HC.dim} title="MARKETS">
            <HT x={120} y={370} s={50} c={f > cFin ? HC.red : HC.dim}>{f > cFin ? "FROZEN" : "…"}</HT>
          </HudPanel>
          <HudPanel x={560} y={270} w={430} h={150} c={f > cSys ? HC.red : HC.dim} title="SUPPLIERS">
            <HT x={590} y={370} s={50} c={f > cSys ? HC.red : HC.dim}>{f > cSys ? "OFFLINE" : "…"}</HT>
          </HudPanel>
          <Gauge x={260} y={620} r={110} v={trust} c={trust < 0.4 ? HC.red : HC.or} label="TRUST" />
          <HT x={430} y={590} s={28} c={HC.dim}>CONFIDENCE IN</HT>
          <HT x={430} y={640} s={28} c={HC.dim}>THE SYSTEM</HT>
          <HT x={430} y={700} s={44} c={trust < 0.4 ? HC.red : HC.or} mono>{trust < 0.4 ? "FALLING" : "STEADY"}</HT>
          <HoloPhone x={540} y={1010} w={760} h={420} c={declined ? HC.red : HC.cy}>
            <HT x={380} y={90} s={28} a="middle" c={HC.dim} ls={4}>PURCHASE: GROCERIES · DELIVERY</HT>
            <HT x={380} y={170} s={56} a="middle" c={HC.cy} mono ls={0}>{money(120)}</HT>
            <g transform={`translate(380 290) scale(${press})`}>
              <rect x={-200} y={-50} width={400} height={100} rx={20} fill={declined ? HC.red : HC.cy} opacity={0.25} stroke={declined ? HC.red : HC.cy} strokeWidth={4} />
              <HT x={0} y={18} s={declined ? 36 : 50} a="middle" c={declined ? HC.red : HC.white}>{declined ? "TRANSACTION DECLINED" : "BUY"}</HT>
            </g>
          </HoloPhone>
        </HudFrame>
        <Glitch f={f} k={f >= cFreeze && f < cFreeze + 12 ? 1 : f >= cFreeze && rnd(f) > 0.9 ? 0.5 : 0} />
      </>
    );
  } else {
    const grey = ramp(age, 0, 20);
    view = (
      <NewsFrame f={f} age={age} sc={1.02} dark={0.2} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#3a322a" />
          <g transform="translate(560 1080) scale(2.2)" opacity={0.85}>
            <rect x={-150} y={-90} width={300} height={170} fill={NR.mid} stroke={NR.black} strokeWidth={4} />
            <path d="M-180,-80 L0,-200 L180,-80 Z" fill={NR.dark} stroke={NR.black} strokeWidth={4} />
            <rect x={-30} y={0} width={60} height={80} fill={NR.black} />
            {[-110, 50].map((x) => <rect key={x} x={x} y={-60} width={60} height={50} fill={NR.black} />)}
          </g>
          <rect x={-300} y={1250} width={1700} height={500} fill="#1c1712" />
        </g>
      } hero={<Hero x={300} y={1260} s={0.95} mood="worried" phone="R" t={f} look={0.6} />}
        over={<g>
          <g opacity={0.9}>
            <rect x={560} y={600} width={440} height={220} rx={24} fill="#0b2230" opacity={0.7} stroke={grey > 0.5 ? "#6b7880" : HC.cy} strokeWidth={4} />
            <text x={780} y={665} textAnchor="middle" fontFamily="Tektur" fontSize={24} letterSpacing={4} fill="#6b7880">BALANCE</text>
            <text x={780} y={745} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={52} fill={grey > 0.5 ? "#8a959c" : HC.cy}>{money(HERO_BALANCE)}</text>
            <text x={780} y={795} textAnchor="middle" fontFamily="Tektur" fontSize={22} letterSpacing={3} fill={HC.red} opacity={grey}>NOTHING TO BUY</text>
          </g>
          <Headline age={f - cMight} text="BUT CAN YOU ACTUALLY" y={300} size={92} delay={0} />
          <Headline age={f - cHelp} text="BUY ANYTHING?" y={450} size={110} delay={0} tilt={-2} />
        </g>} />
    );
  }
  return (
    <AbsoluteFill>
      {view}
      {SHOTS.slice(1).map((s) => <NewsWipe key={s.a} f={f} at={s.a} />)}
      <Glitch f={f} k={f >= cEntire + 1 && f < cEntire + 6 ? 0.8 : 0} />
      <AbsoluteFill style={{ background: "#000", opacity: f > dur - 6 ? (f - (dur - 6)) / 6 * 0.6 : 0 }} />
    </AbsoluteFill>
  );
};
