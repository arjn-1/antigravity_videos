// S5 THE SILENT WORLD — Kai walks alone past a café frozen mid-conversation, a cyclist hanging above his bike, a couple
// holding hands, a dog mid-run, a train halfway into a station; he sits on a bench, sees Aria far away, and the camera pulls back.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { ramp } from "../styles/ep37/kit";
import { Body } from "../styles/ep37/mat";
import { BigDrop, Bird, CutDefs, FreezeGrade, NightCity, PaperGrain, PaperPerson, Rain, Vignette, lerp, sm, hash } from "../styles/ep37/time";
import { Bench, Bicycle, CafeTable, CafeWindow, CoffeeCup, Dog, FZ, Plaza, Steam, Train } from "../components/x_s45";

const W = 1080, H = 1920;

const Grass: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill="#13261d" />
    <rect x={0} y={y} width={W} height={H - y} fill="url(#s5grass)" />
    {Array.from({ length: 80 }, (_, i) => { const x = hash(i * 3.3) * W, yy = y + 20 + hash(i * 7.1) * (H - y - 20); return <path key={i} d={`M${x},${yy} l-6,-22 M${x},${yy} l4,-26 M${x},${yy} l12,-18`} stroke="#2c4a36" strokeWidth={3} />; })}
  </g>
);

export const S5Silent: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // ---------- A: café frozen mid-conversation, Kai walks past (0–92) ----------
  const A = f < 92;
  const kaiAX = lerp(-140, 1180, f / 92);
  const strideA = Math.sin(f * 0.3);
  // ---------- B: montage (92–212) ----------
  const B1 = f >= 92 && f < 122, B2 = f >= 122 && f < 152, B3 = f >= 152 && f < 182, B4 = f >= 182 && f < 212;
  // ---------- C: bench (212–268), close-up (268–330) ----------
  const C = f >= 212 && f < 268, Cc = f >= 268 && f < 330;
  const c = f - 212;
  // ---------- D: pull away (330–dur) ----------
  const D = f >= 330;
  const d = f - 330;
  const pull = sm(ramp(d, 0, 100));
  const seated = { crouch: 0.85, ll: 26, rl: 26, lk: 10, rk: 10, la: 18, lb: 40, ra: 18, rb: 40 };
  const slow = (k: number) => k * 0.6; // slow drift for montage cams
  return (
    <AbsoluteFill style={{ background: "#05080e" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <CutDefs seed={4} />
          <pattern id="s5grass" width={60} height={60} patternUnits="userSpaceOnUse"><rect width={60} height={60} fill="#173024" /><path d="M0,60 L30,30 L60,60" fill="none" stroke="#1c3a2b" strokeWidth={3} /></pattern>
        </defs>
        {A ? (
          <g transform={`translate(${-f * 0.6} 0)`}>
            <rect x={-200} width={W + 400} height={H} fill="#0d1420" />
            <NightCity f={0} ground={1360} id="s5a" />
            <CafeWindow x={60} y={520} w={1000} h={680}>
              {/* the whole café paused mid-conversation */}
              <PaperPerson x={200} y={1170} s={0.62} t={30} pose="talk" coat="#8c4a3a" seed={21} frozen />
              <PaperPerson x={390} y={1170} s={0.6} t={10} pose="hands" coat="#3d6b4f" seed={22} frozen flip />
              <CafeTable x={300} y={1030} s={0.9} />
              <PaperPerson x={720} y={1170} s={0.62} t={44} pose="talk" coat="#2c4a7a" seed={23} frozen />
              <PaperPerson x={910} y={1170} s={0.6} t={70} pose="phone" coat="#7a5a2a" seed={24} frozen flip />
              <CafeTable x={810} y={1030} s={0.9} />
              <Steam x={620} y={800} s={0.9} seed={5} />
            </CafeWindow>
            <rect x={-200} y={1360} width={W + 600} height={H - 1360} fill="#1a2230" />
            <Rain f={f} waves={FZ} n={130} seed={51} size={0.9} />
            <Body who="kai" f={f} x={kaiAX + f * 0.6} y={1890} s={0.8} pose={{ ll: 4 + strideA * 10, rl: 4 - strideA * 10, la: 10 - strideA * 8, ra: 10 + strideA * 8 }} expr={f < 50 ? "neutral" : "smile"} look={[-0.8, -0.1]} faceTurn={-0.4} id="s5k" />
          </g>
        ) : null}
        {B1 ? (
          <g transform={`translate(${-slow(f - 92)} 0)`}>
            <NightCity f={0} ground={1300} id="s5b" />
            <rect x={-100} y={1300} width={W + 200} height={H - 1300} fill="#1a2230" />
            <Bicycle x={560} y={1640} s={1.35} />
            {/* the rider hangs in mid-air above the saddle, mid-jump */}
            <g transform="rotate(-8 560 1300)"><PaperPerson x={560} y={1380} s={0.75} t={40} pose="jump" coat="#d9a441" pants="#2a2f3a" seed={31} frozen /></g>
            <Rain f={f} waves={FZ} n={120} seed={52} size={1} />
          </g>
        ) : null}
        {B2 ? (
          <g transform={`translate(${-slow(f - 122)} 0) translate(540 1400) scale(${1.05 + (f - 122) * 0.002}) translate(-540 -1400)`}>
            <NightCity f={0} ground={1300} id="s5c" />
            <Plaza y0={1300} />
            {/* a couple, stopped mid-step, hands joined */}
            <PaperPerson x={430} y={1720} s={0.9} t={12} pose="hands" coat="#6e3a5a" seed={41} frozen />
            <PaperPerson x={640} y={1720} s={0.88} t={12} pose="hands" coat="#2c4a7a" seed={42} frozen flip />
            <path d="M488,1450 Q540,1470 582,1450" stroke="#c98d68" strokeWidth={22} strokeLinecap="round" fill="none" />
            <Rain f={f} waves={FZ} n={120} seed={53} size={1} />
          </g>
        ) : null}
        {B3 ? (
          <g transform={`translate(${-slow(f - 152)} 0)`}>
            <NightCity f={0} ground={1200} id="s5d" />
            <Grass y={1250} />
            {[200, 900].map((x, i) => <g key={i}><rect x={x - 8} y={900} width={16} height={360} fill="#0c111a" /><circle cx={x} cy={900} r={18} fill="#ffe6b8" /><ellipse cx={x} cy={1000} rx={200} ry={260} fill="#ffd9a0" opacity={0.12} /></g>)}
            <Dog x={480} y={1500} s={1.2} />
            <ellipse cx={500} cy={1700} rx={180} ry={20} fill="#000" opacity={0.3} />
            {/* a frisbee hanging ahead of it */}
            <ellipse cx={880} cy={1240} rx={60} ry={18} fill="#ff4f9a" stroke="#1e1a17" strokeWidth={4} />
            <Bird x={760} y={500} s={1.6} t={8} />
            <Rain f={f} waves={FZ} n={120} seed={54} size={1} />
          </g>
        ) : null}
        {B4 ? (
          <g transform={`translate(${-slow(f - 182)} 0)`}>
            <rect width={W} height={H} fill="#0c121c" />
            {/* station canopy + lights */}
            <path d="M-50,500 L1130,500 L1130,560 L-50,560 Z" fill="#1c2534" />
            {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={60 + i * 190} y={560} width={110} height={12} fill="#fff4d0" /><ellipse cx={115 + i * 190} cy={760} rx={120} ry={220} fill="#fff4d0" opacity={0.07} /></g>)}
            <rect x={-50} y={560} width={W + 100} height={700} fill="#18202c" />
            {/* the train, frozen halfway into the station */}
            <Train x={560} y={1310} s={0.95} cars={3} />
            <rect x={-50} y={1310} width={W + 100} height={40} fill="#d9a441" />
            <rect x={-50} y={1350} width={W + 100} height={H - 1350} fill="#2a3140" />
            <PaperPerson x={720} y={1700} s={0.72} t={30} pose="phone" coat="#3d6b4f" seed={61} frozen />
            <PaperPerson x={900} y={1690} s={0.7} t={55} pose="walk" coat="#8a3a5a" seed={62} frozen flip />
            {/* Kai, the only one walking on the platform */}
            <Body who="kai" f={f} x={260 + (f - 182) * 4} y={1860} s={0.62} pose={{ ll: 4 + Math.sin(f * 0.3) * 10, rl: 4 - Math.sin(f * 0.3) * 10, la: 10, ra: 10 }} expr="neutral" look={[0.8, -0.2]} faceTurn={0.4} id="s5kt" />
            <Rain f={f} waves={FZ} n={60} seed={55} size={1} y1={560} />
          </g>
        ) : null}
        {C ? (
          <g transform={`translate(540 1500) scale(${1.15 - c * 0.0015}) translate(-540 -1500)`}>
            <NightCity f={0} ground={1220} id="s5e" />
            <Plaza y0={1280} />
            {/* Aria, frozen, far across the plaza */}
            <Body who="aria" f={0} x={880} y={1440} s={0.26} pose={{ la: 52, lb: 96, ra: 8, rb: 10 }} expr="happy" id="s5af" />
            <CoffeeCup x={858} y={1290} s={0.35} steam={false} />
            <Bench x={360} y={1640} s={0.72} />
            <Body who="kai" f={f} x={360} y={1840} s={0.72} pose={seated} expr={c < 30 ? "smile" : "neutral"} look={[Math.sin(c * 0.08) * 0.9, -0.1]} faceTurn={Math.sin(c * 0.08) * 0.4} id="s5kb" />
            <Rain f={f} waves={FZ} n={150} seed={56} size={0.9} />
          </g>
        ) : null}
        {Cc ? (
          <g>
            <g transform="translate(-300 -500) scale(1.5)" opacity={0.6}><NightCity f={0} ground={1220} id="s5f" /></g>
            <rect width={W} height={H} fill="#0a1220" opacity={0.4} />
            <CelFace who="kai" f={f} x={540} y={920} s={1.6} expr="smile" expr2="lonely" mix={sm(ramp(f - 268, 8, 40))}
              look={[lerp(0.8, 0, sm(ramp(f - 268, 10, 26))), lerp(-0.1, 0.8, sm(ramp(f - 268, 26, 48)))]} turn={0.3} light="#9fdcff" id="s5kc" />
            {[[150, 420, 50], [940, 560, 36], [200, 1260, 60], [880, 1380, 44], [600, 260, 26]].map(([x, y, r], i) => <BigDrop key={i} x={x} y={y} r={r} />)}
          </g>
        ) : null}
        {D ? (
          // the camera pulls away and up: Kai shrinks to a speck on the bench in the huge frozen city
          <g transform={`translate(360 1620) scale(${lerp(2.2, 0.62, pull)}) translate(-360 -1620)`}>
            <rect x={-1400} y={-1600} width={4000} height={5000} fill="#0b1424" />
            <g transform="translate(-1080 0)"><NightCity f={0} ground={1220} id="s5g1" /></g>
            <NightCity f={0} ground={1220} id="s5g" />
            <g transform="translate(1080 0)"><NightCity f={0} ground={1220} id="s5g2" /></g>
            <rect x={-1400} y={1280} width={4000} height={1600} fill="#141c28" />
            <g transform="translate(-1080 0)"><Plaza y0={1280} /></g><Plaza y0={1280} /><g transform="translate(1080 0)"><Plaza y0={1280} /></g>
            <PaperPerson x={-400} y={1500} s={0.4} t={20} pose="umbrella" coat="#3d6b4f" seed={71} frozen />
            <PaperPerson x={1300} y={1480} s={0.4} t={50} pose="walk" coat="#8a3a5a" seed={72} frozen />
            <Body who="aria" f={0} x={880} y={1440} s={0.26} pose={{ la: 52, lb: 96, ra: 8, rb: 10 }} expr="happy" id="s5ag" />
            <Bench x={360} y={1640} s={0.72} />
            <Body who="kai" f={f} x={360} y={1840} s={0.72} pose={{ ...seated, la: 12, ra: 12 }} expr="lonely" look={[0, 0.7]} id="s5kd" />
            {[0, 1].map((k) => <Bird key={k} x={-200 + k * 900} y={300 + k * 120} s={1.4} t={6 + k * 9} />)}
            <g transform="translate(-1080 0)"><Rain f={f} waves={FZ} n={120} seed={57} /></g>
            <Rain f={f} waves={FZ} n={160} seed={58} />
            <g transform="translate(1080 0)"><Rain f={f} waves={FZ} n={120} seed={59} /></g>
          </g>
        ) : null}
        <FreezeGrade k={1} />
        <Vignette k={D ? 0.5 + 0.2 * pull : 0.5} />
        <PaperGrain op={0.1} />
        <rect width={W} height={H} fill="#000" opacity={ramp(f, dur - 10, dur) * 0.7} />
      </svg>
    </AbsoluteFill>
  );
};
