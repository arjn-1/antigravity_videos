// S4 — BUT THE OCEAN IS NOT FRIENDLY (0:37–0:51). The explorer descends; blue turns to black and the
// sun rays die; a huge shadow passes; currents shove him sideways; temperature and pressure readouts
// climb; a large shark glides past (no attack); the deep glows with strange life; a depth bar to the
// 11,000 m trench ends on "NOT SURVIVABLE".
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { OceanDefs, Water, GodRays, Bubbles, Snow, Swimmer, Kelp, Rocks } from "../doc/ocean";
import { DocDefs, FilmLook, Chapter, cam, ramp } from "../doc/kit";
import { Shark, Jelly, Angler, Readouts, DepthBar, CurrentStreaks, fade } from "../doc/x_s45";
import { clamp, ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";

const SC = "S4";
const Lamp: React.FC<{ x: number; y: number; h: number; ang: number; k: number }> = ({ x, y, h, ang, k }) => {
  if (k <= 0) return null;
  const t = (ang * Math.PI) / 180;
  const hx = x + 0.38 * h * Math.sin(t), hy = y - 0.38 * h * Math.cos(t);
  const L = 900, spread = 0.32;
  const p1 = [hx + Math.sin(t - spread) * L, hy - Math.cos(t - spread) * L];
  const p2 = [hx + Math.sin(t + spread) * L, hy - Math.cos(t + spread) * L];
  return (
    <g opacity={k} style={{ mixBlendMode: "screen" }}>
      <polygon points={`${hx},${hy} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`} fill="url(#s4-beam)" />
      <circle cx={hx} cy={hy} r={14} fill="#fffbe0" />
    </g>
  );
};

export const S4Deep: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cDang = wcue(7, 4, SC);
  const cCur = wcue(8, 1, SC), cFreeze = wcue(8, 2, SC), cCrush = wcue(8, 4, SC), cPred = wcue(8, 7, SC);
  const cBreath = wcue(9, 0, SC), cDepth = wcue(9, 6, SC);
  const d = lerp(0.3, 0.96, eio(ramp(f, 0, cBreath)));
  const rays = 1 - ramp(f, 20, 140);
  // shot windows
  const A1 = cCur - 8, B1 = cPred - 6, C1 = cBreath - 6;
  const vA = fade(f, -20, A1, 10), vB = fade(f, A1, B1, 10), vC = fade(f, B1, C1, 10), vD = fade(f, C1, dur + 20, 10);
  // explorer state
  const descend = f;
  const depthM = lerp(20, 140, ramp(f, 0, C1));
  const temp = lerp(18, 4, ramp(f, cFreeze - 10, cFreeze + 20));
  const atm = 1 + depthM / 10;
  const active = f >= cPred ? -1 : f >= cCrush ? 2 : f >= cFreeze ? 1 : f >= cCur ? 0 : -1;
  const flick = f >= cCrush && f < cPred + 20 ? (Math.floor(f / 3) % 3 === 0 ? 0.15 : 1) : 1;
  return (
    <AbsoluteFill style={{ background: "#010409" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <OceanDefs d={d} id="s4" /><DocDefs />
          <linearGradient id="s4-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6cf" stopOpacity={0.5} /><stop offset="1" stopColor="#fff6cf" stopOpacity={0} /></linearGradient>
          <radialGradient id="s4-dark" cx="0.5" cy="0.5" r="0.7"><stop offset="0.3" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.85} /></radialGradient>
        </defs>
        <Water id="s4" />

        {/* A — the descent; a huge shadow crosses far away */}
        {vA > 0 ? <g opacity={vA}>
          <g transform={cam(lerp(1.0, 1.15, ramp(f, 0, A1)), 540, 900 + descend * 0.6)}>
            <GodRays f={f} k={rays} id="s4" />
            <Shark x={lerp(1600, -600, ramp(f, 30, A1 + 10))} y={1150 + descend * 0.6} s={1.1} f={f} silhouette op={0.35 * ramp(f, 30, 50)} flip />
            <Rocks y={1900 + descend * 0.6} c="#0f2a36" seed={9} amp={260} />
            <Kelp x={140} y={1950 + descend * 0.6} h={900} f={f} c="#1f4a3a" />
            <Kelp x={960} y={1950 + descend * 0.6} h={700} f={f} seed={3} c="#1f4a3a" />
            <Swimmer x={540} y={760 + descend * 0.6} h={560} f={f} pitch={70} mood="neutral" />
          </g>
          <Snow f={f} n={60} op={0.5} />
        </g> : null}

        {/* B — currents, cold, pressure */}
        {vB > 0 ? <g opacity={vB}>
          <g transform={cam(1.0 + 0.04 * Math.sin(f * 0.05), 540, 960)}>
            <Rocks y={1840} c="#0a1e28" seed={12} amp={200} />
            {(() => {
              const drift = lerp(320, 760, ease(ramp(f, cCur, B1)));
              const wob = Math.sin(f * 0.25) * 14 * ramp(f, cCur, cCur + 10);
              return <>
                <Swimmer x={drift} y={980} h={520} f={f} pitch={25 + wob} mood="worried" />
                <Lamp x={drift} y={980} h={520} ang={78 + 25 + wob} k={flick * 0.9} />
              </>;
            })()}
          </g>
          <CurrentStreaks f={f} k={ramp(f, cCur - 6, cCur + 10)} />
          <Snow f={f} n={70} op={0.45} />
          <Readouts x={640} y={440} depth={depthM} temp={temp} atm={atm} active={active} k={ramp(f, A1 + 4, A1 + 20)} />
          {f >= cCrush ? <text x={835} y={740} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={22} fill="#8fd8ee" opacity={ramp(f, cCrush, cCrush + 10)}>+1 atm every 10 m</text> : null}
        </g> : null}

        {/* C — predator: a large shark glides past */}
        {vC > 0 ? <g opacity={vC}>
          <g transform={cam(lerp(1.05, 1.15, ramp(f, B1, C1)), 540, 960)}>
            <Snow f={f} n={40} op={0.4} />
            <Swimmer x={330} y={1180} h={360} f={f} pitch={10} mood="worried" bubbles />
            <Lamp x={330} y={1180} h={360} ang={88} k={0.7} />
            <Shark x={lerp(1750, -650, ramp(f, B1 - 4, C1 + 8))} y={800} s={1.15} f={f} flip />
          </g>
          <text x={540} y={420} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={44} letterSpacing={8} fill="#ffb39a" opacity={ramp(f, cPred - 2, cPred + 8) * (1 - ramp(f, C1 - 14, C1))}>PREDATORS</text>
        </g> : null}

        {/* D — the abyss: bioluminescence and the depth bar */}
        {vD > 0 ? <g opacity={vD}>
          <rect x={0} y={0} width={1080} height={1920} fill="#010307" opacity={0.6} />
          <g transform={cam(lerp(1.0, 1.08, ramp(f, C1, dur)), 540, 960)}>
            <Snow f={f} n={110} glow op={0.8} seed={8} />
            <Jelly x={240} y={560} s={0.9} f={f} />
            <Jelly x={880} y={1650} s={0.6} f={f + 30} c="#c79aff" />
            <Angler x={300} y={1690} s={0.9} f={f} />
            <Swimmer x={240} y={1060} h={300} f={f} pitch={40} mood="worried" bubbles={false} />
            <Lamp x={240} y={1060} h={300} ang={118} k={0.55} />
          </g>
          <DepthBar x={700} y={360} h={860} p={ease(ramp(f, C1 + 6, cDepth + 6))} danger={ramp(f, cDepth, cDepth + 10)} />
        </g> : null}

        <rect width={1080} height={1920} fill="url(#s4-dark)" opacity={ramp(f, 0, A1 + 40)} />
        <Bubbles f={f} x={540} y={1950} n={6} seed={4} spread={600} rise={2100} op={0.3} />
        <Chapter f={f} t0={cDang - 30} dur={120} kicker="DANGER" title={"THE DEEP OCEAN IS\nSTILL DANGEROUS"} x={80} y={260} />
        <FilmLook f={f} grain={0.06} />
        {f < 6 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 6} /> : null}
        {void clamp}
      </svg>
    </AbsoluteFill>
  );
};
