// S2 ESCAPE THROUGH ANY OPENING — a locked gate; a brief Red papercut (style 24) wave transition; Elias turns to water,
// collapses into a shallow stream, flows under the gate, gathers and rebuilds legs → torso → arms → face; laughs.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { ramp } from "../styles/ep38/kit";
import { Body } from "../styles/ep38/mat";
import { NightCity, Vignette } from "../styles/ep38/time";
import { Drop, Liquid, LiquidDefs, PC_BORDER, RedPaper, RedPaperDefs, Ripples, Splash, Stream, clamp, hash, lerp, sm, waveBand, scalloped } from "../styles/ep38/water";

const W = 1080, H = 1920;
const FLOOR = 1640, GX = 600, GAP = 54;
// Locked gate, side-on: a steel panel with a padlock, open only at the floor
const Gate: React.FC<{ front?: boolean }> = ({ front }) => (
  <g>
    {front ? (
      <g>
        {/* front view of the gate across an alley */}
        <rect x={140} y={620} width={800} height={FLOOR - 620 - GAP} fill="#2b3340" stroke="#11151c" strokeWidth={8} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={170 + i * 64} y={640} width={22} height={FLOOR - 660 - GAP} fill="#4a5566" />)}
        <rect x={140} y={900} width={800} height={26} fill="#3b4656" />
        <rect x={140} y={1300} width={800} height={26} fill="#3b4656" />
        <g transform="translate(540 960)"><path d="M-30,0 v-40 a30,30 0 0,1 60,0 v40" fill="none" stroke="#b9c2cc" strokeWidth={12} /><rect x={-46} y={0} width={92} height={80} rx={10} fill="#c9a227" stroke="#6b5410" strokeWidth={5} /><circle cx={0} cy={36} r={9} fill="#3a2a10" /></g>
        <rect x={140} y={FLOOR - GAP} width={800} height={GAP} fill="#05070a" opacity={0.85} />
      </g>
    ) : (
      <g>
        <rect x={GX - 110} y={380} width={220} height={FLOOR - 380 - GAP} fill="#2b3340" stroke="#11151c" strokeWidth={8} />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={GX - 96 + i * 36} y={400} width={16} height={FLOOR - 420 - GAP} fill="#4a5566" />)}
        <rect x={GX - 110} y={640} width={220} height={24} fill="#3b4656" />
        <rect x={GX - 110} y={1200} width={220} height={24} fill="#3b4656" />
        <rect x={GX - 124} y={FLOOR - GAP - 26} width={248} height={26} fill="#1a2028" />
        <g transform={`translate(${GX} 900)`}><path d="M-30,0 v-40 a30,30 0 0,1 60,0 v40" fill="none" stroke="#b9c2cc" strokeWidth={12} /><rect x={-46} y={0} width={92} height={80} rx={10} fill="#c9a227" stroke="#6b5410" strokeWidth={5} /><circle cx={0} cy={36} r={9} fill="#3a2a10" /></g>
        <path d={`M${GX - 110},860 q60,60 110,40 q60,-20 110,40`} fill="none" stroke="#8a929c" strokeWidth={10} strokeDasharray="18 6" />
      </g>
    )}
  </g>
);
const Alley: React.FC<{ f: number; px?: number }> = ({ f, px = 0 }) => (
  <g>
    <g opacity={0.7}><NightCity f={f} ground={FLOOR} px={px} id="s2n" /></g>
    <rect width={W} height={H} fill="#0b1626" opacity={0.35} />
    <rect y={FLOOR} width={W} height={H - FLOOR} fill="#1a2230" />
    <rect y={FLOOR} width={W} height={6} fill="#3a4658" />
    {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={80 + i * 140} cy={FLOOR + 90 + (i % 2) * 60} rx={70} ry={14} fill="#8fb8d8" opacity={0.12} />)}
  </g>
);

export const S2Gate: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const A1 = 58, B1 = 86, C1 = 236, D1 = 322;
  // ---- C: side view, transform → collapse → flow → gather
  const g = f - B1;
  const wave = sm(ramp(g, 0, 34));
  const collapse = sm(ramp(g, 30, 62));
  const flow = sm(ramp(g, 56, 118));
  const gather = sm(ramp(g, 104, 150));
  const ex = 240; // Elias's start
  // puddle/stream geometry along the floor
  const head = lerp(ex + 80, 960, flow);
  const tail = lerp(ex - 60, 820, sm(ramp(g, 70, 140)));
  const nPts = 26;
  const streamPts: [number, number][] = Array.from({ length: nPts }, (_, i) => [lerp(tail, head, i / (nPts - 1)), FLOOR - 8]);
  const thick = (i: number, n: number) => {
    const t = i / (n - 1);
    const vol = collapse * (1 - gather);
    const underGate = Math.abs(lerp(tail, head, t) - GX) < 120 ? 0.5 : 1;
    return (16 + 44 * vol * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.05))) * underGate;
  };
  const pool = gather; // water pooling on the far side
  // ---- D: rebuild on the far side (legs → torso → arms → face), then water → skin
  const d = f - C1;
  const rise = sm(ramp(d, 0, 46));
  const skin = sm(ramp(d, 44, 76));
  const RX = 830, RS = 0.9;
  const bodyH = 1000 * RS;
  return (
    <AbsoluteFill style={{ background: "#0a0f18" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><RedPaperDefs /><LiquidDefs id="s2lq" lx={200} ly={900} blur={10} /></defs>
        {f < A1 ? (
          <g transform={`translate(540 1200) scale(${1 + f * 0.002}) translate(-540 -1200)`}>
            <Alley f={f} />
            <Gate front />
            <Body who="elias" f={f} x={540} y={1880} s={0.78} expr={f < 30 ? "curious" : "happy"} look={[0, 0.9]} id="s2e" pose={{ la: 12, ra: 12 }} />
          </g>
        ) : f < B1 ? (
          // papercut transition: layered water bands sweep across a cut-paper Elias
          <RedPaper f={f}>
            <rect width={W} height={H} fill="#fff" />
            <path d={scalloped(84, 180, 996, 1740, 52)} fill="#000" />
            <path d={PC_BORDER} fill="#000" />
            <g transform={`translate(540 1650) scale(1.05)`}>
              <path d="M-60,0 L-56,-420 L-120,-430 L-150,-700 Q-100,-770 -30,-780 L-26,-800 L26,-800 L30,-780 Q100,-770 150,-700 L120,-430 L56,-420 L60,0 L16,0 L10,-380 L-10,-380 L-16,0 Z" fill="#fff" /><ellipse cx={0} cy={-880} rx={70} ry={86} fill="#fff" />
            </g>
            {Array.from({ length: 9 }, (_, i) => {
              const k = sm(ramp(f, A1 + i * 2, A1 + 18 + i * 2));
              const y = lerp(1800, 600 + i * 120, k);
              return <path key={i} d={waveBand(y, 16, 160 + i * 10, 26, f * 0.3 + i, 90, 990)} fill="#000" />;
            })}
          </RedPaper>
        ) : f < C1 ? (
          <g>
            <Alley f={f} px={-80} />
            {/* Elias turns to water and sinks into the floor */}
            {collapse < 0.98 ? (
              <g opacity={1 - collapse * 0.9}>
                <Body who="elias" f={f} x={ex} y={FLOOR} s={0.9} from="human" to="water" wave={wave} id="s2b" pose={{ squash: lerp(1, 0.25, collapse), la: lerp(12, 40, collapse), ra: lerp(12, 40, collapse) }} expr="happy" mood="happy" />
              </g>
            ) : null}
            <Liquid id="s2lq">
              {collapse > 0.02 ? <Stream pts={streamPts} r={thick} f={f} wob={3} /> : null}
              {/* droplets in slow motion catching up with the main mass */}
              {g > 70 && g < 150 ? Array.from({ length: 6 }, (_, i) => { const t = clamp((g - 70 - i * 9) / 40); const x = lerp(ex - 120 + i * 30, head - 40, sm(t)), y = FLOOR - 10 - Math.sin(t * Math.PI) * 40; return t < 1 ? <circle key={i} cx={x} cy={y} r={10} fill="#fff" /> : null; }) : null}
              {pool > 0.01 ? <ellipse cx={850} cy={FLOOR - 10} rx={40 + 120 * pool} ry={14 + 26 * pool} fill="#fff" /> : null}
              {pool > 0.3 ? <circle cx={850} cy={FLOOR - 30 - 40 * pool} r={30 * pool} fill="#fff" /> : null}
            </Liquid>
            <Ripples x={850} y={FLOOR - 4} t={g - 110} sx={1.6} sy={0.12} />
            <Gate />
            <Liquid id="s2lq"><Splash x={GX + 60} y={FLOOR - 10} t={g - 92} n={8} speed={8} size={8} seed={4} /></Liquid>
          </g>
        ) : f < D1 ? (
          <g>
            <Alley f={f} px={-140} />
            <Gate />
            {/* the column of water rises and becomes him, bottom to top */}
            <Liquid id="s2lq">
              <ellipse cx={RX} cy={FLOOR - 10} rx={160 * (1 - rise * 0.6)} ry={36 * (1 - rise * 0.5)} fill="#fff" />
              {Array.from({ length: 8 }, (_, i) => { const y = FLOOR - 40 - i * 110 * rise; const r = 50 - i * 3; return y > FLOOR - bodyH * rise - 10 && rise < 0.6 ? <circle key={i} cx={RX + Math.sin(f * 0.2 + i) * 10} cy={y} r={r * (0.6 - rise)} fill="#fff" /> : null; })}
            </Liquid>
            <mask id="s2-rise" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
              <rect x={0} y={FLOOR - bodyH * rise - 60} width={W} height={H} fill="#fff" />
            </mask>
            <g mask="url(#s2-rise)">
              <Body who="elias" f={f} x={RX} y={FLOOR} s={RS} from="water" to="human" wave={skin} src={[0, -10]} id="s2r" pose={{ la: lerp(30, 14, skin), ra: lerp(30, 14, skin) }} expr="surprised" mood="surprised" />
            </g>
            {Array.from({ length: 10 }, (_, i) => { const t = (d * 2 + i * 23) % 70; return skin < 0.9 ? <Drop key={i} x={RX - 120 + i * 26} y={FLOOR - 40 - t * 6} r={7} op={1 - t / 70} /> : null; })}
          </g>
        ) : (
          <g>
            <Alley f={f} px={-160} />
            <rect width={W} height={H} fill="#0b1626" opacity={0.35} />
            <CelFace who="elias" f={f} x={540} y={900} s={1.5} expr="happy" expr2="excited" mix={0.5 + 0.5 * Math.sin((f - D1) * 0.3)} talk={0.8} look={[0, 0.5]} turn={0.15} light="#8fd6ff" id="s2f" />
          </g>
        )}
        <Vignette k={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
