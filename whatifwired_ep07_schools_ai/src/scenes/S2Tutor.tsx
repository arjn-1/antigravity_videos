import React from "react";
import { C, CText, Ground, INK, Ink, Kid, Oval, Page, Rect, Robot, SKINS, ScribbleWipe, Shape, Star, Stroke, Sun, Tablet, Title, Wipe, arc, ellP, polyP, prog, springish, useBoil } from "../crayon/kit";
import { wcue } from "../timing";

// ---- local drawings ----
const Desk: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 420 }) => (
  <g>
    <Rect x={x - w / 2 + 20} y={y} w={22} h={150} r={4} c={C.brown} seed={301} />
    <Rect x={x + w / 2 - 42} y={y} w={22} h={150} r={4} c={C.brown} seed={302} />
    <Rect x={x - w / 2} y={y - 26} w={w} h={34} r={8} c={C.orange} seed={303} />
  </g>
);
const Apple: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Oval cx={0} cy={0} rx={30} ry={28} c={C.red} ink={8} seed={seed} />
    <Ink pts={[{ x: 0, y: -26 }, { x: 4, y: -44 }]} w={7} seed={seed + 1} />
    <Shape pts={ellP(16, -40, 14, 7, 10)} c={C.grass} ink={6} seed={seed + 2} gap={6} />
  </g>
);
const Planet: React.FC<{ x: number; y: number; r: number; c: string; ring?: boolean; seed?: number }> = ({ x, y, r, c, ring, seed = 1 }) => (
  <g>
    <Oval cx={x} cy={y} rx={r} c={c} seed={seed} />
    {ring ? <Ink pts={ellP(x, y, r * 1.6, r * 0.38, 28)} w={8} seed={seed + 1} c={C.orange} /> : null}
  </g>
);
const Dino: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shape pts={polyP([-120, 0, -60, -60, 20, -70, 60, -130, 100, -140, 120, -120, 90, -100, 70, -60, 80, 0, 40, 0, 30, -30, -40, -30, -50, 0])} c={C.grass} seed={321} />
    {[-50, -10, 30].map((px, i) => <Shape key={i} pts={polyP([px - 14, -60 - i * 4, px, -84 - i * 4, px + 14, -62 - i * 4])} c={C.orange} ink={7} seed={322 + i} gap={6} />)}
    <circle cx={98} cy={-124} r={6} fill={INK} />
  </g>
);
const Atom: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 60, 120].map((a, i) => (
      <g key={a} transform={`rotate(${a + t * 0.5})`}><Ink pts={ellP(0, 0, 90, 32, 30)} w={7} c={C.purple} seed={330 + i} /></g>
    ))}
    <Oval cx={0} cy={0} rx={22} c={C.pink} ink={7} seed={334} />
  </g>
);
const Bubble: React.FC<{ x: number; y: number; w: number; text: string; c?: string }> = ({ x, y, w, text, c = C.white }) => (
  <g>
    <Shape pts={[...polyP([x - w / 2, y - 60, x + w / 2, y - 60, x + w / 2, y + 40, x - 20, y + 40, x - 50, y + 80, x - 50, y + 40, x - w / 2, y + 40]).slice(0, -1), { x: x - w / 2, y: y - 60 }]} c={c} seed={340} gap={12} />
    <text x={x} y={y + 8} textAnchor="middle" fontFamily="Lilita One" fontSize={52} fill={INK}>{text}</text>
  </g>
);
const Clock: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g>
    <Oval cx={x} cy={y} rx={90} c={C.white} seed={350} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <circle key={i} cx={x + Math.cos(a) * 70} cy={y + Math.sin(a) * 70} r={5} fill={INK} />;
    })}
    <Ink pts={[{ x, y }, { x: x + Math.cos(t * 0.15) * 60, y: y + Math.sin(t * 0.15) * 60 }]} w={8} seed={351} />
    <Ink pts={[{ x, y }, { x: x + Math.cos(t * 0.02) * 40, y: y + Math.sin(t * 0.02) * 40 }]} w={10} seed={352} />
  </g>
);
const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 70 }) => (
  <Shape pts={[...arc(x, y, r, 60, 300, 18), ...arc(x + r * 0.45, y, r * 0.75, 260, 100, 14).reverse()]} c={C.yellow} seed={360} gap={10} />
);
// little robot face that lives on the tablet screen (same design as the big Robot's screen)
const ScreenBot: React.FC<{ w: number; h: number; t: number }> = ({ w, h, t }) => (
  <g transform={`translate(${w / 2} ${h / 2 + 10})`}>
    <Rect x={-60} y={-55} w={120} h={95} r={22} c="#8fd6ff" ink={7} seed={370} gap={9} />
    <Rect x={-46} y={-42} w={92} h={66} r={14} c="#16305a" ink={5} seed={371} gap={8} />
    <Stroke pts={arc(-20, -12, 10, 200, 340, 6)} c="#7ef3ff" w={7} outline={false} seed={372} />
    <Stroke pts={arc(20, -12, 10, 200, 340, 6)} c="#7ef3ff" w={7} outline={false} seed={373} />
    {Math.floor(t / 4) % 2 ? <Stroke pts={ellP(0, 8, 10, 6, 8)} c="#7ef3ff" w={6} outline={false} seed={374} /> : <Stroke pts={arc(0, 2, 14, 20, 160, 6)} c="#7ef3ff" w={6} outline={false} seed={374} />}
    <Ink pts={[{ x: 0, y: -55 }, { x: 0, y: -75 }]} w={6} seed={375} />
    <Oval cx={0} cy={-82} rx={10} c={C.yellow} ink={5} seed={376} />
  </g>
);
const pop = (f: number, at: number, d = 8) => Math.max(0, Math.min(1, springish(f - at, 200, 12)));

export const S2Tutor: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const a = (w: number) => wcue(1, w, "S2");
  const b = (w: number) => wcue(2, w, "S2");
  const cStudent = a(1), cPersonal = a(4), cAI = a(5), cLearning = a(7), cSpeed = a(11);
  const cDiff = b(0), cInter = b(3), cLessons = b(4), cBoring = b(7), cHelp = b(9), cAnytime = b(12);
  const P2 = cLessons - 4;        // three students, three lessons
  const P3 = cHelp - 6;           // help any time
  const wipeAt = (at: number) => Math.max(0, 1 - Math.abs(f - at) / 6);

  // ---- phase 1: one child at a desk, the AI on the tablet, maths and wonders around them ----
  const phase1 = f < P2 + 1 ? (
    <g>
      <Ground y={1150} />
      {/* a lamp and a plant on the desk make it home */}
      <Rect x={250} y={930} w={70} h={56} r={8} c={C.brown} seed={380} draw={prog(f, 4, 10)} />
      <Shape pts={polyP([255, 935, 230, 850, 285, 900, 300, 830, 315, 930])} c={C.grass} seed={381} draw={prog(f, 6, 10)} />
      <Kid x={470} y={1170} s={1.15} skin={SKINS[1]} hair="#1e120a" shirt={C.orange} pants={C.blue} hairStyle="curly" sit mood={f > cAI ? "wow" : "happy"} aL={f > cDiff ? 150 : 40} aR={60} seed={390} draw={prog(f, 2, 10)} />
      <Desk x={560} y={1020} w={620} />
      <g transform={`translate(730 ${900 - 20 * pop(f, cPersonal)}) scale(${0.7 + 0.3 * pop(f, cPersonal)})`}>
        <Tablet x={0} y={0} w={260} h={170} rot={6} glow={prog(f, cPersonal, 10)}>
          {f > cAI - 4 ? <ScreenBot w={228} h={138} t={f} /> : null}
        </Tablet>
      </g>
      {/* maths with apples: 2 + 3 = 5 */}
      {f > cLearning - 6 && f < cDiff + 6 ? (
        <g opacity={1 - prog(f, cDiff, 6)}>
          <Apple x={180} y={580} seed={400} s={pop(f, cLearning - 4)} />
          <Apple x={250} y={580} seed={403} s={pop(f, cLearning)} />
          <CText x={340} y={605} size={80} c={C.purple} text="+" draw={prog(f, cLearning + 4, 6)} />
          <Apple x={180} y={700} seed={406} s={pop(f, cLearning + 8)} />
          <Apple x={250} y={700} seed={409} s={pop(f, cLearning + 10)} />
          <Apple x={320} y={700} seed={412} s={pop(f, cLearning + 12)} />
          <CText x={760} y={650} size={140} c={C.orange} text="2+3=5" draw={prog(f, cSpeed - 10, 12)} />
          {[["1", 600, 540, C.sky], ["7", 960, 530, C.pink], ["9", 990, 760, C.grass], ["4", 110, 820, C.yellow]].map(([t, x, y, c], i) => (
            <g key={i} opacity={pop(f, cLearning + i * 5)}><CText x={x as number} y={y as number} size={90} c={c as string} text={t as string} /></g>
          ))}
        </g>
      ) : null}
      {/* difficult subjects become interactive: planets, a dinosaur, an atom */}
      {f > cDiff - 2 ? (
        <g>
          <g transform={`translate(0 ${-20 * Math.sin(f * 0.08)})`} opacity={pop(f, cDiff)}><Planet x={190} y={600} r={62} c={C.orange} ring seed={420} /></g>
          <g opacity={pop(f, cDiff + 6)}><Planet x={880} y={560} r={44} c={C.sky} seed={423} /><Star x={760} y={500} r={26} /></g>
          <g opacity={pop(f, cInter - 4)}><Dino x={820} y={860} s={0.9} /></g>
          <g opacity={pop(f, cInter + 4)}><Atom x={190} y={830} s={0.85} t={f} /></g>
        </g>
      ) : null}
    </g>
  ) : null;

  // ---- phase 2: two more students, two different lessons ----
  const phase2 = f > P2 - 1 && f < P3 + 1 ? (
    <g>
      <Ground y={1180} />
      <Ink pts={[{ x: 540, y: 470 }, { x: 540, y: 1180 }]} w={10} seed={440} />
      {/* language learner */}
      <Kid x={230} y={1180} s={0.95} skin={SKINS[4]} hair="#120c08" shirt={C.purple} pants={C.dark} hairStyle="puffs" mood="happy" aR={60} seed={441} />
      <Tablet x={420} y={1000} w={170} h={120} rot={6} glow={1}><ScreenBot w={138} h={88} t={f} /></Tablet>
      <g opacity={pop(f, P2 + 4)}><Bubble x={290} y={570} w={420} text="HOLA = HELLO" c={C.white} /></g>
      <g opacity={pop(f, P2 + 12)}><Bubble x={250} y={710} w={330} text="MERCI!" c={C.cream} /></g>
      {/* solar system explorer */}
      <g transform={`translate(810 700)`}>
        <Sun x={0} y={0} r={46} t={f} />
        {[[110, C.sky, 14], [160, C.red, 18], [210, C.grass, 22]].map(([r, c, pr], i) => {
          const ang = f * (0.05 - i * 0.012) + i * 2;
          return (
            <g key={i} opacity={pop(f, P2 + 6 + i * 4)}>
              <Ink pts={ellP(0, 0, r as number, (r as number) * 0.45, 36)} w={5} seed={450 + i} c={C.grey} />
              <Oval cx={Math.cos(ang) * (r as number)} cy={Math.sin(ang) * (r as number) * 0.45} rx={pr as number} c={c as string} ink={7} seed={455 + i} />
            </g>
          );
        })}
      </g>
      <Kid x={810} y={1180} s={0.95} skin={SKINS[5]} hair="#6b3a1e" shirt={C.teal} pants={C.blue} hairStyle="long" mood="wow" aL={150} aR={30} seed={460} />
    </g>
  ) : null;

  // ---- phase 3: help is available any time, day or night ----
  const night = prog(f, cAnytime - 4, 14);
  const phase3 = f > P3 - 1 ? (
    <g>
      <Ground y={1170} c={night > 0.5 ? C.teal : C.grass} />
      <g opacity={1 - night}><Sun x={210} y={620} r={70} t={f} /></g>
      <g opacity={night}><Moon x={860} y={610} r={70} />{[[700, 520], [980, 760], [760, 760]].map(([x, y], i) => <Star key={i} x={x} y={y} r={22} seed={470 + i} />)}</g>
      <g opacity={pop(f, P3 + 6)}><Clock x={540} y={640} t={f * 3} /></g>
      <Kid x={300} y={1170} s={1.0} skin={SKINS[1]} hair="#1e120a" shirt={C.orange} pants={C.blue} hairStyle="curly" mood="happy" aR={110} seed={390} />
      <Robot x={790} y={1170} s={0.72} face="talk" aL={110} glow={0.6 + 0.4 * Math.sin(f * 0.2)} t={f} />
      <Tablet x={480} y={1000} w={170} h={120} rot={-8} glow={0.7 + 0.3 * Math.sin(f * 0.3)}><ScreenBot w={138} h={88} t={f} /></Tablet>
    </g>
  ) : null;

  return (
    <Page dim={night * 0.2}>
      {phase1}{phase2}{phase3}
      <Title f={f} inAt={cStudent} outAt={P2 - 4} y={200} size={110} c={C.sky} text="ONE STUDENT." />
      <Title f={f} inAt={cPersonal} outAt={P2 - 3} y={320} size={104} c={C.orange} text="ONE PERSONAL" />
      <Title f={f} inAt={cAI} outAt={P2 - 2} y={440} size={118} c={C.pink} text="AI TEACHER." rot={-2} />
      <Title f={f} inAt={P2 + 2} outAt={P3 - 4} y={260} size={110} c={C.grass} text="EVERY LESSON" />
      <Title f={f} inAt={P2 + 8} outAt={P3 - 3} y={390} size={120} c={C.purple} text="IS DIFFERENT!" rot={-2} />
      <Title f={f} inAt={cHelp} y={260} size={120} c={C.yellow} text="HELP ANYTIME" />
      <Title f={f} inAt={cAnytime} y={390} size={110} c={C.sky} text="DAY OR NIGHT!" rot={-2} />
      <ScribbleWipe k={wipeAt(P2)} c={C.pink} seed={7} />
      <ScribbleWipe k={wipeAt(P3)} c={C.sky} seed={9} />
      <Wipe f={f} dur={dur} c={C.grass} />
    </Page>
  );
};
