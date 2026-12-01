import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { outCubic, ramp, shotAt } from "../film/common";
import { SC, StickerFrame, Sticker, WordSticker, BurstSticker, ITruck, IShop, IWheat, IFactory } from "../film/sticker";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

const ink = { stroke: SC.ink, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// a simple sticker person (feet at 0,0, ~300 tall at s=1)
const SPerson: React.FC<{ c?: string; skin?: string; hair?: string; s?: number; mood?: "sad" | "neutral" | "worried"; arm?: number; hat?: boolean }> = ({ c = SC.mint, skin = "#e8b48a", hair = "#3a2414", s = 1, mood = "neutral", arm = 0, hat }) => (
  <g transform={`scale(${s})`}>
    <rect x={-34} y={-110} width={28} height={110} rx={12} fill={SC.ink} />
    <rect x={6} y={-110} width={28} height={110} rx={12} fill={SC.ink} />
    <path d={`M-48,-200 L-64,${-120 - arm}`} stroke={c} strokeWidth={28} strokeLinecap="round" />
    <path d={`M48,-200 L64,${-120 - arm}`} stroke={c} strokeWidth={28} strokeLinecap="round" />
    <rect x={-52} y={-220} width={104} height={120} rx={30} fill={c} {...ink} />
    <circle cy={-262} r={46} fill={skin} {...ink} />
    {hat ? <path d="M-70,-286 H70 L50,-300 Q0,-340 -50,-300 Z" fill={SC.gold} {...ink} /> : <path d="M-46,-270 Q-48,-318 0,-314 Q48,-318 46,-270 Q20,-296 -46,-270 Z" fill={hair} />}
    <circle cx={-16} cy={-262} r={6} fill={SC.ink} /><circle cx={16} cy={-262} r={6} fill={SC.ink} />
    <path d={mood === "sad" ? "M-16,-236 Q0,-248 16,-236" : mood === "worried" ? "M-16,-240 Q-6,-246 4,-240 T16,-242" : "M-14,-240 H14"} fill="none" stroke={SC.ink} strokeWidth={5} strokeLinecap="round" />
  </g>
);

// supermarket shelf unit: rows of products that disappear as `empty` goes 0→1
const Shelves: React.FC<{ empty: number }> = ({ empty }) => {
  const cols = [SC.red, SC.yellow, SC.mint, SC.orange, SC.pink, SC.sky, SC.gold];
  return (
    <g>
      <rect x={-380} y={-460} width={760} height={560} rx={14} fill={SC.cream} {...ink} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={-380} y={-300 + r * 170} width={760} height={18} fill={SC.grey} {...ink} strokeWidth={6} />
          {Array.from({ length: 8 }, (_, i) => {
            const idx = r * 8 + i;
            const order = (idx * 7) % 24 / 24;
            if (empty > order) return null;
            return <rect key={i} x={-350 + i * 88} y={-410 + r * 170} width={66} height={106} rx={10} fill={cols[idx % cols.length]} stroke={SC.ink} strokeWidth={5} />;
          })}
        </g>
      ))}
      <rect x={-140} y={-520} width={280} height={70} rx={14} fill={SC.red} {...ink} />
      <text y={-470} textAnchor="middle" fontFamily="Lilita One" fontSize={44} fill={SC.white}>GROCERIES</text>
    </g>
  );
};

const Arrow: React.FC<{ x1: number; x2: number; y: number; broken?: number }> = ({ x1, x2, y, broken = 0 }) => {
  const m = (x1 + x2) / 2, g = broken * 40;
  return (
    <g>
      <path d={`M${x1},${y} H${m - g}`} stroke={SC.white} strokeWidth={26} strokeLinecap="round" />
      <path d={`M${m + g},${y} H${x2 - 20}`} stroke={SC.white} strokeWidth={26} strokeLinecap="round" />
      <path d={`M${x1},${y} H${m - g}`} stroke={broken > 0.5 ? SC.red : SC.ink} strokeWidth={12} strokeLinecap="round" />
      <path d={`M${m + g},${y} H${x2 - 20}`} stroke={broken > 0.5 ? SC.red : SC.ink} strokeWidth={12} strokeLinecap="round" />
      <path d={`M${x2 - 40},${y - 24} L${x2},${y} L${x2 - 40},${y + 24}`} fill="none" stroke={broken > 0.5 ? SC.red : SC.ink} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

export const S3Food: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S3");
  const cReal = c(5, 3), cDis = c(5, 4);
  const cTrucks = c(6, 0), cGone = c(6, 2), cToo = c(6, 3);
  const cFood = c(7, 0), cSuper = c(7, 4), cFarms = c(7, 5), cMarkets = c(7, 9), cSupply = c(7, 11), cBreak = c(7, 14);
  const SHOTS = [
    { a: 0, k: "disaster" }, { a: cTrucks - 6, k: "trucks" }, { a: cFood - 4, k: "shop" }, { a: cFarms - 6, k: "farm" }, { a: cSupply - 8, k: "chain" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode;

  if (shot.k === "disaster") {
    view = (
      <StickerFrame f={f} bg={SC.blue}>
        <Sticker f={f} t0={2} x={540} y={1260}><Hero x={0} y={0} s={0.98} mood={f > cReal ? "shocked" : "worried"} aL={20} aR={20} t={f} /></Sticker>
        <WordSticker f={f} t0={4} x={540} y={215} text="BUT HERE'S" fill={SC.yellow} size={110} rot={-4} />
        <BurstSticker f={f} t0={cReal - 2} x={540} y={430} text="REAL DISASTER" r={185} size={70} fill={SC.red} rot={-6} />
        <WordSticker f={f} t0={cDis + 6} x={880} y={820} text="!!" fill={SC.red} size={130} rot={10} />
      </StickerFrame>
    );
  } else if (shot.k === "trucks") {
    const drive = outCubic(ramp(age, 0, 14));
    const poof = ramp(f, cGone, cGone + 10);
    view = (
      <StickerFrame f={f} bg={SC.teal}>
        {poof < 1 ? (
          <Sticker f={f} t0={cTrucks - 6} x={-300 + drive * 840} y={820} s={1.6 * (1 - poof * 0.6)} rot={poof * 30}>
            <g opacity={1 - poof}><ITruck c={SC.orange} /></g>
          </Sticker>
        ) : null}
        {poof > 0 && poof < 1 ? (
          <g transform="translate(540 760)" opacity={1 - poof}>
            {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; const r = 80 + poof * 260; return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={30 * (1 - poof)} fill={SC.white} stroke={SC.ink} strokeWidth={5} />; })}
          </g>
        ) : null}
        {poof >= 1 ? <g transform="translate(540 820)"><rect x={-240} y={-140} width={480} height={200} rx={20} fill="none" stroke={SC.white} strokeWidth={10} strokeDasharray="30 22" /><text y={-10} textAnchor="middle" fontFamily="Lilita One" fontSize={80} fill={SC.white}>?</text></g> : null}
        <WordSticker f={f} t0={cGone + 4} x={540} y={320} text="NO TRUCKS." fill={SC.yellow} size={130} rot={-5} />
        <WordSticker f={f} t0={cToo} x={540} y={1130} text="NO DELIVERIES." fill={SC.pink} size={110} rot={4} />
      </StickerFrame>
    );
  } else if (shot.k === "shop") {
    const empty = ramp(f, cFood + 6, cFarms - 14);
    const family = f > cSuper + 6;
    view = (
      <StickerFrame f={f} bg={SC.purple}>
        <Sticker f={f} t0={cFood - 4} x={540} y={760} s={1.05}><Shelves empty={empty} /></Sticker>
        {family ? (
          <>
            <Sticker f={f} t0={cSuper + 6} x={230} y={1240} s={0.85}><SPerson c={SC.orange} mood="worried" arm={40} /></Sticker>
            <Sticker f={f} t0={cSuper + 9} x={380} y={1240} s={0.7}><SPerson c={SC.sky} skin="#8d5a3b" hair="#1e120a" mood="sad" /></Sticker>
            <Sticker f={f} t0={cSuper + 12} x={490} y={1240} s={0.5}><SPerson c={SC.yellow} skin="#c98a5a" mood="worried" /></Sticker>
            <Sticker f={f} t0={cSuper + 14} x={820} y={1250} s={0.62}><Hero x={0} y={0} s={1} mood="worried" aL={10} aR={60} t={f} /></Sticker>
          </>
        ) : null}
        <WordSticker f={f} t0={cSuper - 2} x={540} y={250} text="SHELVES EMPTYING" fill={SC.yellow} size={96} rot={-3} />
        {empty > 0.95 ? <BurstSticker f={f} t0={cFarms - 14} x={830} y={420} text="SOLD OUT" r={130} size={46} fill={SC.red} /> : null}
      </StickerFrame>
    );
  } else if (shot.k === "farm") {
    const broken = ramp(f, cMarkets - 4, cMarkets + 4);
    view = (
      <StickerFrame f={f} bg={SC.green}>
        <Sticker f={f} t0={cFarms - 6} x={260} y={760} s={1.1}><IWheat /></Sticker>
        {[0, 1, 2].map((i) => <Sticker key={i} f={f} t0={cFarms - 2 + i * 3} x={140 + i * 120} y={980} s={0.9}><g><rect x={-60} y={-60} width={120} height={100} rx={10} fill={SC.brown} {...ink} /><ellipse cy={-60} rx={60} ry={24} fill={SC.gold} {...ink} strokeWidth={6} /></g></Sticker>)}
        <Sticker f={f} t0={cFarms + 4} x={480} y={1240} s={0.85}><SPerson c={SC.red} skin="#c98a5a" hat mood="worried" arm={20} /></Sticker>
        <Sticker f={f} t0={cFarms + 10} x={850} y={860} s={0.95}><IShop c={SC.pink} label="MARKET" empty /></Sticker>
        <g transform="translate(0 0)">
          {f > cFarms + 14 ? <Arrow x1={360} x2={700} y={600} broken={broken} /> : null}
          {broken > 0.4 ? <BurstSticker f={f} t0={cMarkets} x={530} y={600} text="?" r={70} size={80} fill={SC.yellow} textFill={SC.ink} /> : null}
        </g>
        <WordSticker f={f} t0={cFarms} x={540} y={300} text="FARM → ? → MARKET" fill={SC.yellow} size={92} rot={-3} />
      </StickerFrame>
    );
  } else {
    // warehouse workers + the supply chain snapping link by link
    const links = [cBreak - 6, cBreak + 2, cBreak + 10];
    const empty = f < cBreak - 10;
    view = (
      <StickerFrame f={f} bg={SC.orange}>
        {empty ? (
          <>
            <Sticker f={f} t0={cSupply - 8} x={540} y={820}>
              <g>
                <path d="M-420,200 V-200 L0,-360 L420,-200 V200 Z" fill={SC.grey} {...ink} />
                <rect x={-300} y={-120} width={600} height={320} fill="#4a4f5c" {...ink} />
                <text y={-230} textAnchor="middle" fontFamily="Lilita One" fontSize={60} fill={SC.white} stroke={SC.ink} strokeWidth={5} paintOrder="stroke">WAREHOUSE</text>
                <text y={80} textAnchor="middle" fontFamily="Lilita One" fontSize={70} fill={SC.cream} opacity={0.8}>EMPTY</text>
              </g>
            </Sticker>
            <Sticker f={f} t0={cSupply - 2} x={260} y={1250} s={0.75}><SPerson c={SC.sky} mood="sad" hat /></Sticker>
            <Sticker f={f} t0={cSupply + 2} x={880} y={1250} s={0.7}><SPerson c={SC.mint} skin="#8d5a3b" hair="#1e120a" mood="worried" hat /></Sticker>
            <WordSticker f={f} t0={cSupply} x={540} y={300} text="SUPPLY CHAINS" fill={SC.yellow} size={110} rot={-4} />
          </>
        ) : (
          <>
            <Sticker f={f} t0={cBreak - 10} x={140} y={760} s={0.5}><IWheat /></Sticker>
            <Sticker f={f} t0={cBreak - 8} x={420} y={760} s={0.5}><IFactory smoke={0} /></Sticker>
            <Sticker f={f} t0={cBreak - 6} x={700} y={790} s={0.45}><g opacity={0.45}><ITruck /></g></Sticker>
            <Sticker f={f} t0={cBreak - 4} x={950} y={780} s={0.42}><IShop empty label="SHOP" /></Sticker>
            {[[205, 325], [520, 610], [790, 875]].map(([a, b], i) => <Arrow key={i} x1={a} x2={b} y={700} broken={ramp(f, links[i], links[i] + 4)} />)}
            {links.map((t, i) => f > t + 2 ? <BurstSticker key={i} f={f} t0={t + 2} x={[262, 562, 830][i]} y={700} text="X" r={46} size={60} fill={SC.red} /> : null)}
            <WordSticker f={f} t0={cBreak - 10} x={540} y={300} text="BREAKING DOWN" fill={SC.red} size={112} rot={-4} />
            <WordSticker f={f} t0={cBreak + 12} x={540} y={1000} text="CHAIN BROKEN!" fill={SC.yellow} size={120} rot={3} />
          </>
        )}
      </StickerFrame>
    );
  }
  return (
    <AbsoluteFill>
      {view}
      <AbsoluteFill style={{ background: "#000", opacity: f > dur - 6 ? (f - (dur - 6)) / 6 * 0.7 : 0 }} />
    </AbsoluteFill>
  );
};
