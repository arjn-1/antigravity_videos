// S2 — You become super strong. Sticker Explainer world with Hologram HUD overlays.
// Leo (sticker mode) hoists a sugar cube, a FICTIONAL RULE tag slaps on, a HUD scan compares his tiny
// mass with his unchanged force, he shoves a toy car, a giant coin crashes down and he pushes it away
// like a shield, then lifts the toy car overhead: "Finally! I can lift something bigger than me!"
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BurstSticker, ICar, ICoin, SC, Sticker, StickerDefs, WordSticker } from "../film/sticker";
import { HC, HT, HudDefs, HudPanel } from "../film/hud";
import { clamp01, inOut, lerp, ramp, rnd } from "../film/common";
import { Leo } from "../kit/leo";
import { wcue } from "../timing";

const W = 1080, H = 1920;
const ink = { stroke: SC.ink, strokeWidth: 9, strokeLinejoin: "round" as const };

const SugarCube: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-90,-60 L0,-100 L90,-60 L90,60 L0,100 L-90,60 Z" fill="#fffdf6" {...ink} />
    <path d="M-90,-60 L0,-20 L90,-60 M0,-20 V100" fill="none" {...ink} strokeWidth={6} />
    <path d="M0,-20 L90,-60 L90,60 L0,100 Z" fill="#e8e2d0" opacity={0.7} />
    {[[-40, -10], [30, 20], [-20, 40], [50, -30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#d8cfb8" />)}
  </g>
);
const Floor: React.FC<{ c?: string }> = ({ c = SC.mint }) => (
  <g>
    <rect x={-100} y={1180} width={W + 200} height={800} fill={c} />
    <path d="M-100,1180 H1180" stroke={SC.ink} strokeWidth={10} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-40 + i * 180},1180 L${-160 + i * 200},1920`} stroke="#ffffff" strokeOpacity={0.25} strokeWidth={8} />)}
  </g>
);
const Speed: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (k <= 0 ? null : (
  <g opacity={k}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - 40 - i * 10},${y - 60 + i * 40} h${-120 - i * 30}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" />)}</g>
));

export const S2Strong: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = Math.floor(f / 2) * 2; // sticker world animates on twos
  const cCrazy = wcue(4, 2, "S2"), cIn = wcue(4, 4, "S2"), cBody = wcue(4, 9, "S2"), cForce = wcue(4, 19, "S2");
  const cA = wcue(5, 0, "S2"), cStr = wcue(5, 5, "S2"), cMove = wcue(5, 7, "S2"), cMany = wcue(5, 9, "S2"), cSize = wcue(5, 13, "S2");
  const cFin = wcue(6, 0, "S2"), cLift = wcue(6, 3, "S2"), cBig = wcue(6, 5, "S2"), cMe = wcue(6, 7, "S2");
  const B0 = cIn + 26, C0 = cA - 2, D0 = cMove + 14, E0 = cFin - 8;
  const shot = f < B0 ? "A" : f < C0 ? "B" : f < D0 ? "C" : f < E0 ? "D" : "E";
  const leoTalk = f >= cFin && f < cMe + 14;
  return (
    <AbsoluteFill style={{ background: shot === "B" ? "#06243a" : SC.blue }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <StickerDefs />
        <g fill="#fff" opacity={0.07}>
          <rect x={70} y={160} width={300} height={170} rx={30} transform="rotate(-12 220 240)" />
          <circle cx={900} cy={1180} r={130} /><circle cx={860} cy={300} r={70} />
        </g>
        {shot === "A" ? (() => {
          const lift = inOut(ramp(sf, cCrazy - 4, cCrazy + 14));
          const z = lerp(1.25, 1.05, inOut(ramp(f, 0, B0)));
          return (
            <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
              <Floor />
              {/* sugar cube: 10× his height, hoisted overhead */}
              <Sticker f={sf} t0={2} x={lerp(700, 540, lift)} y={lerp(1060, 640, lift)} rot={lerp(8, -4, lift)} s={1.6}><SugarCube /></Sticker>
              <Sticker f={sf} t0={0} x={540} y={1190} s={0.9}><Leo x={0} y={0} mode="sticker" face={lift > 0.5 ? "grin" : "shock"} armL={lift > 0.3 ? 165 : 30} armR={lift > 0.3 ? 165 : 30} /></Sticker>
              <WordSticker f={sf} t0={cCrazy + 6} x={300} y={470} rot={-8} text="EASY!" fill={SC.yellow} size={110} out={B0 - 6} />
              {/* the rule is explicit: this is fiction */}
              <Sticker f={sf} t0={cIn} x={540} y={300} rot={-3}>
                <g><rect x={-330} y={-70} width={660} height={140} rx={24} fill={SC.pink} {...ink} />
                  <text textAnchor="middle" y={-12} fontFamily="Lilita One" fontSize={44} fill={SC.cream} stroke={SC.ink} strokeWidth={5} paintOrder="stroke">FICTIONAL RULE:</text>
                  <text textAnchor="middle" y={46} fontFamily="Lilita One" fontSize={52} fill="#fff" stroke={SC.ink} strokeWidth={6} paintOrder="stroke">FULL HUMAN FORCE</text></g>
              </Sticker>
            </g>
          );
        })() : null}
        {shot === "B" ? (() => {
          const k = ramp(f, B0, B0 + 10);
          const shrink = inOut(ramp(f, cBody - 4, cBody + 26));
          const arrow = inOut(ramp(f, cForce - 30, cForce));
          const glitch = f < B0 + 6 ? (rnd(f) - 0.5) * 30 : 0;
          return (
            <g transform={`translate(${glitch} 0)`} opacity={k}>
              <HudDefs />
              <rect width={W} height={H} fill="url(#hu-bg)" /><rect width={W} height={H} fill="url(#hu-dots)" />
              <g filter="url(#hu-glow)">
                <HT x={540} y={250} s={58} a="middle" c={HC.cy} ls={4}>TINY BODY + HUMAN FORCE</HT>
                {/* silhouettes: normal-size ghost → tiny Leo */}
                {shrink > 0.2 ? <g opacity={0.3}><Leo x={300} y={1150} s={2.3} mode="holo" c={HC.dim} face="smile" /></g> : null}
                <Leo x={300} y={1150} s={lerp(2.3, 0.32, shrink)} mode="holo" c={HC.cy} face="smile" />
                {shrink > 0.8 ? <circle cx={300} cy={1100} r={90 + Math.sin(f * 0.3) * 6} fill="none" stroke={HC.or} strokeWidth={5} strokeDasharray="14 10" /> : null}
                <path d={`M300,${1180} h${-90} M300,1180 h90`} stroke={HC.cy} strokeWidth={3} />
                <HT x={300} y={1230} s={30} a="middle" mono c={HC.cy}>{shrink > 0.9 ? "1.5 CM" : `${Math.round(lerp(170, 1.5, shrink))} CM`}</HT>
                {/* force arrow stays full length */}
                <g opacity={arrow}>
                  <path d={`M380,${1080} H${380 + 520 * arrow}`} stroke={HC.or} strokeWidth={22} strokeLinecap="round" />
                  <path d={`M${380 + 520 * arrow},1080 l-40,-34 v68 Z`} fill={HC.or} />
                  <HT x={640} y={1050} s={30} a="middle" mono c={HC.or}>FORCE: SAME AS BEFORE</HT>
                </g>
                <HudPanel x={560} y={430} w={460} h={430} title="SCALE SCAN" c={HC.cy}>
                  <HT x={590} y={520} s={26} c={HC.dim}>HEIGHT</HT>
                  <HT x={590} y={570} s={44} mono c={HC.cy} ls={0}>170 → 1.5 CM</HT>
                  <HT x={590} y={640} s={26} c={HC.dim}>MASS</HT>
                  <HT x={590} y={690} s={44} mono c={HC.green} ls={0}>{shrink > 0.5 ? "70 KG → 0.05 G" : "70 KG"}</HT>
                  <HT x={590} y={760} s={26} c={HC.dim}>FORCE (FICTIONAL RULE)</HT>
                  <HT x={590} y={810} s={44} mono c={HC.or} ls={0}>{arrow > 0.5 ? "≈ 700 N  ✓" : "—"}</HT>
                </HudPanel>
              </g>
              <rect width={W} height={H} fill="url(#hu-scan)" />
            </g>
          );
        })() : null}
        {shot === "C" ? (() => {
          const push = inOut(ramp(sf, cStr, cMove + 10));
          const carX = lerp(640, 900, push);
          return (
            <g>
              <Floor c={SC.yellow} />
              <Speed x={carX - 220} y={1060} k={push > 0.05 && push < 0.98 ? 1 : 0} />
              <Sticker f={sf} t0={C0} x={carX} y={1050} s={1.7}><ICar c={SC.red} /></Sticker>
              <Sticker f={sf} t0={C0 + 2} x={carX - 330} y={1185} s={0.75}><Leo x={0} y={0} mode="sticker" face="grin" armL={80} armR={80} lean={-12} walk={push > 0 && push < 1 ? sf * 0.4 : undefined} /></Sticker>
              <WordSticker f={sf} t0={cStr} x={540} y={360} rot={-4} text="TOY CAR? NO PROBLEM" fill={SC.mint} size={70} />
              <BurstSticker f={sf} t0={cMove} x={860} y={620} text="SHOVE!" fill={SC.red} size={56} r={120} />
            </g>
          );
        })() : null}
        {shot === "D" ? (() => {
          const drop = clamp01((f - D0) / 12);
          const coinY = f < D0 + 12 ? lerp(-300, 990, drop * drop) : 990 - Math.abs(Math.sin((f - D0 - 12) * 0.5)) * 40 * Math.exp(-(f - D0 - 12) / 8);
          const shake = f >= D0 + 12 && f < D0 + 22 ? Math.sin(f * 3) * 12 : 0;
          const shove = inOut(ramp(sf, cMany - 6, cSize + 4));
          return (
            <g transform={`translate(${shake} 0)`}>
              <Floor c={SC.rose} />
              <ellipse cx={lerp(560, 900, shove)} cy={1195} rx={200} ry={20} fill={SC.ink} opacity={0.25} />
              <Sticker f={sf} t0={D0} x={lerp(560, 900, shove)} y={coinY} rot={lerp(0, 40, shove)} s={1.0}>
                <g transform="scale(1.1 2.9)"><ellipse rx={70} ry={70} fill={SC.gold} {...ink} strokeWidth={4} /><ellipse rx={52} ry={52} fill="none" stroke={SC.ink} strokeWidth={3} /></g>
              </Sticker>
              <Sticker f={sf} t0={D0 + 4} x={lerp(320, 640, shove)} y={1185} s={0.75}><Leo x={0} y={0} mode="sticker" face={shove > 0.1 ? "proud" : "shock"} armL={shove > 0 ? 85 : 20} armR={shove > 0 ? 85 : 20} lean={shove > 0 && shove < 1 ? -14 : 0} /></Sticker>
              {f >= D0 + 12 ? <BurstSticker f={sf} t0={D0 + 12} x={760} y={520} text="CLANG!" fill={SC.orange} size={60} r={130} out={cMany} /> : null}
              <WordSticker f={sf} t0={cMany} x={540} y={360} rot={-3} text="MANY TIMES HIS SIZE!" fill={SC.yellow} size={70} />
            </g>
          );
        })() : null}
        {shot === "E" ? (() => {
          const up = inOut(ramp(sf, cLift - 4, cBig + 4));
          const z = lerp(1.0, 1.12, ramp(f, E0, dur));
          return (
            <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
              <Floor c={SC.mint} />
              <Sticker f={sf} t0={E0} x={540} y={lerp(1060, 560, up)} rot={lerp(0, -6, up) + (up > 0.95 ? Math.sin(f * 0.3) * 2 : 0)} s={1.9}><ICar c={SC.purple} /></Sticker>
              <Sticker f={sf} t0={E0} x={540} y={1190} s={0.85}><Leo x={0} y={0} mode="sticker" face={leoTalk ? "talk" : "grin"} talk={leoTalk} t={f} armL={lerp(40, 168, up)} armR={lerp(40, 168, up)} /></Sticker>
              <WordSticker f={sf} t0={cBig} x={540} y={300} rot={-4} text="TINY BODY + HUMAN FORCE" fill={SC.yellow} size={66} />
              {up > 0.9 ? [0, 1, 2].map((i) => <path key={i} d={`M${380 + i * 160},${420 - (i % 2) * 30} l20,-50 l20,50`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />) : null}
            </g>
          );
        })() : null}
        {/* HUD glitch cut into and out of shot B */}
        {Math.abs(f - B0) < 4 || Math.abs(f - C0) < 4 ? <rect width={W} height={H} fill={HC.cy} opacity={0.25} /> : null}
        <rect width={W} height={H} filter="url(#st-paper)" opacity={0.2} />
      </svg>
    </AbsoluteFill>
  );
};
