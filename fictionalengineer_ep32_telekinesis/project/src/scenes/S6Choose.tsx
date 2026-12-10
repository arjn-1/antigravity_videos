// S6 — WOULD YOU CHOOSE TELEKINESIS? (1:07–1:18). Style 80 dominant, with subtle Style 89 trails.
// An open scan field. One by one, stones, metal pipes, water droplets, books and construction beams lift off
// the ground and join two slowly turning rings around him. He raises one hand and every object stops dead in
// mid-air. The camera pushes in to his face, then pulls back wide for the question and the end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { LidarCanvas } from "../styles/lidar-survey/LidarCanvas";
import { LObj, Shot, drawLidar } from "../styles/lidar-survey/lidar";
import { M34, RY, RZ, S, T, V3, box } from "../styles/lidar-survey/mesh";
import { HEAD, Pose, RX, barrelMesh, beamMesh, bookMesh, chain, dropMesh, pipeMesh, stoneMesh } from "../styles/lidar-survey/models";
import { flowField, trail } from "../styles/generative-abstract/field";
import { EndCard, Hud, Title, held, lerp, lerp3, personObjs, ramp, sm, still } from "../components/tk";
import { wcue } from "../timing";

type Item = { key: string; mesh: () => import("../styles/lidar-survey/mesh").Mesh; dens: number; ring: 0 | 1; slot: number; h: number; sc: number; t0: number; tint?: V3; spin: V3 };
const IN = 8, OUT = 6;
const ITEMS: Item[] = [
  { key: "st1", mesh: () => stoneMesh(1), dens: 0.012 },
  { key: "dr1", mesh: dropMesh, dens: 0.1, tint: [0.25, 0.85, 1.25] },
  { key: "bk1", mesh: bookMesh, dens: 0.05 },
  { key: "pi1", mesh: () => pipeMesh(), dens: 0.006 },
  { key: "st2", mesh: () => stoneMesh(2), dens: 0.012 },
  { key: "dr2", mesh: dropMesh, dens: 0.1, tint: [0.25, 0.85, 1.25] },
  { key: "bk2", mesh: bookMesh, dens: 0.05 },
  { key: "dr3", mesh: dropMesh, dens: 0.1, tint: [0.25, 0.85, 1.25] },
  { key: "bm1", mesh: beamMesh, dens: 0.004 },
  { key: "ba1", mesh: barrelMesh, dens: 0.006 },
  { key: "st3", mesh: () => stoneMesh(3), dens: 0.012 },
  { key: "bm2", mesh: beamMesh, dens: 0.004 },
  { key: "ba2", mesh: barrelMesh, dens: 0.006 },
  { key: "pi2", mesh: () => pipeMesh(), dens: 0.006 },
].map((it, i) => {
  const ring = (i < IN ? 0 : 1) as 0 | 1;
  const slot = ring === 0 ? i : i - IN;
  const big = ring === 1;
  const sc = it.key.startsWith("dr") ? 2.2 : it.key.startsWith("bk") ? 1.6 : it.key.startsWith("pi") ? 0.55 : it.key.startsWith("bm") ? 0.55 : it.key.startsWith("st") ? (big ? 1.3 : 0.9) : 1;
  return { ...it, ring, slot, h: ring === 0 ? 950 + 120 * Math.sin(slot * 1.7) : 2700, sc, t0: 8 + i * 11, spin: [0.7 + (i % 3) * 0.4, 1.1 - (i % 2) * 0.5, 0.5 + (i % 4) * 0.2] as V3 };
});

export const S6Choose: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cRaise = wcue(14, 7, "S6") - 6; // "control"
  const cFreeze = wcue(14, 11, "S6"); // "mind?"
  const cPush = cFreeze + 6;
  const cWide = wcue(15, 6, "S6") - 4; // "or try lifting…"
  const cQ = wcue(15, 0, "S6");
  const cEnd = wcue(15, 10, "S6") + 32;
  const endK = sm(ramp(f, cEnd, cEnd + 14));
  // ring rotation: integrate a speed that decays to exactly zero at the freeze
  let ang = 0;
  for (let i = 0; i < Math.min(f, cFreeze); i++) ang += 0.011 * (1 - sm(ramp(i, cFreeze - 24, cFreeze)));
  const frozen = f >= cFreeze;
  const raise = sm(ramp(f, cRaise, cRaise + 12));
  const pose: Pose = { x: 0, z: 0, yaw: 0, lUp: lerp(10, 25, raise), lOut: lerp(10, 22, raise), rUp: lerp(10, 165, raise), rOut: lerp(10, 14, raise) };
  const objs: LObj[] = [];
  const screenPts: { p: V3; k: number }[] = [];
  for (const it of ITEMS) {
    const R = it.ring === 0 ? 1700 : 3300;
    const n = it.ring === 0 ? IN : OUT;
    const a = ang * (it.ring === 0 ? 1 : -0.7) + (it.slot / n) * Math.PI * 2;
    const slot: V3 = [Math.cos(a) * R, it.h, Math.sin(a) * R];
    const startA = (it.slot / n) * Math.PI * 2 + 0.6;
    const start: V3 = [Math.cos(startA) * (R + 900), 0, Math.sin(startA) * (R + 900)];
    const lift = sm(ramp(f, it.t0, it.t0 + 40));
    const join = sm(ramp(f, it.t0 + 20, it.t0 + 70));
    if (lift <= 0) {
      objs.push(still(it.key, it.mesh, chain(T(start[0], 0, start[2]), S(it.sc)), it.dens, it.tint ? { tint: [0.15, 0.5, 0.8] } : {}));
      continue;
    }
    const rise: V3 = [start[0], lerp(0, it.h * 0.6, lift), start[2]];
    const p = lerp3(rise, slot, join);
    const bob = frozen ? 0 : Math.sin(f * 0.06 + it.slot) * 40;
    const spinK = frozen ? 0 : 1;
    const spinT = Math.min(f, cFreeze);
    const m: M34 = chain(T(p[0], p[1] + bob, p[2]), RY(spinT * it.spin[1] * spinK + it.slot * 40), RX(spinT * it.spin[0] * 0.6 + it.slot * 25), RZ(it.slot * 15), S(it.sc));
    objs.push(held(it.key, it.mesh, m, it.dens, it.tint ? { tint: it.tint, band: false, gain: 1.1 } : { gain: 1.05 }));
    screenPts.push({ p: [p[0], p[1] + bob, p[2]], k: lift });
  }
  // camera: slow orbit wide → push to the face after the freeze → pull back wide for the question
  const push = sm(ramp(f, cPush, cPush + 26)) * (1 - sm(ramp(f, cWide, cWide + 40)));
  const wide2 = sm(ramp(f, cWide, cEnd));
  const tgt = lerp3([0, 1500, 0], [HEAD[0], HEAD[1] - 260, HEAD[2]], push);
  const yaw = -35 + 0.22 * f - 10 * push;
  const scale = lerp(lerp(0.19, 0.21, ramp(f, 0, cPush)), 0.52, push) * lerp(1, 0.82, wide2);
  const elev = lerp(lerp(14, 8, push), 22, wide2);
  const shot: Shot = {
    key: "s6",
    cam: { target: tgt, elev, yaw, dist: 9000, scale, shiftY: lerp(60, 0, push) },
    sensor: [-2600, 3400, 5400],
    sweep: -Math.PI / 2 - 0.1 + Math.sin(f * 0.07) * 0.92,
    occl: { target: [0, 1300, 0], half: 6500 },
    ground: { reach: 10000, vis: sm(ramp(f, -20, 25)) },
    beam: frozen ? 0.6 : 1,
    objs: [
      ...personObjs(pose, { gain: 1.25 }, 0.05),
      still("s6rocks", () => box(-6000, 0, -6000, -5000, 600, -5200), undefined, 0.002),
      ...objs,
    ],
    exposure: 1.05,
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <LidarCanvas f={f} paint={(ctx, t) => {
        const fr = drawLidar(f, t, ctx, shot);
        const cs = fr.proj(0, 1500, 0);
        const al = 0.32 * (1 - push) * (frozen ? 0.5 : 1);
        flowField(ctx, f, [{ x: cs.x, y: cs.y, w: 2.2, r: 380 * Math.max(0.5, scale / 0.15), swirl: 1, heat: 0.4 }], {
          alpha: al, base: 0.5, mask: (x, y) => Math.max(0, 1 - Math.hypot(x - cs.x, (y - cs.y) * 1.3) / 700),
        });
        if (!frozen && push < 0.5) screenPts.forEach((s, i) => {
          const path = Array.from({ length: 6 }, (_, j) => fr.proj(...lerp3(s.p, [s.p[0] * 0.97 + s.p[2] * 0.12, s.p[1], s.p[2] * 0.97 - s.p[0] * 0.12], 1 - j / 5)));
          trail(ctx, f, path, 50 * s.k, 40 + i, "#fff0c0", "#ffb34a", 0.45, 10);
        });
      }} />
      <Hud text={frozen ? "ALL OBJECTS · HELD · v = 0" : `OBJECTS IN FIELD · ${String(screenPts.length).padStart(2, "0")}`} k={ramp(f, 10, 22) * (1 - endK)} c={frozen ? "#ffd166" : "#7fe9ff"} />
      <Title lines={[["WOULD YOU CHOOSE", "#ffffff"], ["TELEKINESIS?", "#ffd23f"]]} k={ramp(f, cQ, cQ + 10) * (1 - endK)} y={260} size={74} />
      <EndCard k={endK} />
    </AbsoluteFill>
  );
};
