import React from "react";
import { AbsoluteFill } from "remotion";
import { useCurrentFrame } from "remotion";
import { HERO_BALANCE, H, W, money, outCubic, ramp, rnd, shotAt, springish } from "../film/common";
import { HC, HT, HudFrame, HudPanel, Balance, HoloPhone, Glitch } from "../film/hud";
import { NR, NewsFrame, Headline, NewsPerson, NewsWipe, Skyline } from "../film/news";
import { SC, StickerFrame, Sticker, WordSticker, BurstSticker, ICoin, INote } from "../film/sticker";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

const CITIES = ["TOKYO", "LAGOS", "LIMA", "OSLO", "MUMBAI", "DENVER", "CAIRO", "SEOUL"];

// Earth at night: a dark sepia globe dotted with city lights
const NightEarth: React.FC<{ f: number }> = ({ f }) => {
  const lights = Array.from({ length: 160 }, (_, i) => {
    const u = (rnd(i * 3.1) + f * 0.0012) % 1, v = rnd(i * 7.7) * 2 - 1;
    const lon = u * Math.PI * 2, c = Math.cos(lon);
    if (c < 0.05) return null;
    const lat = Math.asin(v * 0.92);
    return { x: 540 + Math.sin(lon) * Math.cos(lat) * 380, y: 860 + Math.sin(lat) * 380, o: c, r: 2 + rnd(i) * 4 };
  });
  return (
    <g>
      {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={rnd(i * 5) * W} cy={rnd(i * 9) * 1500} r={1 + rnd(i) * 2.5} fill={NR.cream} opacity={0.6} />)}
      <circle cx={540} cy={860} r={440} fill={NR.cream} opacity={0.1} /><circle cx={540} cy={860} r={410} fill={NR.cream} opacity={0.08} />
      <circle cx={540} cy={860} r={384} fill="#2a2219" stroke={NR.light} strokeWidth={5} />
      <path d="M240,760 Q330,640 470,690 Q520,760 460,830 Q380,900 300,880 Z M600,640 Q720,600 800,700 Q830,820 740,880 Q660,860 640,780 Z M520,980 Q600,950 680,1010 Q640,1110 560,1100 Z" fill="#4a3e30" />
      {lights.map((l, i) => l ? <circle key={i} cx={l.x} cy={l.y} r={l.r} fill="#f3dfaa" opacity={0.35 + 0.6 * l.o} /> : null)}
      <circle cx={540} cy={860} r={384} fill="none" stroke={NR.light} strokeWidth={2} opacity={0.4} />
    </g>
  );
};

export const S1Morning: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S1");
  const cDisc = c(0, 7), cEvery = c(0, 10), cLost = c(0, 14);
  const cEvery2 = c(1, 0), cExcept = c(1, 1), cYou = c(1, 2);
  const cYour = c(2, 0), cUnt = c(2, 4);
  const cSud = c(3, 0), cRich = c(3, 5);
  const cSounds = c(4, 0), cAmazing = c(4, 1), cRight = c(4, 2);

  const SHOTS = [
    { a: 0, k: "earth" }, { a: cDisc - 2, k: "balances" }, { a: cLost - 6, k: "crowd" },
    { a: cEvery2 - 4, k: "bed" }, { a: cYour - 4, k: "phone" }, { a: cSud - 4, k: "rich" }, { a: cSounds - 4, k: "amazing" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode = null;

  if (shot.k === "earth") {
    const cd = Math.max(0, 3 - Math.floor(Math.max(0, f - 26) / 12));
    const show = f > 22;
    view = (
      <>
        <NewsFrame f={f} age={age} sc={1.05} cy={860} world={<NightEarth f={f} />} />
        {show ? (
          <HudFrame f={f} bg={false} noFrame>
            <g opacity={outCubic(ramp(f, 22, 30))}>
              <HT x={540} y={300} s={34} a="middle" c={HC.dim} ls={8}>GLOBAL FINANCIAL EVENT</HT>
              <HT x={540} y={420} s={130} a="middle" c={cd === 0 ? HC.red : HC.cy} mono ls={0}>{`00:00:0${cd}`}</HT>
              <circle cx={540} cy={860} r={420 + (f % 12) * 6} fill="none" stroke={cd === 0 ? HC.red : HC.cy} strokeWidth={4} opacity={1 - (f % 12) / 12} />
            </g>
          </HudFrame>
        ) : null}
        <AbsoluteFill style={{ background: "#fff", opacity: f > 62 && f < 68 ? 0.4 : 0 }} />
      </>
    );
  } else if (shot.k === "balances") {
    // accounts across the world collapse to almost nothing
    view = (
      <HudFrame f={f} red={ramp(age, 20, 60)}>
        <HT x={540} y={250} s={44} a="middle" c={HC.cy} ls={10}>GLOBAL BALANCES</HT>
        <HT x={540} y={300} s={26} a="middle" c={HC.dim} ls={6}>LIVE · ALL REGIONS</HT>
        {CITIES.map((city, i) => {
          const col = i % 2, row = Math.floor(i / 2);
          const x = 110 + col * 440, y = 380 + row * 215;
          const start = 1500 + rnd(i * 13) * 90000;
          const k = ramp(age, 6 + i * 3, 46 + i * 3);
          const v = start * Math.pow(1 - k, 3) + (rnd(i) * 0.9 + 0.05) * k;
          const low = k > 0.6;
          return (
            <HudPanel key={i} x={x} y={y} w={420} h={180} c={low ? HC.red : HC.cy} title={city}>
              <HT x={x + 30} y={y + 76} s={24} c={HC.dim}>{`ACCOUNT ••${Math.floor(rnd(i * 3) * 9000 + 1000)}`}</HT>
              <HT x={x + 30} y={y + 140} s={50} c={low ? HC.red : HC.cy} mono ls={0}>{money(v)}</HT>
              <path d={`M${x + 370},${y + 100} l0,40 m-14,-14 l14,14 l14,-14`} stroke={low ? HC.red : HC.dim} strokeWidth={6} fill="none" />
            </HudPanel>
          );
        })}
      </HudFrame>
    );
  } else if (shot.k === "crowd") {
    view = (
      <NewsFrame f={f} age={age} sc={1.12} cy={980} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#2b2520" />
          <Skyline y={900} lit={0.4} seed={3} tone="#3a322a" night={false} />
          <rect x={-300} y={900} width={1700} height={700} fill="#26211c" />
          {Array.from({ length: 9 }, (_, i) => <NewsPerson key={i} x={60 + i * 120 + (i % 2) * 20} y={1250 + (i % 3) * 30} s={0.9 + (i % 3) * 0.08} phone={i % 3 !== 1} armUp={i === 4} hat={i % 4 === 0} seed={i} coat={i % 2 === 0} />)}
        </g>
      } over={<Headline age={age} text="EVERYONE LOST THEIR MONEY." y={430} size={84} delay={4} />} />
    );
  } else if (shot.k === "bed") {
    const ring = f < cExcept;
    view = (
      <NewsFrame f={f} age={age} sc={1.0} cy={860} world={
        <g>
          <rect x={-300} y={-300} width={1700} height={1500} fill="#3e3a36" />
          <rect x={620} y={380} width={300} height={260} fill="#8d8780" stroke={NR.black} strokeWidth={8} />
          <path d="M770,380 V640 M620,510 H920" stroke={NR.black} strokeWidth={6} />
          <rect x={-300} y={1100} width={1700} height={600} fill="#26211c" />
          {/* bed */}
          <rect x={80} y={900} width={760} height={200} fill="#5c5144" stroke={NR.black} strokeWidth={6} />
          <rect x={60} y={760} width={60} height={340} fill="#4a4036" stroke={NR.black} strokeWidth={6} />
          <path d="M120,900 Q400,820 840,880 V960 H120 Z" fill="#c9c0b0" stroke={NR.black} strokeWidth={5} />
          {/* alarm clock on the side table */}
          <rect x={880} y={960} width={160} height={140} fill="#4a4036" stroke={NR.black} strokeWidth={6} />
          <g transform={`translate(960 910) rotate(${ring ? Math.sin(f * 2.2) * 9 : 0})`}>
            <circle r={52} fill="#c9c0b0" stroke={NR.black} strokeWidth={7} />
            <path d="M0,0 V-34 M0,0 L22,10" stroke={NR.black} strokeWidth={6} />
            <circle cx={-38} cy={-46} r={16} fill={NR.dark} /><circle cx={38} cy={-46} r={16} fill={NR.dark} />
            {ring ? <path d="M-80,-60 l-20,-14 M80,-60 l20,-14 M-86,-20 h-24 M86,-20 h24" stroke={NR.cream} strokeWidth={6} /> : null}
          </g>
        </g>
      } hero={<Hero x={380} y={1010} s={0.95} sit mood={f < cExcept ? "sleepy" : "shocked"} phone="R" t={f} />}
        over={<StickerOverlay f={f} t0={cExcept} />} />
    );
  } else if (shot.k === "phone") {
    const z = 1 + outCubic(ramp(age, 0, 70)) * 0.35;
    const hit = f >= cUnt;
    view = (
      <>
        <HudFrame f={f} zoom={z} cy={820}>
          <HoloPhone x={540} y={820} w={600} h={980}>
            <HT x={300} y={110} s={30} a="middle" c={HC.dim} ls={6}>MY BANK</HT>
            <Balance x={300} y={420} value={money(HERO_BALANCE)} s={88} sub={hit ? "✓ UNTOUCHED" : "CHECKING…"} subC={hit ? HC.green : HC.dim} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={70} y={560 + i * 80} width={460} height={56} rx={10} fill={HC.cy} opacity={0.08} stroke={HC.dim} strokeWidth={2} />)}
            <HT x={90} y={597} s={24} c={HC.dim}>SAVINGS ............ OK</HT>
            <HT x={90} y={677} s={24} c={HC.dim}>INVESTMENTS ........ OK</HT>
            <HT x={90} y={757} s={24} c={HC.dim}>CARDS .............. OK</HT>
          </HoloPhone>
          {hit ? <circle cx={540} cy={700} r={(f - cUnt) * 40} fill="none" stroke={HC.green} strokeWidth={8} opacity={Math.max(0, 1 - (f - cUnt) / 14)} /> : null}
        </HudFrame>
        <AbsoluteFill style={{ background: "#fff", opacity: hit ? Math.max(0, 0.5 - (f - cUnt) * 0.06) : 0 }} />
      </>
    );
  } else if (shot.k === "rich") {
    const rows = [
      { n: "YOU", v: HERO_BALANCE, you: true },
      ...Array.from({ length: 6 }, (_, i) => ({ n: `ACCOUNT ••${Math.floor(rnd(i * 17 + 2) * 9000 + 1000)}`, v: 0.2 + rnd(i * 5) * 9, you: false })),
    ];
    view = (
      <HudFrame f={f}>
        <HT x={540} y={260} s={40} a="middle" c={HC.or} ls={8}>RICHEST PEOPLE ALIVE</HT>
        <HT x={540} y={310} s={24} a="middle" c={HC.dim} ls={6}>RANKED BY AVAILABLE BALANCE</HT>
        {rows.map((r, i) => {
          const k = outCubic(ramp(age, 4 + i * 4, 14 + i * 4));
          const y = 380 + i * 128;
          return (
            <g key={i} opacity={k} transform={`translate(${(1 - k) * 200} 0)`}>
              <HudPanel x={90} y={y} w={900} h={104} c={r.you ? HC.or : HC.dim} fill={r.you ? 0.16 : 0.05}>
                <HT x={130} y={y + 66} s={40} c={r.you ? HC.or : HC.dim} mono>{`#${i + 1}`}</HT>
                <HT x={240} y={y + 66} s={r.you ? 46 : 30} c={r.you ? HC.white : HC.dim}>{r.n}</HT>
                <HT x={950} y={y + 66} s={r.you ? 44 : 34} c={r.you ? HC.or : HC.red} a="end" mono ls={0}>{money(r.v)}</HT>
              </HudPanel>
            </g>
          );
        })}
        {f > cRich ? <path d="M60,446 L76,430 L92,446" stroke={HC.or} strokeWidth={6} fill="none" /> : null}
      </HudFrame>
    );
  } else {
    // "Sounds amazing, right?" — the hero celebrates among stickers
    view = (
      <StickerFrame f={f} bg={SC.blue}>
        {[[200, 460, -14], [880, 520, 12], [160, 1120, 8], [900, 1150, -10]].map(([x, y, r], i) => (
          <Sticker key={i} f={f} t0={cSounds + i * 3} x={x} y={y} rot={r}>{i % 2 ? <ICoin r={80} /> : <INote />}</Sticker>
        ))}
        <Sticker f={f} t0={cSounds - 2} x={540} y={1230}><Hero x={0} y={0} s={1.15} mood="ecstatic" aL={160} aR={160} jump={Math.abs(Math.sin(age * 0.18)) * 40} t={f} /></Sticker>
        <BurstSticker f={f} t0={cRight} x={780} y={330} text="RIGHT?!" r={150} size={64} fill={SC.pink} />
        <WordSticker f={f} t0={cAmazing} x={400} y={300} text="AMAZING" fill={SC.yellow} size={120} rot={-8} />
      </StickerFrame>
    );
  }
  return (
    <AbsoluteFill>
      {view}
      {SHOTS.slice(1).map((s) => <NewsWipe key={s.a} f={f} at={s.a} />)}
      <Glitch f={f} k={f >= cDisc - 6 && f < cDisc + 4 ? 1 : 0} />
    </AbsoluteFill>
  );
};

const StickerOverlay: React.FC<{ f: number; t0: number }> = ({ f, t0 }) => (
  <g>
    <StickerDefsInline />
    <WordSticker f={f} t0={t0} x={540} y={420} text="EXCEPT YOU." fill={SC.yellow} size={140} rot={-6} />
  </g>
);
// stickers on top of the newsreel need their filter defs in this svg
import { StickerDefs } from "../film/sticker";
const StickerDefsInline = StickerDefs;
