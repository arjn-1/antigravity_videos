// Adam, Eve, the serpent and the fruit: one set of shapes, drawn four ways so they stay
// recognisably the same people in watercolour, stained glass, clay and woodblock print.
import React from "react";
import { Pt, ribbon, smooth } from "./common";

export type Mode = "wc" | "glass" | "clay" | "uki";
export type Who = "adam" | "eve";
export type Pose = {
  walk?: number; // walk phase (radians); undefined = standing
  armL?: number; armR?: number; // upper-arm angle from straight down, deg, + = outward / up
  elbL?: number; elbR?: number; // extra forearm bend, deg
  look?: number; // -1..1 eyes/face turn
  mouth?: "smile" | "laugh" | "o" | "flat" | "worry" | "soft";
  blink?: number; // 0 open .. 1 closed
  brow?: number; // -1 worried .. 1 raised
  lean?: number; // whole-body lean, deg
};

type Part = { d: string; c: string; w?: number; detail?: boolean; op?: number };

// Colour roles per mode. Identity: Adam = olive tunic + short dark beard; Eve = terracotta dress,
// long dark hair with a white flower; serpent = teal with gold diamonds and amber eyes.
const PAL: Record<Mode, Record<string, string>> = {
  wc: {
    aSkin: "#c98d5e", aSkinD: "#a06a44", aHair: "#3d2617", aCloth: "#6f9440", aClothD: "#4f6e2a", aBelt: "#a8742e",
    eSkin: "#dba277", eSkinD: "#b8805a", eHair: "#4a2a18", eCloth: "#cc6a3e", eClothD: "#9c4a2a", eSash: "#e9c46a",
    eye: "#2a1a10", white: "#fffaf0", mouth: "#8a3a2a", blush: "#e87a6a", flower: "#fffdf5", fc: "#f2b632",
  },
  glass: {
    aSkin: "#f0a860", aSkinD: "#c97a38", aHair: "#3a2236", aCloth: "#1f8a57", aClothD: "#14704f", aBelt: "#f4b63a",
    eSkin: "#f6b870", eSkinD: "#d48a44", eHair: "#4b2a3a", eCloth: "#c1252e", eClothD: "#9c1c31", eSash: "#f4b63a",
    eye: "#101014", white: "#fff6d8", mouth: "#9c1c31", blush: "#e86a5a", flower: "#fff6d8", fc: "#f4b63a",
  },
  clay: {
    aSkin: "#d4965f", aSkinD: "#b07446", aHair: "#4a2c18", aCloth: "#7fa64a", aClothD: "#5d8034", aBelt: "#b8823a",
    eSkin: "#e6aa78", eSkinD: "#c4875a", eHair: "#55301a", eCloth: "#d8693f", eClothD: "#b04e2c", eSash: "#f2d34a",
    eye: "#1a1210", white: "#fbf6ea", mouth: "#7a2a22", blush: "#ee8a76", flower: "#fbf6ea", fc: "#f2c23a",
  },
  uki: {
    aSkin: "#e8b890", aSkinD: "#c99468", aHair: "#1d1a17", aCloth: "#71906f", aClothD: "#4f6e55", aBelt: "#b9824a",
    eSkin: "#f0c6a0", eSkinD: "#d4a47c", eHair: "#1d1a17", eCloth: "#c6452c", eClothD: "#9a3220", eSash: "#d7ad63",
    eye: "#1d1a17", white: "#efe2c5", mouth: "#9a3220", blush: "#e7a79a", flower: "#efe2c5", fc: "#d7ad63",
  },
};
export const pal = (m: Mode) => PAL[m];

const rad = (d: number) => (d * Math.PI) / 180;

function figParts(who: Who, p: Pose, m: Mode): Part[] {
  const C = PAL[m];
  const A = who === "adam";
  const skin = A ? C.aSkin : C.eSkin, skinD = A ? C.aSkinD : C.eSkinD, hair = A ? C.aHair : C.eHair;
  const cloth = A ? C.aCloth : C.eCloth, clothD = A ? C.aClothD : C.eClothD;
  const ph = p.walk;
  const sw = ph === undefined ? 0 : Math.sin(ph);
  const lx = (p.look ?? 0) * 14;
  const parts: Part[] = [];
  // Eve's long hair falls behind the body
  if (!A) parts.push({ d: "M-60,-486 C-74,-410 -84,-330 -66,-268 Q0,-250 66,-268 C84,-330 74,-410 60,-486 Z", c: hair });
  // Legs and feet
  for (const s of [-1, 1]) {
    const swing = ph === undefined ? 0 : s * sw * 34;
    const lift = ph === undefined ? 0 : Math.max(0, s * Math.cos(ph)) * 14;
    const hx = s * 22, fx = s * 24 + swing;
    parts.push({ d: `M${hx},-210 Q${(hx + fx) / 2 + s * 4},-100 ${fx},${-12 - lift}`, c: skin, w: 32 });
    parts.push({ d: `M${fx - 18},${-6 - lift} q18,-16 38,-2 q2,8 -6,10 h-28 q-8,0 -4,-8 Z`, c: skinD });
  }
  // Arms
  const arm = (s: number, a: number, b: number) => {
    const S: Pt = { x: s * 58, y: -388 };
    const E: Pt = { x: S.x + s * Math.sin(rad(a)) * 112, y: S.y + Math.cos(rad(a)) * 112 };
    const Hn: Pt = { x: E.x + s * Math.sin(rad(a + b)) * 100, y: E.y + Math.cos(rad(a + b)) * 100 };
    const Sl: Pt = { x: S.x + s * Math.sin(rad(a)) * 46, y: S.y + Math.cos(rad(a)) * 46 };
    return [
      { d: `M${S.x},${S.y} L${E.x.toFixed(1)},${E.y.toFixed(1)} L${Hn.x.toFixed(1)},${Hn.y.toFixed(1)}`, c: skin, w: 28 },
      { d: `M${Hn.x.toFixed(1)},${Hn.y.toFixed(1)} m-17,0 a17,17 0 1,0 34,0 a17,17 0 1,0 -34,0`, c: skin },
      { d: `M${S.x},${S.y} L${Sl.x.toFixed(1)},${Sl.y.toFixed(1)}`, c: cloth, w: 42 },
    ] as Part[];
  };
  const aL = (p.armL ?? 10) + (ph === undefined ? 0 : sw * 10), aR = (p.armR ?? 10) - (ph === undefined ? 0 : sw * 10);
  // Neck
  parts.push({ d: "M-14,-424 h28 v34 h-28 Z", c: skinD });
  if (A) {
    const sway = sw * 6;
    parts.push({ d: `M-62,-398 Q0,-412 62,-398 L72,-300 L${82 + sway},-156 Q0,-140 ${-82 + sway},-156 L-72,-300 Z`, c: cloth });
    parts.push({ d: `M${-60 + sway},-176 Q0,-162 ${60 + sway},-176 L${82 + sway},-156 Q0,-140 ${-82 + sway},-156 Z`, c: clothD, op: 0.9 });
    parts.push({ d: "M-20,-405 L0,-376 L20,-405 Z", c: skinD });
    parts.push({ d: "M-74,-294 Q0,-282 74,-294 L75,-276 Q0,-264 -75,-276 Z", c: C.aBelt });
  } else {
    const sway = sw * 8;
    parts.push({ d: `M-56,-396 Q0,-408 56,-396 L62,-300 Q72,-180 ${98 + sway},-44 Q0,-26 ${-98 + sway},-44 Q-72,-180 -62,-300 Z`, c: cloth });
    parts.push({ d: `M${-90 + sway},-74 Q0,-58 ${90 + sway},-74 L${98 + sway},-44 Q0,-26 ${-98 + sway},-44 Z`, c: clothD, op: 0.9 });
    parts.push({ d: "M-24,-402 Q0,-374 24,-402 Z", c: skinD });
    parts.push({ d: "M-64,-306 Q0,-294 64,-306 L66,-290 Q0,-278 -66,-290 Z", c: C.eSash });
  }
  parts.push(...arm(-1, aL, p.elbL ?? 8), ...arm(1, aR, p.elbR ?? 8));
  // Head
  const hy = A ? -468 : -466;
  parts.push({ d: `M-58,${hy - 4} a9,13 0 1,0 18,0 a9,13 0 1,0 -18,0 Z M40,${hy - 4} a9,13 0 1,0 18,0 a9,13 0 1,0 -18,0 Z`, c: skinD });
  parts.push({ d: `M0,${hy - 56} C34,${hy - 56} 50,${hy - 30} 50,${hy} C50,${hy + 36} 28,${hy + 56} 0,${hy + 56} C-28,${hy + 56} -50,${hy + 36} -50,${hy} C-50,${hy - 30} -34,${hy - 56} 0,${hy - 56} Z`, c: skin });
  if (A) {
    parts.push({ d: `M-54,${hy + 6} C-62,${hy - 64} -22,${hy - 80} 6,${hy - 72} C40,${hy - 82} 66,${hy - 54} 54,${hy + 4} C48,${hy - 26} 36,${hy - 36} 14,${hy - 32} C-4,${hy - 46} -34,${hy - 34} -54,${hy + 6} Z`, c: hair });
    parts.push({ d: `M-48,${hy - 2} C-46,${hy + 50} -22,${hy + 66} 0,${hy + 66} C22,${hy + 66} 46,${hy + 50} 48,${hy - 2} C40,${hy + 26} 26,${hy + 34} 12,${hy + 32} Q0,${hy + 24} -12,${hy + 32} C-26,${hy + 34} -40,${hy + 26} -48,${hy - 2} Z`, c: hair, op: 0.92 });
  } else {
    parts.push({ d: `M-58,${hy + 14} C-66,${hy - 70} -12,${hy - 84} 12,${hy - 76} C54,${hy - 76} 70,${hy - 40} 58,${hy + 18} C50,${hy - 30} 22,${hy - 40} -14,${hy - 32} C-36,${hy - 26} -50,${hy - 8} -58,${hy + 14} Z`, c: hair });
  }
  // Face
  const blink = p.blink ?? 0;
  const ey = hy - 6, br = (p.brow ?? 0) * 6;
  for (const s of [-1, 1]) {
    const ex = s * 19 + lx;
    parts.push({ d: `M${ex - 10},${ey} a10,${Math.max(0.6, 11 * (1 - blink))} 0 1,0 20,0 a10,${Math.max(0.6, 11 * (1 - blink))} 0 1,0 -20,0 Z`, c: C.white, detail: true });
    if (blink < 0.6) parts.push({ d: `M${ex + lx * 0.25 - 6},${ey + 1} a6,6 0 1,0 12,0 a6,6 0 1,0 -12,0 Z`, c: C.eye, detail: true });
    const by = ey - 20 - br;
    const tilt = (p.brow ?? 0) < 0 ? s * -5 : 0;
    parts.push({ d: `M${ex - 12},${by + 3 + tilt} Q${ex},${by - 4} ${ex + 12},${by + 3 - tilt}`, c: A ? C.aHair : C.eHair, w: 5, detail: true });
    parts.push({ d: `M${ex - 6 + s * 2},${ey + 22} a9,6 0 1,0 18,0 a9,6 0 1,0 -18,0 Z`, c: C.blush, detail: true, op: 0.35 });
  }
  parts.push({ d: `M${lx * 1.1 + 1},${ey + 6} q5,12 -4,16`, c: skinD, w: 4, detail: true });
  const my = hy + 26, mx = lx * 0.9;
  const mo = p.mouth ?? "soft";
  if (mo === "smile" || mo === "soft") parts.push({ d: `M${mx - (mo === "smile" ? 15 : 11)},${my} Q${mx},${my + (mo === "smile" ? 13 : 7)} ${mx + (mo === "smile" ? 15 : 11)},${my}`, c: C.mouth, w: 5, detail: true });
  if (mo === "laugh") parts.push({ d: `M${mx - 17},${my - 2} Q${mx},${my + 26} ${mx + 17},${my - 2} Z`, c: C.mouth, detail: true });
  if (mo === "o") parts.push({ d: `M${mx - 7},${my + 4} a7,9 0 1,0 14,0 a7,9 0 1,0 -14,0 Z`, c: C.mouth, detail: true });
  if (mo === "flat") parts.push({ d: `M${mx - 11},${my + 3} L${mx + 11},${my + 3}`, c: C.mouth, w: 5, detail: true });
  if (mo === "worry") parts.push({ d: `M${mx - 12},${my + 7} Q${mx},${my - 2} ${mx + 12},${my + 7}`, c: C.mouth, w: 5, detail: true });
  if (!A) {
    // White flower tucked in her hair
    const fx = 42, fy = hy - 52;
    parts.push({ d: [0, 72, 144, 216, 288].map((a) => { const x = fx + Math.cos(rad(a)) * 10, y = fy + Math.sin(rad(a)) * 10; return `M${x - 8},${y} a8,8 0 1,0 16,0 a8,8 0 1,0 -16,0`; }).join(" "), c: C.flower });
    parts.push({ d: `M${fx - 5},${fy} a5,5 0 1,0 10,0 a5,5 0 1,0 -10,0`, c: C.fc });
  }
  return parts;
}

const INK: Record<Mode, { c: string; w: number } | null> = {
  wc: null, clay: null,
  glass: { c: "#101014", w: 7 },
  uki: { c: "#1d1a17", w: 3.2 },
};

export const PartsView: React.FC<{ parts: Part[]; mode: Mode; detailOnly?: boolean; baseOnly?: boolean }> = ({ parts, mode, detailOnly, baseOnly }) => {
  const ink = INK[mode];
  return (
    <>
      {parts.map((pt, i) => {
        if (detailOnly && !pt.detail) return null;
        if (baseOnly && pt.detail) return null;
        const outline = ink && !pt.detail;
        if (pt.w) {
          return (
            <g key={i} opacity={pt.op}>
              {outline ? <path d={pt.d} fill="none" stroke={ink!.c} strokeWidth={pt.w + ink!.w * 2} strokeLinecap="round" strokeLinejoin="round" /> : null}
              <path d={pt.d} fill="none" stroke={pt.detail && ink ? ink.c : pt.c} strokeWidth={pt.w} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        }
        return (
          <path key={i} d={pt.d} fill={pt.c} opacity={pt.op}
            stroke={outline ? ink!.c : undefined} strokeWidth={outline ? ink!.w : undefined} strokeLinejoin="round" />
        );
      })}
    </>
  );
};

// A whole figure at (x, y) feet position, scale s (1 = 560 px tall).
export const Figure: React.FC<{ who: Who; pose?: Pose; mode: Mode; x: number; y: number; s?: number; flip?: boolean; filter?: string; detailFilter?: string }> = ({
  who, pose = {}, mode, x, y, s = 1, flip, filter, detailFilter,
}) => {
  const parts = figParts(who, pose, mode);
  const tf = `translate(${x} ${y}) rotate(${pose.lean ?? 0}) scale(${flip ? -s : s} ${s})`;
  if (mode === "wc") {
    return (
      <g transform={tf}>
        <g filter={filter} style={{ mixBlendMode: "multiply" }}><PartsView parts={parts} mode={mode} baseOnly /></g>
        <g filter={detailFilter} style={{ mixBlendMode: "multiply" }}><PartsView parts={parts} mode={mode} detailOnly /></g>
      </g>
    );
  }
  return (
    <g transform={tf} filter={filter}>
      <PartsView parts={parts} mode={mode} />
    </g>
  );
};

/* ---------- Serpent ---------- */
// Spine from tail (x0,y0) to neck (x1,y1) as a travelling sine; head raised at the end.
export const serpentSpine = (x0: number, y0: number, x1: number, y1: number, amp: number, waves: number, phase: number, n = 36): Pt[] => {
  const pts: Pt[] = [];
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const a = Math.sin(u * waves * Math.PI * 2 + phase) * amp * Math.sin(Math.PI * Math.min(1, u * 1.15)) ;
    pts.push({ x: x0 + dx * u + nx * a, y: y0 + dy * u + ny * a });
  }
  return pts;
};

const SER: Record<Mode, { body: string; belly: string; dia: string; eye: string }> = {
  wc: { body: "#2f8f6f", belly: "#e8d27a", dia: "#d9a82a", eye: "#ffb21e" },
  glass: { body: "#1f8a57", belly: "#f8cf5f", dia: "#f4b63a", eye: "#f09a2a" },
  clay: { body: "#3fa37d", belly: "#f2d34a", dia: "#e8b030", eye: "#ffb21e" },
  uki: { body: "#3f6b55", belly: "#d7ad63", dia: "#d7ad63", eye: "#c6452c" },
};

// Serpent: spine points (tail..neck), head angle (deg, 0 = facing right), width, eye look, tongue 0..1.
export const Serpent: React.FC<{ spine: Pt[]; mode: Mode; w?: number; headA?: number; tongue?: number; blink?: number; filter?: string; opacity?: number }> = ({
  spine, mode, w = 46, headA = 0, tongue = 0, blink = 0, filter, opacity = 1,
}) => {
  const C = SER[mode];
  const ink = INK[mode];
  const body = ribbon(spine, (u) => w * (0.18 + 0.82 * Math.pow(Math.sin(Math.min(1, u * 1.02) * Math.PI * 0.5), 0.6)));
  const belly = ribbon(spine.map((p, i) => {
    const a = spine[Math.max(0, i - 1)], b = spine[Math.min(spine.length - 1, i + 1)];
    const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: p.x + ((b.y - a.y) / l) * w * 0.16, y: p.y - ((b.x - a.x) / l) * w * 0.16 };
  }), (u) => w * 0.3 * Math.pow(Math.sin(Math.min(1, u) * Math.PI * 0.5), 0.6));
  const dias = spine.filter((_, i) => i % 3 === 1 && i > 3 && i < spine.length - 2).map((p, i) => (
    <path key={i} d={`M${p.x - 9},${p.y} L${p.x},${p.y - 9} L${p.x + 9},${p.y} L${p.x},${p.y + 9} Z`} fill={C.dia}
      stroke={ink ? ink.c : undefined} strokeWidth={ink ? ink.w * 0.4 : undefined} />
  ));
  const hd = spine[spine.length - 1];
  const head = (
    <g transform={`translate(${hd.x} ${hd.y}) rotate(${headA})`}>
      {tongue > 0 ? <path d={`M${44},4 l${22 * tongue},0 l8,-6 M${44 + 22 * tongue},4 l8,6`} stroke="#c1252e" strokeWidth={4} fill="none" strokeLinecap="round" /> : null}
      <path d="M-14,-26 C20,-34 50,-18 52,2 C50,20 22,30 -14,24 C-24,10 -24,-14 -14,-26 Z" fill={C.body} stroke={ink?.c} strokeWidth={ink?.w} strokeLinejoin="round" />
      <path d="M2,10 C22,18 40,14 50,4" fill="none" stroke={C.belly} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={20} cy={-10} rx={12} ry={Math.max(1, 12 * (1 - blink))} fill={C.eye} stroke={ink ? ink.c : "#1a1210"} strokeWidth={ink ? ink.w * 0.5 : 2.5} />
      {blink < 0.6 ? <ellipse cx={23} cy={-10} rx={2.6} ry={8 * (1 - blink)} fill="#101014" /> : null}
      <circle cx={17} cy={-15} r={3} fill="#fffbe8" opacity={0.9} />
      <path d="M8,-24 Q22,-30 34,-20" fill="none" stroke={ink ? ink.c : "#1e5f4c"} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
  return (
    <g filter={filter} opacity={opacity} style={mode === "wc" ? { mixBlendMode: "multiply" } : undefined}>
      <path d={body} fill={C.body} stroke={ink?.c} strokeWidth={ink?.w} strokeLinejoin="round" />
      <path d={belly} fill={C.belly} opacity={0.85} />
      {dias}
      {head}
    </g>
  );
};

/* ---------- The fruit (not an apple: a golden, glowing teardrop fruit) ---------- */
export const FRUIT_D = "M0,-46 C26,-44 44,-14 42,14 C40,40 20,56 0,56 C-20,56 -40,40 -42,14 C-44,-14 -26,-44 0,-46 Z";
export const Fruit: React.FC<{ x: number; y: number; s?: number; mode: Mode; glow?: number; filter?: string }> = ({ x, y, s = 1, mode, glow = 1, filter }) => {
  const ink = INK[mode];
  const gold = mode === "uki" ? "#d7ad63" : "#f2a12b", blush = mode === "uki" ? "#c6452c" : "#d8442f";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={filter}>
      {glow > 0 && mode !== "uki" ? <circle r={120} fill="url(#fruitGlow)" opacity={glow} /> : null}
      <path d="M0,-46 C-2,-62 4,-74 10,-80" stroke={ink ? ink.c : "#5a3a1a"} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M6,-64 C24,-84 48,-78 56,-66 C40,-56 20,-54 6,-64 Z" fill={mode === "glass" ? "#1f8a57" : "#5d9a3a"} stroke={ink?.c} strokeWidth={ink?.w ? ink.w * 0.6 : undefined} />
      <path d={FRUIT_D} fill={gold} stroke={ink?.c} strokeWidth={ink?.w} />
      <path d="M0,-46 C26,-44 44,-14 42,14 C40,40 20,56 0,56 C14,30 16,-10 0,-46 Z" fill={blush} opacity={0.75} />
      <ellipse cx={-16} cy={-12} rx={9} ry={16} fill="#fff6d8" opacity={0.55} transform="rotate(20 -16 -12)" />
    </g>
  );
};
export const FruitGlowDef: React.FC = () => (
  <radialGradient id="fruitGlow">
    <stop offset="0" stopColor="#ffe9a0" stopOpacity={0.95} />
    <stop offset="0.35" stopColor="#ffc54a" stopOpacity={0.45} />
    <stop offset="1" stopColor="#ffb02e" stopOpacity={0} />
  </radialGradient>
);
