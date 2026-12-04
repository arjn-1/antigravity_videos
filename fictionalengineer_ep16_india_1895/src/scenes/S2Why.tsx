// S2 — WHY DID BRITAIN MAKE THIS DECISION? (real 1880s–90s context → the fictional 1895 decision)
// Shots: A Bombay street, 1890s (REAL) · B an early-Congress-style gathering, 1885 reconstruction with
// generic fictional delegates (REAL context) · C British officials and the Indian Councils Act 1892 (REAL)
// · D Westminster-like Parliament at dusk + "1895 — A DIFFERENT DECISION" (ALTERNATE · FICTIONAL).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { D, SERIF, SANS, MONO } from "../doc/palette";
import { DocDefs, FilmLook, Chapter, Badge, Year, Lower, Shafts, Dust, Newspaper, cam, ramp } from "../doc/kit";
import { Person, CAST, Crowd, SKIN } from "../doc/people";
import { ArchDefs, Sky, Hills, Ground, ColonialBuilding, Parliament, MarketStreet, Desk, Lamp, Palm } from "../doc/arch";
import { clamp, ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";

/** opacity of a shot that lives in [a, b] with soft fades */
const win = (f: number, a: number, b: number, fi = 16, fo = 16) => Math.min(a <= 0 ? 1 : ease(ramp(f, a - fi / 2, a + fi / 2)), ease(1 - ramp(f, b - fo / 2, b + fo / 2)));

// ---------- shot A: a Bombay street in the 1890s
const StreetShot: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const z = lerp(1.08, 1.0, eio(t)), px = lerp(-60, 60, t);
  return (
    <g>
      <Sky tone="day" sun={{ x: 1500, y: 180 }} drift={f} />
      <g transform={`translate(${px * 0.2} 0)`}>
        <Hills y={640} c={D.greenD} haze={0.7} seed={3} amp={50} layers={2} />
      </g>
      <g transform={`${cam(z, 960 - px * 0.5, 540)}`}>
        <ColonialBuilding x={980} y={700} s={0.72} variant="court" haze={0.35} flag />
        <Palm x={260} y={720} s={0.9} haze={0.25} sway={Math.sin(f * 0.03) * 4} />
        <Ground y={700} c={D.dust} />
        <MarketStreet x={-120} y={780} s={0.62} seed={4} n={4} f={f} haze={0.1} />
        <MarketStreet x={1320} y={780} s={0.62} seed={9} n={3} f={f} haze={0.1} />
        <Crowd x={-100} y={860} w={2100} n={26} rows={3} h={250} seed={5} f={f} walk />
        <Crowd x={60} y={1010} w={1800} n={8} rows={1} h={420} seed={8} f={f} walk lodNear />
      </g>
      <Dust f={f} n={30} seed={2} op={0.35} />
    </g>
  );
};

// ---------- shot B: a national gathering, 1885 (stylised reconstruction, generic fictional delegates)
const DELEGATES = [
  { outfit: "achkan", head: "pagri", headC: "#f2ede2", beard: "full", c: "#2f2a28", skin: SKIN[0] },
  { outfit: "frock", head: "none", beard: "mustache", c: "#2a2c34", c2: "#5a5650", skin: SKIN[3] },
  { outfit: "kurta", head: "topi", headC: "#3a3a46", beard: "mustache", c: D.khadi, skin: SKIN[1] },
  { outfit: "achkan", head: "pagri", headC: D.saffron, beard: "grey", c: "#3a2a22", skin: SKIN[2] },
  { outfit: "frock", head: "cap", headC: D.maroon, beard: "mustache", c: "#30303a", c2: "#6a6458", skin: SKIN[5] },
  { outfit: "achkan", head: "topi", headC: "#232326", beard: "none", c: "#45383a", skin: SKIN[4] },
] as const;

const GatheringShot: React.FC<{ f: number; t: number; cYear: number }> = ({ f, t, cYear }) => {
  const z = lerp(1.12, 1.0, eio(t)), fx = lerp(1060, 960, eio(t));
  const speakerTalk = f > cYear - 40;
  return (
    <g>
      <g transform={cam(z, fx, 540)}>
        {/* hall: warm plaster wall, tall windows, banner */}
        <rect x={-200} y={-100} width={2400} height={1300} fill="#9a7a52" />
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i}>
            <path d={`M${120 + i * 340},560 V200 Q${200 + i * 340},110 ${280 + i * 340},200 V560 Z`} fill="#efdcb0" opacity={0.85} />
            <path d={`M${200 + i * 340},130 V560 M${120 + i * 340},360 H${280 + i * 340}`} stroke="#7a5a38" strokeWidth={6} />
            <rect x={70 + i * 340} y={-100} width={30} height={760} fill="#83633f" />
          </g>
        ))}
        <rect x={560} y={70} width={800} height={92} fill="#6a2a22" />
        <rect x={570} y={80} width={780} height={72} fill="none" stroke={D.brass} strokeWidth={3} />
        <text x={960} y={134} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={D.paper} letterSpacing={6}>FIRST NATIONAL SESSION · 1885</text>
        <rect x={-200} y={640} width={2400} height={600} fill="#6a4a2e" />
        {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-200 + i * 180} y={640} width={6} height={600} fill="#5a3c24" />)}
        {/* back rows of seated delegates (distant) */}
        <Crowd x={120} y={700} w={1700} n={30} rows={3} h={210} seed={12} f={f} gesture />
        <rect x={-200} y={690} width={2400} height={30} fill="#4a3220" />
        {/* long table with papers */}
        <rect x={200} y={760} width={1520} height={40} fill="#5a3a22" />
        <rect x={200} y={800} width={1520} height={160} fill="#4a2e1a" />
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={260 + i * 165} y={748} width={90} height={14} fill={D.paper} transform={`rotate(${(i % 3) - 1} ${300 + i * 165} 755)`} />)}
        {/* seated near delegates (torso above the table) */}
        {DELEGATES.map((d, i) => i === 2 ? null : (
          <Person key={i} {...(d as object)} x={i < 2 ? 300 + i * 260 : 980 + (i - 2) * 250} y={1090} h={600} facing={i < 2 ? 0.5 : -0.5} aL={14} aR={i % 2 ? 40 : 12} eR={30} t={f + i * 5} talk={false} />
        ))}
        <rect x={200} y={770} width={1520} height={400} fill="#4a2e1a" />
        <rect x={200} y={760} width={1520} height={18} fill="#6a4628" />
        {/* the standing (generic, fictional) speaker */}
        <Person {...(DELEGATES[2] as object)} x={1240} y={1000} h={760} facing={0.2} aR={speakerTalk ? 60 + Math.sin(f * 0.08) * 18 : 20} eR={40} aL={14} talk={speakerTalk} t={f} hold="paper" />
      </g>
      <Shafts x={180} n={4} w={120} ang={22} op={0.6} f={f} />
      <Dust f={f} n={40} seed={5} op={0.4} />
    </g>
  );
};

// ---------- shot C: British officials, the Indian Councils Act 1892
const OfficeShot: React.FC<{ f: number; t: number; cExec: number }> = ({ f, t, cExec }) => {
  const z = lerp(1.0, 1.1, eio(t));
  const exK = ease(ramp(f, cExec - 6, cExec + 20));
  return (
    <g>
      <g transform={cam(z, 900, 520)}>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#3a2e26" />
        {/* wood panelling + a window onto a sunlit lawn */}
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-100 + i * 220} y={120} width={200} height={520} rx={6} fill="#4a3a2e" stroke="#2a201a" strokeWidth={6} />)}
        <rect x={1240} y={110} width={420} height={520} fill="#cfdde0" />
        <rect x={1240} y={460} width={420} height={170} fill="#9aa05a" />
        <path d="M1450,110 V630 M1240,370 H1660" stroke="#2a201a" strokeWidth={14} />
        <rect x={1224} y={96} width={452} height={548} fill="none" stroke="#2a201a" strokeWidth={18} />
        {/* portrait frame (blank, no real likeness) */}
        <rect x={180} y={180} width={260} height={330} fill="#6a5238" stroke={D.brass} strokeWidth={10} />
        <rect x={210} y={210} width={200} height={270} fill="#55452f" />
        <rect x={-100} y={640} width={2200} height={600} fill="#2e231c" />
        <Desk x={860} y={900} s={1.25} lamp telegraph={false} papers={6} />
        <Person {...(CAST.official as object)} x={620} y={1080} h={740} facing={0.5} aR={58} eR={50} hold="paper" t={f} talk={f > 40 && f < 140} mood="stern" />
        <Person outfit="frock" skin="#e2bda0" hair="#3a2a22" beard="mustache" c="#2c2a30" c2="#55524c" x={1040} y={1080} h={720} facing={-0.6} aL={30} eL={50} aR={12} t={f + 9} mood="neutral" />
      </g>
      {/* the 1892 Act as a parchment document (stylised) */}
      <g transform={`translate(1580 ${lerp(420, 380, t)}) rotate(3)`} opacity={ease(ramp(f, 10, 30))}>
        <rect x={-230} y={-260} width={460} height={540} fill="url(#d-paper)" filter="url(#d-shadow)" />
        <text x={0} y={-190} textAnchor="middle" fontFamily={SERIF} fontSize={34} fill={D.ink}>INDIAN COUNCILS</text>
        <text x={0} y={-150} textAnchor="middle" fontFamily={SERIF} fontSize={34} fill={D.ink}>ACT, 1892</text>
        <rect x={-180} y={-126} width={360} height={3} fill={D.ink} />
        {["Legislative councils enlarged", "Some members indirectly chosen", "Budget may be discussed", "No vote on the budget"].map((l, i) => (
          <text key={i} x={-180} y={-80 + i * 44} fontFamily={MONO} fontSize={20} fill={D.ink} opacity={ease(ramp(f, 30 + i * 14, 44 + i * 14))}>• {l}</text>
        ))}
        <g opacity={exK} transform={`rotate(-8) scale(${0.8 + 0.2 * exK})`}>
          <rect x={-200} y={120} width={400} height={84} fill="none" stroke={D.redD} strokeWidth={5} />
          <text x={0} y={156} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={24} fill={D.redD} letterSpacing={2}>EXECUTIVE POWER</text>
          <text x={0} y={188} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={24} fill={D.redD} letterSpacing={2}>REMAINS BRITISH</text>
        </g>
      </g>
      <Shafts x={1100} n={3} w={110} ang={-20} op={0.5} f={f} />
    </g>
  );
};

// ---------- shot D: Parliament at dusk → the fictional decision
const ParliamentShot: React.FC<{ f: number; t: number; c1895: number; cAgree: number }> = ({ f, t, c1895, cAgree }) => {
  const z = lerp(1.15, 1.0, eio(t));
  const nk = ease(ramp(f, cAgree - 10, cAgree + 24));
  return (
    <g>
      <Sky tone="dusk" sun={{ x: 420, y: 520 }} drift={f} />
      <g transform={cam(z, 960, 560)}>
        <rect x={-100} y={700} width={2200} height={400} fill="#3a3a48" />
        <rect x={-100} y={700} width={2200} height={380} fill="#5a5a6a" opacity={0.35} />
        {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-100 + i * 160 + ((f * 0.6) % 160)} y={760 + (i % 3) * 60} width={90} height={3} fill="#e8a060" opacity={0.35} />)}
        <Parliament x={1060} y={700} s={0.95} lightOn />
        <g transform="translate(0 1400) scale(1 -1)" opacity={0.18}><Parliament x={1060} y={700} s={0.95} lightOn /></g>
      </g>
      <rect width={1920} height={1080} fill="#1e2238" opacity={0.25 * nk} />
      <Year year="1895" k={ramp(f, c1895 - 6, c1895 + 18) * (1 - nk)} y={470} x={960} sub="LONDON · A DIFFERENT DECISION" />
      <Newspaper x={960} y={590} w={540} rot={-3} k={nk} headline={"BRITAIN AGREES TO\nINDIAN SELF-RULE"} sub="Elected Indian government to control domestic affairs" date="BOMBAY, 1895" />
    </g>
  );
};

export const S2Why: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c5 = wcue(5, 0, "S2"), c1885 = wcue(5, 8, "S2");
  const c6 = wcue(6, 0, "S2"), cExec = wcue(6, 8, "S2");
  const c7 = wcue(7, 0, "S2"), c1895 = wcue(7, 9, "S2"), cAgree = wcue(7, 11, "S2");
  const bA = c5 - 8, bB = c6 - 10, bC = c7 - 14;
  const oA = win(f, 0, bA), oB = win(f, bA, bB), oC = win(f, bB, bC), oD = win(f, bC, dur + 20);
  const alt = f >= bC;
  return (
    <AbsoluteFill style={{ background: "#0c0a08" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs><DocDefs /><ArchDefs /></defs>
        {oA > 0 ? <g opacity={oA}><StreetShot f={f} t={clamp(f / bA)} /></g> : null}
        {oB > 0 ? <g opacity={oB}><GatheringShot f={f - bA} t={clamp((f - bA) / (bB - bA))} cYear={c1885 - bA} /></g> : null}
        {oC > 0 ? <g opacity={oC}><OfficeShot f={f - bB} t={clamp((f - bB) / (bC - bB))} cExec={cExec - bB} /></g> : null}
        {oD > 0 ? <g opacity={oD}><ParliamentShot f={f - bC} t={clamp((f - bC) / (dur - bC))} c1895={c1895 - bC} cAgree={cAgree - bC} /></g> : null}

        <Lower f={f} t0={14} dur={bA - 40} text="BOMBAY · 1890s" sub="REAL HISTORY · STYLISED RECONSTRUCTION" y={190} x={60} />
        <Chapter f={f} t0={c1885 - 10} dur={150} kicker="1885 · REAL HISTORY" title={"The Indian National\nCongress is founded"} x={110} y={250} />
        <Lower f={f} t0={bA + 30} dur={c1885 - bA - 50} text="A NATIONAL GATHERING · 1885" sub="RECONSTRUCTION · GENERIC FIGURES, NO REAL LIKENESSES" y={880} x={60} />
        <Lower f={f} t0={bB + 20} dur={bC - bB - 50} text="INDIAN COUNCILS ACT · 1892" sub="LIMITED CONCESSIONS" y={190} x={60} />
        <Chapter f={f} t0={cAgree + 60} dur={dur - cAgree - 70} kicker="THE TURNING POINT" title={"1895 — A DIFFERENT DECISION"} x={960} y={150} a="middle" />
        <Badge kind={alt ? "alt" : "real"} k={1} />
        <FilmLook f={f} warm={alt ? 0 : 0.6} />
      </svg>
    </AbsoluteFill>
  );
};
