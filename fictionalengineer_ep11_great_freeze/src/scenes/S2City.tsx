// S2 — Cities turn into ice. Ice-sculpture skyline → sliding car & slipping Dad → frozen pipe bursts →
// the family huddled inside behind a frosted window → wide shot of the frozen city.
import React from "react";
import { C, INK, Ink, Kid, Oval, Page, Rect, SKINS, Shape, Stroke, Title, WaxFill, Wipe, polyP, rectP, useBoil } from "../crayon/kit";
import { Breath, Building, Car, Crack, Flake, FrostEdge, ICE, Icicles, SnowCap, Snowfall, Thermometer, Winter, lerp, ramp, sm } from "../crayon/ice";
import { Pipe, Window, cam, jit } from "../crayon/x_s23";
import { wcue } from "../timing";

const SKY = "#bfe3f7";
const Sky: React.FC<{ c?: string }> = ({ c = SKY }) => <WaxFill pts={rectP(-200, -200, 1480, 2400)} c={c} gap={44} ang={14} w={36} bg seed={3} />;

const Skyline: React.FC<{ frost: number; lit?: number }> = ({ frost, lit = 0 }) => (
  <g>
    <Building x={70} y={1250} w={230} h={620} c={C.purple} frost={frost} seed={11} lit={lit} />
    <Building x={330} y={1250} w={280} h={900} c={C.blue} frost={frost} seed={21} lit={lit} />
    <Building x={640} y={1250} w={210} h={720} c={C.teal} frost={frost} seed={31} lit={lit} />
    <Building x={870} y={1250} w={190} h={520} c={C.orange} frost={frost} seed={41} lit={lit} />
  </g>
);

export const S2City: React.FC<{ dur: number }> = ({ dur }) => {
  const { f } = useBoil();
  const c2 = (w: number) => wcue(2, w, "S2");
  const c3 = (w: number) => wcue(3, w, "S2");
  const tGiant = c2(4), tRoads = c3(0), tDanger = c3(3), tPipes = c3(4), tBurst = c3(6), tStay = c3(8), tSurv = c3(15);
  const B = tRoads - 4, Cc = tPipes - 4, D = tStay - 6, E = tSurv + 4;

  let body: React.ReactNode;
  if (f < B) {
    // A: the skyline turns into giant ice sculptures; camera pushes up the tallest tower
    const fr = sm(ramp(f, 4, tGiant + 18));
    const z = lerp(0.95, 1.18, sm(ramp(f, 0, B)));
    body = (
      <>
        <Sky />
        <g transform={cam(z, 540, lerp(900, 760, sm(ramp(f, 0, B))))}>
          <Skyline frost={fr} />
          <WaxFill pts={rectP(-200, 1250, 1480, 500)} c={fr > 0.5 ? C.white : C.grey} gap={30} ang={12} w={24} bg seed={7} />
          <Ink pts={[{ x: -100, y: 1250 }, { x: 1180, y: 1250 }]} w={12} seed={8} />
          {fr > 0.3 ? [[200, 500], [470, 330], [740, 460], [960, 640]].map(([x, y], i) => (
            <g key={i} opacity={sm(ramp(f, tGiant + i * 4, tGiant + i * 4 + 10))}><Flake x={x} y={y + Math.sin(f * 0.1 + i) * 10} r={34} rot={f * 3 + i * 30} seed={i + 3} /></g>
          )) : null}
        </g>
        <Snowfall f={f} n={40} speed={5} wind={0.6} seed={5} k={fr} />
        <FrostEdge k={fr * 0.3} seed={5} />
        <Title f={f} inAt={tGiant - 4} outAt={B - 6} y={260} size={150} c={ICE.D} text="ICE CITY!" rot={-3} />
      </>
    );
  } else if (f < Cc) {
    // B: an icy road — a car spins out, Dad slips, other cars are buried
    const t = f - B;
    const slide = sm(ramp(f, B + 4, tDanger + 20));
    const spin = slide * 300 + jit(f, 2);
    const slipK = sm(ramp(f, tDanger, tDanger + 10));
    const pan = lerp(560, 600, ramp(t, 0, Cc - B));
    body = (
      <>
        <Sky c="#d2ecfa" />
        <g transform={cam(1.0, pan, 860)}>
          <Building x={-40} y={820} w={260} h={500} c={C.purple} frost={1} seed={12} />
          <Building x={850} y={820} w={300} h={560} c={C.teal} frost={1} seed={32} />
          <WaxFill pts={rectP(-200, 820, 1480, 900)} c="#cfe9f7" gap={30} ang={8} w={26} bg seed={9} />
          <Ink pts={[{ x: -100, y: 820 }, { x: 1180, y: 820 }]} w={11} seed={10} />
          {/* shiny ice streaks on the road */}
          {[0, 1, 2, 3, 4].map((i) => <Stroke key={i} pts={[{ x: 60 + i * 230, y: 980 + (i % 2) * 120 }, { x: 180 + i * 230, y: 960 + (i % 2) * 120 }]} c={C.white} w={14} seed={20 + i} outline={false} />)}
          <Car x={170} y={1180} c={C.red} snow={1} seed={40} />
          <Car x={930} y={1200} c={C.yellow} snow={0.8} seed={50} flip />
          <g transform={`translate(${lerp(100, 500, slide)} ${1050}) rotate(${spin})`}>
            <Car x={0} y={40} c={C.blue} seed={60} wheel={f * 20} frost={0.3} />
          </g>
          {slide > 0.05 && slide < 0.98 ? [0, 1, 2].map((i) => <Ink key={i} pts={[{ x: lerp(100, 500, slide) - 160 - i * 30, y: 1060 + i * 20 }, { x: lerp(100, 500, slide) - 220 - i * 40, y: 1060 + i * 20 }]} w={6} c={ICE.D} seed={70 + i} />) : null}
          {/* Dad slipping on the ice */}
          <g transform={`translate(${880 + jit(f, 2)} ${1150}) rotate(${-75 * slipK} 0 -150)`}>
            <Kid x={0} y={0} s={0.8} adult skin={SKINS[2]} hair="#1e120a" shirt={C.blue} pants={C.dark} mood={slipK > 0.2 ? "wow" : "worried"} aL={60 + 90 * slipK} aR={60 + 90 * slipK} seed={90} />
            <Winter x={0} y={0} s={0.8} adult hat={C.dark} scarf={C.red} seed={95} />
          </g>
          {slipK > 0.5 ? [0, 1, 2].map((i) => <Flake key={i} x={800 + i * 80} y={1000 - i * 40 - (f - tDanger) * 2} r={20} rot={f * 5} seed={i} />) : null}
        </g>
        <Snowfall f={f} n={45} speed={6} wind={1.2} seed={8} />
        <Title f={f} inAt={tDanger - 2} outAt={Cc - 6} y={260} size={120} c={C.red} text="SLIPPERY!" rot={2} />
      </>
    );
  } else if (f < D) {
    // C: a pipe freezes, cracks and bursts in an ice spray
    const frost = sm(ramp(f, Cc, tBurst - 4));
    const crackK = ramp(f, tPipes + 4, tBurst);
    const burst = f >= tBurst ? f - tBurst : -1;
    const shake = burst >= 0 && burst < 10 ? jit(f, 10) : 0;
    const z = lerp(1.0, 1.15, sm(ramp(f, Cc, D)));
    body = (
      <>
        <WaxFill pts={rectP(-200, -200, 1480, 2400)} c="#e8c9a0" gap={40} ang={20} w={34} bg seed={13} />
        {[0, 1, 2, 3, 4, 5].map((r) => <Ink key={r} pts={[{ x: -50, y: 300 + r * 170 }, { x: 1130, y: 300 + r * 170 }]} w={5} c="#b08a5a" seed={30 + r} />)}
        <g transform={`translate(${shake} 0) ${cam(z, 540, 800)}`}>
          <Pipe x0={-60} x1={1140} y={760} frost={frost} seed={14} />
          <Icicles x0={40} x1={1040} y={825} n={12} len={90} k={frost} seed={15} />
          <Crack from={{ x: 470, y: 720 }} to={{ x: 650, y: 800 }} k={crackK} seed={16} w={8} />
          {burst >= 0 ? (
            <g>
              {Array.from({ length: 14 }, (_, i) => {
                const a = -Math.PI / 2 + (i / 13 - 0.5) * 2.4;
                const d = Math.min(1, burst / 14) * (220 + (i % 3) * 90);
                const x = 560 + Math.cos(a) * d, y = 760 + Math.sin(a) * d + burst * burst * 0.25;
                return <Shape key={i} pts={polyP([x, y - 22, x + 16, y, x, y + 22, x - 16, y])} c={i % 2 ? ICE.M : C.white} ink={6} seed={100 + i} gap={6} />;
              })}
              {[-50, -25, 0, 25, 50].map((a, i) => { const k = Math.min(1, burst / 12); const rr = (a * Math.PI) / 180 - Math.PI / 2; return <Stroke key={i} pts={[{ x: 560, y: 740 }, { x: 560 + Math.cos(rr) * 200 * k, y: 740 + Math.sin(rr) * 200 * k }, { x: 560 + Math.cos(rr) * 330 * k, y: 740 + Math.sin(rr) * 260 * k + 120 * k * k }]} c={ICE.M} w={26} seed={120 + i} />; })}
            </g>
          ) : null}
          <Thermometer x={900} y={1180} s={0.55} temp={lerp(5, -30, frost)} />
        </g>
        <FrostEdge k={0.15 + frost * 0.2} seed={7} />
        <Title f={f} inAt={tBurst} outAt={D - 6} y={260} size={150} c={ICE.D} text="CRACK!" rot={-4} />
      </>
    );
  } else if (f < E) {
    // D: inside — the family huddled in blankets, frost spreading on the window, breath puffs
    const fr = sm(ramp(f, D, tSurv));
    const z = lerp(1.15, 1.0, sm(ramp(f, D, E)));
    const sh = (s: number) => jit(f, 3, s);
    body = (
      <>
        <WaxFill pts={rectP(-200, -200, 1480, 2400)} c="#d9a77a" gap={40} ang={20} w={34} bg seed={17} />
        <g transform={cam(z, 540, 860)}>
          <Window x={160} y={300} w={760} h={420} frost={0.3 + fr * 0.7} seed={18} sky="#9cc8e6" />
          <clipPath id="s2win"><rect x={160} y={300} width={760} height={420} /></clipPath>
          <g clipPath="url(#s2win)"><Snowfall f={f} n={25} speed={5} wind={1.5} seed={19} y0={300} y1={720} /></g>
          <WaxFill pts={rectP(-200, 1090, 1480, 700)} c="#8a5a3a" gap={30} ang={8} w={24} bg seed={20} />
          {/* sofa */}
          <Rect x={90} y={930} w={900} h={260} r={40} c={C.red} seed={21} />
          {/* family */}
          <g transform={`translate(${sh(1)} 0)`}>
            <Kid x={290} y={1180} s={1.0} adult skin={SKINS[2]} hair="#1e120a" hairStyle="long" shirt={C.teal} pants={C.dark} mood="worried" seed={200} />
            <Winter x={290} y={1180} s={1.0} adult hat={C.purple} scarf={C.pink} seed={205} />
          </g>
          <g transform={`translate(${sh(2)} 0)`}>
            <Kid x={790} y={1180} s={1.0} adult skin={SKINS[2]} hair="#1e120a" shirt={C.blue} pants={C.dark} mood="worried" seed={210} />
            <Winter x={790} y={1180} s={1.0} adult hat={C.dark} scarf={C.red} seed={215} />
          </g>
          <g transform={`translate(${sh(3)} 0)`}>
            <Kid x={540} y={1140} s={1.0} skin={SKINS[2]} hair="#1e120a" hairStyle="puffs" shirt={C.orange} pants={C.purple} mood="sad" seed={220} />
            <Winter x={540} y={1140} s={1.0} hat={C.red} scarf={C.yellow} seed={225} />
          </g>
          {/* one big patchwork blanket over all three */}
          <Shape pts={[{ x: 130, y: 975 }, { x: 410, y: 955 }, { x: 670, y: 965 }, { x: 950, y: 975 }, { x: 980, y: 1200 }, { x: 100, y: 1200 }, { x: 130, y: 975 }]} c={C.yellow} seed={230} />
          {[[260, 1080, C.pink], [540, 1060, C.lime], [800, 1090, C.sky]].map(([x, y, c], i) => <Rect key={i} x={(x as number) - 60} y={(y as number) - 40} w={120} h={90} r={8} c={c as string} ink={7} seed={240 + i} gap={10} />)}
          <Breath x={330} y={850} f={f} period={46} />
          <Breath x={580} y={890} f={f} period={40} off={15} />
          <Breath x={830} y={850} f={f} period={52} off={30} />
          <Thermometer x={1000} y={720} s={0.42} temp={lerp(-8, -22, fr)} />
        </g>
        <FrostEdge k={0.15 + fr * 0.2} seed={9} />
        <Title f={f} inAt={tStay + 6} outAt={E - 6} y={200} size={104} c={C.orange} text="STAY WARM!" rot={-2} />
      </>
    );
  } else {
    // E: dramatic wide shot of the frozen city at dusk
    const t = sm(ramp(f, E, dur));
    const z = lerp(1.25, 0.88, t);
    body = (
      <>
        <WaxFill pts={rectP(-200, -200, 1480, 2400)} c="#7b8fc9" gap={44} ang={14} w={36} bg seed={23} />
        <g transform={cam(z, 540, 860)}>
          <Oval cx={820} cy={330} rx={80} c={ICE.L} seed={24} />
          <Building x={-260} y={1250} w={240} h={560} c={C.dark} frost={1} seed={51} lit={0.15} />
          <Skyline frost={1} lit={0.2} />
          <Building x={1080} y={1250} w={240} h={640} c={C.purple} frost={1} seed={61} lit={0.15} />
          <WaxFill pts={rectP(-400, 1250, 1880, 700)} c={C.white} gap={30} ang={10} w={24} bg seed={25} />
          <Ink pts={[{ x: -300, y: 1250 }, { x: 1380, y: 1250 }]} w={12} seed={26} />
          <Car x={240} y={1350} c={C.red} snow={1} seed={70} />
          <Car x={780} y={1360} c={C.teal} snow={1} seed={80} flip />
        </g>
        <Snowfall f={f} n={60} speed={7} wind={1.6} seed={27} />
        <FrostEdge k={0.45} seed={11} />
      </>
    );
  }

  return (
    <Page bg="#e9f6ff">
      {body}
      <Wipe f={f} dur={dur} c={ICE.M} />
    </Page>
  );
};
export { INK, Oval, SnowCap };
