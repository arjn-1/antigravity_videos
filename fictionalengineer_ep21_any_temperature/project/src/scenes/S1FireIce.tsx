// S1 — FIRE OR ICE? (0:00–0:09). Split screen: the same man in a scorching desert (left) and a blizzard
// (right). The halves merge into one shot: he walks out of the storm and straight into the desert as the
// outside reading swings −45 → +55 °C and his body stays at 37.0 °C. Push-in to his face.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClimateDefs, Desert, Snowscape, Snow, Sand, TempGauge, Shield } from "../doc/climate";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

export const S1FireIce: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cImagine = wcue(1, 0, "S1");
  const cThen = wcue(1, 6, "S1");
  const split = 1 - ease(ramp(f, cImagine - 10, cImagine + 14));      // 1 = split screen
  const wipe = eio(ramp(f, cThen - 6, cThen + 40));                     // snow → desert
  const walking = f > cImagine - 10;
  const push = eio(ramp(f, dur - 50, dur));
  const outside = f < cImagine ? (Math.floor(f / 20) % 2 ? 55 : -45) : lerp(-45, 55, wipe);
  const h = lerp(760, 860, ramp(f, cImagine, dur));
  const z = lerp(1.0, 1.04, f / dur) + push * 1.7;
  const fy = lerp(960, 1700 - h * 0.885, push);
  const wipeX = lerp(1180, -100, wipe);
  const hookK = pop(f - 3, 10), hookOut = 1 - ease(ramp(f, cImagine - 8, cImagine + 6));
  const man = (x: number, y: number, hh: number, w?: number) => <Person {...CAST.thermo} x={x} y={y} h={hh} walk={w} t={f} mood="neutral" />;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ClimateDefs />
          <clipPath id="s1L"><rect x={0} y={0} width={540 + 540 * (1 - split) * 0} height={1920} /></clipPath>
          <clipPath id="s1R"><rect x={540 * split} y={0} width={1080} height={1920} /></clipPath>
          <clipPath id="s1W"><rect x={wipeX} y={-200} width={1600} height={2400} /></clipPath>
        </defs>
        <g transform={cam(z, 540, fy)}>
          {split > 0.02 ? (
            <g opacity={split}>
              <g clipPath="url(#s1L)"><Desert f={f} /><Sand f={f} n={40} />{man(270, 1640, 700)}</g>
            </g>
          ) : null}
          {/* the blizzard half grows into the full frame */}
          <g clipPath="url(#s1R)">
            <Snowscape f={f} />
            {split > 0.5 ? man(810, 1640, 700) : null}
          </g>
          {/* the desert sweeps in from the right as he keeps walking */}
          {wipe > 0 ? <g clipPath="url(#s1W)"><Desert f={f} /><Sand f={f} n={50} /></g> : null}
          {split <= 0.5 ? <g>
            <Shield x={540} y={1700} h={h} f={f} k={0.6} hot={wipe > 0.5} />
            {man(540, 1700, h, walking ? f * 0.28 : undefined)}
          </g> : null}
          {wipe < 0.9 ? <g clipPath={wipe > 0 ? undefined : undefined}><Snow f={f} storm={0.9} n={160} op={1 - wipe} /></g> : null}
        </g>
        {split > 0.02 ? <rect x={537} y={0} width={6} height={1920} fill="#fff" opacity={split} /> : null}
        {split > 0.3 ? <g opacity={split}>
          <text x={270} y={1260} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={44} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={6} paintOrder="stroke">+55°C</text>
          <text x={810} y={1260} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={44} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={6} paintOrder="stroke">−45°C</text>
        </g> : null}
        <TempGauge x={540} y={800 - 300 * push} outside={outside} s={0.9} k={1 - push * 0.4} />
        {/* hook */}
        {hookOut > 0 ? (
          <g opacity={hookOut} transform={`translate(540 300) scale(${hookK})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontSize={150} fill="#ffb25a" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">FIRE</text>
            <text x={0} y={140} textAnchor="middle" fontFamily={SERIF} fontSize={110} fill="#fff" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">OR</text>
            <text x={0} y={290} textAnchor="middle" fontFamily={SERIF} fontSize={150} fill="#8fe0ff" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">ICE?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {f < 4 ? <rect width={1080} height={1920} fill="#fff" opacity={0.9 * (1 - f / 4)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
