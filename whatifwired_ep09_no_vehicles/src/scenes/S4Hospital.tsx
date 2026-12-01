import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { outCubic, ramp, shotAt } from "../film/common";
import { NR, NewsFrame, Headline, NewsPerson, NewsWipe, Skyline } from "../film/news";
import { HC, HT, HudFrame, HudPanel, Gauge, Glitch } from "../film/hud";
import { Hero } from "../film/hero";
import { Street } from "./S1Vanish";
import { wcue } from "../timing";

// sepia hospital exterior with an empty ambulance bay painted on the ground
const HospitalExt: React.FC = () => (
  <g>
    <rect x={-900} y={-900} width={2900} height={2900} fill="#6b6155" />
    <g transform="translate(-600 0)"><Skyline y={760} lit={0.2} seed={8} tone="#5c5144" night={false} /></g>
    <rect x={120} y={420} width={840} height={560} fill="#a59a8a" stroke={NR.black} strokeWidth={6} />
    {Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}-${c}`} x={160 + c * 130} y={460 + r * 110} width={80} height={70} fill={NR.dark} />))}
    {/* the cross sign */}
    <rect x={460} y={300} width={160} height={160} fill={NR.cream} stroke={NR.black} strokeWidth={6} />
    <path d="M540,322 V438 M482,380 H598" stroke={NR.dark} strokeWidth={34} />
    <rect x={420} y={860} width={240} height={120} fill={NR.dark} stroke={NR.black} strokeWidth={5} />
    <text x={540} y={830} textAnchor="middle" fontFamily="Anton" fontSize={52} letterSpacing={6} fill={NR.dark}>HOSPITAL</text>
    {/* forecourt and the empty bay */}
    <rect x={-900} y={980} width={2900} height={900} fill="#3a322a" />
    <rect x={250} y={1030} width={420} height={200} fill="none" stroke={NR.cream} strokeWidth={7} strokeDasharray="34 22" />
    <text x={460} y={1150} textAnchor="middle" fontFamily="Anton" fontSize={58} letterSpacing={4} fill={NR.cream} opacity={0.75}>AMBULANCE</text>
    {/* the bay sign */}
    <rect x={740} y={880} width={14} height={230} fill={NR.black} />
    <rect x={680} y={850} width={240} height={90} fill={NR.cream} stroke={NR.black} strokeWidth={5} />
    <text x={800} y={890} textAnchor="middle" fontFamily="Anton" fontSize={30} fill={NR.ink}>AMBULANCE</text>
    <text x={800} y={926} textAnchor="middle" fontFamily="Anton" fontSize={30} fill={NR.ink}>BAY</text>
  </g>
);

// a doctor at an almost empty medicine cabinet (sepia, calm)
const Pharmacy: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-900} y={-900} width={2900} height={2900} fill="#8d8780" />
    <rect x={-900} y={1150} width={2900} height={800} fill="#4a4036" />
    {/* cabinet */}
    <rect x={500} y={360} width={480} height={800} fill="#c9c0b0" stroke={NR.black} strokeWidth={8} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={520} y={460 + i * 140} width={440} height={12} fill={NR.mid} />)}
    {/* only a few bottles left */}
    <rect x={560} y={410} width={30} height={50} rx={6} fill={NR.dark} />
    <rect x={850} y={690} width={34} height={60} rx={6} fill={NR.dark} />
    <rect x={892} y={706} width={24} height={44} rx={6} fill={NR.mid} />
    {/* dust lines on empty shelves */}
    {[0, 1, 3].map((i) => <path key={i} d={`M600,${452 + i * 140} h${120 + i * 40}`} stroke={NR.mid} strokeWidth={3} strokeDasharray="8 10" />)}
    <path d="M500,360 L360,300 L360,1080 L500,1160" fill="#a59a8a" stroke={NR.black} strokeWidth={6} />
    {/* doctor */}
    <g transform="translate(260 1160)">
      <rect x={-34} y={-150} width={28} height={150} fill={NR.dark} /><rect x={6} y={-150} width={28} height={150} fill={NR.dark} />
      <path d="M-64,-340 Q0,-360 64,-340 L76,-110 L-76,-110 Z" fill={NR.cream} stroke={NR.ink} strokeWidth={5} />
      <path d="M0,-340 V-120" stroke={NR.stone} strokeWidth={4} />
      <path d="M-20,-330 Q-30,-260 0,-240 Q30,-260 20,-330" fill="none" stroke={NR.dark} strokeWidth={5} />
      <path d={`M56,-320 L${150 + Math.sin(t * 0.08) * 6},-360`} stroke={NR.cream} strokeWidth={24} strokeLinecap="round" />
      <path d="M-56,-320 L-60,-180" stroke={NR.cream} strokeWidth={24} strokeLinecap="round" />
      <circle cy={-395} r={48} fill="#a59a8a" stroke={NR.ink} strokeWidth={4} />
      <path d="M-48,-405 Q-40,-452 0,-450 Q44,-452 48,-405 Q20,-430 -48,-405 Z" fill={NR.ink} />
      <circle cx={-14} cy={-398} r={5} fill={NR.ink} /><circle cx={14} cy={-398} r={5} fill={NR.ink} />
      <path d="M-14,-372 Q0,-380 14,-372" stroke={NR.ink} strokeWidth={4} fill="none" />
    </g>
  </g>
);

// two emergency workers on foot carrying a stretcher (moves with x)
const Stretcher: React.FC<{ x: number; t: number }> = ({ x, t }) => {
  const bob = Math.sin(t * 0.5) * 6;
  return (
    <g transform={`translate(${x} 0)`}>
      <NewsPerson x={-150} y={1240 + bob} s={0.85} seed={0} coat />
      <NewsPerson x={150} y={1240 - bob} s={0.85} seed={2} coat />
      <g transform={`translate(0 ${-250})`}>
        <path d={`M-200,${1240 + bob * 0.5} L200,${1240 - bob * 0.5}`} stroke={NR.black} strokeWidth={10} />
        <rect x={-150} y={1200} width={300} height={34} rx={10} fill={NR.cream} stroke={NR.black} strokeWidth={5} transform={`rotate(${-bob * 0.2} 0 1217)`} />
        <path d="M-140,1196 h280" stroke={NR.light} strokeWidth={14} strokeLinecap="round" />
      </g>
    </g>
  );
};

export const S4Hospital: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S4");
  const cAmb = c(8, 4), cEmerg = c(8, 5), cMed = c(8, 9), cDeliv = c(8, 10);
  const cGetting = c(9, 0), cHarder = c(9, 5), cEsp = c(9, 6), cFar = c(9, 10), cHosp = c(9, 12);
  const SHOTS = [
    { a: 0, k: "bay" }, { a: cEmerg - 4, k: "supply" }, { a: cMed - 4, k: "cabinet" },
    { a: cGetting - 4, k: "foot" }, { a: cEsp - 4, k: "map" }, { a: cHosp - 6, k: "alert" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode;

  if (shot.k === "bay") {
    view = (
      <NewsFrame f={f} age={age} sc={1.0} cy={860} world={<HospitalExt />}
        hero={<Hero x={900} y={1250} s={0.55} mood={f > cAmb ? "worried" : "confused"} aL={20} aR={20} look={-0.8} t={f} />}
        over={f >= cAmb - 4 ? <Headline age={f - (cAmb - 4)} text="EVEN HOSPITALS ARE AFFECTED!" y={190} size={78} delay={0} tilt={-2} /> : null} />
    );
  } else if (shot.k === "supply") {
    // HUD supply board: everything slides into the red
    const k = ramp(age, 6, 60);
    const panels = [
      { t: "MEDICINE STOCK", v: 0.85 - 0.62 * k },
      { t: "OXYGEN SUPPLY", v: 0.8 - 0.45 * k },
      { t: "BLOOD BANK", v: 0.75 - 0.5 * k },
    ];
    view = (
      <HudFrame f={f} red={ramp(age, 30, 70)}>
        <HT x={540} y={250} s={40} a="middle" c={k > 0.5 ? HC.red : HC.cy} ls={8}>CITY HOSPITAL · SUPPLY BOARD</HT>
        {panels.map((p, i) => {
          const low = p.v < 0.4;
          return (
            <g key={i}>
              <Gauge x={220 + i * 320} y={470} r={110} v={p.v} c={low ? HC.red : HC.cy} label={low ? "LOW" : "OK"} />
              <HT x={220 + i * 320} y={630} s={26} a="middle" c={low ? HC.red : HC.dim}>{p.t}</HT>
            </g>
          );
        })}
        <HudPanel x={110} y={720} w={860} h={140} c={age > 26 ? HC.red : HC.cy} title="AMBULANCES">
          <HT x={150} y={812} s={54} c={age > 26 ? HC.red : HC.cy} mono ls={0}>{age > 26 ? "UNAVAILABLE" : "CHECKING…"}</HT>
        </HudPanel>
        <HudPanel x={110} y={920} w={860} h={140} c={age > 44 ? HC.red : HC.cy} title="DELIVERIES">
          <HT x={150} y={1012} s={54} c={age > 44 ? HC.red : HC.cy} mono ls={0}>{age > 44 ? "NONE ARRIVING" : "SCHEDULED"}</HT>
        </HudPanel>
        <HudPanel x={110} y={1120} w={860} h={130} c={HC.or} title="EMERGENCY TRANSPORT">
          <HT x={150} y={1206} s={46} c={HC.or} mono ls={0}>{age > 54 ? "ON FOOT ONLY" : "…"}</HT>
        </HudPanel>
      </HudFrame>
    );
  } else if (shot.k === "cabinet") {
    const blink = Math.floor(f / 8) % 2 === 0;
    view = (
      <>
        <NewsFrame f={f} age={age} sc={1.05} cy={820} world={<Pharmacy t={f} />} />
        <HudFrame f={f} bg={false} noFrame>
          <g opacity={outCubic(ramp(age, 4, 12))}>
            <HudPanel x={120} y={220} w={620} h={150} c={HC.red} title="MEDICINE SUPPLY">
              <HT x={160} y={320} s={58} c={HC.red} mono ls={0}>{blink ? "▲ LOW" : "  LOW"}</HT>
            </HudPanel>
            {f >= cDeliv - 2 ? (
              <HudPanel x={340} y={420} w={620} h={130} c={HC.or} title="NEXT DELIVERY">
                <HT x={380} y={510} s={48} c={HC.or} mono ls={0}>UNKNOWN</HT>
              </HudPanel>
            ) : null}
          </g>
        </HudFrame>
      </>
    );
  } else if (shot.k === "foot") {
    // emergency workers carry a stretcher on foot along an empty street
    view = (
      <NewsFrame f={f} age={age} sc={1.2} cy={1080} world={<g><Street t={f} lit={0.3} /><Stretcher x={330 + age * 4} t={f} /></g>}
        hero={<Hero x={880} y={1060} s={0.55} mood="worried" aL={20} aR={20} look={-1} t={f} />}
        over={f >= cHarder - 2 ? <Headline age={f - (cHarder - 2)} text="HELP TAKES LONGER" y={300} size={96} delay={0} tilt={2} /> : null} />
    );
  } else if (shot.k === "map") {
    // a village far from the hospital: the long route on foot
    const route = "M820,420 C700,560 860,700 640,800 C420,900 560,1040 330,1120 C220,1160 200,1180 230,1200";
    const k = outCubic(ramp(age, 4, 46));
    view = (
      <HudFrame f={f} red={ramp(f, cFar, cFar + 20) * 0.6}>
        <HT x={540} y={250} s={38} a="middle" c={HC.cy} ls={8}>REGIONAL ACCESS MAP</HT>
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M120,${330 + i * 110} H960`} stroke={HC.dim} strokeWidth={1} opacity={0.4} />)}
        {/* hospital node */}
        <g transform="translate(820 420)">
          <rect x={-60} y={-60} width={120} height={120} fill={HC.cy} fillOpacity={0.15} stroke={HC.cy} strokeWidth={4} />
          <path d="M0,-38 V38 M-38,0 H38" stroke={HC.cy} strokeWidth={14} />
          <HT x={0} y={-80} s={26} a="middle" c={HC.cy}>NEAREST HOSPITAL</HT>
        </g>
        {/* village */}
        <g transform="translate(240 1180)">
          {[-60, 0, 60].map((x, i) => <path key={i} d={`M${x - 26},0 V-40 L${x},-66 L${x + 26},-40 V0 Z`} fill="none" stroke={HC.or} strokeWidth={4} />)}
          <HT x={130} y={-90} s={26} a="start" c={HC.or}>VILLAGE</HT>
        </g>
        <path d={route} fill="none" stroke={HC.dim} strokeWidth={3} strokeDasharray="4 14" />
        <path d={route} fill="none" stroke={HC.or} strokeWidth={6} strokeDasharray="22 16" pathLength={1000} style={{ strokeDasharray: `${k * 1000} 1000` }} />
        {f >= cFar - 4 ? (
          <HudPanel x={560} y={930} w={420} h={120} c={HC.red} title="ROUTE">
            <HT x={590} y={1012} s={40} c={HC.red} mono ls={0}>ON FOOT ONLY</HT>
          </HudPanel>
        ) : null}
        <g transform={`translate(${380 + (1 - k) * -150} ${1000})`} opacity={k}>
          <circle r={14} fill={HC.or} />
          <circle r={30 + (f % 20)} fill="none" stroke={HC.or} strokeWidth={3} opacity={1 - (f % 20) / 20} />
        </g>
      </HudFrame>
    );
  } else {
    // worldwide emergency alert, pulsing red
    const p = 0.5 + 0.5 * Math.sin(age * 0.5);
    view = (
      <HudFrame f={f} red={0.8 + 0.2 * p}>
        <circle cx={540} cy={760} r={300} fill="none" stroke={HC.red} strokeWidth={4} opacity={0.7} />
        <ellipse cx={540} cy={760} rx={300} ry={110} fill="none" stroke={HC.red} strokeWidth={2} opacity={0.5} />
        <ellipse cx={540} cy={760} rx={120} ry={300} fill="none" stroke={HC.red} strokeWidth={2} opacity={0.5} />
        {[[420, 640], [660, 700], [520, 860], [700, 900], [380, 820]].map(([x, y], i) => (
          <g key={i}><circle cx={x} cy={y} r={10} fill={HC.red} /><circle cx={x} cy={y} r={14 + ((age * 2 + i * 9) % 40)} fill="none" stroke={HC.red} strokeWidth={3} opacity={1 - ((age * 2 + i * 9) % 40) / 40} /></g>
        ))}
        <g transform={`translate(540 ${440}) scale(${0.95 + 0.08 * p})`}>
          <path d="M0,-120 L110,70 H-110 Z" fill={HC.red} fillOpacity={0.2} stroke={HC.red} strokeWidth={8} strokeLinejoin="round" />
          <HT x={0} y={44} s={130} a="middle" c={HC.red} mono ls={0}>!</HT>
        </g>
        <HT x={540} y={1150} s={62} a="middle" c={HC.red} ls={6}>GLOBAL EMERGENCY</HT>
        <HT x={540} y={1225} s={34} a="middle" c={HC.or} ls={6}>MEDICAL DELIVERIES DISRUPTED</HT>
      </HudFrame>
    );
  }

  return (
    <AbsoluteFill>
      {view}
      <NewsWipe f={f} at={SHOTS[3].a} />
      <Glitch f={f} k={SHOTS.some((s) => s.a > 0 && f >= s.a - 3 && f < s.a + 3 && s.k !== "foot") ? 1 : 0} />
    </AbsoluteFill>
  );
};
