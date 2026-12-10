// S1 — YOUR MIND CONTROLS MATTER! (0:00–0:09). Style 80 Lidar Survey: an apartment scanned as a point cloud.
// The glass of water trembles and lifts within the first second; the camera orbits it; he flicks two fingers
// and the glass glides to his hand and stops; then his gaze moves to the phone, which lifts off the table.
// Faint Style-89 strokes mark the invisible force around whatever he is moving.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { LidarCanvas } from "../styles/lidar-survey/LidarCanvas";
import { Shot, drawLidar } from "../styles/lidar-survey/lidar";
import { V3 } from "../styles/lidar-survey/mesh";
import { Pose, RX, apartmentMesh, chain, glassMesh, handPos, phoneMesh, tableMesh, waterMesh } from "../styles/lidar-survey/models";
import { RY, RZ, T } from "../styles/lidar-survey/mesh";
import { flowField, trail } from "../styles/generative-abstract/field";
import { Hud, Title, held, lerp, lerp3, personObjs, ramp, sm, still } from "../components/tk";
import { wcue } from "../timing";

const GLASS0: V3 = [250, 752, 120];
const PHONE0: V3 = [-120, 757, -120];
const PERSON = { x: -820, z: 260 };

export const glassAt = (f: number, cHand: number, cStop: number, pose: Pose): V3 => {
  const up = sm(ramp(f, 10, 70));
  let p: V3 = [GLASS0[0], GLASS0[1] + 520 * up, GLASS0[2]];
  const hand = handPos(pose, true);
  const tgt: V3 = [hand[0] + 150, hand[1] + 40, hand[2] + 40];
  const go = sm(ramp(f, cHand, cStop));
  p = lerp3(p, tgt, go);
  // a small overshoot-free settle: velocity eases to zero at cStop (smoothstep), no teleporting
  return p;
};

export const S1Glass: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cHand = wcue(0, 6, "S1") + 6; // "…with just your mind"
  const cStop = cHand + 40;
  const cPhone = wcue(1, 4, "S1") - 4; // "Just think…"
  const cTitle = wcue(1, 6, "S1");
  const raiseR = sm(ramp(f, cHand - 12, cHand + 4));
  const raiseL = sm(ramp(f, cPhone - 10, cPhone + 8));
  const pose: Pose = { x: PERSON.x, z: PERSON.z, yaw: 90, lUp: lerp(8, 70, raiseL), lOut: lerp(8, 18, raiseL), rUp: lerp(8, 62, raiseR), rOut: 10 };
  const g = glassAt(f, cHand, cStop, pose);
  const tremble = f < 14 ? 1 : 0.25 + 0.75 * (1 - ramp(f, 14, 40));
  const vib = Math.sin(f * 2.7) * 6 * tremble;
  const slosh = Math.sin(f * 0.21) * 7 * (1 - ramp(f, cStop, cStop + 30)) + Math.sin(f * 0.5) * 3;
  const gm = chain(T(g[0] + vib, g[1], g[2]), RZ(slosh * 0.4));
  const wm = chain(T(g[0] + vib, g[1], g[2]), RZ(slosh));
  const pu = sm(ramp(f, cPhone, cPhone + 50));
  const pp: V3 = [PHONE0[0] + 60 * pu, PHONE0[1] + 640 * pu, PHONE0[2] + 80 * pu];
  const pm = chain(T(pp[0], pp[1], pp[2]), RY(-30 + 50 * pu), RX(lerp(-90, -10, pu)), RZ(8 * Math.sin(f * 0.07) * pu));
  // camera: start close on the glass (hook), orbit it, then pull back to show him and the phone
  const pull = sm(ramp(f, cHand - 10, cStop + 20));
  const pull2 = sm(ramp(f, cPhone - 10, dur));
  const tgt = lerp3(lerp3([GLASS0[0], GLASS0[1] + 300, GLASS0[2]], [-300, 1150, 150], pull), [-420, 1150, 60], pull2);
  const yaw = -30 + 55 * sm(ramp(f, 0, cHand + 30)) + 12 * pull2;
  const shot: Shot = {
    key: "s1",
    cam: { target: tgt, elev: lerp(10, 14, pull), yaw, dist: 5200, scale: lerp(0.95, 0.52, pull) * lerp(1, 0.9, pull2) },
    sensor: [-1900, 2300, 2700],
    sweep: -Math.PI / 2 - 0.1 + Math.sin(f * 0.09) * 0.92,
    occl: { target: [0, 800, 0], half: 3600 },
    ground: { reach: 3400, vis: sm(ramp(f, -10, 30)) },
    beam: 1,
    objs: [
      still("apt", apartmentMesh, undefined, 0.008, { reveal: sm(ramp(f, 0, 40)) }),
      still("table", tableMesh, undefined, 0.03),
      ...personObjs(pose, { reveal: sm(ramp(f, 0, 24)), gain: 1.3 }),
      held("glass", glassMesh, gm, 0.15, { band: false, size: 1.1, gain: 0.55 }),
      { key: "water", mesh: waterMesh, m: wm, density: 0.12, tint: [0.25, 0.85, 1.25], band: false, cull: false, occlude: false, shake: 4 + 6 * tremble, size: 1.1 },
      held("phone", phoneMesh, pm, 0.2, { band: false, size: 1.2, gain: lerp(0.6, 1.3, pu) }),
    ],
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <LidarCanvas f={f} paint={(ctx, t) => {
        const fr = drawLidar(f, t, ctx, shot);
        const gs = fr.proj(g[0], g[1] + 70, g[2]);
        const ps = fr.proj(pp[0], pp[1], pp[2]);
        const hs = fr.proj(...handPos(pose, true));
        const k = 0.55 * ramp(f, 8, 24);
        flowField(ctx, f, [
          { x: gs.x, y: gs.y, w: 2.6, r: 150 * Math.max(0.6, gs.k * 900), swirl: 1, heat: 0.6 },
          ...(f > cPhone ? [{ x: ps.x, y: ps.y, w: 2.4 * pu, r: 130, swirl: -1, heat: 0.6 }] : []),
        ], { alpha: k, step: 30, base: 0.6, mask: (x, y) => {
          const d1 = Math.hypot(x - gs.x, y - gs.y), d2 = f > cPhone ? Math.hypot(x - ps.x, y - ps.y) : 1e9;
          return Math.max(0, 1 - Math.min(d1, d2) / 420);
        } });
        if (f > cHand - 4 && f < cStop + 20) {
          const path = Array.from({ length: 10 }, (_, i) => fr.proj(...glassAt(f - 18 + i * 2, cHand, cStop, pose)));
          trail(ctx, f, path, 260, 11);
        }
        if (f > cHand - 10) {
          const path = Array.from({ length: 8 }, (_, i) => { const u = i / 7; return { x: lerp(hs.x, gs.x, u), y: lerp(hs.y, gs.y, u) + Math.sin(u * 3.14) * -30 }; });
          trail(ctx, f, path, 120 * raiseR, 21, "#cfeaff", "#58b8ff", 0.5, 12);
        }
      }} />
      <Hud text={`LIDAR SURVEY · SCAN ${String(Math.floor(f / 30)).padStart(2, "0")}:${String(f % 30).padStart(2, "0")}`} k={ramp(f, 4, 16)} />
      <Hud text="OBJECT 01 · GLASS · 0.3 kg" k={ramp(f, 20, 34) * (1 - ramp(f, cPhone - 8, cPhone))} x={60} y={160} c="#ffd166" />
      <Hud text="OBJECT 02 · PHONE · 0.2 kg" k={ramp(f, cPhone + 6, cPhone + 18)} x={60} y={160} c="#ffd166" />
      <Title lines={[["YOUR MIND", "#ffffff"], ["CONTROLS MATTER!", "#ffd23f"]]} k={ramp(f, cTitle, cTitle + 10)} y={300} size={80} />
    </AbsoluteFill>
  );
};
