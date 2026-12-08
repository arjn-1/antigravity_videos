// S2 — FIRE. ICE. IMPACTS. SURVIVED. (0:11–0:23). Controlled fire around her (firelight on her face, embers,
// shimmer, metal catching the light) → match cut, same pose, violent blizzard (frost everywhere, she's unaffected)
// → a concrete slab crashes down nearby; the blast shoves her back (momentum) and debris/dust engulfs her; she walks
// out unharmed, dust on her jacket → dust-cloud transition into deep water, she in a dive helmet + air tank.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ImpactDefs, TestHall, DustWave, Chunks, DustBurst, Shockwave, Flames, Embers, DamageReadout } from "../doc/impact";
import { ClimateDefs, Snowscape, Snow, HeatHaze } from "../doc/climate";
import { OceanDefs, Water, GodRays, Bubbles, Snow as MarineSnow, Rocks } from "../doc/ocean";
import { Gear, Frost, LitBeam, Pill } from "../doc/x_s23";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const FEET = 1620, H = 900, X = 540;

/** speckles of dust on her body after the impact */
const DustOn: React.FC<{ x: number; y: number; h: number; k: number }> = ({ x, y, h, k }) => {
  if (k <= 0) return null;
  const r = rng(5);
  return <g opacity={k}>{Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={x + (r() - 0.5) * h * 0.22} cy={y - h * (0.05 + r() * 0.75)} r={1.5 + r() * 4} fill="#b8aa92" opacity={0.7} />)}</g>;
};

export const S2Survivor: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cFire = wcue(3, 0, "S2");
  const cIce = wcue(4, 0, "S2") - 10;          // match cut just before "Extreme cold"
  const cImp = wcue(5, 0, "S2") - 12;          // "Even crushing impacts"
  const HIT = wcue(5, 2, "S2") - 2;            // slab lands on "impacts"
  const cSea = wcue(5, 6, "S2") + 6;           // dust → deep water after "single"

  // title builds word by word
  const words = [
    { t: "FIRE.", at: cFire, c: "#ffb25a" },
    { t: "ICE.", at: wcue(4, 1, "S2"), c: "#9fe8ff" },
    { t: "IMPACTS.", at: wcue(5, 2, "S2"), c: "#e8dcc8" },
    { t: "SURVIVED.", at: wcue(5, 7, "S2"), c: "#ffd23f" },
  ];

  let shot: React.ReactNode;
  let read: { k: number; label: string; value: string } = { k: 0, label: "", value: "" };
  if (f < cIce) {
    const u = ramp(f, 0, cIce);
    const fl = 0.75 + 0.25 * Math.sin(f * 0.5) * Math.sin(f * 0.23);
    shot = (
      <g transform={cam(lerp(1.0, 1.12, eio(u)), X, 1150)}>
        <rect x={-800} y={-800} width={2700} height={3600} fill="#140a06" />
        <LitBeam x1={-200} y1={500} x2={1300} y2={260} f={f} />
        <LitBeam x1={-200} y1={820} x2={1300} y2={980} f={f + 9} w={30} />
        <rect x={-800} y={FEET} width={2700} height={1400} fill="#1e140e" />
        <ellipse cx={X} cy={FEET} rx={900} ry={120} fill="#ff7a2a" opacity={0.25 * fl} />
        <Flames f={f} x0={-300} x1={1400} y={FEET - 40} h={900} n={16} seed={2} />
        <HeatHaze f={f} y0={300} y1={1500} op={0.14} />
        <Person {...CAST.iron} x={X} y={FEET} h={H} t={f} mood="neutral" />
        {/* firelight on her */}
        <ellipse cx={X - 60} cy={FEET - H * 0.6} rx={H * 0.32} ry={H * 0.55} fill="#ff8a3a" opacity={0.1 * fl} style={{ mixBlendMode: "screen" }} />
        <Flames f={f + 13} x0={-400} x1={180} y={FEET + 120} h={700} n={7} seed={5} />
        <Flames f={f + 7} x0={900} x1={1500} y={FEET + 120} h={720} n={7} seed={8} />
        <Embers f={f} n={70} />
      </g>
    );
    read = { k: ramp(f, wcue(3, 2, "S2"), wcue(3, 2, "S2") + 8), label: "BURN DAMAGE", value: "NONE" };
  } else if (f < cImp) {
    const u = ramp(f, cIce, cImp);
    shot = (
      <g transform={cam(lerp(1.12, 1.0, eio(u)), X, 1150)}>
        <g transform={`translate(0 ${FEET - 1250})`}><Snowscape f={f} /></g>
        <Frost x0={-200} y0={FEET - 60} x1={1300} y1={FEET + 300} n={60} />
        <Frost x0={-200} y0={200} x1={1300} y1={1200} n={30} k={0.5} />
        <Person {...CAST.iron} x={X} y={FEET} h={H} t={f} mood="neutral" />
        <Snow f={f} storm={1} n={220} />
        <rect x={-800} y={-800} width={2700} height={3600} fill="#cfe4f4" opacity={0.12 + 0.05 * Math.sin(f * 0.3)} />
      </g>
    );
    read = { k: ramp(f, wcue(4, 3, "S2"), wcue(4, 3, "S2") + 8), label: "FROSTBITE", value: "NONE" };
  } else if (f < cSea) {
    const t = f - HIT;
    const push = t > 0 ? ease(clamp(t / 14)) : 0;          // blast shoves her back
    const px = 420 - push * 110, tilt = t > 0 && t < 26 ? -10 * Math.sin((t / 26) * Math.PI) : 0;
    const slabY = t < 0 ? lerp(-600, 1380, ramp(f, cImp, HIT) ** 2) : 1380;
    const covered = ramp(f, HIT + 2, HIT + 8) * (1 - ramp(f, HIT + 26, HIT + 44));
    const shake = t > 0 && t < 18 ? Math.sin(t * 2.3) * 16 * (1 - t / 18) : 0;
    shot = (
      <g transform={`translate(${shake} ${shake * 0.6}) ${cam(1.05, 540, 1150)}`}>
        <TestHall f={f} floorY={1560} />
        {/* the slab */}
        {t < 4 ? <g transform={`translate(760 ${slabY}) rotate(${-8 + (t < 0 ? f * 0.2 : 0)})`}><rect x={-260} y={-150} width={520} height={300} fill="#7a766c" stroke="#4a4842" strokeWidth={8} />{Array.from({ length: 4 }).map((_, i) => <line key={i} x1={-260 + i * 140} y1={-150} x2={-220 + i * 140} y2={150} stroke="#5a5650" strokeWidth={4} />)}</g> : <g><path d="M520,1560 L560,1420 L700,1380 L900,1400 L1010,1470 L1040,1560 Z" fill="#6a665c" /><path d="M600,1560 L640,1480 L760,1460 L820,1500 L860,1560 Z" fill="#7a766c" /></g>}
        <Shockwave x={780} y={1560} u={ramp(t, 0, 24)} R={1500} />
        <g transform={`rotate(${tilt} ${px} 1600)`}><Person {...CAST.iron} x={px} y={1600} h={620} t={f} mood={t > 30 ? "neutral" : "stern"} walk={t > 40 ? (t - 40) * 0.3 : undefined} /></g>
        <DustOn x={px} y={1600} h={620} k={ramp(t, 28, 40)} />
        {t > 0 ? <Chunks ox={780} oy={1460} t={t * 0.55} n={26} spread={1300} size={46} g={0.9} seed={21} /> : null}
        <DustBurst x={780} y={1560} u={ramp(t, 0, 50)} s={1.6} />
        {covered > 0 ? <circle cx={px} cy={1340} r={420} fill="url(#i-dust)" opacity={covered} /> : null}
        <Dust f={f} n={50} />
      </g>
    );
    read = { k: ramp(f, wcue(5, 4, "S2"), wcue(5, 4, "S2") + 8), label: "BONES BROKEN", value: "0" };
  } else {
    // dust cloud dissolves into deep water
    const u = ramp(f, cSea, dur);
    const dust = 1 - ramp(f, cSea, cSea + 14);
    const y = 1100 + Math.sin(f * 0.05) * 14;
    shot = (
      <g>
        <g transform={cam(lerp(1.0, 1.1, eio(u)), 540, 1000)}>
          <Water id="s2o" />
          <GodRays f={f} id="s2o" k={0.35} />
          <Rocks y={1700} seed={6} c="#0a2236" />
          <g transform={`rotate(-6 ${X} ${y})`}>
            <Person {...CAST.iron} c="#1e262c" c2="#1e262c" x={X} y={y + 400} h={760} t={f} mood="neutral" aL={30} aR={30} walk={f * 0.12} />
            <Gear x={X} y={y + 400} h={760} kind="dive" f={f} />
          </g>
          <Bubbles f={f} x={X + 20} y={y - 300} n={12} spread={30} rise={900} seed={3} />
          <MarineSnow f={f} n={90} op={0.5} />
          <rect x={-800} y={-800} width={2700} height={3600} fill="#000814" opacity={0.15} />
        </g>
        {dust > 0 ? <rect width={1080} height={1920} fill="#9a8c78" opacity={dust} /> : null}
        <Pill x={540} y={1700} text="≈ 100× SURFACE PRESSURE · UNHARMED (FICTIONAL)" k={ramp(f, cSea + 12, cSea + 22)} w={920} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ImpactDefs /><ClimateDefs /><OceanDefs d={0.85} id="s2o" /></defs>
        {shot}
        {/* title: FIRE. ICE. IMPACTS. SURVIVED. */}
        <g>
          {words.map((w, i) => {
            const k = pop(f - w.at, 8);
            if (k <= 0) return null;
            const x = [205, 445, 790, 540][i], y = i < 3 ? 230 : 345;
            return <text key={i} x={x} y={y} textAnchor="middle" fontFamily={SERIF} fontSize={i < 3 ? 84 : 112} fill={w.c} stroke="#000" strokeOpacity={0.6} strokeWidth={9} paintOrder="stroke" transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>{w.t}</text>;
          })}
        </g>
        <DamageReadout x={540} y={1700} k={read.k} label={read.label} value={read.value} />
        <FilmLook f={f} grain={0.05} />
        {f >= cIce && f < cIce + 2 ? <rect width={1080} height={1920} fill="#fff" opacity={0.6} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
