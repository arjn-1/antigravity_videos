// Style 58 Brick toy (island-and-bricks.ts draw58) adapted to a 1080×1920 miniature: a brick minifigure lifts a brick car
// above a brick road on a green baseplate. Same voxelizer (runs of 2–4 bricks, studs on open tops), same L58 sun with soft
// shadow map, dome occlusion, Fresnel spec strip and ACES present as the repo's draw58.
import { MB, M34, Shadow, T, V3, RZ, clamp01, hex, ign, lookCam, mix, mul, norm, once, plane, sstep, present, rasterize } from "./mesh";
import type { Target } from "./mesh";

const PITCH = 24, LH = 28.8;
type Fill = (x: number, y: number, z: number) => number;
const BLUE = hex("#1d63c8"), YELLOW = hex("#f7c61a"), RED = hex("#d3261f"), DK = hex("#2a2a30"), GREY = hex("#7a7f88"), WHITE = hex("#f2f4f6"), GREEN = hex("#2f7d3b"), GLASS = hex("#9fd6f0"), OLIVE = hex("#5a6b2e"), ORANGE = hex("#e8742a");
const PAL: V3[] = [[0, 0, 0], BLUE, YELLOW, RED, DK, GREY, WHITE, GREEN, GLASS, OLIVE, ORANGE];

const addStud = (m: MB, x: number, y: number, z: number, c: V3) => {
  const r = PITCH * 0.31, Hh = LH * 0.2, seg = 10;
  m.col = c;
  const base = m.p.length / 3;
  for (let j = 0; j <= seg; j++) { const a = (j / seg) * 6.2832, cx = Math.cos(a), sz = Math.sin(a); m.v(x + cx * r, y, z + sz * r, cx, 0, sz, 0, 0); m.v(x + cx * r, y + Hh, z + sz * r, cx, 0, sz, 0, 0); }
  for (let j = 0; j < seg; j++) m.quad(base + j * 2, base + j * 2 + 1, base + j * 2 + 3, base + j * 2 + 2);
  const cen = m.v(x, y + Hh, z, 0, 1, 0, 0, 0), first = m.p.length / 3;
  for (let j = 0; j <= seg; j++) { const a = (j / seg) * 6.2832; m.v(x + Math.cos(a) * r, y + Hh, z + Math.sin(a) * r, 0, 1, 0, 0, 0); }
  for (let j = 0; j < seg; j++) m.tri(cen, first + j, first + j + 1);
};
const voxelize = (fill: Fill, b: [number, number, number, number, number, number], study = true, lh = LH) => {
  const [X0, X1, Y0, Y1, Z0, Z1] = b;
  const nx = Math.ceil((X1 - X0) / PITCH), ny = Math.ceil((Y1 - Y0) / lh), nz = Math.ceil((Z1 - Z0) / PITCH);
  const grid = new Uint8Array(nx * ny * nz);
  const at = (i: number, j: number, k: number) => (i < 0 || j < 0 || k < 0 || i >= nx || j >= ny || k >= nz ? 0 : grid[k * nx * ny + j * nx + i]);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) grid[k * nx * ny + j * nx + i] = fill(X0 + (i + 0.5) * PITCH, Y0 + (j + 0.5) * lh, Z0 + (k + 0.5) * PITCH);
  const m = new MB();
  const G = 0.8;
  for (let k = 0; k < nz; k++)
    for (let j = 0; j < ny; j++) {
      let i = 0;
      while (i < nx) {
        const c = at(i, j, k);
        if (!c) { i++; continue; }
        const max = 2 + ((j + k) % 3);
        let run = 1;
        while (run < max && at(i + run, j, k) === c) run++;
        const x0 = X0 + i * PITCH + G, x1 = X0 + (i + run) * PITCH - G, y0 = Y0 + j * lh, y1 = Y0 + (j + 1) * lh - G, z0 = Z0 + k * PITCH + G, z1 = Z0 + (k + 1) * PITCH - G;
        const col = PAL[c];
        const face = (o: V3, a: V3, b2: V3, n: V3) => {
          m.col = col;
          const v0 = m.v(o[0], o[1], o[2], n[0], n[1], n[2], 0, 0), v1 = m.v(o[0] + a[0], o[1] + a[1], o[2] + a[2], n[0], n[1], n[2], 0, 0);
          const v2 = m.v(o[0] + a[0] + b2[0], o[1] + a[1] + b2[1], o[2] + a[2] + b2[2], n[0], n[1], n[2], 0, 0), v3 = m.v(o[0] + b2[0], o[1] + b2[1], o[2] + b2[2], n[0], n[1], n[2], 0, 0);
          m.quad(v0, v1, v2, v3);
        };
        const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
        let frontOpen = false, backOpen = false, topOpen = false;
        for (let r = 0; r < run; r++) { if (!at(i + r, j, k + 1)) frontOpen = true; if (!at(i + r, j, k - 1)) backOpen = true; if (!at(i + r, j + 1, k)) topOpen = true; }
        if (frontOpen) face([x0, y0, z1], [dx, 0, 0], [0, dy, 0], [0, 0, 1]);
        if (backOpen) face([x1, y0, z0], [-dx, 0, 0], [0, dy, 0], [0, 0, -1]);
        if (!at(i + run, j, k)) face([x1, y0, z1], [0, 0, -dz], [0, dy, 0], [1, 0, 0]);
        if (!at(i - 1, j, k)) face([x0, y0, z0], [0, 0, dz], [0, dy, 0], [-1, 0, 0]);
        if (topOpen) face([x0, y1, z1], [dx, 0, 0], [0, 0, -dz], [0, 1, 0]);
        face([x0, y0, z0], [dx, 0, 0], [0, 0, dz], [0, -1, 0]);
        if (study) for (let r = 0; r < run; r++) if (!at(i + r, j + 1, k)) addStud(m, X0 + (i + r + 0.5) * PITCH, y1, Z0 + (k + 0.5) * PITCH, col);
        i += run;
      }
    }
  return m.build();
};

/* ---------- models ---------- */
// baseplate with a grey road band along x
const ground = () => once("b39-ground", () => voxelize((x, y, z) => (Math.abs(z - 40) < 150 ? 5 : 7), [-900, 900, -LH * 0.34, 0, -700, 500], true, LH * 0.34));
// road stripes (white plates)
const stripes = () => once("b39-stripes", () => voxelize((x, y, z) => (Math.abs(z - 40) < 13 && ((Math.floor((x + 900) / 96) % 2) === 0) ? 6 : 0), [-900, 900, 0, LH * 0.34, -700, 500], false, LH * 0.34));
// car: about 18 × 8 studs, body red, windows glass, wheels dark
const carFill: Fill = (x, y, z) => {
  const ax = Math.abs(x), az = Math.abs(z);
  // wheels: discs in x–y at the four corners
  for (const wx of [-150, 150]) if (Math.hypot(x - wx, y - 40) < 42 && az > 70 && az < 110) return 4;
  if (az > 96) return 0;
  if (y < 40) return 0;
  if (y < 40 + LH * 2 && ax < 220) return ax > 200 ? 6 : 3; // chassis (bumpers white)
  if (y < 40 + LH * 4 && ax < 130 - (y - 40 - LH * 2) * 0.6) return az > 80 || ax > 100 ? 8 : 3; // cabin with windows
  if (y < 40 + LH * 4.6 && ax < 96 - (y - 40 - LH * 4) * 0.5 && az < 84) return 3;
  return 0;
};
const carMesh = () => once("b39-car", () => voxelize(carFill, [-240, 240, 0, 40 + LH * 5, -120, 120]));
// minifig parts (origin at hips): legs, torso, head with stud; arms separately
const legsFill: Fill = (x, y, z) => (Math.abs(z) < 24 && Math.abs(x) < 48 && y < 0 && y > -LH * 4 && !(Math.abs(x) < 6) ? 9 : 0);
const torsoFill: Fill = (x, y, z) => {
  if (Math.abs(z) > 24) return 0;
  if (y >= 0 && y < LH * 4 && Math.abs(x) < 56 - y * 0.12) return y < LH * 0.6 ? 4 : 9;
  if (y >= LH * 4 && y < LH * 4.5 && Math.abs(x) < 20) return 2;
  if (y >= LH * 4.5 && y < LH * 7 && Math.abs(x) < 36 && Math.hypot(x, z) < 40) return 2;
  return 0;
};
const armFill: Fill = (x, y, z) => (Math.abs(x) < 14 && Math.abs(z) < 14 && y < 0 && y > -LH * 3.4 ? (y < -LH * 3 ? 2 : 9) : 0);
const legs = () => once("b39-legs", () => voxelize(legsFill, [-60, 60, -LH * 4, 0, -36, 36]));
const torso = () => once("b39-torso", () => voxelize(torsoFill, [-60, 60, 0, LH * 7, -36, 36]));
const arm = () => once("b39-arm", () => voxelize(armFill, [-24, 24, -LH * 3.5, 0, -24, 24]));
// a small "normal" figure watching (blue/orange) for scale
const RX = (deg: number): M34 => { const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0]; };

const L58 = norm([-0.5, 0.74, 0.46]);
const sh39 = () => once("b39-sh", () => new Shadow(1000, L58, [0, 200, 0], 900));
const dome39 = () => once("b39-dm", () => [[0, 1, 0], [0.7, 0.7, 0.2], [-0.7, 0.7, 0.2]].map((d) => new Shadow(384, norm(d as V3), [0, 200, 0], 900)));

export type BrickState = { lift: number; squat: number; yaw: number; elev: number; dist: number; shake: number; armUp: number };
export const drawBricks = (st: BrickState, t: Target, ctx: CanvasRenderingContext2D) => {
  const { w, h, ss, fb, g } = t;
  const cam = lookCam(w, h, ss, [0, 170 + st.lift * 160, 80], st.elev, st.yaw, st.dist, 1, false, st.shake, 0);
  const hipY = LH * 4 - st.squat * LH * 1.2;
  const figX = 0, figZ = 150; // stands on the near side of the car, facing the camera
  const carY = st.lift * 330;
  const fig = mul(T(figX, hipY, figZ), RX(0));
  // arms: rotate up from hanging (0) to overhead (170) about the shoulder (x axis rotation lifts forward/up in -z)
  const armA = -st.armUp * 165;
  const items = [
    { mesh: once("b39-wall", () => plane(-3000, -2200, 3000, 2200)), m: mul(T(0, 700, -760), [1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0]), mat: 1, noCast: true },
    { mesh: ground(), mat: 0 },
    { mesh: stripes(), mat: 0 },
    { mesh: carMesh(), m: mul(T(0, carY, mix(-10, 150, st.lift)), RZ(Math.sin(st.lift * Math.PI) * 2)), mat: 0 },
    { mesh: legs(), m: mul(T(figX, hipY, figZ), [1, 0, 0, 0, 0, 1 - st.squat * 0.3, 0, 0, 0, 0, 1, 0]), mat: 0 },
    { mesh: torso(), m: fig, mat: 0 },
    { mesh: arm(), m: mul(T(figX - 64, hipY + LH * 3.6, figZ), RX(armA)), mat: 0 },
    { mesh: arm(), m: mul(T(figX + 64, hipY + LH * 3.6, figZ), RX(armA)), mat: 0 },
  ];
  const { id, tri, nx, ny, nz, px, py, pz } = g;
  rasterize(g, cam, items as any);
  const sm = sh39(); sm.render(items as any);
  const domes = dome39(); domes.forEach((d) => d.render(items as any));
  for (let yy = 0; yy < h; yy++)
    for (let xx = 0; xx < w; xx++) {
      const i = yy * w + xx, q = i * 3, idv = id[i];
      if (!idv) { fb[q] = 0.3; fb[q + 1] = 0.5; fb[q + 2] = 0.8; continue; }
      const it = items[idv - 1];
      const X = px[i], Y = py[i], Z = pz[i];
      if (it.mat === 1) {
        const bh = LH * 2, bw = PITCH * 4, row = Math.floor(Y / bh), off = ((row % 2) + 2) % 2 ? bw / 2 : 0;
        const sx = ((X + off) % bw + bw) % bw, sy = ((Y % bh) + bh) % bh;
        const seam = sx < 1.5 || sy < 1.5 ? 0.42 : 1, edge = sy > bh - 4 ? 1.12 : 1;
        const col = Math.floor((X + off) / bw), jr = ((col * 31 + row * 7) * 0.618) % 1;
        const B = jr < 0.5 ? hex("#cfe0ef") : jr < 0.8 ? hex("#bcd2e6") : hex("#e2edf6");
        const fall = 0.42 + 0.44 * Math.exp(-(X * X + (Y - 400) * (Y - 400)) / 720000);
        fb[q] = B[0] * seam * edge * fall; fb[q + 1] = B[1] * seam * edge * fall; fb[q + 2] = B[2] * seam * edge * fall;
        continue;
      }
      let Nx = nx[i], Ny = ny[i], Nz = nz[i];
      const il = 1 / (Math.hypot(Nx, Ny, Nz) || 1); Nx *= il; Ny *= il; Nz *= il;
      const col = it.mesh.col as Float32Array, tr = tri[i] * 3;
      const r0 = col[tr], g0 = col[tr + 1], b0 = col[tr + 2];
      const lit = sm.soft(X + Nx * 3, Y + Ny * 3, Z + Nz * 3, 4, 5, ign(xx, yy));
      const NL = Math.max(0, Nx * L58[0] + Ny * L58[1] + Nz * L58[2]);
      let occ = 0; for (const d of domes) occ += d.hard(X + Nx * 4, Y + Ny * 4, Z + Nz * 4, 5); occ /= domes.length;
      let Vx = cam.ex - X, Vy = cam.ey - Y, Vz = cam.ez - Z; const vl = 1 / Math.hypot(Vx, Vy, Vz); Vx *= vl; Vy *= vl; Vz *= vl;
      const NV = clamp01(Nx * Vx + Ny * Vy + Nz * Vz), NdV = Nx * Vx + Ny * Vy + Nz * Vz;
      const Rx = 2 * NdV * Nx - Vx, Ry = 2 * NdV * Ny - Vy, Rz = 2 * NdV * Nz - Vz;
      const refl = sstep(0.8, 0.95, Rx * L58[0] + Ry * L58[1] + Rz * L58[2]), strip = sstep(0.75, 0.9, Ry) * 0.4;
      const fr = 0.05 + 0.6 * Math.pow(1 - NV, 4);
      const dif = 1.55 * NL * lit + (0.3 + 0.32 * Ny) * mix(0.3, 1, occ);
      const sp = (refl * 1.9 + strip) * fr * 2.4 * mix(0.3, 1, lit);
      fb[q] = r0 * dif + sp; fb[q + 1] = g0 * dif + sp; fb[q + 2] = b0 * dif + sp;
    }
  present(ctx, t, { exposure: 1, tone: "aces", sat: 1.1, vignette: 0.28 });
};
