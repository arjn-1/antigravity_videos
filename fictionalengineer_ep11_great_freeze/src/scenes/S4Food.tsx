// S4 — The oceans and the food crisis. Quick crayon cuts: shelves emptying ("FOOD CRISIS!"),
// the family at a nearly empty fridge, ocean surface icing over (water still moving below,
// fish still swimming) with a fishing boat caught in it, a snowed-in farm, and a food truck stuck.
import React from "react";
import { C, INK, Ink, Oval, Page, Rect, Shape, Stroke, Title, WaxFill, Wipe, arc, polyP, rectP, springish, useBoil } from "../crayon/kit";
import { Crack, FrostEdge, ICE, Icicles, Snowfall, SnowCap, Breath, lerp, ramp, sm } from "../crayon/ice";
import { Barn, Boat, Fish, Item, Member, Tractor, Truck, s5Defs } from "../crayon/x_s45";
import { rng } from "../crayon/core";
import { wcue } from "../timing";

const SH = [600, 800, 1000]; // shelf board y
const ITEMS = SH.flatMap((y, r) => Array.from({ length: 8 }, (_, i) => ({ x: 170 + i * 105, y, i: r * 8 + i })));
const ORDER = (() => { const r = rng(44); return ITEMS.map((_, i) => i).sort(() => r() - 0.5); })();

const Market: React.FC<{ f: number; cCol: number }> = ({ f, cCol }) => {
  const gone = (idx: number) => f > 6 + ORDER.indexOf(idx) * 2.1;
  const z = lerp(1, 1.1, sm(f / 75));
  const sold = springish(f - cCol - 6, 200, 12);
  return (
    <g transform={`translate(540 800) scale(${z}) translate(-540 -800)`}>
      <WaxFill pts={rectP(-20, 380, 1120, 900)} c={C.cream} gap={36} ang={10} w={26} bg seed={3} />
      <WaxFill pts={rectP(-20, 1040, 1120, 300)} c={C.grey} gap={40} ang={4} w={26} bg seed={4} />
      <Rect x={90} y={400} w={900} h={640} r={10} c={C.white} seed={5} gap={24} />
      {SH.map((y, i) => <Rect key={y} x={90} y={y} w={900} h={30} r={6} c={C.brown} seed={11 + i} gap={10} />)}
      {ITEMS.map((it, k) => {
        if (gone(k)) {
          const t = f - (6 + ORDER.indexOf(k) * 2.1);
          return t < 6 ? <g key={k} opacity={1 - t / 6}><Ink pts={[{ x: it.x - 30, y: it.y - 60 - t * 8 }, { x: it.x + 30, y: it.y - 60 - t * 8 }]} w={6} seed={k} /></g> : null;
        }
        return <Item key={k} x={it.x} y={it.y} i={it.i} />;
      })}
      {sold > 0 ? (
        <g transform={`translate(540 720) rotate(-8) scale(${sold})`}>
          <Rect x={-230} y={-80} w={460} h={150} r={14} c={C.red} seed={21} />
          <text x={0} y={30} textAnchor="middle" fontFamily="Lilita One" fontSize={104} fill={C.white} stroke={INK} strokeWidth={6} paintOrder="stroke">SOLD OUT</text>
        </g>
      ) : null}
      <g transform={`translate(${880 + Math.sin(f * 1.7) * 3} 1250)`}><Member who="maya" x={0} y={0} s={0.62} mood={f > cCol ? "sad" : "worried"} aL={30} aR={20} /></g>
    </g>
  );
};

const Fridge: React.FC<{ f: number }> = ({ f }) => {
  const z = lerp(1.08, 1.0, sm(f / 40));
  const flick = f % 23 < 2 ? 0.45 : 1;
  return (
    <g transform={`translate(540 820) scale(${z}) translate(-540 -820)`}>
      <WaxFill pts={rectP(-20, 360, 1120, 960)} c={ICE.L} gap={36} ang={14} w={26} bg seed={31} />
      <Rect x={330} y={400} w={420} h={760} r={22} c={C.white} seed={32} gap={18} />
      <rect x={360} y={430} width={360} height={700} fill="#fff9d6" opacity={0.9 * flick} />
      <circle cx={540} cy={520} r={330} fill="url(#s4fridge)" opacity={flick} />
      {[600, 760, 920].map((y, i) => <Ink key={y} pts={[{ x: 360, y }, { x: 720, y }]} w={8} c={C.grey} seed={33 + i} />)}
      {/* one lonely item */}
      <g transform={`translate(600 ${760 + Math.sin(f * 0.1) * 1})`}><Rect x={-30} y={-70} w={60} h={70} r={10} c={C.yellow} ink={7} seed={37} gap={9} /><Rect x={-30} y={-48} w={60} h={18} r={4} c={C.white} ink={5} seed={38} gap={7} /></g>
      <Icicles x0={360} x1={720} y={435} n={7} len={50} k={1} seed={39} />
      {/* open door */}
      <Shape pts={polyP([330, 400, 170, 450, 170, 1110, 330, 1160])} c={C.white} seed={40} gap={16} />
      {[560, 760, 960].map((y, i) => <Ink key={y} pts={[{ x: 185, y: y + 20 }, { x: 320, y }]} w={7} c={C.grey} seed={41 + i} />)}
      {/* the family crowding in close, in front of the fridge */}
      <g transform={`translate(${Math.sin(f * 1.9) * 2} 0)`}><Member who="dad" x={890} y={1700} s={1.3} mood="worried" aL={10} aR={40} winter={false} /></g>
      <Member who="mom" x={180} y={1720} s={1.25} mood="sad" aL={10} aR={30} winter={false} />
      <g transform={`translate(${Math.sin(f * 2.3) * 3} 0)`}><Member who="maya" x={560} y={1640} s={1.45} mood="worried" aL={60} aR={60} winter={false} /></g>
      <Breath x={640} y={1640 - 282 * 1.45 + 95} f={f} period={40} />
      <Breath x={910} y={1700 - 364 * 1.3 + 50} f={f} period={46} off={20} />
    </g>
  );
};

const Ocean: React.FC<{ f: number; ice: number }> = ({ f, ice }) => {
  // surface plates spread from the left; water and fish keep moving underneath
  const sea = 820;
  const r = rng(7);
  const plates = Array.from({ length: 16 }, (_, i) => ({ x: -40 + i * 74 + r() * 20, w: 70 + r() * 40, h: 20 + r() * 16, t: i / 16 }));
  const rock = Math.sin(f * 0.18) * 7 * (1 - sm((ice - 0.45) / 0.3));
  const pan = lerp(0, -60, sm(f / 45));
  return (
    <g transform={`translate(${pan} 0)`}>
      <WaxFill pts={rectP(-40, 380, 1200, 460)} c="#c9d8e6" gap={34} ang={12} w={26} bg seed={51} />
      <WaxFill pts={rectP(-40, sea, 1200, 520)} c={ICE.deep} gap={20} ang={8} w={18} bg seed={52} />
      {/* waves still rolling below the forming ice */}
      {[0, 1, 2].map((k) => (
        <Ink key={k} pts={Array.from({ length: 22 }, (_, i) => ({ x: -40 + i * 60, y: sea + 120 + k * 110 + Math.sin(i * 0.8 + f * 0.15 + k) * 14 }))} w={6} c={ICE.M} seed={53 + k} />
      ))}
      <Fish x={(200 + f * 4) % 1200 - 60} y={1080} f={f} c={C.orange} seed={1} />
      <Fish x={1100 - ((f * 3 + 300) % 1200)} y={1190} f={f} c={C.yellow} seed={4} flip s={0.8} />
      <Fish x={(f * 2.5 + 700) % 1200 - 60} y={980} f={f} c={C.pink} seed={7} s={0.7} />
      <Stroke pts={Array.from({ length: 22 }, (_, i) => ({ x: -40 + i * 60, y: sea + Math.sin(i * 0.9 + f * 0.2) * 16 * (1 - ice * 0.8) }))} c={ICE.M} w={14} seed={56} />
      {plates.map((p, i) => {
        const k = sm((ice * 1.3 - p.t) / 0.25);
        return k > 0 ? <Shape key={i} pts={polyP([p.x, sea - 6, p.x + p.w * k, sea - 10, p.x + p.w * k + 10, sea + p.h * k, p.x - 6, sea + p.h * k + 4])} c={C.white} ink={6} seed={60 + i} gap={9} w={10} /> : null;
      })}
      <Boat x={640} y={sea + 10} s={0.95} rock={rock} frost={sm((ice - 0.5) / 0.4)} />
      <Crack from={{ x: 470, y: sea + 6 }} to={{ x: 120, y: sea + 14 }} k={sm((ice - 0.7) / 0.3)} seed={70} w={5} />
    </g>
  );
};

const Farm: React.FC<{ f: number }> = ({ f }) => {
  const snow = sm(f / 30);
  const pan = lerp(40, -40, sm(f / 48));
  return (
    <g transform={`translate(${pan} 0)`}>
      <WaxFill pts={rectP(-60, 380, 1220, 520)} c="#cfdbe8" gap={34} ang={12} w={26} bg seed={81} />
      <WaxFill pts={rectP(-60, 900, 1220, 420)} c={C.white} gap={30} ang={8} w={24} bg seed={82} />
      <Ink pts={[{ x: -60, y: 905 }, { x: 540, y: 890 }, { x: 1160, y: 905 }]} w={10} seed={83} />
      <Barn x={300} y={960} s={1} snow={snow} />
      <Rect x={540} y={560} w={110} h={400} r={40} c={C.grey} seed={84} />
      <SnowCap x0={540} x1={650} y={560} h={40} k={snow} seed={85} />
      {/* crop tips poking out of the snow */}
      {Array.from({ length: 12 }, (_, i) => <Ink key={i} pts={[{ x: 60 + i * 90, y: 1240 }, { x: 70 + i * 90, y: 1240 - 50 * (1 - snow * 0.7) }]} w={7} c={snow > 0.6 ? C.brown : C.grass} seed={86 + i} />)}
      <Tractor x={860} y={1130} s={0.95} wheel={f * 14} snow={0.4 + snow * 0.5} />
      {f % 8 < 4 ? <g opacity={0.8}><Oval cx={720} cy={1110} rx={30} ry={18} c={C.white} ink={5} seed={99} gap={8} /></g> : null}
    </g>
  );
};

const Road: React.FC<{ f: number; cImp: number }> = ({ f, cImp }) => {
  const x = springish(f - cImp + 4, 220, 12);
  const z = lerp(1, 1.12, sm(f / 80));
  return (
    <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
      <WaxFill pts={rectP(-40, 380, 1160, 540)} c="#b8c9da" gap={34} ang={12} w={26} bg seed={101} />
      <WaxFill pts={rectP(-40, 900, 1160, 420)} c={C.white} gap={30} ang={8} w={24} bg seed={102} />
      <Shape pts={polyP([-40, 1150, 1120, 1020, 1120, 1120, -40, 1270])} c={C.grey} seed={103} gap={20} />
      <Rect x={150} y={720} w={18} h={340} r={6} c={C.grey} ink={7} seed={104} gap={8} />
      <Shape pts={polyP([159, 620, 239, 700, 159, 780, 79, 700])} c={C.yellow} seed={105} gap={10} />
      <SnowCap x0={100} x1={220} y={640} h={26} k={1} seed={106} />
      <Truck x={620} y={1150} s={0.95} wheel={f * 18} snow={0.5 + sm(f / 60) * 0.5} />
      {x > 0 ? (
        <g transform={`translate(560 880) scale(${x}) rotate(-6)`} opacity={0.92}>
          <Stroke pts={[{ x: -240, y: -240 }, { x: 240, y: 240 }]} c={C.red} w={46} seed={107} />
          <Stroke pts={[{ x: 240, y: -240 }, { x: -240, y: 240 }]} c={C.red} w={46} seed={108} />
        </g>
      ) : null}
    </g>
  );
};

export const S4Food: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const cCol = wcue(6, 3, "S4"), cFish = wcue(7, 0, "S4"), cFarm = wcue(7, 1, "S4"), cTrans = wcue(7, 3, "S4"), cImp = wcue(7, 7, "S4");
  const A = 0, B = cCol + 30, Cc = cFish - 4, D = cFarm + 14, E = cTrans + 26;
  const shot = f < B ? "market" : f < Cc ? "fridge" : f < D ? "ocean" : f < E ? "farm" : "road";
  const bg = shot === "ocean" || shot === "farm" || shot === "road" ? "#eef6fb" : "#fffaf0";
  return (
    <Page bg={bg}>
      {s5Defs}
      {shot === "market" ? <Market f={f - A} cCol={cCol} /> : null}
      {shot === "fridge" ? <Fridge f={f - B} /> : null}
      {shot === "ocean" ? <Ocean f={f - Cc} ice={sm((f - Cc) / (D - Cc + 6))} /> : null}
      {shot === "farm" ? <Farm f={f - D} /> : null}
      {shot === "road" ? <Road f={f - E} cImp={cImp - E} /> : null}
      {shot !== "market" && shot !== "fridge" ? <Snowfall f={f} n={shot === "road" ? 60 : 40} speed={shot === "road" ? 7 : 4} wind={shot === "road" ? 2.2 : 1} seed={9} y1={1290} /> : null}
      <FrostEdge k={0.25 + 0.5 * sm(f / dur)} seed={12} />
      <Title f={f} inAt={cCol} outAt={B - 4} y={270} size={130} c={C.red} text="FOOD CRISIS!" rot={-2} />
      <Title f={f} inAt={cFish} outAt={D - 4} y={270} size={110} c={ICE.D} text="FISHING?" rot={-2} />
      <Title f={f} inAt={D} outAt={E - 4} y={270} size={110} c={C.grass} text="FARMING?" rot={2} />
      <Title f={f} inAt={E + 2} y={270} size={104} c={C.orange} text="TRANSPORT?" rot={-2} />
      <Wipe f={f} dur={dur} c={ICE.M} />
    </Page>
  );
};
