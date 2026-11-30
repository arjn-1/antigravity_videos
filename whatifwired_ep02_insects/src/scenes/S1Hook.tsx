import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, springish } from "../popup/kit";
import { Ant, Bee, Butterfly, Cloud, Earth, Flower, Stars } from "../popup/shapes";
import { wcue } from "../timing";

const GX = 540, GY = 540, GR = 270;

// insects living on and around the paper Earth (each on its own card so it can peel away)
const BUGS = [
  { kind: "bee", x: 230, y: 330, z: 210, s: 1.0 },
  { kind: "fly", x: 860, y: 300, z: 230, s: 0.9, c: PU.orange, c2: PU.yellow },
  { kind: "bee", x: 880, y: 640, z: 200, s: 0.85 },
  { kind: "fly", x: 190, y: 700, z: 225, s: 0.75, c: "#8e6bd1", c2: "#f2a7c8" },
  { kind: "bee", x: 560, y: 220, z: 240, s: 0.7 },
  { kind: "fly", x: 680, y: 830, z: 250, s: 0.65, c: PU.turq, c2: PU.cyan },
];

const Badge: React.FC<{ f: number; at: number; x: number; out: number; children: React.ReactNode }> = ({ f, at, x, out, children }) => {
  if (f < at || f > out + 8) return null;
  const k = springish(f - at, 220, 13);
  const o = interpolate(f, [out, out + 8], [1, 0], clamp);
  const slash = Math.min(1, springish(f - at - 9, 300, 18));
  return (
    <div style={{ position: "absolute", left: x - 150, top: 170, width: 300, height: 300, transform: `scale(${k * o}) rotate(${(1 - k) * -20}deg)` }}>
      <svg viewBox="-150 -150 300 300" width={300} height={300} style={{ overflow: "visible" }}>
        <circle r={120} fill="#06101a" opacity={0.35} transform="translate(8 12)" />
        <circle r={120} fill={PU.card} />
        <circle r={104} fill="#e9f4e4" />
        {children}
        {f > at + 9 ? (
          <g transform="rotate(-40)">
            <rect x={-130} y={-16} width={260 * slash} height={32} rx={10} fill={PU.card} />
            <rect x={-126} y={-11} width={252 * slash} height={22} rx={8} fill={PU.red} />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cEvery = wcue(0, 2, "S1");
  const cGone = wcue(0, 7, "S1");
  const cOver = wcue(0, 8, "S1");
  const cBees = wcue(1, 0, "S1");
  const cFlies = wcue(1, 2, "S1");
  const cAnt = wcue(1, 4, "S1");
  const cAmazing = wcue(2, 0, "S1");
  const peel = cGone + 2;

  const open = Math.min(springish(f - 22, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const light = interpolate(f, [18, 40], [0, 1], clamp);
  const sh = f >= peel ? Math.exp(-(f - peel) / 7) * 12 : 0;
  const sx = (hash(f * 1.3) - 0.5) * sh, sy = (hash(f * 2.7) - 0.5) * sh;
  const zoom = interpolate(f, [20, peel, peel + 20, dur], [0.95, 1.05, 1.12, 1.18], clamp);
  const rot = f * 0.0016;
  const fb = Math.floor(f / 2) * 2;

  return (
    <AbsoluteFill style={{ background: PU.space }}>
      <AbsoluteFill style={{ opacity: light, background: "radial-gradient(ellipse at 50% 42%, #3d6a5a 0%, #1d3a3a 60%, #0b1a1e 100%)" }} />
      <AbsoluteFill style={{ opacity: interpolate(f, [16, 26], [0, 1], clamp) }}>
        <Book open={open} zoom={zoom} x={sx} y={sy + 100} top={330} backFill="#123040"
          back={<Stars n={50} t={f} w={1080} h={1100} />} floorFill="#3f7a52">
          <Card z={60} rise={springish(f - 34)} tf={`translateX(${-40 + f * 0.4}px)`}>
            <Cloud cx={240} cy={300} s={0.8} />
          </Card>
          <Card z={140} rise={springish(f - 26)}>
            <Earth cx={GX} cy={GY} r={GR} id="s1e" rot={rot} />
            <path d={`M${GX - 18},${GY + GR - 4} L${GX - 26},1100 L${GX + 26},1100 L${GX + 18},${GY + GR - 4} Z`} fill={PU.card} />
          </Card>
          {/* meadow at the foot of the Earth, full of flowers */}
          <Card z={270} rise={springish(f - 32)}>
            <path d="M40,1100 V1000 C200,950 380,970 540,990 C700,960 880,950 1040,990 V1100 Z" fill={PU.leaf} {...edge} />
            {[[120, PU.coralP, 150], [250, PU.yellow, 120], [380, "#8e6bd1", 160], [700, PU.orange, 140], [840, PU.coralP, 120], [960, PU.yellow, 150]].map(([x, c, h], i) => (
              <Flower key={i} x={x as number} y={1060} h={h as number} s={0.75} color={c as string} center={i % 2 ? PU.orange : PU.yellow} sway={Math.sin(f * 0.06 + i) * 12} />
            ))}
          </Card>
          {/* ants marching along the meadow */}
          <Card z={285} rise={springish(f - 36)} origin={`540px 1050px`} opacity={1 - interpolate(f, [peel + 6, peel + 14], [0, 1], clamp)}
            tf={`translateY(${interpolate(f, [peel + 6, peel + 14], [0, 120], clamp)}px)`}>
            {[0, 1, 2, 3, 4].map((i) => <Ant key={i} x={(200 + i * 90 + fb * 1.2) % 1000} y={1070} s={0.5} step={fb * 0.6 + i} />)}
          </Card>
          {BUGS.map((b, i) => {
            const k = interpolate(f, [peel + i * 2, peel + i * 2 + 16], [0, 1], { ...clamp, easing: (t) => t * t });
            const a = hash(i * 7) * Math.PI * 2;
            const bx = b.x + Math.sin(fb * 0.07 + i * 2) * 30;
            const by = b.y + Math.cos(fb * 0.09 + i) * 20;
            return (
              <Card key={i} z={b.z} rise={springish(f - 30 - i * 3)} origin={`${b.x}px ${b.y}px`} opacity={1 - interpolate(k, [0.6, 1], [0, 1], clamp)}
                tf={`translate3d(${Math.cos(a) * 700 * k}px, ${-500 * k}px, ${300 * k}px) rotate3d(1, 0.4, 0.2, ${-200 * k}deg)`}>
                {b.kind === "bee" ? <Bee x={bx} y={by} s={b.s * 1.4} flap={f * 1.3 + i} flip={i % 2 === 1} /> :
                  <Butterfly x={bx} y={by} s={b.s * 1.3} flap={f * 0.35 + i} color={b.c} color2={b.c2} rot={Math.sin(f * 0.05 + i) * 12} />}
              </Card>
            );
          })}
        </Book>
      </AbsoluteFill>

      <PopLine f={f} inAt={2} outAt={cEvery - 6} y={900} size={205} fill={PU.yellow} text="WHAT IF..." tilt={-3} />
      <PopLine f={f} inAt={cEvery} outAt={cBees - 6} y={300} size={140} fill={PU.yellow} text="ALL INSECTS" />
      <PopLine f={f} inAt={cGone - 2} outAt={cBees - 4} y={420} size={108} fill={PU.card} edgeColor={PU.ink} text="DISAPPEARED" />
      <PopLine f={f} inAt={cOver} outAt={cBees - 2} y={535} size={100} fill={PU.cyan} text="FROM EARTH?" />

      <Badge f={f} at={cBees} x={200} out={cAmazing - 6}><Bee x={0} y={4} s={1.6} flap={f * 1.3} /></Badge>
      <Badge f={f} at={cFlies} x={540} out={cAmazing - 4}><Butterfly x={0} y={0} s={1.0} flap={f * 0.3} /></Badge>
      <Badge f={f} at={cAnt} x={880} out={cAmazing - 2}><Ant x={0} y={20} s={1.6} step={f * 0.5} /></Badge>

      {/* "Sounds amazing, right?" — paper confetti and a wobbling title */}
      {f >= cAmazing ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: 26 }, (_, i) => {
            const t = f - cAmazing;
            const x = 540 + (hash(i) - 0.5) * 900 * Math.min(1, t / 14);
            const y = 380 - 220 * Math.min(1, t / 10) + t * t * 0.18 * (0.6 + hash(i * 3));
            const c = [PU.yellow, PU.coralP, PU.cyan, PU.orange, PU.leafL][i % 5];
            return <rect key={i} x={x} y={y} width={22} height={12} fill={c} stroke={PU.card} strokeWidth={3} transform={`rotate(${t * 9 + i * 40} ${x + 11} ${y + 6})`} />;
          })}
        </svg>
      ) : null}
      <PopLine f={f} inAt={cAmazing + 4} outAt={dur - 8} y={380} size={150} fill={PU.yellow} text="AMAZING?" tilt={Math.sin(f * 0.25) * 3} />
    </AbsoluteFill>
  );
};
