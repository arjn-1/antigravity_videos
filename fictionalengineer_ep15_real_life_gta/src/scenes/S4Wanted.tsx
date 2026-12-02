// S4 — THE WANTED LEVEL (Claymation street + Hologram HUD + Newsreel insert).
// Beats: hero brushes an apple pyramid → apples roll → 1 wanted star (HUD + over his head) → sirens →
// newsreel breaking-news cut → patrol cars + helicopter → he hides behind an ad board, peeks →
// "Okay, okay! I'll pay for the apples!" → pays the vendor → WANTED LEVEL CLEARED.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClayDefs } from "../kit/clay";
import { cam, clamp, ease, eio, lerp, pop, ramp, rng } from "../kit/common";
import { Banner, GameDefs, GlitchBars, GT, GU, HudLayer, MissionPop, Star } from "../game/ui";
import { Billboard, Building, CITY, Car, Heli, Lamp, NPCS, Road, Shop, Tree } from "../game/city";
import { Hero } from "../film/hero";
import { Headline, NR, NewsCar, NewsFrame, NewsPerson, NewsWipe, Skyline } from "../film/news";
import { wcue } from "../timing";

const L = (l: number, w: number) => wcue(l, w, "S4");
const G = 1250; // feet line
const HS = 0.75; // hero scale

// ---- apples -------------------------------------------------------------------------------------
type Apple = { x: number; y: number; vx: number; delay: number };
const APPLES: Apple[] = (() => {
  const r = rng(41);
  const out: Apple[] = [];
  const rows = [5, 4, 3, 2, 1];
  rows.forEach((n, ri) => {
    for (let i = 0; i < n; i++) {
      out.push({ x: 1440 + (5 - n) * 22 + i * 44, y: 1072 - ri * 38, vx: -7 + r() * 15, delay: (4 - ri) * 1.2 + r() * 3 });
    }
  });
  return out;
})();
const applePos = (a: Apple, t: number) => {
  if (t <= a.delay) return { x: a.x, y: a.y, rot: 0 };
  const tt = t - a.delay;
  // fall from the table with gravity, bounce on the pavement, then roll with friction
  const g = 1.6;
  let y = a.y + 0.5 * g * tt * tt;
  const ground = G - 14;
  let x;
  const tHit = Math.sqrt((2 * (ground - a.y)) / g);
  if (tt < tHit) { x = a.x + a.vx * tt; }
  else {
    const t2 = tt - tHit;
    const vy0 = g * tHit * 0.35;
    const bounce = Math.max(0, vy0 * t2 - 0.5 * g * t2 * t2);
    y = ground - bounce;
    const fr = 0.035;
    x = a.x + a.vx * tHit + (a.vx * 1.4 / fr) * (1 - Math.exp(-fr * t2));
  }
  return { x, y, rot: (x - a.x) * 2.2 };
};

const FruitStand: React.FC<{ apples?: React.ReactNode }> = ({ apples }) => (
  <g>
    {/* poles + striped awning */}
    <rect x={1380} y={830} width={16} height={420} fill="#7a5230" />
    <rect x={1704} y={830} width={16} height={420} fill="#7a5230" />
    {Array.from({ length: 7 }).map((_, i) => (
      <path key={i} d={`M${1360 + i * 54},800 h54 v60 q-27,26 -54,0 Z`} fill={i % 2 ? CITY.white : "#3bb54a"} />
    ))}
    <rect x={1356} y={776} width={384} height={34} rx={8} fill="#2a7a35" />
    <text x={1548} y={803} textAnchor="middle" fontFamily="'Lilita One'" fontSize={28} fill={CITY.white}>FRESH FRUIT</text>
    {apples}
    {/* table */}
    <rect x={1390} y={1094} width={320} height={34} rx={8} fill="#a8723e" />
    <rect x={1400} y={1128} width={300} height={122} rx={6} fill="#8a5a34" />
    <rect x={1420} y={1150} width={120} height={80} rx={6} fill="#c9925a" />
    <rect x={1560} y={1150} width={120} height={80} rx={6} fill="#c9925a" />
    <circle cx={1460} cy={1150} r={18} fill="#ffb03a" /><circle cx={1494} cy={1150} r={18} fill="#ffb03a" />
    <circle cx={1600} cy={1150} r={17} fill="#e8d23a" /><circle cx={1636} cy={1150} r={17} fill="#e8d23a" />
    {/* price board */}
    <rect x={1730} y={1030} width={110} height={80} rx={8} fill="#2b303a" />
    <text x={1785} y={1080} textAnchor="middle" fontFamily="'Lilita One'" fontSize={30} fill={CITY.white}>$4.50</text>
  </g>
);

const AppleG: React.FC<{ x: number; y: number; rot: number }> = ({ x, y, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={21} fill="#e23a2e" />
    <path d="M0,-20 q4,-12 10,-14" stroke="#5a3418" strokeWidth={5} fill="none" strokeLinecap="round" />
    <ellipse cx={8} cy={-24} rx={8} ry={4} fill="#3bb54a" />
  </g>
);

// Static street (one clay-bg group).
const Street: React.FC<{ board: boolean }> = ({ board }) => (
  <g>
    <rect x={-1400} y={-900} width={4800} height={2200} fill="url(#clay-sky)" />
    <Building x={-700} y={1160} w={380} h={820} c={CITY.plum} seed={11} />
    <Building x={-300} y={1160} w={420} h={640} c={CITY.mustard} seed={12} />
    <Building x={140} y={1160} w={340} h={900} c={CITY.teal} seed={13} sign="VISTA" />
    <Shop x={500} y={1160} w={420} h={380} label="BOOKS" awning={CITY.navy} />
    <Building x={940} y={1160} w={400} h={760} c={CITY.brick} seed={14} />
    <Building x={1360} y={1160} w={420} h={560} c={CITY.cream} seed={15} />
    <Building x={1800} y={1160} w={360} h={880} c={CITY.navy} seed={16} />
    <Building x={2180} y={1160} w={420} h={700} c={CITY.coral} seed={17} />
    <Building x={2620} y={1160} w={380} h={820} c={CITY.teal} seed={18} />
    <rect x={-1400} y={1150} width={4800} height={160} fill={CITY.walk} />
    <Road y={1720} h={420} x0={-1400} x1={3400} />
    <rect x={-1400} y={1720} width={4800} height={1200} fill={CITY.walk} />
    <rect x={-1400} y={1720} width={4800} height={16} fill={CITY.curb} />
    <Tree x={-180} y={1200} s={0.8} />
    <Lamp x={1180} y={1210} s={0.9} />
    <Tree x={2280} y={1200} s={0.85} />
    {board ? null : <Billboard x={650} y={1262} w={460} h={320} />}
  </g>
);

export const S4Wanted: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const tBrush = L(14, 2);       // "misunderstanding"
  const tStar = L(14, 8);        // "star"
  const tWait = L(15, 0);
  const tNews = L(16, 0) - 5;    // cut to newsreel
  const tFootage = L(16, 2);     // "Glowing" — cut to sepia street footage
  const tBack = L(17, 0) - 6;    // back to the street
  const tHeli = L(17, 3);        // "helicopters"
  const tHide = tHeli + 8;
  const tPeek = L(17, 11);       // "full-blown"
  const tOkay = L(18, 0);
  const tPay = L(18, 3);
  const tClear = tPay + 26;

  const news = f >= tNews && f < tBack;
  const glitch = Math.max(clamp(1 - Math.abs(f - tNews) / 6), clamp(1 - Math.abs(f - tBack) / 6));

  // ---------------- NEWSREEL INSERT ----------------
  if (news) {
    const age = f - tNews;
    const footage = f >= tFootage;
    const tick = (f - tNews) * 6;
    const ticker = "VBN LIVE  ·  CITIZENS REPORT FLOATING STARS  ·  POLICE \"BAFFLED\"  ·  MAYOR: \"NO COMMENT\"  ·  WEATHER: NICE TODAY  ·  ";
    const over = (
      <g>
        <rect x={0} y={150} width={250} height={64} fill="#b3261e" opacity={Math.floor(f / 12) % 2 ? 1 : 0.75} />
        <text x={125} y={196} textAnchor="middle" fontFamily="Anton" fontSize={44} fill={NR.cream} letterSpacing={3}>● LIVE</text>
        <text x={1040} y={196} textAnchor="end" fontFamily="Anton" fontSize={40} fill={NR.cream} letterSpacing={3}>VISTA BAY NEWS</text>
        {!footage ? <Headline age={age} text="BREAKING NEWS" y={420} size={120} /> : <Headline age={f - tFootage} text="MYSTERY STARS OVER VISTA BAY" y={430} size={70} tilt={2} />}
        <rect x={0} y={1640} width={1080} height={86} fill={NR.black} />
        <rect x={0} y={1640} width={1080} height={8} fill={NR.cream} />
        <text x={1080 - (tick % 2600)} y={1700} fontFamily="Anton" fontSize={46} fill={NR.cream} letterSpacing={2}>{ticker + ticker}</text>
      </g>
    );
    let world: React.ReactNode, hero: React.ReactNode = null;
    if (!footage) {
      const talk = Math.floor(f / 4) % 2 === 0;
      world = (
        <g>
          <rect x={-300} y={-300} width={1700} height={2600} fill={NR.dark} />
          {/* studio screen behind the anchor */}
          <rect x={120} y={520} width={840} height={480} rx={10} fill={NR.mid} stroke={NR.light} strokeWidth={8} />
          {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${220 + i * 160} ${640 + (i % 2) * 120}) rotate(${f * 2 + i * 30})`}><path d="M0,-50 L14,-16 L50,-14 L22,8 L30,44 L0,24 L-30,44 L-22,8 L-50,-14 L-14,-16 Z" fill={NR.cream} opacity={0.85} /></g>)}
          <text x={540} y={960} textAnchor="middle" fontFamily="Anton" fontSize={50} fill={NR.cream} letterSpacing={6}>★ STAR WATCH ★</text>
          {/* anchor */}
          <path d="M380,1500 Q380,1130 540,1120 Q700,1130 700,1500 Z" fill={NR.ink} />
          <path d="M520,1130 L540,1250 L560,1130 Z" fill={NR.paper} />
          <rect x={516} y={1060} width={48} height={70} fill={NR.light} />
          <ellipse cx={540} cy={990} rx={92} ry={104} fill={NR.light} />
          <path d="M444,980 Q440,860 540,852 Q650,856 640,990 Q620,920 540,912 Q470,916 444,980 Z" fill={NR.ink} />
          <circle cx={505} cy={985} r={10} fill={NR.ink} /><circle cx={575} cy={985} r={10} fill={NR.ink} />
          <ellipse cx={540} cy={1050} rx={26} ry={talk ? 14 : 4} fill={NR.ink} />
          {/* desk */}
          <path d="M180,1260 H900 L860,1560 H220 Z" fill={NR.stone} />
          <rect x={180} y={1250} width={720} height={26} fill={NR.light} />
          <text x={540} y={1460} textAnchor="middle" fontFamily="Anton" fontSize={90} fill={NR.dark} letterSpacing={10}>VBN</text>
        </g>
      );
    } else {
      // sepia street footage: citizens with stars over their heads; YOU (in colour) among them
      const ft = f - tFootage;
      world = (
        <g>
          <rect x={-300} y={-300} width={1700} height={2600} fill={NR.light} />
          <Skyline y={1060} lit={0.2} seed={3} tone={NR.mid} night={false} />
          <rect x={-300} y={1060} width={1700} height={1300} fill={NR.stone} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const x = 60 + i * 160 + ((i * 37) % 50);
            const y = 1240 + (i % 2) * 40;
            return <g key={i}>
              <NewsPerson x={x} y={y} s={0.9} seed={i} phone={i % 3 === 0} armUp={i === 4} />
              <g transform={`translate(${x} ${y - 440 + Math.sin(f * 0.2 + i) * 8})`}><path d="M0,-30 L9,-10 L30,-9 L13,5 L18,27 L0,15 L-18,27 L-13,5 L-30,-9 L-9,-10 Z" fill={NR.cream} /></g>
            </g>;
          })}
          <NewsCar x={200 + ft * 4} y={1600} s={0.9} />
        </g>
      );
      hero = (
        <g>
          <Hero x={620} y={1330} s={0.5} mood="worried" t={f} look={Math.sin(f * 0.3)} />
          <Star x={620} y={1030 + Math.sin(f * 0.2) * 8} r={34} />
        </g>
      );
    }
    return (
      <AbsoluteFill>
        <NewsFrame f={f} age={age} sc={footage ? 1 + (f - tFootage) * 0.002 : 1.0 + age * 0.003} world={world} hero={hero} over={over} />
        <NewsWipe f={f} at={tFootage} />
        <AbsoluteFill><svg width={1080} height={1920} viewBox="0 0 1080 1920"><GlitchBars f={f} k={glitch} /></svg></AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // ---------------- STREET (claymation) ----------------
  // hero path
  let hx: number, hflip = false, walk: number | undefined, mood: React.ComponentProps<typeof Hero>["mood"] = "happy", aL = 12, aR = 12, look = 0, lean = 0;
  const tArrive = tBrush;
  if (f < tArrive) { hx = lerp(760, 1300, f / tArrive); walk = f * 0.32; mood = "happy"; }
  else if (f < tStar) { hx = 1300; mood = "shocked"; aL = 40; aR = 70 + Math.sin(f * 0.5) * 10; lean = -4; }
  else if (f < tBack) { hx = 1300; mood = f < tWait ? "shocked" : "worried"; look = Math.sin(f * 0.25); aL = 30; aR = 30; }
  else if (f < tHide - 2) { hx = 1300; mood = "shocked"; look = Math.sin(f * 0.4); aL = 50; aR = 50; }
  else if (f < tHide + 18) { const k = ease(ramp(f, tHide - 2, tHide + 18)); hx = lerp(1300, 650, k); hflip = true; walk = f * 0.7; mood = "worried"; aL = 40; aR = 40; lean = -8; }
  else if (f < tOkay) {
    const pk = eio(ramp(f, tPeek - 6, tPeek + 6)) - eio(ramp(f, tOkay - 8, tOkay));
    hx = lerp(650, 860, pk); hflip = false; mood = "worried"; look = 1; lean = pk * 14; aL = 10; aR = 10;
  }
  else if (f < tPay) { const k = ease(ramp(f, tOkay, tPay)); hx = lerp(700, 1280, k); walk = k < 1 ? f * 0.36 : undefined; mood = "worried"; aL = 150; aR = 150; }
  else { hx = 1290; mood = f > tClear ? "happy" : "neutral"; aL = 12; aR = 60; }
  const hiding = f >= tHide + 10 && f < tOkay;

  // camera
  let cs = 1, cfx = 1100, cfy = 900;
  if (f < tStar - 8) { cs = 0.95; cfx = lerp(900, 1360, ease(ramp(f, 0, tBrush))); cfy = 880; }
  else if (f < tBack) { const k = eio(ramp(f, tStar - 8, tStar + 10)); cs = lerp(0.95, 1.35, k) + Math.sin(f * 0.15) * 0.01; cfx = lerp(1360, 1320, k); cfy = lerp(880, 860, k); }
  else if (f < tPeek - 8) { const k = eio(ramp(f, tBack, tBack + 30)); cs = lerp(0.82, 0.62, k); cfx = lerp(1250, 1100, k); cfy = lerp(1000, 1180, k); }
  else if (f < tOkay - 2) { const k = eio(ramp(f, tPeek - 8, tPeek + 2)); cs = lerp(0.62, 1.15, k); cfx = lerp(1100, 800, k); cfy = lerp(1180, 880, k); }
  else { const k = eio(ramp(f, tOkay - 2, tOkay + 20)); cs = lerp(0.8, 0.95, k); cfx = lerp(1000, 1380, k); cfy = 900; }
  // fast-cut shake on the action beats
  const shake = f >= tBack && f < tHide + 20 ? Math.sin(f * 2.1) * 6 : 0;
  const camT = cam(cs, cfx + shake, cfy, 540, 920);

  const at = f - tBrush;
  const apples = APPLES.map((a, i) => { const p = applePos(a, at); return <AppleG key={i} x={p.x} y={p.y} rot={p.rot} />; });

  // police cars + helicopter
  const pc1 = lerp(-700, 560, ease(ramp(f, tBack + 4, tBack + 40)));
  const pc2 = lerp(2900, 1700, ease(ramp(f, tBack + 14, tBack + 50)));
  const heliK = ease(ramp(f, tHeli - 4, tHeli + 30));
  const heliX = lerp(2600, 1500, heliK) + (f > tHeli + 30 ? Math.sin((f - tHeli) * 0.05) * -260 : 0);
  const sirens = f >= tStar + 10 && f < tClear + 10;
  const sirenK = sirens ? clamp((f - tStar - 10) / 12) * (1 - clamp((f - tClear) / 10)) : 0;
  const red = Math.floor(f / 7) % 2 === 0;
  const vendorMood: React.ComponentProps<typeof Hero>["mood"] = f < tBrush + 4 ? "happy" : f < tPay + 10 ? "shocked" : "happy";
  const starK = f < tStar ? 0 : pop(f - tStar, 14) * (1 - ease(ramp(f, tClear, tClear + 16)));
  const nStars = f >= tStar && f < tClear + 6 ? 1 : 0;
  const coinK = ramp(f, tPay + 4, tPay + 18);
  const lightsOn = f < tClear + 30;

  return (
    <AbsoluteFill style={{ background: "#8fc4e8" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><ClayDefs f={f} /><GameDefs /></defs>
        <g filter="url(#clay-bg)"><g transform={camT}><Street board={hiding} /></g></g>
        <g transform={camT}>
          {/* helicopter */}
          {heliK > 0 ? <g filter="url(#clay-m)"><Heli x={heliX} y={400 + Math.sin(f * 0.1) * 16} s={1.1} f={f} spot={heliK} /></g> : null}
          {/* vendor (behind the stand) */}
          <g filter="url(#clay-m)">
            <Hero x={1600} y={1180} s={0.62} mood={vendorMood} pal={NPCS[0].pal} hair={NPCS[0].hair} t={f} aL={vendorMood === "shocked" ? 120 : 20} aR={f > tPay + 12 ? 70 : vendorMood === "shocked" ? 120 : 20} />
          </g>
          <g filter="url(#clay-m)"><FruitStand /></g>
          <g filter="url(#clay-s)">{apples}</g>
          {/* hero */}
          <g filter="url(#clay-m)">
            <Hero x={hx} y={G} s={HS} mood={mood} aL={aL} aR={aR} walk={walk} look={look} lean={lean} flip={hflip} t={f} />
          </g>
          {hiding ? <g filter="url(#clay-m)"><Billboard x={650} y={1262} w={460} h={320} /></g> : null}
          {/* glowing star above the hero's head */}
          {starK > 0.01 ? <g transform={`translate(${hx} ${G - 470 * HS - 90 + Math.sin(f * 0.18) * 10}) scale(${starK}) rotate(${Math.sin(f * 0.1) * 12})`}>
            <circle r={70} fill={GU.yel} opacity={0.25} filter="url(#g-glowL)" />
            <Star x={0} y={0} r={46} />
          </g> : null}
          {/* coin to the vendor */}
          {coinK > 0 && coinK < 1 ? <g transform={`translate(${lerp(hx + 60, 1560, coinK)} ${lerp(1000, 1000, coinK) - Math.sin(coinK * Math.PI) * 140})`}><circle r={22} fill="#ffd23f" stroke="#b8860b" strokeWidth={5} /><text y={9} textAnchor="middle" fontFamily="Anton" fontSize={26} fill="#8a5a00">$</text></g> : null}
          {/* patrol cars */}
          {f >= tBack ? <g filter="url(#clay-m)">
            <Car x={pc1} y={1660} s={1} kind="police" f={lightsOn ? f : 3} wheel={pc1 * 0.02} />
            <Car x={pc2} y={1660} s={1} kind="police" flip f={lightsOn ? f + 3 : 3} wheel={-pc2 * 0.02} />
          </g> : null}
        </g>
        {/* siren wash */}
        {sirenK > 0 ? <g>
          <rect width={1080} height={1920} fill={red ? "#ff2a3a" : "#2a5bff"} opacity={0.12 * sirenK} style={{ mixBlendMode: "screen" }} />
          <rect x={red ? 0 : 900} y={0} width={180} height={1920} fill={red ? "#ff2a3a" : "#2a5bff"} opacity={0.22 * sirenK} filter="url(#g-glowL)" />
        </g> : null}
        <HudLayer f={f} hp={1} st={f > tHide - 2 && f < tHide + 20 ? 0.55 : 1} stars={nStars} flash={sirens && f > tStar + 20} starPop={tStar} map={{ police: sirens && f > tBack ? 1 : 0, markers: [{ dx: 40, dy: -30, c: GU.red, label: "!" }] }} />
        <Banner f={f} t0={tStar + 2} dur={52} text="WANTED LEVEL: 1 STAR" size={84} y={600} c={GU.yel} />
        {f >= tBack && f < tHide ? <GT x={540} y={640} s={64} a="middle" c={GU.red} big ls={6} stroke="#200" glow>{Math.floor(f / 6) % 2 ? "● POLICE NEARBY ●" : "  POLICE NEARBY  "}</GT> : null}
        <MissionPop f={f} t0={tClear} dur={dur - tClear} tag="STATUS UPDATE" title="WANTED LEVEL CLEARED" sub="Apples paid for · $4.50" c={GU.grn} y={560} />
        <GlitchBars f={f} k={glitch} />
      </svg>
    </AbsoluteFill>
  );
};
