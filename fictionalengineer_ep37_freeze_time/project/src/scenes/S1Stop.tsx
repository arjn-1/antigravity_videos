// S1 THE WORLD SUDDENLY STOPS — rainy evening intersection; Kai raises his hand, a silkscreen time wave (style 31) freezes
// cars, cut-out pedestrians (style 23), birds, rain and a falling paper cup; push through the hanging drops; Kai's shocked face.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Title, ramp } from "../styles/ep37/kit";
import { Body } from "../styles/ep37/mat";
import { BigDrop, Bird, Car, CutDefs, Crossing, FreezeGrade, NightCity, PaperGrain, PaperPerson, Rain, SilkDefs, TimeWave, Vignette, Wave, clamp, hash, isFrozen, lerp, sm, tau } from "../styles/ep37/time";

const W = 1080, H = 1920;
export const STOP0 = 100; // frame the wave leaves Kai's hand
export const S1Street: React.FC<{ f: number; waves: Wave[]; kaiPose?: any; kaiExpr?: any; showKai?: boolean; cam?: { s: number; cx: number; cy: number } }> = ({ f, waves, kaiPose, kaiExpr, showKai = true, cam = { s: 1, cx: 540, cy: 960 } }) => {
  const T = (x: number, y: number) => tau(f, x, y, waves);
  const F = (x: number, y: number) => isFrozen(f, x, y, waves);
  const carT = T(200, 1600);
  const carX = -900 + carT * 9.9;
  const car2T = T(900, 1470);
  const ped = T(450, 1650);
  const cupT = T(840, 1060);
  const cupDrop = 96; // local time the cup slips
  const cupY = 1062 + (cupT > cupDrop ? 0.5 * 0.9 * (cupT - cupDrop) ** 2 : 0);
  const cupR = cupT > cupDrop ? (cupT - cupDrop) * 9 : 0;
  return (
    <g transform={`translate(${cam.cx} ${cam.cy}) scale(${cam.s}) translate(${-cam.cx} ${-cam.cy})`}>
      <NightCity f={f} ground={1240} id="s1c" />
      <Crossing y0={1330} y1={1900} px={-60} />
      <Rain f={f} waves={waves} n={140} seed={2} size={0.7} op={0.6} y0={-40} y1={1330} />
      {/* birds over the street */}
      {[0, 1, 2, 3].map((i) => { const bt = T(300 + i * 160, 420); return <Bird key={i} x={-120 + i * 150 + bt * 5.2} y={380 + i * 38 + Math.sin(bt * 0.05 + i) * 20} s={1.3 + i * 0.2} t={bt + i * 7} />; })}
      {/* far sidewalk people */}
      <PaperPerson x={640} y={1300} s={0.46} t={T(640, 1100)} pose="umbrella" coat="#3d6b4f" seed={2} frozen={F(640, 1100)} />
      <PaperPerson x={840} y={1300} s={0.44} t={T(840, 1100)} pose="cupdrop" coat="#8c4a3a" hair="#3a2a1a" seed={3} flip frozen={F(840, 1100)} />
      <PaperPerson x={980} y={1300} s={0.42} t={T(980, 1100)} pose="phone" coat="#2c4a7a" seed={4} frozen={F(980, 1100)} />
      {/* the falling paper cup */}
      <g transform={`translate(${812 + Math.min(60, Math.max(0, cupT - cupDrop) * 1.2)} ${Math.min(cupY, 1290)}) rotate(${cupR})`}>
        <path d="M-14,-20 L14,-20 L10,18 L-10,18 Z" fill="#f4efe6" stroke="#5a4a3a" strokeWidth={2} />
        <rect x={-15} y={-26} width={30} height={7} rx={2} fill="#3a2a22" />
        {cupT > cupDrop && F(840, 1060) ? <circle r={34} fill="#bfe8ff" opacity={0.18} /> : null}
      </g>
      {/* far-lane car going left */}
      <Car x={1400 - car2T * 11} y={1470} s={0.55} c="#2f5d8a" t={car2T} flip id="s1car2" motion={F(900, 1470) ? 0 : 0.6} />
      {/* crossing pedestrian (walking left over the zebra) */}
      <PaperPerson x={505} y={1420 + ped * 1.6} s={0.42 + ped * 0.0011} t={ped} pose="walk" coat="#c9a227" pants="#3a3f4a" seed={5} frozen={F(450, 1650)} />
      {/* the car approaching the crossing */}
      <Car x={carX} y={1640} s={0.9} c="#b5302b" t={carT} id="s1car" motion={F(200, 1600) ? 0 : 0.7} />
      <Rain f={f} waves={waves} n={70} seed={5} size={1.4} op={0.75} y0={-80} y1={H} />
      {showKai ? <Body f={f} x={880} y={1900} s={0.6} pose={kaiPose} expr={kaiExpr ?? "neutral"} id="s1k" faceTurn={0.4} look={[-0.6, 0]} /> : null}
    </g>
  );
};

export const S1Stop: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const hand = { x: 690, y: 1500 };
  const waves: Wave[] = [{ f0: STOP0, cx: hand.x, cy: hand.y, speed: 34, kind: "stop" }];
  // Kai: walking, then raises his right hand at the car
  const walk = f < 60 ? Math.sin(f * 0.35) : 0;
  const raise = sm(ramp(f, 52, 70));
  const kaiPose = { ll: 4 + walk * 9, rl: 4 - walk * 9, la: lerp(10 + walk * 8, 92, raise), lb: lerp(10, -6, raise), ra: 10 - walk * 8, rb: 14 };
  const titleK = ramp(f, 2, 14) * (1 - ramp(f, 96, 108));
  // shots
  const A = f < 72, B = f >= 72 && f < 98, D = f >= 176 && f < 232, E = f >= 232;
  const camC = { s: 1 + 0.06 * sm(ramp(f, 98, 176)), cx: 600, cy: 1400 };
  const pushK = sm(ramp(f, 176, 232));
  const camD = { s: 1.06 + 0.9 * pushK, cx: 420, cy: 1250 };
  const shake = f >= STOP0 && f < STOP0 + 12 ? Math.sin(f * 2.1) * (STOP0 + 12 - f) * 0.9 : 0;
  // foreground drops for the push-through
  const drops = Array.from({ length: 40 }, (_, i) => ({ x: (hash(i * 3.1) - 0.5) * 1700, y: (hash(i * 5.7) - 0.5) * 2600, z: 0.4 + hash(i * 9.3) * 2.4 }));
  return (
    <AbsoluteFill style={{ background: "#05080e" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><CutDefs seed={(Math.floor(Math.min(f, STOP0) / 3) % 5) + 1} /><SilkDefs /></defs>
        {A || (f >= 98 && f < 176) ? (
          <g transform={`translate(${shake} 0)`}>
            <S1Street f={f} waves={waves} kaiPose={kaiPose} kaiExpr={f < 98 ? "neutral" : "surprised"} cam={A ? { s: 1 + f * 0.0008, cx: 540, cy: 1300 } : camC} />
            <TimeWave f={f} w={waves[0]} rays={sm(1 - ramp(f, STOP0 + 8, STOP0 + 30))} />
            <FreezeGrade k={sm(ramp(f, STOP0, STOP0 + 40))} />
          </g>
        ) : null}
        {B ? (
          // extreme close-up of Kai's eyes; the blue time light comes up in them
          <g>
            <rect width={W} height={H} fill="#0b1220" />
            <g transform={`translate(540 960) scale(${4.0 + (f - 72) * 0.02}) translate(-540 -1032)`}>
              <CelFace who="kai" f={f} x={540} y={1060} s={1} expr="serious" expr2="surprised" mix={sm(ramp(f, 86, 96))} glow={sm(ramp(f, 80, 96))} light="#9fdcff" id="s1e" />
            </g>
            <rect width={W} height={H} fill="#9fdcff" opacity={0.12 * sm(ramp(f, 88, 98))} style={{ mixBlendMode: "screen" }} />
          </g>
        ) : null}
        {D ? (
          <g>
            <S1Street f={f} waves={waves} kaiPose={kaiPose} kaiExpr="surprised" cam={camD} />
            <FreezeGrade k={1} />
            {/* camera glides between suspended drops */}
            {drops.map((d, i) => {
              const z = d.z - pushK * 1.6;
              if (z <= 0.08) return null;
              const x = 540 + d.x / z * 0.5, y = 960 + d.y / z * 0.5, r = 30 / z;
              return <BigDrop key={i} x={x} y={y} r={Math.min(r, 160)} />;
            })}
          </g>
        ) : null}
        {E ? (
          <g>
            <rect width={W} height={H} fill="#0d1626" />
            <g opacity={0.55}><S1Street f={f} waves={waves} showKai={false} cam={{ s: 1.4, cx: 700, cy: 1100 }} /></g>
            <rect width={W} height={H} fill="#0d1626" opacity={0.35} />
            <CelFace who="kai" f={f} x={560 + Math.sin((f - 232) * 0.06) * 8} y={900} s={1.55} expr="shocked" look={[Math.sin((f - 232) * 0.08) * 0.9, -0.1]} turn={0.25 + Math.sin((f - 232) * 0.08) * 0.2} light="#9fdcff" id="s1f" />
            {[[150, 420, 60], [930, 560, 44], [260, 1260, 80], [880, 1380, 56], [520, 300, 30]].map(([x, y, r], i) => <BigDrop key={i} x={x} y={y + Math.sin(f * 0.02 + i) * 3} r={r} />)}
            <FreezeGrade k={1} />
          </g>
        ) : null}
        <Vignette k={0.5} />
        <PaperGrain op={0.12} />
        <Title lines={[["WHAT IF YOU COULD", "#ffffff"], ["STOP TIME FOR EVERYONE", "#ffffff"], ["EXCEPT YOURSELF?", "#7fd0ff"]]} k={titleK} y={230} size={64} />
      </svg>
    </AbsoluteFill>
  );
};
