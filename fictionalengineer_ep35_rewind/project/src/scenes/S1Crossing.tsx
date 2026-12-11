// S1 — THE MOMENT EVERYTHING GOES WRONG (0:00–0:09). Style 09 urban sketch at night in the rain: a headlight in
// close-up, the crossing (Maya mid-step, a car braking, Noah reaching), Noah's frightened eyes — then everything
// freezes, the raindrops hang in the air. Extreme close-up of his watch (Style 29 engraving) at 8:17 PM; it glows
// and the first golden one-line (Style 13) of temporal energy unwinds around the dial.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Walker } from "../components/walker";
import { EngravedWatch } from "../components/watch";
import { GOLD, INK, InkLayer, OneLine, OneLineDefs, P, Title, UrbanDefs, UrbanPage, Wash, hash, held3, lerp, ramp, seed3, sk, skBox, sm, spiralPts } from "../styles/ep35/kit";
import { wcue } from "../timing";

// The rainy night crossing in urban sketch. `t` = world time (frozen when the scene freezes). carX = car front x.
export const NightCrossing: React.FC<{ f: number; t: number; carX: number; mayaStep: number; reach: number; frozen?: number; seed?: number }> = ({ f, t, carX, mayaStep, reach, frozen = 0, seed = 1 }) => {
  const sd = seed3(f) + seed * 10;
  const rain = Array.from({ length: 110 }, (_, i) => {
    const x = hash(i * 3.7) * 1080, sp = 34 + hash(i) * 18;
    const y = ((hash(i * 1.9) * 2000 + t * sp) % 2000) - 80;
    return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + (frozen > 0.5 ? 10 : 46)} stroke="#cfe0f0" strokeWidth={frozen > 0.5 ? 4 : 2} strokeLinecap="round" opacity={0.75} />;
  });
  return (
    <UrbanPage night={0.85}>
      <Wash>
        <path d="M60,120 L1040,90 L1050,820 L40,860 Z" fill="#2b3f6a" opacity={0.85} />
        <path d="M120,300 L400,280 L410,900 L110,920 Z" fill="#6a4a3a" opacity={0.8} />
        <path d="M640,240 L980,220 L990,880 L630,900 Z" fill="#3e5a7a" opacity={0.8} />
        <path d="M30,1000 L1060,960 L1070,1600 L20,1640 Z" fill="#3a4250" opacity={0.85} />
        <ellipse cx={carX + 60} cy={1230} rx={360} ry={60} fill="#ffd77a" opacity={0.5} />
        <path d="M200,560 L260,560 L262,640 L198,640 Z" fill="#ffcf6a" /><path d="M300,700 L360,700 L360,780 L300,780 Z" fill="#ffcf6a" /><path d="M720,420 L780,418 L782,500 L720,500 Z" fill="#ffcf6a" /><path d="M860,640 L920,640 L920,720 L860,720 Z" fill="#ffcf6a" />
      </Wash>
      <InkLayer op={0.85}>
        <path d={[skBox(120, 300, 410, 910, sd + 1), skBox(630, 230, 990, 890, sd + 2), sk([P(0, 980), P(1080, 950)], sd + 3), sk([P(0, 1620), P(1080, 1590)], sd + 4)].join("")} stroke="#d8d2c0" strokeWidth={3} fill="none" />
        {/* zebra crossing in perspective */}
        {Array.from({ length: 7 }, (_, i) => { const y = 1030 + i * 80; const w = 260 + i * 40; return <path key={i} d={sk([P(540 - w / 2, y), P(540 + w / 2, y - 4), P(540 + w / 2 + 10, y + 34), P(540 - w / 2 - 10, y + 38), P(540 - w / 2, y)], sd + 20 + i)} stroke={INK} strokeWidth={2.6} fill="#e8e4da" fillOpacity={0.35} />; })}
        {/* traffic light */}
        <path d={[sk([P(950, 1300), P(950, 820)], sd + 40), skBox(925, 740, 975, 830, sd + 41)].join("")} stroke={INK} strokeWidth={4} fill="none" />
      </InkLayer>
      <circle cx={950} cy={766} r={14} fill="#ff5a4a" /><circle cx={950} cy={766} r={34} fill="#ff5a4a" opacity={0.25} />
      {/* the car, braking (sketch) */}
      <Wash soft><g transform={`translate(${carX} 1150)`}><path d="M-40,40 L420,30 L440,150 L-60,160 Z" fill="#c0392b" /><path d="M60,-40 L320,-44 L380,40 L20,44 Z" fill="#7a2a2e" /></g></Wash>
      <g transform={`translate(${carX} 1150)`}>
        <path d={[sk([P(-60, 160), P(-40, 40), P(60, -40), P(320, -44), P(380, 30), P(440, 40), P(450, 150), P(-60, 160)], sd + 50), sk([P(70, -30), P(170, -34), P(170, 34)], sd + 51)].join("")} stroke={INK} strokeWidth={4} fill="none" />
        <circle cx={40} cy={165} r={46} fill="#1a1a1c" stroke={INK} strokeWidth={4} /><circle cx={360} cy={165} r={46} fill="#1a1a1c" stroke={INK} strokeWidth={4} />
        <circle cx={-44} cy={80} r={22} fill="#fff6d0" />
        <path d="M-50,80 L-420,30 L-420,140 Z" fill="#fff2c0" opacity={0.22} />
      </g>
      {/* Maya mid-step on the crossing, Noah on the kerb reaching */}
      <Walker who="maya" f={held3(f)} x={lerp(470, 520, mayaStep)} y={1260} h={420} phase={lerp(0.3, 1.6, mayaStep)} dir={1} id="s1m" umbrella />
      <Walker who="noah" f={held3(f)} x={200} y={1560} h={560} phase={0.2} stride={0.4} reach={reach} id="s1n" />
      <g>{rain}</g>
    </UrbanPage>
  );
};

const Headlight: React.FC<{ f: number }> = ({ f }) => {
  const shake = Math.sin(f * 2.3) * 6 * ramp(f, 12, 18);
  return (
    <UrbanPage night={1} splat={false}>
      <Wash><g transform={`translate(${540 + shake} 960)`}><circle r={520} fill="#8a2a2e" /><path d="M-600,300 L600,260 L620,700 L-620,700 Z" fill="#2a2a30" /></g></Wash>
      <g transform={`translate(${540 + shake} 960)`}>
        <circle r={300} fill="#1a1a1e" stroke={INK} strokeWidth={8} />
        <circle r={240} fill="#fff8d8" />
        <circle r={240} fill="none" stroke="#d8c890" strokeWidth={10} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-200 + i * 80},-200 L${-200 + i * 80},200`} stroke="#e8dcaa" strokeWidth={6} opacity={0.6} />)}
        <circle r={520 + 40 * Math.sin(f * 0.5)} fill="#fff4c8" opacity={0.18} />
        <path d={sk([P(-560, 340), P(-200, 330), P(220, 324), P(580, 318)], seed3(f))} stroke={INK} strokeWidth={5} fill="none" />
      </g>
      {Array.from({ length: 90 }, (_, i) => { const x = hash(i * 3.7) * 1080, y = ((hash(i * 1.9) * 2000 + f * 46) % 2000) - 80; return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 50} stroke="#e8f0ff" strokeWidth={2.4} opacity={0.7} />; })}
    </UrbanPage>
  );
};

export const S1Crossing: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cTitle = wcue(0, 3, "S1"); // "rewind"
  const cGone = wcue(1, 5, "S1"); // "gone."
  const A = 26, B = 58, C = 80, D = 128; // headlight | crossing | eyes | frozen crossing | watch
  const FREEZE = C;
  const worldT = Math.min(f, FREEZE);
  const carX = lerp(1100, 700, sm(ramp(worldT, 0, FREEZE)));
  const mayaStep = ramp(worldT, 20, FREEZE);
  const reach = sm(ramp(f, 40, 56));
  let shot: React.ReactNode;
  if (f < A) shot = <Headlight f={f} />;
  else if (f < B || (f >= C && f < D)) {
    const frozen = f >= C ? 1 : 0;
    shot = (
      <g>
        <NightCrossing f={frozen ? FREEZE : f} t={worldT} carX={carX} mayaStep={mayaStep} reach={f >= C ? 1 : reach} frozen={frozen} />
        {frozen ? <g><rect width={1080} height={1920} fill="#b8c8ff" opacity={0.08 + 0.04 * Math.sin(f * 0.3)} style={{ mixBlendMode: "screen" }} /><OneLine pts={spiralPts(200, 1000, 30, 300, 1.2, 200, 0)} b={sm(ramp(f, C + 10, D))} w={5} /></g> : null}
      </g>
    );
  } else if (f < C) {
    shot = (
      <UrbanPage night={0.9} splat={false}>
        <CelFace who="noah" f={held3(f)} x={540} y={960 + 30 * 4.6} s={4.6} expr="fearful" look={[0.4, 0]} boil id="s1e" light="#9fb8ff" />
      </UrbanPage>
    );
  } else shot = null;
  // watch close-up
  if (f >= D) {
    const g = sm(ramp(f, D + 8, D + 40));
    const s = 61 - (f - D) * 0; // frozen second hand: time has stopped
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <EngravedWatch f={f} cx={540} cy={880} R={lerp(380, 340, ramp(f, D, dur))} h={8} m={17} s={s % 60} glow={g} gears={sm(ramp(f, D, D + 20))} gearRot={0} label="8:17 PM" labelK={1} trail={sm(ramp(f, D + 30, dur - 6))} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs><OneLineDefs /></defs>
          <OneLine pts={spiralPts(540, 880, 420, 760, 1.4, 300, Math.PI / 2)} b={sm(ramp(f, D + 40, dur))} w={6} c={GOLD} op={0.8} />
        </svg>
        <Title lines={[["WHAT IF YOU COULD", "#ffffff"], ["TURN BACK TIME", "#ffcf5a"], ["BY 24 HOURS?", "#ffffff"]]} k={ramp(f, Math.max(D + 4, cTitle), Math.max(D + 14, cTitle + 10))} y={200} size={62} />
        {void cGone}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><UrbanDefs /><OneLineDefs /></defs>
        {shot}
      </svg>
    </AbsoluteFill>
  );
};
