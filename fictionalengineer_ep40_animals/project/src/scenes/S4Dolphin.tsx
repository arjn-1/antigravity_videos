// S4 OCEAN — Alex dives from a rock at the sea's edge; in the air the rig re-forms side-on into a bottlenose dolphin
// that enters the water. Underwater: god rays, marine snow, bubbles, two distant dolphins, an echolocation click train,
// a banking turn; it rises and breaks the surface to breathe.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CreatureCanvas } from "../styles/ep40/creature/CreatureCanvas";
import { LIGHTS, Shot, dolphin, human, morph, still, placeAt, toScreen } from "../styles/ep40/creature/creature";
import { Bubbles, Clouds, Echo, Label, Seabed, Sky, Underwater, Vignette, hash, lerp, ramp, sm } from "../styles/ep40/creature/env";

const W = 1080, H = 1920;
const DIVE = 30, ENTER = 112, UNDER = 124, TURN = 236, RISE = 296;
export const S4Dolphin: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  if (f < UNDER) {
    // ---------- above water: dive + morph ----------
    const d = ramp(f, DIVE, ENTER);
    const prep = sm(ramp(f, 0, DIVE));
    const H0 = human({ armL: lerp(8, 172, prep), armR: lerp(8, 172, prep), crouch: prep * 0.4 * (1 - d), lean: lerp(0, 20, prep) });
    const D = dolphin({ ph: f * 0.25, amp: 0.4 });
    const mt = sm(ramp(f, DIVE + 6, ENTER - 18));
    const m = mt <= 0 ? still(H0) : morph(H0, D, mt);
    // ballistic arc from the rock into the sea; the body rotates from upright to nose-down
    const x = d * 260, y = Math.sin(d * Math.PI) * 120 * (1 - d * 0.2) - d * d * 230 + d * 40;
    const rot = -lerp(0, 100, sm(d)) * (1 - mt) - lerp(0, 40, sm(d)) * mt + (mt * 0);
    const shot: Shot = { m, place: placeAt(x, y, 0, 0, rot), cam: { target: [120, 60, 0], elev: 4, yaw: 0, dist: 1500, scale: 2.0, shiftX: 60, shiftY: 120 }, light: LIGHTS.day };
    const splash = f >= ENTER - 4 ? ramp(f, ENTER - 4, UNDER) : 0;
    const sx = 540 + 60 + (260 - 120) * 2.0;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={W} height={H} style={{ position: "absolute" }}>
          <Sky id="s4" stops={[[0, "#3d7fc0"], [0.5, "#a6d2ea"], [0.58, "#d8eef6"]]} sun={{ x: 820, y: 360, r: 40, c: "#fffbea", glow: "#fff2c8", k: 0.8 }} />
          <Clouds f={f} y={500} c="#ffffff" op={0.55} speed={0.3} seed={14} />
          <rect y={1000} width={W} height={920} fill="#1d6f96" />
          <rect y={1000} width={W} height={920} fill="url(#s4s)" />
          <defs><linearGradient id="s4s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc0dc" /><stop offset="1" stopColor="#0d4a6e" /></linearGradient></defs>
          {Array.from({ length: 60 }, (_, i) => { const y = 1005 + Math.pow(hash(i), 1.5) * 900; const x = ((hash(i * 3) * 1300 + f * (0.5 + y * 0.002)) % 1300) - 110; return <path key={i} d={`M${x},${y} q${20 + y * 0.03},-6 ${40 + y * 0.06},0`} stroke="#e0f6ff" strokeWidth={1.5 + (y - 1000) * 0.004} fill="none" opacity={0.55} />; })}
          {/* the rock Alex dives from */}
          <path d="M-40,1920 L-40,1230 Q80,1180 240,1196 Q380,1206 430,1260 Q470,1340 520,1460 L560,1920 Z" fill="#3a3632" />
          <path d="M-40,1236 Q120,1186 250,1200 Q380,1210 430,1262" stroke="#8a857c" strokeWidth={7} fill="none" opacity={0.6} />
          <path d="M380,1460 Q470,1440 560,1470" stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.7} />
        </svg>
        <CreatureCanvas shot={shot} ss={0.62} />
        <svg width={W} height={H} style={{ position: "absolute" }}>
          {splash > 0 ? Array.from({ length: 26 }, (_, i) => { const a = -Math.PI / 2 + (hash(i) - 0.5) * 1.6, v = 10 + hash(i * 3) * 18, t = (f - ENTER + 4); const px = sx + Math.cos(a) * v * t * 1.2, py = 1424 + Math.sin(a) * v * t + 0.9 * t * t; return <circle key={i} cx={px} cy={py} r={4 + hash(i * 5) * 9} fill="#f2fbff" opacity={1 - splash * 0.6} />; }) : null}
          {splash > 0 ? <ellipse cx={sx} cy={1446} rx={60 + splash * 180} ry={14 + splash * 30} fill="none" stroke="#ffffff" strokeWidth={8} opacity={1 - splash} /> : null}
          <Vignette k={0.35} id="s4v" />
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- underwater ----------
  const u = f - UNDER;
  const turn = sm(ramp(f, TURN, TURN + 40)) * (1 - sm(ramp(f, TURN + 40, TURN + 64)));
  const rise = sm(ramp(f, RISE, RISE + 50));
  const ph = u * 0.3;
  const D = dolphin({ ph, amp: 1, bend: turn * 70, pitch: lerp(-14, 0, sm(ramp(f, UNDER, UNDER + 30))) + rise * 32 });
  const pan = u * 14 * (1 - turn * 0.6);
  const surf = f >= RISE; // split frame: waterline visible
  const camY = lerp(60, 60 + 0, rise);
  const yWorld = rise * 330;
  const shot: Shot = {
    m: still(D), place: placeAt(0, yWorld, 0, 0, 0),
    cam: { target: [0, camY + yWorld * 0.55, 0], elev: lerp(3, 8, turn), yaw: lerp(10, 38, turn), dist: 1400, scale: lerp(2.7, 2.4, rise), shiftY: lerp(0, 80, rise) },
    light: LIGHTS.sea,
    extra: [
      { m: still(dolphin({ ph: ph + 1.3, amp: 1 })), place: placeAt(-260 + ((u * 2) % 400), 160, -520, 0, 3) },
      { m: still(dolphin({ ph: ph + 2.6, amp: 1, bend: 10 })), place: placeAt(240 + ((u * 1.6) % 300), -80, -760, -8, -2) },
    ],
  };
  const head = toScreen(shot.cam, [94, 56, 0], placeAt(0, yWorld, 0));
  const water = surf ? lerp(-200, 760, rise) : -400; // waterline drops into frame as the dolphin rises
  const blow = f >= RISE + 44 ? ramp(f, RISE + 44, RISE + 80) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Underwater f={f} id="s4u" pan={pan} />
        <Seabed y={1720 + rise * 300} pan={pan} f={f} />
        {surf ? <g>
          <rect width={W} height={water} fill="#a8d6ee" />
          <rect y={0} width={W} height={water} fill="url(#s4b)" />
          <defs><linearGradient id="s4b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a90c8" /><stop offset="1" stopColor="#d6eef8" /></linearGradient></defs>
          <path d={`M0,${water} ${Array.from({ length: 28 }, (_, i) => `L${i * 40},${water + Math.sin(i * 0.9 + f * 0.2) * 6}`).join(" ")} L1080,${water} L1080,${water + 18} L0,${water + 18} Z`} fill="#e8faff" opacity={0.7} />
        </g> : null}
      </svg>
      <CreatureCanvas shot={shot} ss={0.62} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Bubbles f={f} x={head.x - 80} y={head.y} t0={UNDER} n={16} />
        <Bubbles f={f} x={head.x - 260} y={head.y + 30} t0={UNDER + 40} n={10} />
        {f > 220 && f < 290 ? <Echo f={f} x={head.x + 20} y={head.y} dir={0} t0={222} /> : null}
        {blow > 0 ? Array.from({ length: 30 }, (_, i) => { const a = -Math.PI / 2 + (hash(i) - 0.5) * 0.7, v = 8 + hash(i * 3) * 10, t = blow * 34; return <circle key={i} cx={head.x - 40 + Math.cos(a) * v * t} cy={water - 4 + Math.sin(a) * v * t + 0.25 * t * t} r={3 + hash(i * 7) * 7} fill="#ffffff" opacity={(1 - blow) * 0.9} />; }) : null}
        <Label x={70} y={300} t="ECHOLOCATION" sub="CLICKS · ECHOES · A SOUND PICTURE" k={sm(ramp(f, 226, 240)) * (1 - sm(ramp(f, 290, 300)))} c="#7fe6ff" />
        <Label x={70} y={300} t="DOLPHINS BREATHE AIR" sub="EVERY FEW MINUTES, AT THE SURFACE" k={sm(ramp(f, RISE + 46, RISE + 60))} c="#7fe6ff" />
        <Vignette k={0.55} id="s4uv" />
      </svg>
    </AbsoluteFill>
  );
};
