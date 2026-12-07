// S1 — THE IMPOSSIBLE DISCOVERY (0:00–0:08). A tight close-up of the main character while an age counter
// races 25 → 26 → 27 → 30 → 40 → 60 → 80 → 100. Seasons, cities and clothes change behind and on him; his
// face never does. "BIOLOGICAL AGE: 25" stays fixed. Ends with a push toward his eyes.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Person, CAST } from "../doc/people";
import { ArchDefs, Sky, ModernSkyline } from "../doc/arch";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const AGES: [number, number][] = [[0, 25], [18, 26], [32, 27], [46, 30], [64, 40], [86, 60], [110, 80], [140, 100]];
const SEASONS = [
  { tone: "day" as const, tint: "#ffd0e0", p: "#ff9ec4", label: "SPRING", c: "#5a8a6a", c2: "#2a2e38" },
  { tone: "day" as const, tint: "#fff2b0", p: "#ffe08a", label: "SUMMER", c: "#e8e2d6", c2: "#4a6a8a" },
  { tone: "dusk" as const, tint: "#ffb070", p: "#e8803a", label: "AUTUMN", c: "#8a4a2a", c2: "#2a2e38" },
  { tone: "storm" as const, tint: "#dfe8f2", p: "#ffffff", label: "WINTER", c: "#2a3a5a", c2: "#1e2128" },
];

export const S1Forever: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cWrinkles = wcue(1, 1, "S1");
  const age = AGES.reduce((a, [t, v]) => (f >= t ? v : a), 25);
  const tick = AGES.find(([t]) => t === f) !== undefined || AGES.some(([t]) => f - t >= 0 && f - t < 4);
  const si = Math.min(SEASONS.length - 1, Math.floor(f / 34)) % SEASONS.length;
  const seasonAt = (k: number) => SEASONS[(Math.floor(f / 34) + k) % SEASONS.length];
  const se = seasonAt(0);
  const seedCity = 3 + Math.floor(f / 34);
  const push = eio(ramp(f, dur - 46, dur));
  const z = lerp(1.0, 1.06, f / dur) + push * 1.6;
  const s = 2600 / 790;
  const headY = 3080 - 690 * s;
  const fy = lerp(960, headY - 10, push);
  const r = rng(Math.floor(f / 34) + 1);
  const hook = pop(f - 6, 12), hookOut = 1 - ease(ramp(f, cWrinkles - 10, cWrinkles + 4));
  return (
    <AbsoluteFill style={{ background: "#0a0c10" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ArchDefs /></defs>
        <g transform={cam(z, 540, fy)}>
          {/* the world behind him changes every few beats */}
          <Sky tone={se.tone} />
          <ModernSkyline x={540} y={1500} s={1.3} lit={se.tone === "dusk" ? 0.6 : 0.15} seed={seedCity} haze={0.45} />
          <rect x={-600} y={1440} width={2300} height={1100} fill={se.label === "WINTER" ? "#e8eef4" : se.label === "AUTUMN" ? "#8a5a3a" : "#6a8a5a"} />
          <rect x={-600} y={-600} width={2300} height={3200} fill={se.tint} opacity={0.18} style={{ mixBlendMode: "multiply" }} />
          {/* falling petals / sun motes / leaves / snow */}
          {Array.from({ length: 50 }).map((_, i) => {
            const x0 = r() * 1300 - 100, sp = 2 + r() * 4, sz = 6 + r() * 12;
            const y = ((r() * 2000 + (f % 34) * sp * 6) % 2200) - 150;
            const x = x0 + Math.sin(f * 0.1 + i) * 30;
            return se.label === "SUMMER"
              ? <circle key={i} cx={x} cy={y} r={sz * 0.4} fill={se.p} opacity={0.5} />
              : <ellipse key={i} cx={x} cy={y} rx={sz} ry={sz * 0.55} fill={se.p} opacity={0.85} transform={`rotate(${f * 4 + i * 30} ${x} ${y})`} />;
          })}
          {/* him: the same face, new clothes every season */}
          <Person {...CAST.ageless} c={se.c} c2={se.c2} x={540} y={3080} h={2600} t={f} mood={f > 120 ? "neutral" : "smile"} facing={Math.sin(f * 0.05) * 0.15} />
        </g>
        {/* season tag */}
        <g opacity={0.9}>
          <rect x={60} y={1180} width={220} height={56} rx={28} fill="rgba(0,0,0,0.45)" />
          <text x={170} y={1218} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={6} fill="#fff">{se.label}</text>
        </g>
        {/* age counter */}
        <g transform={`translate(830 300) scale(${tick ? 1.12 : 1})`}>
          <rect x={-190} y={-150} width={380} height={300} rx={26} fill="rgba(6,10,18,0.72)" stroke="#7fe0ff" strokeWidth={3} />
          <text x={0} y={-90} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={28} letterSpacing={8} fill="#7fe0ff">CALENDAR AGE</text>
          <text x={0} y={40} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={150} fill="#fff">{age}</text>
          <text x={0} y={110} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={3} fill="#ffd98a">BIOLOGICAL AGE: 25</text>
        </g>
        {/* hook */}
        {hookOut > 0 ? (
          <g opacity={hookOut} transform={`translate(330 300) scale(${hook * 0.85})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontSize={128} fill="#fff" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">FOREVER</text>
            <text x={0} y={150} textAnchor="middle" fontFamily={SERIF} fontSize={170} fill="#ffd98a" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">25?</text>
          </g>
        ) : null}
        {/* season cut flashes */}
        {f % 34 < 3 && f > 3 ? <rect width={1080} height={1920} fill="#fff" opacity={0.25 * (1 - (f % 34) / 3)} /> : null}
        <FilmLook f={f} grain={0.05} />
        {f < 5 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 5} /> : null}
        {void si}{void clamp}
      </svg>
    </AbsoluteFill>
  );
};
