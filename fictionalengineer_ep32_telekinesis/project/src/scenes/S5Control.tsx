// S5 — POWER REQUIRES CONTROL! (0:50–1:07). Style 89 Generative Abstract over Style 80 Lidar Survey.
// He lifts an enormous pre-cast concrete portal: it rises steadily inside an orderly flow field. On
// "overwhelm your focus" the field turns unstable (chaos), the point cloud shakes and the structure tilts; on
// "lose control" it falls — its momentum keeps it going — and he redirects it sideways onto an empty reinforced
// pad, where it lands in a burst of dust and strokes. Nobody is near it. Then a close-up: he is exhausted and the
// FOCUS meter drains.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { LidarCanvas } from "../styles/lidar-survey/LidarCanvas";
import { Shot, drawLidar } from "../styles/lidar-survey/lidar";
import { V3 } from "../styles/lidar-survey/mesh";
import { Pose, handPos, padMesh, structureMesh } from "../styles/lidar-survey/models";
import { PAD, PAD_TOP, dust, structAt } from "../styles/lidar-survey/x_s45";
import { flowField, formCloud, trail } from "../styles/generative-abstract/field";
import { Hud, Title, clamp, held, lerp, lerp3, personObjs, ramp, sm, still } from "../components/tk";
import { SANS } from "../doc/palette";
import { wcue } from "../timing";

const P0 = { x: -4000, z: 3000 };

const Meter: React.FC<{ v: number; k: number }> = ({ v, k }) => {
  if (k < 0.01) return null;
  const w = 560, x = 540 - w / 2, y = 470;
  const c = v > 0.55 ? "#ffd23f" : v > 0.3 ? "#ff9c2e" : "#ff4d3d";
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp(k)}>
        <text x={x} y={y - 16} fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={26} letterSpacing={4} fill="#cfeaff">FOCUS</text>
        <text x={x + w} y={y - 16} textAnchor="end" fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={26} fill={c}>{Math.round(v * 100)}%</text>
        <rect x={x} y={y} width={w} height={26} rx={13} fill="#0a1424" stroke="#3a5a80" strokeWidth={2} />
        <rect x={x + 3} y={y + 3} width={Math.max(0, (w - 6) * v)} height={20} rx={10} fill={c} />
      </g>
    </svg>
  );
};

export const S5Control: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cCatch = wcue(11, 3, "S5");
  const cHeavy = wcue(12, 0, "S5");
  const cOver = wcue(12, 11, "S5");
  const cLose = wcue(13, 0, "S5");
  const cCtrl = wcue(13, 1, "S5");
  const cDown = wcue(13, 7, "S5");
  const land = cDown + 4;
  const cClose = land + 26;
  const S = structAt(f, { up0: 4, up1: 110, wob: cOver - 6, tilt0: cOver + 10, fall0: cLose + 2, land });
  const strain = sm(ramp(f, cCatch, cOver));
  const tr = Math.sin(f * 1.7) * 3 * (strain + S.chaos * 2);
  const push = sm(ramp(f, cLose + 6, cLose + 26)) * (1 - sm(ramp(f, land + 10, land + 30)));
  const yawP = 127 + 25 * push;
  const pose: Pose = {
    x: P0.x, z: P0.z, yaw: yawP,
    lUp: lerp(10, 78, sm(ramp(f, 0, 20))) * (1 - sm(ramp(f, land + 6, land + 30))) + tr + 8,
    lOut: 18 + 16 * push,
    rUp: lerp(10, 84, sm(ramp(f, 0, 16))) * (1 - sm(ramp(f, land + 6, land + 30))) - tr + 8,
    rOut: 12 + 30 * push,
    lean: 4 * strain + 6 * S.chaos + 7 * sm(ramp(f, land, land + 30)),
    sag: 70 * sm(ramp(f, land, land + 30)),
  };
  const close = f >= cClose;
  const head: V3 = [P0.x, 1550, P0.z];
  const fwd: V3 = [Math.sin((yawP * Math.PI) / 180), 0, Math.cos((yawP * Math.PI) / 180)];
  const focus = clamp(1 - 0.25 * ramp(f, cHeavy, cOver) - 0.35 * ramp(f, cOver, cLose + 10) - 0.18 * ramp(f, cLose + 10, land) - 0.14 * ramp(f, land, dur));
  const meterK = ramp(f, cHeavy - 10, cHeavy + 4);
  const wideShot: Shot = {
    key: "s5",
    cam: { target: [800, 2300, 300], elev: 7 + 3 * sm(ramp(f, 0, cLose)), yaw: -10 + 6 * sm(ramp(f, cLose, land)), dist: 16000, scale: 0.075, shiftY: 40 },
    sensor: [-4000, 5200, 10000],
    sweep: -Math.PI / 2 - 0.1 + Math.sin(f * 0.09) * 0.92,
    occl: { target: [2000, 1500, 0], half: 10000 },
    ground: { reach: 13000 },
    beam: 1,
    objs: [
      still("pad", padMesh, [1, 0, 0, PAD[0], 0, 1, 0, 0, 0, 0, 1, PAD[2]], 0.0012, { hLo: 0.1, hHi: 0.3 }),
      held("structure", structureMesh, S.m, 0.0016, { shake: S.shake, gain: 1.05 }),
      ...personObjs(pose, { gain: 1.4 }, 0.03),
    ],
  };
  const closeShot: Shot = {
    key: "s5c",
    cam: { target: [head[0], head[1] - 260, head[2]], elev: 6, yaw: yawP - 25 - 0.08 * (f - cClose), dist: 4200, scale: 1.2, shiftY: 120 },
    sensor: [P0.x + fwd[0] * 4000 - 1500, 2600, P0.z + fwd[2] * 4000 + 800],
    sweep: -Math.PI / 2 + Math.sin(f * 0.09) * 0.92,
    occl: { target: head, half: 2600 },
    ground: { reach: 4000, gain: 0.6 },
    objs: [...personObjs(pose, { gain: 1.3 }, 0.06)],
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <LidarCanvas f={f} paint={(ctx, t) => {
        if (close) {
          const fr = drawLidar(f, t, ctx, closeShot);
          const hs = fr.proj(head[0], head[1] + 80, head[2]);
          flowField(ctx, f, [{ x: hs.x, y: hs.y, w: 1.2, r: 260, swirl: 1, heat: 0.1 }], {
            alpha: 0.35 * (1 - ramp(f, cClose, dur)), chaos: 0.6, base: 0.4,
            mask: (x, y) => Math.max(0, 1 - Math.hypot(x - hs.x, y - hs.y) / 520),
          });
          return;
        }
        const fr = drawLidar(f, t, ctx, wideShot, (fr0) => dust(fr0.plot, f - land));
        const c = fr.proj(S.pos[0], S.pos[1] + 2100, S.pos[2]);
        const bot = fr.proj(S.pos[0], S.pos[1], S.pos[2]);
        const hand = fr.proj(...handPos(pose, true));
        const order = f < land ? 1 : Math.exp(-(f - land) * 0.05);
        flowField(ctx, f, [
          { x: c.x, y: c.y, w: 3.2, r: 260, swirl: 1, heat: 0.8 },
          { x: bot.x, y: bot.y + 40, w: 2.6 * (f < cLose ? 1 : 0.4), r: 300, dy: -2.2, heat: 0.5 },
          ...(push > 0.05 ? [{ x: c.x, y: c.y, w: 2.4 * push, r: 380, dx: 2.2, dy: 1.2, heat: 0.6 }] : []),
          { x: hand.x, y: hand.y, w: 1.4, r: 120, swirl: -1, heat: 0.3 },
        ], { alpha: 0.85 * order * ramp(f, 0, 10), chaos: S.chaos, base: 0.45, step: 30, mask: (x, y) => Math.max(0, 1 - Math.hypot(x - c.x, (y - c.y) * 0.8) / 640) });
        if (f < land + 4) {
          const path = Array.from({ length: 10 }, (_, i) => { const u = i / 9; return { x: lerp(hand.x, c.x, u), y: lerp(hand.y, c.y, u) - Math.sin(u * Math.PI) * 60 }; });
          trail(ctx, f, path, Math.round(260 * (1 - S.chaos * 0.6)), 51);
        }
        // the safe zone is marked on the ground
        const pz = fr.proj(PAD[0] - 1800, PAD_TOP, PAD[2] + 3900);
        ctx.save();
        ctx.font = "700 24px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#7fe9ff";
        ctx.globalAlpha = 0.85 * ramp(f, 30, 50);
        ctx.fillText("REINFORCED PAD · EMPTY", pz.x, pz.y + 46);
        ctx.restore();
        // impact burst: the field's particle cloud blows apart (repo's kettle burst)
        if (f >= land - 2 && f < land + 40) {
          const pts = Array.from({ length: 900 }, (_, i) => {
            const a = (i / 900) * Math.PI * 2;
            return { x: bot.x + Math.cos(a) * 260 * (0.4 + (i % 7) / 10), y: bot.y + Math.sin(a) * 60 };
          });
          formCloud(ctx, f, pts, 1, ramp(f, land - 2, land + 34), "#ffd166", 0.8);
        }
      }} />
      <Hud text={`LOAD · PRE-CAST PORTAL · ~180 t   ${S.chaos > 0.3 && f < land ? "FIELD UNSTABLE" : f >= land ? "LANDED ON PAD" : "FIELD STABLE"}`} k={ramp(f, 10, 24) * (close ? 0 : 1)} x={60} y={120} c={S.chaos > 0.3 && f < land ? "#ff7b6b" : "#ffd166"} />
      <Meter v={focus} k={meterK} />
      <Title lines={[["POWER REQUIRES", "#ffffff"], ["CONTROL!", "#ffd23f"]]} k={ramp(f, cCtrl, cCtrl + 10)} y={260} size={76} />
    </AbsoluteFill>
  );
};
