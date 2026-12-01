import React from "react";
import { interpolate } from "remotion";
import { Book, C, Ground, INK, Ink, Kid, Oval, Page, Rect, Robot, SKINS, Shape, Star, Tablet, Title, Wipe, arc, clamp, polyP, prog, springish, useBoil } from "../crayon/kit";
import { wcue } from "../timing";

// The hand-drawn school with a bell on its roof
const School: React.FC<{ draw: number; bell: number; f: number }> = ({ draw, bell, f }) => {
  const swing = bell > 0 ? Math.sin(f * 0.9) * 22 * bell : 0;
  return (
    <g>
      <Shape pts={polyP([200, 640, 540, 470, 880, 640])} c={C.red} draw={draw} seed={11} />
      <Rect x={230} y={640} w={620} h={420} r={6} c={C.yellow} draw={draw} seed={12} />
      {[290, 450, 630, 790].map((x, i) => i === 1 || i === 2 ? null : <Rect key={x} x={x - 50} y={700} w={100} h={100} r={6} c={C.sky} draw={draw} seed={13 + i} />)}
      <Rect x={480} y={860} w={120} h={200} r={8} c={C.brown} draw={draw} seed={17} />
      <Rect x={240} y={860} w={120} h={100} r={6} c={C.sky} draw={draw} seed={18} />
      <Rect x={720} y={860} w={120} h={100} r={6} c={C.sky} draw={draw} seed={19} />
      <Rect x={430} y={680} w={220} h={80} r={10} c={C.white} draw={draw} seed={20} />
      {draw >= 1 ? <text x={540} y={738} textAnchor="middle" fontFamily="Lilita One" fontSize={50} fill={INK}>SCHOOL</text> : null}
      {/* bell tower */}
      <Rect x={500} y={400} w={80} h={90} r={4} c={C.orange} draw={draw} seed={21} />
      <g transform={`rotate(${swing} 540 410)`}>
        <Shape pts={[...arc(540, 440, 32, 180, 360, 10), { x: 576, y: 470 }, { x: 504, y: 470 }, { x: 508, y: 440 }]} c={C.yellow} draw={draw} seed={22} />
        <Oval cx={540} cy={474} rx={9} c={INK} draw={draw} seed={23} />
      </g>
      {bell > 0 ? [0, 1, 2].map((i) => {
        const r = 70 + ((f * 4 + i * 30) % 90);
        return <g key={i} opacity={bell * (1 - (r - 70) / 90)}><Ink pts={arc(540, 445, r, 200, 250, 6)} w={8} seed={30 + i} /><Ink pts={arc(540, 445, r, 290, 340, 6)} w={8} seed={33 + i} /></g>;
      }) : null}
    </g>
  );
};

// the closed notebook the school folds into
const Notebook: React.FC<{ s: number }> = ({ s }) => (
  <g transform={`translate(540 800) scale(${s}) translate(-540 -800)`}>
    <Rect x={330} y={560} w={420} h={520} r={14} c={C.purple} seed={41} />
    <Rect x={330} y={560} w={50} h={520} r={8} c={C.dark} seed={42} />
    {[620, 700, 780, 860, 940, 1020].map((y, i) => <Oval key={y} cx={355} cy={y} rx={12} c={C.grey} ink={6} seed={43 + i} />)}
    <Rect x={430} y={650} w={260} h={110} r={10} c={C.white} seed={50} />
    <text x={560} y={725} textAnchor="middle" fontFamily="Lilita One" fontSize={56} fill={INK}>CLOSED</text>
  </g>
);

export const S1End: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const c = (w: number) => wcue(0, w, "S1");
  const cEvery = c(2), cSchool = c(3), cClosed = c(8), cAI = c(10), cEveryone = c(12), cTeacher = c(13);

  const dark = 1 - prog(f, cEvery - 2, 8);
  const schoolDraw = interpolate(f, [cEvery, cSchool + 14], [0, 1], clamp);
  const bell = f > cSchool && f < cClosed ? 1 : 0;
  const fold = prog(f, cClosed - 2, 10);               // school squashes flat...
  const nb = springish(f - cClosed - 6, 200, 12);      // ...and becomes a closed notebook
  const nbOut = prog(f, cAI - 8, 8);
  const robot = springish(f - cAI + 2, 160, 12);
  const around = (i: number) => prog(f, cEveryone - 8 + i * 4, 10);

  return (
    <Page bg="#fffaf0">
      {/* dark opening page */}
      {dark > 0 ? <rect width={1080} height={1920} fill="#1b2140" opacity={dark} /> : null}
      <Title f={f} inAt={1} outAt={cEvery - 6} y={980} size={200} c={C.yellow} text="WHAT IF..." rot={-3} dur={9} />
      {/* soft crayon background: grass and sky */}
      {dark < 1 ? (
        <g opacity={1 - dark}>
          <Ground y={1080} />
        </g>
      ) : null}
      {/* the school, then its fold into a notebook */}
      {f < cClosed + 10 && schoolDraw > 0 ? (
        <g transform={`translate(540 1060) scale(${1 - fold * 0.98} ${1 - fold * 0.2}) translate(-540 -1060)`}>
          <School draw={schoolDraw} bell={bell} f={f} />
        </g>
      ) : null}
      {f >= cClosed + 6 && nbOut < 1 ? <g opacity={1 - nbOut}><Notebook s={nb * (1 - nbOut * 0.4)} /></g> : null}
      {/* the AI teacher and the drawings around it */}
      {f >= cAI - 2 ? (
        <g>
          {[
            <Book key="b1" x={190} y={620} c={C.red} rot={-12} />,
            <Book key="b2" x={890} y={640} c={C.grass} rot={10} />,
            <g key="pc"><Rect x={110} y={860} w={170} h={120} r={10} c={C.dark} seed={61} /><Rect x={126} y={876} w={138} h={88} r={6} c={C.sky} seed={62} /><Rect x={170} y={980} w={50} h={30} r={4} c={C.grey} seed={63} /></g>,
            <Kid key="k1" x={900} y={1120} s={0.62} skin={SKINS[2]} hair="#1e120a" shirt={C.orange} pants={C.purple} hairStyle="puffs" mood="wow" aR={140} seed={64} />,
            <Kid key="k2" x={180} y={1160} s={0.58} skin={SKINS[0]} hair="#c98a2a" shirt={C.grass} pants={C.blue} mood="happy" aL={150} seed={65} />,
            <Star key="s1" x={300} y={520} r={34} />,
            <Star key="s2" x={780} y={500} r={28} c={C.pink} seed={9} />,
          ].map((el, i) => {
            const k = around(i);
            return k > 0 ? <g key={i} opacity={Math.min(1, k * 1.5)} transform={`translate(0 ${(1 - k) * 40})`}>{el}</g> : null;
          })}
          <g transform={`translate(540 1170) scale(${0.4 + 0.6 * robot}) translate(-540 -1170)`}>
            <Robot x={540} y={1170} s={1.05} face={f > cTeacher ? "talk" : "happy"} aR={120} aL={25} glow={robot} t={f}
              hold={<Tablet x={180} y={-420} w={190} h={140} rot={-8} glow={1}>
                <Star x={40} y={40} r={22} />
                <Ink pts={[{ x: 80, y: 30 }, { x: 140, y: 30 }]} w={8} c={C.white} seed={66} />
                <Ink pts={[{ x: 80, y: 60 }, { x: 125, y: 60 }]} w={8} c={C.white} seed={67} />
              </Tablet>} />
          </g>
        </g>
      ) : null}
      {/* titles */}
      <Title f={f} inAt={cSchool} outAt={cAI - 4} y={230} size={98} c={C.sky} text="WHAT IF SCHOOLS" />
      <Title f={f} inAt={cSchool + 10} outAt={cAI - 2} y={370} size={128} c={C.orange} text="DISAPPEARED" rot={-2} />
      <Title f={f} inAt={cAI} y={230} size={104} c={C.grass} text="AND AI TAUGHT" />
      <Title f={f} inAt={cAI + 8} y={370} size={136} c={C.pink} text="EVERYONE?" rot={-2} />
      <Wipe f={f} dur={dur} first c={C.sky} />
    </Page>
  );
};
