// S3 — THE WORLD NEVER SWITCHES OFF. Neon street at night full of people → a restaurant crowded at
// midnight → a full cinema → a stadium match at 2 AM → the metro running all night → a world map of
// time zones where every region is awake → a clock at 12:00 AM whose sky turns into bright afternoon.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { ArchDefs, ModernSkyline } from "../doc/arch";
import { Person, CAST, Crowd } from "../doc/people";
import { WorldMap } from "../doc/map";
import { LapseSky, Clock, Digital, NeonSign, NightBlock, Trails, Glow, Headline, RestaurantBG, Table, Cinema, Stadium, Metro, NEON } from "../doc/x_s23";
import { clamp, ease, eio, lerp, rng } from "../kit/common";
import { SANS, MONO } from "../doc/palette";
import { wcue } from "../timing";

const vis = (f: number, a: number, b: number, fade = 6) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

export const S3City: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cRest = wcue(5, 1, "S3"), cEnt = wcue(5, 2, "S3"), cTrans = wcue(5, 4, "S3"), cAny = wcue(5, 8, "S3"), cMid = wcue(6, 0, "S3"), cAft = wcue(6, 5, "S3");
  const A1 = cRest - 4, B1 = cEnt, C1 = cEnt + 16, D1 = cTrans, E1 = cAny - 2, F1 = cMid;
  const H = CAST.hero;
  const zones = [["LOS ANGELES", 16 * 60], ["NEW YORK", 19 * 60], ["LONDON", 0], ["NAIROBI", 3 * 60], ["MUMBAI", 5 * 60 + 30], ["TOKYO", 9 * 60]] as const;
  return (
    <AbsoluteFill style={{ background: "#05070c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ArchDefs /></defs>

        {/* A — neon street, midnight, crowded */}
        {f < A1 + 6 ? <g opacity={vis(f, -10, A1)}>
          <g transform={cam(lerp(1.0, 1.1, f / A1), lerp(500, 580, f / A1), 1000)}>
            <LapseSky id="s3skyA" x={-200} y={-200} w={1480} h={1400} t={1} />
            <g transform="translate(540 820) scale(0.7)"><ModernSkyline x={0} y={0} lit={1} seed={21} /></g>
            <NightBlock x={-120} y={1320} w={460} h={1000} c="#1a1424" seed={5} />
            <NightBlock x={760} y={1320} w={460} h={1100} c="#141a28" seed={6} />
            <NeonSign x={120} y={640} text="NOODLE 24" c={NEON.pink} f={f} flick={1} />
            <NeonSign x={960} y={560} text="ALWAYS OPEN" c={NEON.cyan} f={f} s={0.85} />
            <NeonSign x={150} y={900} text="GYM" c={NEON.lime} f={f} s={0.8} />
            <NeonSign x={940} y={860} text="CINEMA" c={NEON.amber} f={f} s={0.85} flick={2} />
            <rect x={-200} y={1320} width={1480} height={700} fill="#14121c" />
            <Glow id="s3pA" x={540} y={1360} rx={800} ry={300} c={NEON.pink} op={0.22} />
            <Glow id="s3pB" x={980} y={1360} rx={400} ry={200} c={NEON.cyan} op={0.2} />
            <Crowd x={-160} y={1500} w={1400} n={30} rows={3} h={360} f={f} walk modern seed={8} haze="#120c1a" />
            <Person {...H} x={540} y={1760} h={760} facing={0.2} walk={f * 0.3} t={f} mood="smile" />
          </g>
          <Digital x={540} y={620} mins={0} s={0.9} c={NEON.pink} />
        </g> : null}

        {/* B — a restaurant, packed at midnight */}
        {f > A1 - 6 && f < B1 + 6 ? <g opacity={vis(f, A1, B1)}>
          <g transform={cam(lerp(1.0, 1.08, ramp(f, A1, B1)), 540, 1100)}>
            <RestaurantBG f={f} />
            {[[220, 1240, 0], [820, 1240, 1], [540, 1520, 2]].map(([x, y, i]) => <g key={i}>
              <Person outfit="modern" c={["#8a2a3a", "#2f3f6a", "#e8e2d6"][i]} c2="#2b3a55" skin={["#7a4e30", "#e8c4a4", "#a87650"][i]} x={x - 170} y={y + 260} h={560} facing={0.6} aR={60} eR={60} t={f + i * 7} talk={i === 1} mood="smile" />
              <Person outfit={i ? "sari" : "suitM"} c={["#3a3a3a", "#c98a2a", "#4a7a6a"][i]} c2="#d98a2a" skin={["#9a6a46", "#6a4228", "#8a5a3a"][i]} x={x + 170} y={y + 260} h={560} flip facing={0.6} aR={40} t={f + i * 5} talk={i !== 1} mood="smile" />
              <Table x={x} y={y + 40} s={1} />
            </g>)}
          </g>
          <Clock x={880} y={470} r={90} mins={0} label="12:00 AM" />
        </g> : null}

        {/* C — the cinema is full */}
        {f > B1 - 6 && f < C1 + 6 ? <g opacity={vis(f, B1, C1, 4)}>
          <g transform={cam(lerp(1.0, 1.05, ramp(f, B1, C1)), 540, 960)}><Cinema f={f} /></g>
          <text x={540} y={210} textAnchor="middle" fontFamily={MONO} fontSize={40} fill={NEON.amber}>SCREENING · 1:15 AM</text>
        </g> : null}

        {/* C2 — a stadium match at 2 AM */}
        {f > C1 - 4 && f < D1 + 6 ? <g opacity={vis(f, C1, D1, 4)}>
          <g transform={cam(lerp(1.08, 1.0, ramp(f, C1, D1)), 540, 960)}><Stadium f={f} mins={2 * 60 + Math.floor(ramp(f, C1, D1) * 3)} /></g>
        </g> : null}

        {/* D — the metro runs all night */}
        {f > D1 - 6 && f < E1 + 6 ? <g opacity={vis(f, D1, E1)}>
          <g transform={cam(1.0, 540, 960)}>
            <LapseSky id="s3skyD" t={1} />
            <g transform="translate(540 1020) scale(0.8)"><ModernSkyline x={0} y={0} lit={1} seed={31} /></g>
            <rect x={0} y={1020} width={1080} height={900} fill="#0c0f18" />
            <rect x={0} y={1080} width={1080} height={40} fill="#3a404c" />
            {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={60 + i * 200} y={1120} width={40} height={500} fill="#2a2e36" />)}
            <Metro x={lerp(1200, -1700, ramp(f, D1, E1 + 6))} y={1080} s={1} />
            <Trails y={1700} f={f} n={12} />
          </g>
          <Digital x={540} y={560} mins={3 * 60 + 10} s={0.9} />
          <text x={540} y={680} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={32} letterSpacing={8} fill="#fff">LINE 4 · EVERY 3 MIN · ALL NIGHT</text>
        </g> : null}

        {/* E — every time zone awake */}
        {f > E1 - 6 && f < F1 + 6 ? <g opacity={vis(f, E1, F1)}>
          <rect width={1080} height={1920} fill="#060a14" />
          <g transform={cam(lerp(1.0, 1.08, ramp(f, E1, F1)), 540, 960)}>
            <WorldMap x={540} y={960} s={0.78} f={f} style="night" labels={false} id="s3w" />
            {Array.from({ length: 70 }).map((_, i) => { const r = rng(i * 3 + 1); return <circle key={i} cx={60 + r() * 960} cy={620 + r() * 640} r={3 + r() * 4} fill="#ffd58a" opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.2 + i))} />; })}
          </g>
          {zones.map(([n, m], i) => {
            const x = 190 + (i % 3) * 350, y = i < 3 ? 470 : 1620;
            return <g key={n} opacity={ease(ramp(f, E1 + i * 2, E1 + i * 2 + 8))}>
              <text x={x} y={y - 60} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={4} fill={NEON.cyan}>{n}</text>
              <Clock x={x} y={y + 20} r={56} mins={m + f * 0.5} />
              <text x={x} y={y + 120} textAnchor="middle" fontFamily={MONO} fontSize={24} fill="#fff">AWAKE</text>
            </g>;
          })}
        </g> : null}

        {/* F — midnight becomes just another afternoon */}
        {f > F1 - 6 ? <g opacity={vis(f, F1, dur + 20)}>
          <LapseSky id="s3skyF" t={lerp(1, 0, eio(ramp(f, cAft - 30, cAft + 10)))} />
          <g transform="translate(540 1500) scale(1.0)"><ModernSkyline x={0} y={0} lit={1 - ramp(f, cAft - 30, cAft + 10)} seed={41} /></g>
          <rect x={0} y={1500} width={1080} height={420} fill="#0c0f18" />
          <Clock x={540} y={850} r={260} mins={0 + ramp(f, F1, dur) * 3} />
          <text x={540} y={1240} textAnchor="middle" fontFamily={MONO} fontSize={80} fill="#fff" stroke="#000" strokeWidth={8} paintOrder="stroke">12:00 AM</text>
          <text x={540} y={1320} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={8} fill={NEON.amber} opacity={ease(ramp(f, cAft - 6, cAft + 8))}>FEELS LIKE 3 PM</text>
        </g> : null}

        <Headline text={"THE WORLD\nNEVER SLEEPS!"} k={ease(ramp(f, 8, 20)) * (1 - ease(ramp(f, A1 - 8, A1)))} y={280} size={96} />
        <Dust f={f} n={20} op={0.25} />
        <FilmLook f={f} grain={0.06} />
      </svg>
    </AbsoluteFill>
  );
};
