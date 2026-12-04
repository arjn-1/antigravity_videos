// S6 — WOULD THE FREEDOM MOVEMENT STILL EXIST? (alternate timeline; all scenes are FICTIONAL dramatisations)
// A: heated (fictional) assembly debate · B: newspapers + a students' public meeting ·
// C: two-path timeline (REAL dates vs imagined ALTERNATE path) · D: GRADUAL REFORM vs FULL INDEPENDENCE.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Chapter, Badge, Newspaper, Dust, Lower, Fades, cam, ramp } from "../doc/kit";
import { ArchDefs, Sky, Hills, Ground, ColonialBuilding, NeemTree } from "../doc/arch";
import { Person, CAST, Crowd } from "../doc/people";
import { D, SERIF, SANS, MONO } from "../doc/palette";
import { Chamber, win, Chip } from "../doc/x_s67";
import { clamp, ease, eout } from "../kit/common";
import { wcue } from "../timing";

const yx = (y: number) => 230 + ((y - 1895) / 55) * 1500;

const REAL = [
  { y: 1905, t: "PARTITION OF BENGAL" },
  { y: 1909, t: "MORLEY–MINTO REFORMS" },
  { y: 1919, t: "DYARCHY IN THE PROVINCES" },
  { y: 1935, t: "GOVERNMENT OF INDIA ACT" },
  { y: 1947, t: "INDEPENDENCE" },
];
const ALT = [
  { y: 1908, t: "CONSTITUTIONAL NEGOTIATIONS" },
  { y: 1925, t: "GRADUAL TRANSFER OF POWERS" },
  { y: 1942, t: "DEBATE OVER FULL SOVEREIGNTY" },
];

const Timeline: React.FC<{ f: number; t0: number; tAlt: number }> = ({ f, t0, tAlt }) => {
  const kR = ramp(f, t0, t0 + 120), kA = ramp(f, tAlt, tAlt + 110);
  const yR = 330, yA = 650, trunkY = 490;
  return (
    <g>
      <rect width={1920} height={1080} fill="#14110d" />
      <rect width={1920} height={1080} fill="url(#d-paper)" opacity={0.08} />
      {/* shared trunk to 1895, then the split */}
      <path d={`M90,${trunkY} H${yx(1895)}`} stroke={D.text} strokeWidth={6} />
      <circle cx={yx(1895)} cy={trunkY} r={16} fill={D.text} />
      <text x={yx(1895)} y={trunkY + 60} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={D.text}>1895</text>
      <path d={`M${yx(1895)},${trunkY} C${yx(1898)},${trunkY} ${yx(1897)},${yR} ${yx(1901)},${yR} H${yx(1895) + (yx(1950) - yx(1895)) * kR}`} fill="none" stroke={D.real} strokeWidth={6} />
      <path d={`M${yx(1895)},${trunkY} C${yx(1898)},${trunkY} ${yx(1897)},${yA} ${yx(1901)},${yA} H${yx(1895) + (yx(1950) - yx(1895)) * kA}`} fill="none" stroke={D.alt} strokeWidth={6} strokeDasharray="22 12" opacity={kA > 0 ? 1 : 0} />
      <text x={90} y={yR - 60} fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={8} fill={D.real}>REAL HISTORY</text>
      {kA > 0 ? <g opacity={ease(clamp(kA * 4))}>
        <text x={90} y={yA + 150} fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={8} fill={D.alt}>ALTERNATE HISTORY</text>
        <text x={90} y={yA + 186} fontFamily={SANS} fontWeight={600} fontSize={20} letterSpacing={6} fill={D.alt} opacity={0.85}>FICTIONAL · IMAGINED PATH · NO REAL DATES</text>
      </g> : null}
      {/* mass-movement band (real) */}
      {kR > 0.55 ? <g opacity={ease(clamp((kR - 0.55) * 5))}>
        <rect x={yx(1920)} y={yR - 14} width={yx(1942) - yx(1920)} height={28} rx={14} fill={D.real} opacity={0.35} />
        <text x={(yx(1920) + yx(1942)) / 2} y={yR + 62} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={21} letterSpacing={2} fill={D.real}>MASS MOVEMENTS · 1920s–40s</text>
      </g> : null}
      {REAL.map((e, i) => {
        const k = eout(clamp((kR - (e.y - 1895) / 55) * 8));
        if (k <= 0) return null;
        const up = i % 2 === 0;
        return <g key={e.y} opacity={k}>
          <circle cx={yx(e.y)} cy={yR} r={13 * k} fill={D.real} stroke="#14110d" strokeWidth={4} />
          <line x1={yx(e.y)} y1={yR + (up ? -18 : 18)} x2={yx(e.y)} y2={yR + (up ? -70 : 70)} stroke={D.real} strokeWidth={2} />
          <text x={yx(e.y)} y={yR + (up ? -82 : 108)} textAnchor="middle" fontFamily={SERIF} fontSize={38} fill={D.text}>{e.y}</text>
          <text x={yx(e.y)} y={yR + (up ? -124 : 138)} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={19} letterSpacing={1.5} fill={D.real}>{e.t}</text>
        </g>;
      })}
      {ALT.map((e) => {
        const k = eout(clamp((kA - (e.y - 1895) / 55) * 6));
        if (k <= 0) return null;
        return <g key={e.t} opacity={k}>
          <rect x={yx(e.y) - 13} y={yA - 13} width={26} height={26} transform={`rotate(45 ${yx(e.y)} ${yA})`} fill={D.alt} stroke="#14110d" strokeWidth={4} />
          <text x={yx(e.y)} y={yA + 62} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={21} letterSpacing={1.5} fill={D.alt}>{e.t}</text>
          <text x={yx(e.y)} y={yA + 92} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={D.alt} opacity={0.7}>imagined</text>
        </g>;
      })}
      {kA > 0.9 ? <text x={yx(1950) + 20} y={yA + 12} fontFamily={SERIF} fontSize={54} fill={D.alt} opacity={ease((kA - 0.9) * 10)}>?</text> : null}
    </g>
  );
};

/** One side of the fictional debate (left = GRADUAL REFORM, right = FULL INDEPENDENCE) */
const Side: React.FC<{ f: number; left: boolean; lit: number; t: number }> = ({ f, left, lit, t }) => {
  const x0 = left ? 0 : 960;
  const bg = left ? "#3a2a1c" : "#1a2a36";
  const acc = left ? D.real : D.alt;
  const p = left
    ? { outfit: "achkan" as const, skin: "#9a6a46", hair: "#6a6a66", head: "pagri" as const, headC: D.saffron, beard: "mustache" as const, c: "#3a2e28", c2: D.cotton, specs: true }
    : { outfit: "student" as const, skin: "#7a4e30", hair: "#1b1410", head: "none" as const, c: D.cotton, c2: D.maroon, beard: "none" as const };
  return (
    <g>
      <rect x={x0} y={0} width={960} height={1080} fill={bg} />
      <path d={`M${x0 + 480 - 160},0 L${x0 + 480 + 160},0 L${x0 + 480 + 360},1080 L${x0 + 480 - 360},1080 Z`} fill="url(#ar-shaft)" opacity={0.25 + 0.45 * lit} />
      <g opacity={0.5 + 0.5 * lit}>
        <Person {...p} x={x0 + 480} y={900} h={600} t={t} talk={lit > 0.6} aR={left ? 40 + 20 * lit : 60 + 60 * lit + Math.sin(f * 0.2) * 12 * lit} aL={left ? 10 : 20} facing={left ? 0.4 : -0.4} mood={left ? "neutral" : "stern"} />
        {/* lectern */}
        <path d={`M${x0 + 380},900 L${x0 + 400},700 L${x0 + 560},700 L${x0 + 580},900 Z`} fill={left ? D.wood : "#2a3a44"} />
        <rect x={x0 + 370} y={690} width={220} height={22} fill={left ? D.woodD : "#1a242c"} />
      </g>
      <rect x={x0 + 120} y={110} width={720} height={92} fill="rgba(0,0,0,0.5)" stroke={acc} strokeWidth={3} opacity={0.6 + 0.4 * lit} />
      <text x={x0 + 480} y={174} textAnchor="middle" fontFamily={SERIF} fontSize={58} fill={acc} letterSpacing={4} opacity={0.6 + 0.4 * lit}>{left ? "GRADUAL REFORM" : "FULL INDEPENDENCE"}</text>
      <text x={x0 + 480} y={244} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={22} letterSpacing={4} fill={D.text} opacity={0.5 + 0.4 * lit}>{left ? "“SELF-RULE, STEP BY STEP”" : "“SOVEREIGNTY, NOW”"}</text>
    </g>
  );
};

export const S6Movement: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cQ = wcue(21, 5, "S6");          // "Would the Indian independence movement…"
  const cL22 = wcue(22, 0, "S6");
  const cColonial = wcue(22, 14, "S6");
  const cPower = wcue(22, 22, "S6");
  const cWithdraw = wcue(22, 28, "S6");
  const cL23 = wcue(22, 33, "S6");       // timeline holds through the end of line 22
  const cDebate = wcue(23, 0, "S6");
  const cGradual = wcue(23, 4, "S6");
  const cFull = wcue(23, 8, "S6");
  // shot windows
  const A1 = cL22 + 6;                    // assembly → newspapers
  const B1 = cColonial + 4;               // newspapers → public meeting
  const C0 = cPower - 4;                  // timeline
  const D0 = cDebate - 10;                // debate
  void cL23; void cWithdraw;

  const oA = win(f, -20, A1 + 8), oB = win(f, A1 - 8, B1 + 8), oB2 = win(f, B1 - 8, C0 + 8), oC = win(f, C0 - 8, D0 + 8), oD = win(f, D0 - 8, dur + 30);
  const camZ = 1.05 + 0.08 * ramp(f, 0, A1);
  return (
    <AbsoluteFill style={{ background: "#0e0c0a" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs><DocDefs /><ArchDefs />
          <linearGradient id="s6-tl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity={0.75} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient>
          <linearGradient id="s6-bt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.7} /></linearGradient>
        </defs>

        {/* A — heated debate in the (fictional) chamber */}
        {oA > 0 ? <g opacity={oA}>
          <g transform={cam(camZ, 960 + Math.sin(f * 0.01) * 30, 560)}>
            <Chamber f={f} camX={-30 + f * 0.15} heat={ramp(f, 30, 90)} tone="warm" />
          </g>
          <Dust f={f} n={30} seed={6} op={0.35} />
          <rect x={0} y={0} width={1100} height={360} fill="url(#s6-tl)" />
          <Chapter f={f} t0={8} dur={A1 - 30} kicker="ALTERNATE HISTORY · 1900s" title={"REFORM OR COMPLETE\nINDEPENDENCE?"} x={120} y={200} />
          <Chip f={f} t0={cQ} x={1560} y={760} text="DRAMATISATION" c={D.alt} s={22} />
        </g> : null}

        {/* B — newspapers report the split (fictional mastheads) */}
        {oB > 0 ? <g opacity={oB}>
          <rect width={1920} height={1080} fill="#2a2018" />
          <rect width={1920} height={1080} fill="url(#d-paper)" opacity={0.12} />
          <Newspaper x={560} y={560} w={640} rot={-6} masthead="THE INDIAN HERALD" date="CALCUTTA, 1906" headline={"HOW FAST SHOULD\nBRITAIN LEAVE?"} sub="Assembly divided on pace of self-rule" k={ramp(f, A1 - 6, A1 + 18)} />
          <Newspaper x={1360} y={540} w={620} rot={5} masthead="THE DECCAN STAR" date="POONA, 1907" headline={"STUDENTS DEMAND\nFULL SOVEREIGNTY"} sub="Moderates urge patience" k={ramp(f, A1 + 30, A1 + 54)} />
        </g> : null}

        {/* B2 — a public gathering: students discuss constitutional rights */}
        {oB2 > 0 ? <g opacity={oB2}>
          <g transform={cam(1.0 + 0.06 * ramp(f, B1, C0), 960, 540)}>
            <Sky tone="day" sun={{ x: 1500, y: 220 }} />
            <Hills y={560} haze={0.7} seed={3} amp={40} layers={2} />
            <ColonialBuilding x={960} y={600} s={0.75} variant="court" haze={0.45} flag />
            <Ground y={600} c={D.dust} />
            <NeemTree x={180} y={640} s={1.1} haze={0.2} sway={Math.sin(f * 0.05)} />
            <Crowd x={120} y={720} w={1700} n={42} rows={4} h={190} seed={9} f={f} gesture />
            {/* students' platform */}
            <rect x={1180} y={760} width={460} height={60} fill={D.wood} />
            <rect x={1180} y={820} width={460} height={200} fill={D.woodD} />
            <rect x={1220} y={400} width={380} height={70} fill={D.cotton} stroke={D.maroon} strokeWidth={4} />
            <text x={1410} y={446} textAnchor="middle" fontFamily={SERIF} fontSize={32} fill={D.maroon}>STUDENTS’ DEBATING UNION</text>
            <Person outfit="student" skin="#8a5a3a" hair="#1b1410" c={D.cotton} c2={D.indigo} x={1340} y={770} h={330} t={f} talk aR={70 + Math.sin(f * 0.15) * 25} facing={-0.3} />
            <Person outfit="student" skin="#a87650" hair="#1b1410" head="topi" headC="#3a3a46" c={D.khadi} c2={D.maroon} x={1500} y={770} h={315} t={f} aR={10} hold="book" aL={40} facing={-0.5} />
            <Crowd x={-60} y={1110} w={2040} n={14} rows={1} h={300} seed={21} f={f} />
          </g>
          <rect x={0} y={700} width={1920} height={380} fill="url(#s6-bt)" />
          <Lower f={f} t0={B1 + 10} dur={C0 - B1 - 30} text="A STUDENTS’ MEETING" sub="FICTIONAL RECONSTRUCTION" />
        </g> : null}

        {/* C — two paths */}
        {oC > 0 ? <g opacity={oC}><Timeline f={f} t0={C0} tAlt={C0 + 70} /></g> : null}

        {/* D — the fictional debate */}
        {oD > 0 ? <g opacity={oD}>
          <Side f={f} left lit={ease(ramp(f, cGradual - 4, cGradual + 12)) * (1 - 0.6 * ease(ramp(f, cFull - 4, cFull + 10)))} t={f} />
          <Side f={f} left={false} lit={ease(ramp(f, cFull - 4, cFull + 12))} t={f} />
          <rect x={955} y={0} width={10} height={1080} fill="#0e0c0a" />
          <g transform="translate(960 470)">
            <circle r={62} fill="#0e0c0a" stroke={D.text} strokeWidth={3} />
            <text y={18} textAnchor="middle" fontFamily={SERIF} fontSize={50} fill={D.text}>vs</text>
          </g>
          <Chip f={f} t0={D0 + 10} x={960} y={880} text="FICTIONAL DEBATE · NO REAL LEADERS DEPICTED" c={D.text} s={20} />
        </g> : null}

        <Badge kind={oC > 0.5 ? "both" : "alt"} k={1} />
        <FilmLook f={f} />
        <Fades f={f} dur={dur} inF={0} outF={16} />
      </svg>
    </AbsoluteFill>
  );
};
