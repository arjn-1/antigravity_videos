import React from "react";
import { C, Cloud, Ground, INK, Ink, Kid, Oval, Page, QMark, Rect, Robot, SKINS, Shape, Stroke, Tablet, Title, Wipe, arc, clamp, polyP, prog, springish, useBoil } from "../crayon/kit";
import { interpolate } from "remotion";
import { wcue } from "../timing";

// ---------- local drawings ----------
const Slide: React.FC<{ x: number; y: number; draw: number }> = ({ x, y, draw }) => (
  <g>
    <Rect x={x} y={y - 330} w={24} h={330} r={6} c={C.red} draw={draw} seed={301} />
    <Rect x={x + 120} y={y - 330} w={24} h={330} r={6} c={C.red} draw={draw} seed={302} />
    {[0, 1, 2, 3].map((i) => <Rect key={i} x={x + 20} y={y - 300 + i * 70} w={104} h={14} r={4} c={C.orange} draw={draw} seed={303 + i} />)}
    <Rect x={x - 10} y={y - 350} w={164} h={28} r={8} c={C.yellow} draw={draw} seed={308} />
    <Shape pts={polyP([x + 144, y - 340, x + 400, y - 20, x + 400, y + 6, x + 366, y + 6, x + 144, y - 296])} c={C.yellow} draw={draw} seed={309} />
  </g>
);

const Swing: React.FC<{ x: number; y: number; draw: number; sway: number }> = ({ x, y, draw, sway }) => (
  <g>
    <Rect x={x - 150} y={y - 420} w={24} h={420} r={6} c={C.purple} draw={draw} seed={311} />
    <Rect x={x + 126} y={y - 420} w={24} h={420} r={6} c={C.purple} draw={draw} seed={312} />
    <Rect x={x - 170} y={y - 440} w={340} h={30} r={10} c={C.pink} draw={draw} seed={313} />
    <g transform={`rotate(${sway} ${x} ${y - 410})`}>
      <Ink pts={[{ x: x - 50, y: y - 410 }, { x: x - 50, y: y - 130 }]} w={7} draw={draw} seed={314} />
      <Ink pts={[{ x: x + 50, y: y - 410 }, { x: x + 50, y: y - 130 }]} w={7} draw={draw} seed={315} />
      <Rect x={x - 70} y={y - 140} w={140} h={26} r={8} c={C.orange} draw={draw} seed={316} />
    </g>
  </g>
);

const Football: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 52, rot = 0 }) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <Oval cx={x} cy={y} rx={r} c={C.white} seed={321} />
    <Shape pts={polyP([x, y - 18, x + 17, y - 5, x + 11, y + 15, x - 11, y + 15, x - 17, y - 5])} c={INK} ink={4} seed={322} />
    <Ink pts={[{ x, y: y - 18 }, { x, y: y - r + 4 }]} w={5} seed={323} />
    <Ink pts={[{ x: x + 17, y: y - 5 }, { x: x + r - 6, y: y - 14 }]} w={5} seed={324} />
    <Ink pts={[{ x: x - 17, y: y - 5 }, { x: x - r + 6, y: y - 14 }]} w={5} seed={325} />
    <Ink pts={[{ x: x + 11, y: y + 15 }, { x: x + 26, y: y + r - 8 }]} w={5} seed={326} />
    <Ink pts={[{ x: x - 11, y: y + 15 }, { x: x - 26, y: y + r - 8 }]} w={5} seed={327} />
  </g>
);

const Desk: React.FC<{ x: number; y: number; s?: number; seed?: number; draw?: number }> = ({ x, y, s = 1, seed = 1, draw = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* chair behind */}
    <Rect x={-40} y={-200} w={80} h={110} r={10} c={C.orange} draw={draw} seed={seed + 1} />
    <Rect x={-50} y={-100} w={100} h={20} r={6} c={C.orange} draw={draw} seed={seed + 2} />
    <Rect x={-44} y={-80} w={14} h={80} r={4} c={C.brown} draw={draw} seed={seed + 3} />
    <Rect x={30} y={-80} w={14} h={80} r={4} c={C.brown} draw={draw} seed={seed + 4} />
    {/* desk */}
    <Rect x={-110} y={-150} w={220} h={30} r={8} c={C.yellow} draw={draw} seed={seed + 5} />
    <Rect x={-95} y={-120} w={18} h={120} r={4} c={C.brown} draw={draw} seed={seed + 6} />
    <Rect x={77} y={-120} w={18} h={120} r={4} c={C.brown} draw={draw} seed={seed + 7} />
  </g>
);

// a faded crayon "memory" vignette in a thought bubble
const Memory: React.FC<{ x: number; y: number; k: number; label: string; children: React.ReactNode; c: string }> = ({ x, y, k, label, children, c }) => {
  if (k <= 0) return null;
  return (
    <g opacity={Math.min(1, k * 1.4) * 0.92} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * Math.min(1, k)})`}>
      <Shape pts={[...arc(0, 0, 175, 0, 360, 30, 135)]} c="#f3eee4" draw={Math.min(1, k * 1.3)} seed={x} ink={8} />
      <g opacity={0.55}>{children}</g>
      <rect x={-120} y={92} width={240} height={52} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={5} />
      <text x={0} y={130} textAnchor="middle" fontFamily="Lilita One" fontSize={36} fill={c}>{label}</text>
    </g>
  );
};

export const S4Lose: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const c = (l: number, w: number) => wcue(l, w, "S4");
  const cSchools = c(5, 1), cMiss = c(5, 4), cDaily = c(5, 5), cFriend = c(5, 6), cTeam = c(5, 7), cFace = c(5, 9), cGuid = c(5, 10);
  const cAI = c(6, 0), cExplain = c(6, 2), cBut = c(6, 5), cReplace = c(6, 6), cHuman = c(6, 7), cConn = c(6, 8), cHarder = c(6, 11);

  const phaseB = cMiss - 2;   // classroom
  const phaseC = cAI - 4;     // robot + child

  let body: React.ReactNode;
  if (f < phaseB) {
    // A: the empty playground, wind blowing through
    const d = interpolate(f, [2, 30], [0, 1], clamp);
    const sway = Math.sin(f * 0.12) * 10;
    body = (
      <g>
        <Cloud x={230} y={560} s={1.1} c="#e8eef5" />
        <Cloud x={820} y={520} s={0.9} c="#e8eef5" />
        <Ground y={1080} c="#7fae7a" />
        <Slide x={110} y={1090} draw={d} />
        <Swing x={790} y={1090} draw={interpolate(f, [8, 36], [0, 1], clamp)} sway={sway} />
        <Football x={560 + Math.sin(f * 0.05) * 8} y={1040} rot={f * 0.6} />
        {[0, 1, 2].map((i) => {
          const xx = ((f * 9 + i * 360) % 1300) - 160;
          return <g key={i} opacity={0.7}><Ink pts={[{ x: xx, y: 700 + i * 90 }, { x: xx + 120, y: 690 + i * 90 }, { x: xx + 170, y: 705 + i * 90 }]} w={7} c="#8a96a8" seed={330 + i} /><Ink pts={[{ x: xx + 40, y: 730 + i * 90 }, { x: xx + 130, y: 724 + i * 90 }]} w={6} c="#8a96a8" seed={333 + i} /></g>;
        })}
      </g>
    );
  } else if (f < phaseC) {
    // B: empty classroom, a child alone with a tablet; faded memories of what's missing
    const g = f - phaseB;
    const room = interpolate(g, [0, 18], [0, 1], clamp);
    const kid = springish(f - cDaily + 4);
    body = (
      <g>
        <Rect x={150} y={490} w={780} h={230} r={10} c="#3d6b4a" draw={room} seed={341} />
        <Ink pts={[{ x: 200, y: 560 }, { x: 340, y: 560 }]} w={6} c="#e6e6e6" draw={room} seed={342} />
        <Ink pts={[{ x: 200, y: 610 }, { x: 420, y: 610 }]} w={6} c="#e6e6e6" draw={room} seed={343} />
        <Ground y={1080} c="#c9a77a" />
        <Desk x={180} y={1080} s={0.8} seed={350} draw={room} />
        <Desk x={900} y={1080} s={0.8} seed={360} draw={room} />
        <Desk x={180} y={900} s={0.6} seed={370} draw={room} />
        <Desk x={900} y={900} s={0.6} seed={380} draw={room} />
        {kid > 0 ? (
          <g transform={`translate(540 1110) scale(${0.6 + 0.4 * Math.min(1, kid)}) translate(-540 -1110)`}>
            <Kid x={540} y={1110} s={0.95} sit skin={SKINS[3]} hair="#2a1a10" shirt={C.teal} pants={C.blue} hairStyle="long" mood="sad" aL={-30} aR={-30} seed={390} />
            <Tablet x={540} y={1000} w={130} h={86} glow={0.6} />
          </g>
        ) : null}
        <Memory x={250} y={790} k={prog(f, cFriend - 4, 14)} label="FRIENDS" c={C.orange}>
          <Kid x={-55} y={70} s={0.42} skin={SKINS[1]} shirt={C.orange} mood="happy" aL={150} aR={60} seed={400} />
          <Kid x={55} y={70} s={0.42} skin={SKINS[0]} hair="#c98a2a" shirt={C.purple} pants={C.red} hairStyle="puffs" mood="happy" aL={60} aR={150} seed={410} />
        </Memory>
        <Memory x={830} y={790} k={prog(f, cTeam - 4, 14)} label="TEAMWORK" c={C.grass}>
          <Kid x={-60} y={70} s={0.4} skin={SKINS[4]} shirt={C.grass} mood="happy" aR={100} seed={420} />
          <Kid x={60} y={70} s={0.4} skin={SKINS[2]} shirt={C.red} hairStyle="bun" mood="happy" aL={100} seed={430} />
          <Rect x={-30} y={-20} w={60} h={60} r={6} c={C.yellow} seed={435} />
        </Memory>
        <Memory x={540} y={690} k={prog(f, cFace - 2, 14)} label="GUIDANCE" c={C.purple}>
          <Kid x={-50} y={80} s={0.4} adult skin={SKINS[5]} hair="#5a3a1e" shirt={C.purple} pants={C.dark} hairStyle="bun" mood="happy" aR={70} seed={440} />
          <Kid x={60} y={80} s={0.36} skin={SKINS[2]} shirt={C.sky} mood="wow" seed={450} />
        </Memory>
      </g>
    );
  } else {
    // C: the robot explains, but can't read the child's feelings
    const g = f - phaseC;
    const rb = springish(g, 160, 12);
    const q = springish(f - cHuman + 2, 220, 10);
    const face = f < cBut ? "talk" : f < cReplace + 6 ? "think" : "question";
    const scan = f > cBut && f < cConn ? 1 : 0;
    body = (
      <g>
        <Ground y={1080} c="#9fb39a" />
        <Cloud x={860} y={560} s={0.8} c="#e8eef5" />
        <g transform={`translate(330 1120) scale(${0.5 + 0.5 * Math.min(1, rb)}) translate(-330 -1120)`}>
          <Robot x={330} y={1120} s={0.95} face={face} t={f} aR={f < cBut ? 110 : 60} aL={20}
            hold={f < cBut ? <Tablet x={190} y={-430} w={170} h={120} rot={6}>
              <text x={20} y={55} fontFamily="Lilita One" fontSize={40} fill="#7ef3ff">A B C</text>
              <text x={20} y={95} fontFamily="Lilita One" fontSize={32} fill={C.yellow}>1 2 3</text>
            </Tablet> : null} />
        </g>
        {/* scanning beam toward the child's face */}
        {scan ? <g opacity={0.5 + 0.3 * Math.sin(f * 0.5)}>
          <Shape pts={polyP([430, 760, 760, 700, 760, 860])} c="#bff4ff" ink={0} seed={460} gap={18} />
        </g> : null}
        <Kid x={790} y={1120} s={1.05} skin={SKINS[2]} hair="#1e120a" shirt={C.pink} pants={C.purple} hairStyle="puffs" mood={f > cConn ? "worried" : "sad"} aL={10} aR={10} blink={Math.floor(f / 40) % 4 === 3} seed={470} />
        {q > 0 ? <g transform={`translate(330 540) scale(${Math.min(1.1, q)}) rotate(${Math.sin(f * 0.2) * 6}) translate(-330 -540)`}><QMark x={330} y={540} s={1.3} c={C.red} /></g> : null}
        <Title f={f} inAt={cHuman} y={260} size={86} c={C.sky} text="HUMAN CONNECTION" />
        <Title f={f} inAt={cHarder - 4} y={400} size={110} c={C.red} text="IS HARDER" rot={-2} />
      </g>
    );
  }

  return (
    <Page bg="#f6f1e6">
      {body}
      <Title f={f} inAt={cSchools} outAt={phaseC - 6} y={210} size={110} c={C.sky} text="NO CLASSROOMS." />
      <Title f={f} inAt={cFriend} outAt={phaseC - 6} y={330} size={88} c={C.orange} text="NO REAL-LIFE SCHOOL" rot={-1} />
      <Title f={f} inAt={cTeam} outAt={phaseC - 6} y={450} size={104} c={C.purple} text="COMMUNITY?" rot={-2} />
      <Wipe f={f} dur={dur} c={C.sky} />
    </Page>
  );
};
