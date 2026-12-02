// S10 — FINAL HOOK + END CARD (2:57–3:05). The hero turns to camera on the rooftop at dusk, a final
// mission card offers PRESS START, the frame freezes (grey + "PAUSED") with "WOULD YOU PLAY
// REAL-LIFE GTA?", then the FictionalEngineer end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClayDefs, twos } from "../kit/clay";
import { cam, clamp, ease, eio, lerp, pop, ramp } from "../kit/common";
import { Hero } from "../film/hero";
import { GameDefs, GT, GU, HudLayer, MissionPop, GlitchBars, BIG } from "../game/ui";
import { Building, CITY } from "../game/city";
import { HudDefs, HT, HC } from "../film/hud";
import { springish } from "../popup/kit";
import { wcue } from "../timing";

export const S10End: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const tf = twos(f);
  const cSo = wcue(42, 0, "S10");
  const cStart = wcue(42, 4, "S10");
  const freeze0 = cStart + 10;
  const END0 = wcue(43, 0, "S10") + 38;
  const frozen = f >= freeze0;
  const fv = frozen ? freeze0 : tf;
  const turn = ease(ramp(f, cSo - 6, cSo + 10));
  const z = lerp(1.3, 1.75, eio(ramp(f, 0, freeze0)));
  const endK = ease(ramp(f, END0, END0 + 10));
  const btn = pop(f - (cStart - 6), 14);
  const pulse = 1 + 0.06 * Math.sin(f * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0a1426" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <ClayDefs f={fv} />
          <GameDefs />
          <filter id="s10-grey"><feColorMatrix type="saturate" values="0.12" /></filter>
          <linearGradient id="s10-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b2a6b" /><stop offset="0.55" stopColor="#ff8a5b" /><stop offset="1" stopColor="#ffd27a" />
          </linearGradient>
          <pattern id="s10-scan" width={8} height={8} patternUnits="userSpaceOnUse"><rect width={8} height={3} fill="#000" opacity={0.3} /></pattern>
        </defs>
        <g filter={frozen ? "url(#s10-grey)" : undefined}>
          <g transform={cam(z, 540, 980, 540, 980)}>
            <rect x={-400} y={-400} width={1900} height={2800} fill="url(#s10-sky)" />
            <circle cx={760} cy={820} r={120} fill="#fff1b8" opacity={0.9} />
            <g filter="url(#clay-bg)">
              <Building x={-60} y={1260} w={240} h={520} c={CITY.plum} seed={11} lit={0.5} />
              <Building x={190} y={1260} w={200} h={700} c={CITY.teal} seed={12} lit={0.5} />
              <Building x={600} y={1260} w={220} h={600} c={CITY.brick} seed={13} lit={0.5} />
              <Building x={830} y={1260} w={280} h={450} c={CITY.navy} seed={14} lit={0.5} />
              <rect x={-400} y={1240} width={1900} height={900} fill="#6b5a7a" />
              <rect x={-400} y={1230} width={1900} height={40} fill="#8a7a96" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={-100 + i * 180} y={1130} width={16} height={110} fill="#4a4060" />)}
              <rect x={-400} y={1130} width={1900} height={16} fill="#4a4060" />
              {/* rooftop clutter in the foreground */}
              <rect x={-60} y={1380} width={300} height={220} rx={18} fill="#9a93a6" />
              <rect x={-30} y={1410} width={240} height={30} rx={8} fill="#7a7486" />
              <rect x={-30} y={1460} width={240} height={30} rx={8} fill="#7a7486" />
              <rect x={820} y={1300} width={200} height={300} rx={30} fill="#b0703c" />
              <rect x={810} y={1290} width={220} height={40} rx={14} fill="#8a5a34" />
              <path d="M860,1600 v60 M980,1600 v60" stroke="#4a4060" strokeWidth={16} />
              <rect x={-400} y={1640} width={1900} height={30} fill="#5a4a6a" />
            </g>
            <g filter="url(#clay-m)">
              <Hero x={540} y={1250} s={0.95} mood={f > cStart - 4 ? "determined" : "happy"} flip={turn < 0.5} aL={14} aR={f > cStart ? 40 : 14} look={0} t={fv} lean={0} />
            </g>
          </g>
        </g>
        <HudLayer f={fv} stars={0} money={1450} />
        <MissionPop f={f} t0={cSo - 4} dur={dur} title="FINAL MISSION" sub="THE WORLD IS YOURS — IF YOU WANT IT" y={560} tag="!! NEW !!" />
        {btn > 0 ? (
          <g transform={`translate(540 ${1700}) scale(${btn * (frozen ? 1 : pulse)})`} filter="url(#g-shadow)">
            <rect x={-300} y={-70} width={600} height={140} rx={70} fill={GU.yel} stroke="#fff" strokeWidth={6} />
            <text x={0} y={30} textAnchor="middle" fontFamily={BIG} fontSize={86} fill={GU.ink} letterSpacing={6}>▶ PRESS START</text>
          </g>
        ) : null}
        {frozen ? <>
          <rect width={1080} height={1920} fill="url(#s10-scan)" />
          <rect width={1080} height={1920} fill="#000" opacity={0.25} />
          <GT x={540} y={300} s={56} a="middle" c={GU.cy} glow ls={14}>❚❚ PAUSED</GT>
          <g transform={`translate(540 ${1100}) scale(${pop(f - freeze0, 12)}) rotate(-3)`}>
            <rect x={-500} y={-170} width={1000} height={290} rx={26} fill="#0a0612" stroke={GU.yel} strokeWidth={8} />
            <text x={0} y={-50} textAnchor="middle" fontFamily={BIG} fontSize={96} fill="#fff" letterSpacing={3}>WOULD YOU PLAY</text>
            <text x={0} y={70} textAnchor="middle" fontFamily={BIG} fontSize={110} fill={GU.yel} letterSpacing={3} filter="url(#g-glow)">REAL-LIFE GTA?</text>
          </g>
        </> : null}
        <GlitchBars f={f} k={f < 8 ? 1 - f / 8 : f >= freeze0 && f < freeze0 + 6 ? 1 : f >= END0 - 6 && f < END0 + 4 ? 1 : 0} />
      </svg>
      {f >= END0 ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: endK }}>
          <HudDefs />
          <rect width={1080} height={1920} fill="url(#hu-bg)" />
          <rect width={1080} height={1920} fill="url(#hu-dots)" />
          <g filter="url(#hu-glow)">
            <HT x={540} y={420} s={84} a="middle" c={HC.white} ls={4}>WOULD YOU</HT>
            <HT x={540} y={530} s={104} a="middle" c="#ffd23f" ls={4}>PRESS START?</HT>
            <HT x={540} y={720} s={30} a="middle" c={HC.dim} ls={8}>A WHAT-IF STORY BY</HT>
          </g>
          {[["Fictional", 880, "#ffd23f", 12], ["Engineer", 1040, "#3fe0ff", 20]].map(([t, y, c, d]) => (
            <text key={t as string} x={540} y={y as number} textAnchor="middle" fontFamily="Lilita One"
              fontSize={150 * Math.max(0, Math.min(1.05, springish(f - END0 - (d as number), 160, 12)))}
              fill={c as string} stroke="#0a1426" strokeWidth={10} paintOrder="stroke">{t}</text>
          ))}
          <rect x={250} y={1085} width={580 * ease(ramp(f, END0 + 34, END0 + 50))} height={6} fill={HC.cy} />
          <HT x={540} y={1150} s={30} a="middle" c={HC.white} ls={3} op={ease(ramp(f, END0 + 38, END0 + 52))}>QUESTION REALITY. EXPLORE POSSIBILITIES.</HT>
          <HT x={540} y={1720} s={34} a="middle" c={HC.cy} ls={4} op={ease(ramp(f, END0 + 50, END0 + 64))}>TELL US IN THE COMMENTS ▼</HT>
        </svg>
      ) : null}
      {void clamp}
    </AbsoluteFill>
  );
};
