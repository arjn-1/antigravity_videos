import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, hash, springish } from "../popup/kit";
import { Stars, WorldGlobe } from "../popup/shapes";
import { wcue } from "../timing";

const STRIP_COLORS = [PU.red, PU.orange, "#8e6bd1", PU.yellow, PU.leaf, PU.turq, PU.coralP];

export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S1");
  const cEvery = c(0, 2), cMerged = c(0, 6), cOne = c(0, 8), cNo = c(1, 0), cSep = c(1, 3), cJust = c(1, 5), cWorld = c(1, 7);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };

  const open = Math.min(springish(f - 14, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const borders = 1 - interpolate(f, [cNo + 2, cNo + 22], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const unify = interpolate(f, [cSep, cJust + 6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const glow = interpolate(f, [cWorld - 4, cWorld + 8], [0, 1], clamp) * (0.8 + 0.2 * Math.sin(f * 0.25));
  const hit = cWorld;
  const sh = f >= hit ? Math.exp(-(f - hit) / 7) * 14 : 0;
  const zoom = interpolate(f, [14, cNo, cWorld, dur], [0.98, 1.05, 1.22, 1.26], io);
  const camY = interpolate(f, [14, cNo - 8, cNo + 4, dur], [170, 170, 60, 40], io);
  const rot = 0.05 + f * 0.0018;
  const flash = f >= hit ? Math.exp(-(f - hit) / 5) * 0.4 : 0;

  return (
    <AbsoluteFill style={{ background: PU.space }}>
      <AbsoluteFill style={{ opacity: interpolate(f, [12, 30], [0, 1], clamp), background: `radial-gradient(ellipse at 50% 48%, ${glow > 0.3 ? "#3a4a3a" : "#1f2f4a"} 0%, #0b1424 60%, #04060c 100%)` }} />
      <AbsoluteFill style={{ opacity: interpolate(f, [12, 22], [0, 1], clamp) }}>
        <Book open={open} zoom={zoom} x={(hash(f) - 0.5) * sh} y={camY + (hash(f * 2) - 0.5) * sh} top={330} backFill="#0b1424"
          back={<Stars n={70} t={f} w={1080} h={1100} />} floorFill="#1a2a3a">
          <Card z={140} rise={springish(f - 18)}>
            <WorldGlobe cx={540} cy={560} r={300} id="s1g" rot={rot} borders={borders} unify={unify} glow={glow} t={f} />
            <path d="M522,858 L514,1100 L566,1100 L558,858 Z" fill={PU.card} />
          </Card>
          {/* the border strips themselves, peeled off and flying out of the book */}
          <Card z={220} shadow>
            {f > cNo ? Array.from({ length: 12 }, (_, i) => {
              const p = interpolate(f, [cNo + 2 + i * 1.5, cNo + 30 + i * 1.5], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
              if (p <= 0 || p >= 1) return null;
              const a = (i / 12) * Math.PI * 2 + 0.3;
              const x = 540 + Math.cos(a) * (120 + p * 600), y = 560 + Math.sin(a) * (80 + p * 520) - p * 120;
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(${p * 540 * (i % 2 ? 1 : -1)})`} opacity={1 - p * 0.6}>
                  <rect x={-60} y={-9} width={120} height={18} rx={4} fill={PU.card} />
                  <rect x={-56} y={-4} width={112} height={8} fill={STRIP_COLORS[i % STRIP_COLORS.length]} />
                  <path d="M-50,0 H50" stroke={PU.redD} strokeWidth={4} strokeDasharray="10 7" />
                </g>
              );
            }) : null}
          </Card>
        </Book>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#fff6c8", opacity: flash, mixBlendMode: "screen" }} />
      <PopLine f={f} inAt={2} outAt={cEvery - 6} y={900} size={205} fill={PU.yellow} text="WHAT IF..." tilt={-3} />
      <PopLine f={f} inAt={cEvery} outAt={cNo - 6} y={250} size={74} fill={PU.card} edgeColor={PU.ink} text="WHAT IF THE ENTIRE WORLD" />
      <PopLine f={f} inAt={cMerged} outAt={cNo - 4} y={370} size={106} fill={PU.yellow} text="BECAME ONE" />
      <PopLine f={f} inAt={cOne} outAt={cNo - 2} y={500} size={106} fill={PU.cyan} text="GIANT COUNTRY?" tilt={-2} />
    </AbsoluteFill>
  );
};
