// S3 — NO TEMPERATURE LIMITS? (0:22–0:37). A rapidly changing world: the main character studied in a glass
// temperature chamber (−60…+70 °C, his reading stays 37.0) → rescue team in a night blizzard → steel-frame
// construction in a +52 °C desert → polar research camp (tents, drill rig, flags) → wide glacier traverse →
// a FICTIONAL futuristic city built for extreme climates.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClimateDefs, Desert, Snowscape, Snow, Sand, HeatHaze, TempGauge, Shield } from "../doc/climate";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Chapter, cam, ramp } from "../doc/kit";
import { eio, eout, lerp, clamp } from "../kit/common";
import { wcue } from "../timing";
import { X23Defs, Tag, Crane, SteelFrame, DomeTent, DrillRig, Flag, Beam, SnowCat, Chamber, Dial, FutureCity } from "../doc/x_s23";

const VEST = { outfit: "modern" as const, c: "#ee7a24", c2: "#3a3e46", head: "helmet" as const, headC: "#f2c230" };
const PARKA = { outfit: "modern" as const, c: "#c83a2a", c2: "#2a2e38", head: "cap" as const, headC: "#2a2e38" };
const RESCUE = { outfit: "modern" as const, c: "#ff6a1a", c2: "#24282e", head: "helmet" as const, headC: "#e8e8e8" };
const LABC = { outfit: "modern" as const, c: "#eef1f4", c2: "#34404e", head: "none" as const };

export const S3World: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const tB = wcue(4, 4, "S3") - 2;           // "easier to explore"
  const tC = wcue(5, 2, "S3") - 4;           // "work in places…"
  const tD = wcue(5, 10, "S3") - 4;          // "too cold"
  const tE = wcue(5, 17, "S3") - 6;          // "exploration"
  const tF = wcue(5, 19, "S3") - 6;          // "construction"

  let shot: React.ReactNode = null;
  let hud: React.ReactNode = null;
  if (f < tB) {
    // A — glass test chamber
    const t = f / tB;
    const temp = lerp(-60, 70, eio(clamp((Math.sin(f * 0.09 - 1.6) + 1) / 2)));
    shot = (
      <g transform={cam(lerp(1.0, 1.1, t), 540, 1100)}>
        <rect x={-400} y={-400} width={1900} height={2800} fill="url(#x-lab)" />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-100 + i * 240} y={380} width={150} height={20} rx={10} fill="#dff2ff" opacity={0.5} />)}
        <rect x={-400} y={1640} width={1900} height={800} fill="#1c2430" />
        <path d="M-400,1640 L1500,1640" stroke="#4a5a6a" strokeWidth={4} />
        <Chamber x={540} y={1640} w={620} h={1080} temp={temp} f={f}>
          <Person {...CAST.thermo} x={540} y={1620} h={900} t={f} facing={0.1} aL={10} aR={10} />
        </Chamber>
        <Dial x={930} y={760} r={95} temp={temp} />
        <line x1={930} y1={870} x2={930} y2={1640} stroke="#3a4450" strokeWidth={12} />
        <Person {...LABC} skin="#e2b48c" hair="#5a3a22" x={110} y={1900} h={1000} t={f} facing={0.6} hold="paper" />
        <Person {...LABC} skin="#6a4228" hair="#1b1410" beard="full" x={1010} y={1920} h={980} t={f} facing={-0.6} hold="paper" />
      </g>
    );
    hud = <TempGauge x={540} y={1760} outside={temp} s={0.7} k={eout(ramp(f, 8, 18))} />;
  } else if (f < tC) {
    // B — rescue team in a night blizzard
    const l = f - tB, t = l / (tC - tB);
    shot = (
      <g>
        <g transform={cam(lerp(1.15, 1.02, t), lerp(500, 580, t), 1200)}>
          <Snowscape f={f} />
          <rect x={-800} y={-800} width={2700} height={3600} fill="url(#x-night)" opacity={0.82} />
          <SnowCat x={880} y={1500} s={0.9} f={f} />
          <Beam x={1075} y={1424} ang={170} len={1000} w={140} op={0.35} />
          {[[200, 1640, 700], [430, 1600, 620], [620, 1580, 560]].map(([x, y, h], i) => (
            <g key={i}>
              <Person {...(i === 0 ? CAST.thermo : RESCUE)} skin={i === 0 ? (CAST.thermo.skin as string) : "#9a6a46"} x={x} y={y} h={h} t={f} walk={f * 0.22 + i} facing={-0.4} />
              <Beam x={x - 30} y={y - h * 0.86} ang={lerp(195, 215, (Math.sin(f * 0.07 + i * 2) + 1) / 2)} len={800} w={110} op={0.45} />
            </g>
          ))}
          <path d="M-200,1700 Q300,1650 900,1690 L1400,1700 L1400,2300 L-200,2300 Z" fill="#cfd9e6" opacity={0.85} />
        </g>
        <Snow f={f} storm={1} n={240} op={0.9} seed={14} />
      </g>
    );
    hud = <Tag x={60} y={560} text="RESCUE · BLIZZARD −40°C" c="#7fe8ff" k={eout(ramp(l, 4, 14))} />;
  } else if (f < tD) {
    // C — desert construction, +52 °C; tilt up the steel frame
    const l = f - tC, t = l / (tD - tC);
    shot = (
      <g>
        <g transform={cam(1.08, 540, lerp(1350, 900, eio(t)))}>
          <Desert f={f} sunY={260} />
          <SteelFrame x={260} y={1500} w={460} floors={16} fh={70} built={1} clad={0.35} />
          <Crane x={820} y={1520} h={1250} swing={Math.sin(f * 0.03) * 0.6} load={0.5 + 0.3 * Math.sin(f * 0.04)} />
          <Crane x={120} y={1540} h={980} swing={-0.3 + Math.sin(f * 0.025 + 1) * 0.4} c="#e8a020" />
          {[[330, 1500 - 70 * 9, 120], [560, 1500 - 70 * 12, 110], [640, 1500 - 70 * 6, 120]].map(([x, y, h], i) => <Person key={i} {...VEST} skin={["#8a5a3a", "#a87650", "#6a4228"][i]} x={x} y={y} h={h} t={f} lod="far" aL={20} aR={40 + 30 * Math.sin(f * 0.2 + i)} />)}
          <Person {...CAST.thermo} head="helmet" headC="#f2c230" x={500} y={1720} h={560} t={f} facing={-0.4} aL={10} aR={60} hold="tool" />
          <Person {...VEST} skin="#9a6a46" x={160} y={1760} h={600} t={f} facing={0.5} aR={30} />
          <rect x={620} y={1640} width={360} height={60} fill="#6a3a2a" />
          <rect x={640} y={1580} width={320} height={60} fill="#7a4a2a" />
        </g>
        <HeatHaze f={f} y0={500} y1={1800} op={0.18} />
        <Sand f={f} n={40} op={0.5} />
      </g>
    );
    hud = <Tag x={60} y={560} text="DESERT BUILD SITE · +52°C" c="#ffb25a" k={eout(ramp(l, 3, 12))} />;
  } else if (f < tE) {
    // D — polar research camp, −50 °C
    const l = f - tD, t = l / (tE - tD);
    shot = (
      <g>
        <g transform={cam(lerp(1.1, 1.18, t), lerp(560, 500, t), 1300)}>
          <Snowscape f={f} />
          <DomeTent x={170} y={1460} s={0.9} />
          <DomeTent x={420} y={1430} s={0.6} c="#f2a02a" />
          <DrillRig x={830} y={1500} s={1.3} f={f} />
          <Flag x={330} y={1470} s={1} f={f} c="#e83a2a" wind={1.4} />
          <Flag x={620} y={1440} s={0.7} f={f + 9} c="#2a6aff" wind={1.4} />
          <Person {...PARKA} skin="#e2b48c" hair="#5a3a22" x={700} y={1720} h={520} t={f} facing={0.3} aR={50} hold="tool" />
          <Person {...PARKA} skin="#7a4e30" hair="#1b1410" beard="full" x={960} y={1740} h={500} t={f} facing={-0.4} hold="paper" />
          <Shield x={420} y={1760} h={640} f={f} k={0.3} />
          <Person {...CAST.thermo} x={420} y={1760} h={640} t={f} facing={0.4} aL={14} aR={40} hold="paper" />
        </g>
        <Snow f={f} storm={0.7} n={120} op={0.8} seed={4} />
      </g>
    );
    hud = <Tag x={60} y={560} text="POLAR RESEARCH · −50°C" c="#7fe8ff" k={eout(ramp(l, 3, 12))} />;
  } else if (f < tF) {
    // E — wide glacier traverse (aerial)
    const l = f - tE, t = l / (tF - tE);
    shot = (
      <g>
        <g transform={cam(lerp(0.62, 0.7, t), 540, 1200)}>
          <Snowscape f={f} />
          <path d="M-800,1500 Q200,1420 1900,1560" stroke="#b8c8d8" strokeWidth={10} fill="none" />
          {Array.from({ length: 9 }).map((_, i) => <Person key={i} {...(i === 4 ? CAST.thermo : PARKA)} skin="#9a6a46" x={-200 + i * 160 + l * 3} y={1480 + i * 6} h={160} t={f} walk={f * 0.3 + i} lod="far" facing={0.5} />)}
          <Flag x={1500} y={1560} s={1.2} f={f} c="#e83a2a" wind={1.3} />
          <DomeTent x={1700} y={1570} s={0.8} />
        </g>
        <Snow f={f} storm={0.8} n={90} op={0.7} seed={9} />
      </g>
    );
    hud = <Tag x={60} y={560} text="NEW ROUTES OPEN" c="#7fe8ff" k={eout(ramp(l, 2, 10))} />;
  } else {
    // F — futuristic extreme-climate city: pull back from tower tops to the whole skyline
    const l = f - tF, t = l / (dur - tF);
    shot = (
      <g>
        <g transform={cam(lerp(1.7, 1.0, eio(clamp(t * 1.3))), 540, lerp(700, 1000, eio(clamp(t * 1.3))))}>
          <FutureCity f={f} lit={0.75} />
        </g>
        <HeatHaze f={f} y0={1100} y1={1700} op={0.08} />
      </g>
    );
    hud = <g><Tag x={540} y={560} a="middle" text="EXTREME-CLIMATE CITY · CONCEPT" c="#ffd23f" k={eout(ramp(l, 6, 16))} /></g>;
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ClimateDefs /><X23Defs /></defs>
        {shot}
        {hud}
        <Chapter f={f} t0={4} dur={tB - 14} kicker="A NEW WORLD" title={"NO TEMPERATURE\nLIMITS?"} x={540} y={230} a="middle" />
        <FilmLook f={f} grain={0.05} />
        {[tB, tC, tD, tE, tF].map((c, i) => (f >= c && f < c + 3 ? <rect key={i} width={1080} height={1920} fill="#fff" opacity={0.3 * (1 - (f - c) / 3)} /> : null))}
      </svg>
    </AbsoluteFill>
  );
};
