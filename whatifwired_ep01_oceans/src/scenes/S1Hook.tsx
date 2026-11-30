import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, hash, springish } from "../popup/kit";
import { Cloud, GlobeLand, GlobeOcean, GlobeSeabed, Stars } from "../popup/shapes";
import { cue, wcue } from "../timing";

const GX = 540, GY = 560, GR = 300;

export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cAll = cue(0, 1, "S1");
  const cSudden = cue(0, 2, "S1");
  const cEarth = cue(0, 3, "S1");
  const cNotT = cue(1, 0, "S1");
  const cNotG = cue(1, 1, "S1");
  const cNow = wcue(2, 1, "S1");
  const peel = cNow - 2;

  const openIn = springish(f - 22, 150, 14);
  const openOut = interpolate(f, [dur - 7, dur], [1, 0], clamp);
  const open = Math.min(openIn, openOut);
  const light = interpolate(f, [20, 44], [0, 1], clamp);

  // shake on "RIGHT NOW"
  const sh = f >= cNow ? Math.exp(-(f - cNow) / 6) * 16 : 0;
  const sx = (hash(f * 1.3) - 0.5) * sh;
  const sy = (hash(f * 2.7) - 0.5) * sh;
  const zoom = interpolate(f, [20, peel, peel + 16, dur], [0.95, 1.02, 1.12, 1.15], clamp);
  const rot = f * 0.0016;

  return (
    <AbsoluteFill style={{ background: PU.space, overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: light, background: "radial-gradient(ellipse at 50% 42%, #3f5f78 0%, #20354a 60%, #0d1a28 100%)" }} />
      <AbsoluteFill style={{ opacity: interpolate(f, [16, 26], [0, 1], clamp) }}>
      <Book open={open} zoom={zoom} x={sx} y={sy + 100} top={330} backFill="#0f2233"
        back={<g><Stars n={60} t={f} w={1080} h={1100} /></g>}>
        {/* far cloud */}
        <Card z={60} rise={springish(f - 36)} tf={`translateX(${-60 + f * 0.5}px)`}>
          <Cloud cx={250} cy={330} s={0.9} />
        </Card>
        {/* the bare ocean floor (always underneath) */}
        <Card z={140} rise={springish(f - 26)}>
          <GlobeSeabed cx={GX} cy={GY} r={GR} id="s1g" rot={rot} dry={0} />
          <path d={`M${GX - 18},${GY + GR - 4} L${GX - 26},1100 L${GX + 26},1100 L${GX + 18},${GY + GR - 4} Z`} fill={PU.card} />
        </Card>
        {/* four paper pieces of ocean that peel away */}
        {[0, 1, 2, 3].map((p) => {
          const k = interpolate(f, [peel + p * 3, peel + p * 3 + 18], [0, 1], { ...clamp, easing: (t) => t * t });
          const a = (p * Math.PI) / 2 - Math.PI / 4;
          const dx = Math.cos(a) * 900 * k, dy = Math.sin(a) * 700 * k - 300 * k;
          return (
            <Card key={p} z={158 + p * 2} rise={springish(f - 26)} origin={`${GX}px ${GY}px`} opacity={1 - interpolate(k, [0.7, 1], [0, 1], clamp)}
              tf={`translate3d(${dx}px, ${dy}px, ${420 * k}px) rotate3d(${Math.sin(a)}, ${-Math.cos(a)}, 0.3, ${-160 * k}deg)`}>
              <GlobeOcean cx={GX} cy={GY} r={GR} id={`s1o${p}`} piece={p} t={f} />
            </Card>
          );
        })}
        <Card z={176} rise={springish(f - 28)}>
          <GlobeLand cx={GX} cy={GY} r={GR} id="s1l" rot={rot} />
        </Card>
        {/* near clouds */}
        <Card z={240} rise={springish(f - 42)} tf={`translateX(${40 - f * 0.7}px)`}>
          <Cloud cx={840} cy={420} s={0.85} />
        </Card>
        <Card z={270} rise={springish(f - 48)} tf={`translateX(${-20 + f * 0.4}px)`}>
          <Cloud cx={260} cy={830} s={0.7} />
        </Card>
      </Book>
      </AbsoluteFill>

      {/* lettering */}
      <PopLine f={f} inAt={2} outAt={cAll - 8} y={900} size={205} fill={PU.yellow} text="WHAT IF..." tilt={-3} />
      <PopLine f={f} inAt={cAll} outAt={cNotT - 6} y={300} size={132} fill={PU.cyan} text="ALL THE OCEANS" />
      <PopLine f={f} inAt={cSudden} outAt={cNotT - 4} y={420} size={92} fill={PU.card} edgeColor={PU.ink} text="SUDDENLY DISAPPEARED" />
      <PopLine f={f} inAt={cEarth} outAt={cNotT - 2} y={540} size={104} fill={PU.yellow} text="FROM EARTH?" />
      <PopLine f={f} inAt={cNotT} outAt={cNow - 6} y={330} size={96} fill={PU.card} edgeColor={PU.ink} text="NOT TOMORROW." tilt={-4} strikeAt={cNotT + 12} strikeW={700} />
      <PopLine f={f} inAt={cNotG} outAt={cNow - 4} y={470} size={96} fill={PU.card} edgeColor={PU.ink} text="NOT GRADUALLY." tilt={3} strikeAt={cNotG + 12} strikeW={740} />
      <PopLine f={f} inAt={cNow - 2} outAt={dur - 8} y={400} size={190} fill={PU.red} text="RIGHT NOW!" tilt={-5} />
    </AbsoluteFill>
  );
};
