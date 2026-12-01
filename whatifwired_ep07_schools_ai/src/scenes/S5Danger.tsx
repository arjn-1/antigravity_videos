import React from "react";
import { interpolate } from "remotion";
import { Book, C, Cloud, Ground, INK, Ink, Kid, Oval, Page, QMark, Rect, Robot, SKINS, Shape, Star, Stroke, Tablet, Title, Wipe, arc, clamp, polyP, prog, springish, useBoil } from "../crayon/kit";
import { wcue } from "../timing";

// a wifi symbol, optionally crossed out
const Wifi: React.FC<{ x: number; y: number; s?: number; crossed?: number; c?: string }> = ({ x, y, s = 1, crossed = 0, c = C.sky }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Oval cx={0} cy={0} rx={14} c={c} ink={6} seed={501} />
    {[45, 85, 125].map((r, i) => <Stroke key={r} pts={arc(0, 0, r, 225, 315, 10)} c={c} w={14} seed={502 + i} />)}
    {crossed > 0 ? <Stroke pts={[{ x: -120, y: -150 }, { x: -120 + 240 * crossed, y: -150 + 190 * crossed }]} c={C.red} w={22} seed={506} /> : null}
  </g>
);

// a blackboard on the wall
const Board: React.FC<{ x: number; y: number; wrong: boolean; draw: number }> = ({ x, y, wrong, draw }) => (
  <g>
    <Rect x={x} y={y} w={460} h={250} r={12} c={C.brown} draw={draw} seed={511} />
    <Rect x={x + 20} y={y + 20} w={420} h={210} r={8} c="#2f5a3e" draw={draw} seed={512} />
    {draw >= 1 ? <text x={x + 230} y={y + 150} textAnchor="middle" fontFamily="Lilita One" fontSize={96} fill={wrong ? "#ff6b6b" : "#f2f2f2"}>{wrong ? "2 + 2 = 5" : "2 + 2 = 4"}</text> : null}
  </g>
);

// a distant glowing digital classroom, floating like a dream
const DigitalClass: React.FC<{ x: number; y: number; k: number; t: number }> = ({ x, y, k, t }) => (
  <g opacity={Math.min(1, k)} transform={`translate(${x} ${y + Math.sin(t * 0.08) * 8}) scale(${0.7 + 0.3 * k})`}>
    <ellipse cx={0} cy={0} rx={250} ry={180} fill="#7ef3ff" opacity={0.25} />
    <Rect x={-200} y={-130} w={400} h={260} r={20} c={C.dark} seed={521} />
    <Rect x={-178} y={-108} w={356} h={216} r={10} c="#1d4f8a" seed={522} gap={11} />
    {[-110, 0, 110].map((dx, i) => (
      <g key={i}>
        <Oval cx={dx} cy={-20} rx={34} c={SKINS[i + 1]} ink={6} seed={523 + i} />
        <Rect x={dx - 40} y={20} w={80} h={70} r={18} c={[C.orange, C.grass, C.pink][i]} ink={6} seed={527 + i} />
      </g>
    ))}
    <Star x={150} y={-80} r={18} />
  </g>
);

export const S5Danger: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const c = (l: number, w: number) => wcue(l, w, "S5");
  const cMake = c(7, 2), cMist = c(7, 3), cNot = c(7, 5), cEvery = c(7, 6), cRel = c(7, 8), cNet = c(7, 9), cDev = c(7, 11);
  const cWithout = c(8, 0), cHuman = c(8, 1), cEdu = c(8, 3), cMore = c(8, 6), cUneq = c(8, 7);

  const phaseB = cNot - 3;
  const phaseC = cWithout - 4;

  let body: React.ReactNode;
  if (f < phaseB) {
    // A: the robot teaches... and gets it wrong
    const wrong = f >= cMist;
    const flash = wrong ? Math.exp(-(f - cMist) / 5) : 0;
    const q = springish(f - cMist - 4, 220, 10);
    const sh = wrong ? Math.exp(-(f - cMist) / 7) * 14 : 0;
    body = (
      <g transform={`translate(${Math.sin(f * 3.1) * sh} 0)`}>
        <Ground y={1080} c="#c9a77a" />
        <Board x={560} y={520} wrong={wrong} draw={interpolate(f, [0, 12], [0.4, 1], clamp)} />
        <Robot x={330} y={1100} s={0.9} face={wrong ? "error" : "talk"} t={f} aR={wrong ? 40 : 125} aL={20} />
        <Kid x={850} y={1110} s={0.9} sit skin={SKINS[1]} hair="#1e120a" shirt={C.yellow} pants={C.blue} mood={wrong ? "worried" : "think"} aL={-20} aR={-20} seed={540} />
        {q > 0 ? <g transform={`translate(170 640) scale(${Math.min(1.15, q) * 1.4}) rotate(${Math.sin(f * 0.25) * 8}) translate(-170 -640)`}><QMark x={170} y={640} s={1} c={C.red} /></g> : null}
        {flash > 0 ? <rect width={1080} height={1920} fill={C.red} opacity={flash * 0.25} /> : null}
      </g>
    );
  } else if (f < phaseC) {
    // B: a student with no device or internet, looking at a classroom they can't reach
    const g = f - phaseB;
    const cls = springish(g - 4, 120, 14);
    const cross = prog(f, cNet - 2, 10);
    body = (
      <g>
        <Ground y={1080} c="#b8a888" />
        <Cloud x={200} y={560} s={0.8} c="#e6e9ef" />
        <DigitalClass x={730} y={640} k={cls} t={f} />
        {/* dotted path that breaks off before reaching the classroom */}
        <g opacity={Math.min(1, cls)}>
          {[0, 1, 2, 3, 4].map((i) => <Oval key={i} cx={330 + i * 55} cy={900 - i * 45} rx={9} c={C.grey} ink={4} seed={550 + i} />)}
        </g>
        <Kid x={260} y={1120} s={1.0} skin={SKINS[4]} hair="#120c08" shirt={C.orange} pants={C.brown} hairStyle="curly" mood="sad" aL={10} aR={30} seed={560} />
        <Wifi x={260} y={720} s={0.8} crossed={cross} c={C.grey} />
        {f > cDev - 4 ? <g opacity={prog(f, cDev - 4, 8)}>
          <Rect x={470} y={1010} w={120} h={80} r={10} c={C.grey} seed={570} />
          <Stroke pts={[{ x: 455, y: 995 }, { x: 605, y: 1105 }]} c={C.red} w={14} seed={571} />
        </g> : null}
      </g>
    );
  } else {
    // C: split page — the gap grows, then community support bridges it
    const g = f - phaseC;
    const split = prog(g, 0, 12);
    const tilt = interpolate(f, [cMore - 6, cUneq + 6], [0, -11], clamp) * (1 - prog(f, cUneq + 6, 12));
    const bridge = prog(f, cUneq + 4, 12);
    const hope = prog(f, cUneq + 6, 14);
    body = (
      <g>
        <Ground y={1080} c={hope > 0.5 ? C.grass : "#b8a888"} />
        {/* the split line */}
        <g opacity={1 - hope}><Ink pts={[{ x: 540, y: 470 }, { x: 540, y: 480 + 780 * split }]} w={12} c={C.dark} seed={580} /></g>
        {/* seesaw of opportunity */}
        <g transform={`rotate(${tilt} 540 1060)`}>
          <Rect x={110} y={1040} w={860} h={30} r={12} c={C.orange} seed={581} />
          {/* left: student with AI tools */}
          <Kid x={260} y={1040} s={0.75} skin={SKINS[0]} hair="#c98a2a" shirt={C.sky} pants={C.blue} mood="happy" aR={hope > 0.5 ? 70 : 120} seed={590} />
          <Tablet x={400} y={800} w={140} h={100} rot={-6} glow={1}><Star x={30} y={30} r={16} /></Tablet>
          <g transform="translate(150 760) scale(0.32)"><Robot x={0} y={0} face="happy" t={f} /></g>
          {/* right: student without reliable access */}
          <Kid x={800} y={1040} s={0.75} skin={SKINS[2]} hair="#1e120a" shirt={C.pink} pants={C.purple} hairStyle="puffs" mood={hope > 0.5 ? "happy" : "sad"} aL={hope > 0.5 ? 70 : 20} seed={600} />
          <g opacity={1 - hope}><Wifi x={890} y={760} s={0.5} crossed={1} c={C.grey} /></g>
        </g>
        <Shape pts={polyP([500, 1100, 580, 1100, 540, 1060])} c={C.brown} seed={610} />
        {/* community support: a bridge, a shared library tablet and helping hands */}
        {bridge > 0 ? (
          <g>
                        {hope > 0 ? <g opacity={hope} transform={`translate(0 ${(1 - hope) * 30})`}>
              <Rect x={430} y={540} w={220} h={130} r={14} c={C.grass} seed={630} />
              <text x={540} y={625} textAnchor="middle" fontFamily="Lilita One" fontSize={42} fill={INK}>LIBRARY</text>
              <Tablet x={930} y={690} w={130} h={90} rot={8} glow={1}><Star x={28} y={28} r={14} c={C.pink} seed={631} /></Tablet>
              <Kid x={540} y={980} s={0.55} adult skin={SKINS[5]} hair="#5a3a1e" shirt={C.purple} pants={C.dark} hairStyle="bun" mood="happy" aL={110} aR={110} seed={640} />
              <Star x={380} y={720} r={22} />
              <Star x={700} y={700} r={18} c={C.pink} seed={7} />
            </g> : null}
          </g>
        ) : null}
        <Title f={f} inAt={cHuman} outAt={cUneq + 2} y={220} size={90} c={C.sky} text="HUMAN GUIDANCE" />
        <Title f={f} inAt={cMore} outAt={cUneq + 2} y={350} size={110} c={C.red} text="MATTERS" rot={-2} />
        <Title f={f} inAt={cUneq + 6} y={250} size={100} c={C.grass} text="TOGETHER, WE" />
        <Title f={f} inAt={cUneq + 10} y={380} size={110} c={C.orange} text="CLOSE THE GAP" rot={-2} />
      </g>
    );
  }

  return (
    <Page bg="#f6f1e6">
      {body}
      <Title f={f} inAt={2} outAt={phaseC - 6} y={210} size={110} c={C.sky} text="AI IS POWERFUL." />
      <Title f={f} inAt={cMist} outAt={phaseC - 6} y={350} size={104} c={C.red} text="BUT NOT PERFECT." rot={-2} />
      <Wipe f={f} dur={dur} c={C.orange} />
    </Page>
  );
};
