// S2 — CONTROL EVERYTHING AROUND YOU! (0:09–0:21). Style 89 Generative Abstract over Style 80 Lidar objects.
// The phone accelerates off the table into his hand; keys drift across the room; books leave the shelf and orbit
// him, one turning open; a mug glides over; water climbs out of a glass into a spiral of drops; on the last line
// everything circles him. A full-screen flow field bends around each object and streams along its motion.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { LidarCanvas } from "../styles/lidar-survey/LidarCanvas";
import { LObj, Shot, drawLidar } from "../styles/lidar-survey/lidar";
import { RY, RZ, T, V3 } from "../styles/lidar-survey/mesh";
import {
  Pose, RX, apartmentMesh, bookMesh, chain, dropMesh, glassMesh, handPos, keysMesh, mugMesh, phoneMesh, tableMesh, waterMesh,
} from "../styles/lidar-survey/models";
import { motionForce, orbit } from "../styles/lidar-survey/x_s23";
import { Force, flowField, spiralCloud, trail } from "../styles/generative-abstract/field";
import { Hud, Title, held, lerp, lerp3, personObjs, ramp, sm, still } from "../components/tk";
import { wcue } from "../timing";

const C: V3 = [0, 1150, 0]; // orbit centre (his chest)
const TABLE: V3 = [1100, 0, 200];
const GLASS0: V3 = [1250, 752, 330];
const PHONE0: V3 = [950, 757, 80];
const MUG0: V3 = [1300, 752, -10];
const SHELF: V3 = [2000, 1500, -1700];

type Cues = { ph: number; bk: number; wa: number; rc: number; end: number };

const poseAt = (f: number, q: Cues): Pose => {
  const r = sm(ramp(f, q.ph - 10, q.ph + 6)) * (1 - 0.6 * sm(ramp(f, q.bk, q.bk + 20)));
  const l = sm(ramp(f, q.bk - 8, q.bk + 10));
  const both = sm(ramp(f, q.rc - 10, q.rc + 10));
  return { x: 0, z: 0, yaw: 0, rUp: lerp(lerp(8, 55, r), 40, both), rOut: lerp(10, 55, both), lUp: lerp(lerp(8, 35, l), 40, both), lOut: lerp(lerp(8, 50, l), 55, both) };
};

// Final orbit slot of object i (of n) at frame f.
const slot = (i: number, n: number, f: number, q: Cues, r = 950): V3 =>
  orbit(C, (i / n) * Math.PI * 2 + (f - q.rc) * 0.045, r, 0.22, 120 * Math.sin(f * 0.06 + i));
const toOrbit = (p: V3, i: number, n: number, f: number, q: Cues) => lerp3(p, slot(i, n, f, q), sm(ramp(f, q.rc - 6 + i * 3, q.rc + 30 + i * 3)));

const phoneAt = (f: number, q: Cues): V3 => {
  const h = handPos(poseAt(f, q), true);
  const tgt: V3 = [h[0] + 30, h[1] + 60, h[2] + 60];
  const u = ramp(f, q.ph, q.ph + 34);
  const e = u * u * (3 - 2 * u); // accelerates, then brakes into the hand
  const p = lerp3(PHONE0, tgt, e);
  p[1] += Math.sin(u * Math.PI) * 260;
  return toOrbit(p, 0, 7, f, q);
};
const keysAt = (f: number, q: Cues): V3 => {
  const u = sm(ramp(f, q.ph + 20, q.bk + 40));
  const p: V3 = [lerp(-2200, -700, u), 1350 + Math.sin(u * 3.14) * 450 + Math.sin(f * 0.11) * 25, lerp(-900, 650, u)];
  return toOrbit(p, 1, 7, f, q);
};
const bookAt = (i: number, f: number, q: Cues): V3 => {
  const t0 = q.bk + i * 6;
  const lift = sm(ramp(f, t0 - 4, t0 + 26));
  const start: V3 = [SHELF[0] - 300 + i * 300, SHELF[1] - 500 * i + 400, SHELF[2] + 150];
  const orb = orbit(C, i * 2.09 + (f - t0) * 0.05, 1050, 0.3, 260 + 90 * Math.sin(f * 0.07 + i));
  return toOrbit(lerp3(start, orb, lift), 2 + i, 7, f, q);
};
const mugAt = (f: number, q: Cues): V3 => {
  const u = sm(ramp(f, q.bk + 40, q.wa - 8));
  const h = handPos(poseAt(f, q), false);
  const p: V3 = lerp3(MUG0, [h[0] - 80, h[1] - 40, h[2] + 120], u);
  p[1] += Math.sin(u * 3.14) * 180;
  return toOrbit(p, 5, 7, f, q);
};
// Water drop k: climbs out of the glass along a rising spiral, then (last line) joins the big orbit.
const dropAt = (k: number, f: number, q: Cues): V3 => {
  const u = ramp(f, q.wa - 4 + k * 2, q.wa + 70 + k * 2);
  const a = u * Math.PI * 4 + k * 0.5 + f * 0.05;
  const r = 60 + 240 * u;
  const p: V3 = [GLASS0[0] + Math.cos(a) * r, GLASS0[1] + 120 + u * 900 + k * 20 * u, GLASS0[2] + Math.sin(a) * r];
  if (u <= 0) return [GLASS0[0], GLASS0[1] + 60, GLASS0[2]];
  const o = orbit(C, k * 0.45 + (f - q.rc) * 0.045 + 3.6, 1250, 0.2, 380 + 60 * Math.sin(k));
  return lerp3(p, o, sm(ramp(f, q.rc + 6 + k, q.rc + 40 + k)));
};

export const S2Reach: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const q: Cues = { ph: wcue(2, 1, "S2") - 2, bk: wcue(3, 0, "S2"), wa: wcue(4, 1, "S2"), rc: wcue(5, 4, "S2") - 8, end: dur };
  const pose = poseAt(f, q);
  const ND = 14;
  const pos = (g: number) => ({
    phone: phoneAt(g, q), keys: keysAt(g, q), mug: mugAt(g, q),
    books: [0, 1, 2].map((i) => bookAt(i, g, q)),
    drops: Array.from({ length: ND }, (_, k) => dropAt(k, g, q)),
  });
  const P = pos(f), Q = pos(f - 2);
  const phoneM = chain(T(...P.phone), RY(f * 2.2 * (1 - sm(ramp(f, q.ph + 30, q.ph + 40))) + 20), RX(lerp(-90, -15, sm(ramp(f, q.ph, q.ph + 34)))));
  const keysM = chain(T(...P.keys), RZ(Math.sin(f * 0.09) * 25), RY(f * 3));
  const bookM = (i: number) => chain(T(...P.books[i]), RY(f * (1.6 + i * 0.4) + i * 50), RX(15 * Math.sin(f * 0.05 + i)));
  const openK = sm(ramp(f, q.bk + 20, q.bk + 44));
  const mugM = chain(T(...P.mug), RY(f * 1.5));
  const waterLeft = 1 - 0.85 * sm(ramp(f, q.wa, q.wa + 60));
  const bl = (i: number) => ramp(f, q.bk + i * 6 - 6, q.bk + i * 6 + 6);
  const bc = (i: number) => ({ band: false, size: 1.1, gain: lerp(0.6, 1, bl(i)), hLo: lerp(0.1, 0.66, bl(i)), hHi: lerp(0.3, 0.8, bl(i)) });
  const books: LObj[] = [0, 1, 2].map((i) => held(`book${i}`, bookMesh, i === 0 ? chain(bookM(0), RY(-openK * 60)) : bookM(i), 0.12, bc(i)));
  if (openK > 0) books.push(held("book0b", bookMesh, chain(bookM(0), T(-170, 0, 0), RY(openK * 70), T(-80, 0, 0)), 0.1, { band: false, size: 1.1, gain: 0.8 }));
  // camera: orbit the protagonist; lean toward the glass for the water line
  const wFocus = sm(ramp(f, q.wa - 14, q.wa + 10)) * (1 - sm(ramp(f, q.rc - 14, q.rc + 14)));
  const tgt = lerp3([200, 1150, 0], [900, 1350, 250], wFocus);
  const yaw = -35 + 95 * (f / dur);
  const scale = lerp(0.36, 0.42, wFocus) * lerp(1, 0.86, sm(ramp(f, q.rc, dur)));
  const shot: Shot = {
    key: "s2",
    cam: { target: tgt, elev: 11 + 6 * Math.sin(f * 0.02), yaw, dist: 5600, scale },
    sensor: [-1900, 2300, 2700],
    sweep: -Math.PI / 2 - 0.1 + Math.sin(f * 0.09) * 0.92,
    occl: { target: [0, 800, 0], half: 3600 },
    ground: { reach: 3400, gain: 0.7 },
    beam: 0.6,
    exposure: 0.9,
    objs: [
      still("apt", apartmentMesh, undefined, 0.006, { gain: 0.7 }),
      still("tableS2", tableMesh, T(...TABLE), 0.02, { gain: 0.8 }),
      ...personObjs(pose, { gain: 1.3 }),
      held("glassS2", glassMesh, T(...GLASS0), 0.12, { band: false, size: 1.1, gain: 0.5, hLo: 0.3, hHi: 0.4 }),
      { key: "waterS2", mesh: waterMesh, m: chain(T(GLASS0[0], GLASS0[1], GLASS0[2]), [1, 0, 0, 0, 0, waterLeft, 0, 12 * (1 - waterLeft), 0, 0, 1, 0]), density: 0.1, tint: [0.25, 0.85, 1.25], band: false, cull: false, occlude: false, shake: 4, size: 1.1 },
      held("phoneS2", phoneMesh, phoneM, 0.2, { band: false, size: 1.2 }),
      held("keysS2", keysMesh, keysM, 0.5, { band: false, size: 1.2 }),
      held("mugS2", mugMesh, mugM, 0.12, { band: false, size: 1.1 }),
      ...books,
      ...P.drops.map((d, k): LObj => ({
        key: "drop", mesh: dropMesh, m: chain(T(...d), RZ(Math.sin(f * 0.2 + k) * 30), [0.42 + 0.08 * Math.sin(k), 0, 0, 0, 0, 0.42, 0, 0, 0, 0, 0.42, 0]),
        density: 0.12, tint: [0.15, 0.5, 0.8], band: false, cull: false, occlude: false, size: 1, reveal: ramp(f, q.wa - 4 + k * 2, q.wa + 4 + k * 2),
      })),
    ],
  };
  const titleK = ramp(f, q.wa + 10, q.wa + 22);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <LidarCanvas f={f} paint={(ctx, t) => {
        const fr = drawLidar(f, t, ctx, shot);
        const forces: Force[] = [];
        const add = (a: V3, b: V3, w: number, r: number, s: number) => forces.push(motionForce(fr.proj, a, b, w, r, s));
        add(P.phone, Q.phone, 2.6, 140, 1);
        if (f > q.ph + 10) add(P.keys, Q.keys, 2.2, 120, -1);
        if (f > q.bk - 6) P.books.forEach((b, i) => add(b, Q.books[i], 2.4, 140, i % 2 ? 1 : -1));
        if (f > q.bk + 36) add(P.mug, Q.mug, 2.2, 120, 1);
        if (f > q.wa - 6) {
          const g = fr.proj(GLASS0[0], GLASS0[1] + 500, GLASS0[2]);
          forces.push({ x: g.x, y: g.y, w: 3, r: 220, swirl: 1, dy: -1.2, heat: 0.3 });
        }
        const hs = fr.proj(...handPos(pose, true));
        forces.push({ x: hs.x, y: hs.y, w: 1.6, r: 120, swirl: -1, heat: 0.8 });
        flowField(ctx, f, forces, { alpha: 0.55 + 0.25 * ramp(f, 0, 30), step: 30, base: 0.9, mask: (x, y) => (y > 1330 && y < 1560 ? 0.35 : 1) });
        // trails that follow each object's own path
        const tr = (fn: (g: number) => V3, seed: number, n = 160) => trail(ctx, f, Array.from({ length: 10 }, (_, i) => fr.proj(...fn(f - 18 + i * 2))), n, seed);
        if (f > q.ph - 2 && f < q.ph + 44) tr((g) => phoneAt(g, q), 31, 300);
        if (f > q.ph + 20) tr((g) => keysAt(g, q), 32, 120);
        if (f > q.bk - 4) [0, 1, 2].forEach((i) => tr((g) => bookAt(i, g, q), 33 + i, 110));
        if (f > q.bk + 40 && f < q.wa + 10) tr((g) => mugAt(g, q), 37, 150);
        if (f > q.wa - 6) {
          const g = fr.proj(GLASS0[0], GLASS0[1] + 120, GLASS0[2]);
          const top = fr.proj(GLASS0[0], GLASS0[1] + 1050, GLASS0[2]);
          const amt = ramp(f, q.wa - 6, q.wa + 30) * (1 - 0.7 * ramp(f, q.rc + 10, q.rc + 40));
          spiralCloud(ctx, f, g.x, g.y, g.y - top.y, 160 * g.k * 1000 / 230, 900, amt);
        }
      }} />
      <Hud text={`TK FIELD · ${String(2 + Math.min(6, Math.floor(f / 50)))} OBJECTS TRACKED`} k={ramp(f, 4, 16)} />
      <Hud text="PHONE · KEYS · BOOKS · MUG · WATER" k={ramp(f, q.bk, q.bk + 12)} x={60} y={160} c="#ffd166" />
      <Title lines={[["CONTROL EVERYTHING", "#ffffff"], ["AROUND YOU!", "#ffd23f"]]} k={titleK} y={270} size={74} />
    </AbsoluteFill>
  );
};
