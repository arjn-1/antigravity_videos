// Scene 3 — NO SHAME. NO FEAR? (Claymation, style 62). Animated on twos, clay boils on threes.
//  A  close two-shot: Adam and Eve laughing together on the clay set
//  B  wide diorama: they stroll among clay animals; far off, the forbidden tree, the serpent watching
//     (the light dims as the narration names "fear and hiding")
//  C  the tree and its glowing fruit between them: they look up... and shake their heads; title
//  D  they walk away hand in hand into the light; the serpent slides down and vanishes into the forest
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { blob, clamp, ease, eio, lerp, ramp, rng } from "../kit/common";
import { Figure, Fruit, FruitGlowDef, Pose, Serpent, serpentSpine } from "../kit/chars";
import { Prop, deerParts, flowerParts, lambParts, rabbitParts, treeParts } from "../kit/props";
import { ClayDefs, twos } from "../kit/clay";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { wcue } from "../timing";

const S = "S3";

const FLOWERS = (() => {
  const r = rng(303);
  const cols = ["pink", "yellow", "violet", "white"] as const;
  return Array.from({ length: 26 }, () => ({ x: -40 + r() * 1160, y: 0, j: r(), c: cols[Math.floor(r() * 4)], s: 0.8 + r() * 0.6 }));
})();

// Painted backdrop card + clay hills + ground. horizon = y of the far hills, gy = ground top.
const ClaySet: React.FC<{ horizon: number; gy: number; dim?: number; flowersY?: [number, number]; sun?: [number, number] }> = ({ horizon, gy, dim = 0, flowersY, sun = [820, 360] }) => (
  <>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#clay-sky)" />
    <g filter="url(#clay-m)">
      <circle cx={sun[0]} cy={sun[1]} r={78} fill="#f6d24a" />
    </g>
    <g filter="url(#clay-l)">
      <path d={blob(220, horizon - 520, 150, 54, 5, 10, 0.2)} fill="#fbf6ea" />
      <path d={blob(700, horizon - 640, 120, 44, 9, 10, 0.2)} fill="#fbf6ea" />
    </g>
    <g filter="url(#clay-bg)">
      <path d={`M-200,${horizon + 40} C100,${horizon - 160} 360,${horizon - 120} 520,${horizon - 40} C680,${horizon - 190} 940,${horizon - 170} 1280,${horizon - 20} V${gy + 200} H-200 Z`} fill="#6fae4f" />
    </g>
    <g filter="url(#clay-bgS)">
      <path d={`M-200,${gy} C200,${gy - 50} 700,${gy + 30} 1280,${gy - 20} V2200 H-200 Z`} fill="#8cc45e" />
    </g>
    {flowersY ? (
      <g filter="url(#clay-s)">
        {FLOWERS.map((fl, i) => {
          const y = lerp(flowersY[0], flowersY[1], fl.j);
          return <Prop key={i} parts={flowerParts("clay", fl.x, y, fl.s * (0.6 + 0.6 * fl.j), fl.c)} mode="clay" />;
        })}
      </g>
    ) : null}
    {dim > 0 ? <rect x={-100} y={-100} width={1280} height={2120} fill="#1a1030" opacity={dim} style={{ mixBlendMode: "multiply" }} /> : null}
  </>
);

export const S3NoFear: React.FC<{ dur: number }> = ({ dur }) => {
  const f0 = useCurrentFrame();
  const f = twos(f0);
  const tFear = wcue(7, 14, S), tHide = wcue(7, 16, S);
  const tAlt = wcue(8, 2, S), tNever = wcue(8, 6, S), tHap = wcue(8, 7, S);
  const tLife = wcue(9, 0, S), tUnch = wcue(9, 6, S);
  const cB = 112, cC = 214, cD = tLife - 6;
  const blinkA = (f % 84) < 4 ? 1 : 0, blinkE = ((f + 30) % 92) < 4 ? 1 : 0;

  let shot: React.ReactNode;
  let title: React.ReactNode = null;

  if (f < cB) {
    // A — laughing close-up
    const k = f / cB;
    const laughA = Math.floor(f / 8) % 3 !== 2, laughE = Math.floor((f + 6) / 8) % 3 !== 1;
    const s = 2.15;
    const tilt = (ph: number) => Math.sin(f * 0.25 + ph) * 2.5;
    const poseA: Pose = { mouth: laughA ? "laugh" : "smile", blink: laughA && f > 20 && f < 60 ? 0.85 : blinkA, look: 0.45, brow: 0.6, armR: 26, elbR: 30, lean: tilt(0) };
    const poseE: Pose = { mouth: laughE ? "laugh" : "smile", blink: blinkE, look: -0.45, brow: 0.5, armL: 26, elbL: 30, lean: tilt(1.7) };
    shot = (
      <g transform={`translate(540 960) scale(${lerp(1.0, 1.06, k)}) translate(-540 -960)`}>
        <ClaySet horizon={1180} gy={1500} sun={[880, 300]} />
        <Prop parts={treeParts("eden", 21, "clay")} mode="clay" x={120} y={1350} s={0.9} filter="url(#clay-l)" />
        <Prop parts={treeParts("eden", 22, "clay")} mode="clay" x={1000} y={1300} s={0.7} filter="url(#clay-l)" />
        <Figure who="adam" mode="clay" x={360} y={1860 - Math.abs(Math.sin(f * 0.3)) * 10} s={s} pose={poseA} filter="url(#clay-m)" />
        <Figure who="eve" mode="clay" x={720} y={1860 - Math.abs(Math.sin(f * 0.3 + 1)) * 10} s={s} pose={poseE} filter="url(#clay-m)" />
      </g>
    );
  } else if (f < cC) {
    // B — wide stroll among the animals, the tree and the serpent far away
    const t = f - cB;
    const dim = 0.32 * ease(ramp(f, tFear - 10, tFear + 10)) * (1 - ease(ramp(f, tHide + 22, cC)));
    const cx = 330 + t * 1.6;
    const walk = t * 0.32;
    const glint = ease(ramp(f, tFear - 4, tFear + 8));
    shot = (
      <g transform={`translate(540 1020) scale(${lerp(1.3, 1.38, t / (cC - cB))}) translate(${-540 + 140 - t * 0.5} -1150)`}>
        <ClaySet horizon={1000} gy={1160} flowersY={[1180, 1420]} sun={[900, 330]} />
        <Prop parts={treeParts("forbidden", 9, "clay")} mode="clay" x={170} y={1050} s={0.62} filter="url(#clay-l)" />
        <Fruit x={196} y={858} s={0.42} mode="clay" glow={0.6 + 0.4 * glint} filter="url(#clay-s)" />
        <Serpent spine={serpentSpine(80, 830, 160, 780, 14, 1.2, f * 0.05, 24)} mode="clay" w={22} headA={10} tongue={glint * (Math.floor(f / 6) % 2)} filter="url(#clay-s)" />
        {glint > 0 ? <circle cx={172} cy={772} r={26 * glint} fill="#ffcf4a" opacity={0.35 * glint * (dim > 0.05 ? 1 : 0.4)} /> : null}
        <Prop parts={treeParts("eden", 31, "clay")} mode="clay" x={1180} y={1120} s={0.8} filter="url(#clay-l)" />
        <Prop parts={deerParts("clay", f * 0.1, 1)} mode="clay" x={930} y={1210} s={0.6} filter="url(#clay-m)" />
        <Prop parts={lambParts("clay", f * 0.3)} mode="clay" x={cx + 250} y={1300} s={0.62} filter="url(#clay-m)" />
        <Prop parts={rabbitParts("clay", f * 0.3)} mode="clay" x={cx - 150 + t * 0.4} y={1310} s={0.5} filter="url(#clay-m)" />
        <Figure who="adam" mode="clay" x={cx - 70} y={1290 - Math.abs(Math.sin(walk)) * 6} s={0.62} pose={{ walk, armR: 28, elbR: 6, mouth: "smile", look: 0.4, blink: blinkA }} filter="url(#clay-m)" />
        <Figure who="eve" mode="clay" x={cx + 70} y={1294 - Math.abs(Math.sin(walk + 1)) * 6} s={0.62} pose={{ walk: walk + Math.PI, armL: 28, elbL: 6, mouth: "smile", look: -0.2, blink: blinkE }} filter="url(#clay-m)" />
        {dim > 0 ? <rect x={-100} y={-100} width={1480} height={2120} fill="#1a1030" opacity={dim} style={{ mixBlendMode: "multiply" }} /> : null}
        {dim > 0 ? (
          <g opacity={dim * 2.5}>
            <circle cx={172} cy={772} r={7} fill="#ffcf4a" />
            <circle cx={172} cy={772} r={30} fill="#ffcf4a" opacity={0.25} />
          </g>
        ) : null}
      </g>
    );
  } else if (f < cD) {
    // C — the choice
    const t = f - cC;
    const zoom = lerp(1.12, 1.0, eio(t / (cD - cC)));
    const up = ease(ramp(f, cC, cC + 20)) * (1 - ease(ramp(f, tNever, tNever + 6)));
    const shake = f >= tNever && f < tHap + 20 ? Math.sin((f - tNever) * 0.7) * 0.7 : 0;
    const turned = f >= tHap + 22;
    const back = ease(ramp(f, tHap + 22, cD)) * 60;
    const poseA: Pose = turned
      ? { mouth: "smile", look: -0.6, blink: blinkA, armL: 14 }
      : { mouth: f >= tNever ? "flat" : "o", look: 0.55 + shake * (f >= tNever ? 1 : 0), brow: up > 0.3 ? 1 : 0, blink: blinkA, armR: 12 };
    const poseE: Pose = turned
      ? { mouth: "smile", look: 0.6, blink: blinkE, armR: 14 }
      : { mouth: f >= tNever ? "flat" : "o", look: -0.55 + shake, brow: up > 0.3 ? 1 : 0, blink: blinkE, armL: f < tNever ? 40 * up : 10 };
    shot = (
      <g transform={`translate(540 1000) scale(${zoom}) translate(-540 -1000)`}>
        <ClaySet horizon={1060} gy={1230} flowersY={[1250, 1500]} sun={[880, 280]} />
        <Prop parts={treeParts("forbidden", 9, "clay")} mode="clay" x={540} y={1260} s={1.25} filter="url(#clay-l)" />
        <Fruit x={600} y={830 + Math.sin(f * 0.1) * 4} s={1.05} mode="clay" glow={0.8 + 0.2 * Math.sin(f * 0.15)} filter="url(#clay-s)" />
        <Serpent spine={serpentSpine(700, 850, 790, 760, 16, 1.1, f * 0.06, 22)} mode="clay" w={30} headA={170 + Math.sin(f * 0.05) * 6} tongue={Math.floor(f / 6) % 3 === 0 ? 1 : 0} filter="url(#clay-s)" />
        <Figure who="adam" mode="clay" x={250 - back} y={1500} s={1.05} flip={turned} pose={poseA} filter="url(#clay-m)" />
        <Figure who="eve" mode="clay" x={830 + back} y={1504} s={1.05} flip={turned} pose={poseE} filter="url(#clay-m)" />
      </g>
    );
    title = <Title text="THE CHOICE WAS DIFFERENT." f={f0} from={tAlt - 6} to={cD - 8} look="clay" y={210} size={74} />;
  } else {
    // D — walking away into the light; the serpent slips into the forest
    const t = f - cD;
    const T = dur - cD;
    const k = eio(t / T);
    const zoom = lerp(1.15, 0.98, k);
    const cx = 520 + t * 1.9;
    const walk = t * 0.34;
    const sk = ease(ramp(t, 10, 100));
    const sOp = 1 - ease(ramp(t, 70, 115));
    const glow = ease(ramp(f, tUnch - 20, tUnch + 20));
    shot = (
      <g transform={`translate(540 1000) scale(${zoom}) translate(-540 -1000)`}>
        <ClaySet horizon={1050} gy={1200} flowersY={[1220, 1480]} sun={[880, 320]} />
        <Prop parts={treeParts("forbidden", 9, "clay")} mode="clay" x={250} y={1200} s={0.8} filter="url(#clay-l)" />
        <Serpent spine={serpentSpine(lerp(330, 60, sk), lerp(980, 1200, sk), lerp(380, 120, sk), lerp(920, 1170, sk), 14, 1.4, f * 0.12, 24)} mode="clay" w={24}
          headA={lerp(-20, 160, sk)} opacity={sOp} filter="url(#clay-s)" />
        {/* forest edge the serpent disappears into */}
        <g filter="url(#clay-l)">
          <path d={blob(40, 1180, 170, 110, 41, 11, 0.2)} fill="#2f6a3a" />
          <path d={blob(-40, 1100, 130, 120, 43, 11, 0.2)} fill="#3a7a40" />
        </g>
        <Prop parts={lambParts("clay", f * 0.3)} mode="clay" x={cx + 220} y={1330} s={0.62} filter="url(#clay-m)" />
        <Figure who="adam" mode="clay" x={cx - 75} y={1330 - Math.abs(Math.sin(walk)) * 6} s={0.72} pose={{ walk, armR: 28, elbR: 6, mouth: "laugh", look: 0.5, blink: blinkA }} filter="url(#clay-m)" />
        <Figure who="eve" mode="clay" x={cx + 75} y={1334 - Math.abs(Math.sin(walk + 1)) * 6} s={0.72} pose={{ walk: walk + Math.PI, armL: 28, elbL: 6, mouth: "smile", look: -0.5, blink: blinkE }} filter="url(#clay-m)" />
        <circle cx={1150} cy={900} r={700} fill="url(#s3-glow)" opacity={0.35 + 0.5 * glow} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#cfe6ee" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <ClayDefs f={f0} />
          <FruitGlowDef />
          <radialGradient id="s3-glow">
            <stop offset="0" stopColor="#fff6d0" stopOpacity={0.9} />
            <stop offset="1" stopColor="#fff6d0" stopOpacity={0} />
          </radialGradient>
        </defs>
        {shot}
        <rect width={1080} height={1920} fill="url(#clay-vig)" />
      </svg>
      {title}
      <LightCut f={f0} dur={dur} />
    </AbsoluteFill>
  );
};
void clamp;
