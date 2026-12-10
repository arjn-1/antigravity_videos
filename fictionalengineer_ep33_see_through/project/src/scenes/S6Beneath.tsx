// S6 — THE FINAL TWIST (1:03–1:20). Night. Ethan in front of a massive mountain. His eyes light; a Style-87
// liquid boundary opens his view; the mountain and the ground become Style-59 glass, showing caves and tunnels
// inside; the camera dives down beneath the surface to a vast hidden chamber with a strange glowing structure.
// Back on his face: he steps back, the strange light reflected in his eyes. Cut to black; the question; branding.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FaceCU } from "../components/faces";
import { EndCard, lerp, ramp, sm } from "../components/ui";
import { Person, CAST } from "../doc/people";
import { GlassCanvas } from "../styles/glass-product/GlassCanvas";
import { GlassShot, Solid, drawGlass } from "../styles/glass-product/glass";
import { Mesh, V3, box, cyl, lathe, once, sphere, tube } from "../styles/glass-product/mesh";
import { RX, RY, T, chain } from "../styles/glass-product/props";
import { LiquidReveal } from "../styles/liquid-motion/liquid";
import { wcue } from "../timing";

const h1 = (i: number, s: number) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

const mountainMesh = (): Mesh => {
  const prof: [number, number][] = [[0, 0], [8200, 0], [7000, 700], [5600, 1900], [4300, 3300], [3000, 4700], [1700, 5800], [600, 6500], [0, 6700]];
  const m = lathe(prof, 64, 20);
  const p = m.p;
  for (let i = 0; i < p.length; i += 3) {
    const y = p[i + 1];
    if (y < 40) continue;
    const a = Math.atan2(p[i + 2], p[i]);
    const k = 1 + 0.12 * Math.sin(a * 5 + y * 0.0008) + 0.07 * Math.sin(a * 11 - y * 0.0015) + 0.05 * Math.cos(a * 17);
    p[i] *= k; p[i + 2] *= k * 0.8; p[i + 1] *= 1 + 0.05 * Math.sin(a * 7);
  }
  return m;
};
const tunnelPath = (seed: number, y0: number, y1: number): V3[] => Array.from({ length: 14 }, (_, i) => {
  const u = i / 13;
  return [Math.sin(u * 5 + seed) * 3000 * (1 - u * 0.4) + (h1(seed, 1) - 0.5) * 2000, lerp(y0, y1, u) + Math.sin(u * 9 + seed) * 300, Math.cos(u * 4 + seed * 2) * 1800];
});
const caves = () => [[-2600, 1200, 600, 900], [1900, 2600, -400, 700], [600, 600, 900, 650], [-1200, -1800, -500, 1000], [2600, -1200, 700, 800], [-300, 3600, 200, 520]] as [number, number, number, number][];

export const mountainShot = (f: number, dive: number, reveal: number): GlassShot => {
  const pulse = 0.75 + 0.25 * Math.sin(f * 0.18) + 0.15 * Math.sin(f * 0.47);
  const solids: Solid[] = [
    ...[0, 1, 2, 3].map((k) => ({ mesh: once(`tun${k}`, () => tube(tunnelPath(k * 1.7, 4200 - k * 900, -3600 + k * 300), () => 230, 10)), mat: 1, col: [0.35, 0.3, 0.26] as V3, emit: 0.1 })),
    ...caves().map(([x, y, z, r], k) => ({ mesh: once(`cave${k}`, () => sphere(r, 16, 9)), m: T(x, y, z), mat: 1, col: [0.4, 0.34, 0.3] as V3, emit: 0.12 })),
    // the hidden chamber: a vast floor disc, a ring of standing monoliths, a slowly turning ring, a glowing core
    { mesh: once("chFloor", () => cyl(4200, 4200, 120, 48)), m: T(0, -7200, 0), mat: 1, col: [0.18, 0.2, 0.26] },
    ...Array.from({ length: 10 }, (_, k) => {
      const a = (k / 10) * Math.PI * 2;
      return { mesh: once("mono", () => box(-180, 0, -120, 180, 2600, 120)), m: chain(T(Math.cos(a) * 3200, -7080, Math.sin(a) * 3200), RY(-(a * 180) / Math.PI)), mat: 1, col: [0.12, 0.14, 0.2] as V3, emit: 0.25 * pulse };
    }),
    { mesh: once("ring", () => tube(Array.from({ length: 49 }, (_, i) => [Math.cos((i / 48) * 6.283) * 1900, 0, Math.sin((i / 48) * 6.283) * 1900] as V3), () => 120, 10, false)), m: chain(T(0, -5300, 0), RY(f * 0.6), RX(70 + 10 * Math.sin(f * 0.02))), mat: 1, col: [0.5, 0.9, 1.2], emit: 1.6 * pulse },
    { mesh: once("core", () => sphere(700, 28, 14)), m: T(0, -5300, 0), mat: 1, col: [0.7, 0.45, 1.3], emit: 3.0 * pulse },
    { mesh: once("shaft", () => cyl(160, 160, 7000, 16)), m: T(0, -7100, 0), mat: 1, col: [0.4, 0.8, 1.1], emit: 1.2 * pulse },
  ];
  const target: V3 = [0, lerp(2600, -5600, dive), 0];
  return {
    key: "s6",
    cam: { target, elev: lerp(4, 16, dive), yaw: -20 + f * 0.05, dist: lerp(42000, 17000, dive), scale: lerp(0.034, 0.075, dive) },
    solids,
    glass: [
      { mesh: once("mountain", mountainMesh), mat: 3 },
      { mesh: once("earth", () => box(-40000, -11000, -40000, 40000, 0, 40000)), mat: 3 },
    ],
    solidity: 1 - reveal,
    frostCol: [0.09, 0.1, 0.14],
    thickNorm: 9000,
    envK: 0.2,
    rimK: 0.22,
    exposure: 1.05,
    bloomT: 1.6, bloomK: 0.55,
    bg: (u, v, o) => {
      const sky = 0.012 + 0.04 * v;
      const st = h1(Math.floor(u * 400), Math.floor(v * 700)) > 0.9975 && v < 0.5 ? 0.6 : 0;
      o[0] = sky * 0.6 + st; o[1] = sky * 0.7 + st; o[2] = sky * 1.4 + st;
    },
  };
};

const NightMountain: React.FC<{ f: number; glow: number }> = ({ f, glow }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="nm-sky" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#03050c" /><stop offset={0.6} stopColor="#0c1428" /><stop offset={1} stopColor="#14182a" /></linearGradient>
      <linearGradient id="nm-mt" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#1c2236" /><stop offset={1} stopColor="#0a0c14" /></linearGradient>
      <radialGradient id="nm-moon"><stop offset={0} stopColor="#e8eefc" /><stop offset={0.3} stopColor="#c8d4f0" stopOpacity={0.5} /><stop offset={1} stopColor="#c8d4f0" stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#nm-sky)" />
    {Array.from({ length: 140 }, (_, i) => <circle key={i} cx={h1(i, 1) * 1080} cy={h1(i, 2) * 900} r={0.8 + h1(i, 3) * 1.8} fill="#dfe8ff" opacity={0.3 + 0.6 * Math.abs(Math.sin(f * 0.05 + i))} />)}
    <circle cx={820} cy={260} r={170} fill="url(#nm-moon)" />
    <path d="M-100,1500 L80,1180 L190,1230 L330,880 L430,950 L560,540 L700,860 L790,800 L960,1150 L1180,1500 Z" fill="url(#nm-mt)" />
    <path d="M560,540 L620,660 L590,700 L640,760 M330,880 L360,960 M790,800 L830,880" stroke="#3a4462" strokeWidth={6} fill="none" opacity={0.6} />
    <rect x={0} y={1480} width={1080} height={440} fill="#07080e" />
    <path d="M0,1480 Q540,1450 1080,1490" stroke="#1a2032" strokeWidth={4} fill="none" />
    <Person {...CAST.ethan} x={540} y={1700} h={300} t={f} facing={-1} aR={lerp(8, 30, glow)} />
    {glow > 0 ? <circle cx={540} cy={1700 - 300 * 0.86} r={40} fill="#bfeaff" opacity={glow * 0.35} /> : null}
  </svg>
);

export const S6Beneath: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cHidden = wcue(13, 4, "S6"); // "hidden"
  const cEarth = wcue(13, 8, "S6");
  const cFind = wcue(14, 6, "S6") + 10; // "find."
  const cQ = wcue(15, 0, "S6");
  const glow = sm(ramp(f, 18, 34));
  const eyeIns = f >= 30 && f < 62; // insert: his eyes lighting up
  const rev = sm(ramp(f, 62, 92));
  const reveal = sm(ramp(f, 70, 112));
  const dive = sm(ramp(f, Math.max(cHidden, 108), cFind - 6));
  const back = f >= cFind && f < cQ - 4; // face: steps back, the light in his eyes
  const black = f >= cQ - 4;
  const qK = ramp(f, cQ, cQ + 10);
  const endK = sm(ramp(f, cQ + 70, cQ + 84));
  const bf = f - cFind;
  const pulse = 0.7 + 0.3 * Math.sin(f * 0.18);
  const pov = <GlassCanvas f={f} ss={0.75} paint={(ctx, t) => drawGlass(f, t, ctx, mountainShot(f, dive, reveal))} />;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {!back && !black ? (
        eyeIns ? (
          <AbsoluteFill style={{ background: "#05070d" }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
              <FaceCU who="ethan" f={f} x={540} y={960 + 30 * 5.2} s={5.2} expr="serious" glow={sm(ramp(f, 30, 44))} look={[0.1, -0.4]} id="s6e" />
              <rect width={1080} height={1920} fill="#0a1430" opacity={0.35} />
            </svg>
          </AbsoluteFill>
        ) : (
          <LiquidReveal f={f} k={rev} cx={540} cy={1440} a={<NightMountain f={f} glow={glow} />} b={f >= 62 ? pov : null} rim="#9fd8ff" id="s6lr" />
        )
      ) : null}
      {back ? (
        <AbsoluteFill style={{ background: "#04060c" }}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            <defs><radialGradient id="s6-up" cx={0.5} cy={1} r={0.9}><stop offset={0} stopColor="#8a5cff" stopOpacity={0.45 * pulse} /><stop offset={1} stopColor="#8a5cff" stopOpacity={0} /></radialGradient></defs>
            <rect width={1080} height={1920} fill="url(#s6-up)" />
            <FaceCU who="ethan" f={f} x={540} y={lerp(1000, 920, sm(ramp(bf, 0, 30)))} s={lerp(1.9, 1.6, sm(ramp(bf, 0, 30)))} expr="shock" expr2="fear" mix={sm(ramp(bf, 20, 50))}
              glow={0.5} look={[0, 0.5]} tilt={lerp(0, -4, sm(ramp(bf, 0, 30)))} id="s6b" />
            {/* the strange light from deep underground, reflected in his eyes */}
            {[-66, 66].map((dx, i) => {
              const s = lerp(1.9, 1.6, sm(ramp(bf, 0, 30)));
              const cx = 540 + dx * s, cy = lerp(1000, 920, sm(ramp(bf, 0, 30))) + (-29 + 3) * s;
              return <g key={i} style={{ mixBlendMode: "screen" }}><circle cx={cx} cy={cy} r={16 * s} fill="#b07aff" opacity={0.55 * pulse} /><circle cx={cx - 4 * s} cy={cy + 3 * s} r={4 * s} fill="#e8d8ff" opacity={0.9} /></g>;
            })}
            <rect width={1080} height={1920} fill="#000" opacity={ramp(f, cQ - 14, cQ - 4)} />
          </svg>
        </AbsoluteFill>
      ) : null}
      <EndCard k={endK} q={black ? qK : 0} />
    </AbsoluteFill>
  );
};
