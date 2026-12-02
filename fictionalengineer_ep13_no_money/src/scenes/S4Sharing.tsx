// S4 — Would life become better? Ukiyo-e spring: a community garden under drifting blossom, baskets
// passed hand to hand, neighbours re-tiling a roof, a doctor and a teacher, a neighbour offering Kai food,
// then a lantern-lit festival at dusk; on "paradise, right?" the camera pushes in and Kai looks doubtful.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { cam, clamp, ease, eio, lerp, pop, ramp } from "../kit/common";
import { Mountain, UK, UK_MIST, UkiDefs, UkiPrint, House } from "../kit/uki";
import { Basket, Bread, Fish, Kai, Person, Potato } from "../kit/people";
import { GardenBed, Lantern, Petals, Roof, SakuraTree } from "../kit/x13_s45";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { wcue } from "../timing";

const ink = { stroke: UK.sumi, strokeWidth: 3.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// A cream mist band that sweeps across at a cut (k: 0→1 over ~12 frames, centred on the cut).
export const MistWipe: React.FC<{ f: number; at: number; dir?: number }> = ({ f, at, dir = 1 }) => {
  const k = ramp(f, at - 7, at + 7);
  if (k <= 0 || k >= 1) return null;
  const x = dir > 0 ? lerp(-1300, 1300, k) : lerp(1300, -1300, k);
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={-40} y={-40} width={1160} height={2000} fill={UK.cream} />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${dir > 0 ? 1120 : -40},${i * 230} q${dir * 60},40 0,80 q${dir * 60},40 0,80 q${dir * 50},30 0,70`} fill={UK.cream} stroke={UK.sumi} strokeWidth={4} />
      ))}
      {[...Array(9)].map((_, i) => (
        <path key={"b" + i} d={`M${dir > 0 ? -40 : 1120},${i * 230 + 100} q${-dir * 60},40 0,80 q${-dir * 60},40 0,80`} fill={UK.cream} stroke={UK.sumi} strokeWidth={4} />
      ))}
    </g>
  );
};

const Backdrop: React.FC<{ f: number; dusk?: number; hillC?: string }> = ({ f, dusk = 0, hillC = "#8aa878" }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={1400} fill={UK.cream} />
    <rect x={-200} y={-200} width={1480} height={1400} fill="url(#uk-sky)" opacity={1 - dusk * 0.4} />
    {dusk > 0 ? <rect x={-200} y={-200} width={1480} height={1400} fill="url(#uk-dusk)" opacity={dusk} /> : null}
    {dusk > 0 ? <rect x={-200} y={-200} width={1480} height={900} fill={UK.deep} opacity={dusk * 0.55} /> : null}
    <circle cx={820} cy={430} r={70} fill={UK.ver} opacity={0.9} />
    <Mountain x={300} y={980} w={900} h={460} />
    <g transform={`translate(${(f * 0.6) % 60 - 30} 0)`} opacity={0.9}>
      {UK_MIST.slice(0, 2).map((d, i) => <path key={i} d={d} transform={`translate(0 ${380 + i * 120})`} fill={UK.cream} stroke={UK.sumi} strokeWidth={2.6} />)}
    </g>
    <path d="M-200,1000 Q300,930 600,980 Q900,1020 1280,960 V2200 H-200 Z" fill={hillC} stroke={UK.sumi} strokeWidth={3.4} />
    <path d="M-200,1250 Q400,1200 1280,1260 V2200 H-200 Z" fill="#71906f" stroke={UK.sumi} strokeWidth={3} />
  </g>
);

export const S4Sharing: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cShare = wcue(14, 2, "S4"), cHelp = wcue(14, 4, "S4"), cSkills = wcue(14, 7, "S4");
  const cNeed = wcue(15, 0, "S4"), cTake = wcue(15, 3, "S4"), cEnd15 = wcue(15, 6, "S4") + 10;
  const cSounds = wcue(16, 0, "S4"), cRight = wcue(16, 3, "S4");
  const B = cShare - 16, C = cHelp - 14, D = cSkills + 6, E = cNeed - 6, F = cSounds - 6;
  const shot = f < B ? "A" : f < C ? "B" : f < D ? "C" : f < E ? "D" : f < F ? "E" : "F";
  return (
    <AbsoluteFill style={{ background: UK.cream }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><UkiDefs f={f} /></defs>
        {shot === "A" ? <ShotGarden f={f} /> : null}
        {shot === "B" ? <ShotBaskets f={f - B} len={C - B} /> : null}
        {shot === "C" ? <ShotRoof f={f - C} len={D - C} /> : null}
        {shot === "D" ? <ShotSkills f={f - D} len={E - D} /> : null}
        {shot === "E" ? <ShotOffer f={f - E} talkFrom={cNeed - E} talkTo={cEnd15 - E} take={cTake - E} /> : null}
        {shot === "F" ? <ShotFestival f={f - F} len={dur - F} right={cRight - F} /> : null}
        {shot !== "F" ? <Foreground f={f} /> : <FestivalFore f={f} />}
        <Petals f={f} n={shot === "F" ? 12 : 26} />
        {[B, C, D, E, F].map((at, i) => <MistWipe key={i} f={f} at={at} dir={i % 2 ? -1 : 1} />)}
        <UkiPrint />
      </svg>
      <Title text="A WORLD BUILT ON SHARING?" f={f} from={14} to={B + 40} look="uki" y={200} size={70} />
      <Title text="PARADISE?" f={f} from={cSounds + 10} to={dur - 8} look="uki" y={210} size={92} />
      <LightCut f={f} dur={dur} inF={10} outF={0} />
    </AbsoluteFill>
  );
};

// Foreground band under the subtitles: grass tufts, vegetables and a blossom branch (screen space)
const Foreground: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <path d="M-20,1600 Q300,1560 620,1590 Q860,1610 1100,1570 V1940 H-20 Z" fill="#4f6e55" stroke={UK.sumi} strokeWidth={3.4} />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${i * 80 + 20},1640 q-12,-50 4,-70 q4,40 6,70 q10,-46 24,-56 q-6,40 -10,56`} fill="#71906f" stroke={UK.sumi} strokeWidth={2.4} />)}
    <g transform="translate(160 1760)"><Basket s={1.3} c={UK.ver} /></g>
    <g transform="translate(880 1780)"><Basket s={1.2} /></g>
    <path d={`M1100,1500 Q900,${1540 + Math.sin(f * 0.04) * 8} 700,1680`} fill="none" stroke="#5a4030" strokeWidth={14} strokeLinecap="round" />
    {[[960, 1515], [860, 1570], [780, 1620], [1010, 1470]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y + Math.sin(f * 0.04) * 6} rx={44} ry={32} fill={i % 2 ? "#f3c1c6" : UK.rose} {...ink} />)}
  </g>
);
const FestivalFore: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <path d="M-20,1600 Q540,1560 1100,1600 V1940 H-20 Z" fill="#3f5a48" stroke={UK.sumi} strokeWidth={3.4} />
    {[120, 360, 720, 960].map((x, i) => <Lantern key={x} x={x} y={1680 + (i % 2) * 40} s={1.1} glow={0.8 + 0.2 * Math.sin(f * 0.2 + i)} />)}
  </g>
);

// A — community garden, neighbours tending beds, Kai wandering in
const ShotGarden: React.FC<{ f: number }> = ({ f }) => {
  const z = lerp(1.0, 1.12, eio(ramp(f, 0, 90)));
  const kx = lerp(-80, 330, ease(ramp(f, 4, 70)));
  return (
    <g transform={cam(z, 540, 1000, 540, 960)}>
      <Backdrop f={f} />
      <SakuraTree x={110} y={1080} s={1.1} seed={3} sway={Math.sin(f * 0.05) * 6} />
      <SakuraTree x={980} y={1060} s={1.0} seed={7} sway={Math.sin(f * 0.05 + 1) * 6} />
      <GardenBed x={180} y={1110} w={720} grow={0.7 + 0.3 * ease(ramp(f, 0, 60))} seed={1} />
      <GardenBed x={120} y={1210} w={840} grow={0.6 + 0.4 * ease(ramp(f, 10, 70))} c="#4f6e55" seed={2} />
      <Person x={500} y={1180} s={0.78} robe={UK.sage} hat="kasa" hair="topknot" face="smile" armR={60 + Math.sin(f * 0.3) * 20} />
      <Person x={740} y={1180} s={0.78} robe={UK.ver} hair="bun" face="laugh" armL={70 + Math.sin(f * 0.25 + 1) * 15} holdL={<Basket s={0.7} />} pattern="dots" />
      <Person x={880} y={1290} s={0.86} robe={UK.indigo} hat="band" hatC={UK.ver} face="smile" armR={40 + Math.sin(f * 0.35) * 25} pattern="waves" />
      <Kai x={kx} y={1300} s={0.9} walk={f < 70 ? f * 0.22 : undefined} face={f < 70 ? "calm" : "smile"} armR={f > 70 ? 40 : 12} />
    </g>
  );
};

// B — a line of neighbours passing baskets hand to hand; camera pans along the line
const ShotBaskets: React.FC<{ f: number; len: number }> = ({ f, len }) => {
  const pan = lerp(0, -380, eio(ramp(f, 0, len)));
  const people = [
    { robe: UK.sage, hat: "kasa" as const, hair: "topknot" as const },
    { robe: UK.ver, hat: "none" as const, hair: "bun" as const },
    { robe: UK.indigo, hat: "band" as const, hair: "short" as const },
    { robe: "#7a6a9a", hat: "none" as const, hair: "long" as const },
    { robe: UK.ochre, hat: "kasa" as const, hair: "topknot" as const },
  ];
  const items = [<Basket key="b" s={0.8} />, <Fish key="f" s={0.9} />, <Bread key="r" s={0.9} />, <Basket key="c" s={0.8} c={UK.ver} />];
  return (
    <g transform={`translate(${pan} 0)`}>
      <g transform={cam(1.1, 700, 1000, 540, 960)}><Backdrop f={f} /></g>
      {people.map((p, i) => {
        const x = 160 + i * 230;
        const phase = (f * 0.09 + i * 0.9) % (Math.PI * 2);
        const reach = Math.sin(phase);
        return <Person key={i} x={x} y={1240} s={0.95} robe={p.robe} hat={p.hat} hair={p.hair} hatC={UK.tan}
          face={i % 2 ? "laugh" : "smile"} armR={60 + reach * 30} armL={40 - reach * 20} pattern={i === 2 ? "waves" : i === 0 ? "stripes" : "none"} />;
      })}
      {items.map((it, k) => {
        // each item travels along the chain of hands
        const t = ((f * 0.022 + k * 0.25) % 1) * 4;
        const i = Math.floor(t), u = t - i;
        const x = 160 + i * 230 + 90 + u * 140, y = 1080 - Math.sin(u * Math.PI) * 40;
        return <g key={k} transform={`translate(${x} ${y})`}>{it}</g>;
      })}
    </g>
  );
};

// C — neighbours re-tiling a house roof together
const ShotRoof: React.FC<{ f: number; len: number }> = ({ f, len }) => {
  const z = lerp(1.25, 1.1, eio(ramp(f, 0, len)));
  const done = ease(ramp(f, 4, len - 4));
  const ham = Math.abs(Math.sin(f * 0.5));
  return (
    <g transform={cam(z, 540, 950, 540, 900)}>
      <Backdrop f={f} />
      <path d="M250,1250 V980 H830 V1250 Z" fill={UK.cream} {...ink} />
      <path d="M480,1250 V1100 H600 V1250 Z" fill={UK.tan} {...ink} />
      {[310, 700].map((x) => <path key={x} d={`M${x},1060 h80 v70 h-80 Z M${x + 40},1060 v70 M${x},1095 h80`} fill="#e9d9b0" {...ink} />)}
      <Roof x={250} y={820} w={580} done={done} />
      {/* ladder */}
      <path d="M180,1260 L300,880 M230,1270 L350,890" {...ink} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${190 + i * 19},${1230 - i * 60} l50,8`} {...ink} strokeWidth={5} />)}
      <Person x={430} y={900} s={0.7} robe={UK.indigo} hat="band" hatC={UK.ver} face="smile" armR={110 + ham * 40} lean={-8} />
      <Person x={680} y={930} s={0.7} robe={UK.sage} hat="kasa" hair="topknot" face="laugh" armL={110 + (1 - ham) * 40} lean={10} />
      <Person x={270} y={1100} s={0.72} robe={UK.ver} hair="bun" face="smile" armR={150} lean={-18} />
      <Person x={880} y={1320} s={0.8} robe={UK.ochre} hat="kasa" face="calm" armL={60} holdL={<path d="M-30,-10 h60 v18 h-60 Z" fill={UK.indigo} stroke={UK.sumi} strokeWidth={3} />} />
      {/* hammer sparks */}
      {ham > 0.9 ? <path d="M470,780 l18,-18 M480,800 l26,-4 M460,770 l0,-24" {...ink} strokeWidth={4} /> : null}
    </g>
  );
};

// D — skills: a doctor treating a patient (left), a teacher with children under a tree (right)
const ShotSkills: React.FC<{ f: number; len: number }> = ({ f, len }) => {
  const pan = lerp(80, -420, eio(ramp(f, 4, len - 4)));
  return (
    <g transform={`translate(${pan} 0)`}>
      <g transform="translate(-200 0) scale(1.3 1)"><Backdrop f={f} /></g>
      {/* doctor's clinic */}
      <path d="M40,1270 V940 H520 V1270 Z" fill={UK.cream} {...ink} />
      <path d="M10,950 L280,840 L550,950 Z" fill={UK.iron} {...ink} />
      <rect x={250} y={880} width={60} height={40} fill={UK.cream} {...ink} />
      <path d="M268,900 h24 M280,888 v24" stroke={UK.ver} strokeWidth={6} />
      <Person x={200} y={1250} s={0.9} robe={UK.cream} robe2={UK.cream} obi={UK.ver} hair="short" hat="band" hatC={UK.ver} face="calm"
        armR={70 + Math.sin(f * 0.2) * 10} />
      <Person x={380} y={1250} s={0.82} robe={UK.indigo} face={f > len * 0.5 ? "smile" : "sad"} armL={50} lean={-4} pattern="waves" />
      <path d="M330,1050 q20,-10 40,0" stroke={UK.cream} strokeWidth={12} opacity={ease(ramp(f, 10, 30))} />
      {/* teacher under the blossom tree */}
      <SakuraTree x={940} y={1260} s={1.2} seed={11} sway={Math.sin(f * 0.05) * 6} />
      <rect x={1040} y={960} width={190} height={130} fill="#2f4a3c" {...ink} />
      <path d={`M1060,1000 h${70 * ease(ramp(f, 6, 30))} M1060,1030 h${110 * ease(ramp(f, 16, 40))} M1060,1060 h${50 * ease(ramp(f, 26, 50))}`} stroke={UK.cream} strokeWidth={5} />
      <Person x={1150} y={1260} s={0.9} robe={UK.sage} hair="bun" face="talk" talk t={f} armL={120 + Math.sin(f * 0.15) * 10} />
      {[0, 1, 2].map((i) => (
        <Person key={i} x={830 + i * 100} y={1300} s={0.55} robe={[UK.ver, UK.ochre, "#7a6a9a"][i]} hair={i === 1 ? "bun" : "short"}
          face={(Math.floor(f / 20) + i) % 3 === 0 ? "laugh" : "smile"} armR={i === 1 && f % 40 < 20 ? 160 : 15} />
      ))}
    </g>
  );
};

// E — the neighbour offers Kai a basket: "Need some food? Take what you need!"
const ShotOffer: React.FC<{ f: number; talkFrom: number; talkTo: number; take: number }> = ({ f, talkFrom, talkTo, take }) => {
  const z = lerp(1.5, 1.62, eio(ramp(f, 0, 80)));
  const talking = f >= talkFrom && f <= talkTo;
  const give = ease(ramp(f, take - 4, take + 14));
  return (
    <g transform={cam(z, 540, 1040, 540, 900)}>
      <Backdrop f={f} />
      <SakuraTree x={160} y={1180} s={0.9} seed={5} sway={Math.sin(f * 0.05) * 6} />
      <GardenBed x={600} y={1220} w={420} seed={3} />
      <Person x={430} y={1240} s={0.95} robe={UK.ver} hair="bun" face={talking ? "talk" : "smile"} talk={talking} t={f} pattern="dots"
        armR={lerp(50, 80, give)} holdR={give < 0.9 ? <Basket s={0.9} /> : undefined} />
      <Kai x={680} y={1240} s={0.95} face={give > 0.5 ? "laugh" : "shock"} armL={lerp(15, 75, give)} holdL={give >= 0.9 ? <Basket s={0.9} /> : undefined} flip />
      {f < 20 ? null : <g opacity={ease(ramp(f, 20, 30))}><Potato x={560} y={1010 - Math.sin(f * 0.2) * 6} /></g>}
    </g>
  );
};

// F — festival at dusk: lanterns, a ring of dancers, Kai joins; slow push-in; Kai's doubtful look on "right?"
const ShotFestival: React.FC<{ f: number; len: number; right: number }> = ({ f, len, right }) => {
  const z = lerp(1.0, 1.32, eio(ramp(f, 0, len)));
  const doubt = f >= right - 2;
  const dancers = [UK.sage, UK.ver, UK.indigo, "#7a6a9a", UK.ochre, UK.rose];
  return (
    <g transform={cam(z, 560, 1050, 540, 960)}>
      <Backdrop f={f} dusk={1} hillC="#5f7a62" />
      {/* lantern strings */}
      {[[-60, 780, 1140, 760], [-60, 880, 1140, 900]].map(([x0, y0, x1, y1], i) => (
        <g key={i}>
          <path d={`M${x0},${y0} Q540,${(y0 + y1) / 2 + 90} ${x1},${y1}`} fill="none" stroke={UK.sumi} strokeWidth={3} />
          {Array.from({ length: 8 }, (_, k) => {
            const t = (k + 0.5) / 8, x = lerp(x0, x1, t), y = lerp(y0, y1, t) + Math.sin(t * Math.PI) * 90 * 0.9;
            return <Lantern key={k} x={x} y={y} s={0.7} glow={0.8 + 0.2 * Math.sin(f * 0.2 + k)} swing={Math.sin(f * 0.08 + k) * 6} />;
          })}
        </g>
      ))}
      {/* festival stalls / roofs */}
      <House x={150} y={1150} s={1.3} lit={1} />
      <House x={930} y={1140} s={1.2} lit={1} />
      {/* ring of dancers */}
      {dancers.map((c, i) => {
        const a = f * 0.035 + (i / dancers.length) * Math.PI * 2;
        const x = 560 + Math.cos(a) * 280, y = 1230 + Math.sin(a) * 50;
        return { i, c, x, y, d: Math.sin(a) };
      }).sort((p, q) => p.d - q.d).map(({ i, c, x, y }) => (
        <Person key={i} x={x} y={y} s={0.72 + 0.08 * ((y - 1180) / 100)} robe={c} hair={i % 2 ? "bun" : "topknot"} hat={i === 4 ? "kasa" : "none"}
          face="laugh" armL={140 + Math.sin(f * 0.3 + i) * 25} armR={130 + Math.cos(f * 0.3 + i) * 25} bob={-Math.abs(Math.sin(f * 0.3 + i)) * 8} pattern={i % 3 === 0 ? "dots" : "none"} />
      ))}
      <Kai x={560} y={1300} s={0.85} face={doubt ? "think" : "laugh"} armL={doubt ? 20 : 150 + Math.sin(f * 0.3) * 20} armR={doubt ? 140 : 150 + Math.cos(f * 0.3) * 20}
        bob={doubt ? 0 : -Math.abs(Math.sin(f * 0.3)) * 10} />
      {doubt ? <g opacity={ease(ramp(f, right, right + 8))}><text x={640} y={880} fontFamily="Gloock" fontSize={90} fill={UK.ver} stroke={UK.sumi} strokeWidth={3}>?</text></g> : null}
    </g>
  );
};
