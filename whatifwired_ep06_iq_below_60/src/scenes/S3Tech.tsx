import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, mixColor, noise, springish } from "../popup/kit";
import { AlertSign, CAST, Person, Rocket, Satellite, Stars } from "../popup/shapes";
import { wcue } from "../timing";

const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
const CYAN = "#5ee6ff";

// a desk computer whose screen goes from a healthy graph to an error
const Computer: React.FC<{ x: number; y: number; s?: number; err: number; t: number; seed?: number }> = ({ x, y, s = 1, err, t, seed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-180} width={260} height={180} rx={14} fill="#2a2f38" {...edge} />
    <rect x={-112} y={-162} width={224} height={144} rx={6} fill={err > 0.5 ? "#2a0a0e" : "#06202a"} />
    {err < 0.5 ? (
      <g>
        <path d={Array.from({ length: 21 }, (_, i) => `${i ? "L" : "M"}${-100 + i * 10},${(-80 + Math.sin(i * 0.7 + t * 0.25 + seed) * 26).toFixed(1)}`).join(" ")} fill="none" stroke={CYAN} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-96 + i * 50} y={-50 - ((i * 13 + seed * 7) % 30)} width={30} height={30 + ((i * 13 + seed * 7) % 30)} fill="#2fb8d8" />)}
      </g>
    ) : (
      <g>
        {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-112 + hash(i + Math.floor(t / 3) + seed) * 120} y={-158 + i * 28} width={60 + hash(i * 7 + Math.floor(t / 3)) * 100} height={10} fill={i % 2 ? "#7a1a20" : "#4a1a3a"} />)}
        <path d="M-34,-124 L34,-56 M34,-124 L-34,-56" stroke={PU.red} strokeWidth={16} strokeLinecap="round" />
        <text y={-26} textAnchor="middle" fontFamily="Lilita One" fontSize={30} fill={PU.red}>ERROR</text>
      </g>
    )}
    <rect x={-20} y={0} width={40} height={24} fill="#3a3f48" stroke={PU.card} strokeWidth={4} />
  </g>
);

const Plane: React.FC<{ x: number; y: number; s?: number; lights?: number }> = ({ x, y, s = 1, lights = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-8) scale(${s})`}>
    <path d="M-90,0 C-60,-14 60,-16 90,-4 C96,0 96,6 90,8 C60,16 -60,14 -90,0 Z" fill="#dfe6ee" {...edge} strokeWidth={7} />
    <path d="M-10,0 L-40,-60 L-16,-60 L30,-2 Z M-10,4 L-40,60 L-16,60 L30,6 Z" fill="#3f6fb8" stroke={PU.card} strokeWidth={5} />
    <path d="M-80,-2 L-96,-40 L-80,-40 L-60,-4 Z" fill="#3f6fb8" stroke={PU.card} strokeWidth={5} />
    <circle cx={-40} cy={-60} r={8} fill={mixColor("#3a1a1a", PU.red, lights)} />
    <circle cx={-40} cy={60} r={8} fill={mixColor("#1a3a1a", "#3ccf6b", lights)} />
  </g>
);

// a heart-rate monitor on a stand (medical technology)
const HeartMonitor: React.FC<{ x: number; y: number; s?: number; on: number; t: number }> = ({ x, y, s = 1, on, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={0} width={16} height={160} fill="#8a96a2" />
    <rect x={-110} y={-130} width={220} height={140} rx={14} fill="#e8ecf0" {...edge} />
    <rect x={-94} y={-114} width={188} height={108} rx={6} fill="#071a14" />
    {on > 0.5 ? (
      <path d={`M-90,-60 h${20 + ((t * 4) % 40)} l10,-30 l14,56 l10,-40 l8,14 h${80 - ((t * 4) % 40)}`} fill="none" stroke="#6fffb0" strokeWidth={5} />
    ) : (
      <g><AlertSign x={0} y={-56} s={0.55} mark="?" color={PU.red} /></g>
    )}
    <path d="M-20,-160 C-20,-190 20,-190 20,-160 C20,-140 0,-130 0,-122 C0,-130 -20,-140 -20,-160 Z" fill={PU.red} opacity={on} />
  </g>
);

export const S3Tech: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S3");
  const cProgress = c(4, 1), cSlow = c(4, 3), cDram = c(4, 4);
  const cMaint = c(5, 0), cAdv = c(5, 1), cComp = c(5, 2), cSat = c(5, 3), cAir = c(5, 4), cMed = c(5, 6), cTech = c(5, 7), cMuch = c(5, 10), cDiff = c(5, 12);
  const rocketAt = cMaint - 4;
  const cityAt = cSat - 6;

  // ---- part A: the lab; screens flip to errors as progress slows ----
  if (f < rocketAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [rocketAt - 7, rocketAt], [0, 1], clamp));
    const err = (i: number) => (f > cSlow + 2 + i * 5 ? 1 : 0);
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${mixColor("#1f5a7a", "#3a1a2a", interpolate(f, [cSlow, cDram + 10], [0, 1], clamp))} 0%, #070d1a 80%)` }}>
        <Book open={open} zoom={interpolate(f, [0, rocketAt], [1.16, 1.28], io)} y={-180} top={150} backFill="#123048" floorFill="#2a3a4a"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#143650" />
            {/* wall of glass panels with formulas and a progress chart that flattens */}
            <rect x={120} y={180} width={840} height={360} rx={14} fill="#0b2232" stroke={PU.card} strokeWidth={10} />
            <path d={`M160,500 L300,440 L440,380 L580,300 ${f > cSlow ? `L720,${interpolate(f, [cSlow, cDram + 10], [230, 290], clamp)} L900,${interpolate(f, [cSlow, cDram + 10], [170, 300], clamp)}` : "L720,230 L900,170"}`} fill="none" stroke={f > cSlow ? PU.red : CYAN} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            <text x={540} y={232} textAnchor="middle" fontFamily="Lilita One" fontSize={38} fill={CYAN}>RESEARCH PROGRESS</text>
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M160,${300 + i * 60} H260`} stroke="#2f5a70" strokeWidth={6} />)}
          </g>}>
          <Card z={120} rise={springish(f + 2)}>
            <rect x={60} y={900} width={960} height={36} rx={8} fill="#c9cfd6" {...edge} />
            <rect x={100} y={936} width={24} height={164} fill="#8a96a2" /><rect x={956} y={936} width={24} height={164} fill="#8a96a2" />
            {[0, 1, 2].map((i) => <Computer key={i} x={230 + i * 310} y={900} s={0.95} err={err(i)} t={f} seed={i} />)}
          </Card>
          <Card z={200} rise={springish(f - 4)}>
            {[0, 1, 2].map((i) => {
              const p = CAST[[0, 4, 2][i]];
              return <Person key={i} x={230 + i * 310} y={1095} s={0.55} {...p} pose={{ aL: 40, aR: f > cSlow + i * 5 && i !== 1 ? 70 : 40 }} smile={f > cSlow + i * 5 ? 0 : 1} />;
            })}
          </Card>
          {f > cDram ? (
            <Card z={260} shadow={false}>
              {[0, 1, 2].map((i) => <AlertSign key={i} x={230 + i * 310} y={560} s={0.6 * springish(f - cDram - i * 3, 220, 12)} mark="!" color={PU.red} />)}
            </Card>
          ) : null}
        </Book>
      </AbsoluteFill>
    );
  }

  // ---- part B: the rocket on its launchpad; the countdown freezes ----
  if (f < cityAt) {
    const g = f - rocketAt;
    const open = Math.min(springish(g, 150, 14), 1 - interpolate(f, [cityAt - 7, cityAt], [0, 1], clamp));
    // counts 10, 9, 8 ... then sticks on 7 and blinks
    const n = Math.max(7, 10 - Math.floor(g / 10));
    const stuck = n === 7 && g > 32;
    const show = !stuck || Math.floor(f / 6) % 2 === 0;
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #1d2a4a 0%, #060a14 80%)" }}>
        <Book open={open} zoom={interpolate(g, [0, cityAt - rocketAt], [1.3, 1.2], io)} y={-160} top={150} backFill="#121c36" floorFill="#3a3f48"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill="#121c36" /><Stars n={50} t={f} w={1080} h={900} /></g>}>
          <Card z={100} rise={springish(g + 2)}>
            <Rocket x={420} y={1060} s={1.05} />
          </Card>
          <Card z={180} rise={springish(g - 2)}>
            <g transform="translate(830 640)">
              <rect x={-10} y={60} width={20} height={400} fill="#4a525c" />
              <rect x={-170} y={-80} width={340} height={150} rx={14} fill="#1a1e24" {...edge} />
              <text y={-36} textAnchor="middle" fontFamily="Lilita One" fontSize={34} fill="#8a96a2">LAUNCH IN</text>
              {show ? <text y={44} textAnchor="middle" fontFamily="Lilita One" fontSize={80} fill={stuck ? PU.red : "#3ccf6b"}>{`T-00:${String(n).padStart(2, "0")}`}</text> : null}
            </g>
            {stuck ? <AlertSign x={830} y={460} s={0.7 * springish(g - 34, 220, 12)} mark="!" color={PU.red} /> : null}
          </Card>
        </Book>
      </AbsoluteFill>
    );
  }

  // ---- part C: the futuristic city under satellites; everything dims, then the hook ----
  const g = f - cityAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const dimCity = interpolate(f, [cTech, cMuch + 4], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const satDim = interpolate(f, [cSat + 6, cSat + 20], [0, 1], clamp);
  const planeDim = interpolate(f, [cAir + 4, cAir + 16], [0, 1], clamp);
  const medOn = f < cMed + 8 ? 1 : 0;
  const dark = Math.max(dimCity * 0.85, f > cMuch ? 0.9 : 0);
  const sh = f >= cMuch && f < cMuch + 16 ? (noise(f * 0.9, 6) - 0.5) * 30 * (1 - (f - cMuch) / 16) : 0;
  const flash = f >= cMuch ? Math.exp(-(f - cMuch) / 6) * 0.45 : 0;
  const glowC = (k: number) => mixColor("#26323e", CYAN, Math.max(0, 1 - k));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${mixColor("#1a4a6a", "#05070d", dark)} 0%, ${mixColor("#06101e", "#020306", dark)} 80%)`, transform: `translate(${sh}px, ${sh * 0.5}px)` }}>
      <Book open={open} zoom={interpolate(g, [0, dur - cityAt], [1.2, 1.1], io)} y={-50} top={330} backFill={mixColor("#0c1a30", "#04060a", dark)} floorFill={mixColor("#1c2a3a", "#0a0c10", dark)}
        back={<g>
          <rect x={0} y={0} width={1080} height={1100} fill={mixColor("#0c1a30", "#04060a", dark)} />
          <Stars n={60} t={f} w={1080} h={700} />
          {/* a satellite drifting slowly across the sky, its panels dimming */}
          <g opacity={1 - 0.6 * satDim}>
            <Satellite x={interpolate(g, [0, dur - cityAt], [140, 700])} y={interpolate(g, [0, dur - cityAt], [260, 320])} s={0.9} rot={interpolate(g, [0, dur - cityAt], [-10, 25 * satDim + 5])} />
          </g>
          {/* an aircraft crossing, its lights going out */}
          {f > cAir - 14 ? <Plane x={interpolate(f, [cAir - 14, dur], [1150, 420])} y={interpolate(f, [cAir - 14, dur], [470, 560 + 60 * planeDim])} s={0.75} lights={1 - planeDim} /> : null}
        </g>}>
          {/* futuristic towers with cyan light strips */}
          <Card z={90} rise={springish(g + 2)}>
            {[[60, 140, 520], [220, 120, 380], [360, 160, 600], [560, 130, 440], [710, 150, 560], [880, 150, 420]].map(([x, w, h], i) => {
              const k = Math.min(1, dimCity * 1.4 - i * 0.08);
              const strip = glowC(Math.max(0, k));
              return (
                <g key={i}>
                  <path d={`M${x},1000 V${1000 - h + 30} L${x + w / 2},${1000 - h} L${x + w},${1000 - h + 30} V1000 Z`} fill={mixColor("#2a3a5a", "#151a24", dark)} {...edge} />
                  {Array.from({ length: Math.floor(h / 70) }, (_, r) => (
                    <rect key={r} x={x + 18} y={1000 - h + 60 + r * 66} width={w - 36} height={12} rx={6} fill={strip} opacity={hash(i * 11 + r) < 1 - k * 0.9 ? 1 : 0.25} />
                  ))}
                  {k < 0.3 ? <circle cx={x + w / 2} cy={1000 - h} r={10} fill={CYAN} opacity={0.6 + 0.4 * Math.sin(f * 0.4 + i)} /> : null}
                </g>
              );
            })}
          </Card>
          {/* computers, aircraft and medical tech: the things being listed */}
          <Card z={180} rise={springish(g - 2)}>
            <Computer x={250} y={1010} s={0.8} err={f > cComp + 40 ? 1 : 0} t={f} seed={5} />
            <HeartMonitor x={820} y={900} s={0.85 * springish(f - cMed + 4, 220, 12)} on={medOn} t={f} />
          </Card>
          <Card z={240} rise={springish(g - 6)}>
            {[0, 1].map((i) => {
              const p = CAST[[5, 7][i]];
              return <Person key={i} x={450 + i * 170} y={1090} s={0.5} {...p} pose={{ aL: 30, aR: f > cMuch ? 30 : 60 }} smile={0} />;
            })}
          </Card>
        </Book>
        {/* the deep shutdown: a dark vignette closes in */}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 30%, #000 85%)", opacity: interpolate(f, [cMuch, cDiff + 6], [0, 0.85], clamp) }} />
        <AbsoluteFill style={{ background: PU.red, opacity: flash, mixBlendMode: "screen" }} />
        <PopLine f={f} inAt={cMuch - 2} y={260} size={96} fill={CYAN} edgeColor={PU.ink} text="AND OUR TECHNOLOGY" tilt={-2} />
        <PopLine f={f} inAt={cMuch + 4} y={430} size={150} fill={PU.red} text="COULD STALL!" tilt={2} />
      </AbsoluteFill>
  );
};
