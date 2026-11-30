import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, crackPath, edge, hash, mixColor, springish } from "../popup/kit";
import { Bubble, GlobeLand, GlobeSeabed, Human, Seaweed, Stars, Sun, Tree } from "../popup/shapes";
import { wcue } from "../timing";

const KELP = [[400, 700], [470, 690], [650, 520], [700, 540], [560, 800], [330, 520]];

export const S5Twist: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cOxy = wcue(11, 1, "S5");
  const cOcean = wcue(12, 1, "S5");
  const cHuge = wcue(12, 6, "S5");
  const cDev = wcue(12, 13, "S5");
  const cLong = wcue(13, 1, "S5");
  const cEnorm = wcue(13, 5, "S5");
  const cut = cLong - 8; // planet → the lone figure on the cracked ground

  // ---------- part A: the planet in space ----------
  if (f < cut) {
    const zoom = interpolate(f, [0, cut - 14, cut], [1.45, 1.8, 4.5], { ...clamp, easing: Easing.in(Easing.quad) });
    const yOff = interpolate(f, [0, cut - 14, cut], [80, 120, -200], { ...clamp, easing: Easing.in(Easing.quad) });
    const kelpUp = springish(f - cOcean + 4);
    const wither = interpolate(f, [cDev - 6, cDev + 18], [0, 1], clamp);
    const bob = Math.sin(f * 0.05) * 12;
    const fade = interpolate(f, [cut - 6, cut], [0, 1], clamp);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #1a2a44 0%, #0a1020 60%, #04060c 100%)", overflow: "hidden" }}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <g transform={`translate(${-f * 0.3} 0)`}><Stars n={90} t={f} w={1200} h={1920} /></g>
        </svg>
        <Book open={1} hideBook zoom={zoom} y={yOff + bob} top={330} cam={-6}>
          <Card z={140} rise={springish(f + 8)}>
            <GlobeSeabed cx={540} cy={560} r={320} id="s5g" rot={0.6 + f * 0.0012} dry={0.6} />
          </Card>
          <Card z={160}>
            <GlobeLand cx={540} cy={560} r={320} id="s5l" rot={0.6 + f * 0.0012} dry={0.2} />
          </Card>
          {/* the life of the old ocean basins, which makes oxygen */}
          <Card z={175} rise={kelpUp * (1 - wither * 0.5)}>
            {KELP.map(([x, y], i) => (
              <g key={i}>
                <Seaweed x={x} y={y} h={70} t={f} seed={i} color={PU.leafL} wilt={wither} />
                <circle cx={x + 14} cy={y - 6} r={9} fill={mixColor("#7fdc9a", "#8c7a52", wither)} stroke={PU.card} strokeWidth={4} />
              </g>
            ))}
          </Card>
          {/* O2 bubbles: gentle at first, a flood from the basins on "huge share", then they burst */}
          <Card z={230} shadow={false}>
            {Array.from({ length: 18 }, (_, i) => {
              const born = i < 6 ? cOxy + i * 4 : cHuge - 10 + (i - 6) * 3;
              const age = f - born;
              if (age < 0) return null;
              const pop = f >= cDev + (i % 6) * 2 ? interpolate(f, [cDev + (i % 6) * 2, cDev + (i % 6) * 2 + 6], [1, 0], clamp) : 1;
              if (pop <= 0) return null;
              const src = i < 6 ? [200 + i * 140, 900] : KELP[i % KELP.length];
              const x = src[0] + Math.sin(age * 0.07 + i) * 30;
              const y = src[1] - age * (i < 6 ? 2.2 : 3.2);
              const r = (i < 6 ? 46 : 32 + (i % 3) * 8) * Math.min(1, springish(age)) * pop;
              return <Bubble key={i} x={x} y={y} r={r} label="O2" />;
            })}
          </Card>
        </Book>
        <AbsoluteFill style={{ background: "#ffe1b0", opacity: fade }} />
      </AbsoluteFill>
    );
  }

  // ---------- part B: a world without oceans ----------
  const g = f - cut;
  const open = Math.min(springish(g, 140, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const rise = interpolate(g, [0, dur - cut], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const zoom = interpolate(g, [0, dur - cut], [1.05, 1.3], clamp);
  const flashIn = interpolate(g, [0, 8], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #7a2e1c 0%, #2c1210 60%, #0d0708 100%)", overflow: "hidden" }}>
      <Book open={open} zoom={zoom} y={-40} top={330} backFill="#3a1a2a"
        floorFill={PU.mudD}
        back={
          <g>
            <defs>
              <linearGradient id="s5dusk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b1d3a" /><stop offset="55%" stopColor="#c4432c" /><stop offset="100%" stopColor="#f6a04a" />
              </linearGradient>
            </defs>
            <rect x={0} y={0} width={1080} height={1100} fill="url(#s5dusk)" />
            <Stars n={20} t={f} w={1080} h={500} />
          </g>
        }>
        <Card z={20} shadow={false}>
          <Sun cx={540} cy={1060 - rise * 440} r={170} heat={0.85} spin={f * 0.004} />
        </Card>
        <Card z={60} rise={springish(g - 2)}>
          <path d="M58,1100 V860 C180,800 300,840 420,870 C540,800 680,790 800,850 C900,820 980,830 1022,840 V1100 Z" fill="#5a3324" {...edge} />
        </Card>
        <Card z={120} rise={springish(g - 4)}>
          <path d="M58,1100 V950 C220,920 380,940 520,960 C680,930 860,920 1022,945 V1100 Z" fill="#8a5636" {...edge} />
          <Tree x={860} y={960} s={0.55} dry={1} seed={3} bend={-6} />
        </Card>
        <Card z={210} rise={springish(g - 8)}>
          <Human x={540} y={1050} s={1.35} wave={0} />
        </Card>
        <Card z={300} rise={springish(g - 6)}>
          <path d="M40,1100 V1030 C200,1000 380,1020 540,1036 C700,1012 880,1004 1040,1030 V1100 Z" fill="#a36a3e" {...edge} />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={crackPath(70 + i * 110, 1070, 140, (hash(i + 3) - 0.5) * 0.9, i + 90, 5)} fill="none" stroke="#3d2412" strokeWidth={6} strokeLinecap="round" />
          ))}
        </Card>
      </Book>
      <AbsoluteFill style={{ background: "#ffe1b0", opacity: flashIn }} />
      <PopLine f={f} inAt={cLong + 14} outAt={dur - 8} y={300} size={126} fill={PU.card} edgeColor={PU.ink} text="A WORLD" />
      <PopLine f={f} inAt={cEnorm - 10} outAt={dur - 6} y={450} size={104} fill={PU.yellow} text="WITHOUT OCEANS." />
    </AbsoluteFill>
  );
};
