// S5 — CHANGE THE PRESENT. CHANGE THE FUTURE. (lines 9–10). Back at the Scene-1 crossing: the remembered preview of
// the near-miss hangs over the street. He steps forward and shouts a warning; the cyclist brakes, the car passes
// safely — relief. Then the old preview breaks ("OUTDATED") and new translucent futures erupt (someone takes another
// route, a bus pulls out, a bag drops) while timelines re-branch faster and faster. Overwhelmed, he grabs his head;
// close on his eye as it shuts — heartbeat — impact flash. Nobody gets hurt.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TimeDefs, CityIntersection } from "../doc/timefreeze";
import { FutureDefs, Echo, TimelineTree, TimeWarp } from "../doc/future";
import { MemDefs, Eye } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { eio, lerp, pop, clamp } from "../kit/common";
import { wcue } from "../timing";
import { HY, T_HIT, NearMiss } from "./S1Glimpse";
import { Bus, DroppedBag, ShoutLines, HeartRings, beat } from "../doc/x_s45";

const OFF = T_HIT - 100;            // present world time: the would-be impact moment lands at local frame 100
const CYC_STOP = T_HIT - 15;

export const S5Changes: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cChange = wcue(9, 7, "S5");        // "change something"
  const cFut = wcue(9, 10, "S5");          // "the future changes"
  const cAnd = wcue(10, 0, "S5");          // "And the more you interfere"
  const cHarder = wcue(10, 7, "S5");
  const cNext = wcue(10, 13, "S5");
  const cBreak = cFut + 14;                // old preview breaks
  const cNew = cBreak + 26;                // new futures emerge
  const cHead = cHarder + 12;              // grabs his head
  const cEye = cNext + 14;                 // close on his eye
  const tP = f + OFF;

  // chaos clock: re-branching accelerates
  const cu = ramp(f, cNew, cEye);
  const phase = cu * 2 + Math.pow(cu, 3) * 11;
  const cyc = Math.floor(phase), frac = phase - cyc;

  let shot: React.ReactNode;
  if (f < cEye) {
    const step = eio(ramp(f, cChange - 8, cChange + 6));
    const px = lerp(880, 790, step);
    const shout = ramp(f, cChange - 2, cChange + 4) * (1 - ramp(f, cChange + 26, cChange + 34));
    const relief = f > cFut - 4 && f < cBreak + 24;
    const head = ramp(f, cHead, cHead + 10);
    const mood: any = head > 0 ? "worried" : shout > 0 ? "stern" : relief ? "smile" : f >= cBreak + 24 ? "worried" : "neutral";
    const shake = clamp(cu * 1.4) * 6;
    const jx = Math.sin(f * 2.3) * shake, jy = Math.cos(f * 1.7) * shake;
    const z = lerp(1.08, 1.0, ramp(f, 0, cChange)) + 0.12 * eio(ramp(f, cHarder, cEye)) - 0.04 * eio(ramp(f, cBreak, cNew + 20));
    const camX = lerp(560, 620, eio(ramp(f, cHarder, cEye))), camY = lerp(1150, 1300, eio(ramp(f, cHarder, cEye)));
    const oldK = ramp(f, 0, 8) * (1 - ramp(f, cBreak + 30, cBreak + 44));
    const brk = ramp(f, cBreak, cBreak + 16);
    const sp = (s: number) => (f - s) * lerp(1, 4, cu);  // new echoes play faster and faster
    const warpSkew = Math.sin(f * 0.9) * 6 * cu;
    shot = (
      <g transform={`translate(${jx} ${jy})`}>
        <g transform={cam(z, camX, camY)}>
          <CityIntersection t={tP} hy={HY} />
          <NearMiss t={tP} cycStop={CYC_STOP} />
          {/* the remembered preview: near-collision frozen a moment before impact */}
          {oldK > 0 ? <g>
            <Echo render={(t) => <NearMiss t={t} />} t={T_HIT - 4} k={oldK} f={f} trails={2} gap={2} broken={brk} />
            <g opacity={oldK * (1 - brk * 0.6)}>
              <circle cx={600} cy={HY + 360} r={110 + 8 * Math.sin(f * 0.6)} fill="none" stroke="#ff4a3a" strokeWidth={7} strokeDasharray={brk > 0 ? "30 18" : undefined} />
            </g>
            <g opacity={brk * oldK} transform={`translate(560 ${HY - 90}) rotate(-6) scale(${pop(f - cBreak, 10)})`}>
              <rect x={-210} y={-46} width={420} height={78} rx={10} fill="rgba(20,0,0,0.75)" stroke="#ff5a4a" strokeWidth={6} />
              <text x={0} y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} letterSpacing={8} fill="#ff6a5a">OUTDATED</text>
            </g>
          </g> : null}
          {/* new futures */}
          {f >= cNew ? <g transform={`skewX(${warpSkew})`}>
            <Echo render={(t) => <Person outfit="modern" x={120 + t * 3.2} y={HY + 260 - t * 0.9} h={250} t={t} walk={t * 0.25} c="#3a6a9a" c2="#2a2a30" skin="#c89a74" hair="#2a1a10" mood="neutral" />} t={sp(cNew)} k={ramp(f, cNew, cNew + 10) * (1 - ramp(f, cEye - 8, cEye))} f={f} trails={2} gap={4} broken={0.3 * cu} />
            <Echo render={(t) => <Bus x={-160 + Math.min(t, 80) * 7 + Math.max(0, t - 80) * 2} y={HY + 230} s={0.9} />} t={sp(cNew + 18)} k={ramp(f, cNew + 18, cNew + 28) * (1 - ramp(f, cEye - 8, cEye))} f={f} trails={2} gap={4} broken={0.3 * cu} />
            <Echo render={(t) => <DroppedBag x={300} y={HY + 470} u={clamp(t / 40)} />} t={sp(cNew + 36)} k={ramp(f, cNew + 36, cNew + 44) * (1 - ramp(f, cEye - 8, cEye))} f={f} trails={2} gap={3} broken={0.3 * cu} />
            {[{ x: 260, y: HY + 120, s: cNew, t: "ANOTHER ROUTE?" }, { x: 330, y: HY - 20, s: cNew + 18, t: "BUS PULLS OUT?" }, { x: 300, y: HY + 600, s: cNew + 36, t: "DROPPED BAG?" }].map((l, i) => (
              <g key={i} opacity={ramp(f, l.s + 4, l.s + 12) * (1 - ramp(f, cHarder, cHarder + 20))} transform={`translate(${l.x} ${l.y})`}>
                <rect x={-130} y={-24} width={260} height={40} rx={20} fill="rgba(4,14,30,0.8)" stroke="#7fd8ff" strokeWidth={2} />
                <text x={0} y={5} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={20} fill="#bff0ff" letterSpacing={2}>{l.t}</text>
              </g>
            ))}
            {/* timelines re-branching from his eyes, faster each time */}
            <g opacity={0.75 * ramp(f, cNew, cNew + 10)}>
              <TimelineTree x0={px - 30} y0={1830 - 560} yTop={640} f={f} grow={frac < 0.8 ? frac / 0.8 : 1} likely={(cyc * 7) % 16} spread={900} seed={4 + cyc} fade={frac > 0.85 ? (frac - 0.85) / 0.15 : 0} />
              {cu > 0.45 ? <TimelineTree x0={px - 30} y0={1830 - 560} yTop={700} f={f} grow={clamp(((phase + 0.5) % 1) / 0.8)} likely={(cyc * 5 + 3) % 16} spread={1000} seed={40 + cyc} /> : null}
            </g>
          </g> : null}
          <Person {...CAST.foresight} x={px} y={1830} h={640} t={f} flip mood={mood}
            aR={lerp(lerp(0, 150, shout), 165, head)} aL={lerp(0, 165, head)} eR={lerp(0, 40, head)} eL={lerp(0, 40, head)} />
          <ShoutLines x={px - 130} y={1830 - 560} k={shout} />
          {shout > 0 ? <text x={px - 250} y={1830 - 640} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={64} fill="#fff" stroke="#000" strokeWidth={8} paintOrder="stroke" opacity={shout} transform={`rotate(-8 ${px - 250} ${1830 - 640})`}>STOP!</text> : null}
          {f > CYC_STOP - OFF + 4 && f < cBreak + 10 ? <g opacity={ramp(f, T_HIT - OFF + 6, T_HIT - OFF + 14) * (1 - ramp(f, cBreak, cBreak + 10))} transform={`translate(600 ${HY + 470})`}>
            <rect x={-80} y={-26} width={160} height={46} rx={23} fill="#2acf7a" />
            <text x={0} y={8} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#04140a" letterSpacing={3}>SAFE</text>
          </g> : null}
        </g>
      </g>
    );
  } else {
    // his eye shuts against the storm of futures; heartbeat
    const u = ramp(f, cEye, cEye + 30);
    const b = beat(f - cEye, 22);
    const z = lerp(1.25, 1.0, eio(ramp(f, cEye, cEye + 16))) * (1 + 0.025 * b);
    shot = (
      <g>
        <g transform={cam(z * (1 + 0.15 * ramp(f, cEye + 30, dur)), 540, 900)}>
          <rect x={-600} y={-600} width={2280} height={3120} fill={CAST.foresight.skin} />
          <Eye x={540} y={900} R={230} dil={lerp(0.9, 0.6, u)} blink={eio(ramp(f, cEye + 6, cEye + 30))} skin={CAST.foresight.skin}>
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(0 120) rotate(${i * 120 + f * 3}) scale(0.32) translate(-540 -1250)`}><TimelineTree x0={540} y0={1250} yTop={590} f={f} grow={((f * 0.08) + i * 0.33) % 1} likely={(i * 5 + Math.floor(f / 6)) % 16} seed={i + Math.floor(f / 6)} spread={900} /></g>)}
          </Eye>
        </g>
 {/* afterimages of futures flicker behind the closed lid */}
        <g opacity={0.35 * ramp(f, cEye + 24, cEye + 34) * (0.5 + 0.5 * b)} style={{ mixBlendMode: "screen" }}>
          {[0, 1].map((i) => <TimelineTree key={i} x0={540 + (i ? 220 : -220)} y0={1300} yTop={560} f={f} grow={((f - cEye) * 0.05 + i * 0.5) % 1} likely={(Math.floor(f / 9) + i * 7) % 16} seed={70 + i + Math.floor((f - cEye) / 20)} spread={760} />)}
        </g>
        <rect x={0} y={0} width={1080} height={1920} fill="#3a0008" opacity={0.25 * b * ramp(f, cEye + 20, cEye + 40)} />
        <HeartRings f={f - cEye} cx={540} cy={900} k={ramp(f, cEye + 24, cEye + 36)} period={22} />
      </g>
    );
  }
  const titleK = pop(f - cChange - 2, 10);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><TimeDefs /><FutureDefs /><MemDefs /></defs>
        {shot}
        {f >= cNew && f < cEye ? <TimeWarp u={frac} cx={790} cy={1270} /> : null}
        <TimeWarp u={ramp(f, cEye - 6, cEye + 12)} cx={540} cy={900} />
        {titleK > 0 && f < cHead ? (
          <g opacity={1 - ramp(f, cHead - 10, cHead)} transform={`translate(540 280) scale(${titleK}) translate(-540 -280)`}>
            <text x={540} y={210} textAnchor="middle" fontFamily={SERIF} fontSize={66} fill="#fff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">CHANGE THE PRESENT.</text>
            <text x={540} y={315} textAnchor="middle" fontFamily={SERIF} fontSize={66} fill="#9fe0ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">CHANGE THE FUTURE.</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} vig={1 + 0.4 * ramp(f, cHarder, cEye)} />
        {f >= dur - 7 ? <rect width={1080} height={1920} fill="#fff" opacity={1 - (f - (dur - 7)) / 9} /> : null}
        {f >= cEye && f < cEye + 2 ? <rect width={1080} height={1920} fill="#cfe9ff" opacity={0.6} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
