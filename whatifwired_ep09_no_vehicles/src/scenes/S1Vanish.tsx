import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { outCubic, ramp, rnd, shotAt } from "../film/common";
import { NR, NewsFrame, Headline, NewsPerson, NewsWipe, Skyline, NewsCar, NewsBus, NewsMoto, NewsTrain, NewsPlane, Poof } from "../film/news";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

// a city street: buildings, pavement, a two-lane road at y≈1060–1240
export const Street: React.FC<{ t: number; lit?: number }> = ({ t, lit = 0.45 }) => (
  <g>
    <rect x={-900} y={-900} width={2900} height={2900} fill="#3a322a" />
    <Skyline y={980} lit={lit} seed={2} tone="#4a4036" night={false} />
    <g transform="translate(-700 0)"><Skyline y={980} lit={lit} seed={7} tone="#3e362d" night={false} /></g>
    <g transform="translate(700 0)"><Skyline y={980} lit={lit} seed={5} tone="#3e362d" night={false} /></g>
    <rect x={-900} y={980} width={2900} height={60} fill="#5c5144" />
    <rect x={-900} y={1040} width={2900} height={240} fill="#26211c" />
    <path d="M-900,1160 H2000" stroke={NR.light} strokeWidth={8} strokeDasharray="70 50" strokeDashoffset={-t * 0} />
    <rect x={-900} y={1280} width={2900} height={700} fill="#4a4036" />
  </g>
);

const Rails: React.FC = () => (
  <g>
    <rect x={-900} y={-900} width={2900} height={2900} fill="#4a4036" />
    <rect x={-900} y={-900} width={2900} height={1700} fill="#6b6155" />
    <Skyline y={800} lit={0.2} seed={11} tone="#5c5144" night={false} />
    <rect x={-900} y={800} width={2900} height={600} fill="#3a322a" />
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={-900 + i * 75} y={1000} width={26} height={110} fill="#2b2520" />)}
    <path d="M-900,1015 H2000 M-900,1095 H2000" stroke={NR.light} strokeWidth={10} />
  </g>
);

const Runway: React.FC = () => (
  <g>
    <rect x={-900} y={-900} width={2900} height={2900} fill="#8d8780" />
    <rect x={-900} y={-900} width={2900} height={1800} fill="#a59a8a" />
    {/* terminal */}
    <rect x={-100} y={640} width={1280} height={220} fill="#5c5144" stroke={NR.black} strokeWidth={6} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-80 + i * 90} y={670} width={70} height={90} fill={NR.dark} />)}
    <rect x={820} y={420} width={60} height={220} fill="#5c5144" stroke={NR.black} strokeWidth={6} />
    <path d="M790,420 H910 L890,370 H810 Z" fill={NR.dark} stroke={NR.black} strokeWidth={5} />
    <rect x={-900} y={860} width={2900} height={600} fill="#3a322a" />
    <path d="M-900,1040 H2000" stroke={NR.cream} strokeWidth={10} strokeDasharray="90 70" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={60 + i * 40} y={900} width={20} height={80} fill={NR.cream} />)}
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={60 + i * 40} y={1100} width={20} height={80} fill={NR.cream} />)}
  </g>
);

export const S1Vanish: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S1");
  const cCar = c(0, 3), cTrain = c(0, 4), cPlane = c(0, 6), cDis = c(0, 8);
  const cEvery = c(1, 0), cRoad = c(1, 1), cRail = c(1, 2), cAir = c(1, 4), cEmpty = c(1, 5);
  const SHOTS = [
    { a: 0, k: "traffic" }, { a: cTrain - 4, k: "train" }, { a: cPlane - 4, k: "planes" }, { a: cDis - 10, k: "vanish" },
    { a: cRoad - 3, k: "road" }, { a: cRail - 3, k: "rail" }, { a: cAir - 3, k: "air" }, { a: cEmpty - 2, k: "alone" },
  ];
  const { shot, age } = shotAt(f, SHOTS);
  const gone = ramp(f, cDis, cDis + 5);
  let view: React.ReactNode;

  if (shot.k === "traffic") {
    // a busy street: cars, buses and motorbikes in both directions
    const lanes = [
      ...Array.from({ length: 6 }, (_, i) => ({ type: i % 3, x: ((f * 9 + i * 420) % 2700) - 900, y: 1130, flip: false })),
      ...Array.from({ length: 6 }, (_, i) => ({ type: (i + 1) % 3, x: 1900 - ((f * 11 + i * 450) % 2700), y: 1235, flip: true })),
    ];
    view = (
      <NewsFrame f={f} age={age} sc={1.3} cy={1120} world={
        <g>
          <Street t={f} />
          {lanes.map((v, i) => v.type === 0 ? <NewsCar key={i} x={v.x} y={v.y} s={1.1} flip={v.flip} tone={i % 2 ? NR.stone : NR.light} /> : v.type === 1 ? <NewsBus key={i} x={v.x} y={v.y} s={0.8} flip={v.flip} /> : <NewsMoto key={i} x={v.x} y={v.y} s={1.1} flip={v.flip} />)}
          {Array.from({ length: 6 }, (_, i) => <NewsPerson key={i} x={60 + i * 190} y={1010} s={0.55} seed={i} hat={i % 3 === 0} />)}
        </g>
      } hero={<Hero x={760} y={1020} s={0.5} mood="neutral" phone="R" t={f} />} />
    );
  } else if (shot.k === "train") {
    view = (
      <NewsFrame f={f} age={age} sc={1.1} cy={980} world={<g><Rails /><NewsTrain x={760 - age * 30} y={1020} s={1.25} cars={6} /></g>} />
    );
  } else if (shot.k === "planes") {
    view = (
      <NewsFrame f={f} age={age} sc={1.0} cy={860} world={
        <g>
          <rect x={-900} y={-900} width={2900} height={2900} fill="#8d8780" />
          {[0, 1, 2].map((i) => <ellipse key={i} cx={(i * 420 + f * 2) % 1500 - 200} cy={300 + i * 160} rx={170} ry={46} fill={NR.light} opacity={0.6} />)}
          <NewsPlane x={-100 + age * 26} y={480} s={1.7} />
          <NewsPlane x={1250 - age * 18} y={820} s={1.0} rot={6} />
          <g transform="translate(0 260)"><Skyline y={1100} lit={0.2} seed={3} tone="#4a4036" night={false} /></g>
        </g>
      } />
    );
  } else if (shot.k === "vanish") {
    // everything vanishes at once — then a beat of visual silence and you, alone
    const cars = [
      { t: 0, x: 120, y: 1130 }, { t: 1, x: 520, y: 1130 }, { t: 2, x: 900, y: 1130 }, { t: 0, x: 300, y: 1235 }, { t: 1, x: 760, y: 1235 },
    ];
    const silence = f >= cDis + 5 && f < cDis + 16;
    view = (
      <>
        <NewsFrame f={silence ? cDis + 5 : f} still={silence} age={age} sc={1.02} cy={940} world={
          <g>
            <Street t={f} lit={0.45} />
            <NewsPlane x={300} y={330} s={0.6} vanish={gone} />
            {cars.map((v, i) => v.t === 0 ? <NewsCar key={i} x={v.x} y={v.y} s={1.1} vanish={gone} flip={v.y > 1200} /> : v.t === 1 ? <NewsBus key={i} x={v.x} y={v.y} s={0.8} vanish={gone} flip={v.y > 1200} /> : <NewsMoto key={i} x={v.x} y={v.y} s={1.1} vanish={gone} />)}
            {cars.map((v, i) => <Poof key={`p${i}`} x={v.x} y={v.y - 60} k={ramp(f, cDis, cDis + 12)} />)}
            <Poof x={300} y={330} k={ramp(f, cDis, cDis + 12)} />
          </g>
        } hero={f >= cDis + 2 ? <Hero x={540} y={1200} s={0.62 + outCubic(ramp(f, cDis + 16, cDis + 40)) * 0.2} mood={f > cDis + 18 ? "shocked" : "confused"} aL={40} aR={40} t={f} /> : null}
          over={f > cDis + 18 ? <Headline age={f - (cDis + 18)} text="EVERY VEHICLE. GONE!" y={430} size={108} delay={0} /> : null} />
        <AbsoluteFill style={{ background: "#fff", opacity: f >= cDis && f < cDis + 5 ? 0.85 - (f - cDis) * 0.15 : 0 }} />
      </>
    );
  } else if (shot.k === "road") {
    view = <NewsFrame f={f} age={age} sc={1.15} cy={1100} world={<Street t={f} lit={0.3} />} over={<Headline age={age} text="ROADS: EMPTY" y={430} size={96} delay={0} tilt={-2} />} />;
  } else if (shot.k === "rail") {
    view = <NewsFrame f={f} age={age} sc={1.15} cy={1000} world={<Rails />} over={<Headline age={age} text="RAILWAYS: EMPTY" y={430} size={96} delay={0} tilt={2} />} />;
  } else if (shot.k === "air") {
    view = <NewsFrame f={f} age={age} sc={1.05} cy={900} world={<Runway />} over={<Headline age={age} text="AIRPORTS: EMPTY" y={430} size={96} delay={0} tilt={-2} />} />;
  } else {
    // you, alone in the middle of a silent road; the camera pulls back
    view = (
      <NewsFrame f={f} age={0} sc={1.5 - outCubic(ramp(age, 0, 40)) * 0.5} cy={1100} world={<Street t={f} lit={0.3} />}
        hero={<Hero x={540} y={1200} s={0.7} mood="worried" aL={30} aR={30} look={Math.sin(age * 0.12)} t={f} />}
        over={<Headline age={age} text="EVERY VEHICLE. GONE!" y={430} size={108} delay={2} />} />
    );
  }
  return (
    <AbsoluteFill>
      {view}
      {SHOTS.slice(1).filter((s) => s.k !== "vanish").map((s) => <NewsWipe key={s.a} f={f} at={s.a} />)}
    </AbsoluteFill>
  );
};
// keep rnd referenced for future jitter tweaks
void rnd;
