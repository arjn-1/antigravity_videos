// S3 — THE FIRST BIG PROBLEM (0:21–0:35). Tense time-lapse: streets fill, towers stack higher floor by
// floor, a full hospital corridor, a queue for essentials, a family at the window over a packed skyline,
// and a population counter that climbs — then turns into "POSSIBLE, NOT CERTAIN".
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Chapter, cam, ramp, Dust } from "../doc/kit";
import { ArchDefs, ModernSkyline, mix } from "../doc/arch";
import { Person, CAST, Crowd } from "../doc/people";
import { SANS } from "../doc/palette";
import { ease, eio, lerp, clamp } from "../kit/common";
import { wcue } from "../timing";
import { vis, Backdrop, Tower, Corridor, Storefront, PopCounter, WindowFrame } from "../doc/x_s23";

export const S3Population: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cProb = wcue(5, 3, "S3");
  const cIf = wcue(6, 0, "S3");
  const cGen = wcue(6, 9, "S3");
  const cPop = wcue(6, 14, "S3");
  const cExp = wcue(6, 16, "S3");
  const cNot = wcue(7, 0, "S3");
  const A1 = cIf, B1 = cGen - 6, C1 = cPop - 10, D1 = cNot - 12;
  const vA = vis(f, -20, A1), vB = vis(f, A1, B1), vC = vis(f, B1, C1), vD = vis(f, C1, D1), vE = vis(f, D1, dur + 20);
  // population counter: 8.1 → 14+ billion by "explode", then uncertain
  const pop = 8.1 + 6.2 * Math.pow(ramp(f, cIf - 10, cExp + 10), 1.6);
  const q = ramp(f, cNot + 6, cNot + 12);
  const shake = f > cExp - 4 && f < cExp + 10 ? Math.sin(f * 2.1) * 6 : 0;
  return (
    <AbsoluteFill style={{ background: "#0b0c10" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ArchDefs /></defs>
        <g transform={`translate(${shake} 0)`}>

          {/* A — the street fills up */}
          {vA > 0 ? <g opacity={vA}>
            <g transform={cam(lerp(1.0, 1.1, eio(ramp(f, 0, A1))), 540, 1000)}>
              <Backdrop id="s3a" top={mix("#f2c08a", "#5a4a5a", ramp(f, 0, A1))} bot="#2a2630" />
              <ModernSkyline x={540} y={1180} s={1.1} lit={ramp(f, 0, A1)} seed={31} haze={0.3} />
              <rect x={-200} y={1180} width={1480} height={800} fill="#3a3840" />
              {[0, 1, 2].map((row) => ramp(f, row * 22, row * 22 + 20) > 0 ? (
                <g key={row} opacity={ramp(f, row * 22, row * 22 + 20)}>
                  <Crowd x={-100} y={1350 + row * 160} w={1280} n={10 + row * 4} rows={1} h={260 + row * 80} f={f} walk modern seed={40 + row} />
                </g>
              ) : null)}
              <Person {...CAST.ageless} x={540} y={1900} h={700} mood="worried" facing={-0.3} t={f} />
            </g>
          </g> : null}

          {/* B — towers stacking higher, day/night flicking past */}
          {vB > 0 ? <g opacity={vB}>
            <g transform={cam(lerp(1.15, 0.95, eio(ramp(f, A1, B1))), 540, 1000)}>
              <Backdrop id="s3b" top={Math.floor((f - A1) / 6) % 2 ? "#0c1430" : "#4a6a9a"} bot={Math.floor((f - A1) / 6) % 2 ? "#2a2a4a" : "#c9a8a0"} />
              {[[60, 200, "#7a8a9a", 1], [300, 220, "#a89a8a", 2], [560, 180, "#6a7a8a", 3], [780, 240, "#9a8a7a", 4]].map(([x, w, c, s], i) => (
                <Tower key={i} x={x as number} y={1700} w={w as number} c={c as string} seed={s as number} floors={6 + i * 2 + 18 * ramp(f, A1 - 6 + i * 4, B1 + 4)} night={Math.floor((f - A1) / 6) % 2} />
              ))}
              <rect x={-200} y={1700} width={1480} height={400} fill="#2a2a30" />
            </g>
            <text x={540} y={1240} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={44} letterSpacing={6} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={6} paintOrder="stroke" opacity={ease(ramp(f, A1 + 6, A1 + 16))}>HOUSING STACKS UP</text>
          </g> : null}

          {/* C — a full hospital corridor */}
          {vC > 0 ? <g opacity={vC}>
            <g transform={cam(lerp(1.0, 1.12, eio(ramp(f, B1, C1))), 540, 1000)}>
              <Corridor f={f} />
              <Crowd x={340} y={1020} w={400} n={8} rows={2} h={240} f={f} walk modern seed={51} />
              <Person outfit="modern" c="#5aa8a0" c2="#5aa8a0" skin="#9a6a46" hair="#1b1410" head="cap" headC="#5aa8a0" x={300} y={1820} h={900} mood="worried" facing={0.4} aR={50} eR={60} t={f} />
              <Person outfit="modern" c="#e2e8ea" c2="#3a4a5a" skin="#e8c4a4" hair="#6a4a2a" head="none" x={800} y={1840} h={920} mood="worried" facing={-0.5} t={f} hairLong />
            </g>
            <text x={540} y={1240} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={44} letterSpacing={6} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={6} paintOrder="stroke" opacity={ease(ramp(f, B1 + 6, B1 + 16))}>HOSPITALS AT CAPACITY</text>
          </g> : null}

          {/* D — a long queue for essentials */}
          {vD > 0 ? <g opacity={vD}>
            <g transform={cam(lerp(1.0, 0.9, eio(ramp(f, C1, D1))), lerp(420, 640, ramp(f, C1, D1)), 1000)}>
              <Backdrop id="s3d" top="#8a9aa8" bot="#4a4a52" />
              <rect x={-400} y={1300} width={1900} height={800} fill="#6a6870" />
              <Storefront x={180} y={1300} />
              {Array.from({ length: 3 }).map((_, row) => (
                <Crowd key={row} x={360 + row * 40} y={1420 + row * 150} w={1100} n={9} rows={1} h={330 + row * 60} f={0} modern seed={60 + row} face={-0.6} />
              ))}
            </g>
            <text x={540} y={1240} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={44} letterSpacing={6} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={6} paintOrder="stroke" opacity={ease(ramp(f, C1 + 6, C1 + 16))}>QUEUES FOR ESSENTIALS</text>
          </g> : null}

          {/* E — a family at the window over the packed skyline */}
          {vE > 0 ? <g opacity={vE}>
            <g transform={cam(lerp(1.0, 1.08, eio(ramp(f, D1, dur))), 540, 980)}>
              <Backdrop id="s3e" top="#2a2230" bot="#140f14" />
              <WindowFrame>
                <rect x={0} y={0} width={1080} height={1400} fill="#c9886a" />
                <rect x={0} y={0} width={1080} height={700} fill="#5a4a6a" />
                <ModernSkyline x={300} y={1300} s={0.9} lit={0.8} seed={71} haze={0.35} />
                <ModernSkyline x={900} y={1300} s={1.0} lit={0.8} seed={72} haze={0.2} />
                <ModernSkyline x={540} y={1400} s={1.3} lit={0.9} seed={73} />
              </WindowFrame>
              <Person {...CAST.ageless} x={360} y={1980} h={900} facing={0.3} mood="worried" aR={40} eR={50} t={f} />
              <Person outfit="modern" skin="#c98f66" hair="#3a2214" head="none" c="#7a5a8a" c2="#2a2e3a" hairLong x={650} y={1980} h={860} facing={-0.3} mood="worried" t={f} />
              <Person outfit="modern" skin="#c98f66" hair="#3a2214" head="none" c="#e8a23a" c2="#3a4a6a" x={830} y={1980} h={560} facing={-0.5} mood="worried" t={f} />
            </g>
          </g> : null}
        </g>

        <defs><linearGradient id="topscrim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.6} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
        <rect x={0} y={0} width={1080} height={560} fill="url(#topscrim)" />
        <PopCounter x={540} y={1720} value={pop} f={f} q={q} k={ramp(f, cIf - 14, cIf)} />
        <Chapter f={f} t0={cProb - 6} dur={dur - cProb - 20} kicker="THE FIRST BIG PROBLEM" title={"POPULATION\nPRESSURE!"} x={540} y={250} a="middle" c="#ffd6c8" />
        <rect width={1080} height={1920} fill="#2a0806" opacity={0.18 * ramp(f, 0, 40) * (1 - q * 0.6)} style={{ mixBlendMode: "multiply" }} />
        <Dust f={f} n={20} op={0.2} />
        <FilmLook f={f} grain={0.06} />
        {void clamp}
      </svg>
    </AbsoluteFill>
  );
};
