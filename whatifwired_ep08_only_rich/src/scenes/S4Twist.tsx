import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { outCubic, ramp, rnd, shotAt } from "../film/common";
import { NR, NewsFrame, Headline, NewsPerson, NewsWipe, Skyline, SpinPaper } from "../film/news";
import { SC, StickerFrame, StickerDefs, Sticker, WordSticker, IFactory, ITruck, IShop, IWheat } from "../film/sticker";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

const bk = { stroke: NR.black, strokeWidth: 6, strokeLinejoin: "round" as const };

// ---------- sepia props ----------
const Factory: React.FC<{ smoke: number; gate: number; f: number }> = ({ smoke, gate, f }) => (
  <g>
    <path d="M60,1100 V700 L230,600 V700 L400,600 V700 L570,600 V700 H980 V1100 Z" fill={NR.mid} {...bk} />
    <rect x={760} y={380} width={90} height={330} fill={NR.dark} {...bk} />
    <rect x={880} y={460} width={70} height={250} fill={NR.dark} {...bk} />
    {[120, 290, 460, 640].map((x) => <rect key={x} x={x} y={760} width={110} height={90} fill={smoke > 0.3 ? "#efe2b8" : NR.black} opacity={0.8} {...bk} />)}
    {smoke > 0.02 ? [0, 1, 2, 3].map((i) => {
      const k = ((f * 0.02 + i * 0.25) % 1);
      return <circle key={i} cx={805 + Math.sin(f * 0.05 + i) * 20 + k * 60} cy={360 - k * 300} r={40 + k * 60} fill={NR.light} opacity={smoke * (1 - k) * 0.8} />;
    }) : null}
    {/* gates sliding shut */}
    <rect x={-40} y={980} width={1160} height={14} fill={NR.black} />
    {[0, 1].map((s) => {
      const x = s ? 540 + (1 - gate) * 420 : 540 - (1 - gate) * 420 - 420;
      return <g key={s}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={x + i * 54} y={990} width={14} height={260} fill={NR.black} />)}<rect x={x} y={1000} width={420} height={14} fill={NR.black} /><rect x={x} y={1160} width={420} height={14} fill={NR.black} /></g>;
    })}
  </g>
);

const FuelPump: React.FC = () => (
  <g>
    <rect x={720} y={760} width={170} height={400} rx={14} fill={NR.mid} {...bk} />
    <rect x={745} y={800} width={120} height={90} fill={NR.cream} {...bk} />
    <text x={805} y={865} textAnchor="middle" fontFamily="Anton" fontSize={58} fill={NR.ink}>$$$$</text>
    <path d="M890,860 H930 V1080 Q930,1110 900,1110" fill="none" stroke={NR.black} strokeWidth={12} />
    <rect x={690} y={700} width={240} height={60} fill={NR.dark} {...bk} />
    <text x={810} y={742} textAnchor="middle" fontFamily="Anton" fontSize={36} fill={NR.cream} letterSpacing={2}>FUEL</text>
  </g>
);

const Truck: React.FC<{ run: number; f: number }> = ({ run, f }) => {
  const shake = run > 0 ? Math.sin(f * 2.4) * 2 * run : 0;
  return (
    <g transform={`translate(0 ${shake})`}>
      <rect x={60} y={760} width={420} height={300} fill={NR.light} {...bk} />
      <text x={270} y={930} textAnchor="middle" fontFamily="Anton" fontSize={58} fill={NR.mid}>FREIGHT</text>
      <path d="M480,820 H580 L660,920 V1060 H480 Z" fill={NR.mid} {...bk} />
      <path d="M500,840 H570 L630,915 H500 Z" fill={NR.stone} {...bk} />
      {[150, 400, 580].map((x) => <g key={x}><circle cx={x} cy={1070} r={52} fill={NR.black} /><circle cx={x} cy={1070} r={22} fill={NR.stone} /></g>)}
      {run > 0.05 ? [0, 1, 2].map((i) => {
        const k = (f * 0.06 + i / 3) % 1;
        return <circle key={i} cx={40 - k * 90} cy={1040 - k * 40} r={16 + k * 26} fill={NR.stone} opacity={run * (1 - k) * 0.7} />;
      }) : null}
    </g>
  );
};

const ClosedBuilding: React.FC<{ notice: number }> = ({ notice }) => (
  <g>
    <rect x={100} y={420} width={880} height={700} fill={NR.mid} {...bk} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={150 + (i % 4) * 205} y={470 + Math.floor(i / 4) * 140} width={160} height={100} fill={NR.black} opacity={0.75} {...bk} />)}
    <rect x={400} y={900} width={280} height={220} fill={NR.dark} {...bk} />
    <path d="M400,900 L680,1120 M680,900 L400,1120" stroke={NR.stone} strokeWidth={14} />
    {notice > 0 ? (
      <g transform={`translate(540 860) rotate(${-4 + (1 - notice) * 30}) scale(${notice})`}>
        <rect x={-150} y={-70} width={300} height={140} fill={NR.paper} stroke={NR.black} strokeWidth={5} />
        <text y={-8} textAnchor="middle" fontFamily="Archivo Black" fontSize={52} fill={NR.ink}>RENT DUE</text>
        <rect x={-110} y={22} width={220} height={8} fill={NR.ink} opacity={0.5} /><rect x={-110} y={42} width={160} height={8} fill={NR.ink} opacity={0.5} />
      </g>
    ) : null}
  </g>
);

const WheatField: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={1100} fill="#6b5e4c" />
    <circle cx={820} cy={420} r={90} fill={NR.cream} opacity={0.5} />
    <rect x={-300} y={800} width={1700} height={800} fill="#3a322a" />
    {Array.from({ length: 46 }, (_, i) => {
      const x = -40 + (i % 23) * 52 + (i > 22 ? 26 : 0), y = i > 22 ? 1060 : 930;
      const sw = Math.sin(f * 0.05 + i * 0.6) * 8;
      return (
        <g key={i}>
          <path d={`M${x},${y + 160} Q${x + sw},${y + 60} ${x + sw * 2},${y}`} stroke={NR.light} strokeWidth={5} fill="none" />
          <ellipse cx={x + sw * 2} cy={y - 18} rx={10} ry={26} fill={NR.light} stroke={NR.black} strokeWidth={3} />
        </g>
      );
    })}
    {/* crates of unsold crops */}
    {[0, 1, 2].map((i) => <g key={i}><rect x={620 + i * 120} y={1080} width={110} height={90} fill={NR.mid} {...bk} /><path d={`M${620 + i * 120},1110 H${730 + i * 120} M${620 + i * 120},1140 H${730 + i * 120}`} stroke={NR.black} strokeWidth={4} /></g>)}
    <g transform="translate(860 1040) rotate(-6)"><rect x={-90} y={-40} width={180} height={70} fill={NR.paper} stroke={NR.black} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily="Anton" fontSize={40} fill={NR.ink}>NO BUYERS</text></g>
  </g>
);

const ShopInterior: React.FC = () => (
  <g>
    <rect x={-300} y={-300} width={1700} height={1500} fill="#3e3a36" />
    {[420, 600, 780].map((y) => <g key={y}><rect x={40} y={y} width={1000} height={20} fill={NR.dark} {...bk} />{y === 600 ? <rect x={860} y={y - 60} width={60} height={60} fill={NR.stone} {...bk} /> : null}</g>)}
    <rect x={-300} y={1080} width={1700} height={600} fill="#26211c" />
    <rect x={620} y={900} width={420} height={190} fill={NR.mid} {...bk} />
  </g>
);

// links of the supply chain (sticker). broken[i] 0..1 separates link i
const Chain: React.FC<{ f: number; t0: number; br: number[] }> = ({ f, t0, br }) => {
  const nodes = [
    { y: 420, label: "FARM", icon: <g transform="scale(0.8)"><IWheat /></g> },
    { y: 680, label: "FACTORY", icon: <g transform="scale(0.62)"><IFactory smoke={1 - br[1]} /></g> },
    { y: 940, label: "TRUCK", icon: <g transform="scale(0.62)"><ITruck /></g> },
    { y: 1200, label: "SHOP", icon: <g transform="scale(0.5)"><IShop empty={br[2] > 0.5} /></g> },
  ];
  return (
    <g>
      {nodes.slice(0, 3).map((n, i) => {
        const k = br[i];
        return (
          <g key={i}>
            <path d={`M540,${n.y + 70} V${n.y + 115 - k * 25}`} stroke="#fff" strokeWidth={26} strokeLinecap="round" />
            <path d={`M540,${n.y + 70} V${n.y + 115 - k * 25}`} stroke={SC.ink} strokeWidth={12} strokeLinecap="round" />
            <path d={`M540,${n.y + 145 + k * 25} V${n.y + 190}`} stroke="#fff" strokeWidth={26} strokeLinecap="round" />
            <path d={`M540,${n.y + 145 + k * 25} V${n.y + 190}`} stroke={SC.ink} strokeWidth={12} strokeLinecap="round" />
            {k > 0.2 ? <g transform={`translate(540 ${n.y + 130}) scale(${Math.min(1, k * 1.5)})`}><path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="#fff" strokeWidth={30} strokeLinecap="round" /><path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke={SC.red} strokeWidth={16} strokeLinecap="round" /></g> : null}
          </g>
        );
      })}
      {nodes.map((n, i) => (
        <Sticker key={i} f={f} t0={t0 + i * 3} x={i % 2 ? 640 : 440} y={n.y} rot={i % 2 ? 4 : -4}>
          <g>{n.icon}<g transform={`translate(${i % 2 ? -260 : 270} 10)`}><rect x={-120} y={-38} width={240} height={76} rx={16} fill={SC.yellow} stroke={SC.ink} strokeWidth={7} /><text y={18} textAnchor="middle" fontFamily="Lilita One" fontSize={50} fill={SC.ink}>{n.label}</text></g></g>
        </Sticker>
      ))}
    </g>
  );
};

export const S4Twist: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S4");
  const cStop = c(16, 1), cProd = c(16, 2);
  const cDrivers = c(17, 0), cFuel = c(17, 3);
  const cWorkers = c(18, 0), cCannot = c(18, 1), cRent = c(18, 3);
  const cFarmers = c(19, 0), cSupplies = c(19, 4);
  const cAnd = c(20, 0), cSudden = c(20, 1), cYour = c(20, 2), cMuch = c(20, 7);
  const cIts = c(21, 0), cBreak = c(21, 7);
  const cAnd2 = c(22, 0), cWorse = c(22, 6);

  const SHOTS = [
    { a: 0, k: "factory" }, { a: cDrivers - 4, k: "truck" }, { a: cWorkers - 4, k: "workers" }, { a: cFarmers - 4, k: "farm" },
    { a: cAnd - 3, k: "chain" }, { a: c(20, 4) - 2, k: "offer" }, { a: cIts - 4, k: "paper" }, { a: cAnd2 - 6, k: "face" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode = null;

  if (shot.k === "factory") {
    view = (
      <NewsFrame f={f} age={age} sc={1.0} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#4a443c" />
          <Factory smoke={1 - ramp(f, cStop, cStop + 20)} gate={outCubic(ramp(f, cStop + 4, cProd + 10))} f={f} />
          <rect x={-300} y={1250} width={1700} height={400} fill="#26211c" />
          {f > cProd ? <g transform={`translate(540 1060) rotate(-8) scale(${outCubic(ramp(f, cProd, cProd + 5))})`}><rect x={-160} y={-55} width={320} height={110} fill={NR.paper} stroke={NR.black} strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily="Archivo Black" fontSize={78} fill={NR.ink}>CLOSED</text></g> : null}
        </g>
      } over={<Headline age={f - cProd} text="NO PRODUCTION." y={330} size={104} delay={0} />} />
    );
  } else if (shot.k === "truck") {
    const run = 1 - ramp(f, cFuel - 4, cFuel + 6);
    view = (
      <NewsFrame f={f} age={age} sc={1.05} cy={900} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#5c5144" />
          <Skyline y={760} lit={0.2} seed={9} tone="#4a4036" night={false} />
          <rect x={-300} y={1120} width={1700} height={600} fill="#26211c" />
          <path d="M-300,1180 H1400" stroke={NR.light} strokeWidth={6} strokeDasharray="60 50" />
          <Truck run={run} f={f} />
          <FuelPump />
          <NewsPerson x={960} y={1210} s={0.72} hat seed={2} />
        </g>
      } over={f > cFuel + 2 ? <g><StickerDefs /><WordSticker f={f} t0={cFuel + 2} x={540} y={420} text="ENGINE OFF" fill={SC.red} size={96} rot={-5} /></g> : null} />
    );
  } else if (shot.k === "workers") {
    view = (
      <NewsFrame f={f} age={age} sc={1.0} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#5c5144" />
          <ClosedBuilding notice={outCubic(ramp(f, cRent - 6, cRent + 2))} />
          <rect x={-300} y={1120} width={1700} height={600} fill="#26211c" />
          {Array.from({ length: 6 }, (_, i) => <NewsPerson key={i} x={110 + i * 170} y={1260 + (i % 2) * 20} s={0.78} hat={i % 3 === 0} coat={i % 2 === 1} seed={i + 3} />)}
        </g>
      } over={<Headline age={f - cCannot} text="NO WORKERS." y={330} size={110} delay={0} />} />
    );
  } else if (shot.k === "farm") {
    view = (
      <NewsFrame f={f} age={age} sc={1.02} world={
        <g>
          <WheatField f={f} />
          <NewsPerson x={300} y={1240} s={0.95} hat seed={1} coat />
        </g>
      } over={<Headline age={f - cSupplies + 4} text="NO SUPPLY." y={330} size={120} delay={0} />} />
    );
  } else if (shot.k === "chain") {
    const br = [0, 1, 2].map((i) => outCubic(ramp(f, cSudden + 2 + i * 5, cSudden + 8 + i * 5)));
    view = (
      <StickerFrame f={f} bg="#3b3a8f">
        <Chain f={f} t0={shot.a} br={br} />
        <WordSticker f={f} t0={cSudden + 14} x={540} y={250} text="CHAIN BROKEN!" fill={SC.red} size={100} rot={-4} />
      </StickerFrame>
    );
  } else if (shot.k === "offer") {
    const fan = outCubic(ramp(age, 0, 12));
    view = (
      <NewsFrame f={f} age={age} sc={1.02} world={
        <g>
          <ShopInterior />
          <NewsPerson x={820} y={1090} s={0.95} armUp={f > cMuch} seed={5} />
          {f > cMuch ? <g transform="translate(560 460) rotate(-10)"><path d="M0,0 L-60,-30" stroke={NR.cream} strokeWidth={10} /><text x={-80} y={-40} fontFamily="Anton" fontSize={60} fill={NR.cream}>SOLD OUT</text></g> : null}
        </g>
      } hero={
        <Hero x={300} y={1250} s={1.05} mood={f > cMuch ? "confused" : "determined"} aR={95} t={f} hold={
          <g transform={`translate(250 -320) rotate(${-10})`}>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`rotate(${(i - 2) * 14 * fan}) translate(0 -40)`}>
                <rect x={-60} y={-90} width={120} height={70} rx={6} fill="#5fbf6a" stroke="#1b1411" strokeWidth={4} />
                <circle cx={0} cy={-55} r={18} fill="#d8f5c9" stroke="#1b1411" strokeWidth={3} />
              </g>
            ))}
          </g>
        } />
      } />
    );
  } else if (shot.k === "paper") {
    view = (
      <NewsFrame f={f} age={age} sc={1.0} dark={0.25} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#3a322a" />
          <Skyline y={1150} lit={0.25 * (1 - ramp(f, cBreak, cBreak + 30))} seed={11} tone="#2b2520" />
        </g>
      } over={<g>
        <SpinPaper age={age} title="SUPPLY CHAINS" sub="STALL AS MONEY VANISHES" y={760} s={1.05} />
        <Headline age={f - cBreak} text="BREAKING DOWN" y={1230} size={100} delay={0} tilt={3} />
      </g>} />
    );
  } else {
    // MID-VIDEO HOOK: close-up of the shocked hero, slow push in, darkness around
    const z = 1 + outCubic(ramp(age, 0, 90)) * 0.35;
    view = (
      <NewsFrame f={f} age={0} sc={z} cy={760} dark={0.55} still={false} world={
        <g>
          <rect x={-600} y={-600} width={2300} height={2400} fill="#1c1712" />
          <circle cx={540} cy={760} r={520} fill={NR.mid} opacity={0.35} />
        </g>
      } hero={<Hero x={540} y={2010} s={3.4} mood="shocked" aL={10} aR={10} t={f} look={Math.sin(f * 0.08) * 0.4} />}
        over={f > cWorse ? <g opacity={outCubic(ramp(f, cWorse, cWorse + 8))}>
          <text x={540} y={330} textAnchor="middle" fontFamily="Anton" fontSize={110} letterSpacing={4} fill={NR.cream}>EVEN WORSE…</text>
        </g> : null} />
    );
  }
  // a pulse of darkness at the hook
  const hookDim = f > cWorse + 10 ? ramp(f, cWorse + 10, dur) * 0.35 : 0;
  return (
    <AbsoluteFill>
      {view}
      {SHOTS.slice(1).map((s) => <NewsWipe key={s.a} f={f} at={s.a} />)}
      <AbsoluteFill style={{ background: "#000", opacity: hookDim + (rnd(f) > 0.97 ? 0.05 : 0) }} />
      <AbsoluteFill style={{ background: "#000", opacity: f > dur - 6 ? (f - (dur - 6)) / 6 : 0 }} />
    </AbsoluteFill>
  );
};
