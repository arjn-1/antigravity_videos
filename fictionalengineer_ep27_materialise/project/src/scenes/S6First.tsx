// S6 — WHAT WOULD YOU CREATE FIRST? (1:06–1:18). Back in the lab, a stream of particles circles him; a rapid
// montage: phone (spiral), flashlight (vortex), a dream home (stream from the ground), a spaceship (point cloud);
// he raises a hand and an enormous unknown machine forms as the camera drifts through the particles; then a wide
// futuristic city at sunset; question; end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MatterDefs, Materialise, Swirl, Lab27, Phone, PHONE_SHAPES, Flashlight, TORCH_SHAPES, Shelter, SHELTER_SHAPES, Spaceship, SHIP_SHAPES, Machine, MACHINE_SHAPES } from "../doc/matter";
import { ScaleDefs, OpenField } from "../doc/scale";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const EndCard: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <rect width={1080} height={1920} fill="#05070c" opacity={0.9} />
    <text x={540} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={96}>
      <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan>
    </text>
    <text x={540} y={940} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={6} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
    <text x={540} y={1080} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">A fictional "what if". Matter can't come from nothing; even this imagined</text>
    <text x={540} y={1118} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={26} fill="#8a96a8">power would only rearrange atoms that already exist, at a huge energy cost.</text>
  </g>
);

const ground: [number, number][] = Array.from({ length: 12 }).map((_, i) => [-600 + i * 110, 380 + (i % 3) * 30]);

export const S6First: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cMont = wcue(12, 6, "S6") - 4;          // "what would you create first"
  const cHome = wcue(13, 1, "S6") - 4;          // "dream home"
  const cShip = wcue(13, 4, "S6") - 4;          // "spaceship"
  const cBig = wcue(13, 6, "S6") - 4;           // "something the world has never seen"
  const cCity = wcue(13, 11, "S6") + 2;
  const end = cCity + 34;
  const endK = ease(ramp(f, end, end + 14));
  const qK = pop(f - cMont - 2, 10);

  let shot: React.ReactNode;
  if (f < cMont) {
    const u = ramp(f, 0, cMont);
    shot = (
      <g transform={cam(lerp(1.15, 1.3, eio(u)), 540, 1050)}>
        <Lab27 f={f} glow={0.6} />
        <Person {...CAST.maker} x={540} y={1520} h={900} t={f} mood="neutral" aL={40} aR={40} eL={60} eR={60} />
        <Swirl x={540} y={1100} f={f} k={ramp(f, 0, 12)} R={360} n={110} />
      </g>
    );
  } else if (f < cHome) {
    const half = (cHome - cMont) / 2, first = f < cMont + half;
    const u = first ? ramp(f, cMont, cMont + half - 3) : ramp(f, cMont + half, cHome - 3);
    shot = (
      <g transform={cam(1.0 + 0.05 * u, 540, 960)}>
        <Lab27 f={f} glow={0.7} />
        {first
          ? <Materialise x={540} y={900} s={2.0} u={u * 1.05} f={f} shapes={PHONE_SHAPES} n={200} seed={21} style="spiral" spread={380}><Phone /></Materialise>
          : <Materialise x={540} y={950} s={2.1} u={u * 1.05} f={f} shapes={TORCH_SHAPES} n={200} seed={22} style="vortex" spread={360}><Flashlight on={ramp(u, 0.9, 1)} /></Materialise>}
      </g>
    );
  } else if (f < cShip) {
    const u = ramp(f, cHome, cShip - 2);
    shot = (
      <g transform={cam(1.0, 540, 1000)}>
        <OpenField f={f} y={1200} pxm={16} sunset={0.4} cars={false} />
        <Materialise x={540} y={1200} s={1.2} u={u * 1.05} f={f} shapes={SHELTER_SHAPES} n={240} seed={23} style="stream" sources={ground} solidFrom={0.5}><Shelter stage={1 + Math.floor(u * 5.9)} /></Materialise>
      </g>
    );
  } else if (f < cBig) {
    const u = ramp(f, cShip, cBig - 2);
    shot = (
      <g transform={cam(1.0 + 0.08 * u, 540, 900)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#04060c" />
        {Array.from({ length: 80 }).map((_, i) => <circle key={i} cx={(i * 137) % 1080} cy={(i * 251) % 1920} r={1 + (i % 3)} fill="#fff" opacity={0.6} />)}
        <Materialise x={540} y={900} s={1.15} u={u * 1.05} f={f} shapes={SHIP_SHAPES} n={300} seed={24} style="cloud"><Spaceship /></Materialise>
      </g>
    );
  } else if (f < cCity) {
    const u = ramp(f, cBig, cCity - 2);
    shot = (
      <g transform={cam(lerp(1.6, 1.0, eio(u)), 540, lerp(760, 1000, eio(u)))}>
        <Lab27 f={f} glow={1} />
        <Materialise x={540} y={1150} s={1.25} u={u * 1.05} f={f} shapes={MACHINE_SHAPES} n={340} seed={25} style="vortex" spread={700} solidFrom={0.55}><Machine f={f} /></Materialise>
        <Person {...CAST.maker} x={540} y={1700} h={520} t={f} mood="smile" aR={150} eR={30} />
      </g>
    );
  } else {
    const u = ramp(f, cCity, dur);
    shot = (
      <g transform={cam(lerp(1.4, 0.95, eio(u)), 540, lerp(1150, 1000, eio(u)))}>
        <OpenField f={f} y={1250} pxm={18} sunset={1} />
        <Swirl x={540} y={1100} f={f} k={0.8} R={200} n={60} />
        <Person {...CAST.maker} x={540} y={1250} h={140} t={f} mood="smile" />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><MatterDefs /><ScaleDefs /></defs>
        {shot}
        {qK > 0 ? (
          <g transform={`translate(540 270) scale(${qK}) translate(-540 -270)`} opacity={1 - endK}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">WHAT WOULD YOU</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#ffd23f" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">CREATE FIRST?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        <EndCard k={endK} />
      </svg>
    </AbsoluteFill>
  );
};
