import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PaperText, PopLine, clamp, hash, springish } from "../popup/kit";
import { Brain, CAST, Person, Stars, WorldGlobe } from "../popup/shapes";
import { wcue } from "../timing";

// tiny people standing all around the paper Earth
const Ring: React.FC<{ cx: number; cy: number; r: number; rise: number }> = ({ cx, cy, r, rise }) => (
  <g>
    {Array.from({ length: 14 }, (_, i) => {
      const a = -180 + (i / 13) * 180 - 0;
      const k = Math.max(0, Math.min(1, rise * 14 - i * 0.6));
      if (k <= 0) return null;
      const rad = (a * Math.PI) / 180;
      const x = cx + Math.cos(rad) * (r + 4), y = cy + Math.sin(rad) * (r + 4);
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${a + 90}) scale(${k})`}>
          <Person x={0} y={0} s={0.17} {...CAST[i % CAST.length]} pose={{ aL: 20, aR: 20 }} />
        </g>
      );
    })}
  </g>
);

export const S1Question: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S1");
  const cHum = c(0, 2), cAvg = c(0, 3), cIQ = c(0, 4), cFell = c(0, 6), cBelow = c(0, 7), c60 = c(0, 8);
  const cTom = c(1, 0), cWorld = c(1, 2), cUnrec = c(1, 5);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };

  const open = Math.min(springish(f - 16, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const num = springish(f - cIQ, 240, 11) * interpolate(f, [cTom - 4, cTom + 6], [1, 0], clamp);
  const pulse = f >= cIQ ? 0.5 + 0.5 * Math.sin((f - cIQ) * 0.55) : 0;
  const pop60 = f >= c60 ? 1 + 0.25 * Math.exp(-(f - c60) / 5) : 1;
  const brainRise = springish(f - cTom);
  const glow = interpolate(f, [cWorld - 4, cUnrec], [1, 0.05], { ...clamp, easing: Easing.in(Easing.quad) });
  const flick = f > cUnrec - 2 && f < cUnrec + 26 ? (hash(Math.floor(f / 2) + 7) < 0.45 ? 1 : 0) : 0;
  const hit = cIQ;
  const sh = f >= hit ? Math.exp(-(f - hit) / 6) * 16 : 0;
  const flash = (f >= hit ? Math.exp(-(f - hit) / 4) * 0.5 : 0) + (f >= c60 ? Math.exp(-(f - c60) / 4) * 0.35 : 0);
  const zoom = interpolate(f, [16, c60, cTom + 10, dur], [0.98, 1.06, 1.1, 1.2], io);
  const camY = interpolate(f, [16, cTom, cTom + 14, dur], [120, 120, 70, 60], io);

  return (
    <AbsoluteFill style={{ background: "#04060c" }}>
      <AbsoluteFill style={{ opacity: interpolate(f, [14, 34], [0, 1], clamp), background: "radial-gradient(ellipse at 50% 50%, #1c2a48 0%, #0a1222 60%, #03050a 100%)" }} />
      <AbsoluteFill style={{ opacity: interpolate(f, [14, 24], [0, 1], clamp) }}>
        <Book open={open} zoom={zoom} x={(hash(f) - 0.5) * sh} y={camY + (hash(f * 3) - 0.5) * sh} top={330} backFill="#0a1222"
          back={<Stars n={70} t={f} w={1080} h={1100} />} floorFill="#162238">
          <Card z={120} rise={springish(f - 20)}>
            <g opacity={1 - flick * 0.75}>
              <WorldGlobe cx={540} cy={720} r={250} id="s1e" rot={0.12 + f * 0.0015} borders={0} unify={0.15} glow={0} t={f} />
            </g>
            <Ring cx={540} cy={720} r={250} rise={interpolate(f, [28, 70], [0, 1], clamp)} />
            <path d="M522,970 L514,1100 L566,1100 L558,990 Z" fill={PU.card} />
          </Card>
          {/* the giant glowing 60 */}
          {num > 0.01 ? (
            <Card z={200} rise={num}>
              <ellipse cx={540} cy={290} rx={330} ry={210} fill="#ff4a3d" opacity={0.12 + 0.18 * pulse} />
              <g transform={`translate(540 300) scale(${(0.6 + 0.4 * num) * pop60}) translate(-540 -300)`}>
                <PaperText x={540} y={430} size={400} fill={pulse > 0.5 ? "#ff6a4d" : "#ffd23f"} edgeW={40}>60</PaperText>
              </g>
            </Card>
          ) : null}
          {/* the paper brain whose network dims */}
          {f >= cTom - 2 ? (
            <Card z={210} rise={brainRise}>
              <Brain x={540} y={290} s={1.15} glow={glow} t={f} flicker={f > cWorld + 6 && f < cUnrec ? 0.35 : 0} />
            </Card>
          ) : null}
        </Book>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#000", opacity: flick * 0.35 }} />
      <AbsoluteFill style={{ background: "#ffe1c8", opacity: flash, mixBlendMode: "screen" }} />
      <PopLine f={f} inAt={2} outAt={cHum - 8} y={900} size={205} fill={PU.yellow} text="WHAT IF..." tilt={-3} />
      <PopLine f={f} inAt={cHum} outAt={cTom - 6} y={250} size={84} fill={PU.card} edgeColor={PU.ink} text="WHAT IF THE WORLD'S" />
      <PopLine f={f} inAt={cAvg} outAt={cTom - 4} y={370} size={118} fill={PU.cyan} text="AVERAGE IQ" />
      <PopLine f={f} inAt={cFell} outAt={cTom - 2} y={490} size={104} fill={PU.yellow} text="FELL BELOW 60?" tilt={-2} />
    </AbsoluteFill>
  );
};
