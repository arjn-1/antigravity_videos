// S6 — THE FINAL QUESTION (1:06–1:23). She stands before a huge glass wall: warm memories reflected on
// one side (childhood, friends, achievement, a happy evening), difficult ones faint on the other. She
// closes her eyes; every fragment freezes; the camera pulls back to show her alone in a vast space;
// a close-up with "WOULD YOU WANT PERFECT MEMORY?"; FictionalEngineer end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MemDefs, MemFrame, Threads, Shards } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, eout, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

// tiny painted memory vignettes (drawn in a 300x220 box)
const Kite: React.FC = () => (<g><rect width={300} height={220} fill="#8fc8ee" /><rect y={170} width={300} height={50} fill="#7ab85a" /><path d="M210,40 l30,30 -30,30 -30,-30 Z" fill="#e8433b" /><path d="M210,100 Q170,150 110,150" stroke="#333" strokeWidth={2} fill="none" /><circle cx={100} cy={128} r={12} fill="#a87650" /><rect x={90} y={140} width={22} height={32} rx={6} fill="#ffb03a" /></g>);
const Friends: React.FC = () => (<g><rect width={300} height={220} fill="#f2c27a" /><circle cx={240} cy={50} r={30} fill="#fff1c0" />{[70, 150, 230].map((x, i) => <g key={i}><circle cx={x} cy={110} r={22} fill={["#9a6a46", "#e8c4a4", "#7a4e30"][i]} /><rect x={x - 26} y={132} width={52} height={88} rx={14} fill={["#2f7f8f", "#a8483a", "#5a4a8a"][i]} /></g>)}<path d="M96,150 L124,150 M176,150 L204,150" stroke="#e8c4a4" strokeWidth={10} strokeLinecap="round" /></g>);
const Grad: React.FC = () => (<g><rect width={300} height={220} fill="#2a3a6a" />{Array.from({ length: 14 }).map((_, i) => <rect key={i} x={20 + (i * 47) % 270} y={20 + (i * 31) % 120} width={10} height={6} fill={["#ffd23f", "#ff6a6a", "#7fe8ff"][i % 3]} transform={`rotate(${i * 25} ${20 + (i * 47) % 270} ${20 + (i * 31) % 120})`} />)}<circle cx={150} cy={120} r={26} fill="#9a6a46" /><path d="M110,100 L150,84 L190,100 L150,116 Z" fill="#111" /><rect x={118} y={146} width={64} height={74} rx={16} fill="#111" /></g>);
const Sunset: React.FC = () => (<g><rect width={300} height={220} fill="#f08a5a" /><rect y={120} width={300} height={100} fill="#2a5a8a" /><circle cx={150} cy={122} r={40} fill="#ffe08a" /><path d="M40,200 q20,-30 40,0 M200,190 q20,-30 40,0" stroke="#111" strokeWidth={6} fill="none" /></g>);
const Rain: React.FC = () => (<g><rect width={300} height={220} fill="#2a3240" />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(i * 37) % 300},${(i * 53) % 220} l-8,22`} stroke="#8a9ab0" strokeWidth={2} />)}<rect x={190} y={90} width={26} height={90} rx={10} fill="#1a1e26" /><circle cx={203} cy={80} r={14} fill="#1a1e26" /></g>);
const Argue: React.FC = () => (<g><rect width={300} height={220} fill="#3a2e3a" /><rect x={70} y={90} width={40} height={130} rx={14} fill="#1a1418" /><circle cx={90} cy={74} r={20} fill="#1a1418" /><rect x={190} y={90} width={40} height={130} rx={14} fill="#1a1418" /><circle cx={210} cy={74} r={20} fill="#1a1418" /><path d="M120,60 l20,-14 M170,60 l-20,-14" stroke="#c94a4a" strokeWidth={5} /></g>);

export const S6Glass: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c14 = wcue(14, 0, "S6");
  const cForget = wcue(14, 13, "S6");
  const CLOSE = c14 - 6;                   // she closes her eyes
  const FREEZE = c14 + 8;                  // memories freeze
  const fm = Math.min(f, FREEZE);
  const pullK = eio(ramp(f, FREEZE, FREEZE + 80));
  const closeUp = eio(ramp(f, FREEZE + 95, FREEZE + 140));
  const END0 = Math.max(cForget + 40, dur - 110);
  const z = lerp(1.0, 0.62, pullK) + closeUp * 1.9;
  const fy = lerp(lerp(980, 1000, pullK), 916, closeUp);
  const eyesShut = ease(ramp(f, CLOSE, CLOSE + 8)) * (1 - ease(ramp(f, FREEZE + 120, FREEZE + 134)));
  const qk = pop(f - (c14 + 20), 12);
  const endK = ease(ramp(f, END0, END0 + 16));
  const warm = [
    { id: "k", x: 230, y: 520, rot: -5, C: Kite, label: "CHILDHOOD", t: 10 },
    { id: "fr", x: 200, y: 900, rot: 4, C: Friends, label: "FRIENDSHIP", t: 40 },
    { id: "g", x: 250, y: 1240, rot: -3, C: Grad, label: "ACHIEVEMENT", t: 70 },
    { id: "s", x: 470, y: 330, rot: 3, C: Sunset, label: "HAPPINESS", t: 100 },
  ];
  const cold = [
    { id: "r", x: 860, y: 560, rot: 5, C: Rain, t: 130 },
    { id: "a", x: 880, y: 960, rot: -4, C: Argue, t: 150 },
  ];
  // eye positions of the Person rig (h=980 at x=540,y=1740): eyes at local (±17,-700) * s
  const ps = 980 / 790, ex = 540, ey = 1740 - 700 * ps;
  return (
    <AbsoluteFill style={{ background: "#05060a" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <DocDefs /><MemDefs />
          <linearGradient id="s6glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a2418" /><stop offset="0.5" stopColor="#141a24" /><stop offset="1" stopColor="#0c1220" /></linearGradient>
          <linearGradient id="s6floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1c24" /><stop offset="1" stopColor="#05060a" /></linearGradient>
        </defs>
        <g transform={cam(z, 540, fy)}>
          {/* a vast dark hall; the glass wall */}
          <rect x={-1400} y={-1400} width={3880} height={4800} fill="#05060a" />
          <rect x={-60} y={160} width={1200} height={1580} fill="url(#s6glass)" />
          {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-60 + i * 200} y={160} width={8} height={1580} fill="#3a4250" />)}
          <rect x={-60} y={150} width={1200} height={14} fill="#3a4250" />
          <rect x={-1400} y={1740} width={3880} height={1200} fill="url(#s6floor)" />
          <path d="M-60,1740 L-1400,2900 M1140,1740 L2480,2900" stroke="#1e222c" strokeWidth={6} />
          {/* reflected memories */}
          {warm.map((m) => <MemFrame key={m.id} id={`s6${m.id}`} x={m.x} y={m.y} w={300} h={220} rot={m.rot} k={ramp(f, m.t, m.t + 18)} tone="warm" f={fm} label={m.label}><m.C /></MemFrame>)}
          {cold.map((m) => <MemFrame key={m.id} id={`s6${m.id}`} x={m.x} y={m.y} w={300} h={220} rot={m.rot} k={ramp(f, m.t, m.t + 24) * 0.8} tone="dim" f={fm}><m.C /></MemFrame>)}
          <Threads pts={warm.map((m) => ({ x: m.x, y: m.y }))} from={{ x: 540, y: 820 }} f={fm} k={ramp(f, 40, 90) * 0.8} />
          <Threads pts={cold.map((m) => ({ x: m.x, y: m.y }))} from={{ x: 540, y: 820 }} f={fm} k={ramp(f, 140, 180) * 0.5} c="#7f9fcf" />
          {/* her reflection, faint */}
          <g opacity={0.18}><Person {...CAST.memo} x={540} y={1700} h={760} t={fm} /></g>
          {/* her, alone before the glass */}
          <Person {...CAST.memo} x={540} y={1740} h={980} facing={lerp(-0.6, 0.5, ramp(f, 60, 180)) * (1 - ramp(f, CLOSE - 20, CLOSE))} t={fm} mood={f > CLOSE ? "neutral" : "smile"} />
          {eyesShut > 0 ? [-17, 17].map((dx) => (
            <g key={dx} opacity={eyesShut}>
              <ellipse cx={ex + dx * ps} cy={ey} rx={9 * ps} ry={7 * ps} fill={CAST.memo.skin} />
              <path d={`M${ex + (dx - 8) * ps},${ey + 1} q${8 * ps},${4 * ps} ${16 * ps},0`} stroke="#1b1410" strokeWidth={3} fill="none" />
            </g>
          )) : null}
          <Shards f={fm} cx={540} cy={900} r={700} n={60} op={0.6} />
        </g>
        {f >= FREEZE && f < FREEZE + 5 ? <rect width={1080} height={1920} fill="#fff" opacity={0.35 * (1 - (f - FREEZE) / 5)} /> : null}
        {/* the question */}
        {qk > 0 ? (
          <g opacity={1 - endK} transform={`translate(540 ${lerp(190, 230, closeUp)}) scale(${qk})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">WOULD YOU WANT</text>
            <text x={0} y={120} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#ffd98a" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">PERFECT MEMORY?</text>
          </g>
        ) : null}
        {/* end card */}
        {endK > 0 ? (
          <g opacity={endK}>
            <rect width={1080} height={1920} fill="#08090e" />
            <rect width={1080} height={1920} fill="url(#d-vig)" />
            <text x={540} y={600} textAnchor="middle" fontFamily={SERIF} fontSize={76} fill="#fff">Would you want</text>
            <text x={540} y={690} textAnchor="middle" fontFamily={SERIF} fontSize={76} fill="#ffd98a">perfect memory?</text>
            <text x={540} y={770} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={8} fill="#fff">TELL US IN THE COMMENTS</text>
            {(() => {
              const k = eout(clamp((f - END0 - 10) / 18));
              return <text x={540} y={1020} textAnchor="middle" fontFamily="Lilita One" fontSize={118} opacity={k} transform={`translate(0 ${(1 - k) * 30})`} stroke="#08090e" strokeWidth={10} paintOrder="stroke">
                <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>;
            })()}
            <rect x={190} y={1065} width={700 * ease(ramp(f, END0 + 26, END0 + 44))} height={4} fill="#3fe0ff" />
            <text x={540} y={1130} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={4} fill="#fff" opacity={ease(ramp(f, END0 + 30, END0 + 46))}>QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
            <text x={540} y={1200} textAnchor="middle" fontFamily={SANS} fontWeight={500} fontSize={24} letterSpacing={2} fill="#a8a090" opacity={ease(ramp(f, END0 + 40, END0 + 56))}>A fictional thought experiment. Real memory is reconstructive.</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {f < 8 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 8} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
