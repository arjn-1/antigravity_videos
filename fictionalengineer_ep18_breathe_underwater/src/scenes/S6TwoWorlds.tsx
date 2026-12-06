// S6 — TWO WORLDS, ONE HUMANITY (1:07–1:18). Split frame: a coastal city at sunset above the waterline,
// a glowing underwater settlement below; the explorer rises, breaks the surface with a splash and looks
// back; wide sunset; "WOULD YOU LIVE UNDERWATER?"; FictionalEngineer end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { OceanDefs, GodRays, Bubbles, Snow, Swimmer, Kelp, Coral, Rocks, School } from "../doc/ocean";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { ModernSkyline } from "../doc/arch";
import { Person, CAST } from "../doc/people";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, eout, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const WL = 860; // waterline (world y)

const Dome: React.FC<{ x: number; y: number; r: number; f: number; seed?: number }> = ({ x, y, r, f, seed = 1 }) => {
  const rr = rng(seed);
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r * 1.25} ry={r * 0.32} fill="#4af0ff" opacity={0.18} />
      <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y} Z`} fill="#7ff4ff" opacity={0.18} />
      {[-0.6, -0.2, 0.2, 0.6].map((k, i) => <path key={i} d={`M${x + k * r},${y} Q${x + k * r * 0.6},${y - r * 0.95} ${x},${y - r}`} stroke="#bffaff" strokeWidth={3} fill="none" opacity={0.5} />)}
      <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y}`} stroke="#bffaff" strokeWidth={5} fill="none" opacity={0.8} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={x - r * 0.7 + rr() * r * 1.4} y={y - r * 0.15 - rr() * r * 0.5} width={14} height={18} fill="#fff6c8" opacity={0.6 + 0.4 * Math.sin(f * 0.05 + i)} />)}
    </g>
  );
};

export const S6TwoWorlds: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c14 = wcue(14, 0, "S6");
  const cOcean = wcue(14, 12, "S6");
  const SURF = c14 - 6;                         // he breaks the surface
  const END0 = Math.min(dur - 100, cOcean + 34);
  const rise = eio(ramp(f, 0, SURF));
  const sy = lerp(1650, WL + 40, rise);
  const surfaced = f >= SURF;
  const pull = eio(ramp(f, SURF + 10, END0));
  const z = lerp(1.0, 0.78, pull);
  const r = rng(8);
  const splash = f - SURF;
  const qk = pop(f - (cOcean - 10), 12);
  const endK = ease(ramp(f, END0, END0 + 16));
  return (
    <AbsoluteFill style={{ background: "#02101f" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <DocDefs /><OceanDefs d={0.35} />
          <linearGradient id="s6sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2a6a" /><stop offset="0.55" stopColor="#e8705a" /><stop offset="1" stopColor="#ffc86a" /></linearGradient>
          <linearGradient id="s6sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2fa8c8" /><stop offset="0.5" stopColor="#0a4a7a" /><stop offset="1" stopColor="#031a33" /></linearGradient>
          <radialGradient id="s6city" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#4af0ff" stopOpacity={0.55} /><stop offset="1" stopColor="#4af0ff" stopOpacity={0} /></radialGradient>
        </defs>
        <g transform={cam(z, 540, 960)}>
          {/* ABOVE: sunset over a coastal city */}
          <rect x={-800} y={-900} width={2700} height={WL + 900} fill="url(#s6sun)" />
          <circle cx={760} cy={WL - 150} r={110} fill="#fff0b0" opacity={0.95} />
          <ModernSkyline x={180} y={WL} s={0.7} lit={0.5} seed={31} haze={0.35} />
          <ModernSkyline x={-450} y={WL} s={0.6} lit={0.5} seed={32} haze={0.5} />
          <ModernSkyline x={1350} y={WL} s={0.55} lit={0.5} seed={33} haze={0.55} />
          <rect x={-800} y={-900} width={2700} height={WL + 900} fill="#ff8a5a" opacity={0.28} style={{ mixBlendMode: "multiply" }} />
          <rect x={-800} y={WL - 420} width={2700} height={420} fill="#ffb070" opacity={0.18} style={{ mixBlendMode: "screen" }} />
          {/* BELOW: the underwater settlement */}
          <rect x={-800} y={WL} width={2700} height={2400} fill="url(#s6sea)" />
          {/* sun glitter on the surface */}
          {Array.from({ length: 40 }).map((_, i) => <rect key={i} x={560 + (r() - 0.5) * 600 + Math.sin(f * 0.1 + i) * 10} y={WL + 4 + r() * 60} width={30 + r() * 60} height={4} fill="#fff2c0" opacity={0.5 + 0.5 * Math.sin(f * 0.2 + i)} />)}
          <GodRays f={f} k={0.5} x0={-300} />
          <ellipse cx={540} cy={1760} rx={900} ry={260} fill="url(#s6city)" />
          <Rocks y={1880} c="#0b2f40" seed={9} amp={90} />
          <Dome x={250} y={1820} r={190} f={f} seed={1} />
          <Dome x={700} y={1840} r={260} f={f} seed={2} />
          <Dome x={1080} y={1810} r={170} f={f} seed={3} />
          <Dome x={-120} y={1830} r={160} f={f} seed={4} />
          <path d="M400,1790 Q550,1740 470,1800 M860,1800 Q960,1750 940,1790" stroke="#bffaff" strokeWidth={22} fill="none" opacity={0.35} />
          <Kelp x={40} y={1880} h={500} f={f} seed={3} />
          <Coral x={940} y={1890} s={0.7} f={f} seed={12} />
          <School f={f} cx={300} cy={1350} n={18} r={160} seed={8} s={0.45} />
          {/* the explorer rising, then breaking the surface */}
          {!surfaced ? <Swimmer x={560} y={sy} h={560} f={f} pitch={-82 + 30 * (1 - rise)} /> : (
            <g>
              <clipPath id="s6above"><rect x={-800} y={-900} width={2700} height={WL + 900 + 6} /></clipPath>
              <g clipPath="url(#s6above)">
                <Person {...CAST.explorer} x={560} y={WL + 330} h={560} gills={0.1} facing={lerp(0, -0.8, ramp(f, SURF + 20, SURF + 50))} mood="smile" aL={20} aR={20} eL={30} eR={30} t={f} />
              </g>
              <g opacity={0.55}><Person {...CAST.explorer} x={560} y={WL + 330} h={560} gills={0.1} facing={-0.8} aL={20} aR={20} /></g>
              <rect x={-800} y={WL} width={2700} height={400} fill="#2fa8c8" opacity={0.25} />
            </g>
          )}
          {/* splash */}
          {splash >= 0 && splash < 30 ? Array.from({ length: 26 }).map((_, i) => {
            const a = -Math.PI / 2 + (i / 25 - 0.5) * 2.4, sp = 6 + (i % 5) * 3;
            const t = splash;
            return <circle key={i} cx={560 + Math.cos(a) * sp * t} cy={WL + Math.sin(a) * sp * t + 0.5 * 0.9 * t * t} r={6 + (i % 3) * 3} fill="#e8fbff" opacity={1 - t / 30} />;
          }) : null}
          {surfaced ? <ellipse cx={560} cy={WL + 6} rx={120 + Math.min(splash, 40) * 6} ry={14 + Math.min(splash, 40) * 0.6} fill="none" stroke="#e8fbff" strokeWidth={5} opacity={Math.max(0, 1 - splash / 50)} /> : null}
          <path d={`M-800,${WL} ${Array.from({ length: 30 }).map((_, i) => `Q${-800 + i * 90 + 45},${WL + Math.sin(f * 0.12 + i) * 8} ${-800 + (i + 1) * 90},${WL}`).join(" ")}`} stroke="#e8fbff" strokeWidth={4} fill="none" opacity={0.8} />
        </g>
        <Snow f={f} n={40} op={0.3} />
        {!surfaced ? <Bubbles f={f} x={560} y={sy - 40} n={10} spread={40} rise={500} seed={41} /> : null}
        {/* split labels */}
        <g opacity={1 - ramp(f, SURF - 10, SURF + 10)}>
          <text x={60} y={WL - 30} fontFamily={SANS} fontWeight={800} fontSize={34} letterSpacing={6} fill="#fff" stroke="#000" strokeOpacity={0.4} strokeWidth={5} paintOrder="stroke">LAND</text>
          <text x={60} y={WL + 70} fontFamily={SANS} fontWeight={800} fontSize={34} letterSpacing={6} fill="#7fe8ff" stroke="#000" strokeOpacity={0.4} strokeWidth={5} paintOrder="stroke">OCEAN</text>
        </g>
        {/* the question */}
        {qk > 0 ? (
          <g opacity={1 - endK} transform={`translate(540 250) scale(${qk})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontSize={116} fill="#fff" stroke="#001020" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">WOULD YOU LIVE</text>
            <text x={0} y={130} textAnchor="middle" fontFamily={SERIF} fontSize={130} fill="#7fe8ff" stroke="#001020" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">UNDERWATER?</text>
          </g>
        ) : null}
        {/* end card */}
        {endK > 0 ? (
          <g opacity={endK}>
            <rect width={1080} height={1920} fill="#031424" />
            <rect width={1080} height={1920} fill="url(#d-vig)" />
            <text x={540} y={600} textAnchor="middle" fontFamily={SERIF} fontSize={78} fill="#fff">Would you live</text>
            <text x={540} y={690} textAnchor="middle" fontFamily={SERIF} fontSize={78} fill="#7fe8ff">underwater?</text>
            <text x={540} y={770} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={8} fill="#fff">TELL US IN THE COMMENTS</text>
            {(() => {
              const k = eout(clamp((f - END0 - 10) / 18));
              return <text x={540} y={1020} textAnchor="middle" fontFamily="Lilita One" fontSize={118} opacity={k} transform={`translate(0 ${(1 - k) * 30})`} stroke="#031424" strokeWidth={10} paintOrder="stroke">
                <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>;
            })()}
            <rect x={190} y={1065} width={700 * ease(ramp(f, END0 + 26, END0 + 44))} height={4} fill="#3fe0ff" />
            <text x={540} y={1130} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={4} fill="#fff" opacity={ease(ramp(f, END0 + 30, END0 + 46))}>QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
            <text x={540} y={1200} textAnchor="middle" fontFamily={SANS} fontWeight={500} fontSize={24} letterSpacing={2} fill="#8fb8c8" opacity={ease(ramp(f, END0 + 40, END0 + 56))}>A fictional evolution thought experiment.</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {f < 6 ? <rect width={1080} height={1920} fill="#fff" opacity={0.4 * (1 - f / 6)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
