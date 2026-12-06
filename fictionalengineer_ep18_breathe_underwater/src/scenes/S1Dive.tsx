// S1 — THE IMPOSSIBLE EVOLUTION (0:00–0:09.5). A split-second aerial ocean, a dive through the surface,
// the explorer breathing underwater within the first second, "no tanks / no scuba gear" cards, and a
// close-up of the gills opening and closing.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { OceanDefs, Water, GodRays, Caustics, Bubbles, Snow, Swimmer, GillCloseUp, Coral, School, Rocks, SurfaceBelow, Kelp } from "../doc/ocean";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const Aerial: React.FC<{ f: number; z: number }> = ({ f, z }) => {
  const r = rng(3);
  return (
    <g transform={cam(z, 540, 960)}>
      <defs>
        <linearGradient id="aer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a5a8a" /><stop offset="1" stopColor="#0a3a6a" /></linearGradient>
        <radialGradient id="glint" cx="0.6" cy="0.3" r="0.4"><stop offset="0" stopColor="#fff6d8" stopOpacity={0.7} /><stop offset="1" stopColor="#fff6d8" stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-400} y={-400} width={1900} height={2800} fill="url(#aer)" />
      {Array.from({ length: 160 }).map((_, i) => {
        const x = r() * 1300 - 100, y = r() * 2100 - 100, w = 30 + r() * 80;
        return <path key={i} d={`M${x + Math.sin(f * 0.1 + i) * 8},${y} q${w / 2},-10 ${w},0`} stroke="#cfefff" strokeWidth={3} fill="none" opacity={0.25 + r() * 0.35} />;
      })}
      <rect x={-400} y={-400} width={1900} height={2800} fill="url(#glint)" />
    </g>
  );
};

export const S1Dive: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cNo = wcue(1, 0, "S1");
  const cScuba = wcue(1, 3, "S1");
  const cJust = wcue(2, 0, "S1");
  const DIVE = 16;
  const under = f >= DIVE;
  const breathe = 0.5 + 0.5 * Math.sin(f * 0.16);
  const closeK = eio(ramp(f, cJust - 12, cJust + 10));
  const swimX = lerp(300, 620, f / dur), swimY = 1000 + Math.sin(f * 0.05) * 30;
  const z = lerp(1.0, 1.12, f / dur);
  const hookK = pop(f - 4, 12), hookOut = 1 - ease(ramp(f, cJust - 14, cJust));
  return (
    <AbsoluteFill style={{ background: "#02101f" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><OceanDefs d={0.22} /></defs>
        {!under ? <Aerial f={f} z={lerp(1, 2.6, ease(f / DIVE))} /> : (
          <g>
            <g transform={cam(z, 540, 960)}>
              <Water />
              <SurfaceBelow f={f} y={lerp(-120, 60, ramp(f, DIVE, DIVE + 20))} />
              <GodRays f={f} x0={-100} />
              <Rocks y={1820} seed={5} c="#164050" />
              <Kelp x={90} y={1820} h={900} f={f} seed={2} />
              <Kelp x={180} y={1840} h={700} f={f} seed={5} c="#2f6a3a" />
              <Coral x={850} y={1790} s={1.1} f={f} seed={7} />
              <Coral x={560} y={1850} s={0.8} f={f} seed={9} />
              <School f={f} cx={760} cy={560} n={26} r={200} seed={4} />
              <Swimmer x={swimX} y={swimY} h={720} f={f} pitch={-6} />
              <Caustics f={f} y={1500} h={420} k={0.2} />
            </g>
            <Snow f={f} n={70} />
            {/* the dive: a burst of bubbles right after we break the surface */}
            {f < DIVE + 30 ? <Bubbles f={f + 40} x={540} y={1500} n={60} spread={900} rise={1600} size={1.6} seed={11} op={1 - ramp(f, DIVE, DIVE + 30)} /> : null}
          </g>
        )}
        {/* NO TANKS / NO SCUBA cards */}
        {[{ t: cNo, label: "OXYGEN TANK", x: 300 }, { t: cScuba, label: "SCUBA GEAR", x: 780 }].map(({ t, label, x }) => {
          if (f < t - 2 || f > cJust + 6) return null;
          const k = pop(f - t + 2, 12), cross = ease(ramp(f, t + 8, t + 18));
          return (
            <g key={label} transform={`translate(${x} 640) scale(${k})`} opacity={1 - ramp(f, cJust - 6, cJust + 6)}>
              <rect x={-200} y={-170} width={400} height={330} rx={26} fill="rgba(2,20,40,0.7)" stroke="#7fe8ff" strokeWidth={4} />
              {label === "OXYGEN TANK" ? <g>
                <rect x={-46} y={-130} width={92} height={200} rx={40} fill="#e8a23a" /><rect x={-16} y={-158} width={32} height={30} rx={6} fill="#8a8a8a" />
              </g> : <g>
                <rect x={-110} y={-90} width={220} height={110} rx={40} fill="#2a2e38" /><rect x={-90} y={-74} width={80} height={78} rx={20} fill="#8fd8f0" /><rect x={10} y={-74} width={80} height={78} rx={20} fill="#8fd8f0" />
                <path d="M110,-40 q50,0 50,-80" stroke="#e8a23a" strokeWidth={18} fill="none" strokeLinecap="round" />
              </g>}
              <text x={0} y={130} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={34} letterSpacing={3} fill="#fff">{label}</text>
              <path d={`M-150,-130 L${-150 + 300 * cross},${-130 + 220 * cross}`} stroke="#ff4a5a" strokeWidth={18} strokeLinecap="round" />
              <path d={`M150,-130 L${150 - 300 * cross},${-130 + 220 * cross}`} stroke="#ff4a5a" strokeWidth={18} strokeLinecap="round" />
            </g>
          );
        })}
        {/* close-up of the gills breathing */}
        {closeK > 0 ? (
          <g opacity={closeK}>
            <rect width={1080} height={1920} fill="url(#o-water)" />
            <GodRays f={f} k={0.7} />
            <GillCloseUp x={470} y={860} s={1.6} open={breathe} />
            <Bubbles f={f} x={880} y={700} n={10} spread={40} rise={700} seed={21} />
            <Bubbles f={f} x={480} y={1020} n={8} spread={60} rise={700} seed={22} size={0.7} />
            <Caustics f={f} k={0.12} />
            <Snow f={f} n={50} />
            <g transform="translate(90 1140)" opacity={ease(ramp(f, cJust + 8, cJust + 20))}>
              <path d="M0,0 L230,-150" stroke="#7fe8ff" strokeWidth={4} />
              <circle cx={230} cy={-150} r={10} fill="#7fe8ff" />
              <text x={0} y={50} fontFamily={SANS} fontWeight={800} fontSize={34} letterSpacing={4} fill="#7fe8ff">EVOLVED GILLS</text>
            </g>
          </g>
        ) : null}
        {/* hook */}
        {hookOut > 0 ? (
          <g opacity={hookOut} transform={`translate(540 230) scale(${hookK})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={58} letterSpacing={6} fill="#7fe8ff" stroke="#00121f" strokeOpacity={0.7} strokeWidth={8} paintOrder="stroke">HUMANS:</text>
            <text x={0} y={110} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#fff" stroke="#00121f" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">THE NEW OCEAN</text>
            <text x={0} y={220} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#fff" stroke="#00121f" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">EXPLORERS?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {f >= DIVE && f < DIVE + 6 ? <rect width={1080} height={1920} fill="#fff" opacity={0.8 * (1 - (f - DIVE) / 6)} /> : null}
        {void clamp}
      </svg>
    </AbsoluteFill>
  );
};
