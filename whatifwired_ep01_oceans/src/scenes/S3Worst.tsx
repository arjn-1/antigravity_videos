import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, hash, springish } from "../popup/kit";
import { Cloud, GlobeLand, GlobeSeabed, Stars } from "../popup/shapes";
import { wcue } from "../timing";

export const S3Worst: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cThings = wcue(6, 3, "S3");
  const cScary = wcue(6, 6, "S3");
  const open = interpolate(f, [dur - 7, dur], [1, 0], clamp);
  // camera pulls back from the dry seabed to show the whole planet
  const zoom = interpolate(f, [0, 30], [3.2, 1.0], { ...clamp, easing: Easing.out(Easing.cubic) }) + f * 0.0012;
  const yOff = interpolate(f, [0, 30], [-520, 100], { ...clamp, easing: Easing.out(Easing.cubic) });
  const hit = cThings + 2;
  const sh = f >= hit ? Math.exp(-(f - hit) / 6) * 22 : 0;
  const sx = (hash(f * 1.9) - 0.5) * sh, sy = (hash(f * 2.3) - 0.5) * sh;
  const flash = f >= hit ? Math.exp(-(f - hit) / 4) * 0.35 : 0;
  const rot = 0.3 + f * 0.002;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #5a2a22 0%, #2a1416 55%, #0b0a12 100%)", overflow: "hidden" }}>
      <Book open={open} zoom={zoom} x={sx} y={yOff + sy} top={330} backFill="#120f1c"
        back={<Stars n={60} t={f} w={1080} h={1100} />}>
        <Card z={60} tf={`translateX(${f * 0.6}px)`}>
          <Cloud cx={220} cy={360} s={0.55} fill="#cdbfae" shade="#a8998a" />
        </Card>
        <Card z={140}>
          <GlobeSeabed cx={540} cy={560} r={300} id="s3g" rot={rot} dry={1} />
          <path d="M522,856 L514,1100 L566,1100 L558,856 Z" fill={PU.card} />
        </Card>
        <Card z={176}>
          <GlobeLand cx={540} cy={560} r={300} id="s3l" rot={rot} dry={0.35} />
        </Card>
        <Card z={240} tf={`translateX(${-f * 0.5}px)`}>
          <Cloud cx={850} cy={760} s={0.5} fill="#cdbfae" shade="#a8998a" />
        </Card>
      </Book>
      <AbsoluteFill style={{ background: PU.orange, opacity: flash, mixBlendMode: "screen" }} />
      <PopLine f={f} inAt={cThings - 12} outAt={dur - 9} y={290} size={118} fill={PU.card} edgeColor={PU.ink} text="BUT THAT'S NOT" tilt={-2} />
      <PopLine f={f} inAt={hit - 4} outAt={dur - 7} y={460} size={124} fill={PU.red} text="THE WORST PART!" tilt={-3}
        skew={f > cScary ? Math.sin(f * 0.9) * 1.5 : 0} />
    </AbsoluteFill>
  );
};
