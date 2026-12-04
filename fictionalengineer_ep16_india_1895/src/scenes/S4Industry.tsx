// S4 — COULD INDIA HAVE DEVELOPED FASTER? (alternate / speculative). Painterly industrial reconstruction:
// mill exterior at dawn → loom hall with the (fictional) engineer and a list of priorities →
// a pan across a rail yard, port and engineering college → map: real 1895 railways + fictional extra links →
// pull back from the mill to a poor village: the limits (resources, poverty, land, cost).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Chapter, Badge, Shafts, Dust, Lower, cam, ramp } from "../doc/kit";
import { Person, CAST, Crowd } from "../doc/people";
import { ArchDefs, Sky, Hills, Ground, Mill, LoomRow, BeltDrive, Gear, Ship, Port, School, SteamTrain, Track, StationShed, Village, NeemTree, IrrigationCanal } from "../doc/arch";
import { IndiaMap, Marker, cityXY, BOX } from "../doc/map";
import { D, SERIF, SANS, MONO } from "../doc/palette";
import { clamp, ease, eio } from "../kit/common";
import { wcue } from "../timing";

const vis = (f: number, a: number, b: number, fi = 18, fo = 18) => Math.min(fi ? clamp((f - a) / fi) : 1, fo ? 1 - clamp((f - b) / fo) : 1);

const Chip: React.FC<{ x: number; y: number; k: number; text: string; c?: string }> = ({ x, y, k, text, c = D.alt }) => {
  if (k <= 0) return null;
  const w = text.length * 23 + 56;
  return (
    <g opacity={ease(k)} transform={`translate(${x} ${y + (1 - ease(k)) * 20})`}>
      <rect x={0} y={-40} width={w} height={56} rx={4} fill="rgba(10,8,6,0.66)" stroke={c} strokeWidth={2} />
      <text x={25} y={-3} fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={4} fill={c}>{text}</text>
    </g>
  );
};

export const S4Industry: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c14 = wcue(14, 0, "S4");
  const cB = wcue(14, 4, "S4");          // prioritise → loom hall
  const cInd = wcue(14, 6, "S4"), cEdu = wcue(14, 7, "S4"), cIrr = wcue(14, 8, "S4"), cInf = wcue(14, 10, "S4");
  const cC = wcue(14, 11, "S4");         // More investment → pan across rail yard / port / college
  const cTrain = wcue(14, 19, "S4");     // technical training
  const cD = wcue(14, 21, "S4");         // Cities might develop → map
  const cNew = wcue(14, 25, "S4");
  const cE = wcue(15, 0, "S4") + 6;      // But faster development … → village
  const cRes = wcue(15, 10, "S4"), cPov = wcue(15, 12, "S4"), cLand = wcue(15, 14, "S4"), cCost = wcue(15, 19, "S4");

  // ---------- shot A: mill exterior at dawn ----------
  const oA = vis(f, -1, cB - 10, 0);
  const zA = 1 + 0.08 * eio(ramp(f, 0, cB));
  // ---------- shot B: loom hall ----------
  const oB = vis(f, cB - 10, cC - 10);
  const xB = 40 * eio(ramp(f, cB, cC));
  // ---------- shot C: pan ----------
  const oC = vis(f, cC - 10, cD - 10);
  const panC = eio(ramp(f, cC - 10, cD));
  // ---------- shot D: map ----------
  const oD = vis(f, cD - 10, cE - 10);
  const zD = 1 + 0.12 * eio(ramp(f, cD, cE));
  // ---------- shot E: village ----------
  const oE = vis(f, cE - 10, dur + 30, 18, 0);
  const pullE = eio(ramp(f, cE - 10, cE + 150));

  const altK = ramp(f, cB - 10, cB + 10) * (1 - ramp(f, cE - 10, cE + 5));

  return (
    <AbsoluteFill style={{ background: "#120e0a" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs><DocDefs /><ArchDefs /></defs>

        {oA > 0 ? <g opacity={oA}>
          <g transform={cam(zA, 960, 560)}>
            <Sky tone="dawn" sun={{ x: 1500, y: 360 }} drift={f * 0.15} />
            <Hills y={640} c={D.green} haze={0.65} seed={4} />
            <Ground y={720} c={D.earth} />
            <Mill x={980} y={760} s={0.85} f={f} chimneys={2} lit />
            <NeemTree x={180} y={860} s={1.1} sway={Math.sin(f * 0.03) * 2} />
            <rect x={-100} y={760} width={2200} height={60} fill={D.dust} opacity={0.6} />
            <Crowd x={250} y={930} w={1500} n={14} rows={2} h={200} f={f} walk seed={7} />
          </g>
          <Shafts x={1300} y={-60} n={4} w={110} ang={-22} op={0.5} f={f} />
          <Dust f={f} n={30} seed={2} op={0.35} />
        </g> : null}

        {oB > 0 ? <g opacity={oB}>
          <rect width={1920} height={1080} fill="#3a2c20" />
          <g transform={`translate(${-xB} 0)`}>
            {/* back wall with tall windows */}
            {Array.from({ length: 8 }).map((_, i) => <g key={i}>
              <rect x={60 + i * 250} y={90} width={130} height={300} rx={60} fill="#e8d2a0" opacity={0.85} />
              <rect x={122 + i * 250} y={90} width={6} height={300} fill="#3a2c20" />
            </g>)}
            <rect x={-100} y={420} width={2200} height={30} fill="#2a2018" />
            <BeltDrive x={180} y={460} f={f} n={6} />
            <Gear x={1780} y={300} r={90} f={f} />
            <Gear x={1660} y={380} r={50} f={-f * 1.8} />
            <LoomRow x={120} y={700} s={0.65} f={f} n={8} haze={0.35} />
            <LoomRow x={60} y={880} s={0.9} f={f + 13} n={7} />
            <Person {...CAST.engineer} x={1420} y={960} h={560} aL={58} eL={50} hold="paper" facing={-0.5} t={f} />
            <Person {...CAST.engineer} outfit="worker" head="pagri" headC={D.saffron} beard="none" skin="#7a4e30" x={1040} y={930} h={470} aR={40} eR={40} facing={0.6} t={f} />
          </g>
          <Shafts x={80} y={60} n={7} w={120} ang={14} op={0.8} f={f} />
          <Dust f={f} n={50} seed={5} op={0.5} area={[0, 80, 1920, 800]} />
          <Chip x={110} y={200} k={ramp(f, cInd - 4, cInd + 10)} text="LOCAL INDUSTRY" />
          <Chip x={110} y={272} k={ramp(f, cEdu - 4, cEdu + 10)} text="EDUCATION" />
          <Chip x={110} y={344} k={ramp(f, cIrr - 4, cIrr + 10)} text="IRRIGATION" />
          <Chip x={110} y={416} k={ramp(f, cInf - 4, cInf + 10)} text="INFRASTRUCTURE" />
        </g> : null}

        {oC > 0 ? <g opacity={oC}>
          <Sky tone="day" sun={{ x: 400, y: 180 }} drift={f * 0.2} />
          <g transform={`translate(${-panC * 900} 0)`}><Hills y={560} haze={0.6} seed={8} /><g transform="translate(1900 0)"><Hills y={560} haze={0.6} seed={9} /></g></g>
          <g transform={`translate(${-panC * 2600} 0)`}>
            <rect x={-200} y={600} width={5400} height={600} fill={D.dust} />
            {/* rail yard (left) */}
            <StationShed x={500} y={760} s={0.55} haze={0.3} />
            <Track y={820} x0={-200} x1={1900} />
            <SteamTrain x={900 + (f - cC) * 1.2} y={820} s={0.75} f={f} wheelPhase={f * 0.12} cars={3} />
            <Crowd x={80} y={930} w={1200} n={10} rows={1} h={250} f={f} seed={12} gesture />
            {/* port (middle) */}
            <g transform="translate(1700 0)">
              <rect x={-100} y={620} width={1500} height={300} fill={D.water} />
              <Ship x={350} y={700} s={0.6} f={f} />
              <Ship x={1000} y={710} s={0.55} kind="sailing" f={f} />
              <Port x={0} y={760} f={f} cranes={3} />
            </g>
            {/* engineering college (right) */}
            <g transform="translate(3200 0)">
              <School x={300} y={780} s={0.7} label="COLLEGE OF ENGINEERING" />
              <Crowd x={0} y={950} w={700} n={8} rows={1} h={260} f={f} seed={21} />
              <Person {...CAST.engineer} x={760} y={1000} h={480} aL={40} eL={60} hold="book" facing={-0.4} t={f} />
            </g>
          </g>
          <Lower f={f} t0={cC + 6} dur={cTrain - cC - 10} text="RAILWAYS · PORTS · MANUFACTURING" sub="ALTERNATE TIMELINE · RECONSTRUCTION" y={170} />
          <Lower f={f} t0={cTrain - 2} dur={cD - cTrain - 12} text="TECHNICAL TRAINING" sub="ALTERNATE TIMELINE · RECONSTRUCTION" y={170} />
        </g> : null}

        {oD > 0 ? <g opacity={oD}>
          <rect width={1920} height={1080} fill="#1c1712" />
          <g transform={`translate(960 540) scale(${zD}) translate(-960 -540)`}>
            <IndiaMap x={1060} y={520} s={0.95} style="vintage" rails={ease(ramp(f, cD - 10, cD + 40))} altRails={ease(ramp(f, cD + 30, cNew + 40))} f={f} id="s4map" provLabels={false} />
            {[["Ahmedabad", "TEXTILES"], ["Calcutta", "JUTE · ENGINEERING"], ["Nagpur", "NEW WORKS"], ["Bangalore", "NEW WORKS"]].map(([k, lab], i) => {
              const p = cityXY(k);
              const sx = 1060 + (p.x - BOX.w / 2) * 0.95, sy = 520 + (p.y - BOX.h / 2) * 0.95;
              const kk = ramp(f, cNew + i * 8, cNew + i * 8 + 14);
              return kk > 0 ? <g key={k} opacity={kk}><Marker x={sx} y={sy} label={lab} c={D.altD} f={f} s={1} /></g> : null;
            })}
          </g>
          {/* legend */}
          <g transform="translate(90 640)">
            <rect x={0} y={0} width={470} height={180} rx={6} fill="rgba(239,227,198,0.92)" stroke={D.sepia} strokeWidth={2} />
            <path d="M30,50 h80" stroke={D.ink} strokeWidth={6} />
            <text x={130} y={58} fontFamily={SANS} fontWeight={700} fontSize={22} fill={D.ink}>REAL RAILWAYS, c.1895</text>
            <path d="M30,110 h80" stroke={D.altD} strokeWidth={6} strokeDasharray="14 8" opacity={ramp(f, cD + 30, cD + 50)} />
            <text x={130} y={118} fontFamily={SANS} fontWeight={700} fontSize={22} fill={D.altD} opacity={ramp(f, cD + 30, cD + 50)}>IMAGINED NEW LINKS</text>
            <text x={130} y={148} fontFamily={SANS} fontWeight={600} fontSize={17} fill={D.altD} opacity={ramp(f, cD + 30, cD + 50)}>ALTERNATE HISTORY · FICTIONAL</text>
          </g>
          <g opacity={ramp(f, cNew + 30, cNew + 50)} transform="translate(1560 160) rotate(-6)">
            <rect x={-170} y={-40} width={340} height={64} fill="none" stroke={D.real} strokeWidth={4} />
            <text x={0} y={4} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={4} fill={D.real}>POSSIBLE · NOT CERTAIN</text>
          </g>
        </g> : null}

        {oE > 0 ? <g opacity={oE}>
          <g transform={cam(1.55 - 0.55 * pullE, 960 + 300 * (1 - pullE), 560 - 160 * (1 - pullE))}>
            <Sky tone="day" sun={{ x: 1600, y: 200 }} drift={f * 0.15} />
            <Hills y={600} haze={0.6} seed={3} />
            <Ground y={640} c={D.dust} />
            <Mill x={1260} y={660} s={0.5} f={f} haze={0.35} />
            <IrrigationCanal y={700} x0={-200} x1={2200} flow={f} w={30} fill={0.3} haze={0.3} />
            <Village x={700} y={880} s={0.9} seed={6} />
            <NeemTree x={1650} y={900} s={1.1} />
            <Person {...CAST.farmer} x={1200} y={1010} h={480} facing={0.4} mood="worried" t={f} />
          </g>
          <Chip x={110} y={170} k={ramp(f, cRes - 4, cRes + 10)} text="LIMITED RESOURCES" c={D.real} />
          <Chip x={110} y={242} k={ramp(f, cPov - 4, cPov + 10)} text="DEEP POVERTY" c={D.real} />
          <Chip x={110} y={314} k={ramp(f, cLand - 4, cLand + 10)} text="UNEQUAL LAND OWNERSHIP" c={D.real} />
          <Chip x={110} y={386} k={ramp(f, cCost - 4, cCost + 10)} text="THE COST OF INDUSTRY" c={D.real} />
          {/* a ledger page sliding in */}
          <g opacity={ramp(f, cCost, cCost + 20)} transform={`translate(${1460 + (1 - ease(ramp(f, cCost, cCost + 20))) * 200} 360) rotate(4)`}>
            <rect x={-200} y={-200} width={400} height={300} fill={D.paper} stroke={D.paperD} strokeWidth={3} />
            <text x={0} y={-150} textAnchor="middle" fontFamily={SERIF} fontSize={34} fill={D.ink}>BUDGET · 1896</text>
            {["Mills & works", "Railways", "Schools", "Irrigation", "Famine reserve"].map((t, i) => (
              <g key={t}><text x={-170} y={-100 + i * 42} fontFamily={MONO} fontSize={20} fill={D.ink}>{t}</text>
                <text x={170} y={-100 + i * 42} textAnchor="end" fontFamily={MONO} fontSize={20} fill={i === 4 ? D.redD : D.ink}>{["Rs ?", "Rs ?", "Rs ?", "Rs ?", "Rs ?"][i]}</text></g>
            ))}
            <text x={0} y={90} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={15} letterSpacing={2} fill={D.altD}>ILLUSTRATIVE · FICTIONAL</text>
          </g>
        </g> : null}

        <Chapter f={f} t0={8} dur={c14 + 60} kicker="CHAPTER FOUR · THE ECONOMY" title={"EARLIER INDUSTRIAL\nGROWTH?"} />
        <Badge kind="alt" k={altK} x={1380} y={60} />
        <FilmLook f={f} warm={1} />
        {f < 12 ? <rect width={1920} height={1080} fill="#000" opacity={1 - f / 12} /> : null}
        {f > dur - 14 ? <rect width={1920} height={1080} fill="#000" opacity={(f - (dur - 14)) / 14} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
