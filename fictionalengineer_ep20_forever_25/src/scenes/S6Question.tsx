// S6 — THE BIG QUESTION (1:05–1:18). A rooftop above a vast futuristic city at sunset; the camera arcs
// around him (parallax orbit); a timeline glows across the sky 25 → 100 → 200 → 500 YEARS; close-up of his
// unchanged face; he looks to the horizon; "WOULD YOU CHOOSE FOREVER 25?"; FictionalEngineer end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Person, CAST } from "../doc/people";
import { ArchDefs, ModernSkyline } from "../doc/arch";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, eout, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

export const S6Question: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c15 = wcue(15, 0, "S6");
  const cLove = wcue(14, 13, "S6");
  const END0 = Math.min(dur - 108, wcue(15, 8, "S6") + 22);
  const orbit = ramp(f, 0, c15);                         // camera arcs around him
  const closeK = eio(ramp(f, cLove - 30, cLove - 10)) * (1 - eio(ramp(f, c15 - 10, c15 + 12)));
  const wide = eio(ramp(f, c15 + 10, END0));
  const z = lerp(1.0, 0.78, wide) + closeK * 2.0;
  const s = 900 / 790, headY = 1720 - 690 * s;
  const fy = lerp(lerp(1150, 1100, wide), headY + 20, closeK);
  const fx = lerp(540, 540, closeK);
  const px = (k: number) => Math.sin(orbit * Math.PI - Math.PI / 2) * 240 * k;   // parallax offset per depth
  const r = rng(4);
  const nodes = [{ t: 10, l: "25 YEARS" }, { t: 45, l: "100 YEARS" }, { t: 80, l: "200 YEARS" }, { t: 115, l: "500 YEARS" }];
  const qk = pop(f - (c15 - 4), 12);
  const endK = ease(ramp(f, END0, END0 + 16));
  return (
    <AbsoluteFill style={{ background: "#0a0610" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <DocDefs /><ArchDefs />
          <linearGradient id="s6sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1440" /><stop offset="0.45" stopColor="#8a3a5a" /><stop offset="0.75" stopColor="#f0805a" /><stop offset="1" stopColor="#ffd08a" /></linearGradient>
          <radialGradient id="s6sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff2c0" /><stop offset="0.4" stopColor="#ffd08a" stopOpacity={0.8} /><stop offset="1" stopColor="#ffb070" stopOpacity={0} /></radialGradient>
          <linearGradient id="s6line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7fe0ff" /><stop offset="1" stopColor="#ffd98a" /></linearGradient>
        </defs>
        <g transform={cam(z, fx, fy)}>
          <rect x={-1400} y={-1500} width={3900} height={4400} fill="url(#s6sky)" />
          <circle cx={540 - px(0.1)} cy={1220} r={420} fill="url(#s6sun)" />
          {/* far, mid, near city layers move at different speeds = the orbit */}
          <g transform={`translate(${-px(0.25)} 0)`}><ModernSkyline x={-300} y={1560} s={0.9} lit={0.5} seed={51} haze={0.6} /><ModernSkyline x={1400} y={1560} s={0.9} lit={0.5} seed={52} haze={0.6} /></g>
          <g transform={`translate(${-px(0.55)} 0)`}><ModernSkyline x={540} y={1640} s={1.05} lit={0.6} seed={53} haze={0.35} /><ModernSkyline x={-900} y={1640} s={1.0} lit={0.6} seed={54} haze={0.35} /><ModernSkyline x={1900} y={1640} s={1.0} lit={0.6} seed={55} haze={0.35} /></g>
          <rect x={-1400} y={-200} width={3900} height={1900} fill="#ff8a5a" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
          {/* sky traffic lanes (believable, not fantastical) */}
          {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={((f * (6 + i) + i * 400) % 3200) - 1300 - px(0.4)} y={900 + i * 40} width={60} height={6} rx={3} fill={i % 2 ? "#fff2c0" : "#7fe0ff"} opacity={0.6} />)}
          {/* rooftop */}
          <g transform={`translate(${-px(1)} 0)`}>
            <rect x={-1400} y={1720} width={3900} height={900} fill="#1a1620" />
            <rect x={-1400} y={1600} width={3900} height={12} fill="#3a3040" />
            {Array.from({ length: 34 }).map((_, i) => <rect key={i} x={-1300 + i * 120} y={1600} width={10} height={120} fill="#3a3040" />)}
          </g>
          <Person {...CAST.ageless} c="#2a2a34" c2="#1e2128" x={540} y={1720} h={900} t={f} facing={lerp(-0.7, 0.7, orbit) * (1 - closeK)} mood="neutral" />
          {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={r() * 1080} cy={r() * 1100 - ((f * (0.3 + r())) % 300)} r={1.5 + r() * 2} fill="#fff6d8" opacity={0.35} />)}
        </g>
        {/* the timeline across the sky */}
        <g opacity={(1 - closeK) * (1 - endK)}>
          <path d={`M120,660 Q540,${560} 960,660`} stroke="url(#s6line)" strokeWidth={6} fill="none" strokeDasharray="1200" strokeDashoffset={1200 * (1 - ease(ramp(f, 6, 130)))} opacity={0.9} />
          {nodes.map((n, i) => {
            const k = pop(f - n.t, 12);
            const x = 120 + i * 280, y = 660 - Math.sin((i / 3) * Math.PI) * 75;
            return k > 0 ? <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
              <circle r={20} fill={i === 0 ? "#7fe0ff" : "#ffd98a"} />
              <circle r={36} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={3} />
              <text x={0} y={-56} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={2} fill="#fff" stroke="#000" strokeOpacity={0.4} strokeWidth={5} paintOrder="stroke">{n.l}</text>
            </g> : null;
          })}
        </g>
        {/* the question */}
        {qk > 0 ? (
          <g opacity={1 - endK} transform={`translate(540 230) scale(${qk})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill="#fff" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">WOULD YOU CHOOSE</text>
            <text x={0} y={140} textAnchor="middle" fontFamily={SERIF} fontSize={124} fill="#ffd98a" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">FOREVER 25?</text>
          </g>
        ) : null}
        {/* end card */}
        {endK > 0 ? (
          <g opacity={endK}>
            <rect width={1080} height={1920} fill="#0a0810" />
            <rect width={1080} height={1920} fill="url(#d-vig)" />
            <text x={540} y={600} textAnchor="middle" fontFamily={SERIF} fontSize={76} fill="#fff">Would you choose</text>
            <text x={540} y={690} textAnchor="middle" fontFamily={SERIF} fontSize={76} fill="#ffd98a">forever 25?</text>
            <text x={540} y={770} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={8} fill="#fff">TELL US IN THE COMMENTS</text>
            {(() => {
              const k = eout(clamp((f - END0 - 10) / 18));
              return <text x={540} y={1020} textAnchor="middle" fontFamily="Lilita One" fontSize={118} opacity={k} transform={`translate(0 ${(1 - k) * 30})`} stroke="#0a0810" strokeWidth={10} paintOrder="stroke">
                <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>;
            })()}
            <rect x={190} y={1065} width={700 * ease(ramp(f, END0 + 26, END0 + 44))} height={4} fill="#3fe0ff" />
            <text x={540} y={1130} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={4} fill="#fff" opacity={ease(ramp(f, END0 + 30, END0 + 46))}>QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
            <text x={540} y={1200} textAnchor="middle" fontFamily={SANS} fontWeight={500} fontSize={24} letterSpacing={2} fill="#a8a0b0" opacity={ease(ramp(f, END0 + 40, END0 + 56))}>A fictional thought experiment, not a real treatment.</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {f < 8 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 8} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
