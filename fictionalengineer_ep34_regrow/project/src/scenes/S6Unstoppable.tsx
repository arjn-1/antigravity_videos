// S6 — WOULD YOU BECOME UNSTOPPABLE? (1:01–1:12). Triumphant montage: Adrian confident, his hand moving naturally;
// a rebuilt leg stepping (Style 08 pencil sketch with blue-white highlights); an eye opening inside a glowing
// abstract visualisation; an organ returning to a healthy glow (Style 21 cel). He sees his reflection in a glass
// panel and smiles — then on "immortal?" the light quietens and the camera moves slowly toward his head, ending
// close on his eyes for S7.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelBloom, CelDefs, CelGrain, CelLab, GRAPHITE, Motes, PencilDefs, PencilPaper, Star4, Title, Twice, celJit, hatch, held3, lerp, ramp, sm } from "../styles/ep34/styles";
import { CelFace } from "../components/cel";
import { AdrianWaist, GlowEye, OrganGlow } from "../components/x_s456";
import { wcue } from "../timing";

const legGeo = (phase: number) => {
  const sw = Math.sin(phase);
  const ta = ((-12 + 30 * sw) * Math.PI) / 180;
  const hip = { x: 0, y: 0 };
  const knee = { x: Math.sin(ta) * 380, y: Math.cos(ta) * 380 };
  const sa = ta - Math.max(0, -Math.cos(phase)) * 0.9;
  const ankle = { x: knee.x + Math.sin(sa) * 380, y: knee.y + Math.cos(sa) * 380 };
  return { hip, knee, ankle, toe: { x: ankle.x + 150, y: ankle.y + 24 } };
};
const off = (a: { x: number; y: number }, b: { x: number; y: number }, o: number) => {
  const dx = b.x - a.x, dy = b.y - a.y, m = Math.hypot(dx, dy) || 1;
  return `M${a.x - (dy / m) * o},${a.y + (dx / m) * o} L${b.x - (dy / m) * o},${b.y + (dx / m) * o}`;
};

export const S6Unstoppable: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = held3(f);
  const j = celJit(f);
  const cIm = wcue(13, 6, "S6"), cBut = wcue(13, 0, "S6");
  const T_LEG = 46, T_EYE = 92, T_ORG = 138, T_REF = 176, T_PUSH = cIm + 30;
  if (f >= T_LEG && f < T_EYE) {
    // pencil: a rebuilt leg taking a step, graphite drawn on twos with blue-white highlights
    const ph = (f - T_LEG) * 0.07 + 0.4;
    const L = legGeo(ph);
    const segs: [typeof L.hip, typeof L.hip, number][] = [[L.hip, L.knee, 62], [L.knee, L.ankle, 50]];
    const k = sm(ramp(f, T_LEG, T_LEG + 14));
    return (
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs><PencilDefs f={f} /><clipPath id="s6-leg"><path d={`${off(L.hip, L.knee, 62)} ${off(L.knee, L.ankle, 50).replace("M", "L")} L${L.ankle.x - 50},${L.ankle.y + 40} L${L.toe.x},${L.toe.y + 40} L${L.toe.x},${L.toe.y} L${L.knee.x + 70},${L.knee.y} L70,0 Z`} transform={`translate(${380 + (f - T_LEG) * 1.6} 520)`} /></clipPath></defs>
          <PencilPaper />
          <g filter="url(#pn-a)">
            <g transform={`translate(${380 + (f - T_LEG) * 1.6} 520)`} opacity={k}>
              {segs.map(([a, b, w], i) => (
                <g key={i}>
                  <Twice d={off(a, b, w)} w={5} dash={k} />
                  <Twice d={off(a, b, -w)} w={5} dash={k} />
                  <path d={off(a, b, -w * 0.6)} stroke="#9fd6ff" strokeWidth={9} fill="none" opacity={0.7} />
                </g>
              ))}
              <Twice d={`M${L.ankle.x - 50},${L.ankle.y + 40} L${L.toe.x + 20},${L.toe.y + 40} Q${L.toe.x + 40},${L.toe.y} ${L.toe.x},${L.toe.y - 10}`} w={5} />
              <circle cx={L.knee.x} cy={L.knee.y} r={30} fill="none" stroke={GRAPHITE} strokeWidth={4} />
              <circle cx={L.knee.x} cy={L.knee.y} r={60} fill="#bfe8ff" opacity={0.35} />
            </g>
            <g clipPath="url(#s6-leg)"><path d={hatch(300, 1000, 400, 1500, 14)} stroke={GRAPHITE} strokeWidth={3} opacity={0.45} fill="none" /></g>
            <path d="M80,1300 Q540,1284 1000,1302" stroke={GRAPHITE} strokeWidth={4} fill="none" opacity={0.7} />
          </g>
        </svg>
      </AbsoluteFill>
    );
  }
  let shot: React.ReactNode;
  let bloom = 0.72;
  let dark = 0;
  if (f < T_LEG) {
    const w = (i: number) => 0.25 + 0.25 * Math.sin(f * 0.18 - i * 0.7);
    shot = (
      <g>
        <CelLab f={sf} glowY={700} />
        <g transform={`translate(${j.x} ${j.y})`}>
          <AdrianWaist f={f} x={500} y={560} s={1.2} expr="smile" look={[0.7, 0.3]} left={{ a1: 20, a2: 140, curl: [0, 1, 2, 3, 4].map(w), spread: 0.45 }} regen={4} id="s6a" />
        </g>
        <Motes f={f} c="#cfefff" />
      </g>
    );
  } else if (f < T_ORG) {
    const open = sm(ramp(f, T_EYE + 6, T_EYE + 26));
    shot = (
      <g>
        <rect width={1080} height={1920} fill="#060a1e" />
        <GlowEye f={f} x={540 + j.x} y={860 + j.y} s={1.35} open={open} />
        {open > 0.9 ? <Star4 x={480} y={790} s={0.45} rot={f} /> : null}
      </g>
    );
    bloom = 0.85;
  } else if (f < T_REF) {
    shot = (
      <g>
        <CelLab f={sf} glowY={880} />
        <rect width={1080} height={1920} fill="#0a0716" opacity={0.55} />
        <OrganGlow f={f} x={540 + j.x} y={860 + j.y} s={1.2} k={sm(ramp(f, T_ORG + 2, T_REF - 6))} id="s6o" />
      </g>
    );
  } else if (f < T_PUSH) {
    // the reflection in a glass panel: he smiles; on "immortal?" the smile fades
    const q = sm(ramp(f, cIm - 10, cIm + 14));
    dark = 0.25 * q;
    shot = (
      <g>
        <CelLab f={sf} glowY={760} />
        <g transform={`translate(${j.x} ${j.y})`}>
          {/* glass panel on the right */}
          <rect x={560} y={260} width={480} height={1060} rx={12} fill="#0a1a3a" opacity={0.75} stroke="#8fe6ff" strokeWidth={5} />
          <clipPath id="s6-glass"><rect x={560} y={260} width={480} height={1060} rx={12} /></clipPath>
          <g clipPath="url(#s6-glass)" opacity={0.6}>
            <g transform="translate(1600 0) scale(-1 1)">
              <CelFace who="adrian" f={f} x={800} y={760} s={1.15} expr="smile" expr2="serious" mix={q} turn={0.6} look={[0.6, 0]} id="s6r" />
            </g>
            <rect x={560} y={260} width={480} height={1060} fill="#5fb8ff" opacity={0.25} />
            {Array.from({ length: 14 }, (_, i) => <rect key={i} x={560} y={300 + i * 72} width={480} height={3} fill="#bfe8ff" opacity={0.25} />)}
            <path d="M600,300 L760,300 L620,1300 L560,1300 Z" fill="#ffffff" opacity={0.08} />
          </g>
          <CelFace who="adrian" f={f} x={300} y={780} s={1.2} expr="smile" expr2="serious" mix={q} turn={0.7} look={[0.8, 0]} id="s6m" />
        </g>
      </g>
    );
  } else {
    // the light quietens; the camera moves slowly toward his head and ends close on the eyes
    const p = sm(ramp(f, T_PUSH, dur - 4));
    const s = lerp(1.35, 4.2, p);
    dark = lerp(0.25, 0.6, p);
    bloom = lerp(0.6, 0.35, p);
    shot = (
      <g>
        <CelLab f={sf} glowY={820} />
        <g transform={`translate(${j.x} ${j.y})`}>
          <CelFace who="adrian" f={f} x={540} y={880 + 28 * s} s={s} expr="serious" expr2="confused" mix={sm(ramp(f, T_PUSH + 30, dur))} look={[0, 0]} id="s6p" />
        </g>
      </g>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#0b1028" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs><CelDefs f={f} /></defs>
        <g id="s6-scene">{shot}<rect width={1080} height={1920} fill="#03040c" opacity={dark} /></g>
        <CelBloom href="s6-scene" op={bloom} />
        <CelGrain />
      </svg>
      <Title lines={[["UNSTOPPABLE?", "#ffe27a"]]} k={ramp(f, 10, 20) * (1 - ramp(f, 40, 46)) + ramp(f, cBut, cBut + 10) * (1 - ramp(f, T_PUSH, T_PUSH + 10))} y={260} size={86} />
    </AbsoluteFill>
  );
};
