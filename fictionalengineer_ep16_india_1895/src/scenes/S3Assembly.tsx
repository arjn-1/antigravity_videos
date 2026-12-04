// S3 — INDIA GETS ITS FIRST SELF-GOVERNING GOVERNMENT (ALTERNATE HISTORY · FICTIONAL throughout)
// Shots: A representatives arrive at the new assembly building · B the chamber fills, powers appear as tags
// · C the FICTIONAL Premier's speech (dramatisation) · D the vote on a public-education bill, then a map
// of provinces receiving elected governments · E what India controls vs what Britain retains.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { D, SERIF, SANS, MONO } from "../doc/palette";
import { DocDefs, FilmLook, Chapter, Badge, Lower, Shafts, Dust, cam, ramp } from "../doc/kit";
import { Person, CAST, Crowd, SKIN } from "../doc/people";
import { ArchDefs, Sky, Hills, Ground, ColonialBuilding, AssemblyHall, assemblySeats, NeemTree } from "../doc/arch";
import { IndiaMap } from "../doc/map";
import { clamp, ease, eio, eout, lerp, rng } from "../kit/common";
import { wcue } from "../timing";

const win = (f: number, a: number, b: number, fi = 16, fo = 16) => Math.min(a <= 0 ? 1 : ease(ramp(f, a - fi / 2, a + fi / 2)), ease(1 - ramp(f, b - fo / 2, b + fo / 2)));

const OUT = ["achkan", "kurta", "frock", "achkan", "kurta", "student"] as const;
const HEADS = ["pagri", "topi", "none", "pagri", "cap", "pagri"] as const;
const CLR = ["#2f2a28", D.khadi, "#2a2c34", "#45383a", D.cotton, "#3a3f52", D.maroon, "#4a3a2a"];
const HC = ["#f2ede2", D.saffron, "#3a3a46", D.maroon, "#f2ede2", "#c98a2a"];

// ---------- members seated in the chamber, row by row with desk fronts (so they read as seated)
const Members: React.FC<{ f: number; camX: number; vote?: number; seed?: number }> = ({ f, camX, vote = 0, seed = 3 }) => {
  const seats = assemblySeats(48, 4);
  const r = rng(seed);
  const rows: React.ReactNode[] = [];
  for (let row = 0; row < 4; row++) {
    const ry = 580 + row * 95, half = 560 + row * 160, sag = -40 * (1 - row * 0.15);
    const people = seats.filter((s) => s.row === row).map((s, i) => {
      const k = Math.floor(r() * 6), h = 300 * s.s * 1.15;
      const up = vote > 0 && r() < 0.8 ? ease(clamp(vote * 1.4 - r() * 0.4)) : 0;
      return <Person key={i} x={s.x + camX} y={s.y + h * 0.5} h={h} outfit={OUT[k]} head={HEADS[k]} headC={HC[Math.floor(r() * HC.length)]} c={CLR[Math.floor(r() * CLR.length)]}
        c2={D.cotton} skin={SKIN[Math.floor(r() * SKIN.length)]} beard={r() < 0.5 ? "mustache" : r() < 0.3 ? "full" : "none"} facing={(960 - s.x) / 900}
        aR={lerp(10, 160, up)} eR={lerp(10, 10, up)} t={f + i * 3} lod={row < 2 ? "far" : "near"} />;
    });
    rows.push(<g key={row}>{people}
      <path d={`M${960 - half + camX},${ry + sag + 20} Q${960 + camX},${ry - sag * 1.2 + 20} ${960 + half + camX},${ry + sag + 20} L${960 + half + camX},${ry + sag + 110} Q${960 + camX},${ry - sag * 1.2 + 110} ${960 - half + camX},${ry + sag + 110} Z`} fill="#4a2e1a" />
      <path d={`M${960 - half + camX},${ry + sag + 20} Q${960 + camX},${ry - sag * 1.2 + 20} ${960 + half + camX},${ry + sag + 20}`} fill="none" stroke="#7a5030" strokeWidth={8} />
    </g>);
  }
  return <g>{rows}</g>;
};

// ---------- A: arrival outside the new assembly building
const ArrivalShot: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const z = lerp(1.0, 1.1, eio(t));
  return (
    <g>
      <Sky tone="dawn" sun={{ x: 1600, y: 300 }} drift={f} />
      <Hills y={640} c={D.greenD} haze={0.75} seed={7} amp={40} layers={2} />
      <g transform={cam(z, 960, 560)}>
        <ColonialBuilding x={960} y={690} s={0.95} variant="secretariat" haze={0.15} flag />
        <NeemTree x={180} y={760} s={1.1} sway={Math.sin(f * 0.03) * 3} />
        <NeemTree x={1760} y={760} s={1.0} seed={8} sway={Math.sin(f * 0.03 + 1) * 3} />
        <Ground y={690} c={D.sandL} />
        {/* steps */}
        {[0, 1, 2, 3].map((i) => <rect key={i} x={640 - i * 40} y={690 + i * 18} width={640 + i * 80} height={18} fill={i % 2 ? D.sand : D.sandL} />)}
        {/* representatives walking in, toward the building */}
        <Crowd x={200} y={840} w={1500} n={18} rows={2} h={300} seed={21} f={f} walk face={0.3} />
        {[0, 1, 2, 3].map((i) => {
          const k = OUT[i];
          return <Person key={i} x={420 + i * 330 + f * 0.8} y={1000 - (i % 2) * 30} h={520} outfit={k} head={HEADS[i]} headC={HC[i]} c={CLR[i]} c2={D.cotton} skin={SKIN[i]} beard={i % 2 ? "mustache" : "full"} walk={f * 0.16 + i} facing={0.4} t={f} />;
        })}
      </g>
      <Dust f={f} n={30} seed={9} op={0.35} />
    </g>
  );
};

// ---------- B: the chamber
const ChamberShot: React.FC<{ f: number; t: number; tags: number[] }> = ({ f, t, tags }) => {
  const camX = lerp(80, -80, eio(t)), z = lerp(1.04, 1.12, eio(t));
  const LAB = ["TAXATION", "EDUCATION", "INFRASTRUCTURE", "DOMESTIC POLICY"];
  return (
    <g>
      <g transform={cam(z, 960, 560)}>
        <AssemblyHall camX={camX} rows={5} f={f} />
        <Members f={f} camX={camX} />
      </g>
      {LAB.map((l, i) => {
        const k = eout(ramp(f, tags[i], tags[i] + 14));
        if (k <= 0) return null;
        const x = 300 + i * 440, y = 230;
        return <g key={l} opacity={k} transform={`translate(${x} ${y + (1 - k) * 20})`}>
          <rect x={-190} y={-40} width={380} height={64} rx={4} fill="rgba(12,10,8,0.7)" stroke={D.alt} strokeWidth={2} />
          <text x={0} y={4} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={5} fill={D.text}>{l}</text>
        </g>;
      })}
    </g>
  );
};

// ---------- C: the fictional Premier's speech
const SpeechShot: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const z = lerp(1.0, 1.06, eio(t));
  return (
    <g>
      <g transform={`${cam(1.35, 960, 480)}`}>
        <AssemblyHall camX={-40} rows={5} f={f} />
        <Members f={f} camX={-40} seed={5} />
      </g>
      <rect width={1920} height={1080} fill="#20150c" opacity={0.45} />
      <g transform={cam(z, 960, 600)}>
        {/* dispatch box + lectern */}
        <Person {...(CAST.premier as object)} x={1010} y={1180} h={1060} facing={-0.25} aL={10} aR={55 + Math.sin(f * 0.07) * 15} eR={45} talk t={f} />
        <rect x={700} y={840} width={620} height={320} fill="#4a2e1a" />
        <rect x={690} y={826} width={640} height={26} fill="#7a5030" />
        <rect x={900} y={800} width={120} height={30} fill={D.brass} />
        {Array.from({ length: 3 }).map((_, i) => <rect key={i} x={760 + i * 70} y={820} width={60} height={10} fill={D.paper} />)}
      </g>
      <Shafts x={260} n={3} w={140} ang={20} op={0.5} f={f} />
    </g>
  );
};

// ---------- D1: the vote
const VoteShot: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const camX = lerp(-60, 40, eio(t));
  const v = ramp(f, 10, 50);
  const ayes = Math.round(214 * ease(ramp(f, 30, 90))), noes = Math.round(61 * ease(ramp(f, 30, 90)));
  return (
    <g>
      <g transform={cam(1.08, 960, 560)}>
        <AssemblyHall camX={camX} rows={5} f={f} />
        <Members f={f} camX={camX} vote={v} seed={7} />
      </g>
      <g transform="translate(1440 300)" opacity={ease(ramp(f, 20, 36))} filter="url(#d-shadow)">
        <rect x={-300} y={-150} width={600} height={330} fill="url(#d-paper)" />
        <text x={0} y={-92} textAnchor="middle" fontFamily={SERIF} fontSize={36} fill={D.ink}>PUBLIC EDUCATION BILL</text>
        <text x={0} y={-58} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={18} letterSpacing={3} fill={D.sepia}>“A SCHOOL IN EVERY DISTRICT” · FICTIONAL</text>
        <rect x={-250} y={-40} width={500} height={2} fill={D.ink} />
        <text x={-230} y={20} fontFamily={MONO} fontSize={34} fill={D.ink}>AYES</text>
        <text x={230} y={20} textAnchor="end" fontFamily={MONO} fontSize={40} fill={D.ink}>{ayes}</text>
        <text x={-230} y={74} fontFamily={MONO} fontSize={34} fill={D.ink}>NOES</text>
        <text x={230} y={74} textAnchor="end" fontFamily={MONO} fontSize={40} fill={D.ink}>{noes}</text>
        <g opacity={ease(ramp(f, 92, 104))} transform={`rotate(-6) translate(0 130) scale(${1 + 0.3 * (1 - ease(ramp(f, 92, 104)))})`}>
          <rect x={-130} y={-34} width={260} height={56} fill="none" stroke={D.altD} strokeWidth={5} />
          <text x={0} y={6} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={6} fill={D.altD}>CARRIED</text>
        </g>
      </g>
    </g>
  );
};

// ---------- D2 + E: map of elected provincial governments, then the split of powers
const PROV_ORDER = ["bengal", "bombay", "madras", "punjab", "nwp", "cp", "assam"];
const MapShot: React.FC<{ f: number; t: number; split: number }> = ({ f, t, split }) => {
  const n = Math.floor(clamp(f / 14) * 0 + Math.min(PROV_ORDER.length, Math.floor(f / 14) + 1));
  const sk = ease(ramp(f, split, split + 24));
  const mx = lerp(960, 960, sk), ms = lerp(0.92, 0.82, sk);
  return (
    <g>
      <rect width={1920} height={1080} fill="#16130f" />
      <IndiaMap x={mx} y={500} s={ms * lerp(1.0, 1.04, t)} style="vintage" highlight={PROV_ORDER.slice(0, n)} provLabels labels={false} cities={["Delhi", "Bombay", "Calcutta", "Madras"]} f={f} id="s3m" />
      {sk > 0 ? <g opacity={sk}>
        <rect width={1920} height={1080} fill="#100d0a" opacity={0.55} />
        {/* left: India controls */}
        <g transform={`translate(${lerp(-200, 120, sk)} 200)`}>
          <rect x={0} y={0} width={720} height={560} fill="rgba(10,30,38,0.85)" stroke={D.alt} strokeWidth={3} />
          <text x={40} y={70} fontFamily={SANS} fontWeight={800} fontSize={24} letterSpacing={6} fill={D.alt}>INDIAN GOVERNMENT CONTROLS</text>
          {["Taxation & budgets", "Education", "Infrastructure", "Agriculture", "Public health", "Provincial administration"].map((l, i) => (
            <g key={l} opacity={ease(ramp(f, split + 10 + i * 6, split + 22 + i * 6))}>
              <circle cx={56} cy={130 + i * 70} r={9} fill={D.alt} />
              <text x={84} y={142 + i * 70} fontFamily={SERIF} fontSize={40} fill={D.text}>{l}</text>
            </g>
          ))}
        </g>
        {/* right: Britain retains */}
        <g transform={`translate(${lerp(2000, 1080, sk)} 200)`}>
          <rect x={0} y={0} width={720} height={560} fill="rgba(40,14,12,0.85)" stroke="#d98a7a" strokeWidth={3} />
          <text x={40} y={70} fontFamily={SANS} fontWeight={800} fontSize={24} letterSpacing={6} fill="#e8a898">BRITAIN RETAINS (INITIALLY)</text>
          {["Defence", "Foreign policy", "Imperial matters"].map((l, i) => (
            <g key={l} opacity={ease(ramp(f, split + 40 + i * 10, split + 54 + i * 10))}>
              <rect x={48} y={120 + i * 90} width={18} height={18} fill="#e8a898" />
              <text x={84} y={140 + i * 90} fontFamily={SERIF} fontSize={46} fill={D.text}>{l}</text>
            </g>
          ))}
          <text x={40} y={500} fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={4} fill="#e8a898" opacity={ease(ramp(f, split + 80, split + 96))}>NOT COMPLETE INDEPENDENCE</text>
        </g>
      </g> : null}
    </g>
  );
};

export const S3Assembly: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c9 = wcue(9, 0, "S3");
  const tags = [wcue(9, 8, "S3"), wcue(9, 9, "S3"), wcue(9, 10, "S3"), wcue(9, 12, "S3")];
  const c10 = wcue(10, 0, "S3"), c11 = wcue(11, 0, "S3"), c12 = wcue(12, 0, "S3");
  const cMap = wcue(11, 9, "S3"); // "...are being debated" → map
  const cDef = wcue(12, 6, "S3"); // "Britain still controls"
  const bA = c9 - 10, bB = c10 - 12, bC = c11 - 10, bD = cMap - 6;
  const oA = win(f, 0, bA), oB = win(f, bA, bB), oC = win(f, bB, bC), oD = win(f, bC, bD), oE = win(f, bD, dur + 20);
  return (
    <AbsoluteFill style={{ background: "#0c0a08" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs><DocDefs /><ArchDefs /></defs>
        {oA > 0 ? <g opacity={oA}><ArrivalShot f={f} t={clamp(f / bA)} /></g> : null}
        {oB > 0 ? <g opacity={oB}><ChamberShot f={f - bA} t={clamp((f - bA) / (bB - bA))} tags={tags.map((x) => x - bA)} /></g> : null}
        {oC > 0 ? <g opacity={oC}><SpeechShot f={f - bB} t={clamp((f - bB) / (bC - bB))} /></g> : null}
        {oD > 0 ? <g opacity={oD}><VoteShot f={f - bC} t={clamp((f - bC) / (bD - bC))} /></g> : null}
        {oE > 0 ? <g opacity={oE}><MapShot f={f - bD} t={clamp((f - bD) / (dur - bD))} split={cDef - bD - 30} /></g> : null}

        <Chapter f={f} t0={20} dur={bA - 40} kicker="ALTERNATE HISTORY" title={"Indian self-government\nbegins"} x={110} y={230} />
        <Lower f={f} t0={bA + 10} dur={bB - bA - 30} text="THE NATIONAL ASSEMBLY" sub="FICTIONAL · STYLISED RECONSTRUCTION" y={820} x={60} />
        <Lower f={f} t0={bB + 8} dur={bC - bB - 20} text="DRAMATISATION · FICTIONAL PREMIER" sub="NOT A REAL PERSON OR SPEECH" y={190} x={60} />
        <Lower f={f} t0={bD + 10} dur={cDef - bD - 50} text="ELECTED" sub="PROVINCIAL GOVERNMENTS" y={500} x={30} />
        <Badge kind="alt" k={1} />
        <FilmLook f={f} />
      </svg>
    </AbsoluteFill>
  );
};
