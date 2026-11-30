import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, springish } from "../popup/kit";
import { Bar, Beams, Building, Person, Sun, Tree } from "../popup/shapes";
import { wcue } from "../timing";

export const S3City: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S3");
  const cBut = c(5, 0), cProblem = c(5, 3), cHuman = c(6, 0), cFar = c(6, 3), cSkin = c(6, 6), cReal = c(6, 9);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const hit = cProblem;
  const barsAt = cHuman - 6;
  const sh = f >= hit ? Math.exp(-(f - hit) / 7) * 20 : 0;
  const sx = (hash(f * 1.9) - 0.5) * sh, sy = (hash(f * 2.3) - 0.5) * sh;
  const flash = f >= hit ? Math.exp(-(f - hit) / 4) * 0.35 : 0;

  const headline = (
    <>
      <AbsoluteFill style={{ background: PU.red, opacity: flash, mixBlendMode: "screen" }} />
      <PopLine f={f} inAt={cBut} outAt={cFar - 8} y={290} size={118} fill={PU.card} edgeColor={PU.ink} text="BUT THERE'S A" tilt={-2} />
      <PopLine f={f} inAt={hit - 3} outAt={cFar - 6} y={440} size={132} fill={PU.red} text="HUGE PROBLEM!" tilt={-3}
        skew={f > hit + 4 ? Math.sin(f * 0.9) * 1.5 : 0} />
    </>
  );

  // ---- part A: the sunbathing city ----
  if (f < barsAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [barsAt - 7, barsAt], [0, 1], clamp));
    const dark = interpolate(f, [hit - 4, hit + 6], [0, 1], clamp);
    const tilt = interpolate(f, [hit, hit + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const camX = interpolate(f, [0, cBut], [170, -150], io);
    const zoom = interpolate(f, [0, cBut, hit, barsAt], [1.3, 1.25, 1.1, 1.05], io);
    const fb = Math.floor(f / 2) * 2;
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${dark > 0.5 ? "#3a2230" : "#4f7a8a"} 0%, #101a24 75%)` }}>
        <Book open={open} zoom={zoom} x={camX * (1 - dark) + sx} y={(dark > 0 ? 140 : -60) + sy} top={dark > 0 ? 330 : 150} backFill="#a8dcf2" floorFill="#7a8a8a"
          back={<g><rect x={0} y={0} width={1080} height={1100} fill={dark > 0.5 ? "#7a8aa0" : "#a8dcf2"} /></g>}>
          <Card z={15}><Sun cx={860} cy={220} r={90} spin={f * 0.008} /></Card>
          <Card z={30} rise={springish(f + 2)} tf={`rotateZ(${tilt * -4}deg)`}>
            <Building x={70} w={160} h={560} color="#7a9ab8" seed={1} />
            <Building x={250} w={200} h={720} color="#9a86b8" seed={2} />
            <Building x={630} w={190} h={640} color="#6f9a9a" seed={3} />
            <Building x={840} w={170} h={520} color="#b8907a" seed={4} />
          </Card>
          {/* someone on a rooftop, stretched out like a solar panel */}
          <Card z={45} rise={springish(f)}>
            <Building x={430} w={200} h={420} color="#c9a86a" seed={9} lit={0.3} />
            <rect x={420} y={672} width={220} height={14} fill="#8a6a4a" stroke={PU.card} strokeWidth={4} />
            <g transform="translate(635 672) rotate(-90)"><Person x={0} y={0} s={0.6} green={1} leaves={1} glow={0.6} pose={{ aL: 170, aR: 170 }} /></g>
          </Card>
          <Card z={80} shadow={false}><Beams sx={860} sy={220} tx={480} ty={760} n={6} spread={600} t={f} k={1 - dark * 0.7} /></Card>
          {/* empty restaurant and market */}
          <Card z={110} rise={springish(f - 2)} tf={`rotateZ(${tilt * 3}deg)`}>
            <Building x={90} w={300} h={330} color="#e8d2a0" sign="CAFE" signColor={PU.red} seed={5} lit={0.1} />
            <Building x={690} w={300} h={330} color="#d2e0b8" sign="MARKET" signColor={PU.leafD} seed={6} lit={0.1} />
            <g transform="translate(240 1060)"><rect x={-60} y={-60} width={120} height={14} fill="#6b4428" /><path d="M-50,-46 v46 M50,-46 v46" stroke="#6b4428" strokeWidth={8} /></g>
            <g transform="translate(840 1040)"><rect x={-40} y={-90} width={80} height={44} rx={8} fill={PU.card} stroke={PU.ink} strokeWidth={4} /><text y={-60} textAnchor="middle" fontFamily="Lilita One" fontSize={24} fill={PU.red}>EMPTY</text></g>
          </Card>
          {/* the park: people soaking up sunlight */}
          <Card z={170} rise={springish(f - 4)}>
            <path d="M380,1100 C400,1020 680,1020 700,1100 Z" fill={PU.leafL} {...edge} />
            <Tree x={420} y={1080} s={0.6} seed={3} />
            {[[470, 0.38], [620, 0.38]].map(([x, s], i) => (
              <g key={i} transform={`translate(${x} 1060) rotate(-90)`}><Person x={0} y={0} s={s} green={1} leaves={1} pose={{ aL: 170, aR: 170 }} /></g>
            ))}
          </Card>
          <Card z={230} rise={springish(f - 6)}>
            <Person x={300} y={1090} s={0.62} green={1} leaves={1} pose={{ aL: 150 + Math.sin(fb * 0.1) * 8, aR: 150 }} />
            <Person x={790} y={1090} s={0.58} green={1} leaves={1} shirt="#3f8ec9" pose={{ aL: 140, aR: 160 }} />
          </Card>
        </Book>
        {headline}
      </AbsoluteFill>
    );
  }

  // ---- part B: what the body needs vs. what skin could make ----
  const g = f - barsAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const need = interpolate(f, [cFar - 4, cFar + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const skin = Math.min(1, springish(f - cSkin, 160, 10));
  const worry = f > cReal ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2a3a52 0%, #0b1020 75%)" }}>
      <Book open={open} zoom={1.08} x={sx} y={130 + sy} top={330} backFill="#1f3a52" floorFill="#2a4a5a">
        <Card z={60} shadow={false}>
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M100,${1000 - i * 140} H980`} stroke={PU.card} strokeWidth={3} strokeDasharray="10 12" opacity={0.25} />)}
        </Card>
        <Card z={150} rise={springish(g + 2)}>
          <Person x={280} y={1080} s={1.35} green={1} leaves={1} smile={worry ? -0.8 : 0.4} pose={{ aL: 12, aR: worry ? 40 : 12, bR: worry ? 110 : 0 }} />
        </Card>
        <Card z={200} rise={springish(g - 2)}>
          <Bar x={640} y={960} h={700} color={PU.red} label="NEEDED" k={need} />
          <Bar x={870} y={960} h={700} color={PU.leafL} label="SKIN" k={0.12 * skin} />
          {f > cReal ? <text x={870} y={760} textAnchor="middle" fontFamily="Lilita One" fontSize={110} fill={PU.yellow} stroke={PU.ink} strokeWidth={10} paintOrder="stroke" transform={`rotate(${Math.sin(f * 0.3) * 6} 860 820)`}>?</text> : null}
        </Card>
      </Book>
      {headline}
    </AbsoluteFill>
  );
};
