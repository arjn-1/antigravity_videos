// S6 — WHERE WOULD YOU GO? (1:07–1:20). He stands between a burning desert (left) and a frozen mountain
// storm (right), walks forward toward the camera, then the camera pulls back to an aerial view of the two
// worlds meeting. Closing question, fictional-premise note, FictionalEngineer end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClimateDefs, Desert, Snowscape, Snow, Sand, Shield } from "../doc/climate";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.86} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". Real humans keep a core temperature near 37°C</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">and no body could survive every temperature.</text>
  </g>
);

export const S6Choice: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cBut = wcue(13, 0, "S6");
  const cWhich = wcue(14, 0, "S6");
  const end = wcue(14, 6, "S6") + 14;
  const walk = ramp(f, 0, cBut);
  const pull = eio(ramp(f, cBut - 6, cWhich + 30));
  const h = lerp(780, 980, walk) * lerp(1, 0.32, pull);
  const feetY = lerp(1700, 1220, pull);
  const z = lerp(1.06, 1.0, pull);
  const qK = pop(f - (cWhich - 4), 10);
  const endK = ease(ramp(f, end, end + 14));
  const r = 0.5 + 0.5 * Math.sin(f * 0.05);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ClimateDefs />
          <clipPath id="s6L"><path d={`M-2000,-2000 L${560 + 20 * r},-2000 L${500 - 20 * r},4000 L-2000,4000 Z`} /></clipPath>
          <clipPath id="s6R"><path d={`M${560 + 20 * r},-2000 L3000,-2000 L3000,4000 L${500 - 20 * r},4000 Z`} /></clipPath>
        </defs>
        <g transform={cam(z, 540, 960)}>
          <g transform={`translate(540 ${lerp(0, 300, pull)}) scale(${lerp(1, 0.62, pull)}) translate(-540 0)`}>
            <g clipPath="url(#s6L)"><Desert f={f} /><Sand f={f} n={50} /></g>
            <g clipPath="url(#s6R)"><Snowscape f={f} /><Snow f={f} storm={0.9} n={150} /></g>
          </g>
          {/* seam glow where the two worlds meet */}
          <path d={`M${560 + 20 * r},-200 L${500 - 20 * r},2200`} stroke="#fff6e0" strokeWidth={14} opacity={0.35} />
          <Shield x={530} y={feetY} h={h} f={f} k={0.5} />
          <Person {...CAST.thermo} x={530} y={feetY} h={h} walk={pull < 0.5 ? f * 0.28 : undefined} t={f} mood="neutral" />
        </g>
        <g opacity={1 - ease(ramp(f, cWhich - 20, cWhich - 6))} transform={`translate(540 270)`}>
          <text x={-250} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={6} paintOrder="stroke">FIRE</text>
          <text x={250} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={6} paintOrder="stroke">ICE</text>
        </g>
        {qK > 0 ? (
          <g transform={`translate(540 330) scale(${qK})`} opacity={1 - endK}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontSize={124} fill="#fff" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">WHERE WOULD</text>
            <text x={0} y={140} textAnchor="middle" fontFamily={SERIF} fontSize={124} fill="#ffd23f" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">YOU GO?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
