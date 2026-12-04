// S9 — WHAT MIGHT INDIA LOOK LIKE TODAY? (≈5:06–5:41). ALTERNATE HISTORY · FICTIONAL throughout.
// (A) years rush forward to TODAY; (B) four "then → one possible now" wipe-morphs: railway station →
// transport hub, secretariat → modern parliament, mill → modern factory, school → campus; (C) three
// possible outcomes as cards over a modern skyline; (D) the counterweight: the sky turns stormy and each
// card flips to its shadow side; (E) "ONE DECISION. MANY POSSIBLE FUTURES."
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Letterbox, Badge, Chapter, Lower, Dust, cam, ramp } from "../doc/kit";
import { D, W, H, SERIF, SANS } from "../doc/palette";
import { ArchDefs, Sky, Hills, Ground, ColonialBuilding, StationShed, SteamTrain, Track, Mill, School, ModernSkyline, ModernStation, ModernCampus, NeemTree } from "../doc/arch";
import { Crowd } from "../doc/people";
import { clamp, ease, eio, eout, lerp } from "../kit/common";

const xf = (f: number, a: number, len = 14) => ease(clamp((f - a) / len));

/** Original generic modern parliament: wide low colonnaded hall with a shallow glass dome. Base y. */
const ModernParliament: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-760} y={-40} width={1520} height={40} fill="#c9c2b4" />
    <rect x={-720} y={-300} width={1440} height={260} fill="#ece6da" />
    <rect x={-720} y={-310} width={1440} height={24} fill="#d8d0c0" />
    {Array.from({ length: 25 }).map((_, i) => <rect key={i} x={-700 + i * 58} y={-286} width={16} height={246} fill="#f8f4ec" />)}
    <rect x={-720} y={-286} width={1440} height={246} fill="url(#ar-glass)" opacity={0.35} />
    <path d="M-330,-310 Q0,-560 330,-310 Z" fill="#9fc4d4" />
    <path d="M-330,-310 Q0,-560 330,-310 Z" fill="url(#ar-glass)" opacity={0.7} />
    {Array.from({ length: 9 }).map((_, i) => { const a = Math.PI * (i + 1) / 10; return <path key={i} d={`M0,-310 L${-Math.cos(a) * 330},${-310 - Math.sin(a) * 250}`} stroke="#e8eef0" strokeWidth={4} opacity={0.7} />; })}
    <rect x={-360} y={-320} width={720} height={14} fill="#d8d0c0" />
    {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-200 + i * 60} y={-34} width={44} height={6} fill="#b0a898" />)}
  </g>
);

/** Original generic modern factory: long white sheds, solar roof, clean stacks. Base y. */
const ModernFactory: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-620, -160, 300].map((bx, i) => <g key={i}>
      <rect x={bx} y={-240} width={420} height={240} fill="#eef0ee" />
      <rect x={bx + 300} y={-240} width={120} height={240} fill="#d4d8d6" />
      {Array.from({ length: 5 }).map((_, k) => <g key={k} transform={`translate(${bx + 10 + k * 80} -246) skewX(-28)`}><rect x={0} y={-34} width={70} height={34} fill="#2a3f6a" stroke="#c9d4dc" strokeWidth={2} /><path d="M23,-34 V0 M46,-34 V0 M0,-17 H70" stroke="#5a7aa8" strokeWidth={1.5} /></g>)}
      <rect x={bx + 30} y={-170} width={240} height={60} fill="url(#ar-glass)" />
      <rect x={bx + 300} y={-110} width={90} height={110} fill="#9aa4a8" />
    </g>)}
    <rect x={540} y={-520} width={40} height={520} fill="#d8dcda" />
    <rect x={540} y={-520} width={40} height={18} fill={D.alt} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-760 + i * 90} -40)`}>
      <rect x={-3} y={-360} width={6} height={360} fill="#e8eef0" />
      <g transform={`translate(0 -360) rotate(${f * 2 + i * 40})`}>{[0, 120, 240].map((a) => <rect key={a} x={-4} y={-120} width={8} height={120} rx={4} fill="#f4f6f6" transform={`rotate(${a})`} />)}</g>
    </g>)}
    <rect x={-800} y={-10} width={1500} height={10} fill="#9aa4a8" />
  </g>
);

/** A then→now wipe. Old world on the left of the seam, the possible present on the right. */
const Morph: React.FC<{ f: number; a: number; b: number; z0?: number; z1?: number; span: [number, number]; old: React.ReactNode; nu: React.ReactNode; id: string; tone?: "day" | "dusk" }> = ({ f, a, b, span, old, nu, id, z0 = 1.04, z1 = 1.12 }) => {
  const p = eio(ramp(f, a, b));
  const sx = W * (1 - p);
  const z = lerp(z0, z1, eio(ramp(f, span[0], span[1])));
  return (
    <g>
      <defs><clipPath id={`mc-${id}`}><rect x={sx} y={0} width={W - sx + 2} height={H} /></clipPath></defs>
      <g transform={cam(z, 960, 560)}>{old}</g>
      <g clipPath={`url(#mc-${id})`}><g transform={cam(z, 960, 560)}>{nu}</g></g>
      {p > 0 && p < 1 ? <g>
        <rect x={sx - 3} y={0} width={6} height={H} fill="#e8fbff" />
        <rect x={sx - 40} y={0} width={80} height={H} fill={D.alt} opacity={0.18} />
      </g> : null}
      <g opacity={1 - p}>
        <rect x={80} y={134} width={140} height={50} rx={4} fill="rgba(10,12,18,0.6)" />
        <text x={96} y={170} fontFamily={SANS} fontWeight={800} fontSize={28} letterSpacing={6} fill={D.real}>1890s</text>
      </g>
      <g opacity={ease(ramp(f, a + 10, b))}>
        <rect x={W - 640} y={134} width={560} height={50} rx={4} fill="rgba(10,12,18,0.6)" />
        <text x={W - 100} y={170} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={28} letterSpacing={6} fill={D.alt}>TODAY · ONE POSSIBLE VERSION</text>
      </g>
    </g>
  );
};

const Card: React.FC<{ x: number; y: number; k: number; flip: number; front: string; back: string; n: number }> = ({ x, y, k, flip, front, back, n }) => {
  if (k <= 0) return null;
  const w = 500, h = 290;
  const sx = Math.abs(Math.cos(Math.PI * flip));
  const showBack = flip > 0.5;
  const lines = (showBack ? back : front).split("\n");
  return (
    <g transform={`translate(${x} ${y + (1 - eout(k)) * 60}) scale(${Math.max(0.02, sx)} 1)`} opacity={ease(k)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={showBack ? "#1c1c22" : "rgba(244,236,216,0.94)"} stroke={showBack ? D.red : D.altD} strokeWidth={3} filter="url(#d-shadow)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={10} fill={showBack ? D.red : D.alt} />
      <text x={-w / 2 + 30} y={-h / 2 + 52} fontFamily={SANS} fontWeight={800} fontSize={20} letterSpacing={5} fill={showBack ? "#e08a7a" : D.altD}>{showBack ? "OR…" : `POSSIBILITY ${n}`}</text>
      {lines.map((l, i) => <text key={i} x={-w / 2 + 30} y={-h / 2 + 112 + i * 50} fontFamily={SERIF} fontSize={40} fill={showBack ? D.text : D.ink}>{l}</text>)}
    </g>
  );
};

export const S9Today: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // word cues (local frames, from narration_timing.json lines 33–36)
  const T = { today: 55, l34: 88, institutions: 293, industrial: 363, education: 412, constitutional: 456, evolved: 520, l35: 578, instab: 731, ineq: 784, disag: 823, l36: 888 };
  const tStation = 80, tParl = 262, tMill = 352, tSchool = 404, tSky = 470;

  const oA = 1 - xf(f, tStation - 6);
  const oB1 = xf(f, tStation - 6) * (1 - xf(f, tParl));
  const oB2 = xf(f, tParl) * (1 - xf(f, tMill));
  const oB3 = xf(f, tMill) * (1 - xf(f, tSchool));
  const oB4 = xf(f, tSchool) * (1 - xf(f, tSky, 18));
  const oC = xf(f, tSky, 18);

  // year rush
  const yr = Math.round(lerp(1939, 2026, eio(ramp(f, 4, 70))));
  const storm = ease(ramp(f, T.l35 + 10, T.instab));
  const finalK = ease(ramp(f, T.l36 - 10, T.l36 + 20));

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><DocDefs /><ArchDefs /></defs>

        {oA > 0 ? <g opacity={oA}>
          <rect width={W} height={H} fill="#10141c" />
          {Array.from({ length: 30 }).map((_, i) => {
            const y = (i * 37) % H, sp = 30 + (i % 5) * 18;
            const x = ((f * sp + i * 300) % (W + 600)) - 300;
            return <rect key={i} x={x} y={y} width={260} height={2} fill={D.alt} opacity={0.18} />;
          })}
          <text x={W / 2} y={560} textAnchor="middle" fontFamily={SERIF} fontSize={230} fill={D.text} letterSpacing={14} opacity={1 - ease(ramp(f, 60, 74))}>{yr}</text>
          <text x={W / 2} y={560} textAnchor="middle" fontFamily={SERIF} fontSize={200} fill={D.alt} letterSpacing={30} opacity={ease(ramp(f, 62, 76))}>TODAY</text>
          <rect x={W / 2 - 300 * eio(ramp(f, 10, 70))} y={620} width={600 * eio(ramp(f, 10, 70))} height={3} fill={D.alt} />
        </g> : null}

        {oB1 > 0 ? <g opacity={oB1}>
          <Morph f={f} a={140} b={215} span={[tStation, tParl]} id="st"
            old={<g><Sky tone="day" sun={{ x: 1500, y: 200 }} seed={2} /><Hills y={700} haze={0.6} seed={3} /><Ground y={760} c={D.dust} /><StationShed x={960} y={790} s={1.05} /><Track y={830} scroll={0} /><SteamTrain x={760} y={830} s={1.05} f={f} cars={3} /><Crowd x={200} y={1000} w={1500} n={16} rows={1} h={230} f={f} seed={5} /></g>}
            nu={<g><Sky tone="day" sun={{ x: 1500, y: 200 }} seed={2} /><Hills y={700} haze={0.6} seed={3} /><Ground y={760} c="#c9ccc8" /><ModernSkyline x={960} y={720} s={0.8} haze={0.45} /><ModernStation x={960} y={840} s={1.1} f={f} /><rect x={-100} y={840} width={2200} height={300} fill="#b8bcba" /><Crowd x={200} y={1000} w={1500} n={16} rows={1} h={230} f={f} seed={5} /></g>} />
        </g> : null}

        {oB2 > 0 ? <g opacity={oB2}>
          <Morph f={f} a={tParl + 12} b={tParl + 70} span={[tParl, tMill]} id="pa"
            old={<g><Sky tone="dusk" sun={{ x: 400, y: 300 }} seed={4} /><Ground y={800} c={D.dust} /><ColonialBuilding x={960} y={820} s={0.95} variant="secretariat" flag={false} /><NeemTree x={120} y={860} s={0.9} /><NeemTree x={1820} y={860} s={0.8} seed={6} /></g>}
            nu={<g><Sky tone="dusk" sun={{ x: 400, y: 300 }} seed={4} /><Ground y={800} c="#cfc8b8" /><ModernParliament x={960} y={830} s={0.95} /><NeemTree x={120} y={860} s={0.9} /><NeemTree x={1820} y={860} s={0.8} seed={6} /></g>} />
          <Lower f={f} t0={tParl + 50} dur={tMill - tParl - 60} text="POSSIBILITY · AN EARLIER TRADITION OF" sub="DEMOCRATIC SELF-GOVERNMENT?" x={90} y={250} />
        </g> : null}

        {oB3 > 0 ? <g opacity={oB3}>
          <Morph f={f} a={tMill + 10} b={tMill + 46} span={[tMill, tSchool]} id="mi"
            old={<g><Sky tone="day" sun={{ x: 1600, y: 220 }} seed={6} /><Hills y={720} haze={0.55} seed={8} /><Ground y={800} c={D.earth} /><Mill x={960} y={820} s={1.0} f={f} chimneys={3} /></g>}
            nu={<g><Sky tone="day" sun={{ x: 1600, y: 220 }} seed={6} /><Hills y={720} haze={0.55} seed={8} /><Ground y={800} c="#b8c0a8" /><ModernFactory x={1000} y={820} s={1.0} f={f} /></g>} />
          <Lower f={f} t0={tMill + 30} dur={tSchool - tMill - 34} text="POSSIBILITY · A STRONGER EARLY" sub="INDUSTRIAL BASE?" x={90} y={250} />
        </g> : null}

        {oB4 > 0 ? <g opacity={oB4}>
          <Morph f={f} a={tSchool + 8} b={tSchool + 44} span={[tSchool, tSky + 18]} id="sc"
            old={<g><Sky tone="day" sun={{ x: 300, y: 200 }} seed={9} /><Ground y={800} c={D.field} /><School x={960} y={820} s={1.15} label="COLLEGE OF ENGINEERING · 1895" /><NeemTree x={200} y={850} s={1} /></g>}
            nu={<g><Sky tone="day" sun={{ x: 300, y: 200 }} seed={9} /><Ground y={800} c="#9ab07a" /><ModernCampus x={1000} y={830} s={1.15} /><NeemTree x={200} y={850} s={1} /></g>} />
          <Lower f={f} t0={T.constitutional - 4} dur={tSky - T.constitutional} text="POSSIBILITY · A DIFFERENT" sub="CENTRE–REGION RELATIONSHIP?" x={90} y={250} />
        </g> : null}

        {oC > 0 ? <g opacity={oC}>
          <g transform={cam(lerp(1.0, 1.08, eio(ramp(f, tSky, dur))), 960, 560)}>
            <Sky tone="dusk" sun={{ x: 1450, y: 420 }} seed={12} drift={f * 0.15} />
            <g opacity={storm}><Sky tone="storm" seed={13} drift={f * 0.4} /></g>
            <Hills y={760} haze={0.55} seed={14} />
            <ModernSkyline x={700} y={900} s={0.42} lit={0.2 + storm * 0.6} seed={17} haze={0.55} />
            <ModernSkyline x={960} y={900} s={0.62} lit={0.3 + storm * 0.7} seed={11} haze={0.25} />
            <Ground y={900} c="#3a3e46" />
            {/* final split: warm left / storm right */}
          </g>
          <rect width={W} height={H} fill="#0a0c12" opacity={0.25 + storm * 0.25} />
          <g opacity={1 - finalK}>
            <Card x={410} y={520} n={1} k={ramp(f, tSky + 6, tSky + 26)} flip={eio(ramp(f, T.instab - 8, T.instab + 14))} front={"A stronger early\nindustrial base?"} back={"Political\ninstability?"} />
            <Card x={960} y={520} n={2} k={ramp(f, tSky + 14, tSky + 34)} flip={eio(ramp(f, T.ineq - 8, T.ineq + 14))} front={"An earlier tradition\nof democratic\nself-government?"} back={"Economic\ninequality?"} />
            <Card x={1510} y={520} n={3} k={ramp(f, tSky + 22, tSky + 42)} flip={eio(ramp(f, T.disag - 8, T.disag + 14))} front={"A different\ncentre-region\nrelationship?"} back={"Disputes\nover power?"} />
          </g>
          {/* rain streaks when stormy */}
          {storm > 0.05 ? <g opacity={storm * 0.35}>{Array.from({ length: 70 }).map((_, i) => {
            const x = (i * 97 + f * 9) % (W + 200) - 100, y = (i * 53 + f * 38) % H;
            return <path key={i} d={`M${x},${y} l-10,40`} stroke="#c9d4dc" strokeWidth={2} />;
          })}</g> : null}
          <Chapter f={f} t0={T.l36 - 6} dur={dur} kicker="ALTERNATE HISTORY · FICTIONAL" title={"One decision.\nMany possible futures."} x={W / 2} y={470} a="middle" />
        </g> : null}

        <Dust f={f} n={24} seed={21} op={0.25} />
        <Badge kind="alt" k={ramp(f, 4, 20)} x={1920 - 540} y={50} />
        <Letterbox k={1} h={36} />
        <FilmLook f={f} grain={0.07} />
        {f < 8 ? <rect width={W} height={H} fill="#000" opacity={1 - f / 8} /> : null}
        {f > dur - 14 ? <rect width={W} height={H} fill="#000" opacity={(f - (dur - 14)) / 14 * 0.6} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
