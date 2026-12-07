// S1 — TOTAL DARKNESS. PERFECT VISION. (0:00–0:09). Aerial night city; every light switches off building by
// building. Cut to her standing in the pitch-black street; push in to her face; extreme eye close-up as the
// fictional infrared halo and pulses start; then her POV: the dark street resolves into the sensed view.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { NightDefs, NightCity, Dark, Sensed, IRPulse, IRHalo, POVFrame } from "../doc/night";
import { MemDefs, Eye } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

/** Street level after the blackout (shared with S6 look). */
export const Street: React.FC<{ f: number; lights?: number }> = ({ f, lights = 0 }) => (
  <g>
    <NightCity f={f} lights={lights} baseY={1180} near cars />
    {/* sidewalk + kerb */}
    <rect x={-600} y={1560} width={2300} height={1200} fill="#0c0f16" />
    <rect x={-600} y={1550} width={2300} height={14} fill="#1c2230" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-100 + i * 180} y1={1564} x2={-260 + i * 200} y2={2000} stroke="#151a24" strokeWidth={4} />)}
    {/* road markings */}
    {Array.from({ length: 7 }).map((_, i) => <rect key={`m${i}`} x={-60 + i * 190} y={1330} width={110} height={10} fill="#3a3f4a" />)}
    {/* bench, bin, tree, hydrant */}
    <g transform="translate(120 1560)">
      <rect x={0} y={-70} width={200} height={14} fill="#2a2a30" /><rect x={0} y={-110} width={200} height={12} fill="#2a2a30" />
      <rect x={14} y={-56} width={10} height={56} fill="#1a1a20" /><rect x={176} y={-56} width={10} height={56} fill="#1a1a20" />
    </g>
    <g transform="translate(880 1560)"><rect x={-34} y={-110} width={68} height={110} rx={8} fill="#22303a" /><rect x={-40} y={-118} width={80} height={14} rx={4} fill="#2c3c48" /></g>
    <g transform={`translate(980 1560) rotate(${Math.sin(f * 0.05) * 1})`}>
      <rect x={-12} y={-420} width={24} height={420} fill="#1e1712" />
      <circle cx={0} cy={-460} r={130} fill="#0f1a14" /><circle cx={-80} cy={-400} r={90} fill="#13201a" /><circle cx={70} cy={-390} r={95} fill="#0e1912" />
    </g>
    <g transform="translate(-20 1560)"><rect x={-14} y={-60} width={28} height={60} rx={6} fill="#5a1e1a" /><circle cx={0} cy={-62} r={14} fill="#6a2420" /></g>
  </g>
);

/** Aerial street grid below the skyline: avenues with car-light streaks and lamp dots that go dark. */
const AerialGrid: React.FC<{ f: number; lights: number }> = ({ f, lights }) => (
  <g>
    <rect x={-600} y={1380} width={2300} height={1200} fill="#070a12" />
    {Array.from({ length: 7 }).map((_, i) => {
      const y = 1420 + i * i * 14 + i * 40;
      return (
        <g key={i}>
          <rect x={-600} y={y} width={2300} height={6 + i * 3} fill="#111725" />
          {Array.from({ length: 10 }).map((__, k) => {
            const on = lights > ((k * 7 + i * 3) % 10) / 11;
            const x = ((k * 150 + (lights > 0.4 ? f * (2 + i) * (k % 2 ? 1 : -1) : 0)) % 1300 + 1300) % 1300 - 110;
            return on ? <rect key={k} x={x} y={y + 1} width={26 + i * 6} height={3 + i} fill={k % 2 ? "#ffefc0" : "#ff4a3a"} opacity={0.85} /> : null;
          })}
        </g>
      );
    })}
    {Array.from({ length: 9 }).map((_, i) => {
      const x = -60 + i * 150;
      return <path key={`v${i}`} d={`M${540 + (x - 540) * 0.3},1400 L${540 + (x - 540) * 2.2},1920`} stroke="#111725" strokeWidth={10} />;
    })}
    {Array.from({ length: 40 }).map((_, i) => { const on = lights > (i % 13) / 14; const x = (i * 97) % 1080, y = 1420 + ((i * 53) % 480); return on ? <circle key={`p${i}`} cx={x} cy={y} r={3 + (y - 1400) / 120} fill="#ffcf80" opacity={0.8} /> : null; })}
  </g>
);

export const S1Blackout: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cA = wcue(1, 0, "S1") - 6;          // cut to street
  const cE = wcue(1, 4, "S1") - 2;          // eye close-up
  const cS = wcue(1, 7, "S1") - 3;          // POV reveal
  const lights = 1 - ramp(f, 22, 80);
  const flick = f > 18 && f < 26 && f % 3 === 0 ? 0.6 : 1;
  const T1 = pop(f - 70, 10), T2 = pop(f - (cS + 8), 10);

  let shot: React.ReactNode;
  if (f < cA) {
    const z = lerp(1.0, 1.18, f / cA);
    shot = (
      <g transform={cam(z, 540, 900)}>
        <g transform="translate(540 1380) scale(1.25) translate(-540 -1380)"><NightCity f={f} lights={lights * flick} baseY={1380} /></g>
        <AerialGrid f={f} lights={lights * flick} />
      </g>
    );
  } else if (f < cE) {
    const u = eio(ramp(f, cA, cE));
    const h = 1050;
    const faceY = 1760 - h * 0.885;
    shot = (
      <g transform={cam(lerp(1.0, 2.6, u), 540, lerp(1100, faceY + 10, u))}>
        <Street f={f} />
        <Person {...CAST.seer} x={540} y={1760} h={h} t={f} mood="neutral" />
        <Dark k={0.86} />
        {/* faint moon rim light on her so the silhouette reads */}
        <g opacity={0.5}><Person {...CAST.seer} x={540} y={1760} h={h} t={f} mood="neutral" /></g>
        <Dark k={0.5} />
      </g>
    );
  } else if (f < cS) {
    const u = ramp(f, cE, cS);
    shot = (
      <g transform={cam(lerp(1.0, 1.12, u), 540, 900)}>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#8a5e3e" />
        <Eye x={540} y={900} R={250} dil={lerp(0.3, 0.85, eio(u))} skin="#9a6a46" />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={0.45} />
        <IRHalo x={540} y={900} R={420} f={f} k={0.55 * ease(ramp(f, cE + 4, cE + 16))} />
        <IRPulse x={540} y={900} f={f - cE} period={8} maxR={1100} k={ease(ramp(f, cE + 8, cE + 14))} />
      </g>
    );
  } else {
    const u = ease(ramp(f, cS, cS + 18));
    shot = (
      <g transform={cam(lerp(1.08, 1.0, ramp(f, cS, dur)), 540, 960)}>
        <Street f={f} />
        <Dark k={0.93} />
        <Sensed k={u} id="s1" cx={540} cy={980}><Street f={f} /></Sensed>
        <POVFrame f={f} k={u} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><NightDefs /><MemDefs /></defs>
        {shot}
        {T1 > 0 && f < cE ? (
          <text x={540} y={330} textAnchor="middle" fontFamily={SERIF} fontSize={112} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke" transform={`translate(540 300) scale(${T1}) translate(-540 -300)`}>TOTAL DARKNESS.</text>
        ) : null}
        {T2 > 0 ? (
          <g transform={`translate(540 300) scale(${T2}) translate(-540 -300)`}>
            <text x={540} y={260} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={40} letterSpacing={8} fill="#cfefff">TOTAL DARKNESS.</text>
            <text x={540} y={380} textAnchor="middle" fontFamily={SERIF} fontSize={120} fill="#e8f8ff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">PERFECT VISION.</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {/* power-down flash on the cut */}
        {f >= cA && f < cA + 4 ? <rect width={1080} height={1920} fill="#000" /> : null}
      </svg>
    </AbsoluteFill>
  );
};
