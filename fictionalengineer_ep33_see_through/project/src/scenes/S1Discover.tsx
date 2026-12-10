// S1 — THE IMPOSSIBLE DISCOVERY (0:00–0:09). Extreme close-up of Ethan's eyes as they light blue-white; pull back
// to his shocked face; a Style-87 liquid boundary floods out from his eyes into his point of view, where the solid
// concrete wall (Style 59 glass shell, frosted) clears to glass and the room next door appears — sofa, TV, a
// neighbour walking past, another on the sofa — and the camera pushes toward the wall.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FaceCU } from "../components/faces";
import { Title, lerp, ramp, sm } from "../components/ui";
import { GlassCanvas } from "../styles/glass-product/GlassCanvas";
import { GlassShot, Solid, drawGlass } from "../styles/glass-product/glass";
import { V3, box, once } from "../styles/glass-product/mesh";
import { RY, T, booksMesh, chain, lampMesh, personMesh, plantMesh, shelfMesh, sofaMesh, tableMesh, tvMesh, wallMesh } from "../styles/glass-product/props";
import { LiquidReveal } from "../styles/liquid-motion/liquid";
import { wcue } from "../timing";

// Ethan's apartment behind him in the close-ups: warm evening interior, soft out-of-focus lights.
export const Apartment: React.FC<{ f: number; dim?: number }> = ({ f, dim = 0 }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="ap-bg" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#2a2430" /><stop offset={1} stopColor="#120f16" /></linearGradient>
      <radialGradient id="ap-b"><stop offset={0} stopColor="#ffcf8a" stopOpacity={0.55} /><stop offset={1} stopColor="#ffcf8a" stopOpacity={0} /></radialGradient>
      <filter id="ap-blur"><feGaussianBlur stdDeviation={14} /></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#ap-bg)" />
    <g filter="url(#ap-blur)" opacity={0.9}>
      <rect x={640} y={260} width={330} height={520} fill="#2f4a6a" />
      <rect x={652} y={272} width={150} height={240} fill="#55759a" opacity={0.6} />
      <rect x={120} y={420} width={260} height={900} fill="#3b2a22" />
      {[480, 640, 800, 960].map((y) => <rect key={y} x={130} y={y} width={240} height={12} fill="#5a4030" />)}
      <rect x={0} y={1500} width={1080} height={420} fill="#1c1418" />
    </g>
    {[[220, 300, 90], [880, 1180, 120], [520, 220, 60], [980, 520, 70]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r * (1 + 0.05 * Math.sin(f * 0.05 + i))} fill="url(#ap-b)" />
    ))}
    <rect width={1080} height={1920} fill="#000" opacity={dim} />
  </svg>
);

const NEXT_Z = -1800;
// The POV: the wall (glass shell) and the neighbouring room behind it.
export const wallShot = (f: number, solidity: number, push: number, key = "s1"): GlassShot => {
  const walk = f * 0.16;
  const px = -1500 + ((f * 9) % 3600);
  const solids: Solid[] = [
    { mesh: once("sofaMesh", sofaMesh), m: T(600, 0, NEXT_Z - 900), mat: 1, col: [0.55, 0.3, 0.22] },
    { mesh: once("tableMesh", tableMesh), m: T(500, 0, NEXT_Z), mat: 1, col: [0.5, 0.36, 0.24] },
    { mesh: once("tvMesh", tvMesh), m: chain(T(-1300, 0, NEXT_Z - 400), RY(40)), mat: 1, col: [0.16, 0.2, 0.3], emit: 0.4 },
    { mesh: once("lampMesh", lampMesh), m: T(1600, 0, NEXT_Z - 700), mat: 1, col: [1.4, 1.0, 0.55], emit: 1.4 },
    { mesh: once("shelfMesh", shelfMesh), m: T(-1500, 0, NEXT_Z - 1200), mat: 1, col: [0.42, 0.3, 0.2] },
    { mesh: once("booksMesh", booksMesh), m: T(-1500, 980, NEXT_Z - 1200), mat: 1, col: [0.7, 0.25, 0.2] },
    { mesh: once("plantMesh", plantMesh), m: T(1500, 0, NEXT_Z + 300), mat: 1, col: [0.2, 0.5, 0.25] },
    { mesh: personMesh(walk), m: chain(T(px, 0, NEXT_Z + 200), RY(90)), mat: 1, col: [0.95, 0.6, 0.4], emit: 0.25 },
    { mesh: once("sitter", () => personMesh(0, true)), m: chain(T(500, 380, NEXT_Z - 900), RY(0)), mat: 1, col: [0.6, 0.7, 1.0], emit: 0.25 },
    { mesh: once("floorN", () => box(-8000, -60, -6000, 8000, 0, 3000)), mat: 1, col: [0.22, 0.17, 0.14] },
    { mesh: once("backwall", () => wallMesh(9000, 4000, 100)), m: T(0, 0, NEXT_Z - 1700), mat: 1, col: [0.16, 0.14, 0.16] },
  ];
  const target: V3 = [0, 1350, NEXT_Z * 0.4];
  return {
    key,
    cam: { target, elev: 3, yaw: Math.sin(f * 0.01) * 4, dist: lerp(5400, 2300, push), scale: lerp(0.21, 0.26, push) },
    solids,
    glass: [{ mesh: once("wall", () => wallMesh(16000, 9000, 220)), m: T(0, 0, 0), mat: 3 }],
    solidity,
    frostCol: [0.42, 0.42, 0.44],
    thickNorm: 260,
    exposure: 0.9,
    envK: 0.3,
    bg: (u, v, o) => { const k = 0.02 + 0.05 * (1 - v); o[0] = k * 0.8; o[1] = k * 0.85; o[2] = k * 1.2; },
  };
};

export const S1Discover: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cWall = wcue(1, 1, "S1"); // "wall"
  const glow = sm(ramp(f, 6, 22));
  const pull = sm(ramp(f, 40, 95));
  const s = lerp(6.2, 1.35, pull);
  const eyesY = -30;
  // keep the eyes centred in the ECU, the face centred after the pull-back
  const fy = lerp(900 - eyesY * 6.2, 1050, pull);
  const rev = sm(ramp(f, 98, 140));
  const solidity = 1 - sm(ramp(f, cWall - 8, cWall + 50));
  const push = sm(ramp(f, 140, dur));
  const face = (
    <AbsoluteFill>
      <Apartment f={f} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <FaceCU who="ethan" f={f} x={540} y={fy} s={s} expr="neutral" expr2={f < 70 ? "surprise" : "shock"} mix={f < 70 ? sm(ramp(f, 14, 34)) : sm(ramp(f, 70, 90))}
          glow={glow} look={[0, 0.1]} id="s1f" />
      </svg>
    </AbsoluteFill>
  );
  const pov = (
    <GlassCanvas f={f} ss={0.75} paint={(ctx, t) => drawGlass(f, t, ctx, wallShot(f, solidity, push))} />
  );
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <LiquidReveal f={f} k={rev} cx={540} cy={fy + eyesY * s} a={face} b={f >= 98 ? pov : null} rim="#bfefff" id="s1lr" />
      <Title lines={[["WHAT IF YOU COULD", "#ffffff"], ["SEE THROUGH EVERYTHING?", "#7fdcff"]]} k={ramp(f, 22, 34) * (1 - ramp(f, 118, 128)) + ramp(f, 200, 212)} y={230} size={64} />
    </AbsoluteFill>
  );
};
