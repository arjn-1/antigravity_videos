import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { outCubic, ramp, rnd, shotAt, springish } from "../film/common";
import { HC, HT, HudFrame } from "../film/hud";
import { NR, NewsFrame, Headline, NewsWipe, Skyline } from "../film/news";
import { Hero } from "../film/hero";
import { wcue } from "../timing";

// a huge empty highway in perspective, vanishing at (540, VY)
const VY = 760;
const Highway: React.FC<{ t: number }> = ({ t }) => {
  const dashes = Array.from({ length: 14 }, (_, i) => {
    const z0 = Math.pow((i + ((t * 0.0) % 1)) / 14, 2.2), z1 = Math.pow((i + 0.45) / 14, 2.2);
    const y0 = VY + z0 * 1200, y1 = VY + z1 * 1200;
    return <path key={i} d={`M${540 - 4 - z0 * 18},${y0} L${540 + 4 + z0 * 18},${y0} L${540 + 4 + z1 * 18},${y1} L${540 - 4 - z1 * 18},${y1} Z`} fill={NR.cream} opacity={0.85} />;
  });
  return (
    <g>
      <rect x={-900} y={-900} width={2900} height={2900} fill="#8d8780" />
      <rect x={-900} y={-900} width={2900} height={1660} fill="#a59a8a" />
      <circle cx={760} cy={430} r={110} fill="#e8dcc0" opacity={0.5} />
      <g transform="translate(540 760) scale(0.32) translate(-540 -1000)"><Skyline y={1000} lit={0.1} seed={8} tone="#6b6155" night={false} /></g>
      <rect x={-900} y={VY} width={2900} height={1400} fill="#5c5144" />
      <path d={`M532,${VY} L548,${VY} L1500,1960 L-420,1960 Z`} fill="#2b2520" />
      <path d={`M534,${VY} L-150,1960 M546,${VY} L1230,1960`} stroke={NR.cream} strokeWidth={10} />
      {dashes}
      {/* guard rails */}
      <path d={`M528,${VY} L-500,1800 M552,${VY} L1580,1800`} stroke={NR.stone} strokeWidth={6} />
      {Array.from({ length: 16 }, (_, i) => { const z = Math.pow(i / 16, 2.2); return <g key={i}><path d={`M${528 - z * 1028},${VY + z * 1040} v${-4 - z * 70}`} stroke={NR.stone} strokeWidth={3 + z * 8} /><path d={`M${552 + z * 1028},${VY + z * 1040} v${-4 - z * 70}`} stroke={NR.stone} strokeWidth={3 + z * 8} /></g>; })}
      {/* an abandoned overhead sign */}
      <path d="M180,980 V700 M900,980 V700 M160,700 H920" stroke={NR.dark} strokeWidth={14} />
      <rect x={300} y={640} width={480} height={110} fill={NR.dark} stroke={NR.black} strokeWidth={5} />
      <text x={540} y={712} textAnchor="middle" fontFamily="Anton" fontSize={52} fill={NR.cream} letterSpacing={4}>CITY CENTRE 12</text>
    </g>
  );
};

// glowing city network: nodes linked by arcs; `local` (0..1) folds the long links into small local loops
const CITIES = Array.from({ length: 16 }, (_, i) => ({ x: 140 + rnd(i * 3.3) * 800, y: 420 + rnd(i * 7.1) * 760 }));
const Network: React.FC<{ f: number; k: number; local: number }> = ({ f, k, local }) => {
  const links: [number, number][] = [];
  CITIES.forEach((_, i) => { links.push([i, (i + 3) % 16]); links.push([i, (i + 7) % 16]); });
  return (
    <g>
      {links.map(([a, b], i) => {
        const A = CITIES[a], B = CITIES[b];
        const show = ramp(k * links.length, i, i + 2);
        if (show <= 0) return null;
        const mx = (A.x + B.x) / 2, my = Math.min(A.y, B.y) - 160;
        const fade = 1 - local;
        return (
          <g key={i} opacity={fade}>
            <path d={`M${A.x},${A.y} Q${mx},${my} ${B.x},${B.y}`} fill="none" stroke={HC.cy} strokeWidth={3} opacity={0.7 * show} />
            {(() => { const u = ((f * 0.02 + i * 0.13) % 1); const x = (1 - u) * (1 - u) * A.x + 2 * (1 - u) * u * mx + u * u * B.x, y = (1 - u) * (1 - u) * A.y + 2 * (1 - u) * u * my + u * u * B.y; return <circle cx={x} cy={y} r={7} fill={HC.white} opacity={show} />; })()}
          </g>
        );
      })}
      {CITIES.map((c, i) => (
        <g key={i}>
          <circle cx={c.x} cy={c.y} r={12 + 4 * Math.sin(f * 0.2 + i)} fill={HC.cy} opacity={0.9} />
          {local > 0 ? <circle cx={c.x} cy={c.y} r={50 * local} fill="none" stroke={HC.green} strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={-f} /> : null}
        </g>
      ))}
    </g>
  );
};

// the FictionalEngineer end card as a vintage film title card, "Engineer" in hologram cyan
const EndCard: React.FC<{ f: number; L0: number }> = ({ f, L0 }) => {
  const a = outCubic(ramp(f, L0, L0 + 10));
  const tag = springish(f - (L0 + 16), 120, 16);
  return (
    <g opacity={a}>
      <rect x={90} y={560} width={900} height={620} fill="#1c1712" stroke={NR.cream} strokeWidth={6} />
      <rect x={112} y={582} width={856} height={576} fill="none" stroke={NR.cream} strokeWidth={2} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={i % 2 ? 950 : 130} cy={i < 2 ? 600 : 1140} r={10} fill={NR.cream} />)}
      <text x={540} y={655} textAnchor="middle" fontFamily="Anton" fontSize={34} letterSpacing={10} fill={NR.light}>A WHAT-IF STORY BY</text>
      <text x={540} y={800} textAnchor="middle" fontFamily="Archivo Black" fontSize={130} letterSpacing={1} fill={NR.cream}>Fictional</text>
        <text x={540} y={935} textAnchor="middle" fontFamily="Archivo Black" fontSize={130} letterSpacing={1} fill={HC.cy}>Engineer</text>
      <rect x={250} y={972} width={580 * Math.min(1, tag)} height={6} fill={NR.cream} opacity={0.7} />
      <text x={540} y={1040} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={27} letterSpacing={2} fill={NR.cream} opacity={Math.min(1, tag)}>QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
      <text x={540} y={1125} textAnchor="middle" fontFamily="Anton" fontSize={40} letterSpacing={14} fill={NR.light} opacity={Math.min(1, tag)}>THE END?</text>
    </g>
  );
};

export const S7Question: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S7");
  const cSurv = c(16, 5), cOr = c(17, 0), cRedesign = c(17, 6), cWhat = c(18, 0), cDo = c(18, 3);
  const L0 = cDo + 24;
  const SHOTS = [{ a: 0, k: "highway" }, { a: cOr - 6, k: "map" }, { a: cRedesign + 26, k: "pullback" }, { a: L0 - 2, k: "end" }];
  const { shot, age } = shotAt(f, SHOTS);
  let view: React.ReactNode;
  if (shot.k === "highway") {
    view = (
      <NewsFrame f={f} age={age} sc={1.0 + outCubic(ramp(age, 0, 80)) * 0.15} cy={1100}
        world={<Highway t={f} />}
        hero={<Hero x={540} y={1250} s={0.62} mood="worried" aL={20} aR={20} look={Math.sin(f * 0.05)} t={f} />}
        over={f >= cSurv - 4 ? <Headline age={f - (cSurv - 4)} text="COULD THE WORLD SURVIVE?" y={400} size={92} delay={0} /> : null} />
    );
  } else if (shot.k === "map") {
    const local = ramp(f, cRedesign - 4, cRedesign + 14);
    view = (
      <>
        <NewsFrame f={f} age={0} sc={1.15} cy={1100} dark={0.55} world={<Highway t={f} />}
          hero={<Hero x={540} y={1250} s={0.62} mood="confused" aL={110} aR={20} look={-0.5} t={f} />} />
        <HudFrame f={f} bg={false} noFrame>
          <g opacity={outCubic(ramp(age, 0, 10))}>
            <HT x={540} y={300} s={34} a="middle" c={HC.dim} ls={8}>{local > 0.5 ? "REDESIGN: LOCAL NETWORKS" : "HOW CONNECTED ARE CITIES?"}</HT>
            <Network f={f} k={ramp(age, 2, 50)} local={local} />
          </g>
        </HudFrame>
      </>
    );
  } else if (shot.k === "pullback") {
    // slow zoom out to the whole city, the hero tiny on the empty highway
    const z = 1.2 - outCubic(ramp(age, 0, 60)) * 0.62;
    view = (
      <NewsFrame f={f} age={0} sc={z} cy={1000} dark={f >= cWhat - 4 ? 0.25 : 0}
        world={<g><Highway t={f} /><g transform="translate(-700 760) scale(0.6) translate(0 -1000)"><Skyline y={1000} lit={0.3} seed={12} tone="#4a4036" night={false} /></g><g transform="translate(1180 760) scale(0.6) translate(0 -1000)"><Skyline y={1000} lit={0.3} seed={13} tone="#4a4036" night={false} /></g></g>}
        hero={<Hero x={540} y={1250} s={0.62} mood={f >= cWhat ? "determined" : "worried"} aL={20} aR={20} t={f} />}
        over={f >= cWhat - 4 ? (
          <g>
            <text x={540} y={420} textAnchor="middle" fontFamily="Anton" fontSize={170} fill="#ffd23f" stroke={NR.black} strokeWidth={18} paintOrder="stroke" opacity={outCubic(ramp(f, cWhat - 4, cWhat + 4))}>WHAT WOULD</text>
            <text x={540} y={600} textAnchor="middle" fontFamily="Anton" fontSize={190} fill="#ffd23f" stroke={NR.black} strokeWidth={20} paintOrder="stroke" opacity={outCubic(ramp(f, cWhat + 4, cWhat + 12))}>YOU DO?</text>
          </g>
        ) : null} />
    );
  } else {
    view = <NewsFrame f={f} world={<rect x={-900} y={-900} width={2900} height={3000} fill="#0f0c09" />} over={<EndCard f={f} L0={L0} />} />;
  }
  return (
    <AbsoluteFill>
      {view}
      {SHOTS.slice(1).map((s) => <NewsWipe key={s.a} f={f} at={s.a} />)}
    </AbsoluteFill>
  );
};
