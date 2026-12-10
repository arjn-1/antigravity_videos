// Style 81 — MICROSCOPE, extended from the repository's Microscope (src/styles/screens/microscope.tsx).
// Same technique: a field painted on an offscreen canvas (a grain "plate" painted once and panned like a slide
// drifting on the stage, brightfield globules with a bright core / thin dark ring / soft halo, Brownian motion
// from hashed sines), shown through a round eyepiece: knurled ring, focus that racks in, a graticule ruler
// with no numbers, a radial field stop, and red/blue colour fringing on the lens edge.
// What is new: a blood-vessel specimen (pale tissue plate, a vessel channel, red cells that flow along it as
// biconcave discs, the odd white cell), a muscle-fibre specimen, and a lens placed anywhere in a 1080×1920 frame.
import React, { useLayoutEffect, useRef } from "react";

export const hash = (a: number, b = 0, c = 0) => {
  let x = Math.imul((a | 0) ^ 0x9e3779b9, 73856093) ^ Math.imul((b | 0) + 7, 19349663) ^ Math.imul((c | 0) + 3, 83492791);
  x = Math.imul(x ^ (x >>> 13), 1274126177);
  x = Math.imul(x ^ (x >>> 16), 2246822519);
  return ((x ^ (x >>> 11)) >>> 0) / 4294967296;
};
const off = (w: number, h: number) => {
  const el = document.createElement("canvas"); el.width = w; el.height = h;
  return { el, c: el.getContext("2d", { willReadFrequently: true }) as CanvasRenderingContext2D };
};
const FS = 1100;
let plate: ReturnType<typeof off> | null = null;
let field: ReturnType<typeof off> | null = null;

// Tissue seen up close: the repo's grain plate, recoloured to a pale brightfield pink.
const buildPlate = () => {
  const p = off(1600, 1600);
  const c = p.c;
  c.fillStyle = "#f1dcd6";
  c.fillRect(0, 0, 1600, 1600);
  c.filter = "blur(26px)";
  for (let i = 0; i < 46; i++) {
    const t = hash(i, 16);
    c.fillStyle = `rgba(${214 + t * 30},${160 + t * 40},${164 + t * 40},0.45)`;
    c.beginPath(); c.arc(hash(i, 17) * 1600, hash(i, 18) * 1600, 70 + hash(i, 19) * 130, 0, Math.PI * 2); c.fill();
  }
  c.filter = "none";
  for (let i = 0; i < 1400; i++) {
    const x = hash(i, 11) * 1600, y = hash(i, 12) * 1600, r = 5 + Math.pow(hash(i, 13), 2) * 18, n = 6;
    c.beginPath();
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + i, rr = r * (0.7 + hash(i, k, 14) * 0.6);
      const X = x + Math.cos(a) * rr, Y = y + Math.sin(a) * rr * 0.72;
      if (k === 0) c.moveTo(X, Y); else c.lineTo(X, Y);
    }
    c.closePath();
    const t = hash(i, 15);
    c.fillStyle = t > 0.72 ? "rgba(255,244,240,0.7)" : t > 0.4 ? "rgba(206,140,150,0.4)" : "rgba(150,86,110,0.3)";
    c.fill();
  }
  for (let i = 0; i < 2600; i++) {
    c.fillStyle = `rgba(120,60,90,${hash(i, 22) * 0.3})`;
    c.fillRect(hash(i, 23) * 1600, hash(i, 24) * 1600, 2 + hash(i, 25) * 3, 2 + hash(i, 26) * 3);
  }
  return p;
};

// A red blood cell: the repo's brightfield globule, made biconcave (pale centre, thick bright-dark rim).
export const redCell = (c: CanvasRenderingContext2D, x: number, y: number, r: number, tilt: number, rot: number) => {
  c.save();
  c.translate(x, y); c.rotate(rot); c.scale(1, Math.max(0.35, tilt));
  const g = c.createRadialGradient(-r * 0.2, -r * 0.25, r * 0.05, 0, 0, r);
  g.addColorStop(0, "rgba(255,206,196,0.9)");
  g.addColorStop(0.35, "rgba(236,120,112,0.85)");
  g.addColorStop(0.7, "rgba(196,52,58,0.92)");
  g.addColorStop(0.88, "rgba(110,20,30,0.85)");
  g.addColorStop(0.96, "rgba(255,200,190,0.55)");
  g.addColorStop(1, "rgba(255,200,190,0)");
  c.fillStyle = g;
  c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
  c.restore();
};
const whiteCell = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: number, seed: number) => {
  const g = c.createRadialGradient(x - r * 0.25, y - r * 0.3, r * 0.05, x, y, r);
  g.addColorStop(0, "rgba(255,250,246,0.95)"); g.addColorStop(0.75, "rgba(226,214,232,0.8)");
  g.addColorStop(0.9, "rgba(90,70,110,0.7)"); g.addColorStop(1, "rgba(240,230,250,0)");
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  for (let k = 0; k < 4; k++) {
    c.fillStyle = "rgba(120,80,150,0.55)";
    c.beginPath(); c.arc(x + Math.cos(k * 1.7 + seed + f * 0.02) * r * 0.35, y + Math.sin(k * 2.1 + seed) * r * 0.3, r * 0.22, 0, Math.PI * 2); c.fill();
  }
};

export type Specimen = "blood" | "muscle";
const paintBlood = (c: CanvasRenderingContext2D, f: number, flow: number) => {
  const pan = { x: f * 0.6, y: Math.sin(f * 0.03) * 10 };
  if (!plate) plate = buildPlate();
  c.drawImage(plate.el, -220 - pan.x * 0.4, -220 - pan.y);
  // vessel channel, gently curving across the field
  const cy = (x: number) => FS / 2 + Math.sin(x * 0.004 + 0.6) * 90;
  const half = 230;
  c.save();
  c.beginPath();
  for (let x = -20; x <= FS + 20; x += 20) c.lineTo(x, cy(x) - half);
  for (let x = FS + 20; x >= -20; x -= 20) c.lineTo(x, cy(x) + half);
  c.closePath();
  c.fillStyle = "rgba(250,214,206,0.85)"; c.fill();
  c.clip();
  // plasma haze
  c.fillStyle = "rgba(255,180,170,0.18)"; c.fillRect(0, 0, FS, FS);
  // red cells stream: speed is fastest in the middle of the vessel (laminar)
  for (let i = 0; i < 170; i++) {
    const lane = (hash(i, 41) - 0.5) * 2;
    const v = (1 - lane * lane * 0.7) * 7 * flow + 1.2;
    const x = ((hash(i, 42) * (FS + 300) + f * v) % (FS + 300)) - 150;
    const y = cy(x) + lane * (half - 40) + Math.sin(f * 0.13 + i) * 4;
    redCell(c, x, y, 36 + hash(i, 43) * 10, 0.45 + 0.55 * Math.abs(Math.sin(f * 0.05 + i)), hash(i, 44) * 3 + f * 0.01 * (hash(i, 45) - 0.5));
  }
  for (let i = 0; i < 3; i++) {
    const x = ((hash(i, 51) * (FS + 300) + f * 2.4 * flow) % (FS + 300)) - 150;
    whiteCell(c, x, cy(x) + (hash(i, 52) - 0.5) * 260, 52, f, i);
  }
  c.restore();
  // vessel walls: the repo's meniscus treatment (dark band + bright line)
  for (const sgn of [-1, 1]) {
    c.beginPath();
    for (let x = -20; x <= FS + 20; x += 20) c.lineTo(x, cy(x) + sgn * half);
    c.lineWidth = 16; c.strokeStyle = "rgba(150,60,80,0.55)"; c.stroke();
    c.lineWidth = 3; c.strokeStyle = "rgba(255,240,236,0.95)"; c.stroke();
  }
};
const paintMuscle = (c: CanvasRenderingContext2D, f: number) => {
  if (!plate) plate = buildPlate();
  c.drawImage(plate.el, -220 - f * 0.3, -220);
  c.save(); c.translate(FS / 2, FS / 2); c.rotate(-0.35); c.translate(-FS, -FS);
  for (let k = 0; k < 14; k++) {
    const y = k * 150 + 20;
    c.fillStyle = "rgba(214,110,120,0.6)"; c.fillRect(0, y, FS * 2, 126);
    for (let x = 0; x < FS * 2; x += 22) {
      c.fillStyle = `rgba(130,40,60,${0.25 + 0.15 * Math.sin(x * 0.3 + f * 0.1)})`;
      c.fillRect(x + ((f * 0.8) % 22), y + 6, 9, 114);
    }
    c.strokeStyle = "rgba(255,236,232,0.8)"; c.lineWidth = 3; c.strokeRect(0, y, FS * 2, 126);
  }
  c.restore();
};

export const Eyepiece: React.FC<{
  f: number; specimen: Specimen; flow?: number; lx?: number; ly?: number; lr?: number; focus?: number; bg?: string; zoom?: number;
}> = ({ f, specimen, flow = 1, lx = 540, ly = 860, lr = 500, focus = 0, bg = "#050507", zoom = 1 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const c = el.getContext("2d", { willReadFrequently: true })!;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.filter = "none";
    if (!field) field = off(FS, FS);
    const fc = field.c;
    fc.setTransform(1, 0, 0, 1, 0, 0); fc.filter = "none"; fc.globalAlpha = 1;
    fc.fillStyle = "#f1dcd6"; fc.fillRect(0, 0, FS, FS);
    if (specimen === "blood") paintBlood(fc, f, flow); else paintMuscle(fc, f);
    // eyepiece body (repo)
    c.fillStyle = bg; c.fillRect(0, 0, 1080, 1920);
    const back = c.createRadialGradient(lx, ly, lr, lx, ly, lr + 300);
    back.addColorStop(0, "#1c1d22"); back.addColorStop(1, bg);
    c.fillStyle = back; c.fillRect(0, 0, 1080, 1920);
    for (let i = 0; i < 180; i++) {
      const a = (i / 180) * Math.PI * 2 + f * 0.0015;
      c.strokeStyle = i % 2 ? "#32343c" : "#101116"; c.lineWidth = 4;
      c.beginPath(); c.moveTo(lx + Math.cos(a) * (lr + 22), ly + Math.sin(a) * (lr + 22)); c.lineTo(lx + Math.cos(a) * (lr + 44), ly + Math.sin(a) * (lr + 44)); c.stroke();
    }
    c.save();
    c.beginPath(); c.arc(lx, ly, lr, 0, Math.PI * 2); c.clip();
    if (focus > 0.05) c.filter = `blur(${focus.toFixed(2)}px)`;
    const S = (2 * lr / FS) * 1.05 * zoom;
    c.drawImage(field.el, lx - (FS * S) / 2, ly - (FS * S) / 2, FS * S, FS * S);
    c.filter = "none";
    // graticule, a ruler with no numbers (repo)
    c.strokeStyle = "rgba(40,16,24,0.6)"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(lx - lr * 0.76, ly); c.lineTo(lx + lr * 0.76, ly); c.moveTo(lx, ly - lr * 0.76); c.lineTo(lx, ly + lr * 0.76); c.stroke();
    const step = lr * 0.0205;
    for (let i = -37; i <= 37; i++) {
      const hh = i % 10 === 0 ? 26 : i % 5 === 0 ? 17 : 9;
      c.beginPath(); c.moveTo(lx + i * step, ly - hh); c.lineTo(lx + i * step, ly + hh); c.stroke();
    }
    // field stop and lens falloff (repo)
    const vg = c.createRadialGradient(lx, ly, lr * 0.62, lx, ly, lr);
    vg.addColorStop(0, "rgba(10,6,4,0)"); vg.addColorStop(0.82, "rgba(10,6,4,0.32)"); vg.addColorStop(1, "rgba(10,6,4,0.96)");
    c.fillStyle = vg; c.fillRect(0, 0, 1080, 1920);
    c.restore();
    // colour fringing on the lens edge (repo)
    c.lineWidth = 3;
    c.strokeStyle = "rgba(255,80,60,0.5)"; c.beginPath(); c.arc(lx, ly, lr - 3, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = "rgba(70,150,255,0.5)"; c.beginPath(); c.arc(lx, ly, lr + 1, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = "#3f4048"; c.lineWidth = 6; c.beginPath(); c.arc(lx, ly, lr + 11, 0, Math.PI * 2); c.stroke();
  });
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }} data-f={f} />;
};
