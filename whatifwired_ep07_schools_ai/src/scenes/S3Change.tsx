import React from "react";
import { C, CText, Ground, INK, Ink, Kid, Oval, Page, Rect, SKINS, ScribbleWipe, Shape, Star, Stroke, Tablet, Title, Wipe, arc, noise1, polyP, prog, rectP, springish, useBoil } from "../crayon/kit";
import { Pt } from "../crayon/core";
import { wcue } from "../timing";

// irregular continent outline
const blobP = (cx: number, cy: number, rx: number, ry: number, seed: number, n = 26): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + 0.28 * noise1(i * 0.55, seed) + 0.12 * noise1(i * 1.7, seed + 9);
    out.push({ x: cx + Math.cos(a) * rx * k, y: cy + Math.sin(a) * ry * k });
  }
  out[n] = out[0];
  return out;
};
const CONTS = [
  { x: 260, y: 640, rx: 150, ry: 95, s: 1, c: C.grass }, { x: 320, y: 880, rx: 80, ry: 120, s: 2, c: C.lime },
  { x: 560, y: 610, rx: 100, ry: 70, s: 3, c: C.orange }, { x: 590, y: 860, rx: 95, ry: 130, s: 4, c: C.yellow },
  { x: 820, y: 650, rx: 170, ry: 100, s: 5, c: C.pink }, { x: 880, y: 940, rx: 80, ry: 55, s: 6, c: C.purple },
];
const SCHOOLS = [[220, 630], [330, 880], [560, 600], [600, 880], [800, 640], [900, 680], [880, 940]];
const SCREENS = [[300, 660], [250, 610], [340, 900], [530, 620], [580, 830], [620, 900], [770, 610], [860, 690], [900, 940], [190, 680]];

const MiniSchool: React.FC<{ x: number; y: number; draw: number }> = ({ x, y, draw }) => (
  <g>
    <Shape pts={polyP([x - 34, y - 6, x, y - 34, x + 34, y - 6])} c={C.red} ink={6} seed={x + 1} gap={7} draw={draw} />
    <Rect x={x - 28} y={y - 6} w={56} h={40} r={3} c={C.yellow} ink={6} seed={x + 2} gap={7} draw={draw} />
  </g>
);
const Screen: React.FC<{ x: number; y: number; k: number; t: number; i: number }> = ({ x, y, k, t, i }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-46} y={-38} width={92} height={76} rx={14} fill="#7ef3ff" opacity={0.25 + 0.15 * Math.sin(t * 0.3 + i)} />
    <Rect x={-30} y={-22} w={60} h={44} r={6} c={C.dark} ink={6} seed={500 + i} gap={8} />
    <Rect x={-22} y={-14} w={44} h={28} r={4} c={i % 2 ? C.sky : C.teal} ink={4} seed={520 + i} gap={6} />
  </g>
);
// a vignette card: a little framed picture
const Card: React.FC<{ x: number; y: number; w: number; h: number; c: string; label: string; k: number; children: React.ReactNode; seed: number }> = ({ x, y, w, h, c, label, k, children, seed }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <Rect x={-w / 2} y={-h / 2} w={w} h={h} r={16} c={c} seed={seed} gap={20} />
    <g transform={`translate(0 ${h / 2 - 20})`}>{children}</g>
    <Rect x={-w / 2 + 20} y={-h / 2 - 34} w={w - 40} h={64} r={12} c={C.white} seed={seed + 1} />
    <text x={0} y={-h / 2 + 12} textAnchor="middle" fontFamily="Lilita One" fontSize={42} fill={INK}>{label}</text>
  </g>
);
// big crayon brain
const Brain: React.FC<{ x: number; y: number; s?: number; glow?: number; t: number }> = ({ x, y, s = 1, glow = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 ? <ellipse cx={0} cy={0} rx={220} ry={170} fill="#7ef3ff" opacity={0.18 * glow * (0.8 + 0.2 * Math.sin(t * 0.2))} /> : null}
    <Shape pts={blobP(0, 0, 170, 120, 77, 30)} c={C.pink} seed={600} gap={14} />
    <Ink pts={[{ x: 0, y: -118 }, { x: 10, y: -60 }, { x: -8, y: 0 }, { x: 8, y: 60 }, { x: 0, y: 118 }]} w={9} seed={601} />
    {[[-110, -40, -60, -70], [-120, 30, -60, 10], [60, -70, 120, -40], [60, 20, 130, 40], [-70, 70, -20, 90], [30, 80, 90, 70]].map(([a, b, c2, d], i) => (
      <Ink key={i} pts={arc((a + c2) / 2, (b + d) / 2, Math.hypot(c2 - a, d - b) / 2, 200, 340, 8)} w={8} seed={602 + i} />
    ))}
    <CText x={0} y={30} size={90} c={C.sky} text="AI" />
  </g>
);
const FactCard: React.FC<{ x: number; y: number; r: number; text: string; seed: number }> = ({ x, y, r, text, seed }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <Rect x={-110} y={-60} w={220} h={120} r={10} c={C.white} seed={seed} gap={14} />
    <text x={0} y={14} textAnchor="middle" fontFamily="Lilita One" fontSize={40} fill={INK}>{text}</text>
  </g>
);

export const S3Change: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const a = (w: number) => wcue(3, w, "S3");
  const b = (w: number) => wcue(4, w, "S3");
  const cCould = a(1), cMore = a(3), cFlex = a(4), cPers = a(6);
  const cBut = b(0), cCatch = b(3), cLearning = b(4), cMem = b(8), cFacts = b(9);
  const P2 = cPers - 4;
  const wipeAt = (at: number) => Math.max(0, 1 - Math.abs(f - at) / 6);
  const dark = prog(f, cBut - 2, 12);
  const hit = cCatch;
  const sh = f >= hit ? Math.exp(-(f - hit) / 6) * 18 : 0;
  const flash = f >= hit ? Math.exp(-(f - hit) / 4) * 0.55 : 0;
  const shx = (noise1(f * 0.9, 3)) * sh, shy = (noise1(f * 0.9, 8)) * sh;

  // ---- phase 1: the world map; schools rub out, screens pop up ----
  const phase1 = f < P2 + 1 ? (
    <g>
      <Rect x={70} y={480} w={940} h={640} r={20} c={C.sky} seed={480} gap={24} draw={prog(f, 0, 16)} />
      {CONTS.map((c, i) => <Shape key={i} pts={blobP(c.x, c.y, c.rx, c.ry, c.s)} c={c.c} seed={490 + i} draw={prog(f, 3 + i * 2, 12)} />)}
      {SCHOOLS.map(([x, y], i) => {
        const gone = prog(f, cCould + i * 3, 8);
        if (gone >= 1) return null;
        return (
          <g key={i} opacity={1 - gone} transform={`translate(${x} ${y}) scale(${1 - gone * 0.5}) translate(${-x} ${-y})`}>
            <MiniSchool x={x} y={y} draw={prog(f, 6 + i, 8)} />
            {gone > 0.1 ? <Stroke pts={[{ x: x - 40, y: y - 30 }, { x: x + 40, y: y + 30 }]} c={C.red} w={10} seed={540 + i} /> : null}
          </g>
        );
      })}
      {SCREENS.map(([x, y], i) => {
        const k = Math.max(0, Math.min(1.1, springish(f - (cMore - 6 + i * 2), 220, 12)));
        return k > 0 ? <Screen key={i} x={x} y={y} k={k} t={f} i={i} /> : null;
      })}
    </g>
  ) : null;

  // ---- phase 2: learning from a bedroom, a garden and a library, all linked to one AI brain ----
  const cards = [
    { x: 220, y: 1010, c: C.purple, label: "BEDROOM", seed: 620 },
    { x: 540, y: 1060, c: C.lime, label: "GARDEN", seed: 630 },
    { x: 860, y: 1010, c: C.orange, label: "LIBRARY", seed: 640 },
  ];
  const brainK = Math.max(0, Math.min(1.05, springish(f - P2 - 4, 170, 12)));
  const phase2 = f > P2 - 1 ? (
    <g transform={`translate(${shx} ${shy})`}>
      <Ground y={1180} sticks />
      {cards.map((cd, i) => {
        const k = Math.max(0, Math.min(1.05, springish(f - (P2 + 4 + i * 6), 200, 12)));
        const link = prog(f, P2 + 14 + i * 4, 12);
        const fade = 1 - dark * 0.55;
        return (
          <g key={i}>
            {link > 0 ? (
              <g opacity={fade}>
                <Stroke pts={[{ x: 540, y: 740 }, { x: (540 + cd.x) / 2, y: 820 }, { x: cd.x, y: cd.y - 120 }]} c={dark > 0.5 ? C.grey : "#7ef3ff"} w={12} seed={650 + i} draw={link} />
              </g>
            ) : null}
            <g opacity={fade + 0.2}>
              <Card x={cd.x} y={cd.y} w={260} h={230} c={cd.c} label={cd.label} k={k} seed={cd.seed}>
                {i === 0 ? <><Rect x={-100} y={-70} w={110} h={50} r={8} c={C.sky} ink={7} seed={660} /><Kid x={50} y={0} s={0.36} skin={SKINS[3]} hair="#1a1a1a" shirt={C.yellow} pants={C.blue} hairStyle="bun" sit mood={dark > 0.5 ? "worried" : "happy"} seed={661} /></> : null}
                {i === 1 ? <><Oval cx={-80} cy={-60} rx={30} c={C.yellow} ink={6} seed={670} /><Shape pts={polyP([70, -10, 90, -110, 110, -10])} c={C.grass} ink={6} seed={671} gap={8} /><Kid x={-10} y={0} s={0.36} skin={SKINS[2]} hair="#120c08" shirt={C.red} pants={C.dark} hairStyle="short" mood={dark > 0.5 ? "worried" : "happy"} aR={120} seed={672} /></> : null}
                {i === 2 ? <><Rect x={-110} y={-150} w={70} h={140} r={4} c={C.brown} ink={7} seed={680} />{[0, 1, 2].map((j) => <Rect key={j} x={-104 + j * 20} y={-140} w={16} h={56} r={2} c={[C.red, C.sky, C.grass][j]} ink={4} seed={681 + j} gap={5} />)}<Kid x={40} y={0} s={0.36} skin={SKINS[0]} hair="#c98a2a" shirt={C.sky} pants={C.purple} hairStyle="long" mood={dark > 0.5 ? "worried" : "happy"} seed={685} /></> : null}
              </Card>
            </g>
          </g>
        );
      })}
      {brainK > 0 ? <g opacity={1 - dark * 0.4}><Brain x={540} y={650} s={0.85 * brainK} glow={1 - dark} t={f} /></g> : null}
      {/* memorising facts: a pile of fact cards falls in */}
      {f > cMem - 4 ? [
        { x: 410, y: 660, r: -10, t: "2 × 2 = 4" }, { x: 670, y: 640, r: 8, t: "H2O" }, { x: 540, y: 720, r: -3, t: "1492" }, { x: 420, y: 800, r: 6, t: "Pi = 3.14" }, { x: 680, y: 790, r: -7, t: "A B C" },
      ].map((fc, i) => {
        const k = springish(f - (cMem - 2 + i * 3), 220, 12);
        return k > 0 ? <g key={i} transform={`translate(0 ${(1 - Math.min(1, k)) * -260})`} opacity={Math.min(1, k * 2)}><FactCard x={fc.x} y={fc.y} r={fc.r} text={fc.t} seed={700 + i * 3} /></g> : null;
      }) : null}
    </g>
  ) : null;

  return (
    <Page>
      {phase1}{phase2}
      {dark > 0 ? <rect width={1080} height={1920} fill="#0b0f1e" opacity={dark * 0.45} /> : null}
      <Title f={f} inAt={cCould} outAt={P2 - 3} y={230} size={112} c={C.grass} text="LEARN ANYWHERE," />
      <Title f={f} inAt={cMore} outAt={P2 - 2} y={360} size={120} c={C.orange} text="ANY WAY!" rot={-2} />
      <Title f={f} inAt={P2 + 2} outAt={cBut - 4} y={250} size={110} c={C.sky} text="ONE AI BRAIN," />
      <Title f={f} inAt={P2 + 8} outAt={cBut - 3} y={380} size={110} c={C.pink} text="MILLIONS OF KIDS" />
      {f >= cCatch - 2 ? (
        <g transform={`translate(${shx * 1.5} ${shy * 1.5})`}>
          <Title f={f} inAt={cCatch - 2} y={250} size={104} c={C.orange} text="BUT CAN AI REALLY" dur={7} />
          <Title f={f} inAt={cCatch + 3} y={400} size={128} c={C.red} text="REPLACE SCHOOL?" rot={-2} dur={7} />
        </g>
      ) : null}
      {flash > 0 ? <rect width={1080} height={1920} fill="#fff3c8" opacity={flash} /> : null}
      <ScribbleWipe k={wipeAt(P2)} c={C.orange} seed={11} />
      <Wipe f={f} dur={dur} c={C.red} />
    </Page>
  );
};
