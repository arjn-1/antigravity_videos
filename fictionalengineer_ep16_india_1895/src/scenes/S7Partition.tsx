// S7 — WOULD PARTITION STILL HAPPEN? (the suspense point; slow, dark, neutral)
// A: title over a dim night map · B: REAL — Bengal 1905, separate electorates 1909 ·
// C: REAL — the many factors behind 1947 (no border drawn) · D: ALT — a fictional federal assembly ·
// E: ALT — three possible arrangements, each with a question mark: "possibly… but far from certain".
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Badge, Dust, Chapter, Fades, cam, ramp } from "../doc/kit";
import { ArchDefs } from "../doc/arch";
import { IndiaMap, Marker, cityXY, proj, BOX, PROVINCES } from "../doc/map";
import { CAST, Person } from "../doc/people";
import { D, SERIF, SANS } from "../doc/palette";
import { Chamber, win, Chip, Title } from "../doc/x_s67";
import { clamp, ease, eout } from "../kit/common";
import { wcue } from "../timing";

const ALL = Object.keys(PROVINCES).filter((k) => !PROVINCES[k].princely);
const TONES: Record<string, string> = { punjab: "#c9a24a", nwp: "#8a9a5a", bengal: "#5a8aa0", assam: "#7a9a8a", bombay: "#a8705a", madras: "#9a7a9a", cp: "#b0905a" };

/** map-local point → screen, for an IndiaMap drawn at (mx,my) scale ms */
const toS = (p: { x: number; y: number }, mx: number, my: number, ms: number) => ({ x: mx + (p.x - BOX.w / 2) * ms, y: my + (p.y - BOX.h / 2) * ms });

const Card: React.FC<{ f: number; t0: number; x: number; title: string; kind: 0 | 1 | 2; glow: number; id: string }> = ({ f, t0, x, title, kind, glow, id }) => {
  const k = eout(clamp((f - t0) / 18));
  if (k <= 0) return null;
  const ms = 0.36, mx = 0, my = -40;
  const jit = Math.sin(f * 0.07 + x) * 3;
  return (
    <g transform={`translate(${x} ${500 + (1 - k) * 40 + jit})`} opacity={k}>
      <rect x={-250} y={-260} width={500} height={560} rx={10} fill="#141a22" stroke={kind === 2 ? "#b0705a" : D.alt} strokeWidth={2 + 2 * glow} opacity={0.95} />
      <IndiaMap x={mx} y={my} s={ms} style="night" id={id} labels={false} cartouche={false} compass={false} grid={false} rivers={false} paper={false} sea={false}
        provinces={kind !== 0} highlight={kind === 1 ? ALL : []} hl={D.alt} hlK={0.8} />
      {kind === 0 ? (() => { const d = toS(cityXY("Delhi"), mx, my, ms); return <g><circle cx={d.x} cy={d.y} r={14} fill={D.alt} /><circle cx={d.x} cy={d.y} r={26} fill="none" stroke={D.alt} strokeWidth={2} />{ALL.map((p, i) => { const l = PROVINCES[p].label; const q = toS(proj(l[0], l[1]), mx, my, ms); return <line key={i} x1={d.x} y1={d.y} x2={q.x} y2={q.y} stroke={D.alt} strokeWidth={2} opacity={0.6} />; })}</g>; })() : null}
      {kind === 1 ? ALL.map((p) => { const l = PROVINCES[p].label; const q = toS(proj(l[0], l[1]), mx, my, ms); return <circle key={p} cx={q.x} cy={q.y} r={8} fill={D.text} />; }) : null}
      {kind === 2 ? <g opacity={0.9}>
        {/* abstract fracture lines — NOT a historical border */}
        <path d="M-120,-170 l30,40 l-20,30 l35,45 l-15,40 l25,40" fill="none" stroke="#d9805a" strokeWidth={4} strokeDasharray="10 8" />
        <path d="M110,-60 l-30,30 l20,35 l-25,30 l15,30" fill="none" stroke="#d9805a" strokeWidth={4} strokeDasharray="10 8" />
      </g> : null}
      <text x={0} y={-140} textAnchor="middle" fontFamily={SERIF} fontSize={150} fill={D.text} opacity={0.14 + 0.1 * Math.sin(f * 0.08 + x)}>?</text>
      <text x={0} y={230} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={28} letterSpacing={3} fill={kind === 2 ? "#d9a08a" : D.alt}>{title}</text>
      <text x={0} y={270} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={18} letterSpacing={4} fill={D.text} opacity={0.6}>POSSIBLE OUTCOME ?</text>
    </g>
  );
};

export const S7Partition: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cPart = wcue(24, 6, "S7");
  const L25 = wcue(25, 0, "S7"), c1905 = wcue(25, 5, "S7"), c1909 = wcue(25, 9, "S7"), cElect = wcue(25, 14, "S7");
  const L26 = wcue(26, 0, "S7");
  const cF = [wcue(26, 12, "S7"), wcue(26, 14, "S7"), wcue(26, 16, "S7"), wcue(26, 19, "S7")];
  const L27 = wcue(27, 0, "S7"), cPS = wcue(27, 14, "S7"), cPA = wcue(27, 15, "S7"), cMP = wcue(27, 18, "S7");
  const L28 = wcue(28, 0, "S7"), cPoss = wcue(28, 4, "S7"), cFar = wcue(28, 8, "S7"), cDiv = wcue(28, 11, "S7");
  const A1 = L25 - 6, C0 = L26 - 6, D0 = L27 - 8, E0 = L28 - 12;

  const oAB = win(f, -10, C0 + 10, 18), oC = win(f, C0 - 10, D0 + 10, 18), oD = win(f, D0 - 10, E0 + 10, 18), oE = win(f, E0 - 10, dur + 30, 18);
  // map camera: wide → push into Bengal → back out
  const zB = ramp(f, A1, A1 + 90) * (1 - ramp(f, C0 - 40, C0 + 10));
  const mapZ = 1.0 + 0.04 * ramp(f, 0, A1) + 0.55 * ease(zB);
  const bengal = cityXY("Calcutta");
  const fx = 960 + (bengal.x - BOX.w / 2) * 0.95 * ease(zB) * 0.9, fy = 540 + (bengal.y - BOX.h / 2) * 0.95 * ease(zB) * 0.9;
  const factors = ["POLITICAL DISAGREEMENTS", "COMPETING NATIONALISMS", "COLONIAL POLICIES", "FAILURES OF NEGOTIATION"];
  const fpos = [[300, 300], [1620, 300], [300, 760], [1620, 760]];
  return (
    <AbsoluteFill style={{ background: "#07090d" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs><DocDefs /><ArchDefs /><linearGradient id="s7-tl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity={0.75} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
        <rect width={1920} height={1080} fill="#07090d" />

        {/* A + B — the map; real history of 1905 / 1909 */}
        {oAB > 0 ? <g opacity={oAB}>
          <rect width={1920} height={1080} fill="#0f1a26" />
          <g transform={cam(mapZ, fx, fy)}>
            <IndiaMap x={960} y={540} s={0.95} style="night" id="s7a" f={f} labels={f > A1} cities={["Calcutta", "Dacca", "Delhi", "Bombay", "Madras", "Lahore"]}
              provinces provLabels={f > A1 + 20} highlight={f > c1905 - 10 ? ["bengal"] : []} hl={D.real} hlK={ease(ramp(f, c1905 - 10, c1905 + 20))} cartouche={false} />
            {f > c1905 - 4 ? (() => { const p = toS(cityXY("Calcutta"), 960, 540, 0.95); return <Marker x={p.x - 30} y={p.y - 70} c={D.real} f={f} />; })() : null}
          </g>
          <rect width={1920} height={1080} fill="#000" opacity={0.45 * (1 - ramp(f, 40, 140))} />
          {f < A1 + 20 ? <g opacity={ease(ramp(f, 10, 40)) * (1 - ramp(f, A1 - 10, A1 + 20))}>
            <Title x={960} y={520} text="WOULD PARTITION" s={110} />
            <Title x={960} y={650} text="STILL HAPPEN?" s={110} c={D.real} />
            <rect x={760} y={690} width={400 * ease(ramp(f, cPart - 10, cPart + 20))} height={3} fill={D.real} />
          </g> : null}
          {f > c1909 - 6 ? <g opacity={ease(ramp(f, c1909 - 6, c1909 + 14))}>
            <rect x={1260} y={360} width={600} height={200} rx={8} fill="rgba(8,10,14,0.82)" stroke={D.real} strokeWidth={2} />
            <text x={1290} y={420} fontFamily={SERIF} fontSize={46} fill={D.real}>1909</text>
            <text x={1290} y={470} fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={2} fill={D.text}>MORLEY–MINTO REFORMS</text>
            <text x={1290} y={520} fontFamily={SANS} fontWeight={500} fontSize={24} letterSpacing={1} fill={D.text} opacity={ease(ramp(f, cElect - 4, cElect + 12))}>Separate electorates for Muslims</text>
          </g> : null}
          {f > c1905 - 10 ? <g opacity={ease(ramp(f, c1905 - 10, c1905 + 10))}>
            <rect x={1260} y={170} width={600} height={140} rx={8} fill="rgba(8,10,14,0.82)" stroke={D.real} strokeWidth={2} />
            <text x={1290} y={230} fontFamily={SERIF} fontSize={46} fill={D.real}>1905</text>
            <text x={1290} y={280} fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={2} fill={D.text}>PARTITION OF BENGAL</text>
          </g> : null}
        </g> : null}

        {/* C — the factors behind 1947 (real), map without any border drawn */}
        {oC > 0 ? <g opacity={oC}>
          <rect width={1920} height={1080} fill="#0f1a26" />
          <g transform={cam(1 + 0.05 * ramp(f, C0, D0), 960, 540)}>
            <IndiaMap x={960} y={540} s={0.9} style="night" id="s7c" f={f} labels={false} provinces highlight={ALL.filter((_, i) => ((f - C0) / 25 | 0) % ALL.length === i || f > cF[0])} hl={D.real} hlK={0.35} cartouche={false} compass={false} />
          </g>
          {ALL.map((p, i) => { const l = PROVINCES[p].label; const q = toS(proj(l[0], l[1]), 960, 540, 0.9); return <circle key={p} cx={q.x} cy={q.y} r={10} fill={TONES[p]} opacity={0.7 * ease(ramp(f, C0 + i * 6, C0 + i * 6 + 20))} />; })}
          <g opacity={ease(ramp(f, C0, C0 + 20))}>
            <text x={960} y={120} textAnchor="middle" fontFamily={SERIF} fontSize={74} fill={D.real}>1947</text>
            <text x={960} y={165} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={24} letterSpacing={6} fill={D.text}>THE DIVISION OF BRITISH INDIA · MANY CAUSES</text>
          </g>
          {factors.map((t, i) => <Chip key={t} f={f} t0={cF[i] - 4} x={fpos[i][0]} y={fpos[i][1]} text={t} c={D.real} s={26} />)}
        </g> : null}

        {/* D — a fictional federal assembly negotiates */}
        {oD > 0 ? <g opacity={oD}>
          <g transform={cam(1.08 + 0.06 * ramp(f, D0, E0), 960, 560)}>
            <Chamber f={f} camX={20 - (f - D0) * 0.2} tone="cool" heat={0.5} seed={11} />
            <g transform="translate(0 0)"><Person {...CAST.premier} x={960} y={560} h={200} t={f} aR={14} /></g>
          </g>
          <rect width={1920} height={1080} fill="#0a1420" opacity={0.25} />
          <rect x={0} y={0} width={1100} height={360} fill="url(#s7-tl)" />
          <Chapter f={f} t0={D0 + 6} dur={E0 - D0 - 40} kicker="ALTERNATE HISTORY · FICTIONAL" title={"A FEDERAL ASSEMBLY\nNEGOTIATES"} x={120} y={200} />
          <Chip f={f} t0={cPS - 4} x={1450} y={300} text="POWER-SHARING" />
          <Chip f={f} t0={cPA - 4} x={1450} y={400} text="PROVINCIAL AUTONOMY" />
          <Chip f={f} t0={cMP - 4} x={1450} y={500} text="MINORITY PROTECTIONS" />
        </g> : null}

        {/* E — several possible arrangements */}
        {oE > 0 ? <g opacity={oE}>
          <rect width={1920} height={1080} fill="#0b0f15" />
          <Dust f={f} n={40} seed={17} op={0.3} c="#cfe0ea" />
          <text x={960} y={175} textAnchor="middle" fontFamily={SERIF} fontSize={58} fill={D.text} opacity={ease(ramp(f, E0, E0 + 20))}>Could earlier self-rule prevent Partition?</text>
          <Card f={f} t0={E0 + 10} x={420} title="STRONG CENTRE" kind={0} glow={ramp(f, cPoss, cPoss + 15) * (1 - ramp(f, cFar, cFar + 15))} id="c0" />
          <Card f={f} t0={E0 + 24} x={960} title="LOOSE FEDERATION" kind={1} glow={ramp(f, cPoss, cPoss + 15) * (1 - ramp(f, cFar, cFar + 15))} id="c1" />
          <Card f={f} t0={E0 + 38} x={1500} title="PARTITION STILL HAPPENS" kind={2} glow={ramp(f, cFar, cFar + 15)} id="c2" />
          {f > cPoss - 4 ? <g opacity={ease(ramp(f, cPoss - 4, cPoss + 14))}>
            <text x={1120} y={880} textAnchor="end" fontFamily={SERIF} fontSize={48} fill={D.alt} fontStyle="italic">Possibly…</text>
          </g> : null}
          {f > cFar - 4 ? <text x={1140} y={880} fontFamily={SERIF} fontSize={48} fill={D.text} fontStyle="italic" opacity={ease(ramp(f, cFar - 4, cFar + 14))}>but far from certain.</text> : null}
          {f > cDiv ? <rect width={1920} height={1080} fill="#000" opacity={0.18 * ease(ramp(f, cDiv, cDiv + 60))} /> : null}
        </g> : null}

        <Badge kind={f < D0 ? "real" : "alt"} k={ramp(f, A1 - 10, A1 + 10)} />
        <FilmLook f={f} grain={0.08} />
        <Fades f={f} dur={dur} inF={14} outF={18} />
      </svg>
    </AbsoluteFill>
  );
};
