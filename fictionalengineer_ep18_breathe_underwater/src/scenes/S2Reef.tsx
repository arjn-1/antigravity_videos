// S2 — THE OCEAN BECOMES OUR WORLD (0:09–0:23). A spectacular reef: the explorer glides over coral,
// through a rock-arch tunnel with a fish school, a sea turtle and rays pass; then a wide shot of several
// evolved humans swimming together and an ocean-area stat card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { OceanDefs, Water, GodRays, Caustics, Bubbles, Snow, SurfaceBelow, School, Turtle, Ray, Kelp, Coral, Rocks, Swimmer, Fish, waterBot } from "../doc/ocean";
import { DocDefs, FilmLook, Chapter, cam } from "../doc/kit";
import { Haze, RockArch, Pillar, SWIMMERS } from "../doc/x_s23";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, ramp, pop } from "../kit/common";
import { wcue } from "../timing";

const vis = (f: number, a: number, b: number, fade = 12) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

export const S2Reef: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cVisit = wcue(3, 7, "S2");
  const cCoral = wcue(4, 0, "S2");
  const cTurtle = wcue(4, 3, "S2");
  const cMil = wcue(5, 0, "S2");
  const A1 = cVisit + 26, B1 = cMil - 6;
  const vA = vis(f, -20, A1), vB = vis(f, A1, B1), vC = vis(f, B1, dur + 20);
  const bot = waterBot(0.28);
  return (
    <AbsoluteFill style={{ background: "#062a44" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><OceanDefs d={0.22} id="a" /><OceanDefs d={0.3} id="b" /><DocDefs /></defs>

        {/* A — gliding over the reef, parallax pan, slow push */}
        {vA > 0 ? <g opacity={vA}>
          <Water id="a" />
          <g transform={cam(lerp(1.0, 1.12, eio(f / A1)), 540 + f * 0.8, 960)}>
            <SurfaceBelow f={f} y={-140} k={0.6} />
            <GodRays f={f} id="a" k={0.9} />
            {/* far rock formations */}
            <Pillar x={-80} y={1500} w={300} h={1300} c="#1d5468" seed={2} />
            <Pillar x={1150} y={1500} w={360} h={1500} c="#1d5468" seed={3} />
            <Haze c={bot} op={0.35} />
            <School f={f} cx={760 - f * 0.6} cy={520} n={34} r={240} kind="silver" s={0.5} />
            {/* mid reef */}
            <Rocks y={1500} c="#1f4a5a" seed={6} amp={160} />
            {[[-60, 1470, 1.3, 1], [260, 1500, 1.5, 2], [600, 1480, 1.4, 3], [920, 1500, 1.6, 4], [1240, 1490, 1.4, 5]].map(([x, y, s, sd]) => <Coral key={sd} x={x} y={y} s={s} seed={sd} f={f} />)}
            <Kelp x={40} y={1520} h={900} f={f} seed={2} />
            <Kelp x={1100} y={1520} h={1000} f={f} seed={5} c="#2f6a34" />
            {[[300, 1150], [520, 1240], [800, 1180], [980, 1260]].map(([x, y], i) => <Fish key={i} x={x + Math.sin(f * 0.03 + i) * 30} y={y + Math.cos(f * 0.04 + i) * 14} s={0.9} f={f + i * 5} kind={i % 2 ? "clown" : "tang"} c={i % 2 ? "#ff7a2a" : "#ffcf3a"} flip={i % 2 === 0} />)}
            {/* the explorer gliding across */}
            <Swimmer x={lerp(120, 1080, ramp(f, 0, A1))} y={900 + Math.sin(f * 0.05) * 20} h={620} f={f} pitch={-4} />
            <Caustics f={f} y={1300} h={500} k={0.12} />
          </g>
          {/* foreground coral silhouettes for depth */}
          <path d={`M-40,1920 L-40,1640 Q60,1560 120,1650 Q180,1540 260,1660 Q300,1720 300,1920 Z`} fill="#06283a" opacity={0.85} transform={`translate(${-f * 1.6} 0)`} />
          <path d={`M780,1920 Q800,1700 900,1660 Q980,1600 1060,1680 Q1120,1720 1140,1920 Z`} fill="#06283a" opacity={0.85} transform={`translate(${-f * 1.6} 0)`} />
          <Chapter f={f} t0={6} dur={A1 - 30} title={"THE OCEAN IS\nOUR NEW FRONTIER"} kicker="EP. 18 · FICTIONAL ENGINEER" x={540} y={260} a="middle" />
        </g> : null}

        {/* B — through the rock-arch tunnel; fish school, turtle, rays */}
        {vB > 0 ? <g opacity={vB}>
          <Water id="b" />
          <g transform={cam(lerp(1.35, 1.0, eio(ramp(f, A1 - 12, B1))), 540, lerp(1000, 940, ramp(f, A1, B1)))}>
            <GodRays f={f} id="b" k={0.6} x0={100} n={5} />
            {/* the bright opening beyond the tunnel */}
            <ellipse cx={540} cy={820} rx={360} ry={420} fill="#3fb0d0" opacity={0.6} />
            <Ray x={lerp(1200, 300, ramp(f, A1, B1))} y={640} s={0.55} f={f} c="#24465a" />
            <Haze c={bot} op={0.25} />
            <Turtle x={lerp(-260, 560, eio(ramp(f, cTurtle - 20, B1 + 10)))} y={1000} s={0.9} f={f} />
            <School f={f} cx={540} cy={760} n={40} r={300} kind="tang" s={0.42} speed={0.03} />
            <RockArch x={540} y={1650} s={1.25} />
            <Rocks y={1640} c="#0f3442" seed={9} amp={80} />
            {[[160, 1640, 1.2, 7], [900, 1650, 1.3, 8]].map(([x, y, s, sd]) => <Coral key={sd} x={x} y={y} s={s} seed={sd} f={f} />)}
            <Swimmer x={lerp(240, 760, ramp(f, A1, B1))} y={1140} h={560} f={f} pitch={-10} />
          </g>
          {f > cCoral - 6 ? <g opacity={1 - ramp(f, B1 - 16, B1)}>
            {["CORAL REEFS", "SEA TURTLES", "ENDLESS BLUE"].map((t, i) => {
              const t0 = [cCoral, cTurtle, wcue(4, 5, "S2")][i];
              const k = pop(f - t0, 12);
              return k > 0 ? <g key={t} transform={`translate(${120} ${300 + i * 90}) scale(${k})`}>
                <rect x={0} y={-44} width={14} height={60} fill="#7fe8ff" />
                <text x={34} y={0} fontFamily={SANS} fontWeight={800} fontSize={46} letterSpacing={6} fill="#fff" stroke="#00141f" strokeOpacity={0.6} strokeWidth={6} paintOrder="stroke">{t}</text>
              </g> : null;
            })}
          </g> : null}
        </g> : null}

        {/* C — wide: several evolved humans swimming together + the stat card */}
        {vC > 0 ? <g opacity={vC}>
          <Water id="a" />
          <g transform={cam(lerp(1.15, 0.92, eio(ramp(f, B1, dur))), 540, 980)}>
            <SurfaceBelow f={f} y={-60} k={0.5} />
            <GodRays f={f} id="a" k={0.8} />
            <Pillar x={140} y={1700} w={260} h={1100} c="#1d5468" seed={11} />
            <Pillar x={980} y={1700} w={300} h={1300} c="#1d5468" seed={12} />
            <Haze c={bot} op={0.3} />
            <Rocks y={1700} c="#1f4a5a" seed={13} amp={140} />
            {[[100, 1690, 1.2, 9], [520, 1700, 1.4, 10], [900, 1690, 1.2, 11]].map(([x, y, s, sd]) => <Coral key={sd} x={x} y={y} s={s} seed={sd} f={f} />)}
            {/* the group, in a loose formation, swimming up-right */}
            {SWIMMERS.map((p, i) => {
              const ox = [-300, -120, 80, 260, -40][i], oy = [200, 40, 260, 120, 420][i];
              return <Swimmer key={i} x={lerp(300, 760, ramp(f, B1, dur)) + ox} y={980 + oy + Math.sin(f * 0.05 + i) * 16} h={380} f={f + i * 7} pitch={-16} who={p as object} bubbles={i % 2 === 0} />;
            })}
            <Swimmer x={lerp(360, 820, ramp(f, B1, dur))} y={860} h={460} f={f} pitch={-16} />
            <School f={f} cx={720} cy={520} n={26} r={200} kind="silver" s={0.45} />
          </g>
          {/* stat card */}
          {(() => {
            const k = pop(f - cMil, 14);
            const count = Math.round(361 * ease(ramp(f, cMil, cMil + 40)));
            return k > 0 ? <g transform={`translate(540 360) scale(${k})`}>
              <rect x={-420} y={-150} width={840} height={300} rx={20} fill="rgba(2,20,34,0.72)" stroke="#7fe8ff" strokeWidth={3} />
              <text x={0} y={-80} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={8} fill="#7fe8ff">THE WORLD OCEAN</text>
              <text x={0} y={30} textAnchor="middle" fontFamily={SERIF} fontSize={120} fill="#fff">{count} MILLION</text>
              <text x={0} y={105} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={44} letterSpacing={4} fill="#fff">km² · ~71% OF EARTH</text>
            </g> : null;
          })()}
          <g opacity={ramp(f, cMil + 40, cMil + 56)}>
            <text x={540} y={590} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={4} fill="#dff8ff" stroke="#00141f" strokeOpacity={0.6} strokeWidth={5} paintOrder="stroke">THE SUNLIT SHALLOWS COME FIRST</text>
          </g>
        </g> : null}

        <Snow f={f} n={70} op={0.5} />
        <Bubbles f={f} x={900} y={1900} n={10} rise={1800} spread={120} seed={4} op={0.5} />
        <rect width={1080} height={1920} fill="url(#a-vig)" />
        <FilmLook f={f} grain={0.05} vig={0.4} />
      </svg>
    </AbsoluteFill>
  );
};
