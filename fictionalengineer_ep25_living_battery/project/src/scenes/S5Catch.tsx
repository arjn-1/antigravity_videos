// S5 — LIMITED ENERGY. REAL DANGER. (0:51–1:07). He tries another discharge: the glow sputters, the energy meter
// is nearly empty, he slides down the wall exhausted. Inside the (fictional) organ, every pulse drains stored
// energy, refilled only slowly by metabolism. Night rain: a discharge leaks unpredictably through puddles to a metal
// railing — he stops at once and steps away (he is not immune). A lab monitor flashes a biological-stress warning.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ElecDefs, Arc, FingerCharge, EnergyMeter, DarkRoom, BigHand, handTips } from "../doc/electric";
import { Rain } from "../doc/night";
import { X45Defs, ElectrocyteStack, WarnMonitor, WetStreet, PUDDLES, RAIL } from "../doc/x_s45";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const SKIN = "#b07a56", SLEEVE = "#1e2a44";

const Label: React.FC<{ y: number; text: string; k: number; c?: string; size?: number }> = ({ y, text, k, c = "#ffd0a0", size = 28 }) =>
  k > 0 ? (
    <g opacity={k}>
      <rect x={540 - (text.length * size * 0.36 + 40)} y={y - size - 8} width={(text.length * size * 0.36 + 40) * 2} height={size + 30} rx={12} fill="rgba(8,6,6,0.75)" stroke={c} strokeWidth={2} />
      <text x={540} y={y + 2} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={size} letterSpacing={2} fill={c}>{text}</text>
    </g>
  ) : null;

/** Him sitting on the floor against the wall, knees up (feet line y). */
const Seated: React.FC<{ x: number; y: number; h: number; f: number }> = ({ x, y, h, f }) => {
  const hipY = y - h * 0.08;
  return (
    <g>
      <clipPath id="s5seat"><rect x={x - h} y={-4000} width={h * 2} height={hipY + 4000} /></clipPath>
      <g clipPath="url(#s5seat)" transform={`translate(0 ${h * 0.4 + Math.sin(f * 0.12) * 3})`}>
        <Person {...CAST.volt} x={x} y={y} h={h} t={f} mood="worried" aL={20} aR={20} />
      </g>
      {/* thighs + shins (knees up) */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M${x + sd * h * 0.04},${hipY} L${x + h * 0.2 + sd * h * 0.03},${y - h * 0.26} L${x + h * 0.3 + sd * h * 0.03},${y - 6}`} stroke="#4a4e56" strokeWidth={h * 0.085} strokeLinejoin="round" strokeLinecap="round" fill="none" />
          <ellipse cx={x + h * 0.33 + sd * h * 0.03} cy={y - 6} rx={h * 0.06} ry={h * 0.022} fill="#14161a" />
        </g>
      ))}
      {/* forearm resting on the knee */}
      <path d={`M${x + h * 0.06},${y - h * 0.38} L${x + h * 0.2},${y - h * 0.28} L${x + h * 0.3},${y - h * 0.22}`} stroke="#1e2a44" strokeWidth={h * 0.05} strokeLinecap="round" fill="none" />
      <circle cx={x + h * 0.31} cy={y - h * 0.215} r={h * 0.028} fill={SKIN} />
    </g>
  );
};

export const S5Catch: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cCatch = wcue(9, 3, "S5");
  const cSit = wcue(9, 5, "S5") - 6;
  const cOrgan = wcue(10, 0, "S5") - 6;
  const pulses = [wcue(10, 1, "S5"), wcue(10, 3, "S5"), wcue(10, 7, "S5")];
  const cExh = wcue(10, 9, "S5");
  const cRain = wcue(11, 0, "S5") - 8;
  const cPaths = wcue(11, 6, "S5");
  const cUnp = wcue(11, 7, "S5");
  const cStop = cUnp + 10;
  const cMon = wcue(11, 9, "S5") + 4;
  const titleK = pop(f - cCatch, 10) * (1 - ramp(f, cOrgan - 6, cOrgan));

  let shot: React.ReactNode;
  let overlay: React.ReactNode = null;
  let flash = 0;
  if (f < cSit) {
    // the glow sputters
    const R = rng(Math.floor(f / 3));
    const sput = (R() < 0.45 ? 0.25 + R() * 0.35 : 0.05) * (1 - ramp(f, cSit - 20, cSit));
    const { tips } = handTips(560, 1330, 2.0, -6);
    const lvl = lerp(0.22, 0.05, ramp(f, 0, cSit));
    shot = (
      <g transform={cam(lerp(1.0, 1.06, f / cSit), 540, 960)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#06070b" />
        <BigHand x={560} y={1330} s={2.0} rot={-6} skin={SKIN} sleeve={SLEEVE} glow={sput} curl={ramp(f, cSit - 25, cSit) * 0.6} />
        {tips.map((t, i) => <FingerCharge key={i} x={t[0]} y={t[1] + 10} f={f + i * 5} k={sput * (i % 2 ? 1 : 0.6)} r={24} />)}
        {f > 20 && f < 26 ? <Arc x1={tips[1][0]} y1={tips[1][1]} x2={tips[2][0]} y2={tips[2][1]} f={f} k={0.35} w={1.4} branches={0} rough={2} /> : null}
      </g>
    );
    overlay = <EnergyMeter x={540} y={560} level={lvl} k={ease(ramp(f, 4, 14))} />;
  } else if (f < cOrgan) {
    const u = ramp(f, cSit, cOrgan);
    shot = (
      <g transform={cam(lerp(1.15, 1.0, eio(u)), 540, 1150)}>
        <DarkRoom f={f} light={0.05} />
        <Seated x={300} y={1600} h={820} f={f} />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={0.25} />
      </g>
    );
    overlay = <EnergyMeter x={540} y={560} level={0.05} k={1} />;
  } else if (f < cRain) {
    // inside the organ: each pulse drains stored energy
    const drained = pulses.filter((p) => f >= p).length;
    const charge = clampN(1 - 0.28 * drained - 0.1 * ramp(f, cExh, cExh + 20), 0.06, 1);
    const fireOf = (p: number) => (f >= p && f < p + 24 ? (f - p) / 24 : -1);
    const fire = Math.max(...pulses.map(fireOf));
    const exh = ease(ramp(f, cExh - 4, cExh + 10));
    shot = (
      <g transform={cam(1.0 + 0.04 * ramp(f, cOrgan, cRain), 540, 960)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#14040a" />
        {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={(i * 173) % 1100} cy={(i * 331) % 1900} rx={120} ry={60} fill="#2a0a12" opacity={0.6} />)}
        <ElectrocyteStack cx={540} cy={760} w={760} h={480} f={f} fire={fire} charge={charge} ions={charge} />
        {exh > 0 ? <rect x={-500} y={-500} width={2100} height={2900} fill="#ff2a1a" opacity={0.12 * exh * (0.6 + 0.4 * Math.sin(f * 0.3))} /> : null}
        {/* slow metabolic refill */}
        <g opacity={ease(ramp(f, cExh, cExh + 12))}>
          <path d="M120,1180 L960,1180" stroke="#3a2a2a" strokeWidth={10} strokeLinecap="round" />
          {[0, 1, 2].map((i) => { const u2 = ((f * 0.006 + i / 3) % 1); return <circle key={i} cx={120 + 840 * u2} cy={1180} r={10} fill="#ffd23f" />; })}
          <text x={120} y={1150} fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={2} fill="#ffd8a0">FOOD + OXYGEN → SLOW RECHARGE</text>
        </g>
      </g>
    );
    overlay = (
      <g>
        <Label y={250} text="ENERGY USED · REFILLED ONLY BY METABOLISM" k={ease(ramp(f, cOrgan + 6, cOrgan + 16))} c="#ffd0a0" size={26} />
        <EnergyMeter x={540} y={1260} level={charge * 0.9} k={1} s={0.8} />
        {exh > 0 ? <Label y={340} text="EXHAUSTION" k={exh} c="#ff8a7a" size={34} /> : null}
      </g>
    );
  } else if (f < cMon) {
    const stepped = ease(ramp(f, cStop, cStop + 24));
    const px = lerp(380, 160, stepped);
    const H = 760, FY = 1640;
    const hx = px + H * 0.2, hy = FY - H * 0.42;
    const live = f < cStop ? 1 : 0;
    const leak = f >= cPaths && f < cStop + 6 ? (f < cStop ? 0.7 + 0.3 * Math.sin(f) : 1 - (f - cStop) / 6) : 0;
    const R = rng(Math.floor(f / 2) + 7);
    const unp = f >= cUnp && f < cStop + 4;
    shot = (
      <g transform={cam(lerp(1.0, 1.06, ramp(f, cRain, cMon)), 540, 1050)}>
        <WetStreet f={f} glow={leak} />
        <Person {...CAST.volt} x={px} y={FY} h={H} t={f} mood={f > cUnp ? "worried" : "neutral"} walk={stepped > 0 && stepped < 1 ? f * 0.3 : undefined} />
        <FingerCharge x={hx} y={hy} f={f} k={live * 0.7} r={22} />
        {/* conductive paths through the wet ground: feet → puddles → railing */}
        {leak > 0 ? (
          <g>
            <Arc x1={hx} y1={hy + 20} x2={px + 30} y2={FY - 10} f={f} k={leak * 0.6} w={1.6} branches={1} />
            <Arc x1={px + 30} y1={FY + 10} x2={PUDDLES[0].x} y2={PUDDLES[0].y} f={f + 1} k={leak} w={2.4} branches={2} seed={3} />
            <Arc x1={PUDDLES[0].x} y1={PUDDLES[0].y} x2={PUDDLES[1].x} y2={PUDDLES[1].y} f={f + 2} k={leak} w={2.4} branches={2} seed={5} />
            <Arc x1={PUDDLES[1].x} y1={PUDDLES[1].y} x2={RAIL.x0 + 120} y2={RAIL.base} f={f + 3} k={leak} w={2.4} branches={2} seed={7} />
            <Arc x1={RAIL.x0 + 120} y1={RAIL.base} x2={RAIL.x0 + 120} y2={RAIL.y + 8} f={f} k={leak} w={2} branches={1} seed={9} />
            {unp ? [0, 1, 2].map((i) => <Arc key={i} x1={PUDDLES[1].x} y1={PUDDLES[1].y} x2={PUDDLES[1].x + (R() - 0.5) * 700} y2={PUDDLES[1].y + (R() - 0.3) * 160} f={f + i} k={leak * 0.8} w={1.6} branches={1} seed={11 + i} />) : null}
            {unp ? <Arc x1={PUDDLES[2].x - 60} y1={PUDDLES[2].y} x2={PUDDLES[2].x + 120} y2={PUDDLES[2].y - 30} f={f} k={leak * 0.7} w={1.6} branches={1} seed={17} /> : null}
          </g>
        ) : null}
        <Rain f={f} n={200} op={0.55} />
      </g>
    );
    flash = f >= cPaths && f < cPaths + 3 ? 0.4 : 0;
    overlay = (
      <g>
        <Label y={250} text="WATER = UNPREDICTABLE PATHS" k={ease(ramp(f, cPaths - 2, cPaths + 8))} c="#9fe8ff" size={30} />
        <Label y={340} text="HE IS NOT IMMUNE TO ELECTRICITY" k={ease(ramp(f, cStop, cStop + 10))} c="#ff9a8a" size={26} />
      </g>
    );
  } else {
    const u = ramp(f, cMon, dur);
    shot = (
      <g transform={cam(lerp(1.0, 1.12, eio(u)), 540, 900)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#07090d" />
        <rect x={-500} y={1260} width={2100} height={800} fill="#0c1016" />
        <WarnMonitor cx={540} cy={860} f={f} level={u} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#ff2a1a" opacity={0.08 * (Math.sin(f * 0.45) > 0 ? 1 : 0)} />
      </g>
    );
    flash = 0;
  }
  const blackout = ease(ramp(f, dur - 10, dur));

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ElecDefs /><X45Defs /></defs>
        {shot}
        {overlay}
        {titleK > 0 ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">LIMITED ENERGY.</text>
            <text x={540} y={350} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#ff7a5a" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">REAL DANGER.</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.06} />
        {flash > 0 ? <rect width={1080} height={1920} fill="#dff4ff" opacity={flash} /> : null}
        {blackout > 0 ? <rect width={1080} height={1920} fill="#000" opacity={blackout} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

const clampN = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
