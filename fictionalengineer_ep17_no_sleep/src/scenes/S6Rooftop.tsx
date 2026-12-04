// S6 — FINAL TWIST (1:07–1:18). The hero on a rooftop above a city whose windows never go dark;
// the camera pulls back to a wide aerial; freeze; "WOULD YOU GIVE UP SLEEP FOREVER?"; end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, cam, ramp, Dust } from "../doc/kit";
import { ArchDefs, ModernSkyline } from "../doc/arch";
import { Person, CAST } from "../doc/people";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, eout, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

export const S6Rooftop: React.FC<{ dur: number }> = ({ dur }) => {
  const f0 = useCurrentFrame();
  const cBut = wcue(15, 0, "S6");
  const cOff = wcue(15, 13, "S6");                 // "off?"
  const FREEZE = cOff + 14;
  const f = Math.min(f0, FREEZE);                  // freeze frame
  const END0 = FREEZE + 40;
  const pull = eio(ramp(f, 0, FREEZE));
  const z = lerp(1.55, 0.72, pull);
  const fy = lerp(1050, 1150, pull);
  const r = rng(5);
  const qk = pop(f0 - FREEZE, 12);
  const endK = ease(ramp(f0, END0, END0 + 16));
  return (
    <AbsoluteFill style={{ background: "#03050b" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <DocDefs /><ArchDefs />
          <linearGradient id="s6sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050f" /><stop offset="0.6" stopColor="#12204a" /><stop offset="1" stopColor="#3a2a5a" /></linearGradient>
          <radialGradient id="s6glow" cx="0.5" cy="1" r="0.8"><stop offset="0" stopColor="#ffb86a" stopOpacity={0.45} /><stop offset="1" stopColor="#ffb86a" stopOpacity={0} /></radialGradient>
        </defs>
        <g filter={f0 >= FREEZE ? "url(#d-mono)" : undefined}>
          <g transform={cam(z, 540, fy)}>
            <rect x={-1400} y={-1600} width={3900} height={4400} fill="url(#s6sky)" />
            {Array.from({ length: 140 }).map((_, i) => <circle key={i} cx={-1300 + r() * 3700} cy={-1500 + r() * 1900} r={1 + r() * 2} fill="#fff" opacity={0.2 + r() * 0.5} />)}
            <ellipse cx={540} cy={1500} rx={2200} ry={700} fill="url(#s6glow)" />
            {/* three layers of city, all lit */}
            <ModernSkyline x={-500} y={1350} s={1.1} lit={1} seed={21} haze={0.45} />
            <ModernSkyline x={1500} y={1350} s={1.1} lit={1} seed={22} haze={0.45} />
            <ModernSkyline x={540} y={1450} s={1.35} lit={1} seed={23} haze={0.25} />
            <ModernSkyline x={-700} y={1600} s={1.5} lit={1} seed={24} haze={0.1} />
            <ModernSkyline x={1750} y={1600} s={1.5} lit={1} seed={25} haze={0.1} />
            {/* night grade over the towers + thousands of lit windows */}
            <rect x={-1400} y={-200} width={3900} height={1860} fill="#081030" opacity={0.62} />
            {Array.from({ length: 1300 }).map((_, i) => {
              const x = -1300 + r() * 3700, y = 660 + r() * 960;
              const warm = r() < 0.7;
              return <rect key={`w${i}`} x={x} y={y} width={9 + r() * 6} height={12 + r() * 6} fill={warm ? "#ffd98a" : "#bfe8ff"} opacity={0.45 + r() * 0.55} />;
            })}
            {/* streams of traffic light far below */}
            {Array.from({ length: 16 }).map((_, i) => (
              <rect key={i} x={((f * (10 + (i % 5) * 4) + i * 260) % 3600) - 1300} y={1620 + (i % 4) * 26} width={180} height={5} fill={i % 2 ? "#ff6a5a" : "#fff0c0"} opacity={0.7} />
            ))}
            {/* rooftop */}
            <rect x={-1400} y={1640} width={3900} height={900} fill="#15171d" />
            <rect x={-1400} y={1630} width={3900} height={18} fill="#2a2e38" />
            {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={-1300 + i * 130} y={1520} width={10} height={115} fill="#2a2e38" />)}
            <rect x={-1400} y={1515} width={3900} height={12} fill="#2a2e38" />
            {/* the hero, seen from behind-ish, looking out */}
            <Person {...CAST.hero} x={540} y={1700} h={520} facing={0.6} aL={10} aR={14} t={f} mood="neutral" />
          </g>
        </g>
        <Dust f={f} n={30} op={0.25} />
        {/* the question */}
        {f0 >= FREEZE ? (
          <g opacity={1 - endK}>
            <rect width={1080} height={1920} fill="#000" opacity={0.35} />
            <g transform={`translate(540 520) scale(${qk})`}>
              {["WOULD YOU", "GIVE UP SLEEP", "FOREVER?"].map((l, i) => (
                <text key={i} x={0} y={i * 130} textAnchor="middle" fontFamily={SERIF} fontSize={i === 2 ? 140 : 112} fill={i === 2 ? "#7fe0ff" : "#fff"} stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">{l}</text>
              ))}
            </g>
          </g>
        ) : null}
        {/* end card */}
        {endK > 0 ? (
          <g opacity={endK}>
            <rect width={1080} height={1920} fill="#070a12" />
            <rect width={1080} height={1920} fill="url(#d-vig)" />
            <text x={540} y={560} textAnchor="middle" fontFamily={SERIF} fontSize={72} fill="#fff">Would you choose to</text>
            <text x={540} y={650} textAnchor="middle" fontFamily={SERIF} fontSize={72} fill="#fff">never sleep again?</text>
            <text x={540} y={730} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={8} fill="#7fe0ff">TELL US IN THE COMMENTS</text>
            {(() => {
              const k = eout(clamp((f0 - END0 - 10) / 18));
              return <text x={540} y={1000} textAnchor="middle" fontFamily="Lilita One" fontSize={118} opacity={k} transform={`translate(0 ${(1 - k) * 30})`} stroke="#070a12" strokeWidth={10} paintOrder="stroke">
                <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>;
            })()}
            <rect x={190} y={1045} width={700 * ease(ramp(f0, END0 + 26, END0 + 44))} height={4} fill="#3fe0ff" />
            <text x={540} y={1110} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={4} fill="#fff" opacity={ease(ramp(f0, END0 + 30, END0 + 46))}>QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
            <text x={540} y={1180} textAnchor="middle" fontFamily={SANS} fontWeight={500} fontSize={24} letterSpacing={2} fill="#9fb0c8" opacity={ease(ramp(f0, END0 + 40, END0 + 56))}>A fictional thought experiment. Real humans need sleep.</text>
          </g>
        ) : null}
        <FilmLook f={f0} grain={0.06} />
        {f0 >= FREEZE && f0 < FREEZE + 4 ? <rect width={1080} height={1920} fill="#fff" opacity={0.6 * (1 - (f0 - FREEZE) / 4)} /> : null}
        {f0 < 6 ? <rect width={1080} height={1920} fill="#fff" opacity={0.5 * (1 - f0 / 6)} /> : null}
        {void cBut}
      </svg>
    </AbsoluteFill>
  );
};
