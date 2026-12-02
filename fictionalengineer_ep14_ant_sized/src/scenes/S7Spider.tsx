// S7 — Final twist. Claymation + Hologram HUD.
// Leo stands proudly on a giant clay leaf; a shadow creeps over him; the camera swings up to reveal a
// gigantic clay spider; a red HUD threat alert flashes; Leo freezes, yells "Nope! I'm out!" and bolts.
// A split second of black, then the FictionalEngineer end card ("WOULD YOU SURVIVE?") with a tiny clay
// Leo peeking out from behind the logo.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClayDefs, twos } from "../kit/clay";
import { Leo } from "../kit/leo";
import { HC, HT, HudDefs } from "../film/hud";
import { inOut, lerp, ramp, rnd, springish } from "../film/common";
import { wcue } from "../timing";

const Spider: React.FC<{ x: number; y: number; s: number; f: number; reach?: number }> = ({ x, y, s, f, reach = 0 }) => {
  const legs = [0, 1, 2, 3].flatMap((i) => [-1, 1].map((side) => {
    const ph = f * 0.12 + i * 1.3 + (side > 0 ? 0.7 : 0);
    const bx = side * 60, by = -30 + i * 30;
    const kx = side * (200 + i * 20), ky = -170 + i * 60 + Math.sin(ph) * 14 - (i === 0 ? reach * 90 : 0);
    const fx = side * (290 + i * 40) - (i === 0 ? side * reach * 60 : 0), fy = 140 + i * 50 + (i === 0 ? -reach * 120 : 0);
    return { d: `M${bx},${by} Q${kx * 0.6},${ky - 40} ${kx},${ky} Q${(kx + fx) / 2 + side * 30},${(ky + fy) / 2 - 20} ${fx},${fy}`, kx, ky, fx, fy, side, i };
  }));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#clay-l)">
        {legs.map((l, k) => <path key={k} d={l.d} stroke="#2a1a14" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
        {/* abdomen */}
        <ellipse cx={0} cy={-190} rx={170} ry={150} fill="#3a2418" />
        <path d="M-90,-250 Q0,-300 90,-250 M-110,-190 Q0,-240 110,-190 M-100,-130 Q0,-170 100,-130" stroke="#d98a2a" strokeWidth={14} fill="none" strokeLinecap="round" />
        {/* head / cephalothorax */}
        <ellipse cx={0} cy={0} rx={120} ry={95} fill="#4a2e1e" />
        {/* fangs */}
        <path d="M-40,80 q-10,50 10,70 q4,-40 14,-60 Z M40,80 q10,50 -10,70 q-4,-40 -14,-60 Z" fill="#1a0f0a" />
      </g>
      {/* hairs on legs */}
      {legs.map((l, k) => [0.3, 0.5, 0.7].map((t, j) => {
        const hx = lerp(l.kx, l.fx, t), hy = lerp(l.ky, l.fy, t);
        return <path key={`${k}-${j}`} d={`M${hx},${hy} l${l.side * 18},-16`} stroke="#140c08" strokeWidth={5} strokeLinecap="round" />;
      }))}
      {/* eight glossy eyes */}
      <g filter="url(#clay-s)">
        {[[-34, -30, 24], [34, -30, 24], [-76, -44, 15], [76, -44, 15], [-14, -70, 12], [14, -70, 12], [-54, -6, 11], [54, -6, 11]].map(([ex, ey, r], i) => (
          <g key={i}>
            <circle cx={ex} cy={ey} r={r} fill="#c4162a" />
            <circle cx={ex - r * 0.35} cy={ey - r * 0.35} r={r * 0.3} fill="#fff" opacity={0.9} />
          </g>
        ))}
      </g>
    </g>
  );
};

const GrassBlade: React.FC<{ x: number; h: number; lean: number; c: string; w?: number }> = ({ x, h, lean, c, w = 60 }) => (
  <path d={`M${x - w / 2},1960 Q${x + lean * 0.3},${1960 - h * 0.6} ${x + lean},${1960 - h} Q${x + lean * 0.5 + w * 0.1},${1960 - h * 0.55} ${x + w / 2},1960 Z`} fill={c} />
);

export const S7Spider: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = twos(f);
  const cNope = wcue(19, 0, "S7"), cOut = wcue(19, 2, "S7"), cSo = wcue(20, 0, "S7");
  const SHADOW = 18, TURN0 = 26, TURN1 = cNope - 6;
  const RUN = cOut + 6, BLACK0 = Math.min(cSo - 2, RUN + 22), END0 = BLACK0 + 6;
  const turn = inOut(ramp(sf, TURN0, TURN1));
  const freeze = sf >= TURN1 - 4 && sf < cNope;
  const running = sf >= RUN;
  const shadowK = inOut(ramp(sf, SHADOW, TURN1));
  // camera: start on Leo (low), swing up and to the right to reveal the spider
  const camY = lerp(-240, -72, turn), camX = lerp(0, -120, turn), rot = lerp(0, -6, turn) + (sf >= cNope && sf < cOut + 10 ? Math.sin(f * 2.2) * 1.2 : 0);
  const z = lerp(1.25, 0.95, turn);
  const leoX = running ? 540 - (sf - RUN) * 34 : 540;
  const alert = sf >= TURN1 - 2 && sf < BLACK0;
  const blink = alert && Math.floor(f / 5) % 2 === 0;
  const talking = f >= cNope && f < cOut + 12;
  const endK = inOut(ramp(f, END0, END0 + 10));
  return (
    <AbsoluteFill style={{ background: "#0b0b12" }}>
      {f < BLACK0 ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs><ClayDefs f={f} /></defs>
          <g transform={`translate(540 960) rotate(${rot}) scale(${z}) translate(-540 -960) translate(${camX} ${camY})`}>
            {/* sky backdrop card */}
            <rect x={-400} y={-1400} width={1880} height={4400} fill="url(#clay-sky)" />
            {/* the spider, high above (revealed by the camera swing) */}
            <path d={`M560,-2000 V${lerp(-700, 300, inOut(ramp(sf, SHADOW, TURN1))) - 400}`} stroke="#eef" strokeWidth={4} opacity={0.7} />
            <Spider x={560} y={lerp(-700, 300, inOut(ramp(sf, SHADOW, TURN1)))} s={1.5} f={sf} reach={inOut(ramp(sf, cNope - 4, cOut + 6))} />
            {/* giant grass blades */}
            <g filter="url(#clay-bg)">
              <GrassBlade x={60} h={1500} lean={-60} c="#4f9a3a" w={110} />
              <GrassBlade x={1020} h={1700} lean={80} c="#5aa845" w={120} />
              <GrassBlade x={-60} h={1100} lean={40} c="#3f8a32" w={100} />
              <GrassBlade x={1160} h={1200} lean={-50} c="#3f8a32" w={100} />
            </g>
            {/* the leaf */}
            <g filter="url(#clay-l)">
              <path d="M90,1260 Q300,1080 620,1110 Q880,1140 1010,1230 Q860,1340 560,1350 Q260,1350 90,1260 Z" fill="#6cbf4a" />
              <path d="M110,1258 Q520,1200 990,1232" stroke="#4e9a35" strokeWidth={14} fill="none" />
              {[250, 420, 600, 780].map((x) => <path key={x} d={`M${x},1218 q60,-40 110,-70 M${x},1222 q60,40 110,60`} stroke="#4e9a35" strokeWidth={8} fill="none" />)}
            </g>
            <rect x={-400} y={1340} width={1880} height={1600} fill="#3d6e2c" />
            {/* creeping shadow over Leo */}
            <ellipse cx={560} cy={1230} rx={120 + shadowK * 600} ry={40 + shadowK * 260} fill="#000" opacity={shadowK * 0.45} />
            {/* Leo */}
            <Leo x={leoX} y={1232} s={0.95} face={running ? "scared" : talking ? "scared" : freeze ? "shock" : sf > SHADOW + 6 ? "think" : "proud"}
              armL={running ? 30 : freeze || talking ? 160 : 150} armR={running ? 30 : freeze || talking ? 160 : 150}
              walk={running ? sf * 0.7 : undefined} run={running} talk={talking} t={f} flip={running} lean={running ? -10 : 0}
              />
            {freeze ? [0, 1, 2].map((i) => <path key={i} d={`M${470 + i * 60},${880 - (i % 2) * 20} l10,-40`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />) : null}
          </g>
        </svg>
      ) : null}
      {/* HUD threat alert */}
      {alert ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <HudDefs />
          <rect width={1080} height={1920} fill={HC.red} opacity={blink ? 0.14 : 0.05} />
          <g filter="url(#hu-glow)">
            <rect x={150} y={1570} width={780} height={170} rx={16} fill={HC.bg2} opacity={0.85} stroke={HC.red} strokeWidth={5} />
            <HT x={540} y={1642} s={56} a="middle" c={HC.red} ls={4}>⚠ THREAT DETECTED</HT>
            <HT x={540} y={1710} s={34} a="middle" mono c={HC.white} ls={2}>GIANT SPIDER · 300× YOUR SIZE</HT>
            {[[80, 1000], [1000, 700]].map(([x, y], i) => <path key={i} d={`M${x - 40},${y} h80 M${x},${y - 40} v80`} stroke={HC.red} strokeWidth={4} opacity={blink ? 1 : 0.4} />)}
          </g>
        </svg>
      ) : null}
      {/* end card */}
      {f >= END0 ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: endK }}>
          <defs><ClayDefs f={f} /></defs>
          <HudDefs />
          <rect width={1080} height={1920} fill="url(#hu-bg)" />
          <rect width={1080} height={1920} fill="url(#hu-dots)" />
          <g filter="url(#hu-glow)">
            <HT x={540} y={420} s={92} a="middle" c={HC.white} ls={4}>WOULD YOU</HT>
            <HT x={540} y={530} s={104} a="middle" c={HC.or} ls={4}>SURVIVE?</HT>
            <HT x={540} y={720} s={30} a="middle" c={HC.dim} ls={8}>A WHAT-IF STORY BY</HT>
          </g>
          {/* tiny clay Leo peeking out from behind the logo */}
          <g transform={`translate(0 ${lerp(120, 0, inOut(ramp(f, END0 + 30, END0 + 48)))})`}>
            <Leo x={950} y={1070} s={0.5} face="grin" armL={20} armR={150} />
          </g>
          {[["Fictional", 880, "#ffd23f", 12], ["Engineer", 1040, "#3fe0ff", 20]].map(([t, y, c, d]) => (
            <text key={t as string} x={540} y={y as number} textAnchor="middle" fontFamily="Lilita One"
              fontSize={150 * Math.max(0, Math.min(1.05, springish(f - END0 - (d as number), 160, 12)))}
              fill={c as string} stroke="#0a1426" strokeWidth={10} paintOrder="stroke">{t}</text>
          ))}
          <rect x={250} y={1085} width={580 * inOut(ramp(f, END0 + 34, END0 + 50))} height={6} fill={HC.cy} />
          <HT x={540} y={1150} s={30} a="middle" c={HC.white} ls={3} op={inOut(ramp(f, END0 + 38, END0 + 52))}>QUESTION REALITY. EXPLORE POSSIBILITIES.</HT>
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};
