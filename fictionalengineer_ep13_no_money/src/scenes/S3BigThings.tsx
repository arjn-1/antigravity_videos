// S3 — How would big things work? Quick prints of a clinic, a school and a workshop, then a giant bridge
// being built by hundreds of workers. A lone barterer's fish can't pay for a bridge; a community agreement
// board organises the work (food, building, care, plans). The engineer needs a hundred workers; one asks,
// "what do we get in return?" — WHO GETS WHAT?
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { UK, UK_MIST, Mountain, UkiDefs, UkiPrint } from "../kit/uki";
import { Fish, Kai, Person } from "../kit/people";
import { Cart, Hammer, LiftCrane, MistWipe, Panel, Scaffold, ScrollPlan, Waterwheel } from "../kit/x13_s23";
import { Bridge, Seal, Village } from "../kit/x_s67";
import { cam, clamp, ease, eio, lerp, pop, ramp, rng } from "../kit/common";
import { Title } from "../kit/text";
import { fr, sceneFrom, timing, wcue } from "../timing";

const lineEnd = (l: number) => fr(timing.lines[l].end) - sceneFrom("S3");
const ENGINEER = { outfit: "coat" as const, robe: UK.iron, robe2: "#4a4f55", hat: "helmet" as const, hatC: UK.ochre, hair: "short" as const, skin: "#f0c6a0", pants: UK.indigo };
const WORKER = { robe: UK.tan, robe2: "#a06f3e", hat: "band" as const, hatC: UK.indigo, hair: "topknot" as const, skin: "#d9a57a", pants: UK.iron };
const DOCTOR = { robe: "#f4efe2", robe2: "#e2dccb", hair: "bun" as const, skin: "#f0c6a0", obi: UK.ver };
const FARMER = { robe: UK.sage, robe2: "#5d7a5b", hat: "kasa" as const, hatC: UK.ochre, hair: "topknot" as const, skin: "#e8b890" };
const FISHER = { robe: UK.indigo, pattern: "waves" as const, hat: "band" as const, hatC: UK.ver, hair: "short" as const, skin: "#d9a57a" };

const R = rng(31);
const CREW = Array.from({ length: 70 }, (_, i) => {
  const onDeck = i < 30;
  const t = R();
  const x = onDeck ? 420 + t * 900 : 100 + R() * 2200;
  const deckY = (xx: number) => 1150 - 1800 * 0.42 * (1 - ((xx - 1200) / 900) ** 2) * 0.5 - 4;
  const y = onDeck ? deckY(x) : i < 50 ? 1560 + R() * 120 : 1000 - R() * 40;
  return { x, y, ph: R() * 6.28, c: [UK.tan, UK.indigo, UK.sage, UK.ver, UK.rose][i % 5], s: onDeck ? 0.2 : i < 50 ? 0.3 : 0.16, hat: i % 3 === 0 ? "kasa" : "band" };
});

export const S3BigThings: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S3");
  const cHosp = c(9, 3), cSch = c(9, 4), cFac = c(9, 5), cGiant = c(9, 7);
  const cBart = c(10, 0), cEnough = c(10, 5), cComm = c(10, 6), cSys = c(10, 9), cOrg = c(10, 11), cDist = c(10, 14), cRes = c(10, 15);
  const cEng = c(11, 0), cHund = c(11, 3), cEngEnd = lineEnd(11);
  const cWork = c(12, 0), cRet = c(12, 7), cWorkEnd = lineEnd(12);

  const shot = f < cGiant - 2 ? "A" : f < cBart ? "B" : f < cComm ? "C" : f < cEng ? "D" : f < cWork ? "E" : "F";
  const age = { A: f, B: f - cGiant + 2, C: f - cBart, D: f - cComm, E: f - cEng, F: f - cWork }[shot];

  let z = 1, fx = 1200, fy = 1250;
  if (shot === "B") { const k = eio(ramp(age, 0, cBart - cGiant)); z = lerp(1.7, 0.5, k); fx = lerp(1300, 1200, k); fy = lerp(1080, 1250, k); }
  if (shot === "C") { z = lerp(1.05, 1.15, ramp(age, 0, 60)); fx = 700; fy = 1420; }
  if (shot === "D") { z = lerp(0.85, 0.95, ramp(age, 0, 120)); fx = lerp(900, 1100, ramp(age, 0, 120)); fy = 1420; }
  if (shot === "E" || shot === "F") { z = 1.2; fx = 1200; fy = 1500; }
  const tf = cam(z, fx, fy, 540, 900);
  const tfBack = cam(0.5 + z * 0.25, 1200, 900, 540, 640);
  const build = lerp(0.45, 0.8, ramp(f, cGiant, dur));

  const site = (
    <g>
      {/* far bank */}
      <rect x={-800} y={900} width={4000} height={260} fill="#8aa878" stroke={UK.sumi} strokeWidth={3} />
      <Village x={300} y={980} s={0.9} />
      <Village x={2100} y={990} s={0.8} />
      {/* river */}
      <rect x={-800} y={1120} width={4000} height={380} fill="url(#uk-sei)" />
      <path d="M-800,1120 H3200 M-800,1500 H3200" stroke={UK.sumi} strokeWidth={4} />
      {/* the bridge under construction (revealed left→right as work proceeds) */}
      <clipPath id="s3build"><rect x={-100} y={0} width={300 + 1800 * build} height={2000} /></clipPath>
      <g clipPath="url(#s3build)"><Bridge x={1200} y={1150} w={1800} /></g>
      {/* timber centring under the unfinished part */}
      <path d={`M${300 + 1800 * build},1150 Q${(300 + 1800 * build + 2100) / 2},${1150 - 260} 2100,1150`} fill="none" stroke={UK.tan} strokeWidth={10} strokeDasharray="30 14" />
      <Scaffold x={300 + 1800 * build - 60} y={1150} w={260} h={360} cols={4} rows={5} />
      <LiftCrane x={300 + 1800 * build - 220} y={1150} s={0.9} lift={0.5 + 0.5 * Math.sin(f * 0.05)} swing={Math.sin(f * 0.03) * 4} />
      <LiftCrane x={1950} y={1150} s={0.8} lift={0.5 + 0.5 * Math.sin(f * 0.05 + 2)} swing={Math.sin(f * 0.03 + 1) * 4} />
      {/* near bank */}
      <rect x={-800} y={1500} width={4000} height={900} fill="#dcc79c" stroke={UK.sumi} strokeWidth={3} />
      {/* stone block hauled on rollers by a team */}
      {(() => {
        const bx = 1500 - ((f * 1.2) % 600);
        return (
          <g>
            <rect x={bx} y={1600} width={130} height={90} fill="#9aa0a6" stroke={UK.sumi} strokeWidth={3} />
            {[0, 1, 2].map((i) => <circle key={i} cx={bx + 20 + i * 45} cy={1700} r={12} fill={UK.tan} stroke={UK.sumi} strokeWidth={2.4} />)}
            <path d={`M${bx},1630 L${bx - 360},1610`} stroke={UK.sumi} strokeWidth={4} />
            {Array.from({ length: 6 }, (_, i) => <Person key={i} x={bx - 70 - i * 55} y={1720} s={0.34} flip lean={-10} walk={f * 0.2 + i} robe={[UK.tan, UK.indigo, UK.sage][i % 3]} hat="band" hatC={UK.ver} armL={70} armR={70} filter="none" />)}
          </g>
        );
      })()}
      {/* the crew */}
      {CREW.map((w, i) => (
        <Person key={i} x={w.x + (i >= 30 && i < 50 ? Math.sin(f * 0.02 + w.ph) * 30 : 0)} y={w.y} s={w.s} robe={w.c} hat={w.hat as "kasa"} hatC={UK.ochre}
          armR={110 + Math.sin(f * 0.5 + w.ph) * 40} holdR={<Hammer a={-20} />} face="calm" filter="none" />
      ))}
      {/* food arriving by cart */}
      <g>
        <Cart x={lerp(-200, 520, ramp(f, cGiant, cComm + 60))} y={1830} s={1.1} spin={f * 4} />
        <Person {...FARMER} x={lerp(-340, 380, ramp(f, cGiant, cComm + 60))} y={1830} s={0.9} walk={f * 0.3} flip armR={60} armL={60} face="smile" />
      </g>
    </g>
  );

  const fadeIn = 1 - ease(ramp(f, 0, 14));
  const fadeOut = ease(ramp(f, dur - 12, dur));
  const engTalk = f >= cEng && f < cEngEnd;
  const workTalk = f >= cWork && f < cWorkEnd;

  // agreement board rows (no money anywhere: obligations and shared allocation)
  const rows = [
    { t: "FARMERS  →  FOOD FOR ALL", at: cSys },
    { t: "BUILDERS  →  THE BRIDGE", at: cOrg },
    { t: "HEALERS  →  CARE", at: cDist },
    { t: "EVERYONE  →  A FAIR SHARE", at: cRes },
  ];

  return (
    <AbsoluteFill style={{ background: UK.cream }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs><UkiDefs f={f} /></defs>
        <rect x={0} y={0} width={1080} height={1200} fill="url(#uk-sky)" />
        {shot === "A" ? (
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill={UK.cream} />
            {UK_MIST.map((d, i) => <path key={i} d={d} fill="#e6d6b2" transform={`translate(${Math.sin(f * 0.02 + i) * 40} ${i * 260 + 300})`} />)}
            {/* clinic */}
            <Panel id="pA" x={70} y={250} w={460} h={500} k={pop(f - cHosp + 4, 12)} title="HOSPITAL">
              <rect width={460} height={500} fill={UK.sky} opacity={0.5} />
              <rect x={60} y={170} width={340} height={250} fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
              <path d="M30,180 L230,80 L430,180 Z" fill={UK.iron} stroke={UK.sumi} strokeWidth={3} />
              <Person {...DOCTOR} x={170} y={470} s={0.65} armR={60} face="smile" />
              <Person {...WORKER} x={320} y={470} s={0.6} face="sad" armL={40} />
              <rect x={190} y={110} width={80} height={36} fill={UK.cream} stroke={UK.sumi} strokeWidth={2.6} />
              <text x={230} y={136} textAnchor="middle" fontFamily="Gloock" fontSize={22} fill={UK.ver}>CARE</text>
            </Panel>
            {/* school */}
            <Panel id="pB" x={550} y={330} w={460} h={500} k={pop(f - cSch + 4, 12)} title="SCHOOL">
              <rect width={460} height={500} fill="#e8dcc0" />
              <rect x={60} y={90} width={340} height={170} fill="#3a4a3a" stroke={UK.sumi} strokeWidth={4} />
              <path d={`M90,150 Q${150 + Math.sin(f * 0.2) * 10},120 200,160 M220,140 h120 M220,190 h90`} stroke={UK.cream} strokeWidth={4} fill="none" />
              <Person robe={UK.indigo} hair="bun" x={110} y={470} s={0.6} armR={120 + Math.sin(f * 0.3) * 10} face="talk" talk t={f} />
              {[230, 310, 390].map((px, i) => <Person key={px} robe={[UK.ver, UK.sage, UK.rose][i]} hair={i === 1 ? "bun" : "short"} x={px} y={470} s={0.42} face="smile" armR={i === 2 && Math.sin(f * 0.2) > 0 ? 150 : 15} />)}
            </Panel>
            {/* workshop with a waterwheel */}
            <Panel id="pC" x={150} y={800} w={780} h={420} k={pop(f - cFac + 4, 12)} title="WORKSHOP">
              <rect width={780} height={420} fill="#e0d2b2" />
              <rect x={0} y={330} width={780} height={90} fill="url(#uk-sei)" />
              <rect x={280} y={120} width={420} height={220} fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
              <path d="M250,130 L490,40 L730,130 Z" fill={UK.iron} stroke={UK.sumi} strokeWidth={3} />
              <Waterwheel x={170} y={290} r={110} a={f * 3} />
              <Person {...WORKER} x={420} y={340} s={0.5} armR={110 + Math.sin(f * 0.6) * 40} holdR={<Hammer a={-20} />} />
              <Person robe={UK.sage} x={580} y={340} s={0.5} armL={60} face="calm" />
            </Panel>
          </g>
        ) : (
          <g>
            <g transform={tfBack}>
              <Mountain x={700} y={950} w={1300} h={480} />
              <Mountain x={1700} y={960} w={1000} h={360} snow={false} />
            </g>
            {UK_MIST.slice(0, 2).map((d, i) => <path key={i} d={d} fill={UK.cream} transform={`translate(${Math.sin(f * 0.02 + i) * 40 + i * 300 - 150} ${200})`} stroke={UK.sumi} strokeWidth={2} />)}
            <g transform={tf}>
              {site}
              {/* C: the lone barterer offering one fish for a whole bridge */}
              {shot === "C" ? (
                <g>
                  <Person {...FISHER} x={560} y={1640} s={1} face={f > cEnough ? "sad" : "smile"} armR={lerp(20, 80, ease(ramp(age, 4, 16)))} holdR={<Fish s={1.1} />} />
                  <Person {...ENGINEER} x={860} y={1650} s={1} face={f > cEnough - 6 ? "think" : "calm"} lean={Math.sin(f * 0.35) * 3 * (f > cEnough - 6 ? 1 : 0)} armL={20} holdL={<ScrollPlan />} />
                  {f > cEnough - 6 ? <g transform={`translate(720 1180) scale(${pop(f - cEnough + 6, 10)})`}><circle r={60} fill={UK.cream} stroke={UK.sumi} strokeWidth={4} /><path d="M-26,-26 L26,26 M26,-26 L-26,26" stroke={UK.ver} strokeWidth={10} strokeLinecap="round" /></g> : null}
                </g>
              ) : null}
              {/* D: the agreement board, the doctor, Kai watching */}
              {shot === "D" ? (
                <g>
                  <Person {...DOCTOR} x={1450} y={1700} s={0.95} armR={70 + Math.sin(f * 0.15) * 8} face="smile" />
                  <Person {...WORKER} x={1600} y={1700} s={0.9} armL={50} face={f > cDist ? "smile" : "sad"} lean={-6} />
                  <Kai x={1820} y={1720} s={0.95} face="think" armR={130} />
                </g>
              ) : null}
              {/* E/F: the engineer, the crowd of a hundred, the skeptical worker */}
              {shot === "E" || shot === "F" ? (
                <g>
                  {Array.from({ length: 100 }, (_, i) => {
                    const k = shot === "F" ? 1 : clamp((f - cHund + 6) / 2 - i * 0.12);
                    return k > 0 ? <Person key={i} x={900 + (i % 20) * 34 + (Math.floor(i / 20) % 2) * 16} y={1380 + Math.floor(i / 20) * 22} s={0.17} robe={[UK.tan, UK.indigo, UK.sage, UK.ver, UK.rose][i % 5]} hat={i % 4 ? "band" : "kasa"} hatC={UK.ochre} face="calm" filter="none" /> : null;
                  })}
                  <Person {...ENGINEER} x={shot === "E" ? 1050 : 960} y={1760} s={shot === "E" ? 1.15 : 0.9} talk={engTalk} t={f} face={engTalk ? "talk" : shot === "F" ? "shock" : "smile"}
                    armR={engTalk ? 140 + Math.sin(f * 0.4) * 12 : 30} armL={25} holdL={<ScrollPlan />} />
                </g>
              ) : null}
            </g>
            {shot === "D" ? (
              <g transform={`translate(110 ${380 + (1 - ease(ramp(age, 0, 12))) * -500})`}>
                <path d="M0,0 H860" stroke={UK.tan} strokeWidth={22} strokeLinecap="round" />
                <rect x={30} y={10} width={800} height={440} fill={UK.cream} stroke={UK.sumi} strokeWidth={5} />
                <rect x={42} y={22} width={776} height={416} fill="none" stroke={UK.sumi} strokeWidth={2} />
                <text x={430} y={86} textAnchor="middle" fontFamily="Gloock" fontSize={44} fill={UK.sumi}>COMMUNITY AGREEMENT</text>
                <path d="M120,108 H740" stroke={UK.ver} strokeWidth={4} />
                {rows.map((r, i) => {
                  const k = clamp((f - r.at + 2) / 8);
                  return k > 0 ? (
                    <g key={i} opacity={k} transform={`translate(${(1 - k) * 30} 0)`}>
                      <text x={90} y={170 + i * 72} fontFamily="Gloock" fontSize={34} fill={UK.sumi}>{r.t}</text>
                      {k >= 1 ? <Seal x={760} y={158 + i * 72} s={0.42} text="✓" /> : null}
                    </g>
                  ) : null;
                })}
              </g>
            ) : null}
            {shot === "E" ? (
              <g transform={`translate(800 560) scale(${pop(f - cHund + 4, 10)})`}>
                <circle r={110} fill={UK.ver} stroke={UK.sumi} strokeWidth={6} />
                <text y={30} textAnchor="middle" fontFamily="Gloock" fontSize={100} fill={UK.cream}>{Math.min(100, Math.max(0, Math.round((f - cHund + 4) * 6)))}</text>
                <text y={160} textAnchor="middle" fontFamily="Gloock" fontSize={36} fill={UK.sumi}>WORKERS</text>
              </g>
            ) : null}
            {/* F: skeptical worker close-up, screen space */}
            {shot === "F" ? (
              <g>
                <Person {...WORKER} x={lerp(1300, 760, eio(ramp(age, 0, 10)))} y={1290} s={2.2} talk={workTalk} t={f}
                  face={workTalk ? (f > cRet - 4 ? "think" : "talk") : "think"} armL={f > cRet - 6 ? 62 : 25} armR={f > cRet - 6 ? 62 : 25} lean={-3} />
                {f > cRet - 2 ? <text x={300} y={600} fontFamily="Gloock" fontSize={130} fill={UK.ver} transform={`rotate(-8 300 600) scale(1)`} opacity={ease(ramp(f, cRet - 2, cRet + 6))}>?</text> : null}
              </g>
            ) : null}
            {shot === "B" && age > 30 ? <Kai x={150} y={1300} s={0.95} face="shock" armR={60 + Math.sin(f * 0.1) * 8} /> : null}
          </g>
        )}
        <UkiPrint />
        <MistWipe k={Math.max(fadeIn, fadeOut)} />
      </svg>
      <Title text="GIANT PROJECTS?" f={f} from={cGiant} to={cBart - 6} look="uki" y={200} size={76} />
      <Title text="NOT ENOUGH" f={f} from={cEnough - 4} to={cComm - 14} look="uki" y={200} size={76} />
      <Title text="WHO GETS WHAT?" f={f} from={cWork} to={dur - 12} look="uki" y={200} size={96} />
    </AbsoluteFill>
  );
};
