// S6 — THE HIDDEN COST (1:00–1:14). Noah alone in his apartment (Style 09 urban sketch, evening lamp light) with a
// photo of himself and Maya. Two timelines overlap as golden one-lines (Style 13) over engraved clockwork (Style 29),
// then separate and branch into a hundred others. Slow close-up of Noah, exhausted; the watch glass reflects two
// different versions of the day.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { EngravedWatch } from "../components/watch";
import { GOLD, INK, InkLayer, OneLine, OneLineDefs, P, Pt, UrbanDefs, UrbanPage, Wash, hash, held3, lerp, noise1, ramp, seed3, sk, skBox, sm } from "../styles/ep35/kit";
import { wcue } from "../timing";

// The framed photo of Noah and Maya (a small urban-sketch portrait).
export const Photo: React.FC<{ f: number; x: number; y: number; s?: number; rot?: number; id?: string }> = ({ f, x, y, s = 1, rot = 0, id = "ph" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-130} width={340} height={260} fill="#f4efe4" stroke={INK} strokeWidth={6} />
    <rect x={-150} y={-110} width={300} height={220} fill="#c8d8e8" />
    <clipPath id={`${id}-c`}><rect x={-150} y={-110} width={300} height={220} /></clipPath>
    <g clipPath={`url(#${id}-c)`}>
      <rect x={-150} y={40} width={300} height={80} fill="#e8c890" />
      <CelFace who="noah" f={40} x={-60} y={10} s={0.28} expr="happy" turn={0.3} id={`${id}-n`} />
      <CelFace who="maya" f={40} x={66} y={14} s={0.27} expr="happy" turn={-0.1} id={`${id}-m`} />
    </g>
    <path d="M-150,-110 L150,110" stroke="#fff" strokeWidth={10} opacity={0.12} />
  </g>
);

export const Apartment: React.FC<{ f: number; night?: number; children?: React.ReactNode; window?: boolean }> = ({ f, night = 0.4, children, window: win = true }) => {
  const sd = seed3(f);
  return (
    <UrbanPage night={night}>
      <Wash>
        <path d="M40,80 L1050,60 L1060,1300 L30,1320 Z" fill="#c98a4a" opacity={0.55} />
        {win ? <path d="M560,200 L1000,190 L1010,900 L560,910 Z" fill="#2a3a6a" opacity={0.9} /> : null}
        <path d="M20,1300 L1070,1280 L1070,1900 L10,1910 Z" fill="#6a4a3a" opacity={0.75} />
        <circle cx={260} cy={520} r={260} fill="#ffd27a" opacity={0.55} />
      </Wash>
      <InkLayer op={0.8}>
        <path d={[win ? skBox(560, 200, 1005, 905, sd + 1) : "", win ? sk([P(782, 200), P(784, 905)], sd + 2) : "", win ? sk([P(560, 550), P(1005, 548)], sd + 3) : "",
          sk([P(0, 1300), P(1080, 1282)], sd + 4), sk([P(180, 300), P(340, 300), P(300, 420), P(220, 420), P(180, 300)], sd + 5), sk([P(260, 420), P(262, 1290)], sd + 6)].join("")} stroke={INK} strokeWidth={3} fill="none" />
      </InkLayer>
      {win ? <g>{Array.from({ length: 40 }, (_, i) => <rect key={i} x={580 + hash(i * 2.3) * 400} y={560 + hash(i * 4.1) * 320} width={8} height={12} fill="#ffd77a" opacity={0.5 + 0.5 * Math.sin(f * 0.05 + i)} />)}</g> : null}
      {children}
    </UrbanPage>
  );
};

// Two day-lines that start together and separate; then many small branches sprout (a hundred others).
const dayLine = (k: number, sep: number): Pt[] => Array.from({ length: 300 }, (_, i) => {
  const t = i / 299;
  const split = Math.max(0, t - 0.25) / 0.75;
  return { x: lerp(80, 1000, t), y: 900 + (k ? 1 : -1) * sep * split * split * 420 + noise1(t * 5, k + 3) * 30 + Math.sin(t * 9 + k) * 20 * split };
});
const branch = (i: number, base: Pt[], grow: number): Pt[] => {
  const j = Math.floor(60 + hash(i * 3.3) * 220);
  const p0 = base[Math.min(base.length - 1, j)];
  const ang = (hash(i * 7.7) - 0.5) * 2.4;
  const len = 80 + hash(i) * 180;
  return Array.from({ length: 20 }, (_, k) => { const t = k / 19; return { x: p0.x + Math.cos(ang) * len * t * grow, y: p0.y + Math.sin(ang) * len * t * grow + Math.sin(t * 6 + i) * 10 }; });
};

export const S6HiddenCost: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = held3(f);
  const cSave = wcue(12, 2, "S6"); // "save"
  const cHund = wcue(12, 9, "S6"); // "hundred"
  const cNobody = wcue(13, 1, "S6");
  const cNever = wcue(13, 10, "S6");
  const T1 = 96; // apartment → timelines
  const T2 = Math.max(T1 + 60, cNobody - 8); // timelines → close-up of Noah
  const T3 = Math.max(T2 + 50, cNever - 28); // close-up → watch with two reflections
  if (f < T1) {
    const push = sm(ramp(f, 0, T1));
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><UrbanDefs /><OneLineDefs /></defs>
          <Apartment f={f} night={0.5}>
            <g transform={`translate(540 1000) scale(${lerp(1, 1.12, push)}) translate(-540 -1000)`}>
              <CelFace who="noah" f={sf} x={360} y={980} s={1.1} expr="neutral" expr2="worried" mix={sm(ramp(f, 30, 70))} look={[0.8, 0.7]} turn={0.5} id="s6a" />
              <path d="M-20,1500 L1100,1470 L1100,1920 L-20,1920 Z" fill="#7a5038" stroke={INK} strokeWidth={5} />
              <Photo f={f} x={810} y={1330} s={0.95} rot={-6} id="s6p" />
            </g>
          </Apartment>
        </svg>
      </AbsoluteFill>
    );
  }
  if (f < T2) {
    const g = f - T1;
    const sep = sm(ramp(f, T1 + 20, cHund));
    const grow = sm(ramp(f, cHund - 6, cHund + 30));
    const A = dayLine(0, sep), B = dayLine(1, sep);
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <EngravedWatch f={f} cx={540} cy={900} R={250} h={8} m={17} s={(g * 0.5) % 60} gears={1} gearRot={g * 0.01} glow={0.2} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs><OneLineDefs /></defs>
          <rect width={1080} height={1920} fill="#000" opacity={0.45} />
          <OneLine pts={A} b={sm(ramp(g, 0, 40))} w={7} c={GOLD} />
          <OneLine pts={B} b={sm(ramp(g, 6, 46))} w={7} c="#9fd8ff" />
          {grow > 0 ? Array.from({ length: 40 }, (_, i) => <OneLine key={i} pts={branch(i, i % 2 ? A : B, grow)} b={clamp01(grow * 1.4 - hash(i) * 0.4)} w={2.5} c={i % 2 ? "#ffe2a0" : "#cdeaff"} glow={false} dot={false} op={0.8} />) : null}
          {/* small sketch vignettes riding each line: the two versions of the day */}
          {[[A, 0.5, "CROSSING · 8:17"], [B, 0.5, "QUIET STREET · 8:17"], [A, 0.85, "CAFÉ: 3 PEOPLE"], [B, 0.85, "CAFÉ: 2 PEOPLE"]].map(([L, t, txt], i) => {
            const pts = L as Pt[]; const q = pts[Math.floor((t as number) * 299)];
            const k = ramp(g, 30 + i * 8, 44 + i * 8);
            return k > 0 ? <g key={i} opacity={k}><rect x={q.x - 130} y={q.y + (i % 2 ? 30 : -90)} width={260} height={56} rx={6} fill="#0b0906" stroke={i % 2 ? "#9fd8ff" : GOLD} strokeWidth={2} /><text x={q.x} y={q.y + (i % 2 ? 66 : -54)} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={22} fill={i % 2 ? "#cdeaff" : "#ffe2a0"}>{txt as string}</text></g> : null;
          })}
          <text x={540} y={1260} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={28} letterSpacing={4} fill="#e2ba62" opacity={ramp(g, 20, 34)}>{grow > 0.2 ? "1 CHANGE → 100 CONSEQUENCES" : "TIMELINE A  ·  TIMELINE B"}</text>
          {void cSave}
        </svg>
      </AbsoluteFill>
    );
  }
  if (f < T3) {
    const k = sm(ramp(f, T2, T3));
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><UrbanDefs /></defs>
          <Apartment f={f} night={0.75} window={false}>
            <CelFace who="noah" f={sf} x={540} y={lerp(1000, 960, k)} s={lerp(1.7, 2.1, k)} expr="worried" expr2="exhausted" mix={sm(ramp(f, T2, T2 + 30))} look={[0, 0.5]} tilt={-2} boil id="s6c" />
          </Apartment>
        </svg>
      </AbsoluteFill>
    );
  }
  // the watch, with two different versions of the day reflected in its glass
  const k = f - T3;
  const reflect = (
    <g opacity={0.9} style={{ mixBlendMode: "screen" }}>
      <clipPath id="s6-glass"><circle cx={540} cy={900} r={330} /></clipPath>
      <g clipPath="url(#s6-glass)">
        <g opacity={0.55 + 0.2 * Math.sin(f * 0.08)} transform={`translate(${-40 - k * 0.4} 0)`}>
          <rect x={220} y={640} width={300} height={300} fill="#1a2c5a" />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={250 + i * 40} y={860 - i * 8} width={26} height={60} fill="#e8e4da" opacity={0.6} />)}
          <text x={370} y={700} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize={22} fill="#cdeaff">CROSSING</text>
        </g>
        <g opacity={0.55 + 0.2 * Math.cos(f * 0.08)} transform={`translate(${40 + k * 0.4} 0)`}>
          <rect x={560} y={860} width={300} height={300} fill="#6a4a1a" />
          <path d="M580,1100 L840,1060" stroke="#ffe2a0" strokeWidth={6} />
          <text x={710} y={920} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize={22} fill="#ffe2a0">QUIET STREET</text>
        </g>
      </g>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <EngravedWatch f={f} cx={540} cy={900} R={lerp(300, 330, ramp(k, 0, dur - T3))} h={8} m={17} s={(k * 0.5) % 60} gears={0.6} gearRot={k * 0.004} glow={0.15} reflect={reflect} />
    </AbsoluteFill>
  );
};
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
