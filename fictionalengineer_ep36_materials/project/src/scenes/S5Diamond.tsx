// S5 BECOME DIAMOND — Style 57 Low-poly (flat-shaded facets lit by the L57 sun, per-face jitter) in a dark crystal chamber,
// with a Style 28 Woodcut explanation panel (hardness vs toughness) and a closing "every material has a weakness" board.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Body, Pose, WoodDefs, WoodPanel, WoodText, WC, wedge, woodHatch, joints, Mat } from "../styles/ep36/mat";
import { clamp, lerp, ramp, sm, W, H, hash } from "../styles/ep36/kit";
import { Chamber, Crystals, Rock, Shard, Star, gemD, gemCuts, HAMMER } from "../components/x_s45";

const BX = 540, BY = 1330, BS = 0.98;
const lp = (a: Pose, b: Pose, t: number): Pose => {
  const o: any = {}; const k = sm(t);
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach((key) => { o[key] = lerp((a as any)[key] ?? 0, (b as any)[key] ?? 0, k); });
  return o;
};
const P0: Pose = { la: 10, lb: 10, ra: 10, rb: 10, ll: 5, rl: 5 };
const P1: Pose = { la: 30, lb: 40, ra: 30, rb: 40, ll: 7, rl: 7 }; // proud, fists on hips-ish
const P2: Pose = { la: 12, lb: 12, ra: 128, rb: 32, ll: 6, rl: 8 }; // arm up, shielding
const poseAt = (f: number): Pose => (f < 100 ? lp(P0, P1, ramp(f, 70, 92)) : lp(P1, P2, ramp(f, 150, 172)));

export const S5Diamond: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const pose = poseAt(f);
  const j = joints(pose);
  const wave = sm(ramp(f, 14, 74));
  // rock falls from the ceiling and strikes the raised forearm at 185 ("chip")
  const HIT = 185;
  const elbow = { x: BX + BS * lerp(j.rE.x, j.rH.x, 0.45), y: BY + BS * lerp(j.rE.y, j.rH.y, 0.45) };
  const fall = ramp(f, 150, HIT);
  const rockPos = f < HIT ? { x: elbow.x + 20, y: lerp(-120, elbow.y - 50, fall * fall), r: f * 4 } : { x: elbow.x + 20 + (f - HIT) * 9, y: elbow.y - 50 + (f - HIT) * 3 + 0.9 * (f - HIT) ** 2, r: HIT * 4 + (f - HIT) * 11 };
  const shake = f >= HIT && f < HIT + 12 ? Math.sin(f * 2.7) * 10 * (1 - (f - HIT) / 12) : 0;
  const crackK = sm(ramp(f, HIT, HIT + 10)) * 0.55;
  const cLocal = { x: lerp(j.rE.x, j.rH.x, 0.45) + 14, y: lerp(j.rE.y, j.rH.y, 0.45) - 6 };
  const dt = f - HIT;
  const chip = dt >= 0 ? { x: elbow.x - 10 - dt * 7, y: elbow.y - 30 - dt * 9 + 0.55 * dt * dt, r: dt * 23, s: 1.6 } : null;
  // panels
  const dimK = sm(ramp(f, 204, 220));
  const panelK = sm(ramp(f, 208, 226)) * (1 - sm(ramp(f, 246, 258)));
  const boardK = sm(ramp(f, 250, 264));
  const hardTxt = ramp(f, 198, 210);
  const invK = ramp(f, 60, 72) * (1 - ramp(f, 118, 130));
  const bodyOp = 1 - 0.75 * dimK;
  return (
    <AbsoluteFill style={{ background: "#05060f" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <WoodDefs f={f} id="s5w" />
          <radialGradient id="s5-cglow"><stop offset="0" stopColor="#7fe4ff" stopOpacity={0.5} /><stop offset="1" stopColor="#7fe4ff" stopOpacity={0} /></radialGradient>
          <radialGradient id="s5-spot" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#bfefff" stopOpacity={0.35} /><stop offset="1" stopColor="#bfefff" stopOpacity={0} /></radialGradient>
        </defs>
        <g transform={`translate(${shake} ${shake * 0.4})`}>
          <Chamber dim={dimK * 0.4} />
          <ellipse cx={540} cy={860} rx={520} ry={640} fill="url(#s5-spot)" />
          <Crystals f={f} glow={1} />
          <ellipse cx={BX} cy={BY + 6} rx={260} ry={34} fill="#000" opacity={0.45} />
          <g opacity={bodyOp}>
            <Body f={f} x={BX} y={BY} s={BS} pose={pose} from="human" to="diamond" wave={wave} src={[0, 0]} id="s5b" expr="amazed" mood={f < HIT ? "happy" : "surprised"} crack={crackK > 0 ? { x: cLocal.x, y: cLocal.y, k: crackK, seed: 7, color: "#3d6f92" } : undefined} />
          </g>
          {f < HIT + 40 && f >= 150 ? <Rock x={rockPos.x} y={rockPos.y} rot={rockPos.r} s={0.9} /> : null}
          {chip && dt < 40 ? <g opacity={1 - clamp((dt - 30) / 10)}><Shard x={chip.x} y={chip.y} rot={chip.r} s={chip.s * 1.6} /><Star x={chip.x} y={chip.y} r={14 + 10 * Math.sin(dt * 0.6)} c="#e9fbff" /></g> : null}
          {dt >= 0 && dt < 10 ? <g>{Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <path key={i} d={`M${elbow.x + Math.cos(a) * (14 + dt * 5)},${elbow.y + Math.sin(a) * (14 + dt * 5)} l${Math.cos(a) * 26},${Math.sin(a) * 26}`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={1 - dt / 10} />; })}</g> : null}
          {/* diamond body sparkle */}
          {wave > 0.9 && f < 204 ? [0, 1, 2].map((k) => { const ph = (f + k * 17) % 40; const a = ph < 10 ? Math.sin((ph / 10) * Math.PI) : 0; const q = { x: BX + (hash(k * 3 + Math.floor((f + k * 17) / 40)) - 0.5) * 220, y: BY - 200 - hash(k * 7 + Math.floor((f + k * 17) / 40)) * 700 }; return <Star key={k} x={q.x} y={q.y} r={34 * a} />; }) : null}
        </g>
        {/* INVINCIBLE? */}
        {invK > 0.01 ? <g opacity={invK}><FacetText y={300} t="INVINCIBLE?" size={104} /></g> : null}
        {/* HARD ≠ INDESTRUCTIBLE */}
        {hardTxt > 0.01 && boardK < 0.99 ? <g opacity={hardTxt * (1 - boardK)}><FacetText y={250} t="HARD" size={96} x={460} /><g transform="translate(640 214)"><path d="M-44,-22 H44 M-44,18 H44" stroke="#0a1a2c" strokeWidth={30} strokeLinecap="round" /><path d="M22,-52 L-22,48" stroke="#0a1a2c" strokeWidth={30} strokeLinecap="round" /><path d="M-44,-22 H44 M-44,18 H44" stroke="#bfefff" strokeWidth={14} strokeLinecap="round" /><path d="M22,-52 L-22,48" stroke="#ffffff" strokeWidth={14} strokeLinecap="round" /></g><FacetText y={360} t="INDESTRUCTIBLE" size={96} /></g> : null}
        {/* woodcut explanation */}
        {panelK > 0.01 ? <ExplainPanel f={f} k={panelK} t0={208} /> : null}
        {boardK > 0.01 ? <WeakBoard f={f} k={boardK} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

const FacetText: React.FC<{ y: number; t: string; size: number; x?: number }> = ({ y, t, size, x = 540 }) => (
  <g>
    <text x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={size} letterSpacing={4} fill="#0a1a2c" stroke="#0a1a2c" strokeWidth={16} strokeLinejoin="round">{t}</text>
    <text x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={size} letterSpacing={4} fill="url(#s5-ftxt)">{t}</text>
    <defs><linearGradient id="s5-ftxt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#bfefff" /><stop offset="0.52" stopColor="#7fc8f0" /><stop offset="1" stopColor="#e9fbff" /></linearGradient></defs>
  </g>
);

// Woodcut: hardness (scratch → no mark ✓) vs toughness (hammer → splits along a cleavage plane ✗)
const ExplainPanel: React.FC<{ f: number; k: number; t0: number }> = ({ f, k, t0 }) => {
  const y = lerp(1960, 470, k);
  const t = f - t0;
  const sx = lerp(-80, 80, clamp(t / 20)); // scratch tool sweep
  const hit = clamp((t - 12) / 8);
  const split = clamp((t - 20) / 10);
  const L = { cx: 300, cy: y + 420 }, R = { cx: 780, cy: y + 420 };
  return (
    <g>
      <WoodPanel x={60} y={y} w={960} h={880} id="s5w">
        <rect x={76} y={y + 16} width={928} height={134} fill={WC.ink} /><path d={woodHatch(560, y + 190, 1000, y + 250, 16, 5) + woodHatch(80, y + 190, 520, y + 250, 16, 9)} fill={WC.ink} opacity={0.5} />
        <path d={`M76,${y + 150} H1004`} stroke={WC.ink} strokeWidth={6} />
        <path d={`M540,${y + 170} V${y + 840}`} stroke={WC.ink} strokeWidth={10} />
        {/* HARDNESS */}
        <path d={gemD(L.cx, L.cy, 140)} fill={WC.paper} stroke={WC.ink} strokeWidth={18} strokeLinejoin="round" />
        <path d={gemCuts(L.cx, L.cy, 140)} fill={WC.ink} />
        <g transform={`translate(${L.cx + sx} ${L.cy - 130}) rotate(30)`}><path d="M-8,0 L8,0 L6,-150 L-6,-150 Z M-6,-150 L6,-150 L0,-190 Z" fill={WC.ink} /><path d="M-18,-150 H18 V-210 H-18 Z" fill={WC.ink} /></g>
        <path d={wedge(L.cx - 80, L.cy - 115, L.cx + sx, L.cy - 115, 3)} fill={WC.ink} opacity={0.0} />
        {/* TOUGHNESS: cleavage split */}
        <g transform={`translate(${-split * 26} ${split * 10}) rotate(${-split * 8} ${R.cx} ${R.cy})`}>
          <clipPath id="s5-cl"><path d={`M${R.cx - 200},${R.cy - 200} L${R.cx + 40},${R.cy - 200} L${R.cx - 40},${R.cy + 200} L${R.cx - 200},${R.cy + 200} Z`} /></clipPath>
          <g clipPath="url(#s5-cl)"><path d={gemD(R.cx, R.cy, 140)} fill={WC.paper} stroke={WC.ink} strokeWidth={18} strokeLinejoin="round" /><path d={gemCuts(R.cx, R.cy, 140)} fill={WC.ink} /></g>
        </g>
        <g transform={`translate(${split * 26} ${split * 10}) rotate(${split * 8} ${R.cx} ${R.cy})`}>
          <clipPath id="s5-cr"><path d={`M${R.cx + 40},${R.cy - 200} L${R.cx + 200},${R.cy - 200} L${R.cx + 200},${R.cy + 200} L${R.cx - 40},${R.cy + 200} Z`} /></clipPath>
          <g clipPath="url(#s5-cr)"><path d={gemD(R.cx, R.cy, 140)} fill={WC.paper} stroke={WC.ink} strokeWidth={18} strokeLinejoin="round" /><path d={gemCuts(R.cx, R.cy, 140)} fill={WC.ink} /></g>
        </g>
        <path d={`M${R.cx + 40},${R.cy - 170} L${R.cx - 40},${R.cy + 170}`} stroke={WC.ink} strokeWidth={4} strokeDasharray="16 10" opacity={1 - split * 0.4} />
        <g transform={`translate(${R.cx + 60} ${R.cy - 170}) rotate(${lerp(-60, 10, hit)})`}><path d={HAMMER} fill={WC.ink} /><path d="M-46,-162 H46 M-46,-192 H46" stroke={WC.paper} strokeWidth={4} /></g>
        {hit >= 1 && t < 32 ? <path d={wedge(R.cx + 30, R.cy - 180, R.cx + 90, R.cy - 230, 5) + wedge(R.cx + 50, R.cy - 160, R.cx + 120, R.cy - 170, 5) + wedge(R.cx + 10, R.cy - 190, R.cx + 20, R.cy - 260, 5)} fill={WC.ink} /> : null}
        <WoodText x={300} y={y + 112} t="HARDNESS" size={58} c={WC.paper} />
        <WoodText x={780} y={y + 112} t="TOUGHNESS" size={58} c={WC.paper} />
        <WoodText x={300} y={y + 680} t="resists scratching" size={36} />
        <WoodText x={300} y={y + 740} t="DIAMOND: TOP" size={40} />
        <WoodText x={780} y={y + 680} t="resists breaking" size={36} />
        <WoodText x={780} y={y + 740} t="DIAMOND: SPLITS" size={40} />
        <WoodText x={780} y={y + 790} t="along cleavage planes" size={28} />
      </WoodPanel>
    </g>
  );
};

const WEAK: [Mat, string, string, Pose][] = [
  ["steel", "STEEL", "HEAVY", { crouch: 0.25, la: 20, ra: 20, lb: 10, rb: 10 }],
  ["rubber", "RUBBER", "SOFT", { squash: 0.8, la: 18, ra: 18, lStretch: 1.15, rStretch: 1.15 }],
  ["glass", "GLASS", "FRAGILE", { la: 10, ra: 10 }],
  ["diamond", "DIAMOND", "BRITTLE", { la: 10, ra: 10 }],
];
const WeakBoard: React.FC<{ f: number; k: number }> = ({ f, k }) => (
  <g>
    <rect width={W} height={H} fill="#05060f" opacity={0.55 * k} />
    <WoodPanel x={50} y={lerp(1960, 420, k)} w={980} h={980} id="s5w">
      <rect x={66} y={lerp(1960, 420, k) + 16} width={948} height={120} fill={WC.ink} />
      <WoodText x={540} y={lerp(1960, 420, k) + 100} t="EVERY MATERIAL HAS A WEAKNESS" size={46} c={WC.paper} />
    </WoodPanel>
    {WEAK.map(([m, name, weak, pose], i) => {
      const x = 170 + i * 247, y0 = lerp(1960, 420, k);
      const ap = ramp(f, 262 + i * 12, 276 + i * 12);
      const j = joints(pose);
      return (
        <g key={m} opacity={ap}>
          <rect x={x - 112} y={y0 + 170} width={224} height={560} rx={6} fill="#1a1d2e" />
          <Body f={f} x={x} y={y0 + 690 + (1 - sm(ap)) * 30} s={0.48} pose={pose} from={m} to={m} id={`s5k${i}`} mood={m === "steel" ? "tired" : "neutral"} crack={m === "glass" || m === "diamond" ? { x: j.rE.x + 10, y: j.rE.y - 20, k: m === "glass" ? 0.9 : 0.5, seed: 3 + i, color: m === "glass" ? "#ffffff" : "#3d6f92" } : undefined} />
          <g filter="url(#s5w-ink)">
            <text x={x} y={y0 + 790} textAnchor="middle" fontFamily="Gloock" fontSize={40} fill={WC.ink}>{name}</text>
            <rect x={x - 104} y={y0 + 815} width={208} height={66} fill={WC.ink} />
            <text x={x} y={y0 + 862} textAnchor="middle" fontFamily="Anton" fontSize={42} letterSpacing={3} fill={WC.paper}>{weak}</text>
          </g>
        </g>
      );
    })}
  </g>
);
