// Ep.32 S4/S5 helpers: a levitating lidar car (S4 ending) and the S5 structure motion + dust.
import { LObj } from "./lidar";
import { M34, RZ, T, V3, rnd } from "./mesh";
import { WHEELS, carMesh, chain, wheelM } from "./models";
import { held } from "../../components/tk";

const CAR = () => carMesh();
// The car as held (gold) objects: body plus four slowly turning wheels.
export const carObjs = (base: M34, spin: number, x: Partial<LObj> = {}): LObj[] => [
  held("car-body", () => CAR().body, base, 0.012, x),
  ...WHEELS.map((w, i) => held(`car-wheel${i}`, () => CAR().wheel, wheelM(base, w, spin + i * 23), 0.02, x)),
];

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const r01 = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
const sm = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const PAD: V3 = [5600, 0, -900];
export const PAD_TOP = 160;
export const STRUCT_MID = 2150;

// S5 structure motion. Phases: rise → hold → unstable/tilt → fall with a sideways redirect → land on pad → settle.
export const structAt = (f: number, c: { up0: number; up1: number; wob: number; tilt0: number; fall0: number; land: number }) => {
  const rise = sm(r01(f, c.up0, c.up1));
  let x = 0, z = 0, y = 1900 * rise + Math.sin(f * 0.05) * 30 * rise;
  const chaos = sm(r01(f, c.wob, c.wob + 50));
  let tilt = 13 * sm(r01(f, c.tilt0, c.fall0)) + Math.sin(f * 0.37) * 3.5 * chaos;
  const u = r01(f, c.fall0, c.land);
  if (f >= c.fall0) {
    // momentum carries it down; the push redirects it sideways onto the pad (eases in horizontally, accelerates down)
    const ux = sm(u * 1.15);
    x = lerp(0, PAD[0], ux);
    z = lerp(0, PAD[2], ux);
    y = lerp(1900, PAD_TOP, u * u) + 350 * Math.sin(Math.PI * u) * (1 - u);
    tilt = lerp(13, -7, sm(u)) * (1 - r01(f, c.land - 6, c.land));
  }
  let bounce = 0;
  if (f >= c.land) {
    const t = f - c.land;
    bounce = Math.abs(Math.sin(t * 0.45)) * 90 * Math.exp(-t * 0.12);
    tilt = Math.sin(t * 0.5) * 2.5 * Math.exp(-t * 0.1);
    x = PAD[0]; z = PAD[2]; y = PAD_TOP + bounce;
  }
  const shake = 30 + 280 * chaos * (f < c.land ? 1 : Math.exp(-(f - c.land) * 0.08));
  const m = chain(T(x, y + STRUCT_MID, z), RZ(tilt), T(0, -STRUCT_MID, 0));
  return { m, pos: [x, y, z] as V3, tilt, chaos: f < c.land ? chaos : chaos * Math.exp(-(f - c.land) * 0.06), shake, u, rise };
};

// Dust thrown out from the landing: points along ballistic arcs, as extra lidar returns.
export const dust = (plot: (X: number, Y: number, Z: number, r: number, g: number, b: number, s: number) => void, t: number) => {
  if (t <= 0 || t > 110) return;
  const fade = Math.exp(-t * 0.03);
  for (let i = 0; i < 2600; i++) {
    const a = rnd(i, 61) * 6.283, sp = 40 + rnd(i, 62) * 110, up = 20 + rnd(i, 63) * 70;
    const r = 2900 + rnd(i, 64) * 500 + sp * t;
    const X = PAD[0] + Math.cos(a) * r * 0.9, Z = PAD[2] + Math.sin(a) * r * 0.55;
    const Y = Math.max(20, PAD_TOP + up * t - 1.6 * t * t * 0.5);
    const k = fade * (0.6 + rnd(i, 65) * 0.6);
    plot(X, Y, Z, 1.2 * k, 0.9 * k, 0.45 * k, 1.2);
  }
};
