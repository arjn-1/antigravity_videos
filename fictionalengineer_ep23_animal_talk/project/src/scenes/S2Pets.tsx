// S2 — YOUR PETS HAVE OPINIONS! (lines 2–4). Fast, lightly funny montage in one warm living room:
// dog runs to the door with its leash · dog barks at a stranger at the window ("strangers") · cat on the sofa arm
// pushes a glass toward the edge ("space") · parrot on his shoulder tilts its head ("opinions") · cat and dog
// stand-off with real body-language cues. Decoded tags are the FICTIONAL translation layer, never subtitles.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { AnimalDefs, Dog, Decoded, SoundArcs, Link } from "../doc/animals";
import { X23Defs, Room, Sofa, Glass, Cat, Parrot, Leash } from "../doc/x_s23";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";

const sx_ = (x: number, z: number, cx: number) => 540 + (x - cx) * z;
const sy_ = (y: number, z: number, cy: number) => 960 + (y - cy) * z;

const Title: React.FC<{ k: number }> = ({ k }) => (k > 0 ? (
  <g opacity={k} transform={`translate(540 190) scale(${0.9 + 0.1 * k}) translate(-540 -190)`}>
    <text x={540} y={170} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill="#fff" stroke="#1a120a" strokeOpacity={0.6} strokeWidth={9} paintOrder="stroke">YOUR PETS HAVE</text>
    <text x={540} y={262} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill="#ffe08a" stroke="#1a120a" strokeOpacity={0.6} strokeWidth={9} paintOrder="stroke">OPINIONS!</text>
  </g>
) : null);

const Small: React.FC<{ x: number; y: number; t: string; k: number; c?: string }> = ({ x, y, t, k, c = "#ffffff" }) => (k > 0 ? (
  <g opacity={k}>
    <rect x={x - t.length * 9.5 - 18} y={y - 30} width={t.length * 19 + 36} height={44} rx={22} fill="rgba(10,14,20,0.7)" />
    <text x={x} y={y} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={24} letterSpacing={2} fill={c}>{t}</text>
  </g>
) : null);

export const S2Pets: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cStr = wcue(2, 4, "S2") - 2;   // "you about strangers"
  const cCat = wcue(3, 0, "S2") - 4;
  const cPar = wcue(4, 0, "S2") - 4;
  const cOff = wcue(4, 9, "S2") + 8;   // stand-off after "...about you!"
  const titleK = ease(ramp(f, 0, 10));

  let shot: React.ReactNode, tag: React.ReactNode = null;
  if (f < cStr) {
    // dog trots to the door carrying its leash
    const u = ramp(f, 0, cStr);
    const dx = lerp(80, 520, eio(u)), s = 1.3;
    const mx = dx + 270 * s, my = 1620 - 190 * s;
    const z1 = lerp(1.05, 1.12, u), cx1 = lerp(420, 620, u);
    shot = (
      <g transform={cam(z1, cx1, 1250)}>
        <Room f={f} doorX={860} />
        <Dog x={dx} y={1620} s={s} walk={f * 0.55} tail={f * 0.8} look={-6} />
        <Leash x={mx} y={my} f={f} dir={-1} len={200} />
      </g>
    );
    tag = <Decoded x={540} y={360} text="LET'S GO OUTSIDE!" k={ramp(f, 8, 22)} ax={sx_(mx + 20, z1, cx1)} ay={sy_(my - 30, z1, 1250)} />;
  } else if (f < cCat) {
    // barks at a stranger at the window (dog faces left)
    const g = f - cStr, bark = Math.max(0, Math.sin(g * 0.55)) ** 2;
    const z2 = lerp(1.15, 1.22, ramp(f, cStr, cCat));
    shot = (
      <g transform={cam(z2, 380, 1100)}>
        <Room f={f} stranger={ease(ramp(f, cStr - 4, cStr + 10))} />
        <Dog x={560} y={1560} s={1} flip bark={bark} look={-14} tail={g * 0.5} />
        <SoundArcs x={560 - 300} y={1300} f={f} dir={200} k={0.9} />
      </g>
    );
    tag = <Decoded x={540} y={360} text="STRANGER AT THE WINDOW!" k={ramp(f, cStr + 4, cStr + 16)} ax={sx_(250, z2, 380)} ay={sy_(1280, z2, 1100)} />;
  } else if (f < cPar) {
    // cat on the sofa arm pushes a glass toward the edge of the side table, staring at us
    const g = f - cCat, L = cPar - cCat;
    const reach = Math.max(0, Math.sin(g * 0.16)) * ramp(g, 4, 14);
    const push = ease(ramp(g, 10, L - 6));
    const z3 = 1.55 + 0.08 * ramp(g, 0, L);
    shot = (
      <g transform={cam(z3, 640, 1020)}>
        <Room f={f} doorX={1300} winX={-300} />
        <Sofa x={420} y={1330} />
        {/* side table */}
        <rect x={830} y={1090} width={230} height={22} rx={6} fill="#6a4428" />
        <rect x={850} y={1112} width={16} height={200} fill="#4a2e1a" /><rect x={1022} y={1112} width={16} height={200} fill="#4a2e1a" />
        <Glass x={lerp(900, 1040, push)} y={1090} tip={push > 0.92 ? (push - 0.92) * 120 : 0} s={0.8} />
        <Cat x={720} y={1180} s={0.95} pose="sit" reach={reach} tail={g * 0.12} look={-4} />
      </g>
    );
    tag = <Decoded x={540} y={360} text="THIS IS MY SOFA." k={ramp(f, wcue(3, 5, "S2") - 6, wcue(3, 5, "S2") + 8)} ax={sx_(800, z3, 640)} ay={sy_(940, z3, 1020)} />;
  } else if (f < cOff) {
    // parrot on his shoulder, head tilts, mimics, judges
    const g = f - cPar;
    const tilt = Math.sin(g * 0.09) * 26 + (g > 40 ? -18 : 0);
    const beak = Math.max(0, Math.sin(g * 0.5)) * (g % 50 < 20 ? 1 : 0);
    const h = 1900, px = 560, py = 2460;
    const sx = px + h * 0.12, sy = py - h * 0.795;
    const z4 = lerp(1.0, 1.08, ramp(g, 0, cOff - cPar));
    shot = (
      <g transform={cam(z4, 560, 960)}>
        <Room f={f} doorX={1400} winX={-40} />
        <Person {...CAST.listener} x={px} y={py} h={h} t={f} talk={g % 60 < 34} mood={g > 50 ? "worried" : "smile"} />
        <Parrot x={sx} y={sy} s={1.25} tilt={tilt} beak={beak} flap={g > 60 ? Math.max(0, Math.sin(g * 0.6)) * 0.6 : 0} flip />
        <SoundArcs x={sx - 70} y={sy - 210} f={f} dir={200} k={beak > 0.2 ? 0.7 : 0.25} spread={35} n={3} />
      </g>
    );
    tag = <Decoded x={540} y={360} text="YOU TALK A LOT!" k={ramp(f, wcue(4, 7, "S2") - 6, wcue(4, 7, "S2") + 8)} ax={sx_(sx + 10, z4, 560)} ay={sy_(sy - 230, z4, 960)} />;
  } else {
    // stand-off: dog stiff and staring, cat crouched with ears flat and tail lashing
    const g = f - cOff;
    shot = (
      <g transform={cam(lerp(1.25, 1.32, ramp(g, 0, dur - cOff)), 560, 1300)}>
        <Room f={f} doorX={1400} winX={420} />
        <Dog x={300} y={1500} s={0.85} look={4} tail={0} />
        <Cat x={830} y={1500} s={1.0} pose="crouch" flip ears={0.9} tail={g * 0.45} puff={0.4} />
        <Link a={{ x: 520, y: 1270 }} b={{ x: 700, y: 1330 }} f={f} c="#ff8a6a" k={0.6} />
      </g>
    );
    tag = <>
      <Small x={300} y={1680} t="STIFF · STARING" k={ease(ramp(g, 2, 10))} />
      <Small x={800} y={1680} t="EARS FLAT · TAIL LASHING" k={ease(ramp(g, 6, 14))} c="#ffcfb8" />
    </>;
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><AnimalDefs /><X23Defs /></defs>
        {shot}
        <Title k={titleK} />
        {tag}
        <FilmLook f={f} grain={0.05} warm={0.2} />
        {/* quick whip flashes on each cut */}
        {[cStr, cCat, cPar, cOff].map((c, i) => (f >= c && f < c + 4 ? <rect key={i} width={1080} height={1920} fill="#fff8ec" opacity={0.35 * (1 - (f - c) / 4)} /> : null))}
      </svg>
    </AbsoluteFill>
  );
};
