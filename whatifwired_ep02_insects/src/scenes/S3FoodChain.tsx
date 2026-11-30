import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, springish } from "../popup/kit";
import { Ant, Bat, Bee, Bird, Butterfly, Frog, Hedgehog, Question, Tree } from "../popup/shapes";
import { wcue } from "../timing";

// The food chain as a pop-up pyramid: insects at the base, then frogs and small birds,
// then bats and hedgehogs, then a bird of prey. The base peels away and the rest falls.
const TIERS = [
  { y: 980, w: 960, h: 200, c: PU.yellow, label: "INSECTS" },
  { y: 780, w: 760, h: 200, c: PU.leafL, label: "" },
  { y: 580, w: 560, h: 200, c: PU.orange, label: "" },
  { y: 380, w: 360, h: 200, c: PU.red, label: "" },
];

export const S3FoodChain: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const fb = Math.floor(f / 2) * 2;
  const cWorst = wcue(6, 5, "S3");
  const swap = 20;
  const hit = cWorst + 3;
  const forest = 1 - interpolate(f, [swap - 6, swap], [0, 1], clamp);
  const pyr = springish(f - swap, 160, 14);
  const open = interpolate(f, [dur - 6, dur], [1, 0], clamp);
  const sh = f >= hit ? Math.exp(-(f - hit) / 6) * 20 : 0;
  const sx = (hash(f * 1.9) - 0.5) * sh, sy = (hash(f * 2.3) - 0.5) * sh;
  const flash = f >= hit ? Math.exp(-(f - hit) / 4) * 0.3 : 0;
  // tiers fall after the base goes
  const fall = (i: number) => interpolate(f, [hit + 2 + i * 5, hit + 16 + i * 5], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });

  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #3a4a3a 0%, #1a1f1c 60%, #0a0c0c 100%)" }}>
      {f < swap ? (
        <Book open={Math.min(open, forest)} zoom={interpolate(f, [0, swap], [1.1, 1.5], clamp)} y={-40} top={150} backFill="#e6c79a"
          floorFill="#4a6a3a"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill="#e8b98a" /><path d="M58,1100 V760 C220,700 380,740 540,760 C700,720 860,700 1022,740 V1100 Z" fill="#5a7a4a" /></g>}>
          <Card z={60}>{[180, 420, 700, 920].map((x, i) => <Tree key={i} x={x} y={1080} s={1.1} seed={i + 2} />)}</Card>
          <Card z={170}>
            <Bird x={interpolate(f, [0, swap], [900, 380])} y={380} s={1.1} flap={fb * 0.5} flip look={Math.sin(f * 0.4) * 20} />
            <Question x={interpolate(f, [0, swap], [900, 380]) + 20} y={260} s={Math.min(1, springish(f - 6))} />
          </Card>
          <Card z={250}>
            <Frog x={560} y={1060} s={1.8} tongue={interpolate(f, [8, 13, 18], [0, 1, 0], clamp)} sad={f > 16 ? 1 : 0} />
            <Question x={640} y={860} s={Math.min(1, springish(f - 16))} />
          </Card>
        </Book>
      ) : (
        <Book open={Math.min(open, pyr)} zoom={interpolate(f, [swap, dur], [1.12, 1.22])} x={sx} y={sy + 110} top={330} backFill="#16404f">
          <Card z={92} rise={springish(f - swap)}>
            <path d="M90,1100 L130,980 L950,980 L990,1100 Z" fill="#8a5a36" {...edge} />
            <path d="M150,1010 H930" stroke="#6b4428" strokeWidth={6} strokeDasharray="18 12" />
          </Card>
          {TIERS.map((t, i) => {
            const base = i === 0;
            const k = base ? interpolate(f, [hit - 2, hit + 12], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) }) : fall(i);
            const tf = base
              ? `translate3d(${-900 * k}px, ${200 * k}px, ${200 * k}px) rotate3d(0.2, 1, 0.1, ${-120 * k}deg)`
              : `translateY(${(1100 - t.y) * k * 1.1}px) rotate(${(i % 2 ? 1 : -1) * 22 * k}deg)`;
            return (
              <Card key={i} z={100 + i * 30} rise={springish(f - swap - i * 3)} origin={`540px ${t.y}px`} tf={tf} opacity={base ? 1 - interpolate(k, [0.7, 1], [0, 1], clamp) : 1}>
                <path d={`M${540 - t.w / 2},${t.y} L${540 + t.w / 2},${t.y} L${540 + t.w / 2 - 50},${t.y - t.h} L${540 - t.w / 2 + 50},${t.y - t.h} Z`} fill={t.c} {...edge} />
                {i === 0 ? (<>
                  <Bee x={260} y={t.y - 100} s={1.25} flap={f} />
                  <Ant x={450} y={t.y - 50} s={1.1} step={f * 0.5} />
                  <Butterfly x={640} y={t.y - 105} s={0.85} flap={f * 0.3} />
                  <Bee x={830} y={t.y - 100} s={1.15} flap={f + 1} flip />
                </>) : null}
                {i === 1 ? (<>
                  <Frog x={380} y={t.y - 25} s={1.15} />
                  <Bird x={700} y={t.y - 95} s={1.0} color="#e0a43a" />
                </>) : null}
                {i === 2 ? (<>
                  <Bat x={430} y={t.y - 105} s={1.0} flap={f * 0.4} />
                  <Hedgehog x={670} y={t.y - 40} s={1.0} />
                </>) : null}
                {i === 3 ? <Bird x={540} y={t.y - 100} s={1.25} color="#8a5a36" /> : null}
              </Card>
            );
          })}
        </Book>
      )}
      <AbsoluteFill style={{ background: PU.red, opacity: flash, mixBlendMode: "screen" }} />
      <PopLine f={f} inAt={swap + 2} outAt={dur - 8} y={290} size={104} fill={PU.card} edgeColor={PU.ink} text="AND THE FOOD CHAIN" tilt={-2} />
      <PopLine f={f} inAt={hit - 3} outAt={dur - 6} y={440} size={108} fill={PU.red} text="STARTS COLLAPSING!" tilt={-3}
        skew={f > hit + 6 ? Math.sin(f * 0.9) * 1.5 : 0} />
    </AbsoluteFill>
  );
};
