// Catalog demos for the two FictionalEngineer custom styles (repo frame: 1080x1350, glView host).
//  90 · Creature Morph Cinematic — a figure re-forms into a golden eagle and back, ring by ring, no flash or dissolve.
//  91 · Wildlife Documentary Realism — a cheetah's rotary gallop on a low tracking camera, golden light, rim, haze.
import type { Target } from "../../3d/mesh";
import { LIGHTS, cheetah, eagle, human, morph, onGround, still, xform, drawShot, sm } from "./creature";

const backdrop = (ctx: CanvasRenderingContext2D, t: Target, stops: [number, string][]) => {
  ctx.save();
  ctx.globalCompositeOperation = "destination-over";
  const g = ctx.createLinearGradient(0, 0, 0, t.h);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g; ctx.fillRect(0, 0, t.w, t.h);
  ctx.restore();
};
export const draw90 = (f: number, t: Target, ctx: CanvasRenderingContext2D) => {
  const cyc = (f % 240) / 240;
  const k = sm((cyc < 0.5 ? cyc : 1 - cyc) * 2.4 - 0.1);
  const H0 = human({ armL: 8 + 70 * Math.min(1, k * 3), armR: 8 + 70 * Math.min(1, k * 3) });
  const E = onGround(xform(eagle({ spread: 1, glide: 1, legsDown: 1 }), 1.5));
  drawShot({ m: k <= 0 ? still(H0) : morph(H0, E, k), cam: { target: [0, 95, 0], elev: 8, yaw: -20 + cyc * 40, dist: 1500, scale: 2.4, shiftY: 60 }, light: LIGHTS.golden }, t, ctx);
  backdrop(ctx, t, [[0, "#3d5a86"], [0.55, "#e7a978"], [1, "#3a2c38"]]);
};
export const draw91 = (f: number, t: Target, ctx: CanvasRenderingContext2D) => {
  drawShot({ m: still(xform(cheetah({ ph: f * 0.48, run: 1 }), 1.15)), cam: { target: [20, 50, 0], elev: 2.5, yaw: 14, dist: 1500, scale: 3.0, shiftY: 120 }, light: LIGHTS.savanna }, t, ctx);
  backdrop(ctx, t, [[0, "#7fa6c8"], [0.55, "#f4dfb0"], [0.56, "#c9a866"], [1, "#8c6a36"]]);
};
