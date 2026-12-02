// S5 — The dark side. A great woodblock wave and lightning crash over the festival ("here's the twist");
// a split print — the lit palace above, ordinary people in shadow below; a market of empty stalls where two
// groups tug over the last rice sack; a crowned leader on a guarded warehouse full of rice; a man offering
// silk and a fine chair is turned away from the medicine cabinet; then the long queue, where a woman shouts
// up at the leader.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { cam, ease, eio, lerp, pop, ramp } from "../kit/common";
import { Mountain, UK, UK_MIST, UkiDefs, UkiPrint, WaveCrest } from "../kit/uki";
import { Chair, Kai, Person } from "../kit/people";
import { Lightning, MedicineCabinet, Palace, RiceSack, Silk, Stall, Warehouse } from "../kit/x13_s45";
import { MistWipe } from "./S4Sharing";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { wcue } from "../timing";

const ink = { stroke: UK.sumi, strokeWidth: 3.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const NightSky: React.FC<{ f: number; storm?: number }> = ({ f, storm = 0 }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={1500} fill={UK.deep} />
    <rect x={-200} y={-200} width={1480} height={1500} fill="url(#uk-dusk)" opacity={0.45} />
    <g transform={`translate(${-(f * 0.8) % 80} 0)`} opacity={0.55}>
      {UK_MIST.map((d, i) => <path key={i} d={d} transform={`translate(0 ${300 + i * 110})`} fill="#3a4a66" stroke={UK.sumi} strokeWidth={2.4} />)}
    </g>
    {storm > 0 ? <rect x={-200} y={-200} width={1480} height={1500} fill="#f6e3a0" opacity={storm * 0.35} /> : null}
  </g>
);
const Ground: React.FC<{ c?: string }> = ({ c = "#4a4036" }) => (
  <path d="M-200,1180 Q540,1140 1280,1180 V2200 H-200 Z" fill={c} stroke={UK.sumi} strokeWidth={3.4} />
);

export const S5DarkSide: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cTwist = wcue(17, 3, "S5"), cNoMoney = wcue(18, 0, "S5"), cIneq = wcue(18, 5, "S5");
  const cScarce = wcue(19, 0, "S5"), cConflict = wcue(19, 5, "S5"), cPower = wcue(19, 6, "S5"), cMed = wcue(19, 13, "S5");
  const cWho = wcue(20, 0, "S5"), cYou = wcue(20, 2, "S5"), cFood = wcue(20, 8, "S5");
  const B = cNoMoney - 6, C = cScarce - 6, D = cPower - 6, E = cMed - 6, F = cWho - 8;
  const shot = f < B ? "A" : f < C ? "B" : f < D ? "C" : f < E ? "D" : f < F ? "E" : "F";
  return (
    <AbsoluteFill style={{ background: UK.deep }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><UkiDefs f={f} /></defs>
        {shot === "A" ? <ShotWave f={f} twist={cTwist} len={B} /> : null}
        {shot === "B" ? <ShotSplit f={f - B} len={C - B} ineq={cIneq - B} /> : null}
        {shot === "C" ? <ShotMarket f={f - C} len={D - C} conflict={cConflict - C} /> : null}
        {shot === "D" ? <ShotWarehouse f={f - D} len={E - D} /> : null}
        {shot === "E" ? <ShotMedicine f={f - E} len={F - E} /> : null}
        {shot === "F" ? <ShotQueue f={f - F} len={dur - F} you={cYou - F} talkTo={cFood + 12 - F} /> : null}
        {[C, D, E, F].map((at, i) => <MistWipe key={i} f={f} at={at} dir={i % 2 ? 1 : -1} />)}
        {[[B + 8, C + 42], [D + 8, E + 8]].map(([a, b], i) => {
          const k = Math.min(ease(ramp(f, a - 4, a + 6)), 1 - ease(ramp(f, b, b + 10)));
          return k > 0 ? <g key={i} opacity={k}><rect x={50} y={i ? 185 : 170} width={980} height={i ? 150 : 215} fill={UK.cream} stroke={UK.sumi} strokeWidth={5} /><rect x={62} y={i ? 197 : 182} width={956} height={i ? 126 : 191} fill="none" stroke={UK.ver} strokeWidth={3} /></g> : null;
        })}
        <UkiPrint />
      </svg>
      <Title text="NO MONEY DOESN'T MEAN NO POWER" f={f} from={B + 8} to={C + 30} look="uki" y={200} size={64} />
      <Title text="WHO GETS THE FOOD?" f={f} from={D + 8} to={E - 4} look="uki" y={210} size={72} />
      <LightCut f={f} dur={dur} inF={0} outF={12} color="#efe2c5" />
    </AbsoluteFill>
  );
};

// A — the twist: a great wave rears up and crashes across the frame, thunder and lightning; colour drains
const ShotWave: React.FC<{ f: number; twist: number; len: number }> = ({ f, twist, len }) => {
  const k = ease(ramp(f, 0, len));
  const flash = Math.max(0, 1 - Math.abs(f - twist) / 5);
  const shake = f > twist - 3 && f < twist + 10 ? Math.sin(f * 3) * 8 : 0;
  return (
    <g transform={`translate(${shake} 0)`}>
      <NightSky f={f} storm={flash} />
      <Mountain x={540} y={1100} w={1000} h={520} fill="#34383c" />
      <Lightning x={760} y={240} s={1.2} k={flash > 0.05 ? 1 : 0} />
      <rect x={-200} y={lerp(1300, 1020, k)} width={1480} height={1200} fill="url(#uk-sei)" stroke={UK.sumi} strokeWidth={4} />
      <g transform={`translate(${lerp(-500, 320, k)} ${lerp(1300, 1030, k)})`}>
        <WaveCrest x={0} y={0} s={4.2 * (0.7 + 0.3 * k)} />
      </g>
      <g transform={`translate(${lerp(-900, -160, k)} ${lerp(1330, 1060, k)})`}><WaveCrest x={0} y={0} s={2.6} /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = (i * 210 + f * 14) % 1300 - 100, y = 820 + Math.sin(f * 0.3 + i) * 80;
        return <circle key={i} cx={x} cy={y} r={14} fill={UK.cream} stroke={UK.sumi} strokeWidth={2.4} />;
      })}
    </g>
  );
};

// B — split print: lit palace above, people in shadow below; the dividing line draws on "inequality"
const ShotSplit: React.FC<{ f: number; len: number; ineq: number }> = ({ f, len, ineq }) => {
  const z = lerp(1.0, 1.08, eio(ramp(f, 0, len)));
  const split = ease(ramp(f, ineq - 8, ineq + 10));
  return (
    <g transform={cam(z, 540, 900, 540, 900)}>
      {/* upper half: golden evening, palace lit */}
      <rect x={-100} y={-100} width={1280} height={900} fill={UK.ochre} />
      <rect x={-100} y={-100} width={1280} height={900} fill="url(#uk-dusk)" opacity={0.6} />
      <circle cx={180} cy={330} r={70} fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
      <Palace x={560} y={760} s={1.15} lit={1} />
      {[[360, 760, "#5a2a4a"], [760, 760, UK.ver]].map(([x, y, c], i) => (
        <Person key={i} x={x as number} y={y as number} s={0.55} robe={c as string} robe2={UK.ochre} hat={i === 0 ? "crown" : "none"} hair="topknot" face="laugh" armR={60} />
      ))}
      {/* lower half: night shadow */}
      <rect x={-100} y={800} width={1280} height={1300} fill="#2a2e3a" />
      <path d="M-100,1260 Q540,1220 1180,1260 V2100 H-100 Z" fill="#3a3530" stroke={UK.sumi} strokeWidth={3} />
      {Array.from({ length: 7 }, (_, i) => (
        <Person key={i} x={120 + i * 140} y={1250 + (i % 2) * 20} s={0.6} robe={["#4a5a66", "#5a4a40", "#3a4a5a"][i % 3]} hair={i % 2 ? "bun" : "short"}
          face={i % 3 === 0 ? "sad" : "calm"} armL={10} armR={10} bob={Math.sin(f * 0.1 + i) * 2} />
      ))}
      {/* the dividing stroke */}
      <path d={`M-100,800 H${-100 + 1380 * split}`} stroke={UK.ver} strokeWidth={14} />
      <path d={`M-100,800 H${-100 + 1380 * split}`} stroke={UK.sumi} strokeWidth={4} />
    </g>
  );
};

// C — market with empty stalls; two groups tug over the last rice sack
const ShotMarket: React.FC<{ f: number; len: number; conflict: number }> = ({ f, len, conflict }) => {
  const z = lerp(1.08, 1.2, eio(ramp(f, 0, len)));
  const tug = Math.sin(f * 0.35) * 18 * ease(ramp(f, 8, 20));
  const heat = f > conflict - 4;
  return (
    <g transform={cam(z, 540, 1120, 540, 980)}>
      <NightSky f={f} />
      <Ground />
      {[[160, 1170, 0.75], [460, 1150, 1], [760, 1160, 1], [1000, 1180, 0.5]].map(([x, y, e], i) => (
        <Stall key={i} x={x} y={y} s={0.9} empty={e} c={[UK.ver, UK.indigo, UK.sage, UK.ver][i]} />
      ))}
      {/* left group */}
      {[0, 1, 2].map((i) => (
        <Person key={"l" + i} x={240 + tug - i * 90} y={1300 + i * 8} s={0.78} robe={[UK.indigo, "#4a5a66", UK.sage][i]} hair={i === 1 ? "bun" : "short"}
          face={heat ? "angry" : "shock"} armR={95} lean={-8 - i * 2} talk={heat && i === 0} t={f} />
      ))}
      {/* right group */}
      {[0, 1, 2].map((i) => (
        <Person key={"r" + i} x={840 + tug + i * 90} y={1300 + i * 8} s={0.78} robe={[UK.ver, "#5a4a40", UK.ochre][i]} hair={i === 2 ? "bun" : "topknot"} hat={i === 1 ? "kasa" : "none"}
          face={heat ? "angry" : "shock"} armL={95} lean={8 + i * 2} talk={heat && i === 0} t={f + 7} flip />
      ))}
      <path d={`M${330 + tug},1080 L${750 + tug},1080`} stroke={UK.tan} strokeWidth={8} />
      <RiceSack x={540 + tug} y={1110} s={1.2} rot={tug * 0.4} />
      {heat ? [0, 1, 2].map((i) => <path key={i} d={`M${420 + i * 120},${900 - (f % 10) * 2} l14,-30 l10,22 l14,-30`} fill="none" stroke={UK.ver} strokeWidth={6} strokeLinecap="round" />) : null}
    </g>
  );
};

// D — the crowned leader atop a guarded warehouse full of rice (food, land, ...)
const ShotWarehouse: React.FC<{ f: number; len: number }> = ({ f, len }) => {
  const z = lerp(1.25, 1.02, eio(ramp(f, 0, len)));
  return (
    <g transform={cam(z, 540, 900, 540, 900)}>
      <NightSky f={f} />
      {/* fenced fields = land */}
      <path d="M-200,1100 Q540,1060 1280,1100 V1400 H-200 Z" fill="#5f7a62" stroke={UK.sumi} strokeWidth={3} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-60 + i * 90},1100 v-40 M${-60 + i * 90},1080 h90`} {...ink} />)}
      <Ground />
      <Warehouse x={540} y={1180} s={1.2} open={ease(ramp(f, 4, 24))} />
      <Person x={540} y={752 - 8} s={0.9} robe="#5a2a4a" robe2={UK.ochre} hat="crown" hair="topknot" face="laugh" armL={100} armR={100 + Math.sin(f * 0.2) * 10} pattern="waves" />
      {[220, 860].map((x, i) => (
        <g key={x}>
          <Person x={x} y={1240} s={0.85} outfit="coat" robe={UK.iron} hat="helmet" hatC={UK.sumi} face="angry" armR={i ? 10 : 160} armL={i ? 160 : 10} />
          <path d={`M${x + (i ? -50 : 50)},1040 V${1260}`} {...ink} strokeWidth={6} />
          <path d={`M${x + (i ? -50 : 50) - 10},1040 l10,-30 l10,30 Z`} fill={UK.ver} {...ink} />
        </g>
      ))}
    </g>
  );
};

// E — medicine: a man offers silk and a fine chair but is refused; the cabinet is crossed out
const ShotMedicine: React.FC<{ f: number; len: number }> = ({ f, len }) => {
  const z = lerp(1.3, 1.4, eio(ramp(f, 0, len)));
  const refuse = ease(ramp(f, len * 0.45, len * 0.65));
  return (
    <g transform={cam(z, 540, 1050, 540, 900)}>
      <NightSky f={f} />
      <Ground c="#3a3530" />
      <MedicineCabinet x={760} y={1220} s={1.1} shut={refuse} />
      <Person x={900} y={1240} s={0.9} outfit="coat" robe={UK.iron} hat="helmet" hatC={UK.sumi} face="angry" armL={refuse > 0.5 ? 90 : 20} flip />
      <Person x={360} y={1240} s={0.95} robe="#4a5a66" hair="short" face={refuse > 0.5 ? "sad" : "think"} armR={70} armL={50}
        holdR={<Silk s={1.0} />} lean={refuse * -4} />
      <g transform="translate(200 1240)"><Chair s={1.2} /></g>
    </g>
  );
};

// F — the long queue; a woman shouts up at the leader; pull back to the whole unequal scene
const ShotQueue: React.FC<{ f: number; len: number; you: number; talkTo: number }> = ({ f, len, you, talkTo }) => {
  const z = lerp(1.35, 0.95, eio(ramp(f, 0, len)));
  const talking = f >= 0 && f <= talkTo;
  return (
    <g transform={cam(z, 420, 1080, 540, 900)}>
      <NightSky f={f} />
      <Ground />
      <Warehouse x={880} y={1180} s={0.95} sacks={12} />
      <Person x={880} y={800} s={0.7} robe="#5a2a4a" robe2={UK.ochre} hat="crown" hair="topknot" face={f > you ? "shock" : "laugh"} armL={30} />
      {Array.from({ length: 8 }, (_, i) => (
        <Person key={i} x={640 - i * 95} y={1260 + (i % 2) * 12} s={0.68} robe={["#4a5a66", "#5a4a40", "#3a4a5a", UK.indigo][i % 4]} hair={i % 3 === 0 ? "bun" : "short"}
          hat={i === 5 ? "kasa" : "none"} face={i === 2 ? "sad" : "calm"} armL={10} armR={10} bob={Math.sin(f * 0.12 + i) * 2} />
      ))}
      {/* the woman who speaks out */}
      <Person x={470} y={1300} s={0.85} robe={UK.ver} hair="bun" face={talking ? "angry" : "calm"} talk={talking} t={f} armR={talking ? 150 : 15} pattern="dots" />
      <Kai x={120} y={1320} s={0.8} face="shock" armR={20} />
      {f > you - 2 && talking ? <path d={`M540,1040 L${600 + (f % 6)},960`} stroke={UK.ver} strokeWidth={6} strokeLinecap="round" /> : null}
    </g>
  );
};
