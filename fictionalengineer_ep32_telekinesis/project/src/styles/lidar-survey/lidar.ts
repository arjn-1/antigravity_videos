// Style 80 — LIDAR SURVEY, extended from the repository's draw80 (src/styles/3d/clay-and-lidar.ts).
// Same technique: meshes are sampled into return points (samplePoints), back-faces and points hidden from the
// sensor are dropped (Shadow map from the sensor), points are height-coded with the repo's ramp, a rotating
// sweep brightens fresh returns, ground rings come from the sensor, a beam crosses the ground, then bloom
// and present(). What is new: any number of objects with their own transforms, a moving camera, a scan-in
// reveal, per-object tint and shake, and a vertical 1080x1920 frame.
import {
  Item, M34, Mesh, Shadow, Target, V3, bloom, clamp01, fbm3, lookCam, mix, norm, once, present, project, rnd, samplePoints,
} from "./mesh";

// The repo's height ramp: blue → cyan → green → gold → red. `lo..hi` picks the part a scene uses.
const STOPS: V3[] = [[0.1, 0.1, 0.9], [0.05, 0.85, 1], [0.1, 1, 0.3], [1, 0.95, 0.15], [1, 0.3, 0.1]];
export const ramp = (t0: number, o: number[]) => {
  const t = clamp01(t0);
  const v = t * (STOPS.length - 1), i = Math.min(STOPS.length - 2, Math.floor(v)), fr = v - i;
  for (let k = 0; k < 3; k++) o[k] = mix(STOPS[i][k], STOPS[i + 1][k], fr);
};
export const lidarGround = (x: number, z: number) => 8 * fbm3(x * 0.004, z * 0.004, 2, 3) + 6 * Math.sin(x * 0.0024 + z * 0.0018);

export type LObj = {
  key: string; // cache key for the sampled points
  mesh: () => Mesh; // built once
  density: number; // points per unit² (as samplePoints)
  m?: M34; // world transform this frame
  tint?: V3; // fixed colour instead of the height ramp (the repo's chai uses a warm tint)
  hLo?: number; hHi?: number; // ramp range: colour = ramp(hLo + (y / hRange) * (hHi - hLo))
  hRange?: number;
  band?: boolean; // the repo's elevation scan-line banding
  gain?: number;
  shake?: number; // per-point jitter in world units (instability)
  reveal?: number; // 0..1 fraction of points returned so far (scan-in)
  size?: number; // splat radius in px (1 = the repo's bilinear dot)
  occlude?: boolean; // casts into the sensor's occlusion map (default true)
  cull?: boolean; // drop back-facing returns (default true)
};
export type Shot = {
  key: string; // scene key: occlusion map and ground rings are cached per key
  cam: { target: V3; elev: number; yaw: number; dist: number; scale: number; shiftX?: number; shiftY?: number };
  sensor: V3; // the scanner position (world)
  sweep: number; // sweep angle (radians) of the rotating head
  objs: LObj[];
  ground?: { reach: number; vis?: number; gain?: number; hLo?: number; hHi?: number };
  occl: { target: V3; half: number };
  beam?: number; // 0..1 beam strength
  exposure?: number;
  bloomK?: number;
};

const ringCache = (key: string, sensor: V3, reach: number) =>
  once(`ring-${key}`, () => {
    const ring: number[] = [];
    let n = 0;
    const sc = reach / 2400;
    for (let k = 0; k < 230; k++) {
      const r = (190 + k * k * 0.048 + k * 7) * sc;
      const cnt = 180 + k * 8;
      for (let i = 0; i < cnt; i++) {
        const a = (i / cnt) * Math.PI * 2 + rnd(k, 1) * 0.02;
        const jx = (rnd(n, 2) - 0.5) * 2.4 * sc, jz = (rnd(n, 3) - 0.5) * 2.4 * sc;
        const x = sensor[0] + Math.cos(a) * r + jx, z = sensor[2] + Math.sin(a) * r + jz;
        if (Math.hypot(x - sensor[0], z - sensor[2]) > reach) continue;
        ring.push(x, z, k / 230);
        n++;
      }
    }
    return new Float32Array(ring);
  });

export const ptsOf = (o: LObj) => once(`pts-${o.key}-${o.density}`, () => samplePoints(o.mesh(), o.density, 3 + (o.key.length % 7)));

export type Frame = {
  plot: (X: number, Y: number, Z: number, cr: number, cg: number, cb: number, size: number) => void;
  proj: (X: number, Y: number, Z: number) => { x: number; y: number; z: number; k: number };
  pulse: (X: number, Z: number) => number;
};

export const drawLidar = (f: number, t: Target, ctx: CanvasRenderingContext2D, s: Shot, extra?: (fr: Frame) => void) => {
  const { w, h, ss, fb } = t;
  fb.fill(0);
  const c = s.cam;
  const cam = lookCam(w, h, ss, c.target, c.elev, c.yaw, c.dist, c.scale, false, c.shiftX ?? 0, c.shiftY ?? 0);
  const SENSOR = s.sensor;
  const occl = once(`oc-${s.key}`, () => new Shadow(1400, norm([SENSOR[0] - s.occl.target[0], SENSOR[1] - s.occl.target[1], SENSOR[2] - s.occl.target[2]]), s.occl.target, s.occl.half));
  const items: Item[] = s.objs.filter((o) => o.occlude !== false && (o.reveal ?? 1) > 0.02).map((o) => ({ mesh: once(`mesh-${o.key}`, o.mesh), m: o.m, mat: 0 }));
  occl.render(items);
  const sweep = s.sweep;
  const sCx = SENSOR[0], sCz = SENSOR[2];
  const c1 = [0, 0, 0];
  const gain = 2.6;
  const plot = (X: number, Y: number, Z: number, cr: number, cg: number, cb: number, size: number) => {
    const p = project(cam, X, Y, Z);
    if (p.z < 10) return;
    const px = p.x, py = p.y;
    if (px < 1 || py < 1 || px >= w - 2 || py >= h - 2) return;
    const R = size * ss;
    if (R <= 1.05) {
      const ix = px | 0, iy = py | 0, fx = px - ix, fy = py - iy;
      const a = (iy * w + ix) * 3;
      const put = (i: number, k: number) => { fb[i] += cr * k; fb[i + 1] += cg * k; fb[i + 2] += cb * k; };
      put(a, (1 - fx) * (1 - fy)); put(a + 3, fx * (1 - fy)); put(a + w * 3, (1 - fx) * fy); put(a + w * 3 + 3, fx * fy);
    } else {
      const ri = Math.ceil(R);
      const ix = Math.round(px), iy = Math.round(py);
      for (let dy = -ri; dy <= ri; dy++)
        for (let dx = -ri; dx <= ri; dx++) {
          const d = (dx * dx + dy * dy) / (R * R);
          if (d > 1 || iy + dy < 0 || iy + dy >= h || ix + dx < 0 || ix + dx >= w) continue;
          const i = ((iy + dy) * w + ix + dx) * 3, k = 1 - d;
          fb[i] += cr * k; fb[i + 1] += cg * k; fb[i + 2] += cb * k;
        }
    }
  };
  // Brightness: a fresh return glows, then settles to its stored level (repo).
  const pulse = (X: number, Z: number) => {
    const a = Math.atan2(Z - sCz, X - sCx);
    let d = Math.abs(sweep - a) % (Math.PI * 2);
    if (d > Math.PI) d = Math.PI * 2 - d;
    return 0.85 + 4.2 * Math.exp(-d * 14);
  };
  const elevBand = (X: number, Y: number, Z: number) => {
    const dist = Math.hypot(X - SENSOR[0], Z - SENSOR[2]);
    const el = Math.atan2(Y - SENSOR[1], dist);
    return ((el * 180) % 1 + 1) % 1 < 0.42;
  };
  // Ground rings, height-graded from a warped elevation (repo).
  if (s.ground) {
    const g = s.ground;
    const r = ringCache(s.key, SENSOR, g.reach);
    const vis = g.vis ?? 1;
    const lo = g.hLo ?? 0.04, hi = g.hHi ?? 0.2;
    for (let k = 0; k < r.length; k += 3) {
      if (r[k + 2] > vis) continue;
      const X = r[k], Z = r[k + 1];
      if (occl.hard(X, 4, Z, 4) < 1) continue;
      const Y = lidarGround(X, Z);
      const p = pulse(X, Z) * gain * 0.42 * (g.gain ?? 1);
      ramp(lo + (Y / 14) * (hi - lo), c1);
      plot(X, Y, Z, c1[0] * p, c1[1] * p, c1[2] * p, 1);
    }
  }
  // Return points of every object (repo's shoot()).
  for (const o of s.objs) {
    const rev = o.reveal ?? 1;
    if (rev <= 0.001) continue;
    const arr = ptsOf(o);
    const m = o.m;
    const hR = o.hRange ?? 900, lo = o.hLo ?? 0, hi = o.hHi ?? 1;
    const sz = o.size ?? 1, sh = o.shake ?? 0, og = o.gain ?? 1;
    const cull = o.cull !== false, band = o.band !== false;
    const n = arr.length / 6;
    const lim = Math.floor(n * clamp01(rev));
    for (let q = 0; q < lim; q++) {
      const k = q * 6;
      const x = arr[k], y2 = arr[k + 1], z = arr[k + 2], nx = arr[k + 3], ny = arr[k + 4], nz = arr[k + 5];
      let X = x, Y = y2, Z = z, Nx = nx, Ny = ny, Nz = nz;
      if (m) {
        X = m[0] * x + m[1] * y2 + m[2] * z + m[3]; Y = m[4] * x + m[5] * y2 + m[6] * z + m[7]; Z = m[8] * x + m[9] * y2 + m[10] * z + m[11];
        Nx = m[0] * nx + m[1] * ny + m[2] * nz; Ny = m[4] * nx + m[5] * ny + m[6] * nz; Nz = m[8] * nx + m[9] * ny + m[10] * nz;
      }
      const dx = SENSOR[0] - X, dy = SENSOR[1] - Y, dz = SENSOR[2] - Z;
      if (cull && Nx * dx + Ny * dy + Nz * dz < 0) continue;
      if (o.occlude !== false && occl.hard(X, Y + 3, Z, 6) < 1) continue;
      if (band && !elevBand(X, Y, Z)) continue;
      if (sh) {
        X += (rnd(q, f) - 0.5) * sh; Y += (rnd(q, f + 9) - 0.5) * sh; Z += (rnd(q, f + 17) - 0.5) * sh;
      }
      const p = pulse(X, Z) * gain * 0.62 * og;
      if (o.tint) { c1[0] = o.tint[0]; c1[1] = o.tint[1]; c1[2] = o.tint[2]; } else ramp(lo + (Y / hR) * (hi - lo), c1);
      plot(X, Y, Z, c1[0] * p, c1[1] * p, c1[2] * p, sz);
    }
  }
  const fr: Frame = { plot, proj: (X, Y, Z) => project(cam, X, Y, Z), pulse };
  if (extra) extra(fr);
  // The sweep: a bright beam across the ground (repo).
  if (s.beam && s.ground) {
    const beamN = 900;
    const ca = Math.cos(sweep), sa = Math.sin(sweep);
    const reach = s.ground.reach;
    for (let b = 0; b < beamN; b++) {
      const rr = 80 + (b / beamN) * reach;
      const X = sCx + ca * rr, Z = sCz + sa * rr;
      const k = s.beam;
      plot(X, lidarGround(X, Z) + 2, Z, 1.4 * k, 2 * k, 2.4 * k, 1.1);
      if (b % 2 === 0) for (let e = 1; e < 8; e++) plot(X, lidarGround(X, Z) + e * 26 * (reach / 3400), Z, (0.16 / e) * k, (0.5 / e) * k, (0.6 / e) * k, 1);
    }
  }
  bloom(t, 0.9, s.bloomK ?? 0.22, 5);
  present(ctx, t, { exposure: s.exposure ?? 1, tone: "none", sat: 1.15, lift: [0.003, 0.005, 0.009] });
  return fr;
};
