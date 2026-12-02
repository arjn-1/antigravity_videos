// S6 — RANDOM EVENTS EVERYWHERE (Ukiyo-e 33 + Claymation 62).
// A: an ukiyo-e woodblock print of Vista Bay plaza, red "RANDOM EVENT!" seals stamping onto it.
// B: glitch into the clay street, with the same ukiyo-e skyline kept as a printed backdrop:
//    a dog starts following, a performer challenges a dance-off, a delivery cyclist rushes past,
//    a park marker glows, a street fair starts — then the hero begs for one normal day.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { wcue } from "../timing";
import { ClayDefs } from "../kit/clay";
import { UkiDefs, UkiPrint, Mountain, UK, ink } from "../kit/uki";
import { Person } from "../kit/people";
import { cam, clamp, ease, eio, lerp, pop, ramp, rng } from "../kit/common";
import { GameDefs, HudLayer, MissionPop, Prompt, Marker, GT, GU, GlitchBars, BIG } from "../game/ui";
import { Tree, Dog, Parcel, NPCS, CITY } from "../game/city";
import { Hero, HERO } from "../film/hero";

const S = "S6";
const T = {
  but: wcue(24, 0, S), random: wcue(24, 4, S), events: wcue(24, 5, S),
  dog: wcue(25, 1, S), stranger: wcue(25, 6, S), challenge: wcue(25, 10, S), side: wcue(25, 15, S), street: wcue(25, 22, S),
  dance: wcue(26, 0, S), now: wcue(26, 3, S),
  can: wcue(27, 0, S), normal: wcue(27, 5, S),
};
const CUT = T.events + 48; // ukiyo-e print → clay street

// ---------------- shared ukiyo-e skyline (original Vista Bay) ----------------
const TOWERS = [
  { x: 40, w: 150, h: 520, c: UK.indigo }, { x: 180, w: 120, h: 700, c: UK.ver }, { x: 290, w: 170, h: 430, c: UK.ochre },
  { x: 450, w: 130, h: 820, c: UK.deep }, { x: 570, w: 160, h: 560, c: UK.sage }, { x: 720, w: 120, h: 660, c: UK.ver },
  { x: 830, w: 180, h: 480, c: UK.indigo }, { x: 990, w: 140, h: 740, c: UK.ochre },
];
const Skyline: React.FC<{ base: number; f: number }> = ({ base, f }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={base + 400} fill={UK.cream} />
    <rect x={-400} y={-400} width={1900} height={base + 400} fill="url(#uk-sky)" />
    <circle cx={780} cy={base - 900} r={110} fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
    <Mountain x={300} y={base - 300} w={1100} h={560} />
    {TOWERS.map((t, i) => (
      <g key={i}>
        <path d={`M${t.x},${base} V${base - t.h} l${t.w / 2},-40 l${t.w / 2},40 V${base} Z`} {...ink} fill={t.c} strokeWidth={4} />
        {Array.from({ length: Math.floor(t.h / 80) }).map((_, j) => (
          <path key={j} d={`M${t.x + 16},${base - t.h + 40 + j * 80} H${t.x + t.w - 16}`} stroke={UK.cream} strokeWidth={6} opacity={0.75} />
        ))}
      </g>
    ))}
    {/* drifting mist bands */}
    {[0, 1, 2].map((i) => {
      const x = ((f * (0.6 + i * 0.3) + i * 500) % 1700) - 500;
      return <path key={i} d={`M${x},${base - 260 - i * 150} h420 q30,0 30,-28 q0,-28 30,-28 h240 q30,0 30,28 q0,28 -30,28 Z`} fill={UK.cream} stroke={UK.sumi} strokeWidth={2.5} opacity={0.95} />;
    })}
  </g>
);

// red hanko seal "RANDOM EVENT!"
const Seal: React.FC<{ x: number; y: number; t: number; rot?: number; s?: number; text?: string }> = ({ x, y, t, rot = -8, s = 1, text = "RANDOM EVENT!" }) => {
  if (t < 0) return null;
  const k = t < 6 ? 1.6 - (t / 6) * 0.6 : 1;
  const w = text.length * 34 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * k})`} opacity={clamp(t / 3)}>
      <rect x={-w / 2} y={-62} width={w} height={124} rx={10} fill={UK.ver} stroke={UK.sumi} strokeWidth={5} />
      <rect x={-w / 2 + 12} y={-50} width={w - 24} height={100} rx={6} fill="none" stroke={UK.cream} strokeWidth={4} />
      <text x={0} y={22} textAnchor="middle" fontFamily={BIG} fontSize={64} fill={UK.cream} letterSpacing={3}>{text}</text>
    </g>
  );
};

// ------------- A: the woodblock print ----------------
const PrintShot: React.FC<{ f: number }> = ({ f }) => {
  const z = lerp(1.0, 1.18, ease(f / CUT));
  const crowd = [
    { x: 120, robe: UK.indigo, face: "think" as const, walk: f * 0.25 },
    { x: 260, robe: UK.ver, face: "smile" as const },
    { x: 840, robe: UK.sage, face: "laugh" as const, armL: 150, armR: 150 },
    { x: 960, robe: UK.ochre, face: "calm" as const, walk: f * 0.2 + 2 },
  ];
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><UkiDefs f={f} /></defs>
        <g transform={cam(z, 540, 1050, 540, 1000)}>
          <Skyline base={1080} f={f} />
          {/* plaza paving */}
          <rect x={-300} y={1080} width={1700} height={900} fill="url(#uk-asa)" />
          <path d="M-300,1080 H1400" {...ink} strokeWidth={6} />
          {/* street-fair banner */}
          <path d="M650,1080 V780 M1060,1080 V780" {...ink} strokeWidth={8} />
          <path d="M650,800 Q855,860 1060,800 V880 Q855,940 650,880 Z" {...ink} fill={UK.cream} strokeWidth={4} />
          <text x={855} y={880} textAnchor="middle" fontFamily={BIG} fontSize={44} fill={UK.ver}>STREET FAIR</text>
          {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${690 + i * 80} ${720 - (i % 2) * 40 + Math.sin(f * 0.08 + i) * 10})`}>
            <path d="M0,0 Q-10,60 4,110" {...ink} strokeWidth={2} />
            <ellipse cx={0} cy={-30} rx={30} ry={36} {...ink} fill={[UK.ver, UK.ochre, UK.rose, UK.sage, UK.indigo][i]} strokeWidth={3} />
          </g>)}
          {crowd.map((p, i) => <Person key={i} x={p.x} y={1330} s={0.75} outfit="modern" robe={p.robe} face={p.face} walk={p.walk} armL={p.armL} armR={p.armR} t={f} />)}
          {/* the hero, ukiyo-e version (orange jacket, spiky dark hair) + the dog */}
          <Person x={520} y={1440} s={1.25} outfit="modern" robe={HERO.hoodie} robe2={HERO.hoodieD} pants={HERO.jeans} hair="short" face="shock" armL={40} armR={40} />
          <g transform="translate(330 1430) scale(0.8)">
            <path d="M-90,-60 Q0,-110 90,-60 Q110,-20 80,0 H-80 Q-110,-20 -90,-60 Z" {...ink} fill={UK.tan} strokeWidth={4} />
            <circle cx={95} cy={-90} r={42} {...ink} fill={UK.tan} strokeWidth={4} />
            <path d={`M-90,-60 q-40,${-30 + Math.sin(f * 0.6) * 20} -50,-60`} {...ink} strokeWidth={6} />
            <circle cx={108} cy={-96} r={5} fill={UK.sumi} />
          </g>
        </g>
        <UkiPrint />
        {/* vertical title cartouche */}
        <g transform="translate(1000 330) scale(0.8)">
          <rect x={-56} y={-40} width={112} height={560} fill={UK.cream} stroke={UK.sumi} strokeWidth={5} />
          {"VISTA BAY".split("").map((ch, i) => <text key={i} x={0} y={20 + i * 56} textAnchor="middle" fontFamily={BIG} fontSize={50} fill={UK.sumi}>{ch}</text>)}
        </g>
        <Seal x={300} y={760} t={f - T.random} rot={-10} s={0.75} text="DOG!" />
        <Seal x={840} y={640} t={f - T.random - 6} rot={8} s={0.75} text="FAIR!" />
        <Seal x={540} y={1000} t={f - T.events} rot={-5} s={1.1} />
        <MissionPop f={f} t0={T.but + 4} dur={CUT - T.but - 14} title="EVENTS NEARBY: 4" sub="Something is always happening" tag="RANDOM EVENT" c={GU.pink} y={520} />
      </svg>
    </AbsoluteFill>
  );
};

// ------------- B: the clay street ----------------
const GROUND = 1250;
const Bike: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  const w = f * 0.6;
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} -60)`}>
      <circle r={58} fill="none" stroke="#22252c" strokeWidth={14} />
      <path d={`M${Math.cos(w) * 50},${Math.sin(w) * 50} L${-Math.cos(w) * 50},${-Math.sin(w) * 50} M${Math.cos(w + 1.6) * 50},${Math.sin(w + 1.6) * 50} L${-Math.cos(w + 1.6) * 50},${-Math.sin(w + 1.6) * 50}`} stroke="#9aa0aa" strokeWidth={5} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      {wheel(-110)}{wheel(110)}
      <path d="M-110,-60 L-30,-150 L80,-150 L110,-60 M-30,-150 L0,-60 L80,-150 M80,-150 L70,-200 h40" fill="none" stroke="#e8433b" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
      {/* delivery box */}
      <rect x={-200} y={-330} width={150} height={130} rx={12} fill={CITY.mustard} />
      <text x={-125} y={-250} textAnchor="middle" fontFamily="'Lilita One'" fontSize={34} fill={CITY.ink}>ZOOM</text>
      <Hero x={-20} y={-130} s={0.5} sit mood="determined" pal={NPCS[3].pal} hair="cap" aL={-60} aR={-70} lean={14} />
    </g>
  );
};

const StreetShot: React.FC<{ f: number }> = ({ f }) => {
  const r = f; // local
  // hero walks in, then stops
  const heroX = lerp(170, 430, ease(ramp(r, CUT - 20, T.challenge)));
  const walking = r < T.challenge - 4;
  // dog appears with "dog", trots after the hero, sits for the final line
  const dogIn = ramp(r, T.dog - 10, T.dog + 20);
  const dogX = lerp(-260, heroX - 200, ease(dogIn));
  const dogSit = r > T.can - 30;
  // performer
  const perfK = ramp(r, T.stranger - 6, T.stranger + 14);
  const dancing = r > T.dance - 10 && r < T.can - 10;
  // cyclist zips right→left across the sidewalk
  const bikeT = ramp(r, T.side - 40, T.side + 40);
  const bikeX = lerp(1500, -500, bikeT);
  // camera
  const k1 = er2(r, T.side - 30, T.side + 10);   // wide reveal
  const k2 = er2(r, T.dance - 22, T.dance + 4);  // close on performer
  const k3 = er2(r, T.can - 24, T.can + 2);      // close on hero
  let z = lerp(1.35, 0.82, k1), fx = lerp(heroX + 60, 560, k1), fy = lerp(1030, 980, k1);
  z = lerp(z, 1.55, k2); fx = lerp(fx, 740, k2); fy = lerp(fy, 1040, k2);
  z = lerp(z, 1.55, k3); fx = lerp(fx, heroX - 40, k3); fy = lerp(fy, 1060, k3);
  const sway = Math.sin(r * 0.03) * 6;
  const camT = cam(z, fx + sway, fy, 540, 960);
  // backdrop parallax (printed ukiyo-e skyline behind the clay set)
  const bgT = `translate(${540 - (fx - 540) * 0.25} 960) scale(${0.75 + z * 0.25}) translate(-540 -1000)`;
  const intro = 1 - ramp(r, CUT, CUT + 16);
  const beat = Math.floor(r / 6) % 2;
  const danceArmL = dancing ? 60 + Math.sin(r * 0.5) * 90 : 20, danceArmR = dancing ? 60 + Math.cos(r * 0.5) * 90 : perfK > 0 ? 120 : 20;
  // dance-off prompt timer
  const timer = clamp(1 - (r - T.dance) / 70);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><UkiDefs f={0} /><ClayDefs f={r} /><GameDefs /></defs>
        <g transform={bgT}><Skyline base={1080} f={r} /></g>
        <g transform={camT}>
          {/* static clay set under one filter */}
          <g filter="url(#clay-bg)">
            <rect x={-300} y={1000} width={1700} height={GROUND - 1000} fill={CITY.walk} opacity={0} />
            <path d="M-300,1030 Q-60,930 330,1030 V1260 H-300 Z" fill={CITY.grass} />
            <rect x={-300} y={GROUND - 20} width={1700} height={190} fill={CITY.walk} />
            <rect x={-300} y={GROUND + 160} width={1700} height={30} fill={CITY.curb} />
            <rect x={-300} y={GROUND + 190} width={1700} height={500} fill={CITY.road} />
            {[-200, 120, 440, 760, 1080].map((x) => <rect key={x} x={x} y={GROUND + 400} width={160} height={22} rx={8} fill={CITY.roadL} />)}
            {/* fair stall */}
            <rect x={860} y={980} width={340} height={260} rx={12} fill={CITY.cream} />
            {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${860 + i * 68},960 h68 v40 q-34,24 -68,0 Z`} fill={i % 2 ? CITY.white : CITY.coral} />)}
            <path d="M700,1240 V700 M1200,1240 V700" stroke="#8a5a34" strokeWidth={18} />
            <path d="M700,720 Q950,780 1200,720 V810 Q950,870 700,810 Z" fill={CITY.mustard} />
            <text x={950} y={800} textAnchor="middle" fontFamily="'Lilita One'" fontSize={40} fill={CITY.ink}>VISTA BAY STREET FAIR</text>
          </g>
          <g filter="url(#clay-m)"><Tree x={-120} y={1080} s={0.85} /><Tree x={180} y={1060} s={0.7} c={CITY.grassD} /></g>
          {/* balloons */}
          <g filter="url(#clay-s)">
            {[0, 1, 2, 3].map((i) => {
              const bx = 760 + i * 120, by = 560 + Math.sin(r * 0.07 + i * 1.3) * 18 - (i % 2) * 50;
              return <g key={i}><path d={`M${bx},${by + 50} Q${bx - 12},${by + 120} ${bx + 4},${by + 170}`} stroke="#555" strokeWidth={3} fill="none" /><ellipse cx={bx} cy={by} rx={44} ry={54} fill={[CITY.coral, CITY.teal, CITY.mustard, CITY.plum][i]} /></g>;
            })}
          </g>
          {/* park mystery marker */}
          <Marker x={60} y={1110} f={r} c={GU.pink} s={0.8} label="???" k={ramp(r, T.side - 10, T.side + 6)} />
          <Marker x={950} y={1200} f={r + 20} c={GU.yel} s={0.7} label="FAIR" k={ramp(r, T.side - 4, T.side + 12)} />
          {/* performer */}
          {perfK > 0 ? <g filter="url(#clay-m)">
            <Hero x={760} y={GROUND} s={0.55} pal={NPCS[1].pal} hair="bun" mood={dancing ? "ecstatic" : "happy"} aL={danceArmL} aR={danceArmR}
              jump={dancing ? Math.abs(Math.sin(r * 0.25)) * 40 : 0} lean={dancing ? Math.sin(r * 0.25) * 10 : 0} t={r} talk={r > T.dance && r < T.now + 10} />
            {/* boombox */}
            <g transform={`translate(600 ${GROUND}) scale(${1 + (dancing && beat ? 0.06 : 0)})`}>
              <rect x={-80} y={-110} width={160} height={110} rx={14} fill="#3b4250" />
              <circle cx={-40} cy={-55} r={30} fill="#9aa0aa" /><circle cx={40} cy={-55} r={30} fill="#9aa0aa" />
              <path d="M-50,-110 Q0,-160 50,-110" fill="none" stroke="#3b4250" strokeWidth={10} />
            </g>
          </g> : null}
          {dancing ? [0, 1, 2].map((i) => {
            const t = (r * 2 + i * 30) % 90;
            return <text key={i} x={600 + (i - 1) * 50 + t * 0.6} y={GROUND - 150 - t * 2} fontSize={60} fill={GU.pink} opacity={1 - t / 90} fontFamily="Tektur">♪</text>;
          }) : null}
          {/* dog */}
          {dogIn > 0 ? <g filter="url(#clay-m)"><Dog x={dogX} y={GROUND + 10} s={0.62} walk={dogSit ? 0 : r * 0.5} tail={r * 0.9} /></g> : null}
          {dogIn > 0 && !dogSit ? <g transform={`translate(${dogX + 60} ${GROUND - 160})`}>
            <rect x={-70} y={-40} width={140} height={50} rx={12} fill={GU.panel} stroke={GU.yel} strokeWidth={3} />
            <GT x={0} y={-5} s={26} a="middle" c={GU.yel} mono>FOLLOWER +1</GT>
          </g> : null}
          {/* hero */}
          <g filter="url(#clay-m)">
            <Hero x={heroX} y={GROUND} s={0.55} t={r} walk={walking ? r * 0.3 : undefined}
              mood={r > T.can - 6 ? "worried" : r > T.dance ? "shocked" : r > T.dog + 10 ? "confused" : "happy"}
              aL={r > T.can - 6 ? 150 : 14} aR={r > T.can - 6 ? 150 : 14} look={r > T.stranger ? 1 : -0.5} talk={r > T.can && r < T.normal + 16} />
          </g>
          {/* parcel on the bike → cyclist */}
          {bikeT > 0 && bikeT < 1 ? <g>
            <g filter="url(#clay-m)"><Bike x={bikeX} y={GROUND + 130} f={r} /></g>
            {[0, 1, 2].map((i) => <path key={i} d={`M${bikeX + 230 + i * 40},${GROUND - 40 - i * 60} h${120 - i * 20}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
            <g transform={`translate(${bikeX - 80} ${GROUND - 420})`}>
              <rect x={-170} y={-52} width={340} height={78} rx={16} fill={GU.panel} stroke={GU.cy} strokeWidth={4} />
              <GT x={0} y={2} s={34} a="middle" c={GU.cy}>DELIVERY RUSH 0:{String(30 - Math.floor(bikeT * 8)).padStart(2, "0")}</GT>
            </g>
          </g> : null}
          <g filter="url(#clay-s)"><Parcel x={-260} y={GROUND + 60} s={0.5} /></g>
        </g>
        {/* dance-off prompt with timing bar */}
        {r > T.dance - 4 && r < T.can - 14 ? <g>
          <Prompt x={540} y={430} k={ramp(r, T.dance - 4, T.dance + 6)} keyLabel="←→" text="DANCE-OFF!" c={GU.pink} />
          <g transform="translate(290 500)">
            <rect x={0} y={0} width={500} height={30} rx={8} fill={GU.panel} stroke="#fff" strokeWidth={2} />
            <rect x={4} y={4} width={492 * timer} height={22} rx={6} fill={timer < 0.3 ? GU.red : GU.pink} />
            <GT x={250} y={74} s={30} a="middle" c="#fff" mono>{["←", "↑", "→", "↓"][Math.floor(r / 9) % 4]} {["→", "↓", "←", "↑"][Math.floor(r / 11) % 4]} {["↑", "←", "↓", "→"][Math.floor(r / 7) % 4]}</GT>
          </g>
        </g> : null}
        <HudLayer f={r} money={1250} map={{ f: r, ox: heroX * 0.2, markers: [
          { dx: -70, dy: -40, c: GU.pink, label: "?", pulse: true }, { dx: 80, dy: -20, c: GU.yel, label: "F" },
          { dx: 40, dy: 60, c: GU.cy, label: "D" }, { dx: -30, dy: 70, c: GU.pink, label: "♪" }] }} />
        <MissionPop f={r} t0={T.dog} dur={T.stranger - T.dog} title="A DOG IS FOLLOWING YOU" sub="Side event · Good boy detected" tag="RANDOM EVENT" c={GU.yel} y={520} />
        <MissionPop f={r} t0={T.side} dur={T.dance - T.side - 20} title="4 EVENTS ACTIVE" sub="Dance-off · Delivery · Park · Fair" tag="SIDE QUESTS" c={GU.pink} y={520} />
        {r > T.can - 2 ? <g transform={`translate(540 640) scale(${pop(r - T.can, 14)})`}>
          <rect x={-330} y={-60} width={660} height={92} rx={16} fill={GU.panel} stroke={GU.red} strokeWidth={4} />
          <GT x={0} y={4} s={40} a="middle" c={GU.red}>NORMAL DAY: NOT FOUND</GT>
        </g> : null}
        <GlitchBars f={r} k={intro > 0 && intro < 1 ? Math.sin(intro * Math.PI) : 0} />
      </svg>
    </AbsoluteFill>
  );
};
const er2 = (f: number, a: number, b: number) => eio(ramp(f, a, b));
void rng;

export const S6Random: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: UK.cream }}>
      {f < CUT + 10 ? <PrintShot f={f} /> : null}
      {f >= CUT - 6 ? <AbsoluteFill style={{ opacity: clamp((f - CUT + 6) / 12) }}><StreetShot f={f} /></AbsoluteFill> : null}
    </AbsoluteFill>
  );
};
