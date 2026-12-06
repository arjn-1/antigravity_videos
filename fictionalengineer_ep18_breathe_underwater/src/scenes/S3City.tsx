// S3 — UNDERWATER CITIES (0:23–0:37). Domes rise out of the haze and light up on "cities"; a research
// lab (ecosystems), a seaweed farm being harvested (food), survey lights over the sea floor (resources);
// then a wordless sweeping reveal of the whole settlement: domes, tube walkways, commuters, a netted
// children's park, kelp farms and glowing floor lights.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { OceanDefs, Water, GodRays, Bubbles, Snow, Coral, Rocks, Swimmer, Fish, School, Kelp, waterBot } from "../doc/ocean";
import { DocDefs, FilmLook, Chapter, cam } from "../doc/kit";
import { Haze, Dome, Tube, FloorLights, KelpFarm, NetPark, SWIMMERS, Worker, Pillar } from "../doc/x_s23";
import { Person, CAST } from "../doc/people";
import { SANS } from "../doc/palette";
import { clamp, ease, eio, lerp, ramp, pop } from "../kit/common";
import { wcue } from "../timing";

const vis = (f: number, a: number, b: number, fade = 12) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

const Tag: React.FC<{ f: number; t0: number; text: string; y?: number }> = ({ f, t0, text, y = 560 }) => {
  const k = pop(f - t0, 12);
  if (k <= 0) return null;
  return (
    <g transform={`translate(540 ${y}) scale(${k})`}>
      <rect x={-text.length * 17 - 30} y={-46} width={text.length * 34 + 60} height={66} rx={33} fill="rgba(2,20,34,0.72)" stroke="#7fe8ff" strokeWidth={3} />
      <text x={0} y={2} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={36} letterSpacing={5} fill="#fff">{text}</text>
    </g>
  );
};

/** the whole settlement laid out on a wide world (x -1400…2600), sea floor at y 1500 */
const Settlement: React.FC<{ f: number; light: number; lightIdx?: number }> = ({ f, light, lightIdx = 99 }) => {
  const domes: [number, number, number, number][] = [
    // x, y, r, seed
    [-1050, 1480, 220, 1], [-600, 1500, 380, 2], [-150, 1470, 260, 3], [380, 1500, 470, 4], [900, 1470, 280, 5],
    [1350, 1500, 360, 6], [1800, 1480, 240, 7], [2250, 1500, 320, 8],
  ];
  return (
    <g>
      {/* distant domes (hazy) */}
      {[[-1300, 1380, 140], [-350, 1360, 170], [700, 1370, 160], [1600, 1360, 190], [2400, 1380, 150]].map(([x, y, r], i) => (
        <Dome key={`far${i}`} x={x} y={y} r={r} f={f} seed={20 + i} lightK={light} />
      ))}
      <Haze c={waterBot(0.4)} op={0.45} />
      <Rocks y={1520} c="#123848" seed={31} amp={90} />
      <rect x={-2000} y={1500} width={6000} height={3000} fill="#0e3040" />
      {/* tubes between neighbouring domes */}
      {domes.slice(0, -1).map(([x, y, r], i) => {
        const [x2, y2, r2] = domes[i + 1];
        return <Tube key={`t${i}`} x1={x + r * 0.85} y1={y - r * 0.35} x2={x2 - r2 * 0.85} y2={y2 - r2 * 0.35} f={f + i * 20} w={40} />;
      })}
      {domes.map(([x, y, r, sd], i) => (
        <Dome key={`d${i}`} x={x} y={y} r={r} f={f} seed={sd} lightK={i <= lightIdx ? light : 0.15}
          inside={r > 300 ? <g>{[0, 1, 2].map((k) => <Worker key={k} x={x - r * 0.45 + k * r * 0.42} y={y - r * 0.12} h={r * 0.42} f={f} i={k + i} />)}</g> : null} />
      ))}
      <FloorLights x0={-1400} x1={2600} y={1560} f={f} n={44} />
      <FloorLights x0={-1300} x1={2500} y={1640} f={f + 20} n={30} c="#ffd98a" />
    </g>
  );
};

export const S3City: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cCities = wcue(6, 4, "S3");
  const cEco = wcue(6, 8, "S3");
  const cFood = wcue(6, 13, "S3");
  const cRes = wcue(6, 16, "S3");
  const cSea = wcue(6, 20, "S3");
  const A1 = cEco - 8, B1 = cFood - 10, C1 = cRes - 6, D1 = cSea + 10;
  const vA = vis(f, -20, A1), vB = vis(f, A1, B1), vC = vis(f, B1, C1), vD = vis(f, C1, D1), vE = vis(f, D1, dur + 20);
  const light = ease(ramp(f, cCities - 10, cCities + 30));
  return (
    <AbsoluteFill style={{ background: "#041c30" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><OceanDefs d={0.38} id="c" /><OceanDefs d={0.3} id="l" /><DocDefs /></defs>

        {/* A — domes rise out of the haze and light up on "cities" */}
        {vA > 0 ? <g opacity={vA}>
          <Water id="c" />
          <g transform={cam(lerp(1.25, 1.0, eio(ramp(f, 0, A1))), lerp(300, 420, ramp(f, 0, A1)), 1150)}>
            <GodRays f={f} id="c" k={0.5} />
            <Settlement f={f} light={light} lightIdx={Math.floor(ramp(f, cCities - 10, cCities + 40) * 8)} />
            <Swimmer x={lerp(-200, 700, ramp(f, 0, A1))} y={760} h={420} f={f} pitch={8} />
          </g>
          <Chapter f={f} t0={4} dur={A1 - 20} title={"A NEW CIVILISATION\nUNDERWATER"} x={540} y={260} a="middle" />
        </g> : null}

        {/* B — research lab: scientists studying deep ecosystems */}
        {vB > 0 ? <g opacity={vB}>
          <Water id="l" />
          <g transform={cam(lerp(1.0, 1.1, ramp(f, A1, B1)), 540, 1000)}>
            {/* interior: curved glass wall, instruments, a specimen tank */}
            <rect x={-200} y={-200} width={1500} height={2400} fill="#0b2f44" />
            <path d="M-100,200 Q540,-120 1180,200 L1180,1400 L-100,1400 Z" fill="#1d6a8a" opacity={0.5} />
            {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-100 + i * 213},${200 - Math.sin((i / 6) * Math.PI) * 300} V1400`} stroke="#cfeff6" strokeOpacity={0.25} strokeWidth={6} />)}
            <School f={f} cx={540} cy={560} n={20} r={260} kind="tang" s={0.5} />
            <Coral x={300} y={1180} s={0.9} seed={14} f={f} dim={0.2} />
            <rect x={-200} y={1300} width={1500} height={800} fill="#0a2230" />
            {/* consoles */}
            {[[120, 1300], [760, 1300]].map(([x, y], i) => (
              <g key={i}>
                <rect x={x} y={y - 160} width={260} height={160} rx={10} fill="#16323f" />
                <rect x={x + 16} y={y - 300} width={228} height={130} rx={8} fill="#062a3a" stroke="#7fe8ff" strokeWidth={3} />
                <path d={`M${x + 30},${y - 230} ${Array.from({ length: 10 }).map((_, j) => `L${x + 30 + j * 22},${y - 230 + Math.sin(f * 0.15 + j + i) * 30}`).join(" ")}`} stroke="#7fe8ff" strokeWidth={4} fill="none" />
              </g>
            ))}
            <Worker x={250} y={1340} h={560} f={f} i={1} lab aR={80} />
            <Worker x={860} y={1340} h={540} f={f} i={3} lab aR={60} />
          </g>
          <Tag f={f} t0={cEco - 4} text="EXPLORE DEEP ECOSYSTEMS" y={260} />
        </g> : null}

        {/* C — a seaweed farm being harvested */}
        {vC > 0 ? <g opacity={vC}>
          <Water id="l" />
          <g transform={cam(lerp(1.1, 1.0, ramp(f, B1, C1)), lerp(500, 600, ramp(f, B1, C1)), 1000)}>
            <GodRays f={f} id="l" k={0.7} />
            <Haze c={waterBot(0.3)} op={0.2} />
            <Rocks y={1500} c="#18485a" seed={40} amp={60} />
            <KelpFarm x={-120} y={1480} w={1340} rows={4} f={f} s={1.3} />
            {SWIMMERS.slice(0, 3).map((p, i) => <Swimmer key={i} x={200 + i * 340 + Math.sin(f * 0.04 + i) * 20} y={900 + (i % 2) * 140} h={360} f={f + i * 9} pitch={-30} who={p as object} bubbles={false} />)}
            {/* harvest crates */}
            {[260, 620, 940].map((x, i) => <rect key={i} x={x} y={1440} width={120} height={70} rx={8} fill="#c98a3a" />)}
          </g>
          <Tag f={f} t0={cFood - 4} text="GROW NEW KINDS OF FOOD" y={260} />
        </g> : null}

        {/* D — survey lights over the sea floor: resources */}
        {vD > 0 ? <g opacity={vD}>
          <Water id="c" />
          <g transform={cam(lerp(1.0, 1.15, ramp(f, C1, D1)), 540, 1100)}>
            <Rocks y={1300} c="#0f2f3d" seed={44} amp={200} />
            <rect x={-300} y={1300} width={1700} height={900} fill="#0b2a36" />
            {Array.from({ length: 6 }).map((_, i) => {
              const x = 120 + i * 170, y = 1340 + (i % 2) * 60;
              const k = 0.5 + 0.5 * Math.sin(f * 0.12 + i);
              return <g key={i}>
                <path d={`M${x - 60 + Math.sin(f * 0.02) * 30},700 L${x - 90},${y} L${x + 90},${y} Z`} fill="#bff4ff" opacity={0.08 + 0.05 * k} />
                <ellipse cx={x} cy={y} rx={70} ry={16} fill="#bff4ff" opacity={0.2 + 0.2 * k} />
                <circle cx={x - 20} cy={y - 6} r={10} fill="#ffd23f" opacity={0.8} />
              </g>;
            })}
            <Swimmer x={lerp(-100, 600, ramp(f, C1, D1))} y={760} h={420} f={f} pitch={14} />
            <Swimmer x={lerp(200, 900, ramp(f, C1, D1))} y={980} h={360} f={f + 11} pitch={18} who={SWIMMERS[0] as object} />
          </g>
          <Tag f={f} t0={cRes - 4} text="RESOURCES BENEATH THE SEA" y={260} />
        </g> : null}

        {/* E — the big sweeping reveal of the whole settlement */}
        {vE > 0 ? <g opacity={vE}>
          <Water id="c" />
          {(() => {
            const t = eio(ramp(f, D1, dur));
            const z = lerp(1.25, 0.6, t);
            const cx = lerp(-700, 650, t), cy = lerp(1300, 1380, t);
            return (
              <g transform={cam(z, cx, cy)}>
                <Settlement f={f} light={1} />
                {/* a nearer row of habitats on the lower terrace */}
                <rect x={-2000} y={2470} width={6000} height={2000} fill="#0a2633" />
                <Tube x1={-150} y1={2380} x2={500} y2={2340} f={f} w={50} />
                <Tube x1={1050} y1={2340} x2={1650} y2={2390} f={f + 30} w={50} />
                {[[-500, 2500, 400, 41], [780, 2520, 360, 42], [1950, 2500, 420, 43]].map(([x, y, r, sd]) => (
                  <Dome key={sd} x={x} y={y} r={r} f={f} seed={sd} inside={<g>{[0, 1, 2].map((k) => <Worker key={k} x={x - r * 0.45 + k * r * 0.42} y={y - r * 0.12} h={r * 0.42} f={f} i={k + sd} />)}</g>} />
                ))}
                <FloorLights x0={-1400} x1={2600} y={2560} f={f + 10} n={40} />
                <FloorLights x0={-1400} x1={2600} y={2700} f={f + 30} n={30} c="#ffd98a" />
                {/* children's netted park + kids swimming inside */}
                <NetPark x={150} y={1560} r={330} />
                {[0, 1, 2].map((k) => (
                  <Swimmer key={k} x={60 + k * 110 + Math.sin(f * 0.06 + k) * 30} y={1400 + Math.cos(f * 0.05 + k) * 40} h={140} f={f + k * 5} pitch={-20 + k * 10}
                    who={{ ...(SWIMMERS[k + 1] as object), c: ["#ffb03a", "#ff5a7a", "#5ad08a"][k] }} bubbles={false} />
                ))}
                <KelpFarm x={1600} y={1600} w={700} rows={3} f={f} s={0.8} />
                {/* commuters swimming between domes */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <Swimmer key={`c${i}`} x={((f * (2 + (i % 3)) + i * 520) % 4200) - 1500} y={900 + (i % 4) * 110} h={160} f={f + i * 4} pitch={-6} who={SWIMMERS[i % 5] as object} bubbles={false} />
                ))}
                <School f={f} cx={600} cy={700} n={40} r={500} kind="silver" s={0.5} />
                {[[-1400, 1700, 1.6, 21], [-900, 1720, 1.4, 22], [2500, 1710, 1.6, 24], [200, 2560, 1.3, 25], [1400, 2580, 1.3, 26]].map(([x, y, s, sd]) => <Coral key={sd} x={x} y={y} s={s} seed={sd} f={f} />)}
                <Kelp x={-1500} y={1720} h={1100} f={f} seed={3} />
                <Kelp x={2700} y={1720} h={1200} f={f} seed={6} />
                <Swimmer x={lerp(-900, 900, t)} y={1000} h={300} f={f} pitch={-4} />
                {void Person}{void CAST}{void Fish}{void Pillar}
              </g>
            );
          })()}
        </g> : null}

        <Snow f={f} n={70} op={0.45} />
        <Bubbles f={f} x={200} y={1900} n={8} rise={1800} spread={120} seed={9} op={0.4} />
        <rect width={1080} height={1920} fill="url(#c-vig)" />
        <FilmLook f={f} grain={0.05} vig={0.4} />
      </svg>
    </AbsoluteFill>
  );
};
