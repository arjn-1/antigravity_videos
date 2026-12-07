// S2 — THE WORLD CELEBRATES (0:08–0:21). Mirror → photos 30 years apart → a "60th" birthday where
// everyone looks 25 → lab confirmation → city billboard + cheering crowd → AGE-DEFY creams on clearance.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Chapter, cam, ramp, Dust } from "../doc/kit";
import { ArchDefs, ModernSkyline } from "../doc/arch";
import { Person, CAST, Crowd } from "../doc/people";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { vis, Backdrop, Mirror, Photo, Cake, AgeChart, LAB, Billboard, Flashes, CreamShelf } from "../doc/x_s23";

const WOMAN = { outfit: "modern" as const, skin: "#c98f66", hair: "#3a2214", head: "none" as const, c: "#8a4a8a", c2: "#2a2e3a", hairLong: true };
const MAN = { outfit: "suitM" as const, skin: "#8a5a3a", hair: "#1b1410", head: "none" as const, c: "#2f3f5a", c2: "#2a2e38" };

export const S2Celebrate: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cPar = wcue(2, 5, "S2");
  const cEvery = wcue(3, 0, "S2");
  const c25 = wcue(3, 6, "S2");
  const cAnti = wcue(4, 0, "S2");
  const cUse = wcue(4, 3, "S2");
  // shot boundaries (local frames)
  const A1 = cPar + 6, B1 = cEvery + 8, C1 = cEvery + 58, D1 = c25 + 2, E1 = cAnti - 4;
  const vA = vis(f, -20, A1), vB = vis(f, A1, B1), vC = vis(f, B1, C1), vD = vis(f, C1, D1), vE = vis(f, D1, E1), vF = vis(f, E1, dur + 20);
  return (
    <AbsoluteFill style={{ background: "#0b0c10" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ArchDefs /></defs>

        {/* A — a woman smiles at her unchanged face in the mirror */}
        {vA > 0 ? <g opacity={vA}>
          <g transform={cam(lerp(1.05, 1.2, eio(ramp(f, 0, A1))), 540, 900)}>
            <Backdrop id="s2a" top="#e8dccb" bot="#b8a890" />
            <rect x={-200} y={1300} width={1480} height={800} fill="#d9cdb8" />
            <Mirror x={540} y={800} w={640} h={820} f={f}>
              <Person {...WOMAN} x={0} y={760} h={1180} mood="smile" facing={0.2} t={f} />
            </Mirror>
            <rect x={140} y={1240} width={800} height={60} rx={10} fill="#f2ece2" />
            <Person {...WOMAN} x={300} y={1960} h={1100} mood="smile" facing={0.6} aR={40} eR={70} t={f} />
          </g>
          <g transform={`translate(780 1180) scale(${pop(f - 20, 12)})`}>
            <rect x={-150} y={-46} width={300} height={70} rx={35} fill="rgba(0,0,0,0.55)" />
            <text x={0} y={2} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#fff">AGE {Math.min(45, 25 + Math.floor(f / 3))} · LOOKS 25</text>
          </g>
        </g> : null}

        {/* B — photos taken 30 years apart, identical */}
        {vB > 0 ? <g opacity={vB}>
          <g transform={cam(lerp(1.0, 1.1, eio(ramp(f, A1 - 10, B1 + 10))), 540, 900)}>
            <Backdrop id="s2b" top="#3a3028" bot="#1c1814" />
            <rect x={-200} y={1200} width={1480} height={900} fill="#5a4030" />
            <Person {...MAN} x={540} y={1980} h={1250} mood="smile" aL={70} eL={60} aR={70} eR={60} t={f} />
            {[{ x: 300, r: -8, y: "1995", sepia: true }, { x: 780, r: 7, y: "2025", sepia: false }].map((p, i) => (
              <Photo key={i} id={`s2p${i}`} x={p.x} y={900 + Math.sin(f * 0.05 + i) * 6} rot={p.r} year={p.y} sepia={p.sepia} s={1.05}>
                <rect width={300} height={360} fill={p.sepia ? "#c9b48a" : "#8fbfd8"} />
                <Person {...MAN} x={150} y={600} h={640} mood="smile" t={0} />
              </Photo>
            ))}
            <g opacity={ease(ramp(f, A1 + 14, A1 + 26))}>
              <text x={540} y={1215} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={60} fill="#ffd23f" stroke="#000" strokeOpacity={0.6} strokeWidth={8} paintOrder="stroke">IDENTICAL</text>
            </g>
          </g>
        </g> : null}

        {/* C — a 60th birthday where everyone looks 25 */}
        {vC > 0 ? <g opacity={vC}>
          <g transform={cam(lerp(1.15, 1.0, eio(ramp(f, B1 - 10, C1 + 10))), 540, 980)}>
            <Backdrop id="s2c" top="#3a2440" bot="#1a1020" />
            {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 100},200 q50,60 100,0`} stroke={["#ffd23f", "#ff6a9a", "#7fd0ff"][i % 3]} strokeWidth={8} fill="none" />)}
            {[["#e8433b", 120], ["#7a4ad0", 330], ["#2fa39a", 750], ["#ffb03a", 960]].map(([c, x], i) => (
              <Person key={i} outfit="modern" skin={["#9a6a46", "#e8c4a4", "#7a4e30", "#c98f66"][i]} hair="#1b1410" head="none" c={c as string} c2="#2a2e38"
                x={x as number} y={1500} h={900} mood="smile" aR={i % 2 ? 150 : 30} eR={20} aL={i % 2 ? 20 : 140} eL={20} hairLong={i % 2 === 1} t={f + i * 5} />
            ))}
            <Person {...CAST.ageless} c="#c94a3a" x={540} y={1560} h={980} mood="smile" aL={30} aR={30} t={f} />
            <rect x={160} y={1300} width={760} height={420} fill="#5a3a2a" />
            <Cake x={540} y={1360} f={f} s={0.95} />
            <Flashes f={f} x={0} y={300} w={1080} h={700} n={7} />
          </g>
          <g transform={`translate(540 1080) scale(${pop(f - B1 - 8, 12)})`} opacity={vC}>
            <rect x={-300} y={-50} width={600} height={80} rx={40} fill="rgba(0,0,0,0.6)" />
            <text x={0} y={4} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={32} fill="#fff">HAPPY 60TH! · STILL 25</text>
          </g>
        </g> : null}

        {/* D — the lab confirms it */}
        {vD > 0 ? <g opacity={vD}>
          <g transform={cam(lerp(1.0, 1.12, eio(ramp(f, C1 - 10, D1 + 10))), 540, 980)}>
            <Backdrop id="s2d" top="#0c1c26" bot="#04080c" />
            {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-40 + i * 170} y={0} width={110} height={1920} fill="#9fe8ff" opacity={0.03} />)}
            <AgeChart x={180} y={420} k={ramp(f, C1, D1)} f={f} />
            <Person outfit="modern" {...LAB} skin="#e8c4a4" hair="#6a4a2a" head="none" x={260} y={1700} h={900} mood="smile" facing={0.6} aR={60} eR={60} t={f} hairLong />
            <Person outfit="modern" {...LAB} skin="#7a4e30" hair="#1b1410" head="none" x={800} y={1720} h={940} mood="smile" facing={-0.6} aL={120} eL={20} t={f} specs />
            <rect x={-100} y={1500} width={1280} height={60} fill="#1f2a32" />
            <text x={540} y={1060} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={54} fill="#5affc8" opacity={ease(ramp(f, C1 + 10, C1 + 20))}>CONFIRMED ✓</text>
          </g>
        </g> : null}

        {/* E — city billboard over a cheering crowd */}
        {vE > 0 ? <g opacity={vE}>
          <g transform={cam(lerp(1.1, 0.98, eio(ramp(f, D1 - 10, E1 + 10))), 540, 960)}>
            <Backdrop id="s2e" top="#1a2a50" bot="#e88a5a" />
            <ModernSkyline x={540} y={1300} s={1.2} lit={0.7} seed={11} haze={0.25} />
            <Billboard x={540} y={720} f={f} k={ramp(f, D1, D1 + 20)} lines={["HUMAN AGEING:", "STOPPED AT 25"]} />
            <rect x={-200} y={1300} width={1480} height={700} fill="#2a2a34" />
            <Crowd x={-80} y={1640} w={1240} n={24} rows={3} h={420} f={f} modern gesture seed={21} />
            <Person {...CAST.ageless} x={540} y={1900} h={760} mood="smile" aL={150} eL={10} aR={150} eR={10} t={f} />
            <Flashes f={f} x={0} y={1100} w={1080} h={500} n={8} seed={9} />
          </g>
        </g> : null}

        {/* F — anti-ageing creams: completely useless */}
        {vF > 0 ? <g opacity={vF}>
          <g transform={cam(lerp(1.0, 1.15, eio(ramp(f, E1, dur))), 540, lerp(900, 820, ramp(f, E1, dur)))}>
            <Backdrop id="s2f" top="#f2eee6" bot="#cfc6b8" />
            <CreamShelf x={540} y={1300} f={f} tagK={ramp(f, cUse - 4, cUse + 8)} />
            <rect x={-200} y={1300} width={1480} height={700} fill="#bfb6a8" />
            <Person {...CAST.ageless} c="#3a6a5a" x={830} y={1900} h={880} mood={f > cUse ? "smile" : "neutral"} facing={-0.7} aL={60} eL={40} t={f} hold="book" />
          </g>
          {f > cUse ? <g transform={`translate(540 520) scale(${pop(f - cUse, 10)})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={56} fill="#e8302c" stroke="#fff" strokeWidth={8} paintOrder="stroke">NOBODY NEEDS IT</text>
          </g> : null}
        </g> : null}

        <defs><linearGradient id="topscrim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.6} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
        <rect x={0} y={0} width={1080} height={560} fill="url(#topscrim)" />
        <Chapter f={f} t0={6} dur={dur - 40} kicker="EVERYONE STAYS 25" title={"GOODBYE,\nAGEING!"} x={540} y={250} a="middle" />
        <Dust f={f} n={24} op={0.25} />
        <FilmLook f={f} grain={0.05} />
        {void SERIF}
      </svg>
    </AbsoluteFill>
  );
};
