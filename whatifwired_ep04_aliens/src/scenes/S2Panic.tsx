import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, springish } from "../popup/kit";
import { Building, Car, Escort, Mothership, Person, RadarDish, Soldier, TVScreen, Warning } from "../popup/shapes";
import { wcue } from "../timing";

const SHIRTS = ["#3f8ec9", PU.orange, PU.red, "#8e6bd1", PU.leaf, "#e0a43a"];

export const S2Panic: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S2");
  const cEmerg = c(2, 2), cCities = c(3, 0), cPanic = c(3, 1), cMil = c(4, 0), cBillions = c(4, 4), cHumanity = c(4, 9), cEnd = c(4, 13);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const cityAt = cCities - 4;
  const alarm = 0.5 + 0.5 * Math.sin(f * 0.5);

  // ---- part A: every screen shows the emergency broadcast ----
  if (f < cityAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [cityAt - 7, cityAt], [0, 1], clamp));
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${alarm > 0.5 ? "#5a1f2a" : "#3a1a2a"} 0%, #100a14 75%)` }}>
        <Book open={open} zoom={interpolate(f, [0, cityAt], [1.35, 1.2], io)} y={40} top={150} backFill="#3a3048" floorFill="#4a3a3a"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill="#3a3048" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={58 + i * 120} y={0} width={60} height={1100} fill="#43384f" />)}</g>}>
          <Card z={120} rise={springish(f + 4)}>
            <TVScreen x={220} y={460} s={0.8} t={f + 3} text="STAY INDOORS" />
            <TVScreen x={860} y={460} s={0.8} t={f + 5} text="ALERT" />
          </Card>
          <Card z={180} rise={springish(f + 2)}>
            <TVScreen x={540} y={640} s={1.45} t={f} text={f > cEmerg ? "EMERGENCY" : "BREAKING"} />
            <rect x={300} y={830} width={480} height={40} rx={10} fill="#6b4428" {...edge} />
          </Card>
          <Card z={260} shadow={false} opacity={0.35 * alarm}>
            <rect x={0} y={0} width={1080} height={1100} fill={PU.red} />
          </Card>
        </Book>
      </AbsoluteFill>
    );
  }

  // ---- part B: the city under the ships ----
  const g = f - cityAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const warn = springish(f - cPanic + 2, 200, 12);
  const soldiers = springish(f - cMil + 4);
  const crowd = springish(f - cBillions + 4);
  const flash = f >= cEnd ? Math.exp(-(f - cEnd) / 5) * 0.35 : 0;
  const zoom = interpolate(f, [cityAt, cPanic, cMil, cBillions, cHumanity, dur], [1.3, 1.15, 1.2, 1.1, 0.98, 1.0], io);
  const camY = interpolate(f, [cityAt, cMil, cBillions, dur], [-190, -220, -170, -140], io);
  const fb = Math.floor(f / 2) * 2;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #3a1f3a 0%, #0b0a14 75%)" }}>
      <Book open={open} zoom={zoom} y={camY} top={330} backFill="#2a2048" floorFill="#3a3a48"
        back={<g><rect x={0} y={0} width={1080} height={1100} fill="#2a2048" /><rect x={0} y={700} width={1080} height={400} fill="#4a2a4a" opacity={0.7} /></g>}>
        <Card z={30} shadow={false}>
          <Mothership x={540} y={200} s={0.95} t={f} />
          <Escort x={160} y={360} s={0.55} t={f} rot={-8} />
          <Escort x={930} y={340} s={0.6} t={f} rot={8} />
        </Card>
        {/* searchlights sweeping the sky */}
        <Card z={60} shadow={false}>
          {[300, 780].map((x, i) => {
            const a = Math.sin(f * 0.05 + i * 2) * 0.5 + (i ? 0.25 : -0.25);
            return <path key={i} d={`M${x},1000 L${x + Math.sin(a) * 900 - 40},${1000 - Math.cos(a) * 900} L${x + Math.sin(a) * 900 + 40},${1000 - Math.cos(a) * 900} Z`} fill="#fff6c8" opacity={0.12} />;
          })}
        </Card>
        <Card z={90} rise={springish(g + 2)}>
          {[[70, 150, 560], [230, 120, 700], [360, 150, 480], [530, 130, 760], [680, 160, 540], [860, 140, 640]].map(([x, w, h], i) => (
            <Building key={i} x={x} w={w} h={h} color={["#4a5a7a", "#5a4a7a", "#3f5a6a", "#6a5a7a", "#4a4a6a", "#5a6a7a"][i]} seed={i + 3} lit={0.5 + 0.3 * Math.sin(f * 0.3 + i)} base={1060} />
          ))}
          {/* the ships' shadows across the buildings */}
          <ellipse cx={540} cy={560} rx={460} ry={170} fill="#06040c" opacity={0.45} />
          <ellipse cx={170} cy={720} rx={140} ry={70} fill="#06040c" opacity={0.35} />
        </Card>
        <Card z={130} rise={warn} opacity={f > cPanic - 2 ? 1 : 0}>
          <Warning x={540} y={430} s={0.95} pulse={alarm} />
        </Card>
        {/* road and cars */}
        <Card z={200} rise={springish(g)}>
          <rect x={40} y={1040} width={1000} height={60} fill="#3a3a42" {...edge} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={((i * 220 + f * 4) % 1100) - 60} y={1066} width={60} height={8} fill={PU.yellow} />)}
          {[0, 1, 2].map((i) => <Car key={i} x={((i * 380 + f * (5 + i)) % 1240) - 100} y={1060} s={0.85} color={[PU.red, "#3f8ec9", PU.yellow][i]} />)}
        </Card>
        {/* people running */}
        <Card z={240} rise={springish(g - 2)}>
          {Array.from({ length: 6 }, (_, i) => {
            const x = ((i * 190 - fb * (6 + (i % 3)) ) % 1200 + 1200) % 1200 - 60;
            return <Person key={i} x={x} y={1040 - Math.abs(Math.sin(fb * 0.4 + i)) * 10} s={0.42} shirt={SHIRTS[i]} pose={{ aL: 40 + Math.sin(fb * 0.5 + i) * 30, aR: 40 - Math.sin(fb * 0.5 + i) * 30 }} smile={-0.8} />;
          })}
        </Card>
        {/* military forces prepare */}
        <Card z={280} rise={soldiers} opacity={1 - interpolate(f, [cBillions - 4, cBillions + 4], [0, 1], clamp)}>
          {Array.from({ length: 6 }, (_, i) => <Soldier key={i} x={180 + i * 140} y={1080} s={0.75} />)}
          <RadarDish x={70} y={1080} s={0.8} rot={Math.sin(f * 0.1) * 25} />
          <RadarDish x={1010} y={1080} s={0.8} rot={-Math.sin(f * 0.1) * 25} />
        </Card>
        {/* billions of people looking up */}
        <Card z={300} rise={crowd}>
          {Array.from({ length: 11 }, (_, i) => (
            <Person key={i} x={70 + i * 94} y={1095 + (i % 2) * 6} s={0.4 + (i % 3) * 0.04} shirt={SHIRTS[i % 6]} pose={{ aL: 12, aR: i % 3 === 0 ? 150 : 12 }} smile={-0.7} />
          ))}
        </Card>
      </Book>
      <AbsoluteFill style={{ background: PU.red, opacity: flash, mixBlendMode: "screen" }} />
      <PopLine f={f} inAt={cPanic - 2} outAt={cBillions - 6} y={290} size={110} fill={PU.card} edgeColor={PU.ink} text="THE WORLD GOES" tilt={-2} />
      <PopLine f={f} inAt={cPanic + 6} outAt={cBillions - 4} y={440} size={140} fill={PU.red} text="INTO PANIC!" tilt={2} skew={Math.sin(f * 0.8) * 1.2} />
    </AbsoluteFill>
  );
};
