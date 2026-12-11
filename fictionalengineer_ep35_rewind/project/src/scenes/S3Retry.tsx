// S3 — A SECOND CHANCE AT EVERYTHING (0:20–0:31). Style 09 urban-sketch vignettes linked by a gold one-line
// (Style 13) that sweeps across the page at each change: retry the interview, answer the ignored call, catch the
// falling mug, arrive early, choose kinder words with Maya — then Noah smiling as he realises what this means.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { Walker } from "../components/walker";
import { Bubble, Corner, GoldSweep, Mug, Office, Phone, Room } from "../components/x_s23";
import {
  GOLD, INK, InkLayer, OneLine, OneLineDefs, P, SilentDefs, Title, UrbanDefs, UrbanPage, Wash, lerp, ramp, seed3, sk, skBox, sm, timelinePts,
} from "../styles/ep35/kit";
import { wcue } from "../timing";

const Defs = () => <defs><UrbanDefs /><OneLineDefs /><SilentDefs /></defs>;
const Tick: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) =>
  k > 0 ? <OneLine pts={[P(x - 34, y), P(x - 8, y + 26), P(x + 40, y - 34)].flatMap((p, i, a) => i ? Array.from({ length: 10 }, (_, j) => P(lerp(a[i - 1].x, p.x, (j + 1) / 10), lerp(a[i - 1].y, p.y, (j + 1) / 10))) : [p])} b={k} w={10} /> : null;

export const S3Retry: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const se = seed3(f);
  const cInterview = wcue(5, 4, "S3");
  const cAnswer = wcue(5, 5, "S3");
  const cIgnored = wcue(5, 9, "S3");
  const cFix = wcue(5, 10, "S3");
  const cOr = wcue(5, 14, "S3");
  const cDecision = wcue(5, 17, "S3");
  const cImpossible = wcue(5, 21, "S3");
  const B = [0, cAnswer - 2, cFix - 2, cOr - 2, cDecision + 22, cImpossible + 58, dur];
  const vi = B.findIndex((b, i) => f >= b && f < B[i + 1]);
  const t = f - B[vi];
  const sweeps = B.slice(1, 6).map((b) => ramp(f, b - 10, b + 14) * 1.4);
  let body: React.ReactNode = null;
  if (vi === 0) {
    // 1 — the interview, answered right this time
    body = (
      <UrbanPage>
        <Office seed={se} />
        <CelFace who="noah" f={f} x={640} y={860} s={0.95} expr="neutral" expr2="excited" mix={sm(ramp(f, cInterview - 6, cInterview + 8))} talk={f > 6 && f < cAnswer - 10 ? 0.7 : 0} turn={-0.0} look={[-0.6, 0.1]} id="s3a" />
        {/* the interviewer, back to camera */}
        <g>
          <path d="M-40,1920 C-30,1500 60,1360 200,1330 C340,1360 430,1500 440,1920 Z" fill="#47708f" stroke={INK} strokeWidth={5} />
          <ellipse cx={200} cy={1210} rx={120} ry={140} fill="#3a2a1c" stroke={INK} strokeWidth={5} />
          <path d="M90,1180 C120,1080 290,1080 312,1180" fill="none" stroke="#6a4a2a" strokeWidth={10} />
        </g>
        <Bubble x={520} y={300} w={700} h={130} text="Here's how I'd solve it." k={ramp(f, 8, 16)} seed={se + 3} tail={0.4} fs={46} />
        <Tick x={830} y={420} k={ramp(f, cInterview, cInterview + 12)} />
        <Corner text="RETRY 1/5" />
      </UrbanPage>
    );
  } else if (vi === 1) {
    // 2 — the call he ignored: answered at once
    const ans = sm(ramp(f, cIgnored - 10, cIgnored + 6));
    body = (
      <UrbanPage>
        <Room seed={se} tint="#4f95cf" />
        <Wash><path d="M120,1050 L960,1040 L980,1180 L100,1190 Z" fill="#8f5430" opacity={0.85} /></Wash>
        <InkLayer><path d={sk([P(120, 1050), P(960, 1040), P(980, 1180), P(100, 1190), P(120, 1050)], se + 4)} stroke={INK} strokeWidth={3.5} fill="none" /></InkLayer>
        <Phone x={lerp(540, 600, ans)} y={lerp(980, 640, ans)} rot={lerp(-8, 0, ans)} s={lerp(1, 1.5, ans)} ring={ans < 0.5 ? (Math.sin(t * 1.2) > 0 ? 1 : 0.4) : 0} seed={se + 5}
          text={ans < 0.5 ? "INCOMING CALL" : "CONNECTED"} screen={ans < 0.5 ? "#9fc4e8" : "#a8e0a0"} />
        <Hand x={lerp(980, 720, ans)} y={lerp(1520, 1000, ans)} s={1} rot={lerp(-20, -8, ans)} curl={[0.4 * ans, 0.6 * ans, 0.65 * ans, 0.65 * ans, 0.6 * ans]} watch back />
        <Bubble x={540} y={290} w={560} h={110} text="1 missed call" k={ramp(t, 2, 8)} seed={se + 6} strike={ramp(f, cIgnored, cIgnored + 8)} fs={44} />
        <Tick x={860} y={300} k={ramp(f, cIgnored + 6, cIgnored + 16)} />
        <Corner text="RETRY 2/5" />
      </UrbanPage>
    );
  } else if (vi === 2) {
    // 3 — the mug that broke: caught this time
    const fall = sm(ramp(t, 4, 26));
    const catchK = ramp(t, 22, 30);
    const my = lerp(560, 1010, fall);
    body = (
      <UrbanPage>
        <Room seed={se} tint="#e8a93f" />
        <Wash><path d="M160,600 L620,590 L620,630 L160,640 Z" fill="#6f4a30" opacity={0.9} /></Wash>
        <InkLayer><path d={skBox(160, 600, 620, 636, se + 7)} stroke={INK} strokeWidth={3} fill="none" /></InkLayer>
        {/* the previous timeline: the broken mug, dashed and crossed out */}
        <g opacity={0.55 * (1 - ramp(t, 20, 34))}>
          <path d="M440,1400 L520,1360 L560,1420 L620,1380 L660,1430 L600,1460 L480,1460 Z" fill="none" stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
          <path d="M430,1350 L680,1480 M680,1350 L430,1480" stroke="#c8321e" strokeWidth={7} strokeLinecap="round" opacity={ramp(t, 8, 14)} />
        </g>
        <Mug x={lerp(560, 600, fall)} y={my} rot={fall * 140 * (1 - catchK)} seed={se + 8} s={1.2} />
        {fall < 0.95 ? <path d={`M${560},${my - 120} L${560},${my - 220}`} stroke={INK} strokeWidth={3} strokeDasharray="14 10" opacity={0.6} /> : null}
        <Hand x={lerp(1000, 680, sm(ramp(t, 8, 24)))} y={lerp(1300, 1170, sm(ramp(t, 8, 24)))} s={1} rot={-70} curl={[0.5 * catchK, 0.7 * catchK, 0.7 * catchK, 0.7 * catchK, 0.6 * catchK]} watch back />
        <Bubble x={540} y={290} w={420} h={110} text="Not this time." k={ramp(t, 26, 32)} seed={se + 9} fs={46} />
        <Corner text="RETRY 3/5" />
      </UrbanPage>
    );
  } else if (vi === 3) {
    // 4 — the appointment he missed: arriving early
    const walk = sm(ramp(t, 0, 30));
    body = (
      <UrbanPage>
        <Wash>
          <path d="M60,200 L1020,190 L1030,1180 L50,1190 Z" fill="#8fa070" opacity={0.55} />
          <path d="M380,700 L700,695 L700,1180 L380,1185 Z" fill="#4f95cf" opacity={0.7} />
          <path d="M40,1190 L1060,1180 L1060,1920 L40,1920 Z" fill="#8f7f68" opacity={0.7} />
        </Wash>
        <InkLayer>
          <path d={skBox(60, 200, 1030, 1185, se + 10)} stroke={INK} strokeWidth={3} fill="none" />
          <path d={skBox(380, 700, 700, 1180, se + 11)} stroke={INK} strokeWidth={3} fill="none" />
          <path d={sk([P(540, 700), P(540, 1180)], se + 12)} stroke={INK} strokeWidth={2.4} fill="none" />
          <path d={skBox(300, 300, 780, 420, se + 13)} stroke={INK} strokeWidth={3} fill="none" />
        </InkLayer>
        <text x={540} y={382} textAnchor="middle" fontFamily="'Lilita One', serif" fontSize={70} fill={INK}>CLINIC</text>
        {/* wall clock: 9:50 */}
        <g transform="translate(860 560)">
          <circle r={90} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0,-78 L0,-66`} stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
          <path d="M0,0 L0,-64" stroke={INK} strokeWidth={5} transform="rotate(300)" strokeLinecap="round" />
          <path d="M0,0 L0,-44" stroke={INK} strokeWidth={8} transform="rotate(295)" strokeLinecap="round" />
        </g>
        <g transform="translate(200 580)"><rect x={-110} y={-50} width={220} height={100} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={4} /><text x={0} y={-8} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill={INK}>APPOINTMENT</text><text x={0} y={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#c8321e">10:00</text></g>
        <Walker who="noah" f={f} x={lerp(-80, 300, walk)} y={1320} h={560} phase={walk * 9} stride={1 - ramp(t, 26, 32)} reach={ramp(t, 30, 38) * 0.9} id="s3w" />
        <Bubble x={560} y={1640} w={420} h={100} text="Early. 9:50" k={ramp(t, 30, 36)} seed={se + 14} tail={-0.6} fs={44} />
        <Corner text="RETRY 4/5" />
      </UrbanPage>
    );
  } else if (vi === 4) {
    // 5 — the conversation: different words
    const sw = ramp(t, 22, 30);
    body = (
      <UrbanPage>
        <Room seed={se} tint="#c76e3c" />
        <CelFace who="noah" f={f} x={330} y={980} s={0.72} turn={0.6} expr="worried" expr2="neutral" mix={sw} look={[0.7, 0]} talk={t > 30 && t < 60 ? 0.6 : 0} id="s3n" />
        <g transform="translate(1520 0) scale(-1 1)">
          <CelFace who="maya" f={f} x={760} y={1000} s={0.7} turn={0.6} expr="worried" expr2="happy" mix={ramp(t, 52, 66)} look={[0.7, 0]} id="s3m" />
        </g>
        <Bubble x={420} y={340} w={460} h={110} text="Whatever." k={ramp(t, 4, 10) * (1 - ramp(t, 30, 36))} seed={se + 15} tail={-0.4} strike={ramp(t, 14, 24)} fs={48} />
        <Bubble x={420} y={340} w={640} h={120} text="You're right. I'm sorry." k={ramp(t, 32, 40)} seed={se + 16} tail={-0.4} fs={46} />
        <Bubble x={760} y={600} w={200} h={100} text="♥" k={ramp(t, 62, 70)} seed={se + 17} tail={0.3} fs={56} />
        <Corner text="RETRY 5/5" />
      </UrbanPage>
    );
  } else {
    // Noah realises: almost any ordinary mistake can be corrected
    body = (
      <UrbanPage>
        <Room seed={se} tint="#e8a93f" />
        <CelFace who="noah" f={f} x={540} y={1000} s={lerp(1.45, 1.6, ramp(t, 0, 90))} expr="neutral" expr2="happy" mix={sm(ramp(t, 4, 22))} look={[0, 0]} boil id="s3h" />
      </UrbanPage>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <Defs />
        {body}
        {vi === 5 ? <OneLine pts={timelinePts(1700, 160, 4, -80, 1160, 500, 3)} b={Math.min(1, ramp(t, 0, 40))} w={8} /> : null}
        {sweeps.map((k, i) => <GoldSweep key={i} k={k} y={900 + (i % 2) * 200} seed={i + 2} />)}
      </svg>
      {vi === 5 ? <Title lines={[["A SECOND CHANCE", "#ffffff"], ["AT EVERYTHING", GOLD]]} k={ramp(t, 10, 22)} y={250} size={68} /> : null}
    </AbsoluteFill>
  );
};
