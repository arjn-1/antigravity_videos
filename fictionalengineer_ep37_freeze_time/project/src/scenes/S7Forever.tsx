// S7 THE FINAL QUESTION — Kai and Aria walk through the living, rainy city; push to his wristwatch, a faint blue glow;
// the city freezes again behind him (only Kai moves); he looks into the camera; cut to black; the question; FictionalEngineer.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, LOOK } from "../components/cel";
import { ramp } from "../styles/ep37/kit";
import { Body } from "../styles/ep37/mat";
import { BigDrop, CutDefs, FreezeGrade, NightCity, PaperGrain, PaperPerson, Rain, SilkDefs, TimeWave, Vignette, Wave, clamp, isFrozen, lerp, sm, tau } from "../styles/ep37/time";

const W = 1080, H = 1920;
const SANS = "Montserrat";
export const S7Forever: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 118, B1 = 196, C1 = 250, BLACK = 306, END = 372;
  const STOP = B1 + 4;
  const waves: Wave[] = [{ f0: STOP, cx: 400, cy: 1500, speed: 40, kind: "stop" }];
  const T = (x: number, y: number) => tau(f, x, y, waves);
  const Fz = (x: number, y: number) => isFrozen(f, x, y, waves);
  const twoShot = (frozenK: number) => {
    const wt = T(400, 1400);
    const kaiWalk = f < STOP ? f : STOP + Math.max(0, 0) ; // Kai stops walking when he freezes the world
    const ph = (f < STOP ? f : STOP) * 0.33;
    const ariaT = T(700, 1300);
    const aph = ariaT * 0.33;
    const sw = Math.sin(ph), asw = Math.sin(aph + 0.6);
    const scroll = -(f < STOP ? f : STOP) * 3.2;
    const ariaFrozen = Fz(700, 1300);
    void kaiWalk; void wt;
    return (
      <g>
        <NightCity f={f} ground={1300} px={scroll} id="s7n" />
        {[0, 1, 2, 3, 4].map((i) => { const x0 = 120 + i * 230; const t = T(x0, 1200); return <PaperPerson key={i} x={((x0 + scroll * 0.6 + t * (i % 2 ? 1.6 : -1.4)) % 1300 + 1300) % 1300 - 110} y={1360} s={0.4} t={t} pose={i === 2 ? "umbrella" : i === 4 ? "phone" : "walk"} coat={["#3d6b4f", "#8c4a3a", "#2c4a7a", "#7a4a8c", "#9a7a2a"][i]} seed={i + 2} flip={i % 2 === 0} frozen={Fz(x0, 1200)} />; })}
        <Rain f={f} waves={waves} n={120} seed={7} size={1.2} op={0.6} />
        <Body who="aria" f={ariaFrozen ? STOP + 2 : f} x={720} y={2060 + Math.abs(asw) * -8} s={1.22} id="s7a"
          pose={{ ll: 4 + asw * 8, rl: 4 - asw * 8, la: 10 - asw * 10, ra: 10 + asw * 10, lb: 14, rb: 30 }} expr="excited" expr2="happy" mix={0.5 + 0.5 * Math.sin(ariaT * 0.2)} look={[-0.7, 0]} faceTurn={0.3} />
        <Body who="kai" f={f} x={360} y={2060 + Math.abs(sw) * -8} s={1.3} id="s7k"
          pose={{ ll: 4 + sw * 8 * (1 - frozenK), rl: 4 - sw * 8 * (1 - frozenK), la: 10 - sw * 10 * (1 - frozenK), ra: 10 + sw * 10 * (1 - frozenK), lb: 14, rb: 14 }}
          expr={frozenK > 0 ? "serious" : "happy"} look={[frozenK > 0 ? -0.2 : 0.7, 0]} faceTurn={frozenK > 0 ? 0.1 : 0.4} />
        <Rain f={f} waves={waves} n={40} seed={11} size={2.2} op={0.55} />
      </g>
    );
  };
  // watch close-up (Kai's left wrist, hand pointing right)
  const watchGlow = sm(ramp(f, A1 + 30, B1));
  const push = 1 + (f - A1) * 0.004;
  return (
    <AbsoluteFill style={{ background: "#05080e" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><CutDefs seed={(Math.floor(Math.min(f, STOP) / 3) % 5) + 1} /><SilkDefs />
          <radialGradient id="s7-w" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#bfe8ff" stopOpacity={0.9} /><stop offset="1" stopColor="#5fb6ff" stopOpacity={0} /></radialGradient>
        </defs>
        {f < A1 ? (
          <g>{twoShot(0)}</g>
        ) : f < B1 ? (
          <g>
            <g transform={`translate(540 960) scale(${push}) translate(-540 -960)`}>
              <g opacity={0.5}><NightCity f={f} ground={1400} px={-f * 3.2 - 200} id="s7b" /></g>
              <rect width={W} height={H} fill="#0b1220" opacity={0.5} />
              <Rain f={f} n={90} seed={4} size={1.6} op={0.5} />
              {/* jacket sleeve + hand + minimal black watch */}
              <g transform="translate(520 980) rotate(80) scale(1.6)">
                <rect x={-96} y={110} width={192} height={800} rx={40} fill={LOOK.kai.jacket} stroke="#1e1a17" strokeWidth={6} />
                <rect x={-96} y={110} width={192} height={36} fill={LOOK.kai.jacketS} />
              </g>
              <Hand x={520} y={980} s={1.6} rot={80} curl={[0.2, 0.25, 0.3, 0.35, 0.4]} skin={LOOK.kai.skin} skinS={LOOK.kai.skinS} back />
              <g transform="translate(520 980) rotate(80) scale(1.6)">
                <rect x={-92} y={38} width={184} height={46} rx={12} fill="#0d0e11" stroke="#1e1a17" strokeWidth={4} />
                <rect x={-36} y={24} width={72} height={74} rx={14} fill="#111215" stroke="#2a2c31" strokeWidth={4} />
                <rect x={-28} y={32} width={56} height={58} rx={10} fill="#05070b" />
                <rect x={-28} y={32} width={56} height={58} rx={10} fill="#7fd0ff" opacity={watchGlow * 0.55} />
                <path d="M0,61 L0,44 M0,61 L12,66" stroke={watchGlow > 0.3 ? "#e8f8ff" : "#8a8f99"} strokeWidth={3} strokeLinecap="round" />
              </g>
              <circle cx={520 + 62 * 1.6 * Math.cos((170 * Math.PI) / 180) * -1} cy={980} r={60 + 260 * watchGlow} fill="url(#s7-w)" opacity={watchGlow * 0.7} />
            </g>
          </g>
        ) : f < C1 ? (
          <g>
            {twoShot(1)}
            <TimeWave f={f} w={waves[0]} rays={0.4} />
            <FreezeGrade k={sm(ramp(f, STOP, STOP + 30))} />
          </g>
        ) : f < BLACK ? (
          // Kai, the only one moving, turns to look into the camera
          <g>
            <g opacity={0.6} transform={`translate(540 1100) scale(1.5) translate(-540 -1100)`}>{twoShot(1)}</g>
            <rect width={W} height={H} fill="#0b1220" opacity={0.45} />
            <g transform={`translate(540 900) scale(${1 + (f - C1) * 0.004}) translate(-540 -900)`}>
              <CelFace who="kai" f={f} x={540} y={900} s={1.5} expr="serious" expr2="lonely" mix={0.35} turn={lerp(0.6, 0, sm(ramp(f, C1, C1 + 26)))} look={[lerp(0.8, 0, sm(ramp(f, C1, C1 + 26))), 0]} light="#9fdcff" id="s7f" />
            </g>
            {[[160, 400, 50], [930, 520, 70], [220, 1320, 90], [900, 1420, 60], [560, 230, 34]].map(([x, y, r], i) => <BigDrop key={i} x={x} y={y} r={r} />)}
            <FreezeGrade k={1} />
          </g>
        ) : (
          <g>
            <rect width={W} height={H} fill="#020306" />
            <g opacity={sm(ramp(f, BLACK + 4, BLACK + 16))} transform={`translate(540 820) scale(${0.92 + 0.08 * sm(ramp(f, BLACK + 4, BLACK + 20))}) translate(-540 -820)`}>
              <text x={540} y={780} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={88} fill="#ffffff">WOULD YOU</text>
              <text x={540} y={890} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={88} fill="#7fd0ff">STOP TIME FOREVER?</text>
              {/* a stopped clock under the question */}
              <g transform="translate(540 1020)"><circle r={44} fill="none" stroke="#cfd8e4" strokeWidth={5} /><path d="M0,0 V-30 M0,0 L20,8" stroke="#cfd8e4" strokeWidth={5} strokeLinecap="round" /><circle r={5} fill="#7fd0ff" /></g>
            </g>
            <g opacity={sm(ramp(f, END, END + 14))}>
              <text x={540} y={1300} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={70}><tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>
              <text x={540} y={1360} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={5} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
              <text x={540} y={1700} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} fill="#7d8798">A fictional "what if". The time-stop rules are invented for the story.</text>
              <text x={540} y={1732} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={20} fill="#5d6a80">Styles 23 · 31 · 39 · 01 from deenukhan/animation-styles (MIT)</text>
            </g>
          </g>
        )}
        {f < BLACK ? <Vignette k={0.5} /> : null}
        {f < BLACK ? <PaperGrain op={0.1} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
