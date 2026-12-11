// S2 YOU BECOME THE ONLY MOVING PERSON — Kai walks through the frozen rainy city: side-tracking past frozen traffic, a slow
// orbit around the stopped car and its frozen driver, an umbrella with a drop hanging inches above it, his hand nudging drops
// inside his personal time field, a bird frozen overhead (low angle), and a wide of the motionless city. Style 23 cut-out
// layers give the frozen pedestrians separate paper depth planes.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { ramp, sm, lerp, clamp, hash } from "../styles/ep37/kit";
import { BigDrop, Bird, Car, CutDefs, FreezeGrade, NightCity, PaperGrain, PaperPerson, Rain, Vignette, Wave } from "../styles/ep37/time";
import { Driver, KaiWalker } from "../components/x_s23";

const W = 1080, H = 1920;
const FROZEN: Wave[] = [{ f0: -100000, cx: 540, cy: 960, speed: 1000, kind: "stop" }];
// frozen sidewalk crowd (world x positions), paper cut-outs
const CROWD = [
  { x: 260, pose: "walk", coat: "#3d6b4f", s: 0.5 }, { x: 520, pose: "phone", coat: "#2c4a7a", s: 0.48 }, { x: 760, pose: "talk", coat: "#8c4a3a", s: 0.5 },
  { x: 1000, pose: "umbrella", coat: "#6a4c8c", s: 0.5 }, { x: 1260, pose: "walk", coat: "#c9a227", s: 0.47 }, { x: 1520, pose: "run", coat: "#1f6f8b", s: 0.5 },
  { x: 1780, pose: "phone", coat: "#a33a3a", s: 0.48 }, { x: 2040, pose: "walk", coat: "#3a5a3a", s: 0.5 }, { x: 2300, pose: "umbrella", coat: "#2a3a6a", s: 0.49 },
] as const;

const Street: React.FC<{ f: number; camX: number; kaiX: number; ph: number; showKai?: boolean; kaiH?: number; kaiY?: number; expr?: any }> = ({ f, camX, kaiX, ph, showKai = true, kaiH = 600, kaiY = 1790, expr }) => (
  <g>
    <NightCity f={f} ground={1240} px={-camX} id="s2c" />
    <Rain f={f} waves={FROZEN} n={260} seed={21} size={0.75} op={0.65} x0={-200} x1={3200} y0={-40} y1={1330} px={-camX} />
    <g transform={`translate(${-camX * 0.85} 0)`}>
      {CROWD.map((c, i) => <PaperPerson key={i} x={c.x} y={1305} s={c.s} t={40 + i * 9} pose={c.pose as any} coat={c.coat} seed={i + 3} frozen flip={i % 2 === 1} />)}
    </g>
    <g transform={`translate(${-camX} 0)`}>
      <Car x={2050} y={1470} s={0.6} c="#2f5d8a" t={33} flip id="s2car2" />
      <Car x={700} y={1640} s={0.95} c="#b5302b" t={20} id="s2car" />
      <Driver x={700} y={1640} s={0.95} />
      <Car x={2600} y={1650} s={0.95} c="#d9a441" t={51} id="s2car3" />
      <Driver x={2600} y={1650} s={0.95} />
      <Car x={1500} y={1960} s={1.25} c="#e0b43a" t={9} flip id="s2car4" />
      <Driver x={1500} y={1960} s={1.25} flip />
      {/* wet-road reflections of the frozen headlights */}
      {[[700, 1640], [2600, 1650]].map(([x, y], i) => <ellipse key={i} cx={x + 380} cy={y + 60} rx={160} ry={14} fill="#fff4d0" opacity={0.18} />)}
      {showKai ? <KaiWalker x={kaiX} y={kaiY} h={kaiH} phase={ph} f={f} id="s2kw" expr={expr ?? "neutral"} look={[1, 0]} /> : null}
    </g>
    <Rain f={f} waves={FROZEN} n={110} seed={25} size={1.5} op={0.8} x0={-200} x1={3200} y0={-80} y1={H} px={-camX * 1.15} />
  </g>
);

export const S2Walk: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const ph = f * 0.21; // Kai's walk cycle, continuous through the scene
  let body: React.ReactNode = null;
  if (f < 100) {
    // A: side-tracking shot, Kai walks between frozen cars
    const kaiX = 160 + f * 6.2;
    const camX = kaiX - 470;
    body = <Street f={f} camX={camX} kaiX={kaiX} ph={ph} expr={f > 60 ? "surprised" : "neutral"} />;
  } else if (f < 150) {
    // B: slow orbit around the stopped car — scale and lateral drift, driver frozen at the wheel
    const g = f - 100, k = g / 50;
    const sc = 2.5 + k * 0.4, ox = lerp(180, -60, k);
    body = (
      <g>
        <NightCity f={f} ground={1150} px={-400 - g * 6} id="s2b" />
        <Rain f={f} waves={FROZEN} n={200} seed={31} size={0.8} op={0.6} x0={-200} x1={2000} y0={-40} y1={1300} px={-g * 4} />
        <g transform={`translate(${540 + ox} 1420) scale(${sc}) translate(-700 -1640)`}>
          <Car x={700} y={1640} s={0.95} c="#b5302b" t={20} id="s2cb" />
          <Driver x={700} y={1640} s={0.95} />
        </g>
        {/* Kai crosses behind, small, in the far lane */}
        <KaiWalker x={-100 + g * 9} y={1240} h={330} phase={ph} f={f} id="s2kb" look={[-0.2, 0]} />
        <Rain f={f} waves={FROZEN} n={40} seed={33} size={3} op={0.8} x0={-100} x1={1400} y0={0} y1={H} px={-g * 9} />
      </g>
    );
  } else if (f < 205) {
    // C: umbrella pedestrian mid-step; one drop hangs inches above the canopy; Kai passes and looks up
    const g = f - 150;
    const kaiX = 1180 - g * 7;
    body = (
      <g>
        <NightCity f={f} ground={1180} px={-800 + g * 2} id="s2u" />
        <Rain f={f} waves={FROZEN} n={220} seed={41} size={0.9} op={0.7} y0={-40} y1={1300} px={g * 2} />
        <g transform={`translate(${g * 3} 0)`}>
          {[100, 330, 980].map((x, i) => <PaperPerson key={i} x={x} y={1240} s={0.55} t={60 + i * 13} pose={["walk", "talk", "phone"][i] as any} coat={["#3a5a3a", "#8c4a3a", "#2c4a7a"][i]} seed={i + 20} frozen />)}
        </g>
        <PaperPerson x={480 + g * 1.5} y={1820} s={1.55} t={28} pose="umbrella" coat="#6a4c8c" pants="#2a2f3a" seed={9} frozen />
        <g transform={`translate(${480 + g * 1.5} ${1820 - 430 * 1.55})`}>
          <ellipse cx={-19} cy={-6} rx={7} ry={9} fill="#1a120c" /><ellipse cx={19} cy={-6} rx={7} ry={9} fill="#1a120c" />
          <path d="M-30,-26 l20,-4 M30,-26 l-20,-4" stroke="#1a120c" strokeWidth={5} strokeLinecap="round" />
          <path d="M-14,34 Q0,40 14,34" stroke="#6a3020" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
        {/* the suspended drop just above the umbrella edge */}
        <g transform={`translate(${g * 1.5} 0)`}>
          <BigDrop x={700} y={905} r={40} />
          <circle cx={700} cy={905} r={80} fill="#ffd9a0" opacity={0.12 + 0.08 * Math.sin(f * 0.2)} />
          <path d="M700,955 V1000" stroke="#ffd9a0" strokeWidth={3} strokeDasharray="5 7" opacity={0.6} />
        </g>
        <KaiWalker x={kaiX} y={1880} h={760} phase={ph} dir={-1} f={f} id="s2kc" expr="surprised" look={[0.2, -0.8]} headTilt={-6} />
        <Rain f={f} waves={FROZEN} n={40} seed={43} size={2.6} op={0.8} y0={0} y1={H} px={g * 4} />
      </g>
    );
  } else if (f < 268) {
    // D: close-up — his hand glides through floating drops; drops inside his time field are nudged and drift, the rest stay frozen
    const g = f - 205;
    const hx = lerp(-160, 1180, g / 63), hy = 1000 + Math.sin(g * 0.08) * 60;
    const drops = Array.from({ length: 34 }, (_, i) => ({ x: 60 + hash(i * 2.3) * 960, y: 560 + hash(i * 4.1) * 900, r: 14 + hash(i * 7.7) * 26 }));
    body = (
      <g>
        <rect width={W} height={H} fill="#0b1220" />
        <g opacity={0.5}><NightCity f={f} ground={1500} px={-600 - g * 3} id="s2h" /></g>
        <rect width={W} height={H} fill="#0b1220" opacity={0.45} />
        {/* bokeh street lights */}
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={hash(i * 9) * 1080} cy={300 + hash(i * 5) * 1300} r={40 + hash(i) * 60} fill={i % 3 ? "#ffcf8a" : "#9fd6ff"} opacity={0.12} />)}
        {drops.map((d, i) => {
          // nearest approach of the hand so far → displacement away from the palm
          let best = 1e9, bx = 0, by = 0;
          for (let k = 0; k <= g; k += 2) { const x = lerp(-160, 1180, k / 63), y = 1000 + Math.sin(k * 0.08) * 60 - 160; const dd = Math.hypot(d.x - x, d.y - y); if (dd < best) { best = dd; bx = d.x - x; by = d.y - y; } }
          const R = 210, push = best < R ? (R - best) * 0.8 : 0;
          const nx = bx / (best || 1), ny = by / (best || 1);
          const drift = push > 0 ? Math.min(g, 40) * 0.6 : 0;
          const x = d.x + nx * (push + drift), y = d.y + ny * (push + drift) + (push > 0 ? drift * 0.6 : 0);
          return <g key={i}><BigDrop x={x} y={y} r={d.r} />{push > 0 ? <circle cx={x} cy={y} r={d.r * 2.2} fill="#9fdcff" opacity={0.14 + 0.1 * Math.sin(f * 0.3 + i)} /> : null}</g>;
        })}
        <circle cx={hx} cy={hy - 160} r={210} fill="none" stroke="#9fdcff" strokeWidth={2} strokeDasharray="6 14" opacity={0.35} />
        <Hand x={hx} y={hy} s={0.95} rot={80} curl={[0.15, 0.08, 0.06, 0.1, 0.14]} spread={0.5} back watch />
        <rect x={hx - 600} y={hy - 70} width={560} height={150} rx={70} fill="#1f2a48" stroke="#141820" strokeWidth={6} transform={`rotate(-10 ${hx} ${hy})`} />
      </g>
    );
  } else if (f < 316) {
    // E: low angle — a bird frozen mid-flight overhead; Kai looks up and starts to smile
    const g = f - 268;
    body = (
      <g>
        <defs><linearGradient id="s2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1424" /><stop offset="1" stopColor="#2b4266" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s2sky)" />
        {/* towers converging upward */}
        {[[-140, 380, "#121d30"], [180, 250, "#16233a"], [720, 300, "#121d30"], [960, 420, "#101a2a"]].map(([x, w, c], i) => (
          <g key={i}>
            <path d={`M${x},1920 L${(x as number) + (w as number)},1920 L${540 + ((x as number) + (w as number) - 540) * 0.35},0 L${540 + ((x as number) - 540) * 0.35},0 Z`} fill={c as string} />
            {Array.from({ length: 14 }, (_, k) => { const t = k / 14, yy = 1920 - t * 1800; const xl = lerp(x as number, 540 + ((x as number) - 540) * 0.35, t), xr = lerp((x as number) + (w as number), 540 + ((x as number) + (w as number) - 540) * 0.35, t); return <rect key={k} x={xl + (xr - xl) * 0.2} y={yy} width={(xr - xl) * 0.6} height={40 * (1 - t * 0.6)} fill="#ffd9a0" opacity={hash(i * 30 + k) > 0.45 ? 0.5 : 0.05} />; })}
          </g>
        ))}
        <Rain f={f} waves={FROZEN} n={140} seed={51} size={1.1} op={0.7} y0={0} y1={H} />
        <g transform={`translate(540 ${640 + g * 2}) rotate(-12)`}>
          <Bird x={0} y={0} s={7.5} t={7} c="#0c1220" />
          <ellipse cx={-30} cy={20} rx={30} ry={10} fill="#ffd9a0" opacity={0.12} />
        </g>
        {[[380, 560], [700, 820], [460, 900]].map(([x, y], i) => <BigDrop key={i} x={x} y={y + g * 2} r={18 + i * 4} />)}
        <CelFace who="kai" f={f} x={540} y={1560 - g * 1.5} s={1.25} expr="surprised" expr2="happy" mix={sm(ramp(g, 14, 34))} look={[0, -1]} tilt={-8} light="#9fdcff" id="s2e" />
      </g>
    );
  } else {
    // F: wide — Kai, the only moving thing, walks through the motionless city
    const g = f - 316;
    const camX = 300 + g * 1.5;
    body = (
      <g>
        <Street f={f} camX={camX} kaiX={camX + 380 + g * 3.5} ph={ph} kaiH={470} kaiY={1560} expr="happy" />
        <rect x={0} y={0} width={W} height={260} fill="#0b1424" opacity={0.0} />
      </g>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#05080e" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><CutDefs seed={2} /></defs>
        {body}
        <FreezeGrade k={1} />
        <Vignette k={0.5} />
        <PaperGrain op={0.1} />
      </svg>
    </AbsoluteFill>
  );
};
