// S4 — THE FUTURE IS A BRANCHING PATH (lines 7–8). Camera dives into his eye → dark future-space: a bright present
// node, a forward timeline with a 00:00 → 60:00 counter, branching decision paths grow with translucent copies of him
// travelling along them; outcome vignettes at the leaves, one MOST LIKELY path highlighted. "Not every possibility…"
// → the other branches dim and the likely path glows. Accuracy note. Zoom back out of his eye as it opens.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FutureDefs, TimelineTree, Countdown, TimeWarp } from "../doc/future";
import { MemDefs, Eye } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { eio, lerp, pop, clamp } from "../kit/common";
import { wcue } from "../timing";
import { FutureSpace, Vignette, treeSegs, leafPath, alongPath } from "../doc/x_s45";

const X0 = 540, Y0 = 1250, YT = 590, SPREAD = 900, LIKELY = 5, SEED = 4;
const leafX = (i: number) => X0 - SPREAD / 2 + SPREAD * ((i + 0.5) / 16);

export const S4Branches: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cIn = 46;                                   // inside the eye → future space
  const cMost = wcue(7, 9, "S4");                   // "most likely"
  const cNot = wcue(8, 0, "S4");                    // "Not every possibility"
  const cPath = wcue(8, 5, "S4");                   // "path"
  const cOut = dur - 44;                            // zoom back out to his opening eye
  const grow = ramp(f, cIn + 4, cMost - 6);
  const dimK = ramp(f, cNot, cNot + 24);
  const glowK = ramp(f, cPath - 6, cPath + 14);
  const segs = treeSegs(X0, Y0, YT, LIKELY, 4, SPREAD, SEED);
  const likelyPts = leafPath(segs, X0, Y0, LIKELY);
  const pathD = likelyPts.map((p, i) => `${i ? "L" : "M"}${p.x},${p.y}`).join(" ");
  const mins = Math.round(60 * clamp(grow));
  const counter = `00:00 → ${String(mins).padStart(2, "0")}:00`;
  const titleK = pop(f - cIn - 8, 10);

  let shot: React.ReactNode;
  if (f < cIn) {
    // push into the iris; branching light already flickers inside it
    const u = eio(f / cIn);
    shot = (
      <g transform={cam(lerp(1, 7, u), 540, 900)}>
        <rect x={-600} y={-600} width={2280} height={3120} fill={CAST.foresight.skin} />
        <Eye x={540} y={900} R={230} dil={lerp(0.4, 0.9, u)} skin={CAST.foresight.skin}>
          <g transform="translate(0 120) scale(0.32) translate(-540 -1250)"><TimelineTree x0={X0} y0={Y0} yTop={YT} f={f} grow={0.5 + 0.5 * u} spread={SPREAD} /></g>
        </Eye>
        <circle cx={540} cy={900} r={lerp(0, 160, ramp(f, cIn - 14, cIn))} fill="#03060e" />
      </g>
    );
  } else if (f < cOut) {
    const z = lerp(1.0, 1.08, ramp(f, cIn, cNot)) + 0.14 * eio(ramp(f, cNot, cOut - 20));
    const tgt = likelyPts[2];
    const cx = lerp(540, tgt.x + 60, eio(ramp(f, cNot, cOut - 20))), cy = lerp(1000, 960, eio(ramp(f, cNot, cOut - 20)));
    const kinds: ("safe" | "rain" | "bus" | "coffee" | "phone")[] = ["rain", "safe", "coffee", "bus", "phone"];
    const vleaves = [1, LIKELY, 8, 11, 14];
    const pcts = ["9%", "62%", "14%", "6%", "4%"];
    // ghosts travelling along branches
    const ghosts = [LIKELY, 1, 11, 14, 8].map((leaf, i) => {
      const u = ((f - cIn - 30 - i * 14) / 120);
      if (u <= 0) return null;
      const p = alongPath(leafPath(segs, X0, Y0, leaf), u % 1.0001 > 1 ? 1 : Math.min(1, u));
      const on = leaf === LIKELY;
      const op = (on ? 0.8 : 0.4) * (on ? 1 : 1 - 0.75 * dimK) * clamp(u * 4);
      return <g key={i} filter="url(#fu-cool)" opacity={op}><Person {...CAST.foresight} x={p.x} y={p.y + 8} h={on ? 130 : 95} t={f} walk={f * 0.3} mood="neutral" /></g>;
    });
    shot = (
      <g transform={cam(z, cx, cy)}>
        <FutureSpace f={f} />
        {/* main forward timeline + time ticks on the right */}
        <line x1={X0} y1={Y0 + 260} x2={X0} y2={Y0} stroke="#bfe4ff" strokeWidth={6} opacity={0.6} />
        {Array.from({ length: 7 }).map((_, i) => { const y = Y0 - (Y0 - YT) * (i / 6); return <g key={i} opacity={ramp(f, cIn + i * 8, cIn + i * 8 + 10) * 0.7}><line x1={1000} y1={y} x2={1030} y2={y} stroke="#9fe0ff" strokeWidth={3} /><text x={990} y={y + 8} textAnchor="end" fontFamily="Montserrat" fontWeight={700} fontSize={22} fill="#9fe0ff">+{i * 10}m</text></g>; })}
        <g opacity={1 - 0.72 * dimK}><TimelineTree x0={X0} y0={Y0} yTop={YT} f={f} grow={grow} likely={LIKELY} spread={SPREAD} who={CAST.foresight} seed={SEED} /></g>
        {/* the likely path glows */}
        {glowK > 0 ? <g style={{ mixBlendMode: "screen" }}>
          <path d={pathD} stroke="#ffb83a" strokeWidth={34} fill="none" opacity={0.25 * glowK} strokeLinejoin="round" strokeLinecap="round" />
          <path d={pathD} stroke="#ffe7a0" strokeWidth={12} fill="none" opacity={0.95 * glowK} strokeLinejoin="round" strokeLinecap="round" />
          {[0, 0.33, 0.66].map((o, i) => { const p = alongPath(likelyPts, (f * 0.012 + o) % 1); return <circle key={i} cx={p.x} cy={p.y} r={14} fill="#fff" opacity={glowK} />; })}
        </g> : null}
        {ghosts}
        {vleaves.map((lf, i) => {
          const on = lf === LIKELY;
          const k = pop(f - (cMost - 30) - i * 5, 12) * (on ? 1 : 1 - 0.65 * dimK);
          const hot = on ? ramp(f, cMost, cMost + 10) : 0;
          return <Vignette key={i} x={leafX(lf)} y={YT - 92} kind={kinds[i]} k={k} hot={hot} pct={f > cMost - 10 ? pcts[i] : undefined} />;
        })}
        {f >= cMost ? <g opacity={ramp(f, cMost, cMost + 8)} transform={`translate(${leafX(LIKELY)} ${YT + 70})`}>
          <rect x={-120} y={-26} width={240} height={46} rx={23} fill="#ffd86a" />
          <text x={0} y={8} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#1a1204" letterSpacing={2}>MOST LIKELY</text>
        </g> : null}
        <text x={X0} y={Y0 + 330} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#ffffff" opacity={ramp(f, cIn, cIn + 10)} letterSpacing={4}>PRESENT</text>
      </g>
    );
  } else {
    // back out of the iris: his eye opens
    const u = eio(ramp(f, cOut, dur));
    shot = (
      <g transform={cam(lerp(3.4, 1.05, u), 540, 900)}>
        <rect x={-600} y={-600} width={2280} height={3120} fill={CAST.foresight.skin} />
        <Eye x={540} y={900} R={230} dil={lerp(0.9, 0.35, u)} blink={lerp(0.7, 0, ramp(f, cOut, cOut + 14))} skin={CAST.foresight.skin}>
          <g transform="translate(0 120) scale(0.32) translate(-540 -1250)"><TimelineTree x0={X0} y0={Y0} yTop={YT} f={f} grow={1} likely={LIKELY} spread={SPREAD} /></g>
        </Eye>
      </g>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><MemDefs /><FutureDefs /></defs>
        {shot}
        <TimeWarp u={ramp(f, cIn - 10, cIn + 14)} cx={540} cy={900} />
        <TimeWarp u={ramp(f, cOut - 6, cOut + 16)} cx={540} cy={900} />
        {f >= cIn && f < cOut ? <Countdown x={540} y={1700} text={counter} k={ramp(f, cIn + 2, cIn + 10)} label="PRESENT → +60 MIN" size={54} /> : null}
        {f >= cNot + 20 && f < cOut ? <g opacity={ramp(f, cNot + 20, cNot + 32)} transform="translate(540 1820)">
          <rect x={-410} y={-30} width={820} height={50} rx={12} fill="rgba(4,10,20,0.78)" stroke="#6ab8ff" strokeWidth={2} />
          <text x={0} y={4} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={24} fill="#cfe6ff">REAL FORECASTS = PATTERNS + PROBABILITIES, NOT VISIONS</text>
        </g> : null}
        {titleK > 0 && f < cOut ? (
          <g transform={`translate(540 280) scale(${titleK}) translate(-540 -280)`}>
            <text x={540} y={210} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill="#fff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">THE FUTURE IS A</text>
            <text x={540} y={315} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill="#ffd86a" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">BRANCHING PATH</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        {f >= cIn - 2 && f < cIn + 2 ? <rect width={1080} height={1920} fill="#cfe9ff" opacity={0.7} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
