import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, springish } from "../popup/kit";
import { Badge, Beams, Cloud, Flower, Icon, Person, Sun } from "../popup/shapes";
import { wcue } from "../timing";

// A paper badge that pops in, then gets a red slash
const PopBadge: React.FC<{ f: number; at: number; x: number; out: number; kind: string }> = ({ f, at, x, out, kind }) => {
  if (f < at || f > out + 8) return null;
  const k = springish(f - at, 220, 13) * interpolate(f, [out, out + 8], [1, 0], clamp);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g transform={`translate(${x} 330) scale(${k}) rotate(${(1 - Math.min(1, k)) * -20})`}>
        <circle r={124} fill="#06101a" opacity={0.35} transform="translate(8 12)" />
        <Badge x={0} y={0} slash={f > at + 9 ? Math.min(1, springish(f - at - 9, 300, 18)) : 0}><Icon kind={kind} s={1.2} /></Badge>
      </g>
    </svg>
  );
};

export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cCould = wcue(0, 2, "S1");
  const cSun = wcue(0, 8, "S1");
  const cPlants = wcue(0, 10, "S1");
  const cNo = wcue(1, 0, "S1");
  const cGroc = wcue(1, 2, "S1");
  const cBreak = wcue(1, 4, "S1");

  const open = Math.min(springish(f - 22, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const light = interpolate(f, [18, 40], [0, 1], clamp);
  const beams = interpolate(f, [cCould + 6, cCould + 20], [0, 1], clamp);
  const leaves = Math.min(1.05, springish(f - cSun + 2, 120, 10));
  const green = interpolate(f, [cSun, cPlants], [0, 1], clamp);
  const glow = interpolate(f, [cPlants - 10, cPlants + 10], [0, 1], clamp) * (0.75 + 0.25 * Math.sin(f * 0.2));
  const zoom = interpolate(f, [20, cSun, cPlants + 10, dur], [0.98, 1.12, 1.2, 1.12], clamp);
  const camY = interpolate(f, [20, cSun, cPlants + 10, dur], [100, 40, 0, 60], clamp);
  const pose = { aL: interpolate(f, [cPlants - 6, cPlants + 6], [12, 150], clamp), aR: interpolate(f, [cPlants - 6, cPlants + 6], [12, 150], clamp) };

  return (
    <AbsoluteFill style={{ background: PU.space }}>
      <AbsoluteFill style={{ opacity: light, background: "radial-gradient(ellipse at 50% 42%, #3f6f6a 0%, #1d3a40 60%, #0b1a22 100%)" }} />
      <AbsoluteFill style={{ opacity: interpolate(f, [16, 26], [0, 1], clamp) }}>
        <Book open={open} zoom={zoom} y={camY} top={330} backFill="#9fd8f0" floorFill="#5f9a4a"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#a8dcf2" />
            <rect x={0} y={0} width={1080} height={300} fill="#ffe9a8" opacity={0.35} />
            <path d="M58,1100 V820 C220,770 380,800 540,820 C700,790 860,770 1022,800 V1100 Z" fill="#86c98a" />
          </g>}>
          <Card z={20} rise={springish(f - 26)}>
            <Sun cx={850} cy={250} r={100} spin={f * 0.006} />
          </Card>
          <Card z={50} rise={springish(f - 30)} tf={`translateX(${-30 + f * 0.4}px)`}>
            <Cloud cx={230} cy={260} s={0.8} />
          </Card>
          <Card z={120} shadow={false} opacity={beams}>
            <Beams sx={850} sy={250} tx={560} ty={900} n={6} spread={300} t={f} />
          </Card>
          <Card z={200} rise={springish(f - 30)}>
            <Person x={540} y={1060} s={1.4} green={green} leaves={leaves} glow={glow} pose={pose} smile={1} />
            {glow > 0.1 ? Array.from({ length: 8 }, (_, i) => {
              const a = i * 0.8 + f * 0.05;
              const r = 260 + 30 * Math.sin(f * 0.1 + i);
              const sp = 0.5 + 0.5 * Math.sin(f * 0.3 + i * 2);
              return <g key={i} transform={`translate(${540 + Math.cos(a) * r} ${780 + Math.sin(a) * r * 0.9})`} opacity={glow * sp}><Icon kind="spark" s={0.7 + 0.4 * sp} /></g>;
            }) : null}
          </Card>
          <Card z={280} rise={springish(f - 34)}>
            <path d="M40,1100 V1040 C240,1020 420,1030 540,1040 C700,1022 880,1016 1040,1040 V1100 Z" fill={PU.leaf} {...edge} />
            {[[110, PU.coralP], [230, PU.yellow], [860, "#8e6bd1"], [980, PU.orange]].map(([x, c], i) => (
              <Flower key={i} x={x as number} y={1070} h={110 + (i % 2) * 30} s={0.65} color={c as string} sway={Math.sin(f * 0.06 + i) * 10} />
            ))}
          </Card>
        </Book>
      </AbsoluteFill>

      <PopLine f={f} inAt={2} outAt={cCould - 6} y={900} size={205} fill={PU.yellow} text="WHAT IF..." tilt={-3} />
      <PopLine f={f} inAt={cCould} outAt={cNo - 6} y={290} size={116} fill={PU.card} edgeColor={PU.ink} text="WHAT IF HUMANS" />
      <PopLine f={f} inAt={cSun} outAt={cNo - 4} y={420} size={84} fill={PU.leafL} text="COULD PHOTOSYNTHESIZE?" />
      <PopBadge f={f} at={cNo} x={200} out={dur - 12} kind="pan" />
      <PopBadge f={f} at={cGroc} x={540} out={dur - 10} kind="cart" />
      <PopBadge f={f} at={cBreak} x={880} out={dur - 8} kind="breakfast" />
      {/* a pinch of floating paper motes for depth */}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: light * 0.6 }}>
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={(hash(i) * 1080 + f * (0.5 + hash(i + 3))) % 1080} cy={300 + hash(i * 7) * 1200 - f * 0.4} r={4 + hash(i * 5) * 5} fill={PU.card} opacity={0.4} />)}
      </svg>
    </AbsoluteFill>
  );
};
