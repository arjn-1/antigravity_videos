import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, springish } from "../popup/kit";
import { Arrow, Beams, Cloud, Flower, Food, Icon, Magnifier, Person, Sun } from "../popup/shapes";
import { wcue } from "../timing";

export const S2Sunlight: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S2");
  const cAbsorb = c(2, 3), cWater = c(2, 9), cCarbon = c(2, 11), cSugar = c(2, 14);
  const cSudden = c(3, 0), cSunbath = c(3, 1), cBreakfast = c(3, 3);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const outAt = 48;
  const lieAt = cSudden - 2;
  const end = interpolate(f, [dur - 7, dur], [1, 0], clamp);

  // ---- part A: the breakfast table — pushed aside ----
  if (f < outAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [outAt - 7, outAt], [0, 1], clamp));
    const yawn = interpolate(f, [0, 6, 14, 18], [150, 170, 170, 12], clamp);
    const push = interpolate(f, [18, 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const pushArm = interpolate(f, [16, 24, 34, 40], [12, 80, 80, 12], clamp);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #6a5a3a 0%, #241a10 75%)" }}>
        <Book open={open} zoom={interpolate(f, [0, outAt], [1.25, 1.35])} y={60} top={150} backFill="#f2d7a6" floorFill="#a8764a"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#f2d7a6" />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={58 + i * 82} y={0} width={40} height={1100} fill="#e9c88f" />)}
            <rect x={620} y={220} width={330} height={280} rx={12} fill="#9fd8f0" stroke={PU.card} strokeWidth={14} />
            <path d="M785,220 V500 M620,360 H950" stroke={PU.card} strokeWidth={12} />
            <circle cx={880} cy={290} r={36} fill={PU.sun} />
          </g>}>
          <Card z={90} shadow={false}><Beams sx={850} sy={300} tx={420} ty={900} n={4} spread={260} t={f} /></Card>
          <Card z={160} rise={springish(f + 4)}>
            <Person x={400} y={1060} s={1.35} green={1} leaves={1} smile={push > 0.5 ? 1 : 0.2} mouthOpen={f < 14 ? 1 : 0} pose={{ aL: yawn > 100 ? yawn : 12, aR: f < 16 ? yawn : pushArm, bR: f >= 16 ? -40 : 0 }} />
          </Card>
          {/* breakfast table */}
          <Card z={220} rise={springish(f + 2)}>
            <path d="M380,1100 L400,860 L1000,860 L1020,1100 Z" fill="#8a5a36" {...edge} />
            <path d="M370,840 H1030 V950 C900,975 780,945 660,975 C540,945 450,975 370,950 Z" fill="#d84a3e" {...edge} />
            {Array.from({ length: 8 }, (_, i) => <rect key={i} x={386 + i * 80} y={840} width={40} height={120} fill="#fbeee0" opacity={0.5} />)}
          </Card>
          <Card z={240} rise={springish(f)} tf={`translateX(${push * 200}px) rotateZ(${push * 6}deg)`}>
            <ellipse cx={640} cy={842} rx={210} ry={26} fill={PU.card} stroke="#d8cfba" strokeWidth={4} />
            <Food kind="banana" x={500} y={818} s={1.1} />
            <Food kind="egg" x={610} y={806} s={1.35} />
            <Food kind="bread" x={740} y={800} s={1.1} />
            <Food kind="milk" x={860} y={770} s={1.4} />
            <Food kind="apple" x={950} y={806} s={1.1} />
          </Card>
        </Book>
      </AbsoluteFill>
    );
  }

  // ---- part B: outside — sunlight, water and CO2 go in, sugar comes out ----
  if (f < lieAt) {
    const g = f - outAt;
    const open = Math.min(springish(g, 150, 14), 1 - interpolate(f, [lieAt - 7, lieAt], [0, 1], clamp));
    const up = interpolate(g, [0, 10], [12, 160], clamp);
    const sunIn = interpolate(f, [outAt + 6, outAt + 22], [0, 1], clamp);
    const mag = Math.min(springish(f - outAt - 8), 1 - interpolate(f, [cCarbon - 8, cCarbon - 2], [0, 1], clamp));
    const water = interpolate(f, [cWater - 2, cWater + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
    const co2 = interpolate(f, [cCarbon, cCarbon + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
    const sugar = springish(f - cSugar + 2, 220, 12);
    const zoom = interpolate(f, [outAt, cWater, cCarbon, cSugar, lieAt], [1.05, 1.08, 1.08, 1.12, 1.12], io);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #4f8a6a 0%, #18302a 75%)" }}>
        <Book open={open} zoom={zoom} y={40} top={150} backFill="#a8dcf2" floorFill="#5f9a4a"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill="#a8dcf2" /><path d="M58,1100 V840 C220,790 380,820 540,840 C700,810 860,790 1022,820 V1100 Z" fill="#86c98a" /></g>}>
          <Card z={20} rise={springish(g + 4)}><Sun cx={860} cy={230} r={95} spin={f * 0.008} /></Card>
          <Card z={40}><Cloud cx={200} cy={200} s={0.6} /></Card>
          <Card z={110} shadow={false} opacity={sunIn}><Beams sx={860} sy={230} tx={540} ty={760} n={5} spread={240} t={f} /></Card>
          <Card z={200} rise={springish(g + 2)}>
            <Person x={540} y={1060} s={1.4} green={1} leaves={1} glow={0.6 + 0.3 * Math.sin(f * 0.2)} pose={{ aL: up, aR: up }} smile={1} />
          </Card>
          {/* what goes in */}
          <Card z={240} shadow>
            {[0, 1, 2].map((i) => <Arrow key={i} x1={[700, 820, 930][i]} y1={[300, 360, 420][i]} x2={[600, 650, 680][i]} y2={[560, 640, 720][i]} k={interpolate(f, [outAt + 10 + i * 4, outAt + 24 + i * 4], [0, 1], clamp)} color={PU.yellow} w={16} />)}
            {water > 0 ? (<>
              <g transform="translate(170 930)"><Icon kind="drop" s={1.3} /></g>
              <Arrow x1={220} y1={900} x2={430} y2={820} k={water} color={PU.oceanL} w={18} />
            </>) : null}
            {co2 > 0 ? (<>
              <g transform={`translate(190 540) scale(${Math.min(1, springish(f - cCarbon, 220, 12))})`}><Icon kind="co2" s={1.5} /></g>
              <Arrow x1={260} y1={560} x2={440} y2={640} k={co2} color="#aab3bc" w={18} />
            </>) : null}
          </Card>
          {/* what comes out: sugar */}
          <Card z={260} shadow opacity={f >= cSugar - 2 ? 1 : 0}>
            {[[700, 620], [790, 560], [760, 690]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y - (1 - Math.min(1, sugar)) * 60}) scale(${Math.max(0, sugar) * 1.4})`}><Icon kind="sugar" /></g>
            ))}
            {[0, 1, 2, 3].map((i) => <g key={`s${i}`} transform={`translate(${680 + i * 50} ${500 + (i % 2) * 70}) scale(${0.6 + 0.4 * Math.sin(f * 0.4 + i)})`} opacity={Math.min(1, sugar)}><Icon kind="spark" /></g>)}
          </Card>
          <Card z={280} rise={mag}>
            <Magnifier x={250} y={420} r={140} t={f} />
            <path d="M330,500 L470,660" stroke={PU.card} strokeWidth={8} strokeDasharray="14 10" />
          </Card>
          <Card z={300} rise={springish(g)}>
            <path d="M40,1100 V1050 C240,1030 420,1040 540,1050 C700,1032 880,1026 1040,1050 V1100 Z" fill={PU.leaf} {...edge} />
          </Card>
        </Book>
      </AbsoluteFill>
    );
  }

  // ---- part C: sunbathing is breakfast ----
  const g = f - lieAt;
  const open = Math.min(springish(g, 150, 14), end);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #e0a84a 0%, #3a2410 75%)" }}>
      <Book open={open} zoom={interpolate(g, [0, dur - lieAt], [1.25, 1.1])} y={60} top={330} backFill="#ffd98a" floorFill="#e8c47a"
        back={<g><rect x={0} y={0} width={1080} height={1100} fill="#ffe3a0" /><rect x={0} y={600} width={1080} height={200} fill="#5fb8d8" /><path d="M0,600 Q270,580 540,600 T1080,600" fill="none" stroke="#fff" strokeWidth={8} opacity={0.6} /><rect x={0} y={800} width={1080} height={300} fill="#f2d08a" /></g>}>
        <Card z={20} rise={springish(g + 2)}><Sun cx={540} cy={300} r={150} spin={f * 0.008} /></Card>
        <Card z={120} shadow={false}><Beams sx={540} sy={300} tx={520} ty={860} n={7} spread={460} t={f} /></Card>
        <Card z={200} rise={springish(g)}>
          <rect x={130} y={880} width={820} height={70} rx={14} fill={PU.coralP} {...edge} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={150 + i * 116} y={884} width={56} height={62} fill="#fff" opacity={0.45} />)}
          <g transform="translate(860 890) rotate(-90)">
            <Person x={0} y={0} s={1.5} green={1} leaves={1} glow={0.8} pose={{ aL: 170, aR: 170 }} smile={1} />
          </g>
          {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${260 + i * 110} ${760 - (i % 2) * 60}) scale(${0.5 + 0.5 * Math.abs(Math.sin(f * 0.25 + i))})`}><Icon kind="spark" /></g>)}
        </Card>
        <Card z={280} rise={springish(g - 4)}>
          <path d="M40,1100 V1060 C240,1046 420,1052 540,1060 C700,1046 880,1040 1040,1060 V1100 Z" fill="#f2d08a" {...edge} />
          <Flower x={110} y={1080} h={120} s={0.6} color={PU.coralP} />
          <Flower x={980} y={1080} h={140} s={0.6} color={PU.yellow} center={PU.orange} />
        </Card>
      </Book>
      <PopLine f={f} inAt={cSunbath - 4} outAt={dur - 8} y={290} size={130} fill={PU.yellow} text="JUST ADD" tilt={-2} />
      <PopLine f={f} inAt={cBreakfast - 6} outAt={dur - 6} y={440} size={130} fill={PU.card} edgeColor={PU.ink} text="SUNLIGHT!" tilt={2} />
    </AbsoluteFill>
  );
};
