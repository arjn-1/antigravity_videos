// S7 — The final question. A woodblock diptych splits the frame: a cooperative lantern festival
// (green, sharing baskets) beside a walled, queued, red-and-indigo world where one leader guards the
// warehouse. The camera pulls back until both halves are one round illustrated world floating on the
// sea: PARADISE OR CHAOS? Then the end card as a hanging scroll on a night sky with a red sun.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { H, W, ease, eio, eout, lerp, ramp, stepF } from "../kit/common";
import { House, Mountain, UK, UK_MIST, UkiDefs, UkiPrint, WaveCrest } from "../kit/uki";
import { Seal, Village } from "../kit/x_s67";
import { Basket, Kai, Person } from "../kit/people";
import { Lantern, Wall, Warehouse } from "../kit/x13_s67";
import { LightCut } from "../kit/trans";
import { wcue } from "../timing";

// Left panel: cooperative community (local coords 0..540 x 0..1300)
const Coop: React.FC<{ f: number }> = ({ f }) => {
  const st = stepF(f, 3);
  return (
    <g>
      <rect x={-40} y={-200} width={620} height={2300} fill="url(#uk-sky)" />
      <rect x={-40} y={-200} width={620} height={1100} fill="url(#uk-dusk)" opacity={0.5} />
      <Mountain x={260} y={820} w={560} h={330} />
      <rect x={-40} y={800} width={620} height={1300} fill="url(#uk-hill)" stroke={UK.sumi} strokeWidth={3} />
      <Village x={300} y={840} s={0.8} lit={1} />
      {/* lantern string */}
      <path d="M-20,520 Q270,600 560,520" fill="none" stroke={UK.sumi} strokeWidth={3} />
      {[40, 130, 220, 310, 400, 490].map((x, i) => <Lantern key={x} x={x} y={560 + Math.sin((x / 560) * Math.PI) * 50 - 30} s={0.9} c={i % 2 ? UK.ochre : UK.ver} sway={Math.sin(st * 0.12 + i) * 6} />)}
      {/* people sharing */}
      <Person x={120} y={1140} s={0.85} robe={UK.sage} hat="kasa" face="laugh" armR={80} holdR={<Basket s={0.7} />} />
      <Person x={290} y={1150} s={0.85} robe={UK.rose} hair="bun" face="smile" armL={70} armR={150} />
      <Person x={450} y={1140} s={0.8} robe={UK.indigo} pattern="dots" hair="topknot" face="laugh" armL={150} armR={150} bob={-Math.abs(Math.sin(st * 0.3)) * 10} />
    </g>
  );
};
// Right panel: resource-controlled society (local coords 540..1080)
const Controlled: React.FC<{ f: number }> = ({ f }) => {
  const st = stepF(f, 3);
  return (
    <g>
      <rect x={520} y={-200} width={620} height={2300} fill={UK.deep} />
      <rect x={520} y={-200} width={620} height={1100} fill="url(#uk-sky)" opacity={0.35} />
      <circle cx={900} cy={420} r={70} fill={UK.ver} opacity={0.9} />
      <rect x={520} y={800} width={620} height={1300} fill={UK.iron} stroke={UK.sumi} strokeWidth={3} />
      <Warehouse x={820} y={840} s={0.95} />
      <Wall x={540} y={900} w={540} h={70} />
      {/* the leader on top of the wall */}
      <Person x={820} y={590} s={0.75} robe="#5a2a4a" robe2={UK.ochre} hat="crown" face="smile" armL={40} armR={90} />
      {/* the queue */}
      {[580, 660, 740, 820, 900, 980, 1060].map((x, i) => (
        <Person key={x} x={x} y={1160 - (i % 2) * 14} s={0.72} robe={[UK.iron, UK.indigo, UK.tan, UK.iron, UK.indigo, UK.tan, UK.iron][i]}
          face={i % 3 === 0 ? "sad" : i % 3 === 1 ? "angry" : "think"} hat={i % 2 ? "band" : "none"} hatC={UK.ver} bob={Math.sin(st * 0.2 + i) * 2} />
      ))}
    </g>
  );
};

const EndCard: React.FC<{ f: number; s: number }> = ({ f, s }) => {
  const st = stepF(f, 3);
  const unroll = eio(ramp(s, 0, 22));
  const sunY = lerp(700, 520, eout(ramp(s, 0, 60)));
  const k = (a: number, b: number) => ease(ramp(s, a, b));
  const SH = 1180 * unroll; // scroll paper height
  return (
    <g>
      <defs>
        <linearGradient id="s7n-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1426" />
          <stop offset="0.6" stopColor="#172f52" />
          <stop offset="1" stopColor="#20406b" />
        </linearGradient>
        <clipPath id="s7n-scroll"><rect x={150} y={250} width={780} height={SH} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#s7n-night)" />
      {[[120, 300], [960, 380], [200, 1180], [880, 1300], [520, 160], [60, 760], [1020, 900]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill={UK.cream} opacity={0.5 + 0.5 * Math.sin(st * 0.2 + i)} />)}
      <circle cx={540} cy={sunY} r={300} fill={UK.ver} opacity={0.95} />
      {UK_MIST.map((d, i) => (
        <g key={i} transform={`translate(${(i % 2 ? -1 : 1) * st * 0.7} ${[700, 860, 620, 980][i]})`} opacity={0.85}>
          <path d={d} fill="#2a4a78" /><path d={d} fill="none" stroke="#8fa8b4" strokeWidth={2.5} opacity={0.6} />
        </g>
      ))}
      <g opacity={0.4}><rect x={0} y={1600} width={W} height={330} fill="url(#uk-sei)" /></g>
      {/* hanging scroll */}
      <path d="M540,170 L230,250 M540,170 L850,250" stroke={UK.sumi} strokeWidth={4} />
      <circle cx={540} cy={170} r={10} fill={UK.ochre} stroke={UK.sumi} strokeWidth={3} />
      <rect x={130} y={236} width={820} height={30} rx={12} fill={UK.tan} stroke={UK.sumi} strokeWidth={4} />
      <g clipPath="url(#s7n-scroll)">
        <rect x={150} y={250} width={780} height={1180} fill={UK.cream} />
        <rect x={150} y={250} width={780} height={1180} fill="url(#uk-asa)" opacity={0.12} />
        <rect x={180} y={290} width={720} height={1100} fill="none" stroke={UK.sumi} strokeWidth={3} />
        <rect x={192} y={302} width={696} height={1076} fill="none" stroke={UK.ver} strokeWidth={2} />
        <g opacity={k(14, 26)}>
          <text x={540} y={430} textAnchor="middle" fontFamily="Gloock" fontSize={72} fill={UK.sumi} letterSpacing={3}>PARADISE</text>
          <text x={540} y={520} textAnchor="middle" fontFamily="Gloock" fontSize={72} fill={UK.ver} letterSpacing={3}>OR CHAOS?</text>
          <rect x={470} y={548} width={140} height={6} fill={UK.ver} />
        </g>
        <text x={540} y={700} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={28} letterSpacing={8} fill={UK.sumi} opacity={k(22, 34)}>A WHAT-IF STORY BY</text>
        {[["Fictional", "#ffd23f", 840, 26], ["Engineer", "#3fe0ff", 980, 33]].map(([t, c, y, d]) => {
          const kk = eout(ramp(s, d as number, (d as number) + 14));
          return (
            <text key={t as string} x={540} y={(y as number) + (1 - kk) * 30} textAnchor="middle" fontFamily="Lilita One" fontSize={140} fill={c as string}
              stroke="#0b1426" strokeWidth={14} paintOrder="stroke fill" strokeLinejoin="round" opacity={kk}>{t}</text>
          );
        })}
        <rect x={340} y={1040} width={400 * eout(ramp(s, 40, 54))} height={5} fill={UK.ver} />
        <text x={540} y={1100} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={27} letterSpacing={3} fill={UK.sumi} opacity={k(44, 58)}>QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
        <Seal x={790} y={1260} s={lerp(0, 0.9, eout(ramp(s, 52, 64)))} text="IF" />
      </g>
      <rect x={130} y={250 + SH - 6} width={820} height={30} rx={12} fill={UK.tan} stroke={UK.sumi} strokeWidth={4} />
    </g>
  );
};

export const S7Question: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cWould = wcue(24, 0, "S7"), cPar = wcue(24, 6, "S7"), cChaos = wcue(24, 8, "S7");
  const END = Math.max(cChaos + 26, 142);
  const seam = eout(ramp(f, 2, 20)); // the ink seam draws down
  const open = eio(ramp(f, 0, 14)); // panels slide in from their sides
  // pull back: the diptych shrinks into a round world
  const back = eio(ramp(f, cWould - 4, cPar + 4));
  const z = lerp(1.0, 0.46, back);
  const ring = eio(ramp(f, cWould - 4, cPar + 4));
  const st = stepF(f, 3);
  const showEnd = f >= END;
  return (
    <AbsoluteFill style={{ background: UK.cream }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <UkiDefs f={f} />
          <clipPath id="s7L"><rect x={0} y={0} width={540} height={1920} /></clipPath>
          <clipPath id="s7R"><rect x={540} y={0} width={540} height={1920} /></clipPath>
          <clipPath id="s7world"><circle cx={540} cy={820} r={lerp(1260, 560, ring)} /></clipPath>
        </defs>
        {!showEnd ? (
          <g>
            {/* the sea and sky the world floats in (seen once we pull back) */}
            <rect width={W} height={H} fill="url(#uk-sky)" />
            <rect y={1100} width={W} height={820} fill="url(#uk-sei)" />
            {[150, 520, 900].map((x, i) => <WaveCrest key={x} x={x + Math.sin(st * 0.1 + i) * 20} y={1260 + i * 30} s={0.8} flip={i % 2 === 1} />)}
            <g transform={`translate(540 820) scale(${z}) translate(-540 -820)`}>
              <g clipPath="url(#s7world)">
                <g clipPath="url(#s7L)" transform={`translate(${(1 - open) * -560} 0)`}><Coop f={f} /></g>
                <g clipPath="url(#s7R)" transform={`translate(${(1 - open) * 560} 0)`}><Controlled f={f} /></g>
                {/* ink seam */}
                <path d={`M540,-200 V${-200 + 2400 * seam}`} stroke={UK.sumi} strokeWidth={10} />
                <path d={`M540,-200 V${-200 + 2400 * seam}`} stroke={UK.cream} strokeWidth={3} />
                <Kai x={540} y={1290} s={1.0} face={f > cChaos ? "think" : "shock"} armL={30} armR={30} />
              </g>
              {ring > 0.02 ? <circle cx={540} cy={820} r={lerp(1260, 560, ring)} fill="none" stroke={UK.sumi} strokeWidth={14} /> : null}
            </g>
            {/* cranes circling the world once it is revealed */}
            {back > 0.5 ? [0, 1, 2].map((i) => {
              const a = st * 0.03 + i * 2.1;
              return <path key={i} transform={`translate(${540 + Math.cos(a) * 360} ${820 + Math.sin(a) * 330})`} d={`M-30,0 Q-15,${-22 * Math.sin(st * 0.3 + i)} 0,-3 Q15,${-22 * Math.sin(st * 0.3 + i)} 30,0`} fill="none" stroke={UK.sumi} strokeWidth={4} strokeLinecap="round" opacity={back} />;
            }) : null}
            {/* PARADISE / OR CHAOS? labels on the halves */}
            <g opacity={ease(ramp(f, cPar - 2, cPar + 6))}>
              <rect x={90} y={160} width={400} height={110} fill={UK.cream} stroke={UK.sumi} strokeWidth={4} />
              <text x={290} y={240} textAnchor="middle" fontFamily="Gloock" fontSize={66} fill={UK.pine}>PARADISE</text>
            </g>
            <g opacity={ease(ramp(f, cChaos - 2, cChaos + 6))}>
              <rect x={590} y={160} width={400} height={110} fill={UK.ver} stroke={UK.sumi} strokeWidth={4} />
              <text x={790} y={240} textAnchor="middle" fontFamily="Gloock" fontSize={60} fill={UK.cream}>OR CHAOS?</text>
            </g>
          </g>
        ) : <EndCard f={f} s={f - END} />}
        <UkiPrint />
      </svg>
      <LightCut f={f} dur={dur} inF={12} outF={0} />
    </AbsoluteFill>
  );
};
