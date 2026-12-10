// S3 — SMALL OBJECTS. MASSIVE POWER. (0:21–0:35). Style 80 Lidar Survey on an open construction site.
// Low-angle camera. He extends a hand; a parked car trembles, then rises slowly with its wheels turning a little;
// a concrete slab lifts, slides sideways and settles on empty ground; then the car, slab, a steel beam, barrels
// and a pipe drift into a slow ring around him while the camera circles. Heavy things move slowly, with sway.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { LidarCanvas } from "../styles/lidar-survey/LidarCanvas";
import { LObj, Shot, drawLidar } from "../styles/lidar-survey/lidar";
import { M34, RY, RZ, T, V3 } from "../styles/lidar-survey/mesh";
import { Pose, RX, WHEELS, barrelMesh, beamMesh, carMesh, chain, handPos, pipeMesh, slabMesh, wheelM } from "../styles/lidar-survey/models";
import { orbit, siteProps } from "../styles/lidar-survey/x_s23";
import { flowField, trail } from "../styles/generative-abstract/field";
import { Hud, Title, held, lerp, lerp3, personObjs, ramp, sm, still } from "../components/tk";
import { wcue } from "../timing";

const CAR0: V3 = [0, 0, 4200];
const SLAB0: V3 = [5200, 0, 2600];
const SLAB1: V3 = [-5600, 0, 3200];
const RING_C: V3 = [0, 2600, 0];

type Cues = { car: number; slab: number; ring: number };

// slot of object i in the final ring
const ringAt = (i: number, n: number, f: number, q: Cues, r = 4800): V3 =>
  orbit(RING_C, (i / n) * Math.PI * 2 + 1.2 + (f - q.ring) * 0.012, r, 0.12, 260 * Math.sin(f * 0.04 + i * 1.3));
const toRing = (p: V3, i: number, n: number, f: number, q: Cues) => lerp3(p, ringAt(i, n, f, q), sm(ramp(f, q.ring + i * 6, q.ring + 70 + i * 6)));

const carAt = (f: number, q: Cues): V3 => {
  const up = sm(ramp(f, q.car + 30, q.car + 130));
  return toRing([CAR0[0], 1900 * up + Math.sin(f * 0.05) * 60 * up, CAR0[2]], 0, 6, f, q);
};
const slabAt = (f: number, q: Cues): V3 => {
  const up = sm(ramp(f, q.slab, q.slab + 36));
  const side = sm(ramp(f, q.slab + 26, q.slab + 96));
  const down = sm(ramp(f, q.slab + 86, q.slab + 120));
  const p = lerp3(SLAB0, SLAB1, side);
  p[1] = 1700 * up * (1 - down) + Math.sin(f * 0.06) * 50 * up * (1 - down);
  // after settling it rises again into the ring
  const re = sm(ramp(f, q.ring + 6, q.ring + 40));
  p[1] += 900 * re;
  return toRing(p, 1, 6, f, q);
};

export const S3Massive: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const q: Cues = { car: wcue(6, 2, "S3") - 14, slab: wcue(7, 4, "S3") - 6, ring: wcue(7, 10, "S3") - 10 };
  const ext = sm(ramp(f, q.car - 16, q.car + 4));
  const both = sm(ramp(f, q.ring - 14, q.ring + 10));
  const sl = sm(ramp(f, q.slab - 12, q.slab + 4)) * (1 - both);
  const pose: Pose = { x: 0, z: 0, yaw: 0, rUp: lerp(lerp(8, 75, ext), 80, both), rOut: lerp(10, 45, both), lUp: lerp(lerp(8, 60, sl), 80, both), lOut: lerp(lerp(8, 50, sl), 45, both) };
  const car = carAt(f, q), slab = slabAt(f, q);
  const carShake = 30 * ramp(f, q.car + 2, q.car + 14) * (1 - ramp(f, q.car + 40, q.car + 60));
  const sway = (k: number, s: number) => Math.sin(f * 0.05 + s) * k;
  const carM: M34 = chain(T(car[0], car[1], car[2]), RY(lerp(90, 120, both) + both * (f - q.ring) * 0.3), RZ(sway(3 * ramp(f, q.car + 40, q.car + 80), 0)), RX(sway(2, 1.3)));
  const carObjs = carMesh();
  const spin = (f - q.car - 30) * 1.2 * ramp(f, q.car + 30, q.car + 60);
  const slabM = chain(T(slab[0], slab[1], slab[2]), RY(20 + both * 40), RZ(sway(2.5, 2)));
  const extra: LObj[] = [];
  const names = ["beam", "barrelA", "pipe", "barrelB"];
  names.forEach((nm, i) => {
    const ground: V3 = [[-7000, 200, -3000], [7200, 0, -2500], [-3000, 260, -6500], [4200, 0, -7000]][i] as V3;
    const p = toRing(ground, 2 + i, 6, f, q);
    const live = ramp(f, q.ring + (2 + i) * 6, q.ring + 30 + (2 + i) * 6);
    const m = chain(T(...p), RY(f * 0.4 * live + i * 40), RZ(i === 0 || i === 2 ? 70 * live + sway(4, i) : sway(4, i)));
    const mesh = nm === "beam" ? beamMesh : nm === "pipe" ? pipeMesh : barrelMesh;
    extra.push(held(`s3${nm}`, mesh, m, 0.006, { band: true, gain: lerp(0.6, 1.1, live), hLo: lerp(0.08, 0.66, live), hHi: lerp(0.3, 0.8, live) }));
  });
  const carLive = ramp(f, q.car + 10, q.car + 40);
  const slabLive = ramp(f, q.slab - 4, q.slab + 10);
  // camera: low angle; close on the car first, then wider and circling for the ring
  const wide = sm(ramp(f, q.slab - 20, q.slab + 30));
  const ring = sm(ramp(f, q.ring - 10, dur));
  const tgt = lerp3(lerp3([0, 1300, 2600], [0, 1500, 2400], wide), [0, 2400, 0], ring);
  const yaw = lerp(lerp(-28, -12, f / q.slab), 8, wide) + ring * 70;
  const shot: Shot = {
    key: "s3",
    cam: { target: tgt, elev: lerp(lerp(3, 5, wide), 9, ring), yaw: yaw + 180, dist: 16000, scale: lerp(lerp(0.19, 0.12, wide), 0.072, ring) },
    sensor: [-3200, 5200, -8000],
    sweep: Math.PI / 2 + Math.sin(f * 0.07) * 1.1,
    occl: { target: [0, 1500, 0], half: 12000 },
    ground: { reach: 11000, vis: 1, gain: 0.9 },
    beam: 0.8,
    objs: [
      still("site", siteProps, undefined, 0.0012, { gain: 0.7 }),
      ...personObjs(pose, { gain: 1.4, size: 1.2 }, 0.03),
      held("car", () => carObjs.body, carM, 0.0035, { shake: carShake, gain: lerp(0.7, 1.1, carLive), hLo: lerp(0.1, 0.66, carLive), hHi: lerp(0.35, 0.8, carLive) }),
      ...WHEELS.map((w, i): LObj => held(`wheel${i}`, () => carObjs.wheel, wheelM(carM, w, spin + i * 20), 0.006, { band: false, shake: carShake, gain: lerp(0.6, 1, carLive), hLo: lerp(0.05, 0.66, carLive), hHi: lerp(0.2, 0.72, carLive), hRange: 4000 })),
      held("slab", slabMesh, slabM, 0.004, { gain: lerp(0.6, 1.1, slabLive), hLo: lerp(0.08, 0.66, slabLive), hHi: lerp(0.3, 0.8, slabLive) }),
      ...extra,
    ],
  };
  const titleK = ramp(f, q.slab + 10, q.slab + 22);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <LidarCanvas f={f} paint={(ctx, t) => {
        const fr = drawLidar(f, t, ctx, shot);
        const cs = fr.proj(car[0], Math.max(0, car[1] - 300), car[2]);
        const ss = fr.proj(slab[0], slab[1], slab[2]);
        const hs = fr.proj(...handPos(pose, true));
        const forces = [
          { x: cs.x, y: cs.y, w: 2.4 * carLive, r: 170, swirl: 1, dy: -1.2 * carLive, heat: 0.5 },
          { x: ss.x, y: ss.y, w: 2.2 * slabLive, r: 150, swirl: -1, heat: 0.5 },
          { x: hs.x, y: hs.y, w: 1.4, r: 90, swirl: 1, heat: 0.8 },
        ];
        flowField(ctx, f, forces, { alpha: 0.3 + 0.15 * ring, step: 32, base: 0.4, mask: (x, y) => {
          const d = Math.min(Math.hypot(x - cs.x, y - cs.y) / 1.3, Math.hypot(x - ss.x, y - ss.y), ring > 0.05 ? Math.abs(y - 900) * 1.4 : 1e9);
          return Math.max(0, 1 - d / 380);
        } });
        if (f > q.slab + 20 && f < q.slab + 110) trail(ctx, f, Array.from({ length: 10 }, (_, i) => fr.proj(...slabAt(f - 27 + i * 3, q))), 220, 41);
        if (carLive > 0.2 && f < q.ring) trail(ctx, f, Array.from({ length: 8 }, (_, i) => { const u = i / 7; return { x: lerp(hs.x, cs.x, u), y: lerp(hs.y, cs.y, u) - Math.sin(u * 3.14) * 40 }; }), 140, 42, "#cfeaff", "#58b8ff", 0.5, 14);
      }} />
      <Hud text="SITE SURVEY · OPEN GROUND" k={ramp(f, 4, 16)} />
      <Hud text={f < q.slab ? "OBJECT · CAR · 1,500 kg" : f < q.ring ? "OBJECT · CONCRETE SLAB · 4,000 kg" : "OBJECTS · 6 · HELD AT ONCE"} k={ramp(f, q.car + 10, q.car + 22)} x={60} y={160} c="#ffd166" />
      <Title lines={[["SMALL OBJECTS.", "#ffffff"], ["MASSIVE POWER.", "#ffd23f"]]} k={titleK} y={270} size={76} />
    </AbsoluteFill>
  );
};
