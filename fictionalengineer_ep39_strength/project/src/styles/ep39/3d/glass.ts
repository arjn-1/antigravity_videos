// Style 59 — GLASS PRODUCT, extended from the repository's draw59 (src/styles/3d/glass.ts).
// Same technique: an opaque pass into a G-buffer, the glass shells rasterised twice (nearest and farthest
// surface) to get thickness, every glass pixel refracts the opaque image behind it (sampleRGB with a bend that
// grows toward grazing angles and with thickness), Schlick fresnel reflections of the repo's three-softbox
// environment, thickness-tinted transmission, a cool rim, then bloom and ACES via present().
// What is new: arbitrary opaque contents with their own colours/emission (rooms, people, engines, caves),
// any number of glass shells, a per-shot camera and background, a "solidity" control (0 = clear glass,
// 1 = frosted, nearly opaque) for walls that turn transparent, and a vertical frame.
import {
  GBuf, Item, Target, V3, bloom, clamp01, lookCam, mix, norm, once, present, rasterize, sampleRGB, sstep,
} from "./mesh";

const KB = norm([-0.75, 0.35, 0.55]), KR = norm([0.86, 0.12, 0.45]), KT = norm([0.1, 0.92, 0.3]);

export type Solid = Item & { col: V3; emit?: number; pulse?: number };
export type GlassShot = {
  key: string;
  cam: { target: V3; elev: number; yaw: number; dist: number; scale: number; shiftX?: number; shiftY?: number };
  solids: Solid[]; // what is inside / behind the glass
  glass: Item[]; // the transparent shells (twoSide is set automatically)
  solidity?: number; // 0 clear … 1 frosted opaque (wall before the reveal)
  frostCol?: V3; // colour of the frosted surface
  bg?: (u: number, v: number, o: number[]) => void; // background radiance at screen uv
  thickNorm?: number; // thickness (world units) that counts as "thick" (repo: 340)
  exposure?: number;
  bloomT?: number; bloomK?: number;
  vignette?: number;
  rimK?: number; // strength of the cool grazing-angle rim (repo = 1)
  envK?: number; // strength of the softbox reflections (repo = 1); lower for big flat panes that would glare
};

export const drawGlass = (f: number, t: Target, ctx: CanvasRenderingContext2D, s: GlassShot) => {
  const { w, h, ss, fb, g } = t;
  const c = s.cam;
  const cam = lookCam(w, h, ss, c.target, c.elev, c.yaw, c.dist, c.scale, false, c.shiftX ?? 0, c.shiftY ?? 0);
  const g2 = once(`g59a-${w}`, () => new GBuf(w, h)), g3 = once(`g59b-${w}`, () => new GBuf(w, h));
  rasterize(g, cam, s.solids);
  const glass: Item[] = s.glass.map((it) => ({ ...it, twoSide: true }));
  rasterize(g2, cam, glass);
  rasterize(g3, cam, glass, true);
  const { id, nx, ny, nz, px, py, pz, back, z: zb } = g;
  let er = 0, eg = 0, eb = 0;
  // The repo's environment: a key softbox, a side strip and a top light.
  const env = (x: number, y2: number, z: number) => {
    const key = sstep(0.74, 0.86, x * KB[0] + y2 * KB[1] + z * KB[2]);
    const side = sstep(0.82, 0.91, x * KR[0] + y2 * KR[1] + z * KR[2]);
    const top = sstep(0.84, 0.94, x * KT[0] + y2 * KT[1] + z * KT[2]);
    const amb = 0.012 + 0.07 * Math.max(0, y2);
    er = amb + key * 7 + side * 2 + top * 4.5;
    eg = amb + key * 7.4 + side * 3.2 + top * 5;
    eb = amb + key * 8.2 + side * 5.5 + top * 6;
  };
  const bgc = [0, 0, 0];
  for (let yy = 0; yy < h; yy++)
    for (let xx = 0; xx < w; xx++) {
      const i = yy * w + xx, q = i * 3, idv = id[i];
      if (!idv) {
        if (s.bg) s.bg(xx / w, yy / h, bgc);
        else {
          const X = (xx - w / 2) / w, Yc = yy / h - 0.46;
          const halo = 0.2 * Math.exp(-(X * X * 7 + Yc * Yc * 5));
          bgc[0] = 0.012 + halo * 0.35; bgc[1] = 0.016 + halo * 0.42; bgc[2] = 0.03 + halo * 0.72;
        }
        fb[q] = bgc[0]; fb[q + 1] = bgc[1]; fb[q + 2] = bgc[2];
        continue;
      }
      const it = s.solids[idv - 1];
      let Nx = nx[i], Ny = ny[i], Nz = nz[i];
      const il = 1 / (Math.hypot(Nx, Ny, Nz) || 1);
      Nx *= il; Ny *= il; Nz *= il;
      if (back[i]) { Nx = -Nx; Ny = -Ny; Nz = -Nz; }
      let Vx = cam.ex - px[i], Vy = cam.ey - py[i], Vz = cam.ez - pz[i];
      const vl = 1 / Math.hypot(Vx, Vy, Vz);
      Vx *= vl; Vy *= vl; Vz *= vl;
      const NV = clamp01(Nx * Vx + Ny * Vy + Nz * Vz);
      const lam = Math.max(0, Nx * KB[0] + Ny * KB[1] + Nz * KB[2]) * 0.7 + Math.max(0, Ny) * 0.3 + 0.12;
      const e = (it.emit ?? 0) * (it.pulse ?? 1);
      const rim = Math.pow(1 - NV, 3) * 0.6;
      fb[q] = it.col[0] * (lam + e) + rim * it.col[0];
      fb[q + 1] = it.col[1] * (lam + e) + rim * it.col[1];
      fb[q + 2] = it.col[2] * (lam + e) + rim * it.col[2];
    }
  const bgCopy = once(`bg59-${w}`, () => new Float32Array(w * h * 3));
  bgCopy.set(fb);
  const s3 = [0, 0, 0];
  const solid = clamp01(s.solidity ?? 0);
  const fc = s.frostCol ?? [0.55, 0.6, 0.68];
  const tn = s.thickNorm ?? 340;
  const ek = s.envK ?? 1, rk = s.rimK ?? 1;
  const { id: id2, nx: nx2, ny: ny2, nz: nz2, z: z2, px: px2, py: py2, pz: pz2 } = g2;
  const { nx: bnx, ny: bny, nz: bnz, z: zBack } = g3;
  for (let yy = 0; yy < h; yy++)
    for (let xx = 0; xx < w; xx++) {
      const i = yy * w + xx;
      if (!id2[i] || (id[i] && z2[i] > zb[i])) continue;
      let Nx = nx2[i], Ny = ny2[i], Nz = nz2[i];
      const il = 1 / (Math.hypot(Nx, Ny, Nz) || 1);
      Nx *= il; Ny *= il; Nz *= il;
      let Vx = cam.ex - px2[i], Vy = cam.ey - py2[i], Vz = cam.ez - pz2[i];
      const vl = 1 / Math.hypot(Vx, Vy, Vz);
      Vx *= vl; Vy *= vl; Vz *= vl;
      let NV = Nx * Vx + Ny * Vy + Nz * Vz;
      if (NV < 0) { Nx = -Nx; Ny = -Ny; Nz = -Nz; NV = -NV; }
      NV = clamp01(NV);
      const thick = clamp01((zBack[i] - z2[i]) / tn);
      const bend = 42 * ss * (1 - NV) + 12 * ss * thick;
      sampleRGB(bgCopy, w, h, xx - Nx * bend, yy + Ny * bend, s3);
      const fr = 0.04 + 0.96 * Math.pow(1 - NV, 4.2);
      env(2 * NV * Nx - Vx, 2 * NV * Ny - Vy, 2 * NV * Nz - Vz);
      const rx = er * fr, rg = eg * fr, rb = eb * fr;
      let Bx = bnx[i], By = bny[i], Bz = bnz[i];
      const bl = 1 / (Math.hypot(Bx, By, Bz) || 1);
      Bx *= bl; By *= bl; Bz *= bl;
      const bd = 2 * (Bx * Vx + By * Vy + Bz * Vz);
      env(bd * Bx - Vx, bd * By - Vy, bd * Bz - Vz);
      const rim = Math.pow(1 - NV, 2.4);
      const tr = Math.exp(-thick * 0.55), tg = Math.exp(-thick * 0.38), tb = Math.exp(-thick * 0.2);
      const q = i * 3;
      const inner = 0.09 * (1 - fr);
      // frosted (solid wall) → clear glass: the transmitted image fades in as solidity falls
      const lamF = 0.25 + 0.75 * Math.max(0, Nx * KB[0] + Ny * KB[1] + Nz * KB[2]);
      const tR = mix(s3[0] * tr, fc[0] * lamF, solid), tG = mix(s3[1] * tg, fc[1] * lamF, solid), tB = mix(s3[2] * tb, fc[2] * lamF, solid);
      fb[q] = tR * (1 - fr) + (rx + er * inner) * ek + rim * 0.5 * rk;
      fb[q + 1] = tG * (1 - fr) + (rg + eg * inner) * ek + rim * 0.68 * rk;
      fb[q + 2] = tB * (1 - fr) + (rb + eb * inner) * ek + rim * 1.0 * rk;
    }
  bloom(t, s.bloomT ?? 2.4, s.bloomK ?? 0.4, 16);
  present(ctx, t, { exposure: s.exposure ?? 1, tone: "aces", vignette: s.vignette ?? 0.28, sat: 1.12 });
};
