// S6 — 5 CM OR 30 METRES? (1:06–1:18). Three versions of her side by side (5 cm · 1.7 m · 30 m), the camera
// sliding across them; then one continuous transformation tiny → normal → giant; the giant against a sunset as the
// camera pulls far back; the question; FictionalEngineer end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ScaleDefs, OpenField, ShiftFX, HeightTag } from "../doc/scale";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const logLerp = (a: number, b: number, u: number) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * u);
const GY = 1500, PXM = 18;

const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.9} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". No living body can change size like this;</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">the square-cube law is real: ×10 height → ×100 strength, ×1000 mass.</text>
  </g>
);

/** Grass blades in the field near (x0..x1) at ground y; size in metres of blade height via pxm. */
const Grass: React.FC<{ f: number; x0: number; x1: number; y: number; bladeH: number; n?: number; seed?: number }> = ({ f, x0, x1, y, bladeH, n = 60, seed = 3 }) => {
  const r = rng(seed);
  return <g>{Array.from({ length: n }).map((_, i) => { const x = x0 + r() * (x1 - x0), h = bladeH * (0.6 + r() * 0.8), sw = Math.sin(f * 0.05 + i) * h * 0.08; return <path key={i} d={`M${x - h * 0.04},${y} Q${x + sw * 0.5},${y - h * 0.6} ${x + sw},${y - h} Q${x + sw * 0.4},${y - h * 0.5} ${x + h * 0.04},${y} Z`} fill={i % 3 ? "#4a8a36" : "#5a9a40"} />; })}</g>;
};

/** One panel of the triptych: the open field framed on a person of height hm metres. */
const Panel: React.FC<{ f: number; hm: number; label: string; sunset?: number }> = ({ f, hm, label, sunset = 0.35 }) => {
  const h = hm * PXM;
  const z = Math.min(400, (760 / h));
  return (
    <g>
      <g transform={cam(z, 540, GY - h * 0.55)}>
        <OpenField f={f} y={GY} pxm={PXM} sunset={sunset} />
        {hm < 1 ? <Grass f={f} x0={540 - h * 4} x1={540 + h * 4} y={GY} bladeH={h * 1.4} n={70} /> : null}
        <Person {...CAST.shifter} x={540} y={GY} h={h} t={f} mood="smile" />
        {hm < 1 ? <Grass f={f} x0={540 - h * 5} x1={540 + h * 5} y={GY + h * 0.02} bladeH={h * 0.9} n={30} seed={8} /> : null}
      </g>
      <text x={540} y={1760} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={64} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={8} paintOrder="stroke">{label}</text>
    </g>
  );
};

export const S6Choose: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cOne = wcue(13, 8, "S6") - 4;     // continuous transformation
  const cGiant = wcue(14, 4, "S6");       // "giant"
  const end = wcue(15, 1, "S6") + 30;
  const endK = ease(ramp(f, end, end + 14));
  const qK = pop(f - (wcue(15, 0, "S6") - 6), 10);

  let shot: React.ReactNode;
  let tag = 0, tagCm = 170;
  if (f < cOne) {
    const pan = eio(ramp(f, 8, cOne - 8)) * 2;      // 0 → 2 panels
    const P = [{ hm: 0.05, label: "5 CM" }, { hm: 1.7, label: "1.7 M" }, { hm: 30, label: "30 M" }];
    shot = (
      <g>
        {P.map((p, i) => {
          const ox = (i - pan) * 1080;
          if (ox < -1080 || ox > 1080) return null;
          return (
            <g key={i} transform={`translate(${ox} 0)`}>
              <clipPath id={`p6-${i}`}><rect x={0} y={0} width={1080} height={1920} /></clipPath>
              <g clipPath={`url(#p6-${i})`}><Panel f={f} hm={p.hm} label={p.label} /></g>
              <rect x={0} y={0} width={6} height={1920} fill="#fff" opacity={0.6} />
            </g>
          );
        })}
      </g>
    );
  } else if (f < cGiant + 10) {
    const u = eio(ramp(f, cOne, cGiant + 6));
    const hm = logLerp(0.05, 30, u);
    const h = hm * PXM;
    const z = Math.min(400, 760 / h);
    tag = 1; tagCm = hm * 100;
    shot = (
      <g transform={cam(z, 540, GY - h * 0.55)}>
        <OpenField f={f} y={GY} pxm={PXM} sunset={lerp(0.35, 0.7, u)} />
        {hm < 1.2 ? <Grass f={f} x0={540 - Math.max(h, 1) * 5} x1={540 + Math.max(h, 1) * 5} y={GY} bladeH={0.9} n={60} /> : null}
        <ShiftFX x={540} y={GY} h={h} f={f} k={0.85} dir={1} />
        <Person {...CAST.shifter} x={540} y={GY} h={h} t={f} mood="smile" />
      </g>
    );
  } else {
    const u = ramp(f, cGiant + 10, dur);
    const h = 30 * PXM;
    const z = lerp(1.4, 0.5, eio(u));
    tag = 1 - ramp(f, end - 20, end); tagCm = 3000;
    shot = (
      <g transform={cam(z, lerp(540, 600, u), GY - h * lerp(0.55, 0.25, u))}>
        <OpenField f={f} y={GY} pxm={PXM} sunset={lerp(0.7, 1, u)} />
        <Person {...CAST.shifter} x={540} y={GY} h={h} t={f} mood="smile" />
        {Array.from({ length: 6 }).map((_, i) => { const bx = ((i * 260 + f * 4) % 1800) - 400, by = GY - h * 0.75 + (i % 3) * 30; const w = Math.sin(f * 0.5 + i) * 5; return <path key={i} d={`M${bx - 8},${by + w} Q${bx - 3},${by - 2} ${bx},${by} Q${bx + 3},${by - 2} ${bx + 8},${by + w}`} stroke="#1a1a24" strokeWidth={2} fill="none" />; })}
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ScaleDefs /></defs>
        {shot}
        <HeightTag x={540} y={1700} cm={tagCm} k={tag} />
        {qK > 0 ? (
          <g transform={`translate(540 280) scale(${qK}) translate(-540 -280)`} opacity={1 - endK}>
            <text x={540} y={240} textAnchor="middle" fontFamily={SERIF} fontSize={118} fill="#9fe8ff" stroke="#1a1020" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">5 CM</text>
            <text x={540} y={340} textAnchor="middle" fontFamily={SERIF} fontSize={80} fill="#fff" stroke="#1a1020" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">OR</text>
            <text x={540} y={460} textAnchor="middle" fontFamily={SERIF} fontSize={118} fill="#ffd23f" stroke="#1a1020" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">30 METRES?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
