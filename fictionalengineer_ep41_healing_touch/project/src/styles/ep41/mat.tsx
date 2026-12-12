// Ep36 material kit: a posable full-body figure (Rayan / Leah) that can be drawn as a person or as a material,
// with a continuous transformation wave that travels across the body (never a flash), plus the four styles' building blocks:
//   Style 34 Art Deco (craft.tsx ArtDeco): gold gradient with shimmer, stepped arch frame, sunburst fan, chevrons.
//   Style 28 Woodcut (print.tsx Woodcut): ink/paper palette, gouge wedges, wc-ink displacement + grain filter, 3-frame hold.
//   Style 27 Shadow Puppet (paper.tsx ShadowPuppet): lamp-lit cloth gradient + weave, black jointed leather with pins/rods, petal/diamond perforations.
//   Style 57 Low-poly island (island-and-bricks.ts draw57): flat-shaded facets with per-face jitter and the L57 sun light (see lowpoly.ts).
import React from "react";
import { CelFace, Expr, LOOK } from "../../components/cel";
import { clamp, hash, lerp, sm, W, H } from "./kit";

export type Mat = "human" | "steel" | "rubber" | "glass" | "stone" | "diamond" | "puppet" | "gold" | "water" | "ice";
export const MAT_NAME: Record<Mat, string> = { human: "HUMAN", steel: "STEEL", rubber: "RUBBER", glass: "GLASS", stone: "STONE", diamond: "DIAMOND", puppet: "", gold: "GOLD", water: "WATER", ice: "ICE" };
export const MAT_COL: Record<Mat, string> = { human: "#c08257", steel: "#c9d2dc", rubber: "#e2502c", glass: "#9fe4ff", stone: "#8b857c", diamond: "#e9fbff", puppet: "#0d0907", gold: "#d7ae57", water: "#5fc8f0", ice: "#dff4ff" };

/* ======================= pose / skeleton ======================= */
// Local frame: feet on y=0, head top near y=-1000, x=0 centre, front view. Angles in degrees.
// arm a: 0 hanging down … 90 sideways … 180 straight up (outward = away from body); b: elbow bend (+ = forearm folds up/in).
export type Pose = {
  la?: number; lb?: number; ra?: number; rb?: number; // arms
  ll?: number; lk?: number; rl?: number; rk?: number; // legs: hip spread, knee bend (+ = knee out)
  lStretch?: number; rStretch?: number; legStretch?: number; // rubber
  squash?: number; // 1 = normal, <1 squashed, >1 stretched (about the feet)
  lean?: number; // whole-body rotation about the feet
  crouch?: number; // 0..1 lowers the hips (knees bend outward)
  headTilt?: number;
};
type J = { x: number; y: number };
const dir = (deg: number, side: number) => { const r = (deg * Math.PI) / 180; return { x: side * Math.sin(r), y: Math.cos(r) }; };
export const joints = (p: Pose, who: keyof typeof LOOK = "julian") => {
  const sc = who === "kid" ? 0.62 : LOOK[who].fem ? 0.94 : 1;
  const crouch = p.crouch ?? 0;
  const hipY = (-470 + crouch * 120) * sc;
  const shY = (-700 + crouch * 120) * sc, shX = (LOOK[who].fem ? 82 : 96) * (who === "kid" ? 0.66 : 1);
  const arm = (side: number, a: number, b: number, st: number) => {
    const s = { x: side * shX, y: shY };
    const d1 = dir(a, side), up = 160 * sc * st;
    const e = { x: s.x + d1.x * up, y: s.y + d1.y * up };
    const d2 = dir(a + b, side), fo = 150 * sc * st;
    const h = { x: e.x + d2.x * fo, y: e.y + d2.y * fo };
    return [s, e, h];
  };
  const leg = (side: number, a: number, k: number, st: number) => {
    const hp = { x: side * 52 * sc, y: hipY };
    const ka = a + 14 * crouch + k;
    const d1 = dir(ka, side), th = 235 * sc * st;
    const kn = { x: hp.x + d1.x * th, y: hp.y + d1.y * th };
    const ft = { x: side * (52 * sc + Math.sin((a * Math.PI) / 180) * 470 * sc * st), y: 0 };
    // keep the foot on the floor: shin goes from knee to foot
    return [hp, kn, ft];
  };
  const [lS, lE, lH] = arm(-1, p.la ?? 8, p.lb ?? 8, p.lStretch ?? 1);
  const [rS, rE, rH] = arm(1, p.ra ?? 8, p.rb ?? 8, p.rStretch ?? 1);
  const [lP, lK, lF] = leg(-1, p.ll ?? 4, p.lk ?? 0, p.legStretch ?? 1);
  const [rP, rK, rF] = leg(1, p.rl ?? 4, p.rk ?? 0, p.legStretch ?? 1);
  const head = { x: 0, y: shY - 160 * sc };
  return { lS, lE, lH, rS, rE, rH, lP, lK, lF, rP, rK, rF, head, shY, hipY, sc };
};
export const handWorld = (p: Pose, side: "l" | "r", x: number, y: number, s: number, who: keyof typeof LOOK = "julian") => {
  const j = joints(p, who); const h = side === "l" ? j.lH : j.rH;
  const sq = p.squash ?? 1; const lean = ((p.lean ?? 0) * Math.PI) / 180;
  const hx = h.x / Math.sqrt(sq), hy = h.y * sq;
  return { x: x + s * (hx * Math.cos(lean) - hy * Math.sin(lean)), y: y + s * (hx * Math.sin(lean) + hy * Math.cos(lean)) };
};

const cap = (a: J, b: J, c?: J) => (c ? `M${a.x.toFixed(1)},${a.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)} L${c.x.toFixed(1)},${c.y.toFixed(1)}` : `M${a.x.toFixed(1)},${a.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)}`);

// Shape list of the body (used for masks and for material fills). Strokes = limbs, fills = torso/head.
const torsoD = (j: ReturnType<typeof joints>) => {
  const s = j.sc;
  return `M${j.lS.x - 26},${j.shY - 8} C${-60 * s},${j.shY - 34} ${60 * s},${j.shY - 34} ${j.rS.x + 26},${j.shY - 8} L${j.rS.x + 14},${j.shY + 90} L${70 * s},${j.hipY + 20} L${-70 * s},${j.hipY + 20} L${j.lS.x - 14},${j.shY + 90} Z`;
};
const Shapes: React.FC<{ j: ReturnType<typeof joints>; c: string; grow?: number; head?: boolean }> = ({ j, c, grow = 0, head = true }) => {
  const s = j.sc;
  return (
    <g>
      <path d={cap(j.lP, j.lK, j.lF)} stroke={c} strokeWidth={84 * s + grow} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={cap(j.rP, j.rK, j.rF)} stroke={c} strokeWidth={84 * s + grow} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={j.lF.x - 18} cy={-14} rx={64 * s + grow / 2} ry={26 + grow / 2} fill={c} />
      <ellipse cx={j.rF.x + 18} cy={-14} rx={64 * s + grow / 2} ry={26 + grow / 2} fill={c} />
      <path d={torsoD(j)} fill={c} stroke={c} strokeWidth={grow + 0.01} strokeLinejoin="round" />
      <path d={cap(j.lS, j.lE, j.lH)} stroke={c} strokeWidth={70 * s + grow} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={cap(j.rS, j.rE, j.rH)} stroke={c} strokeWidth={70 * s + grow} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={j.lH.x} cy={j.lH.y} r={34 * s + grow / 2} fill={c} />
      <circle cx={j.rH.x} cy={j.rH.y} r={34 * s + grow / 2} fill={c} />
      <rect x={-26 * s - grow / 2} y={j.head.y + 40} width={52 * s + grow} height={j.shY - j.head.y - 30} fill={c} />
      {head ? <ellipse cx={0} cy={j.head.y - 8} rx={70 * s + grow / 2} ry={88 * s + grow / 2} fill={c} /> : null}
    </g>
  );
};

/* ======================= human (clothed) ======================= */
const Human: React.FC<{ j: ReturnType<typeof joints>; who: keyof typeof LOOK; f: number; expr?: Expr; expr2?: Expr; mix?: number; look?: [number, number]; id: string; sweat?: number; faceTurn?: number }> = ({ j, who, f, expr, expr2, mix, look, id, sweat, faceTurn }) => {
  const L = LOOK[who];
  const isR = !L.fem;
  const jeans = L.pants ?? "#2e3038", shoe = L.shoe ?? "#141416", sole = L.sole ?? "#5a5c62";
  const ink = "#1e1a17";
  const s = j.sc;
  const limb = (d: string, w: number, c: string) => (<g><path d={d} stroke={ink} strokeWidth={w + 9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>);
  return (
    <g>
      {limb(cap(j.lP, j.lK, j.lF), 80 * s, jeans)}
      {limb(cap(j.rP, j.rK, j.rF), 80 * s, jeans)}
      {[[j.lF.x - 18, -1], [j.rF.x + 18, 1]].map(([x, sd], i) => (
        <g key={i}><ellipse cx={x} cy={-16} rx={62 * s} ry={26} fill={shoe} stroke={ink} strokeWidth={5} /><path d={`M${x - 58 * s},-6 H${x + 58 * s}`} stroke={sole} strokeWidth={7} strokeLinecap="round" /></g>
      ))}
      <path d={torsoD(j)} fill={L.jacket} stroke={ink} strokeWidth={6} strokeLinejoin="round" />
      {/* open jacket showing the top */}
      <path d={`M${-34 * s},${j.shY - 26} L${34 * s},${j.shY - 26} L${40 * s},${j.hipY + 14} L${-40 * s},${j.hipY + 14} Z`} fill={L.tee} stroke={ink} strokeWidth={4} />
      <path d={`M${-34 * s},${j.shY - 26} L${-8 * s},${j.shY + 150} M${34 * s},${j.shY - 26} L${8 * s},${j.shY + 150}`} stroke={L.jacketH} strokeWidth={5} opacity={0.6} />
      <path d={`M${-64 * s},${j.hipY + 10} H${64 * s}`} stroke={ink} strokeWidth={5} opacity={0.6} />
      {who === "leila" ? <g><path d={`M${-50 * s},${j.shY - 20} L${60 * s},${j.hipY - 20}`} stroke="#6a4a32" strokeWidth={8 * s} strokeLinecap="round" /><rect x={40 * s} y={j.hipY - 40} width={56 * s} height={46 * s} rx={8} fill="#8a5a3a" stroke={ink} strokeWidth={4} /></g> : null}
      {limb(cap(j.lS, j.lE, j.lH), 66 * s, L.jacket)}
      {limb(cap(j.rS, j.rE, j.rH), 66 * s, L.jacket)}
      <path d={cap(j.lS, j.lE, j.lH)} stroke={L.jacketH} strokeWidth={10} fill="none" opacity={0.35} transform="translate(-10 0)" strokeLinecap="round" />
      <circle cx={j.lH.x} cy={j.lH.y} r={32 * s} fill={L.skin} stroke={ink} strokeWidth={5} />
      <circle cx={j.rH.x} cy={j.rH.y} r={32 * s} fill={L.skin} stroke={ink} strokeWidth={5} />
      {who === "julian" ? <circle cx={lerp(j.lE.x, j.lH.x, 0.86)} cy={lerp(j.lE.y, j.lH.y, 0.86)} r={14} fill="#17171b" stroke="#55585f" strokeWidth={3} /> : null}
      <rect x={-24 * s} y={j.head.y + 60} width={48 * s} height={j.shY - j.head.y - 50} fill={L.skin} stroke={ink} strokeWidth={5} />
      <g transform={`rotate(${0} 0 ${j.head.y})`}>
        <CelFace who={who} f={f} x={0} y={j.head.y - 6} s={0.42 * s} expr={expr} expr2={expr2} mix={mix} look={look} id={id} sweat={sweat} turn={faceTurn} />
      </g>
    </g>
  );
};

/* ======================= materials ======================= */
const MatDefs: React.FC<{ id: string; m: Mat; f: number; j: ReturnType<typeof joints> }> = ({ id, m, f, j }) => {
  const sh = (Math.sin(f * 0.07) + 1) / 2;
  if (m === "steel")
    return (
      <>
        <linearGradient id={`${id}-p`} gradientUnits="userSpaceOnUse" x1={-260} y1={-1000} x2={260} y2={-700}>
          <stop offset="0" stopColor="#2f353d" /><stop offset={0.16 + sh * 0.06} stopColor="#dfe6ee" /><stop offset="0.3" stopColor="#f8fbfd" />
          <stop offset="0.44" stopColor="#7c8794" /><stop offset="0.56" stopColor="#3a414a" /><stop offset={0.7 + sh * 0.05} stopColor="#c3ccd6" />
          <stop offset="0.86" stopColor="#f2f6f9" /><stop offset="1" stopColor="#59626d" />
        </linearGradient>
        <linearGradient id={`${id}-q`} gradientUnits="userSpaceOnUse" x1={0} y1={-1000} x2={0} y2={0}>
          <stop offset="0" stopColor="#fff" stopOpacity={0.5} /><stop offset="0.35" stopColor="#fff" stopOpacity={0} /><stop offset="0.7" stopColor="#0b0e12" stopOpacity={0} /><stop offset="1" stopColor="#0b0e12" stopOpacity={0.45} />
        </linearGradient>
      </>
    );
  if (m === "gold")
    return (
      <linearGradient id={`${id}-p`} gradientUnits="userSpaceOnUse" x1={-260} y1={-1000} x2={260} y2={-600}>
        <stop offset="0" stopColor="#7c5a1e" /><stop offset={0.18 + sh * 0.1} stopColor="#f7e6a8" /><stop offset="0.42" stopColor="#c3913c" /><stop offset={0.62 + sh * 0.1} stopColor="#fbeeb9" /><stop offset="1" stopColor="#6d4c18" />
      </linearGradient>
    );
  if (m === "rubber")
    return (
      <linearGradient id={`${id}-p`} gradientUnits="userSpaceOnUse" x1={-200} y1={0} x2={200} y2={0}>
        <stop offset="0" stopColor="#7e1f10" /><stop offset="0.3" stopColor="#e2502c" /><stop offset="0.55" stopColor="#f0704a" /><stop offset="0.8" stopColor="#c43a1d" /><stop offset="1" stopColor="#6c1a0c" />
      </linearGradient>
    );
  if (m === "water")
    return (
      <>
        <linearGradient id={`${id}-p`} gradientUnits="userSpaceOnUse" x1={-240} y1={-1000} x2={240} y2={0}>
          <stop offset="0" stopColor="#bfeaff" stopOpacity={0.62} /><stop offset="0.35" stopColor="#4fb6e6" stopOpacity={0.42} />
          <stop offset="0.7" stopColor="#1f7fb8" stopOpacity={0.5} /><stop offset="1" stopColor="#0f5a8c" stopOpacity={0.62} />
        </linearGradient>
      </>
    );
  if (m === "ice")
    return (
      <linearGradient id={`${id}-p`} gradientUnits="userSpaceOnUse" x1={-240} y1={-1000} x2={240} y2={0}>
        <stop offset="0" stopColor="#ffffff" stopOpacity={0.9} /><stop offset="0.5" stopColor="#cfeeff" stopOpacity={0.8} /><stop offset="1" stopColor="#8ccbe8" stopOpacity={0.85} />
      </linearGradient>
    );
  if (m === "glass")
    return (
      <linearGradient id={`${id}-p`} gradientUnits="userSpaceOnUse" x1={-220} y1={-1000} x2={220} y2={0}>
        <stop offset="0" stopColor="#dff6ff" stopOpacity={0.42} /><stop offset="0.4" stopColor="#9fe4ff" stopOpacity={0.12} /><stop offset="0.7" stopColor="#c9f0ff" stopOpacity={0.22} /><stop offset="1" stopColor="#6fc8ee" stopOpacity={0.34} />
      </linearGradient>
    );
  if (m === "stone")
    return (
      <linearGradient id={`${id}-p`} gradientUnits="userSpaceOnUse" x1={-220} y1={-1000} x2={220} y2={0}>
        <stop offset="0" stopColor="#a39d93" /><stop offset="0.5" stopColor="#857f76" /><stop offset="1" stopColor="#5d5850" />
      </linearGradient>
    );
  if (m === "diamond")
    return (
      <linearGradient id={`${id}-p`} gradientUnits="userSpaceOnUse" x1={-220} y1={-1000} x2={220} y2={0}>
        <stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#cdeffd" /><stop offset="1" stopColor="#9fd2f0" />
      </linearGradient>
    );
  return null;
};

// Precomputed detail geometry
const FACETS = (() => {
  // low-poly triangle field over the figure's box, jittered grid, Delaunay-like split
  const out: { d: string; n: number; cx: number; cy: number }[] = [];
  const step = 58, x0 = -330, x1 = 330, y0 = -1060, y1 = 40;
  const cols = Math.ceil((x1 - x0) / step) + 1, rows = Math.ceil((y1 - y0) / step) + 1;
  const pt = (c: number, r: number) => ({ x: x0 + c * step + (hash(c * 31 + r * 7.3) - 0.5) * step * 0.7, y: y0 + r * step + (hash(c * 11.1 + r * 3.7 + 5) - 0.5) * step * 0.7 });
  for (let r = 0; r < rows - 1; r++) for (let c = 0; c < cols - 1; c++) {
    const a = pt(c, r), b = pt(c + 1, r), cc = pt(c + 1, r + 1), d = pt(c, r + 1);
    const tris = (c + r) % 2 ? [[a, b, cc], [a, cc, d]] : [[a, b, d], [b, cc, d]];
    tris.forEach((t, k) => out.push({ d: `M${t[0].x.toFixed(1)},${t[0].y.toFixed(1)} L${t[1].x.toFixed(1)},${t[1].y.toFixed(1)} L${t[2].x.toFixed(1)},${t[2].y.toFixed(1)} Z`, n: hash(r * 97 + c * 13 + k), cx: (t[0].x + t[1].x + t[2].x) / 3, cy: (t[0].y + t[1].y + t[2].y) / 3 }));
  }
  return out;
})();
const SPECK = Array.from({ length: 420 }, (_, i) => ({ x: (hash(i * 3.1) - 0.5) * 600, y: -1050 + hash(i * 7.7) * 1070, r: 2 + hash(i * 1.3) * 6, c: hash(i * 5.5) }));
const DIA_COL = ["#ffffff", "#e6f8ff", "#bfe8fb", "#9fd2f0", "#d9d2ff", "#f4fdff", "#8cc4e6", "#ffffff", "#c8f1ff"];
const STONE_COL = ["#8f8980", "#7d776e", "#a29b90", "#6c675f", "#958e84"];

// Detail layers drawn inside the figure mask.
const MatDetail: React.FC<{ id: string; m: Mat; f: number; j: ReturnType<typeof joints>; crack?: CrackSpec; deco?: number }> = ({ id, m, f, j, crack, deco = 1 }) => {
  if (m === "steel" || m === "gold") {
    const t = f * 2.2;
    return (
      <g>
        <rect x={-400} y={-1100} width={800} height={1150} fill={`url(#${id}-q)`} opacity={m === "steel" ? 1 : 0.5} />
        {/* moving horizon reflection bands, like brushed chrome */}
        {[0, 1, 2].map((k) => { const y = ((t + k * 380) % 1300) - 1100; return <rect key={k} x={-400} y={y} width={800} height={22 + k * 10} fill="#ffffff" opacity={0.16} transform={`skewY(-14)`} />; })}
        {[-1, 1].map((sd) => <path key={sd} d={cap(sd < 0 ? j.lS : j.rS, sd < 0 ? j.lE : j.rE, sd < 0 ? j.lH : j.rH)} stroke="#ffffff" strokeWidth={9} opacity={0.65} fill="none" strokeLinecap="round" transform={`translate(${-sd * 14} 0)`} />)}
        {[-1, 1].map((sd) => <path key={sd} d={cap(sd < 0 ? j.lP : j.rP, sd < 0 ? j.lK : j.rK, sd < 0 ? j.lF : j.rF)} stroke="#ffffff" strokeWidth={10} opacity={0.5} fill="none" strokeLinecap="round" transform={`translate(${-sd * 18} 0)`} />)}
        {m === "steel" && deco > 0 ? (
          // Art Deco accents: thin gold seams only (the body stays silver)
          <g stroke="#d7ae57" strokeWidth={4} fill="none" opacity={deco}>
            <path d={`M${-60 * j.sc},${j.shY + 10} L0,${j.shY + 80} L${60 * j.sc},${j.shY + 10}`} />
            <path d={`M${-44 * j.sc},${j.shY + 40} L0,${j.shY + 104} L${44 * j.sc},${j.shY + 40}`} />
            <path d={`M${-70 * j.sc},${j.hipY + 6} H${70 * j.sc}`} />
            {[j.lE, j.rE, j.lK, j.rK].map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={16} />)}
          </g>
        ) : null}
      </g>
    );
  }
  if (m === "rubber")
    return (
      <g>
        {[-1, 1].map((sd) => {
          const S = sd < 0 ? [j.lS, j.lE, j.lH] : [j.rS, j.rE, j.rH];
          const L = sd < 0 ? [j.lP, j.lK, j.lF] : [j.rP, j.rK, j.rF];
          return <g key={sd}>
            <path d={cap(S[0], S[1], S[2])} stroke="#ffd9c8" strokeWidth={14} opacity={0.75} fill="none" strokeLinecap="round" transform={`translate(${-sd * 12} -6)`} />
            <path d={cap(L[0], L[1], L[2])} stroke="#ffd9c8" strokeWidth={14} opacity={0.6} fill="none" strokeLinecap="round" transform={`translate(${-sd * 16} 0)`} />
          </g>;
        })}
        <ellipse cx={-30} cy={j.shY + 70} rx={20} ry={60} fill="#fff1ea" opacity={0.55} />
        <ellipse cx={-26} cy={j.head.y - 40} rx={18} ry={30} fill="#fff1ea" opacity={0.7} />
      </g>
    );
  if (m === "water") {
    // moving ripples, caustic network, a running specular streak and droplets sliding down the surface
    const t = f;
    return (
      <g>
        {Array.from({ length: 14 }, (_, i) => {
          const y = -1040 + i * 80 + ((t * 2.2 + i * 37) % 80);
          return <path key={i} d={`M-320,${y} q40,${-12 - (i % 3) * 4} 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0`} stroke="#e6f8ff" strokeWidth={2.4 + (i % 3)} opacity={0.28} fill="none" transform={`translate(${Math.sin(t * 0.05 + i) * 30} 0)`} />;
        })}
        {Array.from({ length: 22 }, (_, i) => {
          const cx = -260 + ((i * 97) % 520), cy = -1000 + ((i * 211) % 1000);
          const r = 34 + (i % 4) * 10, w = Math.sin(t * 0.08 + i);
          return <path key={`c${i}`} d={`M${cx - r},${cy} Q${cx},${cy - r * (0.6 + 0.2 * w)} ${cx + r},${cy} Q${cx},${cy + r * (0.6 - 0.2 * w)} ${cx - r},${cy} Z`} fill="none" stroke="#bff0ff" strokeWidth={2} opacity={0.35} />;
        })}
        {[-1, 1].map((sd) => <path key={sd} d={cap(sd < 0 ? j.lS : j.rS, sd < 0 ? j.lE : j.rE, sd < 0 ? j.lH : j.rH)} stroke="#ffffff" strokeWidth={7} opacity={0.75} fill="none" strokeLinecap="round" transform={`translate(${-sd * 16} -4)`} />)}
        {[-1, 1].map((sd) => <path key={sd} d={cap(sd < 0 ? j.lP : j.rP, sd < 0 ? j.lK : j.rK, sd < 0 ? j.lF : j.rF)} stroke="#ffffff" strokeWidth={7} opacity={0.6} fill="none" strokeLinecap="round" transform={`translate(${-sd * 20} 0)`} />)}
        <path d={`M${-46},${j.shY + 10} C${-60},${j.shY + 120} ${-30},${j.hipY - 60} ${-24},${j.hipY}`} stroke="#fff" strokeWidth={12} opacity={0.45} fill="none" strokeLinecap="round" />
        <ellipse cx={-30} cy={j.head.y - 36} rx={14} ry={34} fill="#fff" opacity={0.75} />
        {Array.from({ length: 8 }, (_, i) => { const x = -120 + i * 34, y = -900 + (((t * (3 + (i % 3))) + i * 130) % 900); return <g key={`d${i}`}><ellipse cx={x} cy={y} rx={7} ry={10} fill="#e6f8ff" opacity={0.7} /><circle cx={x - 2} cy={y - 3} r={2.5} fill="#fff" /></g>; })}
      </g>
    );
  }
  if (m === "ice") {
    return (
      <g>
        {FACETS.map((q, i) => <path key={i} d={q.d} fill="#ffffff" opacity={0.08 + q.n * 0.18} stroke="#ffffff" strokeWidth={1} strokeOpacity={0.35} />)}
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-200 + i * 44},${-1000 + (i % 3) * 90} l${20 - (i % 2) * 40},${180 + (i % 4) * 60}`} stroke="#ffffff" strokeWidth={3} opacity={0.6} />)}
      </g>
    );
  }
  if (m === "glass") {
    const t = f * 3;
    return (
      <g>
        {/* refraction: the world behind bends — drawn as shifted caustic lines and a prism fringe */}
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-300,${-1000 + i * 120 + ((t + i * 40) % 120)} q150,-30 300,0 t300,0`} stroke="#ffffff" strokeWidth={2.5} opacity={0.22} fill="none" />)}
        {[-1, 1].map((sd) => <path key={sd} d={cap(sd < 0 ? j.lS : j.rS, sd < 0 ? j.lE : j.rE, sd < 0 ? j.lH : j.rH)} stroke="#ffffff" strokeWidth={6} opacity={0.85} fill="none" strokeLinecap="round" transform={`translate(${-sd * 18} 0)`} />)}
        {[-1, 1].map((sd) => <path key={sd} d={cap(sd < 0 ? j.lP : j.rP, sd < 0 ? j.lK : j.rK, sd < 0 ? j.lF : j.rF)} stroke="#ffffff" strokeWidth={6} opacity={0.7} fill="none" strokeLinecap="round" transform={`translate(${-sd * 22} 0)`} />)}
        <path d={`M${-50},${j.shY} L${-20},${j.hipY}`} stroke="#fff" strokeWidth={10} opacity={0.5} />
        <path d={`M${40},${j.shY + 30} L${56},${j.shY + 200}`} stroke="#ff9ad5" strokeWidth={6} opacity={0.35} />
        <path d={`M${48},${j.shY + 30} L${64},${j.shY + 200}`} stroke="#8affd8" strokeWidth={6} opacity={0.35} />
        <path d={`M${56},${j.shY + 30} L${72},${j.shY + 200}`} stroke="#8ab8ff" strokeWidth={6} opacity={0.35} />
        <ellipse cx={-28} cy={j.head.y - 36} rx={14} ry={34} fill="#fff" opacity={0.7} />
      </g>
    );
  }
  if (m === "stone")
    return (
      <g>
        {FACETS.map((q, i) => <path key={i} d={q.d} fill={STONE_COL[Math.floor(q.n * 5)]} opacity={0.55} />)}
        {SPECK.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r * 0.6} fill={p.c > 0.5 ? "#4e4a44" : "#c7c0b4"} opacity={0.6} />)}
      </g>
    );
  if (m === "diamond") {
    return (
      <g>
        {FACETS.map((q, i) => {
          // L57-style flat shading: each facet gets a fixed normal; brightness from a slowly moving light
          const lit = 0.55 + 0.45 * Math.sin(q.n * 12.0 + f * 0.05 + q.cx * 0.004);
          const c = DIA_COL[Math.floor(q.n * DIA_COL.length) % DIA_COL.length];
          return <path key={i} d={q.d} fill={c} opacity={0.35 + 0.65 * lit} stroke="#ffffff" strokeWidth={1.4} strokeOpacity={0.7} />;
        })}
        {[0, 1, 2, 3, 4].map((k) => {
          const q = FACETS[(k * 97 + Math.floor(f / 9) * 13) % FACETS.length];
          const a = Math.max(0, Math.sin(((f % 9) / 9) * Math.PI));
          return <path key={k} d={`M${q.cx},${q.cy - 26 * a} L${q.cx + 5},${q.cy - 5} L${q.cx + 26 * a},${q.cy} L${q.cx + 5},${q.cy + 5} L${q.cx},${q.cy + 26 * a} L${q.cx - 5},${q.cy + 5} L${q.cx - 26 * a},${q.cy} L${q.cx - 5},${q.cy - 5} Z`} fill="#fff" />;
        })}
      </g>
    );
  }
  if (m === "puppet") {
    // perforations punched through the leather (they show the lamp-lit cloth)
    return null;
  }
  return null;
};

export type CrackSpec = { x: number; y: number; k: number; seed?: number; color?: string };
export const crackPath = (c: CrackSpec) => {
  const rnd = (i: number) => hash((c.seed ?? 1) * 17.3 + i * 3.7);
  let d = "";
  const n = 9;
  for (let i = 0; i < n; i++) {
    let a = (i / n) * Math.PI * 2 + rnd(i) * 0.5;
    let x = c.x, y = c.y;
    const segs = 4;
    const len = (40 + rnd(i + 20) * 70) * c.k;
    d += `M${x.toFixed(1)},${y.toFixed(1)} `;
    for (let s = 0; s < segs; s++) {
      a += (rnd(i * 7 + s) - 0.5) * 0.8;
      x += Math.cos(a) * (len / segs); y += Math.sin(a) * (len / segs);
      d += `L${x.toFixed(1)},${y.toFixed(1)} `;
    }
  }
  // a ring of short links
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2, r = 30 * c.k * (0.8 + rnd(i + 50) * 0.4);
    d += `M${(c.x + Math.cos(a0) * r).toFixed(1)},${(c.y + Math.sin(a0) * r).toFixed(1)} L${(c.x + Math.cos(a1) * r).toFixed(1)},${(c.y + Math.sin(a1) * r).toFixed(1)} `;
  }
  return d;
};

// Simplified face for material bodies (features carved into the material).
const MatFace: React.FC<{ j: ReturnType<typeof joints>; m: Mat; who: keyof typeof LOOK; mood?: "neutral" | "happy" | "tired" | "determined" | "surprised" }> = ({ j, m, who, mood = "neutral" }) => {
  const c = m === "water" ? "#0e4f7a" : m === "ice" ? "#6aa6cc" : m === "glass" ? "#ffffff" : m === "steel" ? "#3a414a" : m === "gold" ? "#5a3e12" : m === "rubber" ? "#6c1a0c" : m === "diamond" ? "#7fb4d6" : m === "stone" ? "#3f3b35" : "#000";
  const y = j.head.y - 8, s = j.sc;
  const eyeH = mood === "surprised" ? 12 : mood === "tired" ? 3 : 7;
  const mouth = mood === "happy" ? `M${-24 * s},${y + 44} Q0,${y + 66} ${24 * s},${y + 44}` : mood === "surprised" ? `M${-10},${y + 50} a10,13 0 1,0 20,0 a10,13 0 1,0 -20,0` : mood === "tired" ? `M${-20 * s},${y + 54} Q0,${y + 46} ${20 * s},${y + 54}` : `M${-20 * s},${y + 50} H${20 * s}`;
  const browY = mood === "determined" ? 6 : mood === "surprised" ? -8 : 0;
  return (
    <g fill="none" stroke={c} strokeLinecap="round" strokeWidth={5} opacity={m === "glass" ? 0.8 : 0.9}>
      <ellipse cx={-26 * s} cy={y - 4} rx={10 * s} ry={eyeH} fill={c} stroke="none" />
      <ellipse cx={26 * s} cy={y - 4} rx={10 * s} ry={eyeH} fill={c} stroke="none" />
      <path d={`M${-42 * s},${y - 26 + browY} Q${-26 * s},${y - 34 + browY} ${-10 * s},${y - 26 + (mood === "determined" ? 8 : 0)}`} />
      <path d={`M${42 * s},${y - 26 + browY} Q${26 * s},${y - 34 + browY} ${10 * s},${y - 26 + (mood === "determined" ? 8 : 0)}`} />
      <path d={`M0,${y} L-6,${y + 24} L4,${y + 26}`} strokeWidth={3.5} />
      <path d={mouth} />
      {/* hair as material: Rayan's curls / Leah's waves */}
      {who === "julian"
        ? [-52, -26, 0, 26, 52].map((x, i) => <circle key={i} cx={x * s} cy={y - 74 + Math.abs(x) * 0.3} r={20} strokeWidth={4} />)
        : <path d={`M${-70 * s},${y - 40} Q${-80 * s},${y + 40} ${-60 * s},${y + 110} M${70 * s},${y - 40} Q${80 * s},${y + 40} ${60 * s},${y + 110} M${-60 * s},${y - 70} Q0,${y - 110} ${60 * s},${y - 70}`} strokeWidth={4} />}
    </g>
  );
};

// One material version of the body (no wave).
const MatBody: React.FC<{ id: string; m: Mat; f: number; j: ReturnType<typeof joints>; who: keyof typeof LOOK; crack?: CrackSpec; mood?: any; deco?: number; holes?: boolean }> = ({ id, m, f, j, who, crack, mood, deco, holes }) => {
  if (m === "puppet") {
    const pin = "#f0cf91";
    return (
      <g>
        <mask id={`${id}-pm`} maskUnits="userSpaceOnUse" x={-700} y={-1300} width={1400} height={1500}>
          <Shapes j={j} c="#fff" />
          {holes !== false ? <g fill="#000">
            {/* petal and diamond perforations, as in ShadowPuppet's cup/kettle */}
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M0,${j.shY + 40 + k * 46} l12,-16 l12,16 l-12,16 Z`} transform={`translate(-12 0)`} />)}
            {[-1, 1].map((sd) => <circle key={sd} cx={sd * 46 * j.sc} cy={j.shY + 120} r={9} />)}
            {[-1, 1].map((sd) => <path key={`p${sd}`} d={`M${sd * 40},${j.hipY - 30} q${sd * 10},-26 0,-48 q${-sd * 10},22 0,48 Z`} />)}
            <ellipse cx={-26 * j.sc} cy={j.head.y - 12} rx={11} ry={6} />
            <ellipse cx={26 * j.sc} cy={j.head.y - 12} rx={11} ry={6} />
          </g> : null}
        </mask>
        <rect x={-700} y={-1300} width={1400} height={1500} fill="#0d0907" mask={`url(#${id}-pm)`} />
        {/* hair silhouette bumps */}
        {who === "julian" ? [-56, -30, -2, 26, 52].map((x, i) => <circle key={i} cx={x * j.sc} cy={j.head.y - 84 + Math.abs(x) * 0.35} r={24} fill="#0d0907" />) : <path d={`M${-74 * j.sc},${j.head.y - 40} Q${-96},${j.head.y + 60} ${-64},${j.head.y + 120} L${64},${j.head.y + 120} Q${96},${j.head.y + 60} ${74 * j.sc},${j.head.y - 40} Q0,${j.head.y - 130} ${-74 * j.sc},${j.head.y - 40} Z`} fill="#0d0907" />}
        {/* pin joints */}
        {[j.lS, j.rS, j.lE, j.rE, j.lP, j.rP, j.lK, j.rK].map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={7} fill={pin} />)}
      </g>
    );
  }
  return (
    <g>
      <mask id={`${id}-fm`} maskUnits="userSpaceOnUse" x={-700} y={-1300} width={1400} height={1500}><Shapes j={j} c="#fff" /></mask>
      <Shapes j={j} c={`url(#${id}-p)`} />
      <g mask={`url(#${id}-fm)`}>
        <MatDetail id={id} m={m} f={f} j={j} crack={crack} deco={deco} />
        {crack && crack.k > 0.01 ? <path d={crackPath(crack)} stroke={crack.color ?? (m === "glass" ? "#ffffff" : "#1b2530")} strokeWidth={m === "glass" ? 3 : 4} fill="none" opacity={0.95} /> : null}
      </g>
      {/* rim */}
      <g opacity={m === "glass" || m === "water" ? 0.9 : 0.6}>
        <OutlineOnly j={j} c={m === "water" ? "#d8f4ff" : m === "ice" ? "#ffffff" : m === "glass" ? "#e8fbff" : m === "steel" ? "#1c2026" : m === "diamond" ? "#6aa6cc" : m === "rubber" ? "#4a1208" : m === "gold" ? "#4a3208" : "#3a362f"} w={m === "glass" ? 4 : 5} />
      </g>
      <MatFace j={j} m={m} who={who} mood={mood} />
    </g>
  );
};
// outline: draw shapes slightly bigger in colour, then knock out with mask of normal shapes
const OutlineOnly: React.FC<{ j: ReturnType<typeof joints>; c: string; w: number }> = ({ j, c, w }) => {
  const id = `ol${Math.round(j.shY)}${Math.round(j.lH.x)}${Math.round(j.rH.y)}${Math.round(j.lF.x)}`;
  return (
    <g>
      <mask id={id} maskUnits="userSpaceOnUse" x={-900} y={-1500} width={1800} height={1800}><rect x={-900} y={-1500} width={1800} height={1800} fill="#fff" /><Shapes j={j} c="#000" /></mask>
      <g mask={`url(#${id})`}><Shapes j={j} c={c} grow={w * 2} /></g>
    </g>
  );
};

/* ======================= the transforming body ======================= */
export type BodyProps = {
  who?: keyof typeof LOOK; f: number; x: number; y: number; s?: number; pose?: Pose;
  from?: Mat; to?: Mat; wave?: number; // 0 → all `from`, 1 → all `to`
  src?: [number, number]; // wave source in local coords (default: right hand)
  expr?: Expr; expr2?: Expr; mix?: number; look?: [number, number]; sweat?: number; faceTurn?: number;
  mood?: "neutral" | "happy" | "tired" | "determined" | "surprised";
  crack?: CrackSpec; id: string; deco?: number; edge?: string; flip?: boolean; holes?: boolean;
};
export const Body: React.FC<BodyProps> = (p) => {
  const who = p.who ?? "julian";
  const pose = p.pose ?? {};
  const j = joints(pose, who);
  const from = p.from ?? "human", to = p.to ?? from;
  const w = clamp(p.wave ?? 0);
  const src = p.src ?? [j.rH.x, j.rH.y];
  const pts = [j.lH, j.rH, j.lF, j.rF, j.lK, j.rK, j.lE, j.rE, { x: 0, y: j.head.y - 110 }, { x: -110, y: j.shY }, { x: 110, y: j.shY }];
  const maxR = Math.max(...pts.map((q) => Math.hypot(q.x - src[0], q.y - src[1]))) + 140;
  const R = w * maxR;
  const id = p.id;
  const sq = pose.squash ?? 1;
  const draw = (m: Mat, tag: string) => m === "human"
    ? <Human j={j} who={who} f={p.f} expr={p.expr} expr2={p.expr2} mix={p.mix} look={p.look} id={`${id}-${tag}h`} sweat={p.sweat} faceTurn={p.faceTurn} />
    : <MatBody id={`${id}-${tag}`} m={m} f={p.f} j={j} who={who} crack={p.crack} mood={p.mood} deco={p.deco} holes={p.holes} />;
  const edgeC = p.edge ?? (to === "water" ? "#e6f8ff" : to === "human" ? "#ffe6c8" : to === "steel" ? "#ffffff" : to === "rubber" ? "#ffb08a" : to === "glass" ? "#c9f4ff" : to === "diamond" ? "#ffffff" : to === "gold" ? "#ffe9a8" : "#e8e0d0");
  const moving = w > 0.001 && w < 0.999 && from !== to;
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${pose.lean ?? 0}) scale(${(p.flip ? -1 : 1) * (p.s ?? 1) / Math.sqrt(sq)} ${(p.s ?? 1) * sq})`}>
      <defs>
        {from !== "human" ? <MatDefs id={`${id}-a`} m={from} f={p.f} j={j} /> : null}
        {to !== "human" && to !== from ? <MatDefs id={`${id}-b`} m={to} f={p.f} j={j} /> : null}
        {moving ? (
          <>
            <radialGradient id={`${id}-wg`} gradientUnits="userSpaceOnUse" cx={src[0]} cy={src[1]} r={Math.max(1, R)}>
              <stop offset="0" stopColor="#fff" /><stop offset={Math.max(0, 1 - 60 / Math.max(R, 61))} stopColor="#fff" /><stop offset="1" stopColor="#000" />
            </radialGradient>
            <mask id={`${id}-wm`} maskUnits="userSpaceOnUse" x={-900} y={-1500} width={1800} height={1800}>
              <rect x={-900} y={-1500} width={1800} height={1800} fill={`url(#${id}-wg)`} />
            </mask>
            <radialGradient id={`${id}-wi`} gradientUnits="userSpaceOnUse" cx={src[0]} cy={src[1]} r={Math.max(1, R)}>
              <stop offset="0" stopColor="#000" /><stop offset={Math.max(0, 1 - 60 / Math.max(R, 61))} stopColor="#000" /><stop offset="1" stopColor="#fff" />
            </radialGradient>
            <mask id={`${id}-wo`} maskUnits="userSpaceOnUse" x={-900} y={-1500} width={1800} height={1800}>
              <rect x={-900} y={-1500} width={1800} height={1800} fill={`url(#${id}-wi)`} />
            </mask>
            <mask id={`${id}-sm`} maskUnits="userSpaceOnUse" x={-900} y={-1500} width={1800} height={1800}><Shapes j={j} c="#fff" /></mask>
          </>
        ) : null}
      </defs>
      {w < 0.999 || from === to ? <g mask={moving ? `url(#${id}-wo)` : undefined}>{draw(from, "a")}</g> : null}
      {from !== to && w > 0.001 ? <g mask={moving ? `url(#${id}-wm)` : undefined}>{draw(to, "b")}</g> : null}
      {moving ? (
        // the travelling front: a bright seam riding over the skin, with a few sparks
        <g mask={`url(#${id}-sm)`}>
          <circle cx={src[0]} cy={src[1]} r={Math.max(1, R - 24)} fill="none" stroke={edgeC} strokeWidth={18} opacity={0.85} />
          <circle cx={src[0]} cy={src[1]} r={Math.max(1, R - 6)} fill="none" stroke="#ffffff" strokeWidth={5} opacity={0.9} />
          {Array.from({ length: 14 }, (_, i) => { const a = hash(i * 9.1 + Math.floor(p.f / 2)) * Math.PI * 2; const r = R - 20 + hash(i * 3.3) * 30; return <circle key={i} cx={src[0] + Math.cos(a) * r} cy={src[1] + Math.sin(a) * r} r={3 + hash(i) * 4} fill="#fff" />; })}
        </g>
      ) : null}
    </g>
  );
};
// For a wave that reaches the whole body: radius needed from a source point.
export const waveK = (t: number) => sm(t); // eased progress

/* ======================= Style 34 Art Deco ======================= */
export const DC = { black: "#0a0d12", emerald: "#0d3a3a", ivory: "#efe6cc", gold: "#d7ae57", water: "#5fc8f0", ice: "#dff4ff" };
export const DecoDefs: React.FC<{ f: number; id?: string }> = ({ f, id = "dc" }) => {
  const sh = (Math.sin(f * 0.09) + 1) / 2;
  const stops = (gid: string, x1: number, y1: number, x2: number, y2: number) => (
    <linearGradient id={gid} x1={x1} y1={y1} x2={x2} y2={y2}>
      <stop offset="0" stopColor="#7c5a1e" /><stop offset={0.18 + sh * 0.1} stopColor="#f7e6a8" /><stop offset="0.42" stopColor="#c3913c" /><stop offset={0.62 + sh * 0.1} stopColor="#fbeeb9" /><stop offset="1" stopColor="#6d4c18" />
    </linearGradient>
  );
  return (<>{stops(`${id}-gold`, 0, 0, 1, 1)}{stops(`${id}-goldh`, 0, 0, 1, 0)}
    <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#f6dc94" stopOpacity={0.55} /><stop offset="1" stopColor="#f6dc94" stopOpacity={0} /></radialGradient></>);
};
const fan = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => {
  const p = (a: number, r: number) => `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  return `M${p(a0, r0)} L${p(a0, r1)} L${p(a1, r1)} L${p(a1, r0)} Z `;
};
// Sunburst fan (DC_RAYS) centred at (cx,cy); open 0..1.
export const DecoFan: React.FC<{ cx: number; cy: number; r0?: number; r1?: number; open?: number; id?: string; op?: number; full?: boolean }> = ({ cx, cy, r0 = 150, r1 = 720, open = 1, id = "dc", op = 1, full }) => (
  <g opacity={op}>
    {Array.from({ length: full ? 60 : 31 }, (_, i) => {
      const n = full ? 60 : 30;
      const t = i / n;
      const a = full ? t * Math.PI * 2 : Math.PI + t * Math.PI;
      const w = (Math.PI / 30) * 0.28;
      const len = r1 - (full ? 0 : Math.abs(t - 0.5) * 300) + (i % 2 ? -70 : 0);
      const o = interpolateOpen(open, full ? 0 : Math.abs(t - 0.5));
      return <path key={i} d={fan(cx, cy, r0, r0 + (len - r0) * o, a - w, a + w)} fill={i % 2 ? `url(#${id}-goldh)` : DC.ivory} opacity={i % 2 ? 0.95 : 0.3} />;
    })}
  </g>
);
const interpolateOpen = (open: number, d: number) => clamp((open - 0.5 * d) / 0.42) * 0.58 + 0.42 * (open > 0 ? 1 : 0);
// Stepped frame (DC_STEPS) scaled into the 1080×1920 portrait: arch top + double border + corner diamonds.
export const DECO_ARCH = "M90,1780 V520 H150 V420 H230 V330 H330 V250 H750 V330 H850 V420 H930 V520 H990 V1780 Z";
export const DECO_ARCH_IN = "M122,1748 V552 H182 V452 H262 V362 H362 V282 H718 V362 H818 V452 H898 V552 H958 V1748 Z";
export const DecoFrame: React.FC<{ id?: string; fill?: string; children?: React.ReactNode; arch?: boolean }> = ({ id = "dc", fill = DC.emerald, children, arch = true }) => {
  const gold = `url(#${id}-gold)`;
  return (
    <g>
      <clipPath id={`${id}-arch`}><path d={DECO_ARCH_IN} /></clipPath>
      {arch ? <path d={DECO_ARCH} fill="none" stroke={gold} strokeWidth={10} /> : null}
      {arch ? <path d={DECO_ARCH_IN} fill={fill} stroke={gold} strokeWidth={4} /> : null}
      {arch ? <g clipPath={`url(#${id}-arch)`}>{children}</g> : children}
      {[34, 50].map((m, i) => <rect key={i} x={m} y={m} width={W - m * 2} height={H - m * 2} fill="none" stroke={gold} strokeWidth={i ? 2 : 5} />)}
      {[[34, 34], [W - 34, 34], [34, H - 34], [W - 34, H - 34]].map(([x, y], i) => <path key={i} d={`M${x},${y} m-26,0 l26,-26 l26,26 l-26,26 Z`} fill={gold} />)}
    </g>
  );
};
export const Chevrons: React.FC<{ y: number; n?: number; id?: string; x0?: number; x1?: number }> = ({ y, n = 6, id = "dc", x0 = 122, x1 = 958 }) => (
  <g>{Array.from({ length: n }, (_, k) => <path key={k} d={`M${x0},${y + k * 26} L540,${y - 54 + k * 26} L${x1},${y + k * 26}`} fill="none" stroke={k % 2 ? `url(#${id}-gold)` : DC.ivory} strokeWidth={k % 2 ? 10 : 3} />)}</g>
);
export const DecoText: React.FC<{ x?: number; y: number; t: string; size?: number; id?: string; op?: number; ls?: number }> = ({ x = 540, y, t, size = 64, id = "dc", op = 1, ls = 6 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={size} letterSpacing={ls} fill={`url(#${id}-goldh)`} stroke="#0a0d12" strokeWidth={6} paintOrder="stroke" opacity={op}>{t}</text>
);

/* ======================= Style 28 Woodcut ======================= */
export const WC = { ink: "#14110e", paper: "#e9dfc8" };
export const wedge = (x0: number, y0: number, x1: number, y1: number, w: number) => {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * w, ny = (dx / len) * w;
  return `M${x0.toFixed(1)},${y0.toFixed(1)} Q${(mx + nx).toFixed(1)},${(my + ny).toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)} Q${(mx - nx).toFixed(1)},${(my - ny).toFixed(1)} ${x0.toFixed(1)},${y0.toFixed(1)} Z `;
};
// wc-ink filter, seeded on a 3-frame hold (sf = floor(f/3)*3)
export const WoodDefs: React.FC<{ f: number; id?: string }> = ({ f, id = "wc" }) => {
  const sf = Math.floor(f / 3) * 3;
  const seed = (Math.floor(sf / 3) % 4) + 1;
  return (
    <filter id={`${id}-ink`} filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
      <feTurbulence type="fractalNoise" baseFrequency={0.05} numOctaves={3} seed={seed} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={8} xChannelSelector="R" yChannelSelector="G" result="d" />
      <feTurbulence type="fractalNoise" baseFrequency="0.0045 0.42" numOctaves={3} seed={31} />
      <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -16 5.1" result="grain" />
      <feTurbulence type="fractalNoise" baseFrequency={0.75} numOctaves={2} seed={seed + 40} />
      <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -14 4.2" result="spk" />
      <feComposite in="d" in2="grain" operator="out" result="a" />
      <feComposite in="a" in2="spk" operator="out" />
    </filter>
  );
};
// Gouge hatching inside a rect (horizontal wedges), like WC_TABLE.
export const woodHatch = (x0: number, y0: number, x1: number, y1: number, gap = 16, seed = 1) => {
  let d = "";
  let k = 0;
  for (let y = y0 + gap / 2; y < y1; y += gap) {
    let x = x0 + hash(seed + k) * 30;
    while (x < x1 - 20) {
      const len = Math.min(x1 - x, 60 + hash(seed * 3 + k * 7 + x) * 160);
      d += wedge(x, y + (hash(k + x) - 0.5) * 4, x + len, y + (hash(k * 2 + x) - 0.5) * 5, 2.2 + hash(k + x * 0.1) * 2.5);
      x += len + 14 + hash(k * 5 + x) * 26;
      k++;
    }
  }
  return d;
};
// Radiating sky cuts around a point (WC_SKY).
export const woodRays = (cx: number, cy: number, r0: number, rings = 6, seed = 2801) => {
  let d = "";
  for (let ring = 0; ring < rings; ring++) {
    const rad = r0 + ring * 52, count = 22 + ring * 5;
    for (let i = 0; i < count; i++) {
      const a = ((i + (ring % 2) * 0.5 + (hash(seed + ring * 100 + i) - 0.5) * 0.5) / count) * Math.PI * 2;
      const len = 26 + hash(seed + ring * 77 + i * 3) * 40 + ring * 2.2;
      d += wedge(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, cx + Math.cos(a) * (rad + len), cy + Math.sin(a) * (rad + len), 3 + hash(i + ring) * 3.5 + ring * 0.16);
    }
  }
  return d;
};
// A woodcut panel: black block with paper inside, cut border.
export const WoodPanel: React.FC<{ x: number; y: number; w: number; h: number; id?: string; children?: React.ReactNode; op?: number }> = ({ x, y, w, h, id = "wc", children, op = 1 }) => (
  <g opacity={op} filter={`url(#${id}-ink)`}>
    <rect x={x} y={y} width={w} height={h} fill={WC.ink} />
    <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} fill={WC.paper} />
    {children}
  </g>
);
export const WoodText: React.FC<{ x: number; y: number; t: string; size?: number; c?: string; anchor?: "middle" | "start" | "end" }> = ({ x, y, t, size = 40, c = WC.ink, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily="Gloock" fontSize={size} fill={c} letterSpacing={2}>{t}</text>
);

/* ======================= Style 27 Shadow Puppet ======================= */
export const SP = { ink: "#0d0907", light: "#f0cf91" };
export const PuppetDefs: React.FC<{ f: number; id?: string; cx?: number; cy?: number }> = ({ f, id = "sp", cx = 560, cy = 900 }) => {
  const lamp = noiseL(f * 0.34, 7) * 0.65 + noiseL(f * 1.1, 8) * 0.35;
  return (
    <>
      <radialGradient id={`${id}-cloth`} gradientUnits="userSpaceOnUse" cx={cx + lamp * 16} cy={cy} r={1150}>
        <stop offset="0%" stopColor="#fff2c6" /><stop offset="40%" stopColor="#f6d08a" /><stop offset="78%" stopColor="#cc8537" /><stop offset="100%" stopColor="#7f4216" />
      </radialGradient>
      <filter id={`${id}-weave`} filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
        <feTurbulence type="turbulence" baseFrequency="0.55 0.9" numOctaves={1} seed={11} />
        <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 0 0.08  0 0 0 1.5 -0.55" />
      </filter>
      <filter id={`${id}-near`} filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><feGaussianBlur stdDeviation={0.8} /></filter>
    </>
  );
};
const noiseL = (x: number, seed: number) => { const i = Math.floor(x), t = x - i; const a = hash(i + seed * 100), b = hash(i + 1 + seed * 100); return a + (b - a) * t * t * (3 - 2 * t); };
export const lampFlicker = (f: number) => noiseL(f * 0.34, 7) * 0.65 + noiseL(f * 1.1, 8) * 0.35;
export const PuppetScreen: React.FC<{ f: number; id?: string; children?: React.ReactNode; frame?: boolean }> = ({ f, id = "sp", children, frame = true }) => (
  <g>
    <rect width={W} height={H} fill="#20140c" />
    {frame ? <><rect x={18} y={26} width={W - 36} height={H - 52} rx={10} fill="#4a2a14" /><rect x={38} y={46} width={W - 76} height={H - 92} fill="#120a05" /></> : null}
    <clipPath id={`${id}-scr`}><rect x={frame ? 52 : 0} y={frame ? 60 : 0} width={frame ? W - 104 : W} height={frame ? H - 120 : H} rx={6} /></clipPath>
    <g clipPath={`url(#${id}-scr)`}>
      <rect width={W} height={H} fill={`url(#${id}-cloth)`} />
      <rect width={W} height={H} fill="#7f4216" opacity={0.03 + lampFlicker(f) * 0.14} />
      <g filter={`url(#${id}-near)`}>{children}</g>
      <rect width={W} height={H} filter={`url(#${id}-weave)`} opacity={0.55} />
    </g>
  </g>
);
// petal / diamond perforation helpers from paper.tsx
export const petal = (x: number, y: number, deg: number, len: number, wid: number) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const tip = [x + c * len, y + s * len], m1 = [x + c * len * 0.5 - s * wid, y + s * len * 0.5 + c * wid], m2 = [x + c * len * 0.5 + s * wid, y + s * len * 0.5 - c * wid];
  return `M${x},${y} Q${m1[0].toFixed(1)},${m1[1].toFixed(1)} ${tip[0].toFixed(1)},${tip[1].toFixed(1)} Q${m2[0].toFixed(1)},${m2[1].toFixed(1)} ${x},${y} Z `;
};
export const diamond = (x: number, y: number, w: number, h: number) => `M${x},${y - h} L${x + w},${y} L${x},${y + h} L${x - w},${y} Z `;
// Rod from a point down out of frame
export const Rod: React.FC<{ x: number; y: number; x2?: number; y2?: number }> = ({ x, y, x2, y2 = 2000 }) => <path d={`M${x},${y} L${x2 ?? x + 30},${y2}`} stroke={SP.ink} strokeWidth={7} />;

/* ======================= Style 57 Low-poly (2D facets with the L57 light) ======================= */
// A flat-shaded triangle field: each facet gets a pseudo-normal, lit by L57 = norm(-0.55,0.62,0.55); per-face jitter like draw57.
const L57 = (() => { const v = [-0.55, 0.62, 0.55]; const l = Math.hypot(v[0], v[1], v[2]); return v.map((x) => x / l); })();
export const hexRGB = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const litColor = (base: string, nx: number, ny: number, nz: number, jitter: number) => {
  const l = Math.hypot(nx, ny, nz) || 1;
  const NL = Math.max(0, (nx * L57[0] + ny * L57[1] + nz * L57[2]) / l);
  const Ny = ny / l;
  const sun = 1.5 * NL, amb = 0.42 + 0.3 * Ny;
  const [r, g, b] = hexRGB(base);
  const k = 0.92 + jitter * 0.2;
  const rl = (sun * 1.05 + amb * 0.62) * k, gl = (sun * 0.98 + amb * 0.78) * k, bl = (sun * 0.82 + amb * 1.04) * k;
  const tone = (c: number, m: number) => Math.round(255 * Math.min(1, Math.pow((c / 255) * m * 0.62, 1 / 1.25)));
  return `rgb(${tone(r, rl)},${tone(g, gl)},${tone(b, bl)})`;
};
// facet field filling a rect; height(x,y) gives a bumpy surface (pseudo-normals from finite differences)
export const lowPolyField = (x0: number, y0: number, x1: number, y1: number, step: number, base: (x: number, y: number) => string, height: (x: number, y: number) => number, seed = 1) => {
  const out: { d: string; c: string }[] = [];
  const cols = Math.ceil((x1 - x0) / step) + 1, rows = Math.ceil((y1 - y0) / step) + 1;
  const pt = (c: number, r: number) => { const x = x0 + c * step + (c > 0 && c < cols - 1 ? (hash(seed + c * 31 + r * 7.3) - 0.5) * step * 0.6 : 0); const y = y0 + r * step + (r > 0 && r < rows - 1 ? (hash(seed + c * 11.1 + r * 3.7 + 5) - 0.5) * step * 0.6 : 0); return { x, y, z: height(x, y) }; };
  const P: { x: number; y: number; z: number }[][] = [];
  for (let r = 0; r < rows; r++) { P.push([]); for (let c = 0; c < cols; c++) P[r].push(pt(c, r)); }
  for (let r = 0; r < rows - 1; r++) for (let c = 0; c < cols - 1; c++) {
    const a = P[r][c], b = P[r][c + 1], cc = P[r + 1][c + 1], d = P[r + 1][c];
    const tris = (c + r) % 2 ? [[a, b, cc], [a, cc, d]] : [[a, b, d], [b, cc, d]];
    tris.forEach((t, k) => {
      const ux = t[1].x - t[0].x, uy = t[1].y - t[0].y, uz = t[1].z - t[0].z, vx = t[2].x - t[0].x, vy = t[2].y - t[0].y, vz = t[2].z - t[0].z;
      // screen-space normal → world: screen y down, so flip
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const cx = (t[0].x + t[1].x + t[2].x) / 3, cy = (t[0].y + t[1].y + t[2].y) / 3;
      out.push({ d: `M${t[0].x.toFixed(1)},${t[0].y.toFixed(1)} L${t[1].x.toFixed(1)},${t[1].y.toFixed(1)} L${t[2].x.toFixed(1)},${t[2].y.toFixed(1)} Z`, c: litColor(base(cx, cy), nx, -ny, nz, hash(seed * 7 + r * 13 + c * 5 + k) - 0.5) });
    });
  }
  return out;
};
export const LowPoly: React.FC<{ tris: { d: string; c: string }[] }> = ({ tris }) => <g>{tris.map((t, i) => <path key={i} d={t.d} fill={t.c} stroke={t.c} strokeWidth={1} />)}</g>;
// memo cache for static fields
const _lp: Record<string, { d: string; c: string }[]> = {};
export const lpOnce = (key: string, make: () => { d: string; c: string }[]) => (_lp[key] ??= make());
