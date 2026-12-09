// S3 — ONE SECOND. YOUR OWN HOUR. (0:23–0:36). A cyclist is about to hit her — time stops just before; she calmly
// steps aside. She writes in a notebook in the frozen street (only her pen moves). A stack of boxes is frozen
// mid-collapse; pieces only fall once they enter her field, and she slips out carefully. Dramatic aerial of the
// frozen plaza and fountain, with a ticking clock: world 12:00:01, her time running.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TimeDefs, CityIntersection, Rain, worldClock, TimeRipple, TimeField, FreezeTint } from "../doc/timefreeze";
import { Notebook, Box, Sheet, PlazaTop } from "../doc/x_s23";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF, SANS } from "../doc/palette";
import { ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const T0 = 211;

/** Cyclist (side view, facing right) at (x, ground y), scale s; t = world clock for wheel spin / pedalling. */
const Rider: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 150].map((wx, i) => (
      <g key={i}>
        <circle cx={wx} cy={-46} r={46} fill="none" stroke="#1a1a1a" strokeWidth={7} />
        <g transform={`rotate(${t * 14} ${wx} -46)`}>{[0, 60, 120].map((a) => <line key={a} x1={wx - 44} y1={-46} x2={wx + 44} y2={-46} stroke="#666" strokeWidth={2} transform={`rotate(${a} ${wx} -46)`} />)}</g>
      </g>
    ))}
    <path d="M0,-46 L70,-106 L150,-46 M70,-106 L60,-46 M70,-106 L130,-116 M138,-118 l14,-6" stroke="#e8602a" strokeWidth={8} fill="none" strokeLinecap="round" />
    <Person outfit="modern" x={78} y={-16} h={270} c="#2a6ab8" c2="#2a2a30" skin="#c8a07a" hair="#2a1a10" t={t} mood="neutral" aR={70} aL={70} />
  </g>
);

const BOXES = (() => {
  const r = rng(51);
  return Array.from({ length: 14 }).map((_, i) => ({ x: 330 + r() * 420, y: 1050 + r() * 560, w: 120 + r() * 90, h: 90 + r() * 70, rot: r() * 60 - 30, tone: i % 2 }));
})();
const SHEETS = (() => {
  const r = rng(52);
  return Array.from({ length: 16 }).map(() => ({ x: 260 + r() * 560, y: 900 + r() * 700, rot: r() * 180 }));
})();

export const S3Advantage: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cStop = wcue(5, 2, "S3");           // "dangerous"
  const cNote = wcue(5, 4, "S3") - 4;       // "thinking without interruption"
  const cBox = wcue(6, 1, "S3") - 4;        // "taking an entire hour"
  const cAir = wcue(6, 9, "S3") - 4;        // "while only a second passes"
  const titleK = pop(f - 4, 10);

  let shot: React.ReactNode;
  let showTitle = f < cNote;
  let clockK = 0;
  if (f < cNote) {
    const wc = worldClock(f, cStop, Infinity, 6);
    const HX = 640;
    const k = (HX - 470 + 300) / (cStop - 3);
    const rx = -300 + k * wc;
    const step = ease(ramp(f, cStop + 10, cStop + 34));
    const sx = HX + step * 260;
    shot = (
      <g transform={cam(lerp(1.12, 1.2, ramp(f, 0, cNote)), lerp(520, 640, ramp(f, 0, cNote)), 1400)}>
        <CityIntersection t={T0 + wc} frozen={f >= cStop ? 1 : 0} hy={1000} />
        {f >= cStop ? <FreezeTint k={1} /> : null}
        <Rider x={rx} y={1840} s={1.9} t={wc} />
        <TimeField x={sx} y={1830} h={620} f={f} k={f >= cStop ? 0.5 : 0} />
        <Person {...CAST.still} x={sx} y={1830} h={620} t={f} flip mood={f < cStop ? "worried" : "neutral"} walk={step > 0 && step < 1 ? f * 0.25 : undefined} />
        <TimeRipple x={HX} y={1520} u={ramp(f, cStop, cStop + 16)} />
      </g>
    );
  } else if (f < cBox) {
    // writing in the frozen street: only her pen moves
    const u = ramp(f, cNote, cBox);
    shot = (
      <g transform={cam(lerp(1.0, 1.06, u), 540, 960)}>
        <g transform="translate(540 960) scale(1.5) translate(-540 -960)"><CityIntersection t={T0} frozen={1} hy={900} /></g>
        <FreezeTint k={1} />
        <rect x={-500} y={-500} width={2100} height={2900} fill="#0a1018" opacity={0.25} />
        <g transform="translate(720 2760)"><Person {...CAST.still} x={0} y={0} h={2000} t={f} mood="smile" flip /></g>
        <TimeField x={620} y={1700} h={1500} f={f} k={0.3} R={620} />
        <Notebook x={400} y={1170} s={1.1} p={ramp(f, cNote + 4, cBox - 4)} f={f} />
      </g>
    );
  } else if (f < cAir) {
    // boxes frozen mid-collapse; pieces fall only after entering her field; she slips out
    clockK = 1;
    const u = ramp(f, cBox, cAir);
    const sxAt = (g: number) => lerp(180, 900, eio(ramp(g, cBox, cAir)));
    const R = 300;
    const fallen = (x: number, y: number) => {
      for (let g = cBox; g <= f; g++) { const cx = sxAt(g), cy = 1500; if (Math.hypot(x - cx, y - cy) < R) return g; }
      return -1;
    };
    const sx = sxAt(f);
    shot = (
      <g transform={cam(lerp(1.0, 1.08, u), lerp(460, 620, u), 1250)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#3a3a3e" />
        {Array.from({ length: 5 }).map((_, i) => <g key={i}><rect x={-200} y={500 + i * 240} width={1500} height={16} fill="#5a5048" /></g>)}
        {Array.from({ length: 16 }).map((_, i) => <rect key={`v${i}`} x={-200 + i * 100} y={500} width={8} height={1300} fill="#4a4440" />)}
        <rect x={-500} y={1800} width={2100} height={1100} fill="#2a2a2c" />
        <Rain t={T0} frozen={1} n={60} op={0.35} />
        {BOXES.map((b, i) => { const g = fallen(b.x, b.y); const dt = g < 0 ? 0 : f - g; const y = Math.min(1800 - b.h / 2, b.y + 0.9 * dt * dt); return <Box key={i} x={b.x} y={y} w={b.w} h={b.h} rot={g < 0 ? b.rot : b.rot * Math.max(0, 1 - dt / 18)} tone={b.tone} />; })}
        {SHEETS.map((p, i) => { const g = fallen(p.x, p.y); const dt = g < 0 ? 0 : f - g; const y = Math.min(1790, p.y + 0.35 * dt * dt); return <Sheet key={i} x={p.x + (g < 0 ? 0 : Math.sin(dt * 0.3 + i) * 20)} y={y} rot={p.rot + dt * 4} s={0.9} />; })}
        <TimeField x={sx} y={1800} h={600} f={f} k={0.55} R={R} />
        <Person {...CAST.still} x={sx} y={1800} h={600} t={f} walk={f * 0.24} mood="worried" />
        <text x={540} y={760} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={3} fill="#dff2ff" opacity={0.85}>ONLY WHAT ENTERS HER FIELD MOVES</text>
      </g>
    );
  } else {
    // aerial: frozen plaza and fountain, rotating descent
    clockK = 1;
    const u = ramp(f, cAir, dur);
    const r = rng(61);
    shot = (
      <g transform={`translate(540 980) rotate(${lerp(-8, 10, eio(u))}) scale(${lerp(0.75, 1.15, eio(u))}) translate(-540 -980)`}>
        <PlazaTop cx={540} cy={980} />
        <circle cx={540} cy={980} r={190} fill="#8a8a84" /><circle cx={540} cy={980} r={170} fill="#4a7a9a" /><circle cx={540} cy={980} r={46} fill="#9a9a94" />
        {Array.from({ length: 140 }).map((_, i) => { const a = r() * Math.PI * 2, d = 50 + r() * 200; return <circle key={i} cx={540 + Math.cos(a) * d} cy={980 + Math.sin(a) * d} r={3 + r() * 4} fill="url(#t-drop)" />; })}
        <Rain t={T0} frozen={1} n={120} op={0.5} />
        {/* her, seen from above, walking */}
        <g transform={`translate(${lerp(300, 420, u)} ${lerp(1320, 1250, u)})`}>
          <circle r={70} fill="url(#t-field)" />
          <ellipse cx={8} cy={12} rx={18} ry={9} fill="#000" opacity={0.3} />
          <circle r={16} fill={CAST.still.c} /><circle r={9} fill={CAST.still.hair} />
        </g>
        <text x={540} y={1260} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={24} letterSpacing={3} fill="#fff" opacity={0.8} transform={`rotate(${-lerp(-8, 10, eio(u))} 540 1260)`}>THE ONLY ONE MOVING</text>
      </g>
    );
  }

  // ticking clock graphic (world frozen vs her running time)
  const herSec = 2832 + Math.floor((f - cBox) / 2.5);
  const hh = (n: number) => String(n).padStart(2, "0");
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><TimeDefs /></defs>
        {shot}
        {showTitle && titleK > 0 ? (
          <g transform={`translate(540 260) scale(${titleK}) translate(-540 -260)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">ONE SECOND.</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#ffcf5a" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">YOUR OWN HOUR.</text>
          </g>
        ) : null}
        {clockK > 0 ? (
          <g opacity={ease(clockK)} transform="translate(540 300)">
            <rect x={-330} y={-90} width={660} height={180} rx={20} fill="rgba(6,10,18,0.72)" stroke="#cfe6ff" strokeWidth={3} />
            <text x={-170} y={-36} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={4} fill="#9fb8cc">WORLD</text>
            <text x={-170} y={34} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={52} fill="#eaf6ff">12:00:01</text>
            <text x={170} y={-36} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={4} fill="#ffcf5a">YOUR TIME</text>
            <text x={170} y={34} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={52} fill="#ffcf5a">{`${hh(Math.floor(herSec / 3600))}:${hh(Math.floor(herSec / 60) % 60)}:${hh(herSec % 60)}`}</text>
            <line x1={0} y1={-60} x2={0} y2={60} stroke="#cfe6ff" strokeWidth={2} opacity={0.5} />
          </g>
        ) : null}
        <Dust f={f} n={14} />
        <FilmLook f={f} grain={0.04} />
      </svg>
    </AbsoluteFill>
  );
};
