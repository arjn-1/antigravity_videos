// Scene 4 — Would humanity ever build a civilisation? Ukiyo-e (33) panorama of Eden spreading
// across the land, a glimpse of villages and simple inventions, untouched nature again, then a wet
// watercolour (11) wash bleeds over the print and the world is re-painted: humans discovering and creating.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Pt, blob, cam, clamp, ease, er, lerp, pop, ramp, ribbon, rng, smooth, stepF } from "../kit/common";
import { Figure } from "../kit/chars";
import { Prop, birdD, deerParts, flowerParts, treeParts } from "../kit/props";
import { House, Mountain, UK, UK_MIST, UkiDefs, UkiPrint, WaveCrest, ink } from "../kit/uki";
import { WC_BG, Wash, WcDefs, WcPaper } from "../kit/wc";
import { Title } from "../kit/text";
import { LightCut } from "../kit/trans";
import { wcue } from "../timing";

const C = {
  build: wcue(11, 3, "S4"), invent: wcue(11, 5, "S4"), explore: wcue(11, 8, "S4"), beyond: wcue(11, 11, "S4"),
  perhaps: wcue(12, 0, "S4"), simple: wcue(12, 4, "S4"),
  or: wcue(13, 0, "S4"), discover: wcue(13, 5, "S4"), create: wcue(13, 7, "S4"), same: wcue(13, 11, "S4"),
  would: wcue(11, 0, "S4"),
};

/* ---------- Ukiyo-e world (world coordinates; the camera moves over it) ---------- */
const RIVER: Pt[] = [{ x: 960, y: 1000 }, { x: 880, y: 1060 }, { x: 760, y: 1140 }, { x: 840, y: 1270 }, { x: 700, y: 1430 }, { x: 560, y: 1660 }, { x: 380, y: 2050 }];
const riverPts = (() => {
  const out: Pt[] = [];
  for (let i = 0; i < RIVER.length - 1; i++) for (let k = 0; k < 8; k++) {
    const t = k / 8, a = RIVER[i], b = RIVER[i + 1];
    out.push({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
  }
  out.push(RIVER[RIVER.length - 1]);
  return out;
})();
const RIVER_D = ribbon(riverPts, (u) => 30 + 520 * u * u);
const riverX = (y: number) => {
  for (let i = 0; i < RIVER.length - 1; i++) if (y >= RIVER[i].y && y <= RIVER[i + 1].y) return lerp(RIVER[i].x, RIVER[i + 1].x, (y - RIVER[i].y) / (RIVER[i + 1].y - RIVER[i].y));
  return RIVER[0].x;
};
const EDEN = { x: 300, y: 1190 };
// Trees that spread outward from Eden as the garden grows across the land.
const SPREAD = (() => {
  const r = rng(404);
  const out: { x: number; y: number; d: number; s: number; k: number }[] = [];
  for (let i = 0; i < 70 && out.length < 44; i++) {
    const x = -900 + r() * 3000, y = 1040 + r() * 380;
    const rw = 20 + ((y - 1000) / 1000) * 260;
    if (Math.abs(x - riverX(y)) < rw + 60) continue;
    if (x > 1000 && x < 1700 && y > 1100 && y < 1300) continue; // leave room for the village
    out.push({ x, y, d: Math.hypot(x - EDEN.x, (y - EDEN.y) * 2), s: 0.16 + ((y - 1040) / 380) * 0.16 + r() * 0.05, k: Math.floor(r() * 3) });
  }
  return out.sort((a, b) => a.y - b.y);
})();
const FAMILIES: { x: number; y: number; n: number; d: number }[] = [
  { x: 180, y: 1260, n: 3, d: 0 }, { x: 470, y: 1290, n: 2, d: 0 }, { x: 40, y: 1200, n: 3, d: 300 }, { x: 560, y: 1180, n: 2, d: 280 },
  { x: -260, y: 1250, n: 3, d: 620 }, { x: 330, y: 1390, n: 3, d: 220 }, { x: -480, y: 1330, n: 2, d: 900 }, { x: 1300, y: 1380, n: 3, d: 1050 },
];

const Waterwheel: React.FC<{ x: number; y: number; s: number; a: number }> = ({ x, y, s, a }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40,90 L0,0 L40,90" {...ink} strokeWidth={10} />
    <g transform={`rotate(${a})`}>
      {[0, 45, 90, 135].map((k) => <path key={k} d="M-70,0 H70" stroke={UK.sumi} strokeWidth={7} transform={`rotate(${k})`} />)}
      <circle r={70} fill="none" stroke={UK.sumi} strokeWidth={12} />
      <circle r={70} fill="none" stroke={UK.tan} strokeWidth={6} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((k) => <rect key={k} x={62} y={-10} width={30} height={20} fill={UK.tan} stroke={UK.sumi} strokeWidth={3} transform={`rotate(${k})`} />)}
    </g>
    <circle r={13} fill={UK.iron} stroke={UK.sumi} strokeWidth={3} />
  </g>
);
const Boat: React.FC<{ x: number; y: number; s: number; rock: number }> = ({ x, y, s, rock }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rock})`}>
    <path d="M0,-10 V-110" {...ink} strokeWidth={5} />
    <path d="M6,-104 L70,-30 L6,-30 Z" fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
    <path d="M6,-104 L70,-30" stroke={UK.ver} strokeWidth={6} />
    <path d="M-80,-14 Q0,26 84,-18 L70,-30 H-66 Z" fill={UK.tan} stroke={UK.sumi} strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx={-30} cy={-44} r={11} fill={UK.sumi} />
    <path d="M-30,-34 V-14" stroke={UK.ver} strokeWidth={12} />
  </g>
);
const Pottery: React.FC<{ x: number; y: number; s: number; k: number }> = ({ x, y, s, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <path d="M-22,0 C-40,-20 -36,-56 -14,-66 V-80 H14 V-66 C36,-56 40,-20 22,0 Z" fill={UK.ver} stroke={UK.sumi} strokeWidth={3} />
    <path d="M-32,-36 Q0,-26 32,-36" stroke={UK.cream} strokeWidth={4} fill="none" />
    <path d="M40,0 C30,-14 32,-34 48,-40 V-50 H66 V-40 C82,-34 84,-14 74,0 Z" fill={UK.ochre} stroke={UK.sumi} strokeWidth={3} />
    <path d="M-60,0 C-66,-12 -64,-26 -54,-30 H-40 C-30,-26 -28,-12 -34,0 Z" fill={UK.indigo} stroke={UK.sumi} strokeWidth={3} />
  </g>
);
const Scroll: React.FC<{ x: number; y: number; s: number; k: number }> = ({ x, y, s, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50,-200 H50" stroke={UK.sumi} strokeWidth={10} strokeLinecap="round" />
    <rect x={-42} y={-196} width={84} height={190 * k} fill={UK.cream} stroke={UK.sumi} strokeWidth={3} />
    {k > 0.6 ? (
      <g opacity={ramp(k, 0.6, 1)}>
        <path d="M-30,-60 L-6,-120 L4,-100 L16,-126 L32,-60 Z" fill={UK.indigo} />
        <circle cx={18} cy={-160} r={12} fill={UK.ver} />
        <path d="M-30,-40 Q0,-50 30,-40" stroke={UK.sumi} strokeWidth={3} fill="none" />
      </g>
    ) : null}
    <path d={`M-50,${-6 - 190 * (1 - k)} H50`} stroke={UK.sumi} strokeWidth={10} strokeLinecap="round" />
  </g>
);
const Cart: React.FC<{ x: number; y: number; s: number; a: number }> = ({ x, y, s, a }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70,-70 H60 V-36 H-70 Z" fill={UK.tan} stroke={UK.sumi} strokeWidth={4} />
    <path d="M60,-50 H120" {...ink} strokeWidth={6} />
    {[-40, 30].map((wx) => (
      <g key={wx} transform={`translate(${wx} -26) rotate(${a})`}>
        <circle r={26} fill={UK.cream} stroke={UK.sumi} strokeWidth={5} />
        {[0, 60, 120].map((k) => <path key={k} d="M-26,0 H26" stroke={UK.sumi} strokeWidth={3} transform={`rotate(${k})`} />)}
      </g>
    ))}
  </g>
);

const UkiWorld: React.FC<{ f: number }> = ({ f }) => {
  const sf = stepF(f, 3);
  const g = er(f, 4, 118) * 2600; // Eden's reach
  const vill = ramp(f, C.build - 4, C.build + 26);
  const inv = ramp(f, C.invent - 4, C.invent + 30);
  const sail = ramp(f, C.explore - 6, C.explore + 90);
  const L = "url(#s4-line)";
  return (
    <g>
      <rect x={-1200} y={-400} width={3600} height={1500} fill={UK.cream} />
      <rect x={-1200} y={-400} width={3600} height={1300} fill="url(#uk-sky)" />
      <rect x={-1200} y={560} width={3600} height={420} fill="url(#uk-dusk)" />
      <circle cx={1060} cy={520} r={96} fill={UK.ver} />
      {/* Far mountains */}
      <g filter={L}>
        <Mountain x={-520} y={990} w={760} h={360} />
        <Mountain x={300} y={990} w={980} h={590} />
        <Mountain x={1500} y={990} w={860} h={430} />
        <Mountain x={2300} y={990} w={700} h={330} snow={false} />
      </g>
      {/* Mist drifting across the mountain feet */}
      {UK_MIST.map((d, i) => (
        <g key={i} filter={L} transform={`translate(${(i % 2 ? -1 : 1) * (sf * 0.25) + (i < 2 ? -300 : 900)} ${330 + (i % 2) * 40})`}>
          <path d={d} fill={UK.cream} opacity={0.94} />
          <path d={d} {...ink} strokeWidth={2.5} opacity={0.6} />
        </g>
      ))}
      {/* Hills + land */}
      <g filter={L}>
        <path d="M-1200,1040 C-900,960 -600,1000 -300,970 C0,940 300,1010 700,980 C1100,950 1400,1010 1800,970 C2100,950 2400,990 2600,980 V2200 H-1200 Z" fill="url(#uk-hill)" />
        <path d="M-1200,1040 C-900,960 -600,1000 -300,970 C0,940 300,1010 700,980 C1100,950 1400,1010 1800,970 C2100,950 2400,990 2600,980" {...ink} strokeWidth={3} />
        <path d="M-1200,1090 C-800,1060 -300,1080 200,1060 C700,1040 1200,1080 1700,1060 C2100,1050 2400,1070 2600,1060 V2200 H-1200 Z" fill="#b7bf8f" />
        <path d="M-1200,1090 C-800,1060 -300,1080 200,1060 C700,1040 1200,1080 1700,1060 C2100,1050 2400,1070 2600,1060" {...ink} strokeWidth={2.5} />
        {/* The river, carved as a seigaiha block */}
        <path d={RIVER_D} fill="url(#uk-sei)" />
        <path d={RIVER_D} {...ink} strokeWidth={3.5} />
      </g>
      {/* Eden's glow, then the garden spreading outward */}
      <circle cx={EDEN.x} cy={EDEN.y - 120} r={300 + 40 * Math.sin(sf * 0.05)} fill="url(#s4-glow)" />
      <g filter={L}>
        {SPREAD.map((t, i) => {
          const k = pop(((g - t.d) / 2600) * 120, 14);
          if (k <= 0) return null;
          return <Prop key={i} parts={treeParts(t.k === 2 ? "pine" : "eden", 10 + i, "uki")} mode="uki" x={t.x} y={t.y} s={t.s * Math.min(1.08, k)} flip={i % 2 === 1} />;
        })}
        <Prop parts={treeParts("eden", 3, "uki")} mode="uki" x={EDEN.x - 120} y={EDEN.y} s={0.42} />
        <Prop parts={treeParts("eden", 5, "uki")} mode="uki" x={EDEN.x + 140} y={EDEN.y + 10} s={0.36} flip />
        {[[-180, 30], [-40, 50], [90, 46], [220, 40], [10, 70], [-250, 150], [-90, 190], [60, 140], [200, 200], [320, 130], [-160, 260], [120, 280]].map(([dx, dy], i) => (
          <Prop key={i} parts={flowerParts("uki", 0, 0, 1, (["pink", "yellow", "white", "pink", "violet"] as const)[i % 5], Math.sin(sf * 0.08 + i))} mode="uki" x={EDEN.x + dx} y={EDEN.y + dy} s={0.6} />
        ))}
      </g>
      {/* Generations of people: families appear as the garden reaches them */}
      {FAMILIES.map((fm, i) => {
        const k = clamp((g - fm.d - 200) / 300);
        if (k <= 0) return null;
        const walkX = fm.x + Math.sin(sf * 0.02 + i) * 30 + (f > C.explore ? (sail * (i % 2 ? 160 : -120)) : 0);
        return (
          <g key={i} opacity={k} filter="url(#uk-lineO)">
            <Figure who="adam" mode="uki" x={walkX - 26} y={fm.y} s={0.15} pose={{ walk: sf * 0.15 + i, mouth: "smile" }} />
            <Figure who="eve" mode="uki" x={walkX + 26} y={fm.y} s={0.145} pose={{ walk: sf * 0.15 + i + 1, mouth: "smile" }} />
            {fm.n > 2 ? <Figure who={i % 2 ? "eve" : "adam"} mode="uki" x={walkX + 64} y={fm.y} s={0.085} pose={{ walk: sf * 0.2, mouth: "laugh" }} /> : null}
          </g>
        );
      })}
      {/* A possible future: villages, inventions, art */}
      {vill > 0 ? (
        <g filter={L}>
          {[[1120, 1170, 0.55, 0], [1260, 1190, 0.7, 6], [1420, 1160, 0.6, 12], [1560, 1200, 0.75, 4], [1350, 1270, 0.85, 9], [1180, 1290, 0.8, 15]].map(([x, y, s, d], i) => {
            const k = pop((vill * 30 - d), 14);
            return k > 0 ? <House key={i} x={x} y={y} s={s * Math.min(1.1, k)} lit={f > C.invent ? 1 : 0} /> : null;
          })}
        </g>
      ) : null}
      {inv > 0 ? (
        <g filter={L}>
          <Waterwheel x={1040} y={1190} s={0.75 * Math.min(1, pop(inv * 30, 14))} a={sf * 2.4} />
          <Cart x={1300 + inv * 200} y={1350} s={0.75 * Math.min(1, pop(inv * 30 - 6, 14))} a={sf * 6} />
          <Pottery x={1500} y={1310} s={0.9} k={Math.min(1, pop(inv * 30 - 10, 14))} />
          <Scroll x={1660} y={1290} s={0.8} k={ease(ramp(inv, 0.3, 1))} />
        </g>
      ) : null}
      {/* Boats setting out to explore */}
      {sail > 0 ? (
        <g filter={L}>
          {[0, 1, 2].map((i) => {
            const u = clamp(1 - sail * 0.9 - i * 0.12);
            const y = lerp(1060, 1560, u), x = riverX(y) + (i - 1) * 30;
            return <Boat key={i} x={x} y={y} s={0.25 + u * 0.55} rock={Math.sin(sf * 0.15 + i) * 4} />;
          })}
        </g>
      ) : null}
      {/* Birds */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={birdD(0.4 + 0.6 * Math.abs(Math.sin(sf * 0.2 + i)))} transform={`translate(${-200 + ((sf * 2.2 + i * 230) % 1900)} ${640 + i * 34 + Math.sin(sf * 0.05 + i) * 20}) scale(0.7)`} {...ink} strokeWidth={4} />
      ))}
      {/* Untouched nature, far left: pines and deer */}
      <g filter={L}>
        <Prop parts={treeParts("pine", 7, "uki")} mode="uki" x={-520} y={1280} s={0.9} />
        <Prop parts={treeParts("pine", 9, "uki")} mode="uki" x={-180} y={1330} s={1.05} flip />
        <Prop parts={deerParts("uki", sf * 0.1, 0.6 + 0.4 * Math.sin(sf * 0.03))} mode="uki" x={-340} y={1300} s={0.7} />
        <Prop parts={deerParts("uki", 0, 0)} mode="uki" x={-40} y={1340} s={0.55} flip />
        <WaveCrest x={540} y={1620} s={0.9} />
        <WaveCrest x={720} y={1780} s={1.1} flip />
      </g>
      {/* Foreground blossom branch */}
      <g filter={L}>
        <path d="M-700,1500 C-560,1440 -420,1460 -300,1400 C-220,1360 -160,1360 -80,1320" {...ink} strokeWidth={20} />
        {[[-560, 1460], [-440, 1430], [-330, 1400], [-200, 1360], [-480, 1500], [-260, 1430]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-15} rx={11} ry={15} fill="#f3cfc6" stroke={UK.sumi} strokeWidth={2.5} transform={`rotate(${a})`} />)}
            <circle r={5} fill={UK.ver} />
          </g>
        ))}
      </g>
    </g>
  );
};

/* ---------- Watercolour re-painting: discovering and creating ---------- */
const WcWorld: React.FC<{ f: number }> = ({ f }) => {
  const disc = ramp(f, C.discover - 4, C.discover + 26);
  const cre = ramp(f, C.create - 4, C.create + 50);
  const spiral = (() => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 40; i++) { const a = i * 0.42, r = 4 + i * 1.3; pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r }); }
    return smooth(pts);
  })();
  const stars = [[200, 520], [320, 440], [470, 500], [610, 420], [760, 470], [880, 400], [560, 600]];
  return (
    <g>
      <rect x={-300} y={-300} width={1700} height={2500} fill={WC_BG} />
      <Wash f="wc-bg">
        <rect x={-200} y={-200} width={1500} height={1260} fill="url(#wc-dawn)" />
        <ellipse cx={300} cy={300} rx={340} ry={110} fill="#e9a07a" opacity={0.3} />
        <ellipse cx={540} cy={900} rx={260} ry={160} fill="#f7c96a" opacity={0.25 + 0.5 * er(f, C.same - 20, C.same + 40)} />
        <ellipse cx={900} cy={760} rx={300} ry={100} fill="#d88aa8" opacity={0.3} />
      </Wash>
      <Wash f="wc-mid">
        <path d="M-200,1000 C0,860 260,900 420,880 C620,850 760,820 1300,900 V1300 H-200 Z" fill="#7d86b8" opacity={0.6} />
        <path d="M-200,1080 C100,1000 400,1060 700,1010 C900,980 1100,1020 1300,1000 V2200 H-200 Z" fill="#7fae5a" opacity={0.85} />
        <path d="M-200,1300 C200,1240 500,1300 1300,1240 V2200 H-200 Z" fill="#5f9a4a" opacity={0.7} />
      </Wash>
      <Wash f="wc-mid">
        <path d={ribbon([{ x: 980, y: 1020 }, { x: 860, y: 1100 }, { x: 900, y: 1220 }, { x: 760, y: 1400 }, { x: 860, y: 1640 }, { x: 700, y: 2000 }], (u) => 30 + 340 * u * u)} fill="url(#wc-water)" opacity={0.85} />
      </Wash>
      {/* Stars being discovered, joined into a constellation */}
      <g opacity={disc} style={{ mixBlendMode: "multiply" }} filter="url(#wc-fine)">
        <path d={stars.slice(0, 6).map((s, i) => `${i ? "L" : "M"}${s[0]},${s[1]}`).join(" ")} stroke="#2f4f8e" strokeWidth={3} fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - disc)} opacity={0.7} />
      </g>
      {stars.map(([x, y], i) => {
        const k = pop((disc * 30) - i * 3, 12);
        return k > 0 ? <path key={i} d={`M${x},${y - 16 * k} L${x + 4},${y - 4} L${x + 16 * k},${y} L${x + 4},${y + 4} L${x},${y + 16 * k} L${x - 4},${y + 4} L${x - 16 * k},${y} L${x - 4},${y - 4} Z`} fill="#f2b632" opacity={0.95} /> : null;
      })}
      {/* The distant garden and the near trees, painted as one wash layer */}
      <g style={{ mixBlendMode: "multiply" }} filter="url(#wc-obj)">
        <Prop parts={treeParts("eden", 21, "wc")} mode="wc" x={540} y={1010} s={0.3} />
        <Prop parts={treeParts("eden", 3, "wc")} mode="wc" x={130} y={1150} s={0.72} />
        <Prop parts={treeParts("eden", 8, "wc")} mode="wc" x={1000} y={1140} s={0.6} flip />
        <path d={blob(820, 1200, 120, 78, 12, 10, 0.12)} fill="#a88e70" />
      </g>
      {/* Creating: a painted rock with a spiral and a sun */}
      <g style={{ mixBlendMode: "multiply" }} filter="url(#wc-fine)" transform="translate(800 1200)">
        <path d={spiral} fill="none" stroke="#b0402a" strokeWidth={7} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={700 * (1 - ease(cre))} />
        <circle cx={66} cy={-30} r={18 * ease(ramp(cre, 0.5, 1))} fill="#e0902a" />
      </g>
      <Figure who="adam" mode="wc" x={360} y={1270} s={0.74} pose={{ armR: lerp(12, 150, ease(disc)), elbR: lerp(8, 12, disc), look: 0.5, mouth: disc > 0.3 ? "o" : "soft", brow: disc }} filter="url(#wc-fig)" detailFilter="url(#wc-fine)" />
      <Figure who="eve" mode="wc" x={590} y={1280} s={0.72} pose={{ armR: lerp(14, 70, ease(ramp(f, C.create - 30, C.create))) + Math.sin(f * 0.25) * 6 * cre, elbR: 30, look: 0.8, mouth: cre > 0.2 ? "smile" : "soft" }} filter="url(#wc-fig)" detailFilter="url(#wc-fine)" />
      <g style={{ mixBlendMode: "multiply" }} filter="url(#wc-obj)">
        {[[80, 1400, "pink"], [260, 1460, "yellow"], [930, 1420, "violet"], [1010, 1500, "pink"], [480, 1480, "white"]].map(([x, y, c], i) => (
          <Prop key={i} parts={flowerParts("wc", 0, 0, 1, c as "pink", Math.sin(f * 0.05 + i))} mode="wc" x={x as number} y={y as number} s={1.3} />
        ))}
      </g>
    </g>
  );
};

export const S4Civilisation: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const se = Math.floor(f / 6) % 3;
  // Ukiyo-e camera: (A) pull back from Eden, (B) pan to the village of a possible future,
  // (C) swing back to untouched nature.
  let camT: string;
  if (f < C.build) {
    const t = er(f, 0, C.build - 6);
    camT = cam(lerp(1.9, 0.95, t), lerp(EDEN.x, 560, t), lerp(1130, 1080, t));
  } else if (f < C.perhaps - 8) {
    const t = er(f, C.build, C.explore + 10);
    const t2 = er(f, C.explore + 10, C.perhaps - 8);
    camT = cam(lerp(1.05, 1.0, t2), lerp(1250, 1050, t2) + lerp(-300, 0, t) * (1 - t2), lerp(1150, 1080, t2));
  } else {
    const t = er(f, C.perhaps - 8, C.perhaps + 8);
    const t2 = ramp(f, C.perhaps + 8, C.or + 30);
    camT = cam(lerp(1.0, 1.25, t) + 0.06 * t2, lerp(1050, -220, t) - 40 * t2, lerp(1080, 1180, t));
  }
  // Wet watercolour wash bleeding over the print
  const wet = er(f, C.or - 6, C.or + 44);
  const wcCam = cam(lerp(1.12, 1.0, er(f, C.or, C.same)) - 0.06 * er(f, C.same, dur), 540, 1000 + 40 * er(f, C.same, dur), 540, 960);
  return (
    <AbsoluteFill style={{ background: UK.cream }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <UkiDefs f={f} />
          <filter id="s4-line" filterUnits="userSpaceOnUse" x={-1400} y={-500} width={4200} height={2800}>
            <feTurbulence type="fractalNoise" baseFrequency={0.018} numOctaves={2} seed={(Math.floor(f / 3) % 3) + 1} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={3.5} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <radialGradient id="s4-glow"><stop offset="0" stopColor="#fbe9a8" stopOpacity={0.75} /><stop offset="1" stopColor="#fbe9a8" stopOpacity={0} /></radialGradient>
          {f >= C.or - 8 ? <WcDefs se={se} /> : null}
          <mask id="s4wet" maskUnits="userSpaceOnUse" x={-200} y={-200} width={1480} height={2320}>
            <rect x={-200} y={-200} width={1480} height={2320} fill="#000" />
            <path d={blob(540, 980, 60 + wet * 1500, 60 + wet * 1800, 77, 12, 0.22)} fill="#fff" filter={f >= C.or - 8 ? "url(#wc-soft)" : undefined} />
          </mask>
        </defs>
        {wet < 1 ? (
          <g>
            <g transform={camT}><UkiWorld f={f} /></g>
            <UkiPrint />
            {/* Title cartouche, printed like a woodblock label */}
            {f > C.would - 6 && f < C.perhaps + 6 ? (
              <g opacity={ease(ramp(f, C.would - 6, C.would + 4)) * (1 - ease(ramp(f, C.perhaps - 6, C.perhaps + 6)))}>
                <rect x={90} y={180} width={900} height={210} fill={UK.cream} stroke={UK.sumi} strokeWidth={5} />
                <rect x={104} y={194} width={872} height={182} fill="none" stroke={UK.sumi} strokeWidth={2} />
                <rect x={914} y={300} width={50} height={60} fill={UK.ver} />
              </g>
            ) : null}
          </g>
        ) : null}
        {f >= C.or - 8 ? (
          <g mask={wet < 1 ? "url(#s4wet)" : undefined}>
            <g transform={wcCam}><WcWorld f={f} /></g>
            <WcPaper />
          </g>
        ) : null}
        {/* Pigment pooling at the advancing wet edge */}
        {wet > 0 && wet < 1 ? (
          <g style={{ mixBlendMode: "multiply" }} filter="url(#wc-bleed)" opacity={1 - wet}>
            <path d={blob(540, 980, 60 + wet * 1500, 60 + wet * 1800, 77, 12, 0.22)} fill="none" stroke="#3f6fa8" strokeWidth={60} />
          </g>
        ) : null}
      </svg>
      <Title text="WOULD HUMAN CIVILISATION EXIST?" f={f} from={C.would} to={C.perhaps - 6} look="uki" y={200} size={62} />
      <LightCut f={f} dur={dur} />
    </AbsoluteFill>
  );
};
