// S3 — What happens to nature? Snowy forest with a shivering deer → a bird pecking frozen ground by an
// empty feeder, a rabbit diving into its burrow → crops freezing and wilting → a lake icing over with
// cracks → a wide, beautiful-but-frightening frozen landscape ("NATURE IN CRISIS").
import React from "react";
import { C, Ink, Oval, Page, Shape, Title, WaxFill, Wipe, polyP, rectP, useBoil } from "../crayon/kit";
import { Crack, Flake, FrostEdge, ICE, IceWave, Snowfall, Tree, lerp, ramp, sm } from "../crayon/ice";
import { Bird, Deer, Feeder, Fox, Mountain, Plant, Rabbit, cam, jit } from "../crayon/x_s23";
import { wcue } from "../timing";

const Bg: React.FC<{ c: string; seed?: number }> = ({ c, seed = 3 }) => <WaxFill pts={rectP(-300, -300, 1680, 2600)} c={c} gap={44} ang={14} w={36} bg seed={seed} />;
const Snowground: React.FC<{ y: number; seed?: number; c?: string }> = ({ y, seed = 5, c = C.white }) => (
  <>
    <WaxFill pts={rectP(-400, y, 1880, 900)} c={c} gap={30} ang={10} w={24} bg seed={seed} />
    <Ink pts={[{ x: -300, y }, { x: 300, y: y - 18 }, { x: 800, y: y + 6 }, { x: 1380, y: y - 10 }]} w={11} seed={seed + 1} />
  </>
);

export const S3Nature: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const c4 = (w: number) => wcue(4, w, "S3");
  const c5 = (w: number) => wcue(5, w, "S3");
  const tFood = c4(5), tShelter = c4(7), tCrops = c5(0), tDestroy = c5(3), tEco = c5(6), tDev = c5(10);
  const B = tFood - 14, Cc = tCrops - 3, D = tEco - 4, E = tDev - 10;

  let body: React.ReactNode;
  if (f < B) {
    // A: a snow-covered forest; a deer wanders, shivering
    const t = sm(ramp(f, 0, B));
    body = (
      <>
        <Bg c="#cfe6f5" />
        <g transform={cam(lerp(1.05, 1.15, t), lerp(480, 600, t), 860)}>
          <Mountain x={280} y={1000} w={700} h={520} c={C.purple} seed={10} />
          <Mountain x={850} y={1000} w={620} h={440} c={C.blue} seed={12} />
          {[[-40, 1080, 0.9], [150, 1060, 1.0], [880, 1070, 1.05], [1080, 1090, 0.9]].map(([x, y, s], i) => <Tree key={i} x={x} y={y} s={s} snow={1} pine seed={20 + i * 5} c={C.grass} />)}
          <Snowground y={1080} seed={30} />
          <g transform={`translate(${jit(f, 3)} 0)`}><Deer x={lerp(300, 640, t)} y={1180} s={1.1} step={f * 0.25} head={Math.sin(f * 0.08) * 10} seed={40} /></g>
          {[[0, 1250], [1, 1290]].map(([i, y]) => <Tree key={"f" + i} x={i ? 980 : 60} y={y} s={1.3} snow={1} pine seed={50 + i * 5} c={C.grass} />)}
        </g>
        <Snowfall f={f} n={50} speed={5} wind={0.8} seed={31} />
        <FrostEdge k={0.2} seed={13} />
      </>
    );
  } else if (f < Cc) {
    // B: a bird pecks at frozen ground by an empty feeder; a fox sniffs; a rabbit dives into its burrow
    const t = f - B;
    const dive = sm(ramp(f, tShelter + 2, tShelter + 16));
    const peck = Math.max(0, Math.sin(f * 0.5));
    body = (
      <>
        <Bg c="#d9edf8" seed={4} />
        <g transform={cam(lerp(1.15, 1.05, sm(ramp(t, 0, Cc - B))), 540, 880)}>
          <Tree x={140} y={1060} s={1.1} snow={1} seed={60} c={C.grass} />
          <Feeder x={760} y={720} seed={61} />
          <Snowground y={1050} seed={62} />
          <Bird x={500} y={1100} s={1.2} peck={peck} seed={63} c={C.red} />
          {Array.from({ length: 4 }, (_, i) => <Ink key={i} pts={[{ x: 560 + i * 18, y: 1104 }, { x: 572 + i * 18, y: 1096 }]} w={4} c={ICE.D} seed={70 + i} />)}
          {/* the frozen ground cracks under the beak */}
          <Crack from={{ x: 560, y: 1110 }} to={{ x: 690, y: 1140 }} k={ramp(f, B + 6, B + 30)} seed={71} w={5} c={ICE.D} />
          <Bird x={900} y={680 + Math.sin(f * 0.2) * 6} s={0.9} flap={Math.abs(Math.sin(f * 0.6))} seed={64} c={C.blue} />
          {/* burrow */}
          <Oval cx={250} cy={1200} rx={90} ry={34} c={C.dark} seed={72} gap={9} />
          {dive < 1 ? <g opacity={1 - dive * 0.9}><Rabbit x={lerp(120, 250, dive)} y={1196 + dive * 30} s={0.95} hop={dive > 0 ? 0 : f * 0.3} dive={dive} seed={73} /></g> : null}
          <g transform={`translate(${jit(f, 2)} 0)`}><Fox x={lerp(1150, 900, sm(ramp(t, 0, 30)))} y={1240} s={0.95} step={f * 0.3} sniff={Math.max(0, Math.sin(f * 0.3))} flip seed={80} /></g>
        </g>
        <Snowfall f={f} n={40} speed={5} wind={0.9} seed={32} />
        <FrostEdge k={0.22} seed={14} />
        <Title f={f} inAt={tFood - 2} outAt={Cc - 6} y={250} size={110} c={C.orange} text="NO FOOD..." rot={-2} />
      </>
    );
  } else if (f < D) {
    // C: crops in a field freeze as the icy wave passes, then wilt on "destroyed"
    const wx = lerp(-200, 1300, sm(ramp(f, Cc, tDestroy + 6)));
    const wilt = sm(ramp(f, tDestroy, tDestroy + 26));
    const plants = [] as React.ReactNode[];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
      const x = 90 + i * 180 + (r % 2) * 90, y = 950 + r * 120;
      const fr = x < wx ? 1 : 0;
      plants.push(<Plant key={`${r}-${i}`} x={x} y={y} s={0.85 + r * 0.12} health={fr ? 1 - wilt : 1} frost={fr} seed={100 + r * 10 + i} />);
    }
    body = (
      <>
        <Bg c="#cfe4f2" seed={5} />
        <g transform={cam(lerp(1.0, 1.12, sm(ramp(f, Cc, D))), 540, 940)}>
          <Mountain x={540} y={860} w={1200} h={330} c={C.teal} seed={90} />
          <WaxFill pts={rectP(-300, 860, 1680, 900)} c="#8fbf5a" gap={30} ang={10} w={24} bg seed={91} />
          <g clipPath="url(#s3field)"><WaxFill pts={rectP(-300, 860, 1680, 900)} c={C.white} gap={26} ang={160} w={22} bg seed={92} /></g>
          <clipPath id="s3field"><rect x={-300} y={860} width={Math.max(0, wx + 300)} height={900} /></clipPath>
          <Ink pts={[{ x: -300, y: 860 }, { x: 1380, y: 860 }]} w={11} seed={93} />
          {plants}
          {wx > -100 && wx < 1250 ? <g clipPath="url(#s3fieldWave)"><IceWave wx={wx} seed={94} /></g> : null}
          <clipPath id="s3fieldWave"><rect x={-300} y={500} width={1680} height={1300} /></clipPath>
        </g>
        <Snowfall f={f} n={35} speed={5} wind={1} seed={33} />
        <FrostEdge k={0.15 + wilt * 0.15} seed={15} />
        <Title f={f} inAt={tDestroy} outAt={D - 6} y={250} size={118} c={C.brown} text="CROPS LOST!" rot={2} />
      </>
    );
  } else if (f < E) {
    // D: a lake icing over from the shore, cracks spreading, a fish trapped beneath
    const ice = sm(ramp(f, D, E - 6));
    const lake = { cx: 540, cy: 1000, rx: 470, ry: 250 };
    body = (
      <>
        <Bg c="#c9e2f3" seed={6} />
        <g transform={cam(lerp(1.15, 1.0, sm(ramp(f, D, E))), 540, 920)}>
          {[[-20, 760, 0.8], [140, 730, 0.9], [940, 740, 0.85], [1100, 770, 0.8]].map(([x, y, s], i) => <Tree key={i} x={x} y={y} s={s} snow={1} pine seed={150 + i * 5} c={C.grass} />)}
          <Snowground y={740} seed={160} />
          <Oval cx={lake.cx} cy={lake.cy} rx={lake.rx} ry={lake.ry} c={C.blue} seed={161} />
          {ice > 0.02 ? <Oval cx={lake.cx} cy={lake.cy} rx={lake.rx} ry={lake.ry} c={ICE.L} seed={162} /> : null}
          {/* open water shrinking in the middle */}
          {ice > 0.02 && ice < 0.95 ? <Oval cx={lake.cx} cy={lake.cy} rx={lake.rx * (1 - ice)} ry={lake.ry * (1 - ice)} c={C.blue} seed={163} /> : null}
          <g transform={`translate(${lerp(380, 640, sm(ramp(f, D, E)))} ${1010})`}>
            <Shape pts={polyP([-60, 0, 0, -30, 50, 0, 0, 30])} c={C.orange} seed={164} ink={7} gap={8} />
            <Shape pts={polyP([-60, 0, -95, -26, -95, 26])} c={C.orange} seed={165} ink={7} gap={8} />
          </g>
          <Crack from={{ x: 200, y: 960 }} to={{ x: 520, y: 1060 }} k={ramp(f, D + 20, D + 40)} seed={166} w={7} c={ICE.deep} />
          <Crack from={{ x: 860, y: 930 }} to={{ x: 580, y: 1010 }} k={ramp(f, D + 30, D + 50)} seed={167} w={7} c={ICE.deep} />
          {[[300, 860], [760, 880], [520, 1180]].map(([x, y], i) => <Flake key={i} x={x} y={y} r={28 * sm(ramp(f, D + 10 + i * 8, D + 22 + i * 8))} rot={f * 2 + i * 20} seed={170 + i} />)}
        </g>
        <Snowfall f={f} n={35} speed={4} wind={0.8} seed={34} />
        <FrostEdge k={0.25} seed={16} />
      </>
    );
  } else {
    // E: the wide frozen landscape — beautiful but frightening
    const t = sm(ramp(f, E, dur));
    body = (
      <>
        <Bg c="#9fb6d8" seed={7} />
        <g transform={cam(lerp(1.3, 0.92, t), 540, lerp(820, 900, t))}>
          <Oval cx={540} cy={420} rx={110} c={ICE.L} seed={180} />
          <Mountain x={150} y={980} w={800} h={560} c={C.purple} seed={181} />
          <Mountain x={760} y={980} w={900} h={680} c={C.blue} seed={183} />
          <Mountain x={1200} y={980} w={600} h={420} c={C.purple} seed={185} />
          <Snowground y={980} seed={187} />
          <Shape pts={[{ x: 470, y: 980 }, { x: 620, y: 980 }, { x: 760, y: 1150 }, { x: 900, y: 1500 }, { x: 420, y: 1500 }, { x: 520, y: 1150 }, { x: 470, y: 980 }]} c={ICE.M} seed={188} />
          {[[-60, 1060], [80, 1120], [260, 1040], [880, 1050], [1040, 1110], [1180, 1060]].map(([x, y], i) => <Tree key={i} x={x} y={y} s={0.75} snow={1} pine seed={190 + i * 5} c={C.grass} />)}
          <g transform={`translate(${jit(f, 2)} 0)`}><Deer x={330} y={1230} s={0.7} step={0} head={-10} seed={200} /></g>
        </g>
        <Snowfall f={f} n={65} speed={8} wind={2} seed={35} />
        <FrostEdge k={0.42} seed={17} />
        <Title f={f} inAt={tDev - 4} outAt={dur - 4} y={250} size={100} c={ICE.D} text="NATURE IN CRISIS" rot={-2} />
      </>
    );
  }

  return (
    <Page bg="#eef8ff">
      {body}
      <Wipe f={f} dur={dur} c={C.sky} />
    </Page>
  );
};
