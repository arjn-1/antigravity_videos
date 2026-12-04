// S2 — 24 HOURS OF PRODUCTIVITY. Day desk → time-lapse to night through the window → studying at
// 2 AM → treadmill → an office full at 3 AM → a factory running all night → pull-out of the city with
// a spinning 24-hour dial ("the entire world becomes a 24-hour machine").
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { ArchDefs, ModernSkyline } from "../doc/arch";
import { Person, CAST } from "../doc/people";
import { LapseSky, Digital, Clock, MonitorDesk, Treadmill, Factory, Dial24, NightBlock, Trails, Glow, Headline, NEON } from "../doc/x_s23";
import { clamp, ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";

const vis = (f: number, a: number, b: number, fade = 6) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

export const S2Work: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cStud = wcue(2, 1, "S2"), cWork = wcue(2, 5, "S2"), cFact = wcue(2, 11, "S2"), cThe = wcue(3, 0, "S2"), c24 = wcue(3, 5, "S2");
  const A1 = cStud, B1 = cStud + 28, B2 = cWork, C1 = cFact, D1 = cThe;
  const lapse = ease(ramp(f, 2, A1 + 4));
  const H = CAST.hero;
  return (
    <AbsoluteFill style={{ background: "#05070c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ArchDefs /><clipPath id="s2win"><rect x={90} y={420} width={900} height={620} rx={8} /></clipPath></defs>

        {/* A — at the desk; the window races from afternoon into night */}
        {f < A1 + 6 ? <g opacity={vis(f, -10, A1)}>
          <g transform={cam(lerp(1.0, 1.06, f / A1), 540, 960)}>
            <rect width={1080} height={1920} fill={lerp(0, 1, lapse) > 0.6 ? "#141824" : "#2e3240"} />
            <g clipPath="url(#s2win)">
              <LapseSky id="s2sky" x={90} y={420} w={900} h={620} t={lapse} />
              <g transform="translate(540 1040) scale(0.5)"><ModernSkyline x={0} y={0} lit={lapse} /></g>
            </g>
            <rect x={90} y={420} width={900} height={620} rx={8} fill="none" stroke="#d8d2c4" strokeWidth={18} />
            <rect x={530} y={420} width={20} height={620} fill="#d8d2c4" />
            <rect x={0} y={1180} width={1080} height={740} fill="#1c1f28" />
            <Glow id="s2lampA" x={760} y={1060} rx={500} c="#ffd58a" op={0.25 * lapse} />
            <Person {...H} x={330} y={1560} h={860} facing={0.6} aL={30} aR={55} eR={60} t={f} mood="smile" />
            <MonitorDesk x={720} y={1190} s={1.15} f={f} screen={lapse > 0.6 ? "#2f6f9a" : "#8ac4e0"} />
            <rect x={0} y={1200} width={1080} height={720} fill="#000" opacity={0.25 * lapse} />
          </g>
          <Digital x={810} y={330 + 280} mins={lerp(14 * 60, 26 * 60, lapse)} s={0.8} />
        </g> : null}

        {/* B — 2 AM, still studying */}
        {f > A1 - 6 && f < B1 + 6 ? <g opacity={vis(f, A1, B1)}>
          <g transform={cam(lerp(1.12, 1.2, ramp(f, A1, B1)), 540, 1100)}>
            <rect width={1080} height={1920} fill="#0d1018" />
            <Glow id="s2lampB" x={620} y={1100} rx={600} c="#ffcf7a" op={0.4} />
            <Person {...H} x={420} y={1600} h={880} facing={0.4} aL={40} aR={70} eR={70} t={f} />
            <rect x={150} y={1220} width={800} height={30} fill="#5a3a26" />
            <rect x={150} y={1250} width={800} height={700} fill="#3a2618" />
            {[0, 1, 2].map((i) => <rect key={i} x={240 + i * 30} y={1160 - i * 22} width={260} height={22} fill={["#8a2a3a", "#2f5a9a", "#d9a23a"][i]} />)}
            <path d="M560,1210 l170,-20 l20,30 l-170,20 Z" fill="#f4ecdc" />
            <rect x={820} y={1000} width={14} height={220} fill="#2a2a2a" />
            <path d="M760,1000 h130 l-30,-60 h-70 Z" fill="#2a2a2a" />
            <ellipse cx={827} cy={1005} rx={60} ry={12} fill="#fff2c8" />
          </g>
          <Clock x={830} y={560} r={110} mins={2 * 60 + ramp(f, A1, B1) * 20} label="2:00 AM" />
        </g> : null}

        {/* B2 — 2:40 AM, a run on the treadmill */}
        {f > B1 - 6 && f < B2 + 6 ? <g opacity={vis(f, B1, B2)}>
          <g transform={cam(1.05, 540, 1150)}>
            <rect width={1080} height={1920} fill="#0b0e16" />
            <rect x={80} y={500} width={920} height={560} fill="#060a18" />
            <g transform="translate(540 1060) scale(0.55)"><ModernSkyline x={0} y={0} lit={1} seed={4} /></g>
            <rect x={80} y={500} width={920} height={560} fill="none" stroke="#2a3040" strokeWidth={16} />
            <rect x={0} y={1300} width={1080} height={620} fill="#1a1e28" />
            <Glow id="s2tm" x={540} y={1250} rx={520} c={NEON.cyan} op={0.18} />
            <Treadmill x={540} y={1320} s={1.3} f={f} />
            <Person {...H} x={500} y={1264} h={760} facing={0.8} walk={f * 0.55} t={f} />
          </g>
          <Digital x={540} y={300} mins={2 * 60 + 40 + ramp(f, B1, B2) * 5} s={0.9} />
        </g> : null}

        {/* C — the office is full at 3 AM */}
        {f > B2 - 6 && f < C1 + 6 ? <g opacity={vis(f, B2, C1)}>
          <g transform={cam(lerp(1.0, 1.1, ramp(f, B2, C1)), lerp(480, 600, ramp(f, B2, C1)), 1100)}>
            <rect width={1080} height={1920} fill="#141a24" />
            <rect x={-200} y={380} width={1480} height={560} fill="#060a18" />
            <g transform="translate(540 940) scale(0.6)"><ModernSkyline x={0} y={0} lit={1} seed={7} /></g>
            {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-200 + i * 260} y={380} width={16} height={560} fill="#2a3040" />)}
            {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={-160 + i * 300} y={300} width={180} height={14} fill="#eaf4ff" opacity={0.9} />)}
            {/* back row of colleagues */}
            {[-120, 200, 520, 840, 1160].map((x, i) => <g key={i}>
              <Person outfit={i % 2 ? "suitM" : "modern"} c={["#8a2a3a", "#3a3a3a", "#e8e2d6", "#2f3f6a", "#6a4a8a"][i]} c2="#2b3a55" skin={["#7a4e30", "#e8c4a4", "#9a6a46", "#a87650", "#6a4228"][i]} hair={i === 2 ? "#6a4a2a" : "#1b1410"} head="none" x={x} y={1290} h={520} facing={0.2} aL={30} aR={40} eR={50} t={f + i * 9} />
              <MonitorDesk x={x + 40} y={1060} s={0.65} f={f + i * 13} seed={i + 3} screen={["#3fa0d0", "#4ac08a", "#d07a3f", "#3fa0d0", "#9a6ad0"][i]} />
            </g>)}
            <rect x={-200} y={1240} width={1480} height={700} fill="#1c222c" />
            {/* the hero, creating on a drawing tablet in the foreground */}
            <Person {...H} x={360} y={1880} h={900} facing={0.7} aL={20} aR={62} eR={70} t={f} mood="smile" />
            <rect x={160} y={1440} width={760} height={28} fill="#3a3f4a" />
            <rect x={160} y={1468} width={760} height={460} fill="#2a2e36" />
            <path d="M500,1438 l300,-24 l20,26 l-300,24 Z" fill="#1b1e24" />
            <path d="M520,1430 l260,-20 l10,14 l-260,20 Z" fill="#5ad0ff" opacity={0.8} />
            <Glow id="s2tab" x={650} y={1420} rx={260} ry={120} c="#5ad0ff" op={0.3} />
          </g>
          <Clock x={540} y={560} r={110} mins={3 * 60 + ramp(f, B2, C1) * 10} label="3:00 AM" />
        </g> : null}

        {/* D — the factory never stops */}
        {f > C1 - 6 && f < D1 + 6 ? <g opacity={vis(f, C1, D1)}>
          <g transform={cam(lerp(1.15, 1.0, eio(ramp(f, C1, D1))), 540, 1000)}><Factory f={f} y={1300} /></g>
          <Digital x={540} y={480} mins={3 * 60 + 30 + ramp(f, C1, D1) * 15} s={0.9} c={NEON.amber} />
          <text x={540} y={600} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={32} letterSpacing={8} fill={NEON.amber}>NIGHT SHIFT · 100% CAPACITY</text>
        </g> : null}

        {/* E — the 24-hour machine: pull-out over the city, the dial spinning */}
        {f > D1 - 6 ? <g opacity={vis(f, D1, dur + 20)}>
          <g transform={cam(lerp(1.7, 0.95, eio(ramp(f, D1, dur))), 540, 1050)}>
            <LapseSky id="s2skyE" x={-600} y={-600} w={2280} h={2400} t={1} />
            <g transform="translate(540 1180) scale(0.9)"><ModernSkyline x={0} y={0} lit={1} seed={11} /></g>
            <NightBlock x={-300} y={1500} w={480} h={760} c="#161a28" seed={2} lit={0.8} />
            <NightBlock x={860} y={1500} w={520} h={860} c="#141826" seed={3} lit={0.8} />
            <rect x={-600} y={1500} width={2280} height={700} fill="#0c0f18" />
            <Trails y={1540} f={f} n={14} />
            <Glow id="s2city" x={540} y={1300} rx={900} ry={400} c="#ffb347" op={0.18} />
          </g>
          <Dial24 x={540} y={900} r={lerp(300, 420, ease(ramp(f, D1, c24)))} rot={f * (f > c24 ? 9 : 3)} op={ease(ramp(f, D1 + 4, D1 + 24))} />
          <g opacity={ease(ramp(f, c24 - 4, c24 + 10))}>
            <text x={540} y={880} textAnchor="middle" fontFamily="Gloock" fontSize={150} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={8} paintOrder="stroke">24h</text>
            <text x={540} y={960} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} letterSpacing={10} fill={NEON.cyan}>NON-STOP</text>
          </g>
        </g> : null}

        <Headline text={"MORE TIME.\nMORE POSSIBILITIES."} k={ease(ramp(f, 4, 16)) * (1 - ease(ramp(f, cStud + 18, cStud + 28)))} y={230} size={84} />
        <Dust f={f} n={24} op={0.25} />
        <FilmLook f={f} grain={0.06} />
      </svg>
    </AbsoluteFill>
  );
};
