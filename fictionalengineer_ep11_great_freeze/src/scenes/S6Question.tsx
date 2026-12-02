// S6 — Final twist and question. A crayon Earth in space, white and blue; the camera drifts in.
// "Rebuild civilization" — warm city lights sprout across it; "or a frozen world forever" — they flicker
// out and ice swallows the globe. "What do you think?" — a frost slam and crack, then the FictionalEngineer
// end card on an icy night with the question.
import React from "react";
import { useCurrentFrame } from "remotion";
import { C, CText, INK, Ink, Oval, PAPER, Page, Shape, Title, WaxFill, arc, prog, springish } from "../crayon/kit";
import { Pt, rng } from "../crayon/core";
import { Crack, Flake, FrostEdge, ICE, Snowfall, lerp, ramp, sm } from "../crayon/ice";
import { wcue } from "../timing";

const GX = 540, GY = 820, GR = 380;
const STARS = (() => { const r = rng(17); return Array.from({ length: 46 }, () => ({ x: r() * 1080, y: r() * 1920, s: 2 + r() * 5, p: r() * 6 })); })();
const blobP = (cx: number, cy: number, rx: number, ry: number, seed: number): Pt[] => {
  const r = rng(seed);
  const n = 16;
  const pts: Pt[] = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, k = 0.7 + r() * 0.5;
    return { x: cx + Math.cos(a) * rx * k, y: cy + Math.sin(a) * ry * k };
  });
  pts.push(pts[0]);
  return pts;
};
const LAND: Pt[][] = [blobP(20, -110, 120, 110, 1), blobP(-200, 130, 80, 110, 2), blobP(230, 140, 90, 70, 3), blobP(-250, -150, 60, 45, 4), blobP(120, 300, 70, 40, 5)];
const LIGHTS = (() => { const r = rng(5); return Array.from({ length: 22 }, () => ({ x: (r() - 0.5) * 520, y: (r() - 0.5) * 420, d: r() })); })();

export const S6Question: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cReb = wcue(10, 2, "S6"), cOr = wcue(11, 0, "S6"), cFrozen = wcue(11, 5, "S6"), cFor = wcue(11, 7, "S6");
  const cWhat = wcue(12, 0, "S6"), cThink = wcue(12, 3, "S6");
  const SLAM = cThink + 22; // frost slam → end card
  const endK = f >= SLAM;
  const z = lerp(0.9, 1.28, sm(ramp(f, 0, SLAM)));
  const spin = f * 0.9;
  const lightsOn = sm(ramp(f, cReb, cReb + 30)) * (1 - sm(ramp(f, cOr + 6, cFrozen + 6)));
  const ice = lerp(0.45, 1, sm(ramp(f, cOr + 4, cFor + 20)));
  const slam = sm(ramp(f, SLAM - 10, SLAM)) * (1 - sm(ramp(f, SLAM + 4, SLAM + 22)));
  return (
    <Page bg={ICE.night}>
      {/* stars */}
      {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s * (0.7 + 0.3 * Math.sin(f * 0.15 + s.p))} fill="#fff" opacity={0.8} />)}
      {!endK ? (
        <g transform={`translate(${GX} ${GY}) scale(${z}) translate(${-GX} ${-GY})`}>
          {/* glow */}
          <circle cx={GX} cy={GY} r={GR + 60} fill={ICE.M} opacity={0.18} />
          <Oval cx={GX} cy={GY} rx={GR} c={ICE.deep} seed={301} gap={18} w={16} />
          <clipPath id="s6g"><circle cx={GX} cy={GY} r={GR - 6} /></clipPath>
          <g clipPath="url(#s6g)">
            {[-1, 0, 1].map((k) => (
              <g key={k} transform={`translate(${GX + ((spin % 760) - 380) + k * 760} ${GY})`}>
                {LAND.map((p, i) => <Shape key={i} pts={p} c={ice > 0.85 ? C.white : i % 2 ? C.grass : ICE.L} ink={8} seed={310 + i} gap={12} w={11} />)}
                {LIGHTS.map((l, i) => lightsOn * 1.2 > l.d ? <circle key={i} cx={l.x} cy={l.y} r={7 + (i % 3) * 3} fill={C.yellow} stroke={INK} strokeWidth={3} opacity={Math.min(1, (lightsOn * 1.2 - l.d) * 4) * (0.8 + 0.2 * Math.sin(f * 0.6 + i))} /> : null)}
              </g>
            ))}
            {/* ice sheet growing from both poles */}
            <WaxFill pts={[...arc(GX, GY - GR, GR * 1.2, 0, 180, 18, GR * ice * 0.9), { x: GX - GR * 1.2, y: GY - GR - 10 }, { x: GX + GR * 1.2, y: GY - GR - 10 }]} c={C.white} gap={16} ang={20} w={18} seed={330} />
            <WaxFill pts={[...arc(GX, GY + GR, GR * 1.2, 180, 360, 18, GR * ice * 0.9), { x: GX + GR * 1.2, y: GY + GR + 10 }, { x: GX - GR * 1.2, y: GY + GR + 10 }]} c={C.white} gap={16} ang={160} w={18} seed={331} />
            <WaxFill pts={[...arc(GX, GY, GR, 0, 360, 30)]} c={ICE.M} gap={30} ang={120} w={14} seed={332} draw={sm(ramp(f, cFrozen, cFor + 30))} />
          </g>
          <Ink pts={arc(GX, GY, GR, 0, 360, 40)} w={13} seed={333} close />
          {/* frost crystals reaching off the globe once it freezes */}
          {f > cFrozen ? [0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2 + 0.3, k = sm(ramp(f, cFrozen + i * 3, cFrozen + 20 + i * 3));
            return <Flake key={i} x={GX + Math.cos(a) * (GR + 40)} y={GY + Math.sin(a) * (GR + 40)} r={34 * k} rot={f * 2 + i * 10} c={ICE.M} seed={340 + i} />;
          }) : null}
        </g>
      ) : null}
      {!endK ? (
        <>
          <Title f={f} inAt={cReb - 2} outAt={cOr - 4} y={250} size={96} c={C.yellow} text="REBUILD?" rot={-3} />
          <Title f={f} inAt={cFrozen - 4} outAt={cWhat - 4} y={250} size={92} c={ICE.M} text="FROZEN FOREVER?" rot={2} />
          <Title f={f} inAt={cWhat} y={210} size={74} c={C.white} text="COULD YOU SURVIVE" rot={-2} />
          <Title f={f} inAt={cWhat + 8} y={320} size={92} c={ICE.M} text="THE GREAT FREEZE?" rot={1} />
        </>
      ) : null}
      {/* end card: icy night, falling snow, logo, the question */}
      {endK ? <EndCard f={f - SLAM} /> : null}
      {/* the dramatic icy transition */}
      {slam > 0 ? (
        <g opacity={slam}>
          <rect width={1080} height={1920} fill={ICE.frost} />
          <FrostEdge k={1.2} seed={44} />
          <Crack from={{ x: 0, y: 900 }} to={{ x: 1080, y: 1000 }} k={sm(ramp(f, SLAM - 8, SLAM))} seed={41} w={12} c={ICE.deep} />
          <Crack from={{ x: 300, y: 0 }} to={{ x: 760, y: 1920 }} k={sm(ramp(f, SLAM - 6, SLAM + 2))} seed={42} w={10} c={ICE.deep} />
        </g>
      ) : null}
      {/* frost creeps back over the end card in the final second */}
      {endK ? <FrostEdge k={sm(ramp(f, dur - 45, dur)) * 0.9} seed={45} /> : null}
    </Page>
  );
};

const EndCard: React.FC<{ f: number }> = ({ f }) => {
  const a = prog(f, 4, 10), b = prog(f, 12, 10);
  const tag = springish(f - 28, 120, 16);
  return (
    <g>
      <Snowfall f={f} n={45} speed={3} wind={0.6} big={6} seed={9} />
      <Title f={f} inAt={0} y={330} size={74} c={C.white} text="COULD YOU SURVIVE" rot={-2} />
      <Title f={f} inAt={6} y={440} size={92} c={ICE.M} text="THE GREAT FREEZE?" rot={1} />
      <text x={540} y={760} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} letterSpacing={8} fill={PAPER} opacity={prog(f, 0, 10)}>A WHAT-IF STORY BY</text>
      <CText x={540} y={900} size={150} c={C.yellow} text="Fictional" draw={a} />
      <CText x={540} y={1060} size={150} c="#3fe0ff" text="Engineer" draw={b} />
      <g opacity={Math.min(1, Math.max(0, tag))} transform={`translate(0 ${(1 - Math.min(1, Math.max(0, tag))) * 30})`}>
        <rect x={250} y={1105} width={580 * Math.min(1, Math.max(0, tag))} height={8} rx={4} fill={ICE.M} />
        <text x={540} y={1170} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={33} letterSpacing={3} fill={PAPER}>QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
      </g>
      {[[150, 640], [930, 620], [120, 1230], [960, 1250]].map(([x, y], i) => <Flake key={i} x={x} y={y} r={46} rot={f * 1.5 + i * 15} c={ICE.M} seed={400 + i} />)}
    </g>
  );
};
