// S1 — 60 MINUTES INTO THE FUTURE! (0:00–0:09). He walks along a busy rainy street (present). He stops; a blue
// field forms at his eyes, a "60:00" preview counter appears and the frame warps; the SAME street is overlaid as a
// cool translucent future echo: a car speeding to the crossing as a cyclist rolls into its path — the preview freezes
// a moment before impact; sharp cut back to the present: his eyes open in surprise.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TimeDefs, CityIntersection } from "../doc/timefreeze";
import { FutureDefs, Echo, VisionRing, TimeWarp, Countdown } from "../doc/future";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

export const HY = 1100;
export const T_HIT = 400;            // world time of the (would-be) collision at the crossing

/** The near-miss: a car driving right along the near lane, a cyclist riding up-screen across it, meeting at t=T_HIT. */
export const NearMiss: React.FC<{ t: number; carStop?: number; cycStop?: number }> = ({ t, carStop = Infinity, cycStop = Infinity }) => {
  const tc = Math.min(t, carStop), tb = Math.min(t, cycStop);
  const cx = 560 + (tc - T_HIT) * 16;                       // car front reaches x≈560 at T_HIT
  const by = HY + 420 - (tb - T_HIT) * 7, bs = 1 - (HY + 420 - by) / 900; // cyclist moves away (up) and shrinks
  return (
    <g>
      <g transform={`translate(${cx - 300} ${HY + 300})`}>
        <rect x={0} y={0} width={300} height={84} rx={18} fill="#1e4ac8" /><path d="M60,0 L95,-54 L220,-54 L255,0 Z" fill="#1e4ac8" />
        <path d="M104,-48 L210,-48 L238,-6 L80,-6 Z" fill="#2a3a4a" opacity={0.85} />
        <circle cx={70} cy={86} r={28} fill="#111" /><circle cx={235} cy={86} r={28} fill="#111" />
        <rect x={284} y={22} width={16} height={16} rx={3} fill="#fff6d8" />
      </g>
      <g transform={`translate(${590} ${by}) scale(${Math.max(0.5, bs)})`}>
        <ellipse cx={0} cy={0} rx={20} ry={50} fill="none" stroke="#1a1a1a" strokeWidth={8} />
        <line x1={0} y1={-60} x2={0} y2={-150} stroke="#2a8a5a" strokeWidth={8} />
        <Person outfit="modern" x={0} y={-40} h={260} c="#e8a02a" c2="#2a2a30" skin="#c8a07a" hair="#2a1a10" t={tb} mood="neutral" aL={40} aR={40} />
      </g>
    </g>
  );
};

export const S1Glimpse: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cStop = 40, cVision = 54;
  const cBack = wcue(1, 0, "S1") - 4;          // "Imagine knowing…" → back to the present
  const DT = T_HIT - 4 - (cBack - 6);           // preview offset so the echo freezes just before impact at cBack-6
  const tPresent = f;
  const tFuture = Math.min(f + DT, T_HIT - 4);
  const titleK = pop(f - cVision - 6, 10);
  const walking = f < cStop;
  const sx = 860 - (walking ? f : cStop) * 2.4;
  const render = (t: number) => <g><CityIntersection t={t} hy={HY} /><NearMiss t={t} /></g>;
  let shot: React.ReactNode;
  if (f < cBack) {
    const z = f < cVision ? lerp(1.0, 1.06, f / cVision) : lerp(1.06, 1.12, ramp(f, cVision, cBack));
    shot = (
      <g transform={cam(z, 560, 1150)}>
        {render(tPresent)}
        <Echo render={(t) => <NearMiss t={t} />} t={tFuture} k={ramp(f, cVision, cVision + 10)} f={f} trails={3} gap={2} />
        {f >= cVision ? <g opacity={ramp(f, cBack - 24, cBack - 10)}><circle cx={600} cy={HY + 360} r={110 + 10 * Math.sin(f * 0.6)} fill="none" stroke="#ff4a3a" strokeWidth={8} /><text x={600} y={HY + 220} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} fill="#ff6a5a" stroke="#000" strokeOpacity={0.6} strokeWidth={5} paintOrder="stroke">NEAR-COLLISION</text></g> : null}
        <Person {...CAST.foresight} x={sx} y={1830} h={640} t={f} walk={walking ? f * 0.25 : undefined} flip mood={f > cVision ? "surprised" : "neutral"} />
        <VisionRing x={sx} y={1830 - 640 * 0.86} s={1.2} f={f} k={ramp(f, cStop, cStop + 8)} />
      </g>
    );
  } else {
    // back to the present: close on his face as his eyes open in surprise, then the street (car/cyclist still far off)
    const u = ramp(f, cBack, dur);
    shot = (
      <g transform={cam(lerp(2.6, 1.2, eio(u)), lerp(sx, 600, eio(u)), lerp(1830 - 640 * 0.86, 1250, eio(u)))}>
        {render(tPresent)}
        <Person {...CAST.foresight} x={sx} y={1830} h={640} t={f} flip mood="surprised" />
      </g>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><TimeDefs /><FutureDefs /></defs>
        {shot}
        <TimeWarp u={ramp(f, cStop + 2, cVision + 8)} cx={sx} cy={1280} />
        <Countdown x={540} y={500} text={f < cBack ? "60:00" : "NOW"} k={f >= cStop + 4 && f < cBack + 20 ? 1 : 0} label={f < cBack ? "FUTURE PREVIEW · UP TO 60 MIN" : "PRESENT"} size={64} />
        {titleK > 0 && f < cBack + 50 ? (
          <g transform={`translate(540 260) scale(${titleK}) translate(-540 -260)`}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={82} fill="#fff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">60 MINUTES INTO</text>
            <text x={540} y={340} textAnchor="middle" fontFamily={SERIF} fontSize={82} fill="#9fe0ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">THE FUTURE!</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        {f >= cBack && f < cBack + 3 ? <rect width={1080} height={1920} fill="#fff" opacity={0.8} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
