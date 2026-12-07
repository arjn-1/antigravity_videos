// S4 — BIOLOGY REWRITTEN (0:37–0:52). His realistic figure is scanned into a semi-transparent anatomical
// model; a FICTIONAL protective thermal field appears; heat wavefronts die at its edge on one side while
// frost forms on the other; insets show cells, intact vs unfolding proteins, organs. Line 8 is real
// science: the narrow core-temperature band of real humans.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClimateDefs, TempGauge, Shield, Snow } from "../doc/climate";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Chapter, cam, ramp } from "../doc/kit";
import { SANS } from "../doc/palette";
import { ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";
import { S45Defs, LabBG, AnatomyBody, HeatWaves, Frost, Inset, CellsView, Protein, Tag, CoreThermo } from "../doc/x_s45";

export const S4Biology: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S4");
  const cBody = c(7, 1), cProtect = c(7, 9), cCells = c(7, 11), cProt = c(7, 12), cOrg = c(7, 14), cHeat = c(7, 16), cFreeze = c(7, 19);
  const cReal = c(8, 0), cNarrow = c(8, 7);
  const bx = 540, by = 1330, bh = 860;
  const scanA = 28, scanB = 96;
  const scanY = lerp(by - bh * 1.02, by + 20, eio(ramp(f, scanA, scanB)));
  const shieldK = ease(ramp(f, 100, 130));
  const rx = bh * 0.36, ry = bh * 0.6, cy = by - bh * 0.5;
  const wavesK = ramp(f, 112, 130) * (1 - ramp(f, cReal - 14, cReal));
  const frostG = ramp(f, 120, 200) * 0.6 + ramp(f, cFreeze - 6, cFreeze + 20) * 0.4;
  const real = ease(ramp(f, cReal - 10, cReal + 6));
  const z = lerp(1.0, 1.08, ramp(f, 0, 140)) - 0.1 * eio(ramp(f, cHeat - 10, cHeat + 30));
  const extreme = f >= cHeat - 4;
  const outside = !extreme ? (f < 140 ? 37 : Math.floor(f / 24) % 2 ? 58 : -52) : (f < cFreeze ? 60 : -60);
  // organ highlight cycle
  const orgs = ["brain", "heart", "lungs", "liver"] as const;
  const hi = f >= cOrg && f < cHeat ? orgs[Math.floor((f - cOrg) / 8) % 4] : f >= cCells && f < cProt ? "cells" : f >= cHeat && f < cReal - 10 ? "all" : null;
  const insetOut = 1 - ease(ramp(f, cOrg + 2, cOrg + 12));
  const lab = 1 - real;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ClimateDefs /><S45Defs />
          <clipPath id="s4top"><rect x={-500} y={-500} width={2100} height={scanY + 500} /></clipPath>
          <clipPath id="s4bot"><rect x={-500} y={scanY} width={2100} height={3000} /></clipPath>
        </defs>
        {lab > 0 ? <g opacity={lab}>
          <g transform={cam(z, 540, 900)}>
            <LabBG f={f} x={bx} y={by} />
            {/* heat from the left, frost on the right */}
            <HeatWaves f={f} cy={cy} edge={bx - rx + 10} k={wavesK} speed={extreme && f < cFreeze + 10 ? 13 : 7} />
            {f > 118 ? <g opacity={wavesK}><Snow f={f} n={40} storm={-0.4} op={0.5} seed={9} /></g> : null}
            {f < scanB + 2 ? <g clipPath="url(#s4bot)"><Person {...CAST.thermo} x={bx} y={by} h={bh} t={f} mood="neutral" /></g> : null}
            <g clipPath={f < scanB + 2 ? "url(#s4top)" : undefined}><AnatomyBody x={bx} y={by} h={bh} f={f} hi={hi as never} /></g>
            {f > scanA && f < scanB + 6 ? <g>
              <rect x={bx - 260} y={scanY - 3} width={520} height={6} fill="#bff6ff" />
              <rect x={bx - 260} y={scanY - 30} width={520} height={30} fill="#7fe8ff" opacity={0.18} />
            </g> : null}
            <Shield x={bx} y={by} h={bh} f={f} k={shieldK} hot={extreme && f < cFreeze} />
            <Frost cx={bx} cy={cy} rx={rx} ry={ry} g={frostG * lab} f={f} />
          </g>
          {/* titles + labels (screen space, top third) */}
          <Chapter f={f} t0={6} dur={118} kicker="FICTIONAL ABILITY" title="BIOLOGY REWRITTEN" x={540} y={230} a="middle" c="#ffffff" />
          <Tag x={540} y={300} text="FICTIONAL PROTECTIVE ADAPTATION" fs={34} c="#7fe8ff" sub="(NOT A REAL ORGAN)" k={ease(ramp(f, 132, 142)) * (1 - ease(ramp(f, cProt - 8, cProt)))} />
          <Tag x={540} y={300} text="HEAT CAN UNFOLD PROTEINS" fs={42} c="#ffb25a" k={ease(ramp(f, cProt, cProt + 8)) * (1 - ease(ramp(f, cOrg - 2, cOrg + 6)))} />
          <Tag x={540} y={300} text="ORGANS PROTECTED" fs={46} c="#ffd23f" k={ease(ramp(f, cOrg + 2, cOrg + 10)) * (1 - ease(ramp(f, cHeat - 6, cHeat)))} />
          {extreme && f < cReal ? <g opacity={ease(ramp(f, cHeat - 4, cHeat + 6))}>
            <Tag x={250} y={300} text="EXTREME HEAT" fs={36} c="#ff8a3a" k={1} />
            <Tag x={830} y={300} text="FREEZING" fs={36} c="#9fe8ff" k={ease(ramp(f, cFreeze - 4, cFreeze + 4))} />
          </g> : null}
          {/* insets */}
          <Inset id="s4i1" x={210} y={720} r={150} k={ease(ramp(f, cCells - 4, cCells + 8)) * insetOut} c="#ff9ab8" cap={f < cProt + 8 ? "CELLS" : "INSIDE: INTACT"} from={{ x: bx - 30, y: 900 }}>
            {f < cProt + 8 ? <g transform="scale(0.8)"><CellsView f={f} /></g> : <g transform="scale(0.7)"><Protein f={f} u={0} /></g>}
          </Inset>
          <Inset id="s4i2" x={870} y={720} r={150} k={ease(ramp(f, cProt, cProt + 10)) * insetOut} c="#ffb25a" cap="OUTSIDE: UNFOLDING" from={{ x: bx + rx, y: 800 }}>
            <g transform="scale(0.7)"><Protein f={f} u={ease(ramp(f, cProt + 4, cProt + 26))} c="#ffb25a" /></g>
          </Inset>
          {/* below-subtitle zone: gauge + honest caption */}
          <g opacity={ease(ramp(f, 104, 116))}>
            <text x={540} y={1608} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={4} fill="#9fe8ff" opacity={0.85}>FICTIONAL — NOT REAL HUMAN BIOLOGY</text>
            <TempGauge x={540} y={1760} outside={outside} s={0.8} />
          </g>
        </g> : null}
        {/* REAL SCIENCE card */}
        {real > 0 ? <g opacity={real}>
          <rect width={1080} height={1920} fill="#070b12" />
          <g transform={`translate(540 960) scale(${lerp(1.04, 1, ramp(f, cReal - 10, cReal + 30))}) translate(-540 -960)`}>
            {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={0} y1={i * 100} x2={1080} y2={i * 100} stroke="#3fe07a" strokeOpacity={0.04} strokeWidth={2} />)}
            <Chapter f={f} t0={cReal - 6} dur={200} kicker="REAL SCIENCE" title="REAL HUMANS" x={540} y={250} a="middle" c="#ffffff" />
            <CoreThermo f={f} k={1} fill={eio(ramp(f, cReal + 4, cReal + 50))} band={ease(ramp(f, cNarrow - 4, cNarrow + 10))} />
            <text x={540} y={1640} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} letterSpacing={3} fill="#5fff9a" opacity={ease(ramp(f, cNarrow + 6, cNarrow + 16))}>A VERY NARROW WINDOW</text>
            <text x={540} y={1700} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} letterSpacing={2} fill="#cfe8f0" opacity={0.7 * ease(ramp(f, cNarrow + 10, cNarrow + 20))}>approximate core body temperatures</text>
          </g>
        </g> : null}
        <FilmLook f={f} grain={0.05} />
        {f < 6 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 6} /> : null}
        {f > dur - 8 ? <rect width={1080} height={1920} fill="#000" opacity={(f - (dur - 8)) / 8} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
