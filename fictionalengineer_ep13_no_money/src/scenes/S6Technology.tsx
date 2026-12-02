// S6 — Would technology still exist? A woodblock lab with bubbling glassware and an observatory,
// an engineers' yard with meshing gears and a paper flying machine, then a long scroll pan from a small
// village across a river (a maglev tram on an arched bridge) into a future city of garden towers,
// wind turbines, solar terraces and a waterwheel generator — people carrying the work together.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { H, W, cam, clamp, eio, eout, lerp, ramp, stepF } from "../kit/common";
import { House, Mountain, UK, UK_MIST, UkiDefs, UkiPrint } from "../kit/uki";
import { Bridge, Observatory, Terraces, Village } from "../kit/x_s67";
import { Kai, Person } from "../kit/people";
import { Flask, FlyingMachine, Gear, Lantern, SolarPanel, Tower, Tram, Turbine, Waterwheel } from "../kit/x13_s67";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { wcue } from "../timing";

const SCI = { skin: "#f0c6a0", robe: UK.cream, robe2: UK.cream, obi: UK.sky, outfit: "coat" as const };

// paper-scroll wipe between shots: a cream band with an ink edge sweeps across (centred on `at`)
const ScrollWipe: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = (f - (at - 7)) / 14;
  if (t <= 0 || t >= 1) return null;
  const x = lerp(-1200, 1200, eio(t));
  return (
    <g>
      <rect x={x} y={-20} width={1080} height={H + 40} fill={UK.cream} />
      <rect x={x + 1080} y={-20} width={26} height={H + 40} fill={UK.tan} stroke={UK.sumi} strokeWidth={4} />
      <rect x={x - 26} y={-20} width={26} height={H + 40} fill={UK.tan} stroke={UK.sumi} strokeWidth={4} />
    </g>
  );
};

const Lab: React.FC<{ f: number; cTech: number }> = ({ f, cTech }) => {
  const st = stepF(f, 3);
  const z = lerp(1.0, 1.12, eio(ramp(f, 0, 100)));
  const idea = eout(ramp(f, 22, 40));
  return (
    <g transform={cam(z, 540, 860)}>
      {/* wall + window */}
      <rect x={-200} y={-200} width={W + 400} height={1300} fill={UK.cream} />
      <rect x={-200} y={-200} width={W + 400} height={1300} fill="url(#uk-asa)" opacity={0.18} />
      <clipPath id="s6win"><circle cx={760} cy={520} r={230} /></clipPath>
      <g clipPath="url(#s6win)">
        <rect x={500} y={260} width={520} height={520} fill="url(#uk-sky)" />
        <rect x={500} y={260} width={520} height={520} fill={UK.deep} opacity={0.55} />
        {[[600, 360], [700, 320], [880, 380], [820, 300], [940, 470], [650, 450]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + (i % 2) * 2} fill={UK.cream} opacity={0.6 + 0.4 * Math.sin(f * 0.2 + i)} />)}
        <Mountain x={700} y={760} w={520} h={260} />
        <Observatory x={880} y={760} s={0.9} tilt={-30 + Math.sin(st * 0.05) * 8} />
      </g>
      <circle cx={760} cy={520} r={230} fill="none" stroke={UK.sumi} strokeWidth={10} />
      <circle cx={760} cy={520} r={246} fill="none" stroke={UK.tan} strokeWidth={16} />
      {/* shelves */}
      <path d="M60,420 H400 M60,560 H400" stroke={UK.tan} strokeWidth={16} />
      <path d="M60,420 H400 M60,560 H400" stroke={UK.sumi} strokeWidth={3} />
      {[90, 150, 220, 300, 360].map((x, i) => <rect key={x} x={x} y={380 - (i % 2) * 14} width={32} height={40 + (i % 2) * 14} fill={[UK.ver, UK.indigo, UK.sage, UK.ochre, UK.rose][i]} stroke={UK.sumi} strokeWidth={3} />)}
      {[110, 250, 340].map((x, i) => <Flask key={x} x={x} y={560} s={0.45} c={[UK.rose, UK.sky, UK.ochre][i]} f={f + i * 10} />)}
      {/* lab table */}
      <rect x={-200} y={1040} width={W + 400} height={1000} fill={UK.tan} stroke={UK.sumi} strokeWidth={4} />
      <path d="M-200,1070 H1280" stroke={UK.sumi} strokeWidth={3} />
      {[1180, 1320, 1460, 1600, 1740].map((y) => <path key={y} d={`M-200,${y} Q540,${y - 14} 1280,${y}`} stroke="#9a6a3a" strokeWidth={4} fill="none" />)}
      <Flask x={420} y={1040} s={1.1} c={UK.sage} f={f} />
      <Flask x={560} y={1040} s={0.8} c={UK.ver} f={f + 12} />
      <Flask x={660} y={1040} s={0.95} c={UK.sky} f={f + 25} />
      {/* scientists */}
      <Person {...SCI} x={240} y={1040} s={1.25} hair="bun" hairC={UK.sumi} face={f > cTech - 10 ? "talk" : "think"} talk={f > cTech - 10} t={st}
        armR={lerp(20, 150, eout(ramp(f, 10, 30)))} holdR={<g transform="scale(0.5)"><Flask x={0} y={40} c={UK.rose} f={f} /></g>} />
      <Person {...SCI} x={850} y={1040} s={1.2} hair="short" hat="band" hatC={UK.ver} face="smile" armL={60} armR={30} flip />
      <Kai x={980} y={1300} s={1.0} face={f < 30 ? "shock" : "smile"} armR={lerp(10, 50, idea)} />
      {/* the idea: a glowing paper lantern pops above the first scientist */}
      {idea > 0 ? <g transform={`translate(240 ${560 - idea * 40}) scale(${idea})`}><Lantern x={0} y={0} s={1.6} c={UK.ochre} sway={Math.sin(f * 0.1) * 6} /></g> : null}
    </g>
  );
};

const Workshop: React.FC<{ f: number; age: number }> = ({ f, age }) => {
  const st = stepF(f, 3);
  const rot = st * 2.4;
  const lift = eio(ramp(age, 10, 60));
  const z = lerp(1.15, 1.0, eio(ramp(age, 0, 60)));
  return (
    <g transform={cam(z, 540, 820)}>
      <rect x={-200} y={-200} width={W + 400} height={1300} fill="url(#uk-sky)" />
      <rect x={-200} y={-200} width={W + 400} height={1300} fill={UK.cream} opacity={0.25} />
      {/* workshop shed with solar roof */}
      <path d="M40,1060 V760 H560 V1060 Z" fill={UK.cream} stroke={UK.sumi} strokeWidth={4} />
      <path d="M10,770 L300,600 L590,770 Z" fill={UK.tan} stroke={UK.sumi} strokeWidth={4} />
      {[110, 230, 350, 470].map((x, i) => <SolarPanel key={x} x={x} y={730 - (i === 1 || i === 2 ? 40 : 0)} s={0.8} glint={((f * 0.03 + i * 0.2) % 1)} />)}
      {/* meshing gears */}
      <Gear x={760} y={760} r={110} rot={rot} c={UK.ochre} teeth={12} />
      <Gear x={930} y={900} r={70} rot={-rot * 1.57 + 10} c={UK.ver} teeth={8} />
      <Gear x={650} y={960} r={60} rot={-rot * 1.83} c={UK.sage} teeth={7} />
      {/* ground */}
      <rect x={-200} y={1060} width={W + 400} height={1000} fill="url(#uk-hill)" stroke={UK.sumi} strokeWidth={4} />
      {[1200, 1400, 1600].map((y, i) => <path key={y} d={`M-200,${y} q120,-26 240,0 t240,0 t240,0 t240,0 t240,0 t240,0`} fill="none" stroke={UK.sumi} strokeWidth={2} opacity={0.35} />)}
      {/* engineers hammering */}
      {[{ x: 200, c: UK.indigo }, { x: 420, c: UK.iron }].map((e, i) => {
        const hit = Math.max(0, Math.sin(st * 0.5 + i * 2));
        return <Person key={i} x={e.x} y={1080} s={1.05} outfit="coat" robe={e.c} hat="helmet" hatC={UK.ochre} face="talk" talk t={st + i}
          armR={60 + hit * 70} holdR={<path d="M0,0 L30,-40 M18,-52 L44,-30" stroke={UK.sumi} strokeWidth={8} strokeLinecap="round" />} armL={20} />;
      })}
      {/* the flying machine lifts off */}
      <FlyingMachine x={lerp(720, 600, lift)} y={lerp(1020, 420, lift)} s={1.1} f={st} />
      <Kai x={930} y={1240} s={1.0} face={lift > 0.3 ? "laugh" : "shock"} armL={lift > 0.3 ? 150 : 20} armR={lift > 0.3 ? 150 : 20} />
    </g>
  );
};

// The long scroll: village (x≈0–900) → river + bridge (900–1500) → future city (1500–2700)
const Scroll: React.FC<{ f: number; age: number; dur: number }> = ({ f, age, dur }) => {
  const st = stepF(f, 3);
  const pan = eio(ramp(age, 6, dur - 18));
  const cx = lerp(0, 1700, pan);
  const tramX = lerp(600, 2300, ramp(age, 10, dur));
  const walk = st * 0.25;
  return (
    <g>
      <rect x={0} y={0} width={W} height={1300} fill="url(#uk-sky)" />
      <rect x={0} y={0} width={W} height={1300} fill="url(#uk-dusk)" opacity={0.6} />
      {/* far mountains: slow parallax */}
      <g transform={`translate(${-cx * 0.25} 0)`}>
        <Mountain x={300} y={880} w={700} h={420} />
        <Mountain x={1000} y={900} w={620} h={330} snow={false} />
        <Mountain x={1600} y={880} w={760} h={460} />
      </g>
      <g transform={`translate(${-cx * 0.5} 0)`}>
        {UK_MIST.map((d, i) => <path key={i} d={d} transform={`translate(${i * 700} ${260 + (i % 2) * 120})`} fill={UK.cream} stroke={UK.sumi} strokeWidth={2} opacity={0.85} />)}
      </g>
      {/* main layer */}
      <g transform={`translate(${-cx} 0)`}>
        <rect x={-100} y={980} width={3000} height={900} fill="url(#uk-hill)" stroke={UK.sumi} strokeWidth={4} />
        {/* village side */}
        <Terraces x={-60} y={1000} w={520} h={260} />
        <Village x={560} y={980} s={1.1} lit={0} />
        <House x={250} y={1080} s={1.0} />
        {/* river */}
        <path d="M940,980 C1000,1100 1080,1200 1060,1320 L1460,1320 C1480,1200 1420,1100 1380,980 Z" fill="url(#uk-sei)" stroke={UK.sumi} strokeWidth={4} />
        <Waterwheel x={1430} y={1110} r={80} rot={st * 3} />
        {/* arched bridge + maglev tram */}
        <Bridge x={1160} y={990} w={520} />
        <path d="M640,860 H2700" stroke={UK.sumi} strokeWidth={6} />
        {[700, 1000, 1300, 1600, 1900, 2200, 2500].map((px) => <path key={px} d={`M${px},860 V990`} stroke={UK.sumi} strokeWidth={6} />)}
        <Tram x={tramX} y={856} s={0.9} cars={3} />
        {/* future city */}
        {[[1700, 980, 7, UK.indigo], [1880, 1000, 9, UK.deep], [2080, 980, 6, UK.indigo], [2260, 1000, 8, UK.deep], [2460, 980, 7, UK.indigo]].map(([x, y, t, c], i) => (
          <Tower key={i} x={x as number} y={y as number} s={1.0} tiers={t as number} c={c as string} lit={1} />
        ))}
        {[1620, 2170, 2600].map((x, i) => <Turbine key={x} x={x} y={980} s={0.9 + (i % 2) * 0.2} rot={st * 4 + i * 40} />)}
        {[1650, 1780, 1910, 2040, 2170, 2300, 2430, 2560].map((x, i) => <SolarPanel key={x} x={x} y={1140 + (i % 2) * 30} s={0.9} glint={(f * 0.03 + i * 0.13) % 1} />)}
        {/* people carrying a big solar panel together */}
        <g transform={`translate(${lerp(1200, 2000, ramp(age, 0, dur))} 0)`}>
          {[-120, -40, 40, 120].map((px, i) => <Person key={i} x={px} y={1250} s={0.75} robe={[UK.sage, UK.ver, UK.indigo, UK.ochre][i]} outfit={i % 2 ? "robe" : "coat"} hat={i === 1 ? "kasa" : "band"} hatC={UK.ver} face="smile" armL={170} armR={170} walk={walk + i} />)}
          <g transform={`translate(0 ${Math.sin(walk * 2) * 3})`}>
            <path d="M-170,985 L-140,930 H140 L170,985 Z" fill={UK.deep} stroke={UK.sumi} strokeWidth={4} />
            {[-90, -30, 30, 90].map((px) => <path key={px} d={`M${px - 12},985 L${px + 8},930`} stroke={UK.sky} strokeWidth={2} />)}
            <path d="M-155,958 H155" stroke={UK.sky} strokeWidth={2} />
          </g>
        </g>
        {/* village farmer waving at the tram */}
        <Person x={420} y={1250} s={0.9} robe={UK.sage} hat="kasa" face="laugh" armR={150} />
      </g>
      {/* Kai walks along in the foreground, kept on screen */}
      <Kai x={lerp(220, 860, pan)} y={1290} s={0.9} walk={walk} face="smile" />
    </g>
  );
};

export const S6Technology: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cTech = wcue(22, 2, "S6"), cSoc = wcue(22, 7, "S6");
  const B = cTech - 4, C = cSoc - 4;
  return (
    <AbsoluteFill style={{ background: UK.cream }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <defs><UkiDefs f={f} /></defs>
        <rect width={W} height={H} fill={UK.cream} />
        {f < B ? <Lab f={f} cTech={cTech} /> : f < C ? <Workshop f={f} age={f - B} /> : <Scroll f={f} age={f - C} dur={dur - C} />}
        <ScrollWipe f={f} at={B} />
        <ScrollWipe f={f} at={C} />
        <UkiPrint />
      </svg>
      <Title text="WOULD CIVILISATION STILL ADVANCE?" f={f} from={12} to={C + 30} look="uki" y={190} size={66} />
      <LightCut f={f} dur={dur} inF={12} outF={12} />
    </AbsoluteFill>
  );
};
