// S5 — SIZE CHANGES THE RULES OF PHYSICS (0:49–1:06). Blueprint-style science: her silhouette with measurements;
// growth where mass (∝ L³) outruns strength (∝ L², muscle/bone cross-section); square vs cube ×10; the 30 m version
// straining under a shipping container with stress lines; then 5 cm problems: wind, surface tension, heat loss.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ScaleDefs, Bedroom24, OpenField, HeightTag, DESK, DESK_TOP } from "../doc/scale";
import { Blueprint, SquareGrid, CubeGrid, Container, Stress, Wind, HeatArrows, Cap } from "../doc/x_s45";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF, SANS } from "../doc/palette";
import { eio, lerp, pop, clamp } from "../kit/common";
import { wcue } from "../timing";

const BLUE = { skin: "#7fd0ff", hair: "#5ab0e8", c: "#4a9ad8", c2: "#3a7ab8" };

export const S5Physics: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cGrowth = wcue(10, 0, "S5") - 4;     // "As you grow"
  const cTen = wcue(11, 0, "S5") - 4;        // "Ten times taller"
  const cThou = wcue(11, 5, "S5");           // "thousand"
  const cHund = wcue(11, 11, "S5");          // "hundred"
  const cLift = cHund - 6;
  const cTiny = wcue(12, 0, "S5") - 4;       // "Shrink too much"
  const cWind = wcue(12, 4, "S5");
  const cWater = wcue(12, 5, "S5");
  const cHeat = wcue(12, 7, "S5");

  let shot: React.ReactNode;
  let caps: React.ReactNode = null;
  if (f < cTen) {
    const g = eio(ramp(f, cGrowth + 6, cTen - 10));   // 0..1 growth
    const L = lerp(1, 2.5, g);
    const h0 = 300, h = h0 * L, feet = 1300;
    shot = (
      <g>
        <Blueprint f={f} />
        {/* reference (normal) */}
        <g opacity={f < cGrowth ? 0 : 0.55}><Person {...CAST.shifter} {...BLUE} x={250} y={feet} h={h0} t={f} /></g>
        <g opacity={0.9}><Person {...CAST.shifter} {...BLUE} x={f < cGrowth ? 540 : lerp(540, 660, ramp(f, cGrowth, cGrowth + 12))} y={feet} h={f < cGrowth ? 680 : h} t={f} /></g>
        {/* height dimension line */}
        {(() => { const hh = f < cGrowth ? 680 : h; const x = f < cGrowth ? 330 : 900; return (
          <g stroke="#bfeaff" strokeWidth={3} fill="none">
            <line x1={x} y1={feet} x2={x} y2={feet - hh} /><line x1={x - 16} y1={feet} x2={x + 16} y2={feet} /><line x1={x - 16} y1={feet - hh} x2={x + 16} y2={feet - hh} />
            <text x={x + (f < cGrowth ? -24 : 24)} y={feet - hh / 2} textAnchor={f < cGrowth ? "end" : "start"} fontFamily={SANS} fontWeight={800} fontSize={36} fill="#fff" stroke="none">{(1.7 * (f < cGrowth ? 1 : L)).toFixed(1)} m</text>
          </g>); })()}
        {f < cGrowth ? <text x={760} y={feet - 340} fontFamily={SANS} fontWeight={800} fontSize={40} fill="#fff">≈ 60 kg</text> : null}
      </g>
    );
    if (f >= cGrowth) {
      const mass = L ** 3, str = L ** 2;
      const bar = (y: number, label: string, v: number, c: string) => (
        <g>
          <text x={110} y={y - 14} fontFamily={SANS} fontWeight={800} fontSize={30} fill={c}>{label}</text>
          <rect x={110} y={y} width={860} height={34} rx={8} fill="#13263c" />
          <rect x={110} y={y} width={860 * clamp(v / 15.6)} height={34} rx={8} fill={c} />
          <text x={980} y={y + 28} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#fff">×{v.toFixed(1)}</text>
        </g>
      );
      caps = (
        <g opacity={ramp(f, cGrowth + 4, cGrowth + 14)}>
          {bar(1610, "MASS  (grows with size³)", mass, "#ffb04a")}
          {bar(1730, "MUSCLE & BONE STRENGTH  (size²)", str, "#7fe8ff")}
        </g>
      );
    }
  } else if (f < cLift) {
    const n = lerp(1, 10, eio(ramp(f, cTen + 4, cTen + 34)));
    const hiC = ramp(f, cThou - 4, cThou + 6), hiS = ramp(f, cHund - 14, cHund - 6);
    shot = (
      <g>
        <Blueprint f={f} />
        <SquareGrid x={110} y={1180} n={n} u={30} />
        <CubeGrid x={790} y={1220} n={n} u={20} />
      </g>
    );
    caps = (
      <g>
        <Cap x={540} y={470} text="×10 TALLER" k={ramp(f, cTen + 2, cTen + 10)} c="#ffffff" size={46} />
        <Cap x={260} y={1260} text={`×${Math.round(n * n)} CROSS-SECTION`} k={ramp(f, cTen + 6, cTen + 14)} c={hiS > 0 ? "#7fe8ff" : "#9ab8cc"} size={28} w={420} />
        <text x={260} y={1325} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} fill="#7fe8ff" opacity={hiS}>= STRENGTH</text>
        <Cap x={790} y={1260} text={`×${Math.round(n * n * n)} VOLUME`} k={ramp(f, cTen + 6, cTen + 14)} c={hiC > 0 ? "#ffb04a" : "#c8a888"} size={28} w={360} />
        <text x={790} y={1325} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} fill="#ffb04a" opacity={hiC}>= MASS</text>
      </g>
    );
  } else if (f < cTiny) {
    // the 30 m version straining under a shipping container
    const Y = 1500, pxm = 18, h = 30 * pxm;
    const strain = 0.5 + 0.5 * Math.sin(f * 0.9);
    const lift = ramp(f, cLift + 6, cLift + 30) * 18;
    const jit = Math.sin(f * 2.1) * 2;
    shot = (
      <g transform={cam(1.3, 540 + jit, 1220)}>
        <OpenField f={f} y={Y} pxm={pxm} cars />
        {[200, 330, 780, 900].map((tx, i) => <g key={i}><rect x={tx - 0.3 * pxm} y={Y - 5 * pxm} width={0.6 * pxm} height={5 * pxm} fill="#4a3424" /><circle cx={tx} cy={Y - 9 * pxm} r={4.5 * pxm} fill={i % 2 ? "#3e7a3a" : "#4a8a42"} /></g>)}
        <g transform={`translate(${880} ${Y + 40})`}><rect x={0} y={-1.6 * pxm} width={4.5 * pxm} height={1.4 * pxm} rx={5} fill="#3a6ac8" /><circle cx={1 * pxm} cy={-0.2 * pxm} r={0.35 * pxm} fill="#111" /><circle cx={3.5 * pxm} cy={-0.2 * pxm} r={0.35 * pxm} fill="#111" /></g>
        <Person {...CAST.shifter} x={540} y={Y} h={h} t={f} mood="worried" aL={18} aR={18} eL={30} eR={30} />
        <Container x={540 + jit * 0.5} y={Y - h * 0.34 - lift} pxm={pxm} rot={Math.sin(f * 0.5) * 1.2} />
        <Stress x={540} y={Y} h={h} f={f} k={ramp(f, cLift + 4, cLift + 14)} />
        {Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={540 + (i - 2) * 30} cy={Y + 4} r={8 + strain * 6} fill="#8a7a5a" opacity={0.35} />)}
      </g>
    );
    caps = (
      <g>
        <Cap x={540} y={470} text="×1000 HEAVIER · ONLY ×100 STRONGER" k={ramp(f, cLift, cLift + 8)} c="#ffd23f" size={34} />
        <Cap x={540} y={1650} text="BONES & MUSCLES UNDER HUGE LOAD" k={ramp(f, cLift + 8, cLift + 16)} c="#ff8a6a" size={32} />
      </g>
    );
  } else {
    // 5 cm: wind, water (surface tension), heat
    const hT = 20;
    const windK = ramp(f, cWind - 4, cWind + 4) * (1 - ramp(f, cWater - 2, cWater + 4));
    const slide = windK * 0, lean = -14 * windK * (0.7 + 0.3 * Math.sin(f * 0.5));
    const x0 = DESK.drop - 40 + ramp(f, cWind, cWater) * 14 + slide;
    const waterK = ramp(f, cWater - 2, cWater + 6);
    const heatK = ramp(f, cHeat - 2, cHeat + 8);
    const pull = Math.sin(f * 0.3) * 1.2;
    const dropX = x0 + 11, dropY = DESK_TOP;
    const z = lerp(10, 9, ramp(f, cTiny, dur));
    shot = (
      <g transform={cam(z, x0 + 4, DESK_TOP - 13)}>
        <Bedroom24 f={f} light={0.6} />
        {waterK > 0 ? (
          <g opacity={waterK}>
            {/* a 1.5 cm droplet clinging to her arm by surface tension */}
            <ellipse cx={dropX + 1} cy={dropY} rx={7.5} ry={0.9} fill="#000" opacity={0.15} />
            <path d={`M${dropX - 4 - pull},${dropY - 9} C${dropX - 6},${dropY - 15} ${dropX + 10},${dropY - 15} ${dropX + 8},${dropY} L${dropX - 6},${dropY} C${dropX - 7},${dropY - 4} ${dropX - 6 - pull},${dropY - 7} ${dropX - 4 - pull},${dropY - 9} Z`} fill="url(#z-drop)" stroke="#9cc8dc" strokeWidth={0.25} />
            <ellipse cx={dropX + 1} cy={dropY - 9} rx={1.4} ry={0.8} fill="#fff" opacity={0.9} />
          </g>
        ) : null}
        <g transform={`rotate(${lean} ${x0} ${DESK_TOP})`}>
          <Person {...CAST.shifter} x={x0} y={DESK_TOP} h={hT} t={f} mood="worried" aR={waterK > 0 ? 55 + pull * 4 : 20} eR={waterK > 0 ? 10 : 20} aL={windK > 0.3 ? 40 : 10} />
        </g>
        <HeatArrows x={x0} y={DESK_TOP + 6} h={hT * 2.4} f={f} k={heatK} n={14} />
      </g>
    );
    caps = (
      <g>
        <Wind f={f} k={windK} y0={500} y1={1300} />
        <Cap x={540} y={470} text="AT 5 CM:" k={ramp(f, cTiny + 4, cTiny + 12)} c="#ffffff" size={40} w={260} />
        <Cap x={540} y={1610} text="AIR RESISTANCE MATTERS MORE" k={windK} c="#bfeaff" size={30} />
        <Cap x={540} y={1610} text="SURFACE TENSION: WATER CLINGS" k={waterK * (1 - heatK)} c="#7fe8ff" size={30} />
        <Cap x={540} y={1610} text="MORE SURFACE PER KG → LOSES HEAT FASTER" k={heatK} c="#ffb04a" size={28} />
        <HeightTag x={540} y={1770} cm={5} k={ramp(f, cTiny, cTiny + 8)} />
      </g>
    );
  }

  const titleK = pop(f - 14, 12) * (1 - ramp(f, cTen - 6, cTen + 2));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ScaleDefs /></defs>
        {shot}
        {caps}
        {titleK > 0 ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={220} textAnchor="middle" fontFamily={SERIF} fontSize={92} fill="#fff" stroke="#06101c" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">SIZE CHANGES</text>
            <text x={540} y={330} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill="#7fe8ff" stroke="#06101c" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">THE RULES OF PHYSICS</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
        {f < 6 ? <rect width={1080} height={1920} fill="#fff" opacity={0.6 * (1 - f / 6)} /> : null}
        {f > dur - 8 ? <rect width={1080} height={1920} fill="#000" opacity={ramp(f, dur - 8, dur)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
