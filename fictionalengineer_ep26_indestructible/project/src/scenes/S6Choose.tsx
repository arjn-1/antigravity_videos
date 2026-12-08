// S6 — WOULD YOU BECOME INDESTRUCTIBLE? (1:08–1:22). She stands on a mountain top above a vast futuristic city as
// the camera circles; flash cuts of fire, impact, ice, deep ocean and being trapped; close-up of her face looking
// into the lens; the camera pulls away to reveal the whole landscape; question; end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ImpactDefs, Flames, Embers, DustBurst, Chunks, Concrete } from "../doc/impact";
import { ClimateDefs, Snowscape, Snow } from "../doc/climate";
import { OceanDefs, Water, GodRays, Bubbles, Swimmer } from "../doc/ocean";
import { NightDefs, NightCity } from "../doc/night";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.9} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". No real body is indestructible — and even an</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">unbreakable one could still be thrown, trapped, or run out of air.</text>
  </g>
);

/** Mountain summit above a city at dusk; orbit = horizontal parallax 0..1. */
const Summit: React.FC<{ f: number; orbit: number }> = ({ f, orbit }) => (
  <g>
    <defs>
      <linearGradient id="s6-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2450" /><stop offset="0.5" stopColor="#7a4a7a" /><stop offset="0.8" stopColor="#f2905a" /><stop offset="1" stopColor="#ffd28a" /></linearGradient>
    </defs>
    <rect x={-2000} y={-2000} width={5000} height={4400} fill="url(#s6-sky)" />
    <g transform={`translate(${-orbit * 300} 0)`}>
      <g opacity={0.95}><NightCity f={f} lights={0.75} baseY={1250} cars={false} /></g>
      <rect x={-2000} y={1250} width={5000} height={400} fill="#1a1a2a" opacity={0.5} />
    </g>
    {/* haze over the valley */}
    <rect x={-2000} y={1050} width={5000} height={300} fill="#f2a070" opacity={0.18} />
    {/* summit rock in the foreground (moves faster: parallax) */}
    <g transform={`translate(${-orbit * 900} 0)`}>
      <path d="M-1400,1900 L-600,1560 L-200,1640 L200,1530 L700,1600 L1100,1520 L1700,1660 L2600,1900 L2600,2600 L-1400,2600 Z" fill="#2a2420" />
      <path d="M-600,1560 L-200,1640 L200,1530 L700,1600 L1100,1520" stroke="#4a3e34" strokeWidth={8} fill="none" />
    </g>
  </g>
);

export const S6Choose: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cFlash = wcue(13, 2, "S6") - 2;        // "survive things…"
  const cFace = wcue(14, 0, "S6") - 4;
  const cPull = wcue(14, 11, "S6") - 4;        // "knowing the world around you…"
  const end = wcue(14, 19, "S6") + 24;
  const endK = ease(ramp(f, end, end + 14));
  const qK = pop(f - cPull - 6, 10);

  let shot: React.ReactNode;
  if (f < cFlash) {
    const u = ramp(f, 0, cFlash);
    shot = (
      <g transform={cam(lerp(1.3, 1.15, eio(u)), 540, 1300)}>
        <Summit f={f} orbit={eio(u) * 0.6} />
        <Person {...CAST.iron} x={540 - eio(u) * 0.6 * 900 * 0 + 0} y={1540} h={360} t={f} mood="neutral" />
      </g>
    );
  } else if (f < cFace) {
    const n = 5, seg = (cFace - cFlash) / n, i = Math.min(n - 1, Math.floor((f - cFlash) / seg)), lf = f - cFlash - i * seg;
    const P = (h = 900, y = 1500) => <Person {...CAST.iron} x={540} y={y} h={h} t={f} mood="neutral" />;
    const shots = [
      <g key="fire"><rect x={-500} y={-500} width={2100} height={2900} fill="#1a0a06" /><Flames f={f} x0={-200} x1={1280} y={1520} h={700} n={16} />{P()}<Flames f={f + 9} x0={-100} x1={1180} y={1560} h={380} n={10} seed={5} /><Embers f={f} /><rect x={-500} y={-500} width={2100} height={2900} fill="url(#i-firelight)" opacity={0.5} /></g>,
      <g key="impact"><rect x={-500} y={-500} width={2100} height={2900} fill="#4a463e" />{P()}<DustBurst x={600} y={1520} u={0.2 + lf / seg * 0.8} s={1.4} /><Chunks ox={640} oy={1300} t={10 + lf * 1.5} n={16} spread={1000} size={60} /></g>,
      <g key="ice"><Snowscape f={f} />{P()}<Snow f={f} storm={1} n={200} /></g>,
      <g key="ocean"><Water /><GodRays f={f} k={0.7} /><Swimmer x={540} y={1000} h={700} f={f} who={CAST.iron} /><Bubbles f={f} x={600} y={760} n={18} /></g>,
      <g key="trapped"><rect x={-500} y={-500} width={2100} height={2900} fill="#141210" /><g transform="rotate(-80 540 1250)">{P(700, 1500)}</g><Concrete x={-200} y={1050} w={700} h={260} seed={8} /><g transform="rotate(12 800 1150)"><Concrete x={480} y={1060} w={700} h={240} seed={11} /></g><Dust f={f} n={40} /></g>,
    ];
    shot = <g transform={cam(1.0 + (lf / seg) * 0.08, 540, 1100)}>{shots[i]}</g>;
  } else if (f < cPull) {
    const u = ramp(f, cFace, cPull);
    shot = (
      <g transform={cam(lerp(1.0, 1.1, eio(u)), 540, 900)}>
        <Summit f={f} orbit={0.6 + u * 0.2} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#1a1020" opacity={0.25} />
        <g transform="translate(540 3600)"><Person {...CAST.iron} x={0} y={0} h={3400} t={f} mood="neutral" /></g>
      </g>
    );
  } else {
    const u = ramp(f, cPull, dur);
    shot = (
      <g transform={cam(lerp(2.4, 0.75, eio(ramp(f, cPull, end))), 540, lerp(1400, 1150, eio(u)))}>
        <Summit f={f} orbit={0.8} />
        <Person {...CAST.iron} x={540} y={1548} h={140} t={f} mood="neutral" />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ImpactDefs /><ClimateDefs /><OceanDefs d={0.6} /><NightDefs /></defs>
        {shot}
        {qK > 0 ? (
          <g transform={`translate(540 280) scale(${qK}) translate(-540 -280)`} opacity={1 - endK}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={90} fill="#fff" stroke="#1a1020" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">WOULD YOU BECOME</text>
            <text x={540} y={350} textAnchor="middle" fontFamily={SERIF} fontSize={90} fill="#ffd23f" stroke="#1a1020" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">INDESTRUCTIBLE?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
