// Scene 5 — What about suffering and death? Stained glass (35): the forbidden tree glowing in a rose
// window, four lancets of symbolic hardship that light up and then fade into the dark, Adam and Eve
// looking towards a distant Tree of Life, and finally an eternal-looking garden window (a possibility,
// not a promise).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Pt, blob, cam, clamp, ease, er, lerp, pop, ramp, rng } from "../kit/common";
import { Figure, Fruit, FruitGlowDef } from "../kit/chars";
import { Prop, birdD, flowerParts, treeParts } from "../kit/props";
import { ARCH, ArchFrame, Came, GL, GlassDefs, GlassLight, GlassWall, Shards, rosePanes } from "../kit/glass";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { wcue } from "../timing";

const C = {
  suffering: wcue(14, 3, "S5"), death: wcue(14, 5, "S5"),
  story: wcue(15, 0, "S5"), disob: wcue(15, 4, "S5"), hardship: wcue(15, 6, "S5"), expulsion: wcue(15, 8, "S5"), eden: wcue(15, 10, "S5"),
  without: wcue(16, 0, "S5"), humans: wcue(16, 4, "S5"), paradise: wcue(16, 8, "S5"), forever: wcue(16, 9, "S5"),
  leaves: wcue(17, 0, "S5"), imagining: wcue(17, 4, "S5"), poss: wcue(17, 6, "S5"),
};
// Shot windows (local frames) and cross-dissolves
const B0 = C.story - 6;               // lancets in
const C0 = C.without - 14;            // Adam, Eve and the Tree of Life
const D0 = C.leaves - 10;             // eternal garden window
const X = 16;                          // dissolve length

/* ---------- Pane sets (computed once) ---------- */
const PANES_A = rosePanes(540, 700, 3501, (ri, up, r) => (ri === 0 ? GL.gold : ri === 1 ? (r < 0.6 ? GL.gold : GL.red) : up < -0.3 ? (r < 0.6 ? GL.green : GL.teal) : r < 0.18 ? GL.red : r < 0.36 ? GL.violet : GL.blue));
const PANES_C = rosePanes(760, 860, 3507, (ri, up, r) => (ri <= 1 ? (r < 0.5 ? ["#f8f4e0", "#e8f2ff"] : GL.gold) : up < -0.15 ? (r < 0.5 ? GL.green : GL.teal) : r < 0.25 ? GL.violet : GL.blue));
const PANES_D = rosePanes(540, 760, 3519, (ri, up, r) => (ri <= 1 ? GL.gold : up < -0.2 ? (r < 0.55 ? GL.green : r < 0.8 ? GL.teal : GL.gold) : r < 0.2 ? GL.violet : r < 0.35 ? GL.gold : GL.blue));
const leadOf = (p: { d: string }[]) => p.map((q) => q.d).join(" ");
const LEAD_A = leadOf(PANES_A), LEAD_C = leadOf(PANES_C), LEAD_D = leadOf(PANES_D);

// Four tall lancets for the symbols of hardship
const LANCETS = [0, 1, 2, 3].map((i) => {
  const x0 = 70 + i * 240, w = 210, y0 = 420, y1 = 1200;
  return { x0, w, cx: x0 + w / 2, d: `M${x0},${y1} V${y0 + 110} C${x0},${y0 + 40} ${x0 + w * 0.3},${y0} ${x0 + w / 2},${y0 - 20} C${x0 + w * 0.7},${y0} ${x0 + w},${y0 + 40} ${x0 + w},${y0 + 110} V${y1} Z` };
});
const QUARRY = LANCETS.map((L, li) => {
  const r = rng(77 + li);
  const out: { d: string; c: string }[] = [];
  const cols = [["#2a3f7a", "#1d2f5e", "#34508f"], ["#3a2a5e", "#2a1d4a", "#4a3a78"], ["#20406b", "#2a5a7a", "#1a3050"], ["#3a2a40", "#2a1d30", "#4a3450"]][li];
  for (let y = 380; y < 1200; y += 70) for (let x = L.x0; x < L.x0 + L.w; x += 70) {
    const j = () => (r() - 0.5) * 14;
    out.push({ d: `M${x + j()},${y + j()} L${x + 70 + j()},${y + j()} L${x + 70 + j()},${y + 70 + j()} L${x + j()},${y + 70 + j()} Z`, c: cols[Math.floor(r() * 3)] });
  }
  return out;
});

const Glow: React.FC<{ x: number; y: number; r: number; c: string; o: number }> = ({ x, y, r, c, o }) => (
  <circle cx={x} cy={y} r={r} fill={c} opacity={o} filter="url(#gl-bloom)" />
);

/* ---------- Symbols (glass + leading) ---------- */
const Leaf: React.FC<{ k: number; f: number }> = ({ k, f }) => {
  const droop = 10 + 25 * k;
  return (
    <g transform={`rotate(${droop})`}>
      <path d="M0,-150 C70,-110 80,20 0,140 C-80,20 -70,-110 0,-150 Z" fill={k > 0.5 ? "#a8642a" : "#c89a3a"} stroke="#101014" strokeWidth={8} />
      <path d="M0,-150 C70,-110 80,20 0,140 C30,40 30,-60 0,-150 Z" fill="#7a3e1c" opacity={0.6 * k} />
      <path d="M0,-140 V130 M0,-60 L40,-90 M0,-10 L-44,-46 M0,40 L42,10 M0,80 L-36,52" stroke="#101014" strokeWidth={6} fill="none" />
      <path d={`M-20,${170 + (f % 60) * 4} l18,-10 l10,14 Z`} fill="#a8642a" stroke="#101014" strokeWidth={4} opacity={k} />
    </g>
  );
};
const Hourglass: React.FC<{ k: number }> = ({ k }) => (
  <g>
    <path d="M-80,-160 H80 M-80,160 H80" stroke="#101014" strokeWidth={22} strokeLinecap="round" />
    <path d="M-80,-160 H80" stroke="#f4b63a" strokeWidth={12} strokeLinecap="round" />
    <path d="M-80,160 H80" stroke="#f4b63a" strokeWidth={12} strokeLinecap="round" />
    <path d="M-62,-148 C-62,-60 -10,-30 -10,0 C-10,30 -62,60 -62,148 H62 C62,60 10,30 10,0 C10,-30 62,-60 62,-148 Z" fill="#cfe6f0" stroke="#101014" strokeWidth={8} />
    <path d={`M${-50 * (1 - k * 0.8)},${-130 + 110 * k} Q0,${-120 + 110 * k} ${50 * (1 - k * 0.8)},${-130 + 110 * k} L10,-14 H-10 Z`} fill="#f09a2a" stroke="#101014" strokeWidth={5} />
    <path d={`M-58,146 Q0,${146 - 90 * k} 58,146 Z`} fill="#f09a2a" stroke="#101014" strokeWidth={5} />
    <path d="M0,-8 V140" stroke="#f8cf5f" strokeWidth={4} strokeDasharray="6 10" strokeDashoffset={-k * 400} />
  </g>
);
const Storm: React.FC<{ k: number; f: number }> = ({ k, f }) => {
  const flash = Math.max(0, Math.sin(f * 0.9)) > 0.85 ? 1 : 0.55;
  return (
    <g>
      <path d={blob(0, -70, 100, 60, 41, 11, 0.15)} fill="#5a5470" stroke="#101014" strokeWidth={8} />
      <path d={blob(-30, -40, 70, 40, 42, 9, 0.15)} fill="#4a4460" stroke="#101014" strokeWidth={6} />
      <path d="M10,-20 L-20,50 H10 L-10,130 L50,30 H20 L40,-20 Z" fill="#f8cf5f" opacity={flash * k + (1 - k) * 0.3} stroke="#101014" strokeWidth={7} />
      {[-60, -30, 60, 80].map((x, i) => <path key={i} d={`M${x},${10 + ((f * 6 + i * 30) % 140)} l-10,30`} stroke="#9ac0e8" strokeWidth={6} opacity={k} strokeLinecap="round" />)}
    </g>
  );
};
const Gate: React.FC<{ k: number }> = ({ k }) => {
  const open = 1 - ease(k);
  return (
    <g>
      <path d="M-90,160 V-60 C-90,-140 90,-140 90,-60 V160" fill="#f8cf5f" stroke="#101014" strokeWidth={8} />
      <path d="M-70,160 V-50 C-70,-110 70,-110 70,-50 V160 Z" fill="#fff6d8" opacity={0.3 + 0.7 * open} />
      <g transform={`translate(-70 0) scale(${0.08 + 0.92 * (1 - open)} 1)`}><path d="M0,160 V-60 C10,-100 40,-112 70,-112 V160 Z" fill="#1f8a57" stroke="#101014" strokeWidth={7} /></g>
      <g transform={`translate(70 0) scale(${-(0.08 + 0.92 * (1 - open))} 1)`}><path d="M0,160 V-60 C10,-100 40,-112 70,-112 V160 Z" fill="#14704f" stroke="#101014" strokeWidth={7} /></g>
      <path d="M-110,160 H110" stroke="#101014" strokeWidth={10} />
    </g>
  );
};

/* ---------- Shot A: the forbidden tree in the rose window ---------- */
const ShotA: React.FC<{ f: number }> = ({ f }) => {
  const dim = ease(ramp(f, C.suffering, C.death + 20));
  const s = lerp(1.0, 1.18, er(f, 0, B0 + X));
  const crack = ease(ramp(f, C.death - 4, C.death + 18));
  return (
    <g transform={cam(s, 540, 760, 540, 860)}>
      <g opacity={0.75} filter="url(#gl-bloom)"><g clipPath="url(#gl-arch)">{PANES_A.map((p, i) => <path key={i} d={p.d} fill={p.c} />)}</g></g>
      <g clipPath="url(#gl-arch)">
        {PANES_A.map((p, i) => <path key={i} d={p.d} fill={p.c} opacity={0.86 + 0.14 * Math.sin(f * 0.07 + p.ph)} />)}
        <rect x={0} y={0} width={1080} height={1920} fill="#0a0820" opacity={0.45 * dim} style={{ mixBlendMode: "multiply" }} />
        <Came d={LEAD_A} w={9} />
        <g transform="translate(540 1330) scale(1.55)">
          <Prop parts={treeParts("forbidden", 3, "glass")} mode="glass" />
          <Shards id="s5a-sh" d="M-300,-396 a300,200 0 1,0 600,0 a300,200 0 1,0 -600,0 Z" seed={12} n={9} box={[-300, -600, 300, -200]} w={5} />
          <Fruit x={70} y={-320} s={1.15} mode="glass" glow={0.8 + 0.2 * Math.sin(f * 0.15)} />
        </g>
        {/* A crack creeps across the glass on "death" */}
        <path d="M980,560 L860,640 L880,700 L760,780 L790,830 L680,900" fill="none" stroke="#101014" strokeWidth={6} strokeDasharray={600} strokeDashoffset={600 * (1 - crack)} />
        <path d="M860,640 L940,720 M760,780 L700,740" fill="none" stroke="#101014" strokeWidth={4} strokeDasharray={200} strokeDashoffset={200 * (1 - crack)} />
        <GlassLight k={1 - 0.5 * dim} />
      </g>
      <ArchFrame />
    </g>
  );
};

/* ---------- Shot B: four lancets of hardship ---------- */
const ShotB: React.FC<{ f: number }> = ({ f }) => {
  const at = [C.story + 4, C.disob, C.hardship, C.expulsion - 4];
  const fade = ease(ramp(f, C.eden - 6, C0 + X));
  const s = lerp(1.08, 0.94, er(f, B0, C0 + X));
  return (
    <g transform={cam(s, 540, 820, 540, 860)}>
      {LANCETS.map((L, i) => {
        const k = ease(ramp(f, at[i] - 4, at[i] + 14));
        return (
          <g key={i}>
            <clipPath id={`s5-l${i}`}><path d={L.d} /></clipPath>
            <g opacity={0.6 * k} filter="url(#gl-bloom)"><path d={L.d} fill={["#c89a3a", "#f09a2a", "#6b3bb0", "#1f8a57"][i]} /></g>
            <g clipPath={`url(#s5-l${i})`}>
              {QUARRY[i].map((q, j) => <path key={j} d={q.d} fill={q.c} opacity={0.35 + 0.65 * k} />)}
              <Came d={leadOf(QUARRY[i])} w={6} />
              <g transform={`translate(${L.cx} ${800 + (1 - k) * 30}) scale(${0.88 * (0.85 + 0.15 * pop(f - at[i], 16))})`} opacity={k}>
                {i === 0 ? <Leaf k={ramp(f, at[0], at[0] + 80)} f={f} /> : i === 1 ? <Hourglass k={ramp(f, at[1], at[1] + 160)} /> : i === 2 ? <Storm k={k} f={f} /> : <Gate k={ramp(f, at[3], at[3] + 30)} />}
              </g>
              <GlassLight k={0.9} />
              <rect x={0} y={0} width={1080} height={1920} fill="#05040a" opacity={0.75 * fade} />
            </g>
            <path d={L.d} fill="none" stroke="#0b0b0e" strokeWidth={22} />
            <path d={L.d} fill="none" stroke="#5a4e3f" strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------- Shot C: Adam & Eve look toward the Tree of Life ---------- */
const HILL = "M60,1140 C260,1060 480,1100 640,1050 C780,1010 900,1040 1020,1020 V1500 H60 Z";
const ShotC: React.FC<{ f: number }> = ({ f }) => {
  const t = er(f, C0, D0 + X);
  const s = lerp(1.25, 1.05, t);
  const fx = lerp(400, 700, t), fy = lerp(1010, 900, t);
  const life = ease(ramp(f, C.paradise - 10, C.forever + 20));
  return (
    <g transform={cam(s, fx, fy, 540, 860)}>
      <g opacity={0.75} filter="url(#gl-bloom)"><g clipPath="url(#gl-arch)">{PANES_C.map((p, i) => <path key={i} d={p.d} fill={p.c} />)}</g></g>
      <g clipPath="url(#gl-arch)">
        {PANES_C.map((p, i) => <path key={i} d={p.d} fill={p.c} opacity={(0.82 + 0.18 * Math.sin(f * 0.06 + p.ph)) * (p.ring <= 1 ? 0.75 + 0.25 * life : 1)} />)}
        <Came d={LEAD_C} w={9} />
        {/* Rays from the Tree of Life */}
        <g opacity={0.25 + 0.55 * life} style={{ mixBlendMode: "screen" }}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * Math.PI * 2 + f * 0.004;
            return <path key={i} d={`M760,640 L${760 + Math.cos(a - 0.08) * 900},${640 + Math.sin(a - 0.08) * 900} L${760 + Math.cos(a + 0.08) * 900},${640 + Math.sin(a + 0.08) * 900} Z`} fill="#fff6d8" opacity={0.35} />;
          })}
        </g>
        <path d={HILL} fill="#1f8a57" stroke="#101014" strokeWidth={9} />
        <Shards id="s5c-hill" d={HILL} seed={5} n={10} box={[60, 1020, 1020, 1500]} />
        <g transform={`translate(760 1060) scale(${0.62 + 0.04 * life})`}>
          <Prop parts={treeParts("life", 9, "glass")} mode="glass" />
          <Shards id="s5c-life" d="M-260,-504 a260,220 0 1,0 520,0 a260,220 0 1,0 -520,0 Z" seed={21} n={8} box={[-260, -720, 260, -280]} w={5} />
        </g>
        <Figure who="eve" mode="glass" x={420} y={1250} s={0.8} pose={{ look: 0.9, mouth: life > 0.3 ? "soft" : "flat", brow: 0.3 * life, armR: 22 }} />
        <Figure who="adam" mode="glass" x={250} y={1260} s={0.84} pose={{ look: 0.9, mouth: "soft", armR: lerp(12, 34, life), elbR: 30, brow: 0.4 * life }} />
        <GlassLight k={1} />
      </g>
      <ArchFrame />
    </g>
  );
};

/* ---------- Shot D: an eternal-looking garden window ---------- */
const GROUND = "M90,1180 C300,1120 500,1160 700,1120 C820,1100 920,1110 990,1100 V1420 H90 Z";
const ShotD: React.FC<{ f: number }> = ({ f }) => {
  const t = er(f, D0, D0 + 160);
  const s = lerp(1.15, 0.9, t);
  const shimmer = ease(ramp(f, C.imagining, C.poss + 30));
  return (
    <g transform={cam(s, 540, 820, 540, 880)}>
      <g opacity={0.8 + 0.2 * shimmer} filter="url(#gl-bloom)"><g clipPath="url(#gl-arch)">{PANES_D.map((p, i) => <path key={i} d={p.d} fill={p.c} />)}</g></g>
      <g clipPath="url(#gl-arch)">
        {PANES_D.map((p, i) => {
          // a wave of light running outward through the rings
          const w = Math.max(0, Math.sin(f * 0.08 - p.ring * 0.9)) * shimmer;
          return <path key={i} d={p.d} fill={p.c} opacity={0.82 + 0.18 * Math.sin(f * 0.07 + p.ph) + 0.0 * w} />;
        })}
        {PANES_D.map((p, i) => {
          const w = Math.max(0, Math.sin(f * 0.08 - p.ring * 0.9)) * shimmer;
          return w > 0.05 ? <path key={`w${i}`} d={p.d} fill="#fff6d8" opacity={0.35 * w} /> : null;
        })}
        <Came d={LEAD_D} w={9} />
        <path d={GROUND} fill="#14704f" stroke="#101014" strokeWidth={9} />
        <Shards id="s5d-gr" d={GROUND} seed={8} n={9} box={[90, 1100, 990, 1420]} />
        <g transform="translate(540 1150) scale(0.78)">
          <Prop parts={treeParts("life", 13, "glass")} mode="glass" />
          <Shards id="s5d-life" d="M-260,-504 a260,220 0 1,0 520,0 a260,220 0 1,0 -520,0 Z" seed={23} n={8} box={[-260, -720, 260, -280]} w={5} />
        </g>
        {[[170, 1250, "pink"], [290, 1300, "yellow"], [420, 1240, "white"], [660, 1250, "violet"], [800, 1300, "pink"], [920, 1240, "yellow"]].map(([x, y, c], i) => (
          <Prop key={i} parts={flowerParts("glass", 0, 0, 1, c as "pink", Math.sin(f * 0.05 + i))} mode="glass" x={x as number} y={y as number} s={1.4} />
        ))}
        {[0, 1, 2].map((i) => (
          <path key={i} d={birdD(0.4 + 0.6 * Math.abs(Math.sin(f * 0.18 + i)))} transform={`translate(${200 + ((f * 2 + i * 260) % 700)} ${520 + i * 50})`} fill="none" stroke="#101014" strokeWidth={10} strokeLinecap="round" />
        ))}
        <Figure who="adam" mode="glass" x={lerp(300, 380, t)} y={1360} s={0.42} pose={{ walk: f * 0.12, look: 0.8, mouth: "smile" }} />
        <Figure who="eve" mode="glass" x={lerp(380, 460, t)} y={1365} s={0.41} pose={{ walk: f * 0.12 + 1, look: 0.8, mouth: "smile" }} />
        <GlassLight k={1} />
      </g>
      <ArchFrame />
    </g>
  );
};

export const S5Forever: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // Light behind the glass drifts across, like the sun moving outside.
  const lx = lerp(260, 820, ramp(f, 0, dur)), ly = lerp(260, 520, ramp(f, 0, dur));
  const aOp = 1 - ease(ramp(f, B0, B0 + X));
  const bOp = ease(ramp(f, B0, B0 + X)) * (1 - ease(ramp(f, C0, C0 + X)));
  const cOp = ease(ramp(f, C0, C0 + X)) * (1 - ease(ramp(f, D0, D0 + X)));
  const dOp = ease(ramp(f, D0, D0 + X));
  return (
    <AbsoluteFill style={{ background: "#14110f" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <GlassDefs lx={lx} ly={ly} />
          <FruitGlowDef />
        </defs>
        <GlassWall />
        {aOp > 0.001 ? <g opacity={aOp}><ShotA f={f} /></g> : null}
        {bOp > 0.001 ? <g opacity={bOp}><ShotB f={f} /></g> : null}
        {cOp > 0.001 ? <g opacity={cOp}><ShotC f={f} /></g> : null}
        {dOp > 0.001 ? <g opacity={dOp}><ShotD f={f} /></g> : null}
        {/* Floor vignette so subtitles sit on dark stone */}
        <rect x={0} y={1440} width={1080} height={480} fill="#0b0907" opacity={0.5} />
      </svg>
      <Title text="WOULD HUMANS LIVE FOREVER?" f={f} from={C.without} to={D0 + 4} look="glass" y={150} size={70} />
      <LightCut f={f} dur={dur} />
    </AbsoluteFill>
  );
};
