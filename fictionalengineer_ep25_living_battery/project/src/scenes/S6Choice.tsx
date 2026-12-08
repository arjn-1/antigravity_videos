// S6 — WOULD YOU BECOME A LIVING BATTERY? (1:08–1:20). In a dark lab he looks down at his hand as a faint glow
// gathers at his fingertips; the camera circles him while small arcs between his hands light the darkness; close-up
// of his eye catching the blue light; wide shot of him in a futuristic city at night as the camera pulls back over
// thousands of lights; question; end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ElecDefs, Arc, FingerCharge, BigHand, handTips } from "../doc/electric";
import { NightDefs, NightCity } from "../doc/night";
import { MemDefs, Eye } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#b07a56", SLEEVE = "#1e2a44";

const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.9} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if" inspired by electric eels. Human nerves use tiny</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">electrical signals, but no human organ can store or release a discharge.</text>
  </g>
);

/** Dark lab backdrop that can pan horizontally (fake orbit). */
const Lab: React.FC<{ f: number; pan: number; glow: number }> = ({ f, pan, glow }) => {
  const r = rng(25);
  return (
    <g>
      <rect x={-1200} y={-1200} width={3500} height={4400} fill="#06080e" />
      <g transform={`translate(${-pan} 0)`}>
        {Array.from({ length: 14 }).map((_, i) => {
          const x = -1400 + i * 300, h = 700 + r() * 400;
          return (
            <g key={i}>
              <rect x={x} y={1500 - h} width={220} height={h} fill="#0e121c" stroke="#161c28" strokeWidth={4} />
              {Array.from({ length: 6 }).map((_, j) => <rect key={j} x={x + 20} y={1500 - h + 40 + j * 90} width={60} height={8} rx={3} fill={j % 2 ? "#3a8aff" : "#5fe0ff"} opacity={0.25 + 0.35 * Math.abs(Math.sin(f * 0.07 + i + j))} />)}
              {i % 3 === 0 ? <rect x={x + 30} y={1500 - h - 260} width={160} height={110} rx={6} fill="#0c2a3a" stroke="#2a6a8a" strokeWidth={3} opacity={0.9} /> : null}
            </g>
          );
        })}
        {Array.from({ length: 6 }).map((_, i) => <path key={`c${i}`} d={`M${-1300 + i * 700},300 C${-1100 + i * 700},600 ${-900 + i * 700},200 ${-700 + i * 700},500`} stroke="#14181f" strokeWidth={10} fill="none" />)}
      </g>
      <rect x={-1200} y={1500} width={3500} height={1600} fill="#080a10" />
      <ellipse cx={540} cy={1500} rx={600} ry={60} fill="#5ab8ff" opacity={0.12 * glow} />
    </g>
  );
};

export const S6Choice: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cOrbit = wcue(12, 5, "S6") - 4;
  const cEye = wcue(13, 0, "S6") - 4;
  const cCity = wcue(13, 8, "S6") - 4;
  const end = wcue(13, 13, "S6") + 26;
  const endK = ease(ramp(f, end, end + 14));
  const qK = pop(f - cCity - 6, 10);

  let shot: React.ReactNode;
  if (f < cOrbit) {
    // he looks down at his right hand; glow gathers at the fingertips
    const u = ramp(f, 0, cOrbit);
    const g = ease(ramp(f, 10, cOrbit - 4));
    const { tips } = handTips(600, 1330, 1.7, -12);
    shot = (
      <g transform={cam(lerp(1.0, 1.06, u), 540, 960)}>
        <Lab f={f} pan={u * 80} glow={g} />
        <g opacity={0.9}><Person {...CAST.volt} x={420} y={3300} h={3200} t={f} mood="neutral" /></g>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={0.45} />
        <ellipse cx={560} cy={760} rx={420} ry={520} fill="#5ab8ff" opacity={0.12 * g} style={{ mixBlendMode: "screen" }} />
        <BigHand x={600} y={1330} s={1.7} rot={-12} skin={SKIN} sleeve={SLEEVE} glow={g} curl={0.1} />
        {tips.map((t, i) => <FingerCharge key={i} x={t[0]} y={t[1] + 8} f={f + i * 4} k={g * 0.8} r={26} />)}
      </g>
    );
  } else if (f < cEye) {
    // fake orbit: background pans, arcs jump between his hands
    const u = ramp(f, cOrbit, cEye);
    const k = 0.7 + 0.3 * Math.sin(f * 0.8);
    const L = handTips(300, 1320, 1.0, 40), R = handTips(780, 1320, 1.0, -40);
    shot = (
      <g transform={cam(lerp(1.05, 1.0, u), 540 + Math.sin(u * Math.PI) * 30, 960)}>
        <Lab f={f} pan={200 + eio(u) * 900} glow={k} />
        <g transform="translate(540 3480)"><Person {...CAST.volt} x={0} y={0} h={3300} t={f} mood="neutral" /></g>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={0.5} />
        <ellipse cx={540} cy={900} rx={520} ry={620} fill="#5ab8ff" opacity={0.16 * k} style={{ mixBlendMode: "screen" }} />
        <BigHand x={300} y={1320} s={1.0} rot={40} skin={SKIN} sleeve={SLEEVE} glow={k} />
        <BigHand x={780} y={1320} s={1.0} rot={-40} skin={SKIN} sleeve={SLEEVE} glow={k} />
        <Arc x1={L.tips[3][0]} y1={L.tips[3][1]} x2={R.tips[0][0]} y2={R.tips[0][1]} f={f} k={k} w={4.5} branches={5} seed={4} />
        <Arc x1={L.tips[2][0]} y1={L.tips[2][1]} x2={R.tips[1][0]} y2={R.tips[1][1]} f={f + 1} k={k * 0.6} w={2} branches={2} seed={9} />
      </g>
    );
  } else if (f < cCity) {
    const u = ramp(f, cEye, cCity);
    const fl = 0.6 + 0.4 * Math.abs(Math.sin(f * 0.9));
    shot = (
      <g transform={cam(lerp(1.0, 1.12, eio(u)), 540, 900)}>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#6a4a32" />
        <Eye x={540} y={900} R={260} dil={0.55} skin="#8a5e3e" />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={0.55} />
        <ellipse cx={540} cy={1050} rx={600} ry={420} fill="#5ab8ff" opacity={0.18 * fl} style={{ mixBlendMode: "screen" }} />
        {/* reflection of an arc in the eye */}
        <Arc x1={470} y1={860} x2={600} y2={880} f={f} k={fl} w={2} branches={1} seed={3} rough={0.8} />
      </g>
    );
  } else {
    const u = ramp(f, cCity, dur);
    const z = lerp(2.3, 0.85, eio(ramp(f, cCity, end)));
    const k = 0.6 + 0.4 * Math.sin(f * 0.9);
    shot = (
      <g transform={cam(z, 540, lerp(1500, 1150, eio(u)))}>
        <NightCity f={f} lights={1} baseY={1300} />
        {/* rooftop he stands on */}
        <rect x={-600} y={1600} width={2300} height={1400} fill="#0a0c12" />
        <rect x={-600} y={1596} width={2300} height={8} fill="#1c2232" />
        <Person {...CAST.volt} x={540} y={1600} h={260} t={f} mood="neutral" aL={20} aR={20} />
        <Arc x1={505} y1={1478} x2={575} y2={1478} f={f} k={k * 0.8} w={1.2} branches={1} seed={5} />
        <circle cx={540} cy={1478} r={60} fill="url(#e-glow)" opacity={0.25 * k} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ElecDefs /><NightDefs /><MemDefs /></defs>
        {shot}
        {qK > 0 ? (
          <g transform={`translate(540 280) scale(${qK}) translate(-540 -280)`} opacity={1 - endK}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">WOULD YOU BECOME</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill="#8fd8ff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">A LIVING BATTERY?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
