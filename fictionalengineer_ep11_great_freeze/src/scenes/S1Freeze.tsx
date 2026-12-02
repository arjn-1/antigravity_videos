// S1 — The freezing begins. Hook: frost slams over the frame with "THE GREAT FREEZE!", shatters away
// to a lively crayon city; then an icy wave sweeps across, frosting buildings, cars, trees and people,
// while a giant thermometer plunges.
import React from "react";
import { C, Ground, INK, Ink, Kid, Oval, Page, Rect, SKINS, Shape, Sun, Title, WaxFill, Wipe, arc, rectP } from "../crayon/kit";
import { Building, Car, Crack, FrostEdge, ICE, IceWave, Snowfall, Thermometer, Tree, clamp01, lerp, ramp, sm } from "../crayon/ice";
import { wcue } from "../timing";

const BLD = [
  { x: 30, w: 180, h: 560, c: C.red }, { x: 230, w: 150, h: 760, c: C.purple }, { x: 400, w: 200, h: 640, c: C.yellow },
  { x: 620, w: 160, h: 820, c: C.teal }, { x: 800, w: 220, h: 600, c: C.orange },
];
const ROAD = 1180;

export const S1Freeze: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoilLocal();
  const cWoke = wcue(0, 3, "S1"), cAnd = wcue(1, 0, "S1"), cWorld = wcue(1, 3, "S1"), cFreez = wcue(1, 5, "S1");
  // Hook: frost + title + crack, then shatter away
  const hookOut = sm(ramp(f, 30, 44));
  const hook = f < 46;
  // Wave sweeps on "entire world ... freezing"
  const w0 = cAnd + 6, w1 = cFreez + 26;
  const wx = lerp(-200, 1300, sm(ramp(f, w0, w1)));
  const frostAt = (x: number) => clamp01((wx - x) / 260);
  const temp = lerp(24, -48, sm(ramp(f, cWorld - 6, cFreez + 30)));
  const thermo = sm(ramp(f, cAnd - 4, cAnd + 10));
  const shake = f > w0 && f < w1 ? Math.sin(f * 2.3) * 5 : 0;
  const z = lerp(1.0, 1.1, sm(ramp(f, 40, dur)));
  const frozenAll = sm(ramp(f, w1 - 10, w1 + 10));
  return (
    <Page bg="#fffaf0">
      <g transform={`translate(${540 + shake} 960) scale(${z}) translate(-540 -960)`}>
        {/* sky: warm blue, frozen grey-blue behind the wave */}
        <WaxFill pts={rectP(-40, -40, 1160, 1260)} c={C.sky} gap={36} ang={16} w={30} bg seed={3} />
        <clipPath id="s1frz"><rect x={-300} y={-100} width={Math.max(0, wx + 200)} height={2200} /></clipPath>
        <g clipPath="url(#s1frz)">
          <rect x={-40} y={-40} width={1160} height={1260} fill={ICE.L} opacity={0.85} />
          <WaxFill pts={rectP(-40, -40, 1160, 1260)} c={ICE.M} gap={40} ang={160} w={26} bg seed={4} />
        </g>
        <g opacity={1 - frozenAll * 0.75}><Sun x={170} y={250} r={80} t={f} /></g>
        {/* birds: fly right, faster once the wave comes */}
        {[0, 1, 2, 3].map((i) => {
          const bx = ((i * 260 + f * (3 + (f > w0 ? 6 : 0))) % 1300) - 100, by = 360 + i * 50 + Math.sin(f * 0.2 + i) * 14;
          const fl = Math.sin(f * 0.5 + i) * 14;
          return <Ink key={i} pts={[{ x: bx - 30, y: by - fl }, { x: bx, y: by }, { x: bx + 30, y: by - fl }]} w={8} seed={60 + i} />;
        })}
        {BLD.map((b, i) => <Building key={i} x={b.x} y={ROAD - 20} w={b.w} h={b.h} c={frostAt(b.x + b.w / 2) > 0.8 ? ICE.L : b.c} frost={frostAt(b.x + b.w / 2)} seed={10 + i * 13} lit={0.2} />)}
        {/* road */}
        <Rect x={-30} y={ROAD - 20} w={1140} h={140} r={0} c={C.dark} seed={90} gap={22} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Ink key={i} pts={[{ x: i * 200 + 20, y: ROAD + 50 }, { x: i * 200 + 110, y: ROAD + 50 }]} w={10} c={C.yellow} seed={91 + i} />)}
        <g clipPath="url(#s1frz)">
          <WaxFill pts={rectP(-30, ROAD - 20, 1140, 140)} c={ICE.M} gap={26} ang={20} w={16} seed={95} />
        </g>
        {/* sidewalk and plaza below the road (under the subtitles) */}
        <WaxFill pts={rectP(-40, ROAD + 120, 1160, 900)} c={C.grey} gap={34} ang={12} w={26} bg seed={97} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <Ink key={"t" + i} pts={[{ x: -20, y: ROAD + 220 + i * 110 }, { x: 1100, y: ROAD + 200 + i * 110 }]} w={6} c={C.dark} seed={200 + i} />)}
        <g clipPath="url(#s1frz)">
          <rect x={-40} y={ROAD + 120} width={1160} height={900} fill={C.white} opacity={0.75} />
          <WaxFill pts={rectP(-40, ROAD + 120, 1160, 900)} c={ICE.M} gap={30} ang={160} w={20} bg seed={98} />
        </g>
        <Ink pts={[{ x: -20, y: ROAD + 120 }, { x: 1100, y: ROAD + 118 }]} w={12} seed={99} />
        {/* trees */}
        {[140, 520, 960].map((x, i) => <Tree key={x} x={x} y={ROAD - 10} s={0.55} snow={frostAt(x)} seed={120 + i * 5} />)}
        {/* cars drive until the ice reaches them */}
        {[{ x0: -150, c: C.red, sp: 7 }, { x0: 450, c: C.blue, sp: 5 }, { x0: 900, c: C.lime, sp: 6 }].map((cr, i) => {
          const stopF = Math.min(f, w0 + ((cr.x0 + 300) / 1500) * (w1 - w0));
          const x = ((cr.x0 + stopF * cr.sp) % 1400 + 1400) % 1400 - 150;
          const fr = frostAt(x);
          return <Car key={i} x={x} y={ROAD + 90} s={0.7} c={cr.c} frost={fr} snow={fr * 0.5} wheel={stopF * 12} seed={130 + i * 9} />;
        })}
        {/* people walking, freezing mid-step */}
        {[{ x0: 100, sk: SKINS[0], sh: C.pink, hs: "long" as const }, { x0: 620, sk: SKINS[3], sh: C.grass, hs: "short" as const }, { x0: 860, sk: SKINS[2], sh: C.orange, hs: "puffs" as const }].map((p, i) => {
          const fr = frostAt(p.x0);
          const walk = f < w0 + 20 ? f : w0 + 20;
          const x = p.x0 + Math.sin(walk * 0.08 + i) * 60 * (fr > 0.5 ? 0 : 1);
          const bob = fr > 0.5 ? 0 : Math.abs(Math.sin(walk * 0.3 + i)) * 6;
          return (
            <g key={i}>
              <Kid x={x} y={ROAD - 30 - bob} s={0.42} adult={i !== 2} skin={p.sk} shirt={p.sh} pants={C.blue} hairStyle={p.hs} mood={fr > 0.5 ? "wow" : "happy"} aL={10 + bob * 3} aR={10 - bob * 2} seed={140 + i * 20} />
              {fr > 0 ? <g opacity={fr * 0.8}><WaxFill pts={rectP(x - 40, ROAD - 30 - 220, 80, 220)} c={ICE.M} gap={14} ang={110} w={10} seed={150 + i} /></g> : null}
            </g>
          );
        })}
        {f > w0 && wx < 1300 ? <IceWave wx={wx} /> : null}
        <Snowfall f={f - w0} n={50} speed={6} wind={1.6} k={sm(ramp(f, w0 + 10, w1 + 10))} big={5} y1={1300} />
      </g>
      {/* giant thermometer drops */}
      {thermo > 0 ? (
        <g transform={`translate(0 ${(1 - thermo) * 700})`}>
          <Thermometer x={900} y={1150} s={0.95} temp={temp} shake={f > cFreez - 6 && f < cFreez + 30 ? Math.sin(f * 3) * 6 : 0} />
          <Rect x={760} y={1190} w={260} h={80} r={20} c={temp < 0 ? ICE.M : C.red} seed={180} />
          <text x={890} y={1250} textAnchor="middle" fontFamily="Lilita One" fontSize={60} fill={INK}>{Math.round(temp)}°C</text>
        </g>
      ) : null}
      <FrostEdge k={sm(ramp(f, w0 + 10, w1 + 20)) * 0.6} seed={21} />
      {/* hook: frost slams over the screen with the title, cracks, and shatters away */}
      {hook ? (
        <g opacity={1 - hookOut} transform={`translate(540 960) scale(${1 + hookOut * 0.25}) translate(-540 -960)`}>
          <rect width={1080} height={1920} fill={ICE.night} opacity={0.92} />
          <FrostEdge k={sm(ramp(f, 0, 6)) * 1.1 + 0.2} seed={7} />
          <Crack from={{ x: 0, y: 700 }} to={{ x: 1080, y: 1180 }} k={sm(ramp(f, 4, 14))} seed={3} w={10} c={C.white} />
          <Crack from={{ x: 540, y: 0 }} to={{ x: 420, y: 1920 }} k={sm(ramp(f, 8, 18))} seed={8} w={8} c={C.white} />
          <Title f={f} inAt={2} outAt={40} y={900} size={150} c={ICE.M} text="THE GREAT" rot={-3} dur={6} />
          <Title f={f} inAt={6} outAt={40} y={1080} size={190} c={C.white} text="FREEZE!" rot={2} dur={6} />
        </g>
      ) : null}
      <Title f={f} inAt={cWoke} outAt={cAnd + 4} y={250} size={92} c={C.yellow} text="WHAT IF..." rot={-2} />
      <Title f={f} inAt={cFreez - 2} y={250} size={98} c={ICE.M} text="THE GREAT FREEZE!" rot={-2} />
      <Wipe f={f} dur={dur} first c={ICE.M} />
    </Page>
  );
};

// Page already provides boil context; here we just need the local frame.
import { useCurrentFrame } from "remotion";
const useBoilLocal = () => ({ f: useCurrentFrame() });
