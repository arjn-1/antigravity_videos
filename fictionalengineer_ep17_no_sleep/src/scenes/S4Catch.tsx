// S4 — BUT THERE'S A PROBLEM (0:31–0:47). The mood darkens: a city that never goes quiet under
// fictional neon billboards → the hero buried in endless notifications → noisy night traffic →
// a family whose schedules never overlap → the hero alone among glowing screens → a giant spinning
// clock → close-up: "Wait… does this mean weekends disappear too?" as SAT/SUN flip into work days.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { ArchDefs } from "../doc/arch";
import { Person, CAST, Crowd } from "../doc/people";
import { SANS, SERIF } from "../doc/palette";
import { NeonDefs, Billboard, NightTowers, Screen, Notif, BigClock, WeekStrip, Table, Chair } from "../doc/x_s45";
import { clamp, ease, eio, eout, lerp, rng } from "../kit/common";
import { wcue } from "../timing";

const vis = (f: number, a: number, b: number, fade = 10) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

const Title: React.FC<{ f: number; a: number; b: number; text: string; y?: number; s?: number; c?: string }> = ({ f, a, b, text, y = 330, s = 128, c = "#ff5a6a" }) => {
  const k = vis(f, a, b, 8);
  if (k <= 0) return null;
  const pop = 0.85 + 0.15 * eout(clamp((f - a + 8) / 12));
  return (
    <g opacity={k} transform={`translate(540 ${y}) scale(${pop})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={s} letterSpacing={4} fill="#fff" stroke="#000" strokeWidth={14} strokeOpacity={0.6} paintOrder="stroke">{text}</text>
      <rect x={-260} y={34} width={520} height={10} fill={c} />
    </g>
  );
};

export const S4Catch: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cCatch = wcue(7, 3, "S4");
  const cNever = wcue(8, 7, "S4");
  const cEmp = wcue(8, 10, "S4");
  const cCities = wcue(8, 16, "S4");
  const cPeople = wcue(8, 21, "S4");
  const cThem = wcue(8, 28, "S4");
  const cWait = wcue(9, 0, "S4");
  const cWeek = wcue(9, 4, "S4");
  const A1 = cNever - 6, B1 = cCities - 4, C1 = cPeople - 4, D1 = C1 + 44, E1 = cWait - 14, F1 = cWait + 6;
  const vA = vis(f, -20, A1), vB = vis(f, A1, B1), vC = vis(f, B1, C1), vD = vis(f, C1, D1), vE = vis(f, D1, E1), vF = vis(f, E1 - 4, F1, 8), vG = vis(f, F1, dur + 20);
  const shake = (amp: number) => { const r = rng(Math.floor(f / 2) + 3); return `translate(${(r() - 0.5) * amp} ${(r() - 0.5) * amp})`; };
  const notifs = [
    ["New task", "Due in 2 hours"], ["Meeting · 3:00 AM", "Weekly sync"], ["Reply needed", "Your manager"], ["New task", "Night shift report"],
    ["Meeting · 4:30 AM", "Planning"], ["Reminder", "Overtime approved"], ["New task", "Client call 2:00 AM"], ["17 unread", "Team chat"],
  ];
  return (
    <AbsoluteFill style={{ background: "#05060b" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ArchDefs /><NeonDefs /></defs>

        {/* A — the city that never goes quiet */}
        {vA > 0 ? <g opacity={vA}>
          <g transform={cam(lerp(1.0, 1.12, eio(ramp(f, 0, A1))), 540, 960)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="url(#x45-night)" />
            <g transform={`translate(${-f * 0.3} 0)`}><NightTowers y={1200} seed={5} s={0.9} f={f} /></g>
            <Billboard x={290} y={420} w={440} h={250} c="#ff3d7f" text="OPEN 24/7" sub="NEVER CLOSE" f={f} />
            <Billboard x={810} y={330} w={400} h={280} c="#3fd0ff" text="NOVA" sub="ENERGY · ALL NIGHT" f={f} flick={1} />
            <Billboard x={700} y={760} w={500} h={190} c="#ffd23f" text="3 AM SALE" f={f} flick={2} />
            <rect x={-200} y={1200} width={1480} height={800} fill="url(#x45-street)" />
            <rect x={-200} y={1200} width={1480} height={800} fill="#ff3d7f" opacity={0.06} />
            <Crowd x={-120} y={1620} w={1320} n={22} rows={3} h={430} f={f} walk modern seed={4} />
          </g>
          <Title f={f} a={cCatch - 4} b={A1 + 4} text="NO BREAKS?" y={240} />
        </g> : null}

        {/* B — endless notifications */}
        {vB > 0 ? <g opacity={vB}>
          <g transform={cam(lerp(1.0, 1.1, eio(ramp(f, A1, B1))), 540, 1100)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="url(#x45-room)" />
            <Screen x={540} y={1180} w={560} h={330} f={f} seed={2} />
            <Person {...CAST.hero} x={540} y={1990} h={1150} t={f} mood="worried" aL={150} aR={150} eL={-70} eR={-70} facing={0} />
            <rect x={-200} y={1600} width={1480} height={60} fill="#3a2a1e" />
            <rect x={-200} y={1660} width={1480} height={500} fill="#1a1410" />
          </g>
          {notifs.map(([t, s], i) => {
            const t0 = A1 + 4 + i * ((B1 - A1 - 10) / notifs.length);
            const k = clamp((f - t0) / 8);
            return <Notif key={i} x={540 + (i % 2 ? 40 : -40)} y={130 + i * 112 - Math.max(0, f - t0) * 0.0} title={t} sub={s} k={k} c={i % 3 === 1 ? "#4a7aff" : "#e84a5f"} />;
          })}
          {f > B1 - 40 ? <g transform="translate(900 120)" opacity={ease(ramp(f, B1 - 40, B1 - 30))}>
            <circle r={58} fill="#e84a5f" /><text y={16} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={44} fill="#fff">99+</text>
          </g> : null}
        </g> : null}

        {/* C — noisy night traffic, quick cut */}
        {vC > 0 ? <g opacity={vC}>
          <g transform={`${shake(10)} ${cam(lerp(1.25, 1.1, eio(ramp(f, B1, C1))), 540, 1000)}`}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="url(#x45-night)" />
            <NightTowers y={1150} seed={9} s={1.1} f={f} />
            <Billboard x={760} y={420} w={480} h={300} c="#ff6a2a" text="LOUDER" sub="ALL NIGHT RADIO" f={f} />
            <Billboard x={280} y={600} w={420} h={220} c="#9a5aff" text="NIGHTMALL" f={f} flick={3} />
            <rect x={-200} y={1150} width={1480} height={900} fill="#0e0d14" />
            {Array.from({ length: 14 }).map((_, i) => {
              const dir = i % 2 ? 1 : -1, yy = 1260 + (i % 4) * 70;
              const xx = ((i * 260 + dir * f * 22) % 1800 + 1800) % 1800 - 300;
              return <g key={i}>
                <path d={`M${xx},${yy + 60} V${yy + 24} Q${xx + 10},${yy + 8} ${xx + 40},${yy + 6} L${xx + 60},${yy - 22} H${xx + 150} L${xx + 175},${yy + 6} Q${xx + 200},${yy + 10} ${xx + 200},${yy + 30} V${yy + 60} Z`} fill={["#c94a3a", "#d9d2c4", "#2a5a8a", "#e8b84a"][i % 4]} />
                <path d={`M${xx + 66},${yy - 16} H${xx + 104} V${yy + 4} H${xx + 52} Z M${xx + 112},${yy - 16} H${xx + 146} L${xx + 164},${yy + 4} H${xx + 112} Z`} fill="#2a3a4a" />
                <circle cx={xx + 46} cy={yy + 62} r={18} fill="#111" /><circle cx={xx + 156} cy={yy + 62} r={18} fill="#111" />
                <rect x={xx + (dir > 0 ? 190 : -60)} y={yy + 20} width={70} height={18} fill={dir > 0 ? "#fff6c8" : "#ff4040"} opacity={0.8} />
                <path d={`M${xx + (dir > 0 ? 200 : 0)},${yy + 30} l${dir * 260},${-40} l0,${80} Z`} fill={dir > 0 ? "#fff6c8" : "#ff4040"} opacity={0.12} />
              </g>;
            })}
          </g>
          <text x={540} y={260} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={70} letterSpacing={6} fill="#fff" stroke="#000" strokeWidth={10} strokeOpacity={0.6} paintOrder="stroke" opacity={ease(ramp(f, B1, B1 + 10))}>NOISE · 24/7</text>
        </g> : null}

        {/* D — a family whose schedules never overlap */}
        {vD > 0 ? <g opacity={vD}>
          <g transform={cam(lerp(1.0, 1.08, eio(ramp(f, C1, D1))), 540, 1000)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#1d1a20" />
            <rect x={-200} y={1250} width={1480} height={900} fill="url(#ar-floor)" />
            <ellipse cx={540} cy={640} rx={420} ry={180} fill="#ffcf8a" opacity={0.1} />
            <path d="M540,380 L540,560 M470,560 h140 l-30,40 h-80 Z" stroke="#2a2420" strokeWidth={6} fill="#d9a85a" />
            <Chair x={190} y={1380} s={1.1} />
            <Chair x={890} y={1380} s={1.1} />
            <Person {...CAST.hero} x={420} y={1470} h={820} t={f} mood="worried" />
            <Person outfit="sari" skin="#9a6a46" hair="#1b1410" c="#8a2a3a" c2="#d98a2a" x={660} y={1470} h={780} t={f} mood="worried" facing={-0.4} />
            <path d="M80,1100 H1000 L1040,1150 H40 Z" fill="#7a5232" />
            <rect x={40} y={1150} width={1000} height={360} fill="#e8e0cf" />
            <rect x={40} y={1150} width={1000} height={40} fill="#d3c9b4" />
            <ellipse cx={300} cy={1120} rx={70} ry={18} fill="#f2f2f2" /><ellipse cx={540} cy={1120} rx={70} ry={18} fill="#f2f2f2" /><ellipse cx={780} cy={1120} rx={70} ry={18} fill="#f2f2f2" />
          </g>
          {[["MOM · NIGHT SHIFT 1 AM", 200, 1, "#e84a5f"], ["DAD · MEETING 3 AM", 310, -1, "#4a7aff"], ["YOU · GYM 4 AM", 420, 1, "#2fb39a"], ["SIS · CLASS 5 AM", 530, -1, "#e8a23a"]].map(([t, y, d, c], i) => {
            const x = 540 + (d as number) * (420 - (f - C1) * 9 + i * 40);
            return <g key={i} transform={`translate(${x} ${y})`}>
              <rect x={-230} y={-44} width={460} height={78} rx={14} fill="rgba(10,12,18,0.85)" stroke={c as string} strokeWidth={4} />
              <text x={0} y={8} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={28} fill="#fff">{t}</text>
            </g>;
          })}
          <text x={540} y={110} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={52} letterSpacing={4} fill="#fff" stroke="#000" strokeWidth={8} strokeOpacity={0.6} paintOrder="stroke" opacity={ease(ramp(f, C1 + 6, C1 + 16))}>SHARED TIME: 0 HRS</text>
        </g> : null}

        {/* E — alone among screens */}
        {vE > 0 ? <g opacity={vE}>
          <g transform={cam(lerp(1.15, 1.0, eio(ramp(f, D1, E1))), 540, 1000)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#04060a" />
            {[[200, 520, 1], [540, 420, 2], [880, 520, 3], [160, 860, 4], [920, 860, 5], [540, 760, 6]].map(([x, y, s]) => <Screen key={s} x={x} y={y} w={300} h={190} f={f} seed={s} stand={false} c={s % 2 ? "#5ec8ff" : "#ff5ea8"} />)}
            <Person {...CAST.hero} x={540} y={1900} h={980} t={f} mood="worried" facing={0} />
            <rect x={-200} y={1820} width={1480} height={400} fill="#0a0d14" />
          </g>
        </g> : null}

        {/* F — the giant clock spins */}
        {vF > 0 ? <g opacity={vF}>
          <rect width={1080} height={1920} fill="#07080d" />
          <g transform={`translate(540 860) scale(${lerp(0.7, 1.25, ramp(f, E1 - 4, F1))}) translate(-540 -860)`}>
            <BigClock x={540} y={860} r={460} spin={(f - E1) * 0.4} />
          </g>
        </g> : null}

        {/* G — "does this mean weekends disappear too?" */}
        {vG > 0 ? <g opacity={vG}>
          <g transform={cam(lerp(1.0, 1.06, eio(ramp(f, F1, dur))), 540, 960)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="url(#x45-room)" />
            <ellipse cx={540} cy={800} rx={600} ry={500} fill="#3fd0ff" opacity={0.08} />
            <Person {...CAST.hero} x={560} y={3050} h={2650} t={f} talk={f >= cWait && f < cWait + 66} mood="worried" facing={-0.2} aL={10} aR={10} />
          </g>
          <WeekStrip x={60} y={170} w={960} flip={ramp(f, cWeek, cWeek + 40)} />
          <text x={540} y={430} textAnchor="middle" fontFamily={SERIF} fontSize={56} fill="#fff" stroke="#000" strokeWidth={8} strokeOpacity={0.5} paintOrder="stroke" opacity={ease(ramp(f, cWeek + 30, cWeek + 44))}>no weekends?</text>
        </g> : null}

        <Dust f={f} n={30} op={0.25} />
        <FilmLook f={f} grain={0.07} />
        {f < 8 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 8} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
