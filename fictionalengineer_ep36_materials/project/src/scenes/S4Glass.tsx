// S4 BECOME GLASS — Style 27 Shadow Puppet (lamp-lit cloth, black leather, rods, perforations) + light refraction.
// A puppet Rayan turns to glass in a wave from his hand; the lamp beam passes through and splits into a spectrum;
// he touches a standing stone, hairline cracks appear at the contact point, he changes back and the wave erases them.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Body, Pose, PuppetDefs, PuppetScreen, Rod, SP, joints, handWorld } from "../styles/ep36/mat";
import { CelFace } from "../components/cel";
import { clamp, lerp, ramp, sm, W, H } from "../styles/ep36/kit";
import { Beam, Caustics, PuppetStone } from "../components/x_s45";

const BX = 400, BY = 1330, BS = 0.98;
const lp = (a: Pose, b: Pose, t: number): Pose => {
  const o: any = {};
  const k = sm(t);
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach((key) => { o[key] = lerp((a as any)[key] ?? (key.includes("Stretch") || key === "squash" ? 1 : 0), (b as any)[key] ?? (key.includes("Stretch") || key === "squash" ? 1 : 0), k); });
  return o;
};
const P0: Pose = { la: 8, lb: 8, ra: 10, rb: 10, ll: 4, rl: 4 };
const P1: Pose = { la: 10, lb: 10, ra: 55, rb: 75, ll: 4, rl: 4 }; // looks at raised hand
const P2: Pose = { la: 40, lb: 20, ra: 42, rb: 20, ll: 6, rl: 6 }; // arms open, amazed
const P3: Pose = { la: 14, lb: 14, ra: 66, rb: 2, ll: 3, rl: 9, lean: 2 }; // reaches to the stone
const P4: Pose = { la: 12, lb: 30, ra: 30, rb: 70, ll: 4, rl: 5 }; // pulls hand back to chest

const poseAt = (f: number): Pose => {
  if (f < 30) return P0;
  if (f < 120) return lp(P0, P1, ramp(f, 30, 52));
  if (f < 200) return lp(P1, P2, ramp(f, 120, 142));
  if (f < 272) return lp(P2, P3, ramp(f, 205, 240));
  return lp(P3, P4, ramp(f, 274, 292));
};

export const S4Glass: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const pose = poseAt(f);
  const j = joints(pose);
  // glass wave: from the raised hand, 36..104 ; back to puppet from the chest 292..336
  const toGlass = ramp(f, 36, 104);
  const back = ramp(f, 292, 336);
  const glassy = f < 292 ? toGlass : 1 - back;
  const from = f < 292 ? "puppet" : "glass";
  const to = f < 292 ? "glass" : "puppet";
  const wave = f < 292 ? toGlass : back;
  const src: [number, number] = f < 292 ? [j.rH.x, j.rH.y] : [0, j.shY + 120];
  // cracks at the hand once it touches the stone (frame 244 "terribly")
  const crackK = f < 244 ? 0 : sm(ramp(f, 244, 276));
  const crack = crackK > 0 ? { x: j.rH.x - 6, y: j.rH.y + 4, k: crackK * 1.7, seed: 4, color: "#2a1a10" } : undefined;
  const hw = handWorld(pose, "r", BX, BY, BS);
  const stoneX = handWorld(P3, "r", BX, BY, BS).x - 100;
  const touchShake = f >= 244 && f < 256 ? Math.sin(f * 3) * 4 * (1 - (f - 244) / 12) : 0;
  // camera: push to the hand while it cracks
  const zk = sm(ramp(f, 246, 266)) * (1 - sm(ramp(f, 300, 326)));
  const zs = 1 + 0.42 * zk;
  const zx = lerp(hw.x, 640, zk), zy = lerp(hw.y, 820, zk);
  const beamK = clamp(ramp(f, 112, 132)) * (1 - ramp(f, 292, 312));
  const chest = { x: BX + 0, y: BY + BS * (j.shY + 150) };
  const title1 = ramp(f, 6, 20) * (1 - ramp(f, 118, 130));
  const title2 = ramp(f, 268, 282);
  const inset = ramp(f, 318, 332);
  const relief = ramp(f, 330, 346);
  return (
    <AbsoluteFill>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><PuppetDefs f={f} cx={560} cy={760} /></defs>
        <PuppetScreen f={f}>
          <g transform={`translate(${zx} ${zy}) scale(${zs}) translate(${-hw.x} ${-hw.y})`}>
            {/* lamp-side tree, far left, on its own rod */}
            <g opacity={0.95}>
              <path d="M70,1340 C64,1180 92,1060 74,900 L58,900 C74,1060 48,1180 46,1340 Z" fill={SP.ink} />
              <path d="M64,904 C40,820 90,760 60,700 C120,740 110,840 64,904 Z" fill={SP.ink} />
            </g>
            <Beam k={beamK * glassy} f={f} from={[-40, 520]} enter={[chest.x - 60, chest.y - 40]} exit={[chest.x + 70, chest.y + 10]} wall={1010} y0={chest.y - 20} y1={chest.y + 320} />
            {/* black shadow-beam before glass: the lamp is blocked */}
            <Caustics k={beamK * glassy} cx={BX + 160} cy={BY + 30} f={f} />
            <PuppetStone x={stoneX} y={BY + 10} id="s4-stone" shake={touchShake} />
            {/* ground scallops */}
            <path d={`M0,${BY + 10} ${Array.from({ length: 22 }, (_, i) => `Q${(i + 0.5) * (W / 22)},${BY - 14 + (i % 2) * 14} ${(i + 1) * (W / 22)},${BY + 10}`).join(" ")} V${H} H0 Z`} fill={SP.ink} />
            <Body f={f} x={BX} y={BY} s={BS} pose={pose} from={from} to={to} wave={wave} src={src} crack={crack} id="s4b" mood="surprised" edge="#dff8ff" />
            {/* rods to the hands */}
            {(() => { const lh = handWorld(pose, "l", BX, BY, BS); const rh = handWorld(pose, "r", BX, BY, BS); return <g opacity={glassy > 0.6 ? 0.5 : 1}><Rod x={lh.x} y={lh.y} x2={lh.x - 40} /><Rod x={rh.x} y={rh.y} x2={rh.x + 10} /></g>; })()}
            {/* contact glint */}
            {f >= 244 && f < 262 ? <circle cx={hw.x + 30} cy={hw.y} r={8 + (f - 244) * 2} fill="none" stroke="#fffbe8" strokeWidth={4} opacity={1 - (f - 244) / 18} /> : null}
          </g>
        </PuppetScreen>
        {/* titles, puppet-play card style */}
        {title1 > 0.01 ? <g opacity={title1}><PlayCard y={210} t="BECOME GLASS" /></g> : null}
        {title2 > 0.01 ? <g opacity={title2} transform={`translate(540 220) scale(${0.9 + 0.1 * sm(title2)}) translate(-540 -220)`}><PlayCard y={220} t="GLASS IS FRAGILE" warn /></g> : null}
        {/* relieved close-up, lamp-lit oval */}
        {inset > 0.01 ? (
          <g opacity={inset}>
            <clipPath id="s4-in"><ellipse cx={810} cy={640} rx={180} ry={200} /></clipPath>
            <ellipse cx={810} cy={640} rx={192} ry={212} fill="#4a2a14" />
            <g clipPath="url(#s4-in)">
              <rect x={600} y={420} width={420} height={440} fill="#f6d08a" />
              <CelFace who="rayan" f={f} x={810} y={680} s={0.62} expr="worried" expr2="happy" mix={relief} id="s4-face" sweat={1 - relief} />
            </g>
            <ellipse cx={810} cy={640} rx={180} ry={200} fill="none" stroke={SP.ink} strokeWidth={8} />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

const PlayCard: React.FC<{ y: number; t: string; warn?: boolean }> = ({ y, t, warn }) => {
  const w = t.length * 44 + 120;
  return (
    <g>
      <rect x={540 - w / 2} y={y - 78} width={w} height={112} rx={14} fill={SP.ink} />
      <rect x={540 - w / 2 + 12} y={y - 66} width={w - 24} height={88} rx={8} fill="none" stroke={SP.light} strokeWidth={3} strokeDasharray="14 9" />
      <text x={540} y={y} textAnchor="middle" fontFamily="Anton" fontSize={70} letterSpacing={4} fill={warn ? "#ffd0a0" : SP.light}>{t}</text>
    </g>
  );
};
