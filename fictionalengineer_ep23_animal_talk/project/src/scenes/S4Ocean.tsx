// S4 — THE OCEAN HAS STORIES. Dive through the surface after a dolphin pod; clicks and whistles drawn as
// sound in the water; mother and calf; the pod turns together ("STAY TOGETHER." decoded — fictional);
// a curious dolphin approaches the diver (the protagonist).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { OceanDefs, Water, GodRays, Caustics, Bubbles, Snow, SurfaceBelow, Swimmer, Rocks, Kelp } from "../doc/ocean";
import { AnimalDefs, Decoded, Rumble } from "../doc/animals";
import { CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { clamp, ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";
import { Dolphin, Title, Caption } from "../doc/x_s45";

const DIVER = { ...CAST.listener, c: "#c8962e", c2: "#1c2834" };

/** Rapid echolocation clicks: tight short arcs firing forward from (x,y). */
const Clicks: React.FC<{ x: number; y: number; f: number; k: number; dir?: number }> = ({ x, y, f, k, dir = 0 }) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${dir})`} opacity={clamp(k)}>
      {Array.from({ length: 8 }).map((_, i) => {
        const u = ((f * 0.12 + i / 8) % 1), r = 20 + u * 380;
        return <path key={i} d={`M${r},-${r * 0.22} A${r},${r} 0 0 1 ${r},${r * 0.22}`} stroke="#dff8ff" strokeWidth={4} fill="none" opacity={0.9 * (1 - u)} />;
      })}
    </g>
  );
};

/** Whistle: a smooth travelling sine ribbon from a to b. */
const Whistle: React.FC<{ a: [number, number]; b: [number, number]; f: number; k: number; c?: string }> = ({ a, b, f, k, c = "#9ff0ff" }) => {
  if (k <= 0) return null;
  const n = 50, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  const reach = clamp(k * 1.3);
  let d = "";
  for (let i = 0; i <= n; i++) {
    const u = (i / n) * reach, amp = 22 * Math.sin(u * 18 - f * 0.35) * Math.sin(Math.min(1, u * 3) * Math.PI / 2);
    d += `${i ? "L" : "M"}${a[0] + dx * u + nx * amp},${a[1] + dy * u + ny * amp}`;
  }
  return (
    <g opacity={clamp(k * 2)}>
      <path d={d} stroke={c} strokeWidth={14} opacity={0.18} fill="none" strokeLinecap="round" />
      <path d={d} stroke={c} strokeWidth={4} opacity={0.95} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const S4Ocean: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cDol = wcue(8, 4, "S4");
  const cClick = wcue(8, 10, "S4");
  const cWhis = wcue(8, 12, "S4");
  const cImag = wcue(9, 0, "S4");
  const cWorld = wcue(9, 4, "S4");
  const t1 = cDol + 6, t2 = cClick - 4, t3 = cWhis + 34, t4 = cImag - 4, t5 = cWorld + 6;

  const depth = f < t1 ? lerp(0, 0.25, ramp(f, 0, t1)) : 0.3;
  let shot: React.ReactNode;
  if (f < t1) {
    // dive through the surface
    const u = eio(ramp(f, 0, t1));
    const surfY = lerp(1500, -260, u);
    shot = (
      <g>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#8fd8f0" />
        <rect x={-600} y={surfY} width={2300} height={3200} fill="url(#o-water)" />
        <SurfaceBelow f={f} y={surfY} />
        <GodRays f={f} k={0.8} />
        <Bubbles f={f} x={540} y={surfY + 200} n={40} spread={500} rise={900} size={1.4} seed={3} />
        {[0, 1, 2].map((i) => <Dolphin key={i} x={lerp(900, 300, u) + i * 170} y={surfY + 700 + i * 120} s={0.7 - i * 0.08} beat={f * 0.3 + i} pitch={-8} flip />)}
      </g>
    );
  } else if (f < t2) {
    // tracking the pod through sunlit blue
    const u = ramp(f, t1, t2);
    shot = (
      <g transform={cam(1.05, 540 + u * 60, 960)}>
        <Water /><GodRays f={f} k={0.7} /><Caustics f={f} k={0.1} />
        <Snow f={f} n={60} op={0.5} />
        {[[0, 0, 0.9], [220, 160, 0.75], [-200, 220, 0.8], [80, 420, 0.65], [-120, -260, 0.6]].map(([dx, dy, sc], i) => (
          <Dolphin key={i} x={760 - u * 420 + dx + Math.sin(f * 0.05 + i) * 10} y={820 + dy + Math.sin(f * 0.08 + i) * 16} s={sc} beat={f * 0.32 + i} pitch={-4 + Math.sin(f * 0.05 + i) * 4} flip />
        ))}
      </g>
    );
  } else if (f < t3) {
    // conversation: clicks from A, whistle A→B, B answers
    const u = ramp(f, t2, t3);
    const A: [number, number] = [330, 760], B: [number, number] = [760, 1080];
    shot = (
      <g transform={cam(lerp(1.0, 1.08, u), 540, 960)}>
        <Water /><GodRays f={f} k={0.5} /><Snow f={f} n={70} op={0.5} />
        <Dolphin x={A[0]} y={A[1] + Math.sin(f * 0.07) * 10} s={0.95} beat={f * 0.25} pitch={10} mouth={f > cClick && f < cClick + 14 ? 1 : 0} />
        <Dolphin x={B[0]} y={B[1] + Math.sin(f * 0.07 + 2) * 10} s={0.9} beat={f * 0.25 + 1} pitch={-6} flip />
        <Clicks x={A[0] + 270} y={A[1] + 50} f={f} k={ramp(f, cClick - 2, cClick + 2) * (1 - ramp(f, cWhis - 4, cWhis + 2))} dir={18} />
        <Whistle a={[A[0] + 280, A[1] + 30]} b={[B[0] - 270, B[1] - 20]} f={f} k={ramp(f, cWhis - 2, cWhis + 20) * (1 - ramp(f, t3 - 14, t3))} />
        <Whistle a={[B[0] - 270, B[1] + 20]} b={[A[0] + 280, A[1] + 60]} f={f} k={ramp(f, cWhis + 22, cWhis + 34)} c="#ffe3a0" />
        <Caption y={460} text="CLICKS" k={ramp(f, cClick, cClick + 6) * (1 - ramp(f, cWhis - 4, cWhis))} c="#dff8ff" />
        <Caption y={460} text="WHISTLES" k={ramp(f, cWhis, cWhis + 6)} c="#9ff0ff" />
      </g>
    );
  } else if (f < t4) {
    // mother + calf side by side, decoded "STAY TOGETHER."
    const u = ramp(f, t3, t4);
    const mx = lerp(820, 380, u), my = 900;
    shot = (
      <g transform={cam(1.0, 540, 960)}>
        <Water /><GodRays f={f} k={0.55} /><Caustics f={f} k={0.08} /><Snow f={f} n={70} op={0.5} />
        <Rumble x={mx - 40} y={my + 60} f={f} k={0.6} c="#9fe8ff" flat={0.9} maxR={700} />
        <Dolphin x={mx} y={my + Math.sin(f * 0.07) * 12} s={1.0} beat={f * 0.25} pitch={-3} flip />
        <Dolphin x={mx + 40} y={my + 190 + Math.sin(f * 0.07 + 0.5) * 12} s={0.55} beat={f * 0.36} pitch={-3} flip calf />
        <Decoded x={540} y={300} text="STAY TOGETHER." k={ramp(f, t3 + 8, t3 + 30)} ax={mx - 200} ay={my - 30} />
        <Caption y={1640} text="MOTHER & CALF" k={ramp(f, t3 + 4, t3 + 14)} />
      </g>
    );
  } else if (f < t5) {
    // the pod turns together, sound rippling through the water
    const u = ramp(f, t4, t5);
    const ang = lerp(200, 330, eio(u));
    shot = (
      <g transform={cam(lerp(1.15, 1.0, u), 540, 960)}>
        <Water /><GodRays f={f} k={0.55} /><Snow f={f} n={70} op={0.5} />
        <Rumble x={540} y={960} f={f} k={0.55} c="#9fe8ff" flat={1} maxR={800} />
        {Array.from({ length: 6 }).map((_, i) => {
          const a = ((ang - i * 14) * Math.PI) / 180, R = 380 + (i % 2) * 120;
          const x = 540 + Math.cos(a) * R, y = 960 + Math.sin(a) * R * 0.8;
          const heading = ((ang - i * 14 + 90) % 360);
          return <Dolphin key={i} x={x} y={y} s={0.55 + (i % 3) * 0.06} beat={f * 0.33 + i} pitch={heading} />;
        })}
        <Caption y={1660} text="REAL: dolphins use whistles & clicks — the translation is fictional" k={ramp(f, t4 + 6, t4 + 16)} size={22} />
      </g>
    );
  } else {
    // curious dolphin approaches the camera; the diver is amazed
    const u = ramp(f, t5, dur);
    const s = lerp(0.5, 1.5, eio(u));
    shot = (
      <g transform={cam(1.0, 540, 960)}>
        <Water /><GodRays f={f} k={0.5} /><Caustics f={f} k={0.08} />
        <Rocks y={1780} />
        <Kelp x={90} y={1900} h={900} f={f} seed={2} /><Kelp x={1000} y={1900} h={760} f={f} seed={5} />
        <Snow f={f} n={70} op={0.5} />
        <Swimmer x={300} y={1180} h={560} f={f} dir={1} pitch={-20} who={DIVER} mood="smile" />
        <Dolphin x={lerp(880, 620, eio(u))} y={lerp(700, 900, eio(u))} s={s} beat={f * 0.2} pitch={8} flip yaw={lerp(0.1, 0.55, u)} />
        <Bubbles f={f} x={560} y={1000} n={12} spread={80} rise={700} size={0.9} seed={8} />
      </g>
    );
  }

  const titleK = ramp(f, cDol - 6, cDol + 8) * (1 - ramp(f, t3 - 8, t3));
  const t2K = ramp(f, t5 + 10, t5 + 24);
  return (
    <AbsoluteFill style={{ background: "#02121e" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><OceanDefs d={depth} /><AnimalDefs /></defs>
        {shot}
        <rect x={-600} y={-600} width={2300} height={3200} fill="url(#o-vig)" />
        <Title k={titleK} text={"THE OCEAN\nHAS STORIES"} sub="WHAT IF" y={230} />
        <Title k={t2K} text={"A DIFFERENT WORLD"} y={260} size={64} c="#bff4ff" />
        {f < 5 ? <rect width={1080} height={1920} fill="#fff" opacity={0.6 * (1 - f / 5)} /> : null}
        <FilmLook f={f} grain={0.05} />
      </svg>
    </AbsoluteFill>
  );
};
