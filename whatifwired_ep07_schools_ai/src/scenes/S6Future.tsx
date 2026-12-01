import React from "react";
import { interpolate } from "remotion";
import { WaxFill, rectP, Book, C, Ground, INK, Ink, Kid, Oval, PAPER, Page, Rect, Robot, SKINS, ScribbleWipe, Shape, Star, Stroke, Title, arc, clamp, ellP, polyP, prog, springish, useBoil } from "../crayon/kit";
import { CrayonLogo } from "../components/CrayonLogo";
import { wcue } from "../timing";

const cut = (f: number, at: number, c: string) => {
  if (f >= at - 8 && f < at) return <ScribbleWipe k={(f - (at - 8)) / 8} c={c} />;
  if (f >= at && f < at + 8) return <g transform="rotate(180 540 960)"><ScribbleWipe k={1 - (f - at) / 8} c={c} /></g>;
  return null;
};

const Board: React.FC<{ draw?: number }> = ({ draw = 1 }) => (
  <g>
    <Rect x={150} y={470} w={780} h={300} r={10} c={C.grass} draw={draw} seed={301} />
    <Rect x={150} y={760} w={780} h={22} r={6} c={C.brown} draw={draw} seed={302} />
    {draw >= 1 ? <>
      <Ink pts={[{ x: 210, y: 560 }, { x: 260, y: 520 }, { x: 310, y: 560 }]} w={8} c={PAPER} seed={303} />
      <Ink pts={[{ x: 340, y: 545 }, { x: 390, y: 545 }]} w={8} c={PAPER} seed={304} />
      <Ink pts={ellP(460, 545, 30, 28, 16)} w={8} c={PAPER} seed={305} close />
      <Ink pts={[{ x: 600, y: 640 }, { x: 680, y: 560 }, { x: 760, y: 640 }, { x: 840, y: 560 }]} w={8} c={C.yellow} seed={306} />
    </> : null}
  </g>
);

// a mini robot the kids are building
const MiniBot: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <Rect x={x - 40} y={y - 70} w={80} h={70} r={12} c={C.orange} seed={311} ink={8} />
    <Rect x={x - 30} y={y - 130} w={60} h={50} r={10} c={C.sky} seed={312} ink={8} />
    <circle cx={x - 12} cy={y - 105} r={6} fill={INK} /><circle cx={x + 12} cy={y - 105} r={6} fill={INK} />
    <Ink pts={[{ x, y: y - 130 }, { x, y: y - 160 }]} w={6} seed={313} />
    <Oval cx={x} cy={y - 166} rx={9} c={C.red} ink={6} seed={314} />
  </g>
);

const Easel: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <Stroke pts={[{ x: x - 70, y }, { x, y: y - 300 }, { x: x + 70, y }]} c={C.brown} w={12} seed={321} />
    <Rect x={x - 90} y={y - 290} w={180} h={150} r={6} c={C.white} seed={322} ink={9} />
    <Oval cx={x - 30} cy={y - 230} rx={30} c={C.yellow} ink={6} seed={323} />
    <Shape pts={polyP([x - 70, y - 160, x - 10, y - 220, x + 40, y - 170, x + 75, y - 200, x + 75, y - 160])} c={C.grass} ink={6} seed={324} />
  </g>
);

const Flask: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g>
    <Shape pts={polyP([x - 18, y - 120, x + 18, y - 120, x + 18, y - 80, x + 60, y, x - 60, y, x - 18, y - 80])} c={C.pink} seed={331} ink={9} />
    {[0, 1, 2].map((i) => <Oval key={i} cx={x + Math.sin(t * 0.2 + i) * 10} cy={y - 140 - ((t * 2 + i * 25) % 70)} rx={9} c={C.lime} ink={5} seed={332 + i} />)}
  </g>
);

// the crayon Earth with books, computers and children around it
const Earth: React.FC<{ f: number; r: number }> = ({ f, r }) => {
  const items = [
    (x: number, y: number) => <Book x={x} y={y} c={C.red} s={0.8} />,
    (x: number, y: number) => <Kid x={x} y={y + 60} s={0.36} skin={SKINS[2]} shirt={C.orange} hairStyle="puffs" mood="happy" aL={150} aR={150} seed={341} />,
    (x: number, y: number) => <g><Rect x={x - 55} y={y - 40} w={110} h={76} r={8} c={C.dark} seed={342} ink={8} /><Rect x={x - 44} y={y - 30} w={88} h={56} r={5} c={C.sky} seed={343} ink={5} /></g>,
    (x: number, y: number) => <Kid x={x} y={y + 60} s={0.36} skin={SKINS[0]} shirt={C.grass} hair="#c98a2a" mood="happy" aL={150} aR={30} seed={344} />,
    (x: number, y: number) => <Book x={x} y={y} c={C.blue} s={0.8} rot={12} />,
    (x: number, y: number) => <Kid x={x} y={y + 60} s={0.36} skin={SKINS[4]} shirt={C.purple} hairStyle="curly" hair="#120c08" mood="happy" aL={30} aR={150} seed={345} />,
    (x: number, y: number) => <Star x={x} y={y} r={34} />,
    (x: number, y: number) => <Kid x={x} y={y + 60} s={0.36} skin={SKINS[3]} shirt={C.yellow} hairStyle="long" hair="#2a1a10" mood="happy" aL={150} aR={150} seed={346} />,
  ];
  return (
    <g>
      <Oval cx={540} cy={860} rx={r} c={C.sky} seed={350} gap={16} />
      <Shape pts={polyP([400, 740, 520, 700, 600, 760, 560, 860, 470, 880, 420, 820])} c={C.grass} seed={351} ink={9} />
      <Shape pts={polyP([600, 900, 700, 880, 730, 960, 660, 1010, 600, 980])} c={C.grass} seed={352} ink={9} />
      <Shape pts={polyP([380, 930, 450, 920, 470, 990, 410, 1010])} c={C.grass} seed={353} ink={9} />
      {items.map((it, i) => {
        const a = (i / items.length) * Math.PI * 2 + f * 0.012;
        const k = prog(f, i * 2, 8);
        return k > 0 ? <g key={i} opacity={k}>{it(540 + Math.cos(a) * (r + 120), 860 + Math.sin(a) * (r + 110))}</g> : null;
      })}
    </g>
  );
};

export const S6Future: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const c9 = (w: number) => wcue(9, w, "S6");
  const cBut = c9(7), cTogether = c9(12);
  const cWhich = wcue(10, 0, "S6"), cChoose = wcue(10, 3, "S6");
  const v2 = cBut - 4;            // teacher + robot side by side
  const v3 = cWhich - 6;          // zoom out to the Earth
  const closeAt = cChoose + 16;   // the notebook closes
  const L0 = closeAt + 18;

  let view: React.ReactNode;
  if (f < v2) {
    // the classroom returns: kids build, paint, experiment and play, with AI helpers
    const d = (i: number) => interpolate(f, [2 + i * 5, 16 + i * 5], [0, 1], clamp);
    view = (
      <g>
        <Ground y={1120} c={C.orange} />
        <Board draw={d(0)} />
        {f > 18 ? <>
          <Easel x={190} y={1130} />
          <Kid x={330} y={1200} s={0.62} skin={SKINS[1]} hair="#1e120a" shirt={C.red} pants={C.blue} mood="happy" aL={30} aR={120} seed={361} />
          <Rect x={440} y={1060} w={220} h={24} r={6} c={C.brown} seed={362} />
          <MiniBot x={550} y={1060} />
          <Kid x={480} y={1200} s={0.55} skin={SKINS[3]} hairStyle="bun" hair="#2a1a10" shirt={C.grass} pants={C.purple} mood="wow" aR={110} seed={363} />
          <Kid x={630} y={1200} s={0.55} skin={SKINS[4]} hairStyle="curly" hair="#120c08" shirt={C.yellow} pants={C.blue} mood="happy" aL={110} seed={364} />
          <Flask x={860} y={1110} t={f} />
          <Kid x={760} y={1200} s={0.6} skin={SKINS[0]} hairStyle="long" hair="#c98a2a" shirt={C.purple} pants={C.dark} mood="wow" aR={100} seed={365} />
        </> : null}
        {f > 30 ? <Robot x={960} y={1210} s={0.36} face="happy" aL={120} t={f} /> : null}
      </g>
    );
  } else if (f < v3) {
    // a human teacher and the friendly AI robot, side by side
    const g = f - v2;
    const hi = springish(f - cTogether + 4, 200, 10);
    const tR = 40 + 100 * Math.min(1, hi);
    view = (
      <g>
        <Ground y={1120} c={C.orange} />
        <Board />
        <g transform={`translate(0 ${(1 - Math.min(1, springish(g, 180, 12))) * 120})`}>
          <Kid x={360} y={1220} s={1.05} adult skin={SKINS[2]} hairStyle="bun" hair="#1e120a" shirt={C.teal} pants={C.dark} mood="happy" aL={20} aR={tR} seed={371} />
          <Robot x={720} y={1220} s={0.95} face="happy" aL={tR} aR={25} t={f} glow={0.4} />
        </g>
        {hi > 0.3 ? [0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2 + 0.3, r = 60 + 50 * Math.min(1, hi);
          return <Star key={i} x={540 + Math.cos(a) * r} y={720 + Math.sin(a) * r} r={20} c={[C.yellow, C.pink, C.sky, C.grass, C.orange][i]} seed={380 + i} />;
        }) : null}
        {[{ x: 190, s: SKINS[0], h: "short", sh: C.red }, { x: 890, s: SKINS[1], h: "puffs", sh: C.purple }].map((k, i) => (
          <Kid key={i} x={k.x} y={1250} s={0.5} skin={k.s} hairStyle={k.h as "short"} hair="#2a1a10" shirt={k.sh} pants={C.blue} mood="happy" aL={140} aR={140} seed={390 + i} />
        ))}
      </g>
    );
  } else {
    // zoom out: a crayon Earth surrounded by books, computers and children
    const g = f - v3;
    const z = interpolate(g, [0, 60], [1.25, 0.95], clamp);
    view = (
      <g transform={`translate(540 860) scale(${z}) translate(-540 -860)`}>
        {[[120, 520], [940, 600], [180, 1180], [900, 1160], [520, 460]].map(([x, y], i) => <Star key={i} x={x} y={y} r={18 + (i % 2) * 8} seed={400 + i} c={i % 2 ? C.yellow : C.white} />)}
        <Earth f={g} r={230} />
      </g>
    );
  }

  // the notebook closes over the page, then the end card on the dark cover
  const close = prog(f, closeAt, 14);
  const dark = f >= closeAt ? 1 : 0;
  return (
    <Page bg={f >= closeAt + 14 ? "#1b2140" : f >= v3 ? "#1f2a4a" : "#fffaf0"}>
      {f < closeAt + 14 ? view : null}
      {cut(f, v2, C.pink)}
      {cut(f, v3, C.sky)}
      {f >= closeAt && f < closeAt + 14 ? (
        // the cover swings shut from the left edge
        <g transform={`translate(0 0) scale(${Math.max(0.02, close)} 1)`}>
          <Rect x={0} y={0} w={1080} h={1920} r={0} c={C.purple} seed={410} />
          <Rect x={0} y={0} w={70} h={1920} r={0} c={C.dark} seed={411} />
        </g>
      ) : null}
      {f >= closeAt + 14 ? (
        <g>
          <rect width={1080} height={1920} fill="#1b2140" />
          <WaxFill pts={rectP(-20, -20, 1120, 1960)} c="#2b3466" gap={38} ang={14} w={30} bg seed={412} />
          {[0, 1, 2, 3].map((i) => <Star key={i} x={[150, 930, 220, 860][i]} y={[420, 380, 1220, 1260][i]} r={22} seed={420 + i} c={[C.yellow, C.pink, C.sky, C.yellow][i]} />)}
          <CrayonLogo f={f} L0={L0} />
        </g>
      ) : null}
      {dark ? null : null}
      <Title f={f} inAt={cWhich - 4} outAt={closeAt - 2} y={220} size={118} c={C.sky} text="AI TEACHERS" />
      <Title f={f} inAt={cWhich + 4} outAt={closeAt} y={350} size={94} c={C.orange} text="OR HUMAN TEACHERS?" rot={-2} />
      {f < 9 ? <g transform="rotate(180 540 960)"><ScribbleWipe k={1 - f / 9} c={C.grass} /></g> : null}
    </Page>
  );
};
