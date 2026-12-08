// S5 — INDESTRUCTIBLE ≠ INVINCIBLE (0:52–1:09). Darker. A shockwave throws her across an empty plain — momentum
// still applies — she gets up unharmed. Collapsed underground: a heavy beam pins her; she pushes but can't lift it
// (not stronger, just unbreakable). In the dark, the air supply runs down; oxygen, food and water are still needed.
// Close-up of her frustrated face; fade toward black (music drop).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ImpactDefs, DustWave, Chunks, Shockwave } from "../doc/impact";
import { X45Defs, Plain, Collapse, OxygenDisplay, NeedIcons, Chip } from "../doc/x_s45";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

export const S5Catch: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const HIT = 66;
  const cTrap = wcue(11, 0, "S5") - 16;      // underground
  const cTrapped = wcue(11, 5, "S5");
  const cAir = wcue(12, 0, "S5") - 6;
  const cO2 = wcue(12, 5, "S5"), cFood = wcue(12, 6, "S5"), cWater = wcue(12, 8, "S5");
  const cFace = wcue(12, 10, "S5") - 6;
  const titleK = pop(f - 8, 10) * (1 - ramp(f, HIT + 30, HIT + 42));

  let shot: React.ReactNode;
  let over: React.ReactNode = null;
  if (f < cTrap) {
    // thrown: flight HIT..HIT+40, lands, slides, gets up
    const fl = ramp(f, HIT, HIT + 34);
    const px = lerp(620, 170, ease(fl)) - ramp(f, HIT + 34, HIT + 48) * 40;
    const py = 1500 - Math.sin(Math.PI * fl) * 260;
    const up = ease(ramp(f, cTrap - 60, cTrap - 30));
    const rot = f < HIT ? 0 : fl < 1 ? -fl * 300 : lerp(-90, 0, up);
    const shake = f >= HIT && f < HIT + 12 ? Math.sin(f * 3) * 12 * (1 - (f - HIT) / 12) : 0;
    shot = (
      <g transform={`${cam(lerp(1.0, 1.08, ramp(f, 0, cTrap)), 520, 1180)} translate(${shake} ${shake * 0.6})`}>
        <Plain f={f} />
        <Shockwave x={1100} y={1500} u={ramp(f, HIT - 16, HIT + 20)} R={1600} />
        <DustWave f={f} frontX={lerp(1700, -900, ramp(f, HIT - 20, HIT + 60))} k={0.75 * ramp(f, HIT - 20, HIT - 6) * (1 - ramp(f, HIT + 50, HIT + 80))} y0={1000} y1={1800} dir={-1} />
        <g transform={`rotate(${rot} ${px} ${py - 240})`}>
          <Person {...CAST.iron} x={px} y={py} h={480} t={f} mood={f > HIT ? "worried" : "neutral"} aL={f > HIT && fl < 1 ? 120 : 8} aR={f > HIT && fl < 1 ? 120 : 8} />
        </g>
        {f > HIT ? <Chunks ox={900} oy={1420} t={(f - HIT) * 0.8} n={14} spread={900} size={26} seed={31} g={0.5} /> : null}
        {/* drag marks where she slid */}
        {f > HIT + 34 ? <path d={`M${170},1506 L${330},1506`} stroke="#2a2218" strokeWidth={8} opacity={0.6} /> : null}
      </g>
    );
    over = <Chip x={540} y={470} text="UNHARMED — BUT STILL THROWN" k={ramp(f, HIT + 46, HIT + 56)} c="#ffd98a" size={30} />;
  } else if (f < cAir) {
    const u = ramp(f, cTrap, cAir);
    const push = Math.max(0, Math.sin((f - cTrap) * 0.18));
    shot = (
      <g transform={cam(lerp(1.2, 1.05, eio(u)), 540, 1050)}>
        <Collapse f={f} beamY={770} shake={push} />
        <Person {...CAST.iron} x={540} y={1460} h={640} t={f} mood="worried" aL={165} aR={165} eL={20} eR={20} />
        {/* the beam resting on her raised hands (redrawn on top) */}
        <g transform="rotate(-6 540 770)">
          <rect x={-120} y={700 + push * 3} width={1300} height={140} fill="#6a665c" stroke="#3a3832" strokeWidth={6} />
          {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-80 + i * 130} cy={750 + push * 3 + (i % 3) * 20} r={6} fill="#4a463e" />)}
        </g>
        {/* rubble burying her legs */}
        <path d="M-200,1230 Q200,1150 540,1200 T1280,1180 L1280,2200 L-200,2200 Z" fill="#3e382e" />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${120 + i * 62},${1200 + (i % 4) * 30} l${30},-${20 + (i % 3) * 10} l26,${30} Z`} fill="#5a524a" />)}
        <Dust f={f} n={40} c="#c8b89a" op={0.4} />
        {/* effort lines */}
        {push > 0.6 ? <g opacity={push - 0.6}><path d="M400,640 l-30,-20 M680,640 l30,-20" stroke="#ffd98a" strokeWidth={5} /></g> : null}
      </g>
    );
    over = (
      <g>
        <Chip x={540} y={240} text="BURIED · TRAPPED" k={ramp(f, cTrap + 10, cTrap + 20)} c="#ff9a7a" size={30} />
        <Chip x={540} y={1690} text="NOT STRONGER — JUST UNBREAKABLE" k={ramp(f, cTrapped, cTrapped + 10)} c="#ffd98a" size={30} />
      </g>
    );
  } else if (f < cFace) {
    const u = ramp(f, cAir, cFace);
    const level = lerp(18 / 21, 0.1, ease(ramp(f, cAir + 10, cFace - 10)));
    shot = (
      <g transform={cam(lerp(1.0, 1.06, u), 540, 1000)}>
        <Collapse f={f} beamY={1080} light={0.4} />
        <Person {...CAST.iron} x={420} y={1360} h={520} t={f} mood="worried" />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={0.5} />
      </g>
    );
    over = (
      <g>
        <OxygenDisplay x={540} y={420} level={level} f={f} k={ramp(f, cAir, cAir + 10)} />
        <NeedIcons x={540} y={1700} k={[ramp(f, cO2, cO2 + 8), ramp(f, cFood, cFood + 8), ramp(f, cWater, cWater + 8)]} />
        <Chip x={540} y={640} text="STILL NEEDED" k={ramp(f, cWater + 6, cWater + 14)} c="#ff9a7a" size={28} />
      </g>
    );
  } else {
    const u = ramp(f, cFace, dur);
    shot = (
      <g transform={cam(lerp(1.0, 1.1, eio(u)), 540, 900)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#141210" />
        <g transform="translate(540 3600)"><Person {...CAST.iron} x={0} y={0} h={3400} t={f} mood="worried" /></g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.45} />
        <ellipse cx={660} cy={700} rx={420} ry={520} fill="#ff4a3a" opacity={0.06 * (Math.floor(f / 8) % 2)} />
        <Dust f={f} n={30} c="#c8b89a" op={0.3} />
      </g>
    );
  }

  const fade = ramp(f, dur - 30, dur - 2) * 0.92;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ImpactDefs /><X45Defs /></defs>
        {shot}
        {over}
        {titleK > 0 ? (
          <g transform={`translate(540 260) scale(${titleK}) translate(-540 -260)`}>
            <text x={540} y={220} textAnchor="middle" fontFamily={SERIF} fontSize={108} fill="#fff" stroke="#0a0806" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">INDESTRUCTIBLE</text>
            {/* hand-drawn ≠ */}
            <g transform="translate(540 300)" stroke="#ff7a5a" strokeWidth={9} strokeLinecap="round">
              <line x1={-34} y1={-12} x2={34} y2={-12} /><line x1={-34} y1={12} x2={34} y2={12} /><line x1={16} y1={-34} x2={-16} y2={34} />
            </g>
            <text x={540} y={420} textAnchor="middle" fontFamily={SERIF} fontSize={108} fill="#ff9a7a" stroke="#0a0806" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">INVINCIBLE</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.06} />
        {fade > 0 ? <rect width={1080} height={1920} fill="#000" opacity={fade} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
