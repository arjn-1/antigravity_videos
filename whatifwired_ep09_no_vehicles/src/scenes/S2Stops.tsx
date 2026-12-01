import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { outCubic, ramp, rnd, shotAt } from "../film/common";
import { HC, HT, HudFrame, HudPanel, Glitch } from "../film/hud";
import { NR, NewsFrame, Headline, NewsPerson, NewsWipe, SpinPaper, Skyline } from "../film/news";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

// simple hologram continents (outline polygons) and city nodes
const LAND = [
  "M150,520 L260,470 L360,500 L400,580 L360,660 L300,700 L250,760 L200,700 L160,620 Z",
  "M300,780 L360,800 L380,900 L340,1000 L300,1060 L280,960 L270,860 Z",
  "M500,480 L600,460 L640,520 L600,580 L540,600 L500,560 Z",
  "M520,640 L620,630 L660,720 L640,840 L590,920 L540,860 L520,760 Z",
  "M660,460 L820,440 L940,500 L960,600 L880,660 L780,640 L700,600 Z",
  "M840,860 L940,850 L960,920 L880,950 L830,920 Z",
];
const CITIES = [
  { x: 230, y: 560 }, { x: 330, y: 620 }, { x: 330, y: 880 }, { x: 560, y: 520 }, { x: 590, y: 700 },
  { x: 760, y: 520 }, { x: 880, y: 560 }, { x: 900, y: 900 }, { x: 260, y: 680 }, { x: 620, y: 820 },
];
const ROUTES: [number, number][] = [[0, 3], [1, 4], [2, 9], [3, 5], [4, 6], [5, 7], [0, 1], [6, 7], [8, 2], [3, 4], [1, 8], [9, 7], [0, 5], [2, 4]];

const arcD = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  const mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - 80 - Math.abs(a.x - b.x) * 0.15;
  return `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
};

const HoloMap: React.FC<{ f: number; gone: (i: number) => number; isolated?: number; red?: boolean }> = ({ f, gone, isolated = 0, red }) => (
  <g>
    {LAND.map((d, i) => <path key={i} d={d} fill={HC.cy} fillOpacity={0.07} stroke={HC.dim} strokeWidth={3} />)}
    {ROUTES.map(([a, b], i) => {
      const g = gone(i);
      if (g >= 1) return null;
      const d = arcD(CITIES[a], CITIES[b]);
      return (
        <g key={i} opacity={1 - g}>
          <path d={d} fill="none" stroke={g > 0 ? HC.red : HC.cy} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-f * 3} />
        </g>
      );
    })}
    {CITIES.map((c, i) => (
      <g key={i}>
        {isolated > 0 ? <circle cx={c.x} cy={c.y} r={34 + 6 * Math.sin(f * 0.2 + i)} fill="none" stroke={HC.red} strokeWidth={3} opacity={isolated} strokeDasharray="6 6" /> : null}
        <circle cx={c.x} cy={c.y} r={10} fill={red ? HC.red : HC.cy} />
        <circle cx={c.x} cy={c.y} r={18 + (f + i * 7) % 20} fill="none" stroke={red ? HC.red : HC.cy} strokeWidth={2} opacity={1 - ((f + i * 7) % 20) / 20} />
      </g>
    ))}
  </g>
);

export const S2Stops: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S2");
  const cStr = c(2, 5), cFl = c(3, 0), cVan = c(3, 1), cTr = c(3, 2), cDaily = c(3, 6), cImp = c(3, 10);
  const cEntire = c(4, 0), cCut = c(4, 5), cAnother = c(4, 9);
  const SHOTS = [
    { a: 0, k: "map" }, { a: cFl - 4, k: "flights" }, { a: cTr - 4, k: "rail" }, { a: cDaily - 6, k: "stranded" },
    { a: cEntire - 6, k: "paper" }, { a: cCut - 12, k: "islands" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  void cVan;
  let view: React.ReactNode;

  if (shot.k === "map") {
    const gone = (i: number) => ramp(f, 4 + i * 1.8, 9 + i * 1.8);
    const all = ramp(f, 4, 32);
    const counters = [
      { l: "ACTIVE FLIGHTS", v: Math.round(9999 * (1 - all) ** 2) },
      { l: "TRAINS RUNNING", v: Math.round(4800 * (1 - ramp(f, 6, 30)) ** 2) },
      { l: "ROAD VEHICLES", v: Math.round(99999 * (1 - ramp(f, 2, 30)) ** 2) },
    ];
    const zero = f > cStr - 14;
    view = (
      <HudFrame f={f} red={zero ? 0.6 : 0}>
        <HT x={540} y={250} s={40} a="middle" c={HC.cy} ls={8}>GLOBAL TRANSPORT GRID</HT>
        <HT x={540} y={296} s={24} a="middle" c={HC.dim} ls={6}>LIVE TRACKING · ALL REGIONS</HT>
        <g transform="translate(0 -40)"><HoloMap f={f} gone={gone} red={zero} /></g>
        {counters.map((ct, i) => (
          <HudPanel key={i} x={90 + i * 310} y={1010} w={290} h={120} c={ct.v === 0 ? HC.red : HC.cy} title={ct.l.split(" ")[0]}>
            <HT x={90 + i * 310 + 145} y={1100} s={52} a="middle" mono c={ct.v === 0 ? HC.red : HC.cy} ls={0}>{ct.v.toLocaleString("en-US")}</HT>
          </HudPanel>
        ))}
        {zero ? (
          <g opacity={outCubic(ramp(f, cStr - 14, cStr - 6))}>
            <rect x={70} y={350} width={940} height={150} fill={HC.bg2} fillOpacity={0.85} stroke={HC.red} strokeWidth={5} />
            <HT x={540} y={410} s={36} a="middle" c={HC.red} ls={6}>GLOBAL TRANSPORTATION</HT>
            <HT x={540} y={480} s={66} a="middle" c={HC.red} mono ls={4}>ZERO</HT>
          </g>
        ) : null}
      </HudFrame>
    );
  } else if (shot.k === "flights") {
    const rows = ["FLIGHT 101", "FLIGHT 204", "FLIGHT 316", "FLIGHT 422", "FLIGHT 537", "FLIGHT 648", "FLIGHT 759"];
    const sweep = (f * 0.08) % (Math.PI * 2);
    view = (
      <HudFrame f={f} red={ramp(age, 20, 40) * 0.5}>
        <HT x={540} y={250} s={40} a="middle" ls={8}>DEPARTURES</HT>
        {rows.map((r, i) => {
          const can = age > 6 + i * 4;
          return (
            <HudPanel key={i} x={90} y={300 + i * 82} w={900} h={66} c={can ? HC.red : HC.dim} fill={0.05}>
              <HT x={120} y={300 + i * 82 + 46} s={32} c={HC.dim} mono ls={0}>{r}</HT>
              <HT x={960} y={300 + i * 82 + 46} s={32} a="end" c={can ? HC.red : HC.cy} ls={2}>{can ? "CANCELLED" : "ON TIME"}</HT>
            </HudPanel>
          );
        })}
        {/* empty radar */}
        <g transform="translate(540 1080)">
          {[60, 120, 180].map((r) => <circle key={r} r={r} fill="none" stroke={HC.dim} strokeWidth={2} />)}
          <path d="M-190,0 H190 M0,-190 V190" stroke={HC.dim} strokeWidth={2} />
          <path d={`M0,0 L${Math.cos(sweep) * 180},${Math.sin(sweep) * 180}`} stroke={HC.cy} strokeWidth={5} />
          <HT x={0} y={240} s={28} a="middle" c={HC.red} ls={6}>AIRSPACE: EMPTY</HT>
        </g>
      </HudFrame>
    );
  } else if (shot.k === "rail") {
    // a rail network whose lines go dark one by one
    const lines = [
      "M120,360 L360,480 L560,440 L800,560 L960,520", "M160,1000 L340,860 L540,760 L760,700 L940,820",
      "M300,300 L360,480 L340,860 L400,1100", "M700,300 L800,560 L760,700 L820,1080", "M120,700 L340,700 L540,760 L960,700",
    ];
    view = (
      <HudFrame f={f} red={ramp(age, 30, 50) * 0.4}>
        <HT x={540} y={250} s={40} a="middle" ls={8}>RAIL NETWORK</HT>
        {lines.map((d, i) => {
          const off = ramp(age, 4 + i * 6, 10 + i * 6);
          return (
            <g key={i}>
              <path d={d} fill="none" stroke={HC.dim} strokeWidth={14} opacity={0.25} strokeLinejoin="round" />
              <path d={d} fill="none" stroke={off > 0.5 ? HC.red : HC.cy} strokeWidth={8} opacity={1 - off * 0.85} strokeLinejoin="round" strokeDasharray={off > 0 ? "12 14" : undefined} />
            </g>
          );
        })}
        {[[360, 480], [560, 440], [800, 560], [340, 860], [540, 760], [760, 700], [340, 700]].map(([x, y], i) => (
          <g key={i}><circle cx={x} cy={y} r={18} fill={HC.bg2} stroke={age > 34 ? HC.red : HC.cy} strokeWidth={5} /></g>
        ))}
        <HudPanel x={190} y={1130} w={700} h={110} c={age > 34 ? HC.red : HC.cy}>
          <HT x={540} y={1202} s={46} a="middle" c={age > 34 ? HC.red : HC.cy} ls={4}>{age > 34 ? "TRAINS: 0 ONLINE" : "SIGNAL LOST…"}</HT>
        </HudPanel>
      </HudFrame>
    );
  } else if (shot.k === "stranded") {
    // newsreel: people stranded at a bus stop and a railway platform, YOU among them
    const half = cImp - 14;
    const station = f >= half;
    view = (
      <NewsFrame f={f} age={station ? f - half : age} sc={1.18} cy={1000} world={
        station ? (
          <g>
            <rect x={-900} y={-900} width={2900} height={2900} fill="#4a4036" />
            <rect x={-300} y={560} width={1700} height={120} fill={NR.dark} />
            <text x={540} y={640} textAnchor="middle" fontFamily="Anton" fontSize={70} fill={NR.cream}>PLATFORM 4 — NO SERVICE</text>
            {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-200 + i * 200} y={680} width={30} height={420} fill="#2b2520" />)}
            <rect x={-900} y={1100} width={2900} height={40} fill={NR.light} />
            <rect x={-900} y={1140} width={2900} height={400} fill="#2b2520" />
            <path d="M-900,1200 H2000 M-900,1260 H2000" stroke={NR.stone} strokeWidth={8} />
            {Array.from({ length: 8 }, (_, i) => (
              <g key={i}>
                <NewsPerson x={60 + i * 135} y={1100} s={0.62} seed={i + 3} hat={i % 3 === 1} coat={i % 2 === 0} phone={i % 4 === 2} />
                {i % 2 === 0 ? <rect x={90 + i * 135} y={1050} width={50} height={50} rx={6} fill={NR.mid} stroke={NR.black} strokeWidth={3} /> : null}
              </g>
            ))}
          </g>
        ) : (
          <g>
            <rect x={-900} y={-900} width={2900} height={2900} fill="#3a322a" />
            <Skyline y={960} lit={0.3} seed={8} tone="#4a4036" night={false} />
            <rect x={-900} y={960} width={2900} height={150} fill="#5c5144" />
            <rect x={-900} y={1110} width={2900} height={600} fill="#26211c" />
            {/* bus stop shelter */}
            <rect x={120} y={720} width={600} height={24} fill={NR.dark} />
            <rect x={130} y={744} width={14} height={366} fill={NR.dark} /><rect x={696} y={744} width={14} height={366} fill={NR.dark} />
            <rect x={760} y={700} width={20} height={410} fill={NR.dark} />
            <circle cx={770} cy={690} r={46} fill={NR.light} stroke={NR.black} strokeWidth={6} />
            <text x={770} y={706} textAnchor="middle" fontFamily="Anton" fontSize={44} fill={NR.black}>BUS</text>
            {Array.from({ length: 7 }, (_, i) => (
              <g key={i}>
                <NewsPerson x={170 + i * 95 + (i > 3 ? 220 : 0)} y={1110} s={0.58} seed={i} hat={i % 3 === 0} coat={i % 2 === 1} armUp={i === 5} />
                {i % 3 === 1 ? <rect x={190 + i * 95} y={1060} width={46} height={50} rx={6} fill={NR.mid} stroke={NR.black} strokeWidth={3} /> : null}
              </g>
            ))}
          </g>
        )
      } hero={<Hero x={station ? 540 : 470} y={station ? 1100 : 1110} s={0.6} mood="confused" look={Math.sin(f * 0.1)} aL={30} t={f} />}
        over={<Headline age={age} text="MILLIONS STRANDED" y={430} size={110} delay={2} />} />
    );
  } else if (shot.k === "paper") {
    view = (
      <NewsFrame f={f} age={age} sc={1} cy={900} world={
        <g><rect x={-900} y={-900} width={2900} height={2900} fill="#2b2520" /><Skyline y={1200} lit={0.15} seed={4} tone="#3a322a" night /></g>
      } over={<SpinPaper age={age} title="CITIES CUT OFF" sub="NO ROADS, RAILS OR FLIGHTS" y={820} s={1.05} />} />
    );
  } else {
    // cities become isolated islands with broken links — the curiosity hook
    const iso = ramp(age, 0, 14);
    const hook = f > cAnother + 10;
    view = (
      <HudFrame f={f} red={0.3 + iso * 0.3}>
        <HT x={540} y={250} s={40} a="middle" c={HC.red} ls={8}>CONNECTIONS LOST</HT>
        <g transform="translate(0 -40)">
          <HoloMap f={f} gone={() => 1} isolated={iso} red />
          {ROUTES.slice(0, 8).map(([a, b], i) => {
            const A = CITIES[a], B = CITIES[b];
            const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
            const gap = 10 + iso * 26;
            const ux = (B.x - A.x) / Math.hypot(B.x - A.x, B.y - A.y), uy = (B.y - A.y) / Math.hypot(B.x - A.x, B.y - A.y);
            return (
              <g key={i} opacity={0.8}>
                <path d={`M${A.x},${A.y} L${mx - ux * gap},${my - uy * gap}`} stroke={HC.red} strokeWidth={3} strokeDasharray="8 8" />
                <path d={`M${B.x},${B.y} L${mx + ux * gap},${my + uy * gap}`} stroke={HC.red} strokeWidth={3} strokeDasharray="8 8" />
                <path d={`M${mx - 10},${my - 10} l20,20 M${mx + 10},${my - 10} l-20,20`} stroke={HC.red} strokeWidth={4} />
              </g>
            );
          })}
        </g>
        {hook ? (
          <g opacity={outCubic(ramp(f, cAnother + 10, cAnother + 18))}>
            <rect x={90} y={1010} width={900} height={190} fill={HC.bg2} fillOpacity={0.85} stroke={HC.or} strokeWidth={4} />
            <HT x={540} y={1080} s={38} a="middle" c={HC.or} ls={6}>NEXT ALERT INCOMING…</HT>
            <HT x={540} y={1160} s={54} a="middle" c={HC.white} ls={2}>WHO DELIVERS FOOD?</HT>
          </g>
        ) : (
          <HudPanel x={190} y={1040} w={700} h={110} c={HC.red}>
            <HT x={540} y={1112} s={44} a="middle" c={HC.red} ls={4}>{`CITIES ISOLATED: ${CITIES.length}/${CITIES.length}`}</HT>
          </HudPanel>
        )}
      </HudFrame>
    );
  }
  const glitchAt = [cFl - 4, cTr - 4, cCut - 12];
  return (
    <AbsoluteFill>
      {view}
      <NewsWipe f={f} at={cDaily - 6} />
      <NewsWipe f={f} at={cEntire - 6} />
      <NewsWipe f={f} at={cImp - 14} />
      <Glitch f={f} k={glitchAt.some((g) => f >= g - 3 && f < g + 4) || (f < 6) ? 1 : 0} />
      {/* fade into the next scene's sticker world */}
      <AbsoluteFill style={{ background: "#fff", opacity: f > dur - 5 ? (f - (dur - 5)) / 5 * 0.6 : 0 }} />
    </AbsoluteFill>
  );
};
void rnd;
