// S5 — Can humanity survive? Down through the snow into an underground shelter: the family and
// neighbours around a glowing heater, scientists watching the temperature graph fall, a cutaway of
// protected shelters under the ice, a greenhouse under pink grow-lights, then a pull back to the
// frozen Earth with one tiny warm glow — "HOW LONG?" with a ticking clock.
import React from "react";
import { C, INK, Ink, Kid, Oval, Page, Rect, SKINS, Shape, Stroke, Title, WaxFill, Wipe, arc, polyP, rectP, springish, useBoil } from "../crayon/kit";
import { Breath, Flake, FrostEdge, ICE, Snowfall, Thermometer, lerp, sm } from "../crayon/ice";
import { Clock, Earth, Heater, Member, s5Defs } from "../crayon/x_s45";
import { wcue } from "../timing";

const Shelter: React.FC<{ f: number; glow: number }> = ({ f, glow }) => {
  // camera: starts high on the snowy surface and sinks down into the room
  const dy = lerp(560, 0, sm(f / 34));
  const z = lerp(1, 1.3, sm((f - 30) / 50));
  return (
    <g transform={`translate(0 ${-dy}) translate(540 1150) scale(${z}) translate(-540 -1150)`}>
      {/* surface above */}
      <WaxFill pts={rectP(-40, -300, 1160, 520)} c={ICE.L} gap={30} ang={10} w={24} bg seed={1} />
      <WaxFill pts={rectP(-40, 200, 1160, 180)} c={C.white} gap={26} ang={8} w={22} bg seed={2} />
      <Rect x={470} y={120} w={140} h={120} r={10} c={C.grey} seed={3} />
      <Rect x={500} y={150} w={80} h={90} r={6} c={C.dark} ink={7} seed={4} gap={9} />
      {/* earth layers */}
      <WaxFill pts={rectP(-40, 370, 1160, 120)} c={C.brown} gap={22} ang={6} w={20} bg seed={5} />
      {/* the room: cold blue walls warmed by the heater */}
      <WaxFill pts={rectP(-40, 480, 1160, 1600)} c="#2a3f6e" gap={28} ang={10} w={24} bg seed={6} />
      <circle cx={540} cy={1000} r={520} fill="url(#s5heat)" opacity={glow * 0.8} />
      <Rect x={60} y={520} w={240} h={150} r={8} c={C.brown} seed={7} gap={14} />
      <Rect x={80} y={540} w={60} h={110} r={4} c={C.yellow} ink={6} seed={8} gap={9} />
      <Rect x={150} y={540} w={60} h={110} r={4} c={C.red} ink={6} seed={9} gap={9} />
      <Rect x={220} y={560} w={60} h={90} r={4} c={C.grass} ink={6} seed={10} gap={9} />
      <WaxFill pts={rectP(-40, 1180, 1160, 900)} c={C.dark} gap={24} ang={6} w={20} bg seed={11} />
      <Heater x={540} y={1190} s={0.95} glow={glow} f={f} />
      {/* family + neighbours around the heater, hands out to warm them */}
      <Member who="dad" x={300} y={1240} s={0.62} mood={glow > 0.5 ? "neutral" : "worried"} aR={70} aL={10} />
      <Member who="mom" x={780} y={1240} s={0.62} mood={glow > 0.5 ? "neutral" : "worried"} aL={70} aR={10} />
      <Member who="maya" x={420} y={1250} s={0.62} mood={glow > 0.5 ? "happy" : "worried"} aR={80} aL={20} />
      <Kid x={900} y={1250} s={0.56} adult skin={SKINS[0]} hair="#8a5a2a" hairStyle="bun" shirt={C.pink} pants={C.dark} mood="neutral" aL={60} seed={130} />
      <Kid x={160} y={1250} s={0.56} adult skin={SKINS[4]} hair="#1e120a" hairStyle="curly" shirt={C.lime} pants={C.dark} mood="neutral" aR={60} seed={140} />
      {glow < 0.6 ? <Breath x={430} y={1250 - 282 * 0.62 + 30} f={f} period={40} /> : null}
    </g>
  );
};

const Lab: React.FC<{ f: number; cEnergy: number }> = ({ f, cEnergy }) => {
  const pan = lerp(30, -30, sm(f / 50));
  const n = Math.min(10, Math.floor(f / 3));
  const pts = Array.from({ length: n + 1 }, (_, i) => ({ x: 250 + i * 55, y: 560 + i * 26 + Math.sin(i * 1.7) * 18 }));
  const bolt = springish(f - cEnergy, 200, 12);
  return (
    <g transform={`translate(${pan} 0)`}>
      <WaxFill pts={rectP(-60, -200, 1200, 2300)} c="#22355f" gap={30} ang={10} w={24} bg seed={21} />
      <Rect x={190} y={440} w={700} h={430} r={16} c={C.dark} seed={22} />
      <Rect x={215} y={465} w={650} h={380} r={10} c="#0f2a3a" ink={6} seed={23} gap={14} />
      <Ink pts={[{ x: 240, y: 490 }, { x: 240, y: 820 }, { x: 850, y: 820 }]} w={6} c={C.white} seed={24} />
      {pts.length > 1 ? <Ink pts={pts} w={10} c={C.teal} seed={25} /> : null}
      {n > 2 ? <circle cx={pts[n].x} cy={pts[n].y} r={12} fill={C.red} stroke={INK} strokeWidth={4} /> : null}
      <text x={840} y={530} textAnchor="end" fontFamily="Lilita One" fontSize={52} fill={ICE.M}>{`${Math.round(-12 - n * 3.4)}°C`}</text>
      <Thermometer x={980} y={1120} s={0.55} temp={-12 - n * 3.4} />
      {bolt > 0 ? <g transform={`translate(140 700) scale(${bolt})`}><Shape pts={polyP([10, -90, -40, 10, 0, 10, -20, 90, 50, -20, 10, -20, 30, -90])} c={C.yellow} seed={26} gap={8} /></g> : null}
      <Kid x={380} y={1250} s={0.68} adult skin={SKINS[1]} hair="#3a2414" hairStyle="bun" shirt={C.white} pants={C.dark} mood="think" aR={150} seed={150} />
      <Kid x={700} y={1250} s={0.68} adult skin={SKINS[3]} hair="#2a1a10" hairStyle="short" shirt={C.white} pants={C.dark} mood={n > 6 ? "worried" : "think"} aL={40} aR={20} seed={160} />
      <Rect x={735} y={1085} w={80} h={56} r={8} c={C.sky} ink={6} seed={27} gap={9} />
    </g>
  );
};

const Cutaway: React.FC<{ f: number }> = ({ f }) => {
  const z = lerp(1.15, 0.95, sm(f / 60));
  const rooms = [[140, 820, C.orange], [440, 860, C.yellow], [740, 820, C.pink], [290, 1060, C.yellow], [600, 1080, C.orange]] as const;
  return (
    <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
      <WaxFill pts={rectP(-80, 360, 1240, 260)} c={ICE.L} gap={30} ang={10} w={24} bg seed={31} />
      <WaxFill pts={rectP(-80, 600, 1240, 90)} c={C.white} gap={26} ang={8} w={22} bg seed={32} />
      <WaxFill pts={rectP(-80, 690, 1240, 1500)} c="#6b4a2a" gap={28} ang={6} w={24} bg seed={33} />
      {rooms.map(([x, y, c], i) => {
        const on = sm((f - i * 6) / 10);
        return (
          <g key={i}>
            <Rect x={x - 20} y={y - 20} w={240} h={170} r={20} c={C.grey} seed={34 + i} gap={14} />
            <Rect x={x} y={y} w={200} h={130} r={12} c={on > 0.5 ? c : "#2a3f6e"} ink={7} seed={40 + i} gap={12} />
            {on > 0.5 ? <circle cx={x + 100} cy={y + 65} r={90} fill="url(#s5heat)" opacity={0.7} /> : null}
            {on > 0.5 ? <g><Oval cx={x + 70} cy={y + 90} rx={16} c={SKINS[2]} ink={5} seed={50 + i} gap={7} /><Oval cx={x + 130} cy={y + 94} rx={14} c={SKINS[0]} ink={5} seed={55 + i} gap={7} /></g> : null}
          </g>
        );
      })}
      <Ink pts={[{ x: 340, y: 690 }, { x: 340, y: 800 }]} w={10} seed={60} />
      <Ink pts={[{ x: 560, y: 990 }, { x: 560, y: 1060 }]} w={10} seed={61} />
    </g>
  );
};

const Greenhouse: React.FC<{ f: number; cGrow: number }> = ({ f, cGrow }) => {
  const z = lerp(1, 1.12, sm(f / 75));
  const grow = sm((f - cGrow + 4) / 26);
  return (
    <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
      <WaxFill pts={rectP(-60, -200, 1200, 2300)} c="#1d2a4a" gap={30} ang={10} w={24} bg seed={71} />
      <circle cx={540} cy={760} r={560} fill="url(#s5grow)" opacity={0.85 + 0.1 * Math.sin(f * 0.2)} />
      <Shape pts={[...arc(540, 960, 390, 180, 360, 18, 380), { x: 930, y: 1180 }, { x: 150, y: 1180 }]} c="#dff6ff" seed={72} gap={40} w={10} />
      {[-260, -130, 0, 130, 260].map((dx, i) => <Ink key={i} pts={[{ x: 540 + dx, y: 1180 }, { x: 540 + dx * 0.95, y: 960 - Math.sqrt(Math.max(0, 390 * 390 - dx * dx)) * 0.97 }]} w={6} c={C.grey} seed={73 + i} />)}
      {[300, 540, 780].map((lx, i) => <g key={lx}><Ink pts={[{ x: lx, y: 600 }, { x: lx, y: 660 }]} w={5} seed={80 + i} /><Rect x={lx - 60} y={660} w={120} h={26} r={10} c={C.pink} ink={6} seed={83 + i} gap={8} /></g>)}
      <Rect x={190} y={1110} w={700} h={70} r={10} c={C.brown} seed={86} gap={12} />
      {Array.from({ length: 7 }, (_, i) => {
        const x = 240 + i * 100, h = 30 + 120 * sm((grow * 1.4 - i * 0.06));
        return (
          <g key={i}>
            <Ink pts={[{ x, y: 1110 }, { x: x + 4, y: 1110 - h }]} w={7} c={C.grass} seed={90 + i} />
            {h > 50 ? <Shape pts={[{ x: x + 4, y: 1110 - h * 0.6 }, { x: x + 44, y: 1110 - h * 0.75 }, { x: x + 10, y: 1110 - h * 0.5 }]} c={C.lime} ink={5} seed={100 + i} gap={6} w={8} /> : null}
            {h > 80 ? <Shape pts={[{ x: x + 2, y: 1110 - h * 0.85 }, { x: x - 38, y: 1110 - h }, { x: x - 6, y: 1110 - h * 0.7 }]} c={C.lime} ink={5} seed={110 + i} gap={6} w={8} /> : null}
            {h > 130 && i % 2 === 0 ? <Oval cx={x + 4} cy={1110 - h - 8} rx={14} c={C.red} ink={5} seed={120 + i} gap={6} /> : null}
          </g>
        );
      })}
      <Member who="maya" x={880} y={1260} s={0.6} mood="happy" aL={110} winter={false} flip />
      {/* watering can drops */}
      {[0, 1, 2].map((i) => { const t = ((f + i * 6) % 18) / 18; return <circle key={i} cx={780 - t * 30} cy={1010 + t * 80} r={6} fill={C.sky} stroke={INK} strokeWidth={3} />; })}
    </g>
  );
};

const Planet: React.FC<{ f: number; cLong: number }> = ({ f, cLong }) => {
  const r = lerp(900, 300, sm(f / 40));
  const cy = lerp(1500, 800, sm(f / 40));
  const clk = springish(f - cLong - 4, 200, 12);
  return (
    <g>
      <WaxFill pts={rectP(-40, -40, 1160, 2000)} c={ICE.night} gap={34} ang={12} w={28} bg seed={141} />
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 197) % 1080} cy={380 + ((i * 331) % 900)} r={3 + (i % 3)} fill="#fff" opacity={0.6 + 0.4 * Math.sin(f * 0.2 + i)} />)}
      <Earth x={540} y={cy} r={r} k={0.85} glow={sm((f - 20) / 20)} f={f} />
      {clk > 0 ? <g transform={`translate(860 520) scale(${clk})`}><Clock x={0} y={0} r={110} f={f} /></g> : null}
    </g>
  );
};

export const S5Survive: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const cHeat = wcue(8, 5, "S5"), cEnergy = wcue(8, 6, "S5"), cProt = wcue(8, 7, "S5"), cGrow = wcue(8, 13, "S5"), cBut = wcue(9, 0, "S5"), cLong = wcue(9, 1, "S5");
  const cShel = wcue(8, 8, "S5");
  const B = cEnergy - 6, Cc = cShel + 2, D = cGrow - 16, E = cBut - 6;
  void cProt;
  const shot = f < B ? "shelter" : f < Cc ? "lab" : f < D ? "cut" : f < E ? "green" : "planet";
  return (
    <Page bg={shot === "cut" ? "#eef6fb" : "#1d2a4a"}>
      {s5Defs}
      {shot === "shelter" ? <Shelter f={f} glow={sm((f - cHeat + 4) / 12)} /> : null}
      {shot === "lab" ? <Lab f={f - B} cEnergy={cEnergy - B} /> : null}
      {shot === "cut" ? <Cutaway f={f - Cc} /> : null}
      {shot === "green" ? <Greenhouse f={f - D} cGrow={cGrow - D} /> : null}
      {shot === "planet" ? <Planet f={f - E} cLong={cLong - E} /> : null}
      {shot === "shelter" && f < 40 ? <Snowfall f={f} n={40} speed={5} seed={5} /> : null}
      {shot === "cut" ? <Snowfall f={f} n={30} speed={4} seed={6} y1={700} /> : null}
      {shot === "planet" ? <Snowfall f={f} n={30} speed={3} seed={7} big={4} /> : null}
      {shot === "lab" || shot === "cut" || shot === "planet" ? <FrostEdge k={0.35} seed={14} /> : null}
      <Title f={f} inAt={cHeat - 2} outAt={B - 4} y={270} size={120} c={C.orange} text="HEAT!" rot={-3} />
      <Title f={f} inAt={B + 2} outAt={Cc - 4} y={270} size={120} c={C.yellow} text="ENERGY!" rot={2} />
      <Title f={f} inAt={Cc + 2} outAt={D - 4} y={270} size={110} c={C.sky} text="SHELTERS!" rot={-2} />
      <Title f={f} inAt={cGrow - 4} outAt={E - 4} y={270} size={104} c={C.lime} text="GROW INDOORS!" rot={2} />
      <Title f={f} inAt={cLong} y={270} size={140} c={ICE.M} text="HOW LONG?" rot={-3} />
      <Wipe f={f} dur={dur} c={ICE.M} />
    </Page>
  );
};
