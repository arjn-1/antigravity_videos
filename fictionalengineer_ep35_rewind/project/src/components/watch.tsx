// Noah's watch in Style 29 Engraving: a tone picture (case, bezel, dark dial, markers, hands, crown, lugs, strap and
// optional clockwork gears behind) is painted on canvas and cut into gold engraved lines on black by the repo's
// tone→line method; each part is cut along its own form (concentric on the dial, radial on the bezel, along the
// teeth on the gears, across the strap). SVG adds the guilloché rosette, the glow and the time label.
import React from "react";
import { EN_BG, GOLD, OneLine, OneLineDefs, Raster, engrave, gray, layer, lerp, regionId, rosette, spiralPts } from "../styles/ep35/kit";

export type WatchProps = {
  f: number; cx?: number; cy?: number; R?: number;
  h: number; m: number; s?: number; // time shown by the hands
  glow?: number; gears?: number; gearRot?: number; label?: string; labelK?: number;
  trail?: number; // the gold one-line trail running backwards around the dial (0..1)
  bg?: boolean; reflect?: React.ReactNode; // something reflected in the glass
};

const paintWatch = (T: CanvasRenderingContext2D, I: CanvasRenderingContext2D, p: Required<Pick<WatchProps, "cx" | "cy" | "R" | "h" | "m">> & { s: number; gears: number; gearRot: number }) => {
  const { cx, cy, R } = p;
  // background vignette tone
  const bg = T.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 3.2);
  bg.addColorStop(0, gray(0.7)); bg.addColorStop(1, gray(0.94));
  T.fillStyle = bg; T.fillRect(0, 0, T.canvas.width, T.canvas.height);
  // gears behind the watch
  if (p.gears > 0) {
    const gs: [number, number, number, number, number][] = [[cx - R * 1.35, cy - R * 1.1, R * 0.8, 18, 1], [cx + R * 1.3, cy - R * 0.9, R * 0.62, 14, -1.3], [cx + R * 1.15, cy + R * 1.35, R * 0.9, 20, 0.8], [cx - R * 1.2, cy + R * 1.25, R * 0.55, 12, -1.6]];
    gs.forEach(([gx, gy, gr, teeth, sp], k) => {
      const rot = p.gearRot * sp;
      T.save(); T.translate(gx, gy); T.rotate(rot);
      const path = new Path2D();
      const n = teeth * 4;
      for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, q = i % 4, rr = q === 1 || q === 2 ? gr : gr * 0.86; if (i) path.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else path.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      path.closePath();
      const gg = T.createLinearGradient(-gr, -gr, gr, gr);
      gg.addColorStop(0, gray(1 - 0.75 * p.gears)); gg.addColorStop(1, gray(1 - 0.3 * p.gears));
      T.fillStyle = gg; T.fill(path);
      T.fillStyle = gray(0.96); T.beginPath(); T.arc(0, 0, gr * 0.62, 0, Math.PI * 2); T.fill();
      T.fillStyle = gray(1 - 0.6 * p.gears);
      for (let s2 = 0; s2 < 5; s2++) { T.save(); T.rotate((s2 / 5) * Math.PI * 2); T.fillRect(-gr * 0.06, 0, gr * 0.12, gr * 0.62); T.restore(); }
      T.beginPath(); T.arc(0, 0, gr * 0.16, 0, Math.PI * 2); T.fill();
      T.restore();
      I.save(); I.translate(gx, gy); I.rotate(rot); I.fillStyle = regionId(3); I.fill(path); I.restore();
      void k;
    });
  }
  // strap (top and bottom)
  const sg = T.createLinearGradient(cx - R * 0.6, 0, cx + R * 0.6, 0);
  sg.addColorStop(0, gray(0.85)); sg.addColorStop(0.5, gray(0.62)); sg.addColorStop(1, gray(0.88));
  T.fillStyle = sg; T.fillRect(cx - R * 0.62, cy - R * 2.6, R * 1.24, R * 5.2);
  I.fillStyle = regionId(4); I.fillRect(cx - R * 0.62, cy - R * 2.6, R * 1.24, R * 5.2);
  // case + lugs
  const cg = T.createLinearGradient(cx - R * 1.2, cy - R * 1.2, cx + R * 1.2, cy + R * 1.2);
  cg.addColorStop(0, gray(0.05)); cg.addColorStop(0.45, gray(0.4)); cg.addColorStop(1, gray(0.8));
  T.fillStyle = cg;
  T.beginPath(); T.arc(cx, cy, R * 1.22, 0, Math.PI * 2); T.fill();
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { T.fillRect(cx + sx * R * 0.5 - R * 0.14, cy + sy * R * 1.05 - (sy < 0 ? R * 0.35 : 0), R * 0.28, R * 0.35); });
  T.fillRect(cx + R * 1.18, cy - R * 0.12, R * 0.2, R * 0.24); // crown
  I.fillStyle = regionId(1); I.beginPath(); I.arc(cx, cy, R * 1.22, 0, Math.PI * 2); I.fill();
  // bezel ring
  T.strokeStyle = gray(0.92); T.lineWidth = R * 0.06; T.beginPath(); T.arc(cx, cy, R * 1.05, 0, Math.PI * 2); T.stroke();
  // the dark circular dial
  const dg = T.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
  dg.addColorStop(0, gray(0.72)); dg.addColorStop(1, gray(0.93));
  T.fillStyle = dg; T.beginPath(); T.arc(cx, cy, R, 0, Math.PI * 2); T.fill();
  I.fillStyle = regionId(2); I.beginPath(); I.arc(cx, cy, R, 0, Math.PI * 2); I.fill();
  // markers (light = bright gold lines left off)
  for (let k = 0; k < 60; k++) {
    const a = (k / 60) * Math.PI * 2, big = k % 5 === 0;
    T.strokeStyle = gray(big ? 0 : 0.35); T.lineWidth = big ? R * 0.05 : R * 0.015;
    T.beginPath(); T.moveTo(cx + Math.sin(a) * R * (big ? 0.78 : 0.88), cy - Math.cos(a) * R * (big ? 0.78 : 0.88)); T.lineTo(cx + Math.sin(a) * R * 0.95, cy - Math.cos(a) * R * 0.95); T.stroke();
  }
  // hands
  const hand = (ang: number, len: number, w: number) => {
    T.save(); T.translate(cx, cy); T.rotate(ang);
    T.fillStyle = gray(0.0); T.beginPath(); T.moveTo(-w, R * 0.12); T.lineTo(0, -len); T.lineTo(w, R * 0.12); T.closePath(); T.fill();
    T.restore();
  };
  const hA = ((p.h % 12) + p.m / 60) / 12 * Math.PI * 2, mA = (p.m + p.s / 60) / 60 * Math.PI * 2, sA = p.s / 60 * Math.PI * 2;
  hand(hA, R * 0.5, R * 0.06); hand(mA, R * 0.78, R * 0.04); hand(sA, R * 0.86, R * 0.012);
  T.fillStyle = gray(0); T.beginPath(); T.arc(cx, cy, R * 0.07, 0, Math.PI * 2); T.fill();
};

export const EngravedWatch: React.FC<WatchProps> = (w) => {
  const cx = w.cx ?? 540, cy = w.cy ?? 900, R = w.R ?? 300;
  const s = w.s ?? 0;
  const glow = w.glow ?? 0;
  const ros = rosette(cx, cy, R * 0.55, R * 0.12, 12, 10, w.f * 0.004);
  return (
    <>
      {w.bg !== false ? <div style={{ position: "absolute", inset: 0, background: EN_BG }} /> : null}
      <Raster frame={w.f} paint={(out) => {
        const L = layer("en-out", out.canvas.width, out.canvas.height);
        engrave(L, (T, I) => paintWatch(T, I, { cx, cy, R, h: w.h, m: w.m, s, gears: w.gears ?? 0, gearRot: w.gearRot ?? 0 }), {
          1: (x, y) => { const a = Math.atan2(y - cy, x - cx); return [a * R * 0.9, Math.hypot(x - cx, y - cy)]; },
          2: (x, y) => { const r = Math.hypot(x - cx, y - cy); return [r, Math.atan2(y - cy, x - cx) * 40]; },
          3: (x, y) => [x * 0.7 + y * 0.7, x - y],
          4: (x, y) => [y + 2 * Math.sin(x * 0.05), x],
        }, { period: 6.2, invert: true });
        out.drawImage(L.canvas, 0, 0);
      }} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs><OneLineDefs /></defs>
        <path d={ros} fill="none" stroke="#e2ba62" strokeWidth={1} opacity={0.35} />
        {w.label ? (
          <g opacity={w.labelK ?? 1}>
            <rect x={cx - R * 0.36} y={cy + R * 0.28} width={R * 0.72} height={R * 0.2} rx={6} fill="#0c0a06" stroke="#e2ba62" strokeWidth={2} />
            <text x={cx} y={cy + R * 0.43} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={R * 0.13} fill="#ffd77a">{w.label}</text>
          </g>
        ) : null}
        {glow > 0 ? (
          <g style={{ mixBlendMode: "screen" }}>
            <circle cx={cx} cy={cy} r={R * 1.3} fill="none" stroke={GOLD} strokeWidth={R * 0.06} opacity={0.5 * glow} filter="url(#ol-glow)" />
            <circle cx={cx} cy={cy} r={R} fill="#ffcf5a" opacity={0.12 * glow} />
          </g>
        ) : null}
        {w.trail && w.trail > 0 ? (
          // the one-line trail: runs counter-clockwise (backwards) around the dial, then spirals inward
          <OneLine pts={spiralPts(cx, cy, R * 1.12, R * 0.3, -1.6, 360, -Math.PI / 2)} b={w.trail} w={R * 0.035} />
        ) : null}
        {w.reflect}
      </svg>
    </>
  );
};
export { lerp };
