// S2 — THE WORLD IS YOURS (0:10–0:23). Macro fly-through between suspended raindrops; her hand nears one — it
// enters her time field, falls and splashes on her fingers. She walks between frozen cars (a car hangs mid-turn
// with its tyre spray frozen); slow orbit round a frozen fountain; a bird frozen mid-flight that she studies but
// doesn't touch; then two dials: the world's clock stuck at 12:00:01 while her watch keeps running.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TimeDefs, CityIntersection, Rain, Raindrop, Fountain, Bird, TimeField, FreezeTint } from "../doc/timefreeze";
import { TurningCar, Dial } from "../doc/x_s23";
import { BigHand } from "../doc/electric";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF, SANS } from "../doc/palette";
import { ease, eio, lerp, pop, rng, clamp } from "../kit/common";
import { wcue } from "../timing";

const T0 = 137; // the frozen world-clock instant
const SKIN = "#b07a56", COAT = "#7a1e2a";

/** Suspended raindrop field for the macro shot: 3 parallax layers. */
const DropField: React.FC<{ f: number; skip?: number }> = ({ f, skip = -1 }) => {
  const r = rng(9);
  const layers = [
    { n: 40, rMin: 10, rMax: 20, sp: 0.6, op: 0.45 },
    { n: 22, rMin: 26, rMax: 46, sp: 1.4, op: 0.75 },
    { n: 9, rMin: 70, rMax: 140, sp: 3.2, op: 0.95 },
  ];
  return (
    <g>
      {layers.map((L, li) => (
        <g key={li} opacity={L.op}>
          {Array.from({ length: L.n }).map((_, i) => {
            const x0 = r() * 1400 - 160, y0 = r() * 2100 - 90, rr = L.rMin + r() * (L.rMax - L.rMin);
            if (li === 2 && i === skip) return null;
            const x = ((x0 - f * L.sp) % 1500 + 1500) % 1500 - 200, y = y0 + f * L.sp * 0.25;
            return <Raindrop key={i} x={x} y={y} r={rr} />;
          })}
        </g>
      ))}
    </g>
  );
};

/** Soft blurred city bokeh backdrop (no filters: big translucent discs). */
const Bokeh: React.FC<{ f: number; dim?: number }> = ({ f, dim = 0 }) => {
  const r = rng(13);
  return (
    <g>
      <rect x={-500} y={-500} width={2100} height={2900} fill="#2a3442" />
      <rect x={-500} y={-500} width={2100} height={1400} fill="#4a5868" opacity={0.6} />
      {Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={r() * 1300 - 100 - f * 0.3} cy={r() * 1900} r={40 + r() * 110} fill={["#ffcf80", "#ff6a4a", "#9fc8ff", "#e8eef4"][i % 4]} opacity={0.08 + r() * 0.12} />)}
      {dim > 0 ? <rect x={-500} y={-500} width={2100} height={2900} fill="#05080e" opacity={dim} /> : null}
    </g>
  );
};

export const S2Private: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cEnter = wcue(3, 4, "S2") - 12;      // just before "frozen rain" → the drop enters her field
  const cCars = wcue(3, 6, "S2") - 4;        // "explore a motionless city"
  const cFount = wcue(3, 10, "S2") - 4;      // "and examine moments"
  const cBird = wcue(3, 15, "S2") - 4;       // "would miss"
  const cClock = wcue(4, 0, "S2") - 4;       // "One second could become hours"
  const cWide = wcue(4, 8, "S2") - 2;        // "private time"
  const titleK = pop(f - 6, 10);

  let shot: React.ReactNode;
  let showTitle = true;
  if (f < cCars) {
    // macro fly-through, her hand rises into frame; one drop falls once inside her field
    const u = ramp(f, 0, cCars);
    const handY = lerp(2050, 1560, ease(ramp(f, 0, cEnter - 2)));
    const dropX = 556, dropY0 = 860;
    const fall = Math.max(0, f - cEnter);
    const dropY = Math.min(1205, dropY0 + 1.6 * fall * fall);
    const landed = dropY >= 1205;
    const landF = cEnter + Math.sqrt((1205 - dropY0) / 1.6);
    const splU = landed ? clamp((f - landF) / 16) : 0;
    shot = (
      <g transform={cam(lerp(1.0, 1.06, u), 540, 960)}>
        <Bokeh f={f} />
        <DropField f={f} />
        <TimeField x={556} y={1560} h={900} f={f} k={0.55 * ramp(f, 4, 16)} R={330} />
        <BigHand x={560} y={handY} s={1.5} rot={-6} skin={SKIN} sleeve={COAT} curl={0.1} spread={0.12} />
        {!landed ? <Raindrop x={dropX} y={dropY} r={44} /> : null}
        {splU > 0 && splU < 1 ? Array.from({ length: 14 }).map((_, i) => { const a = Math.PI + (i / 13) * Math.PI, d = 20 + 110 * splU; return <circle key={i} cx={dropX + Math.cos(a) * d} cy={1205 + Math.sin(a) * d * 0.7 + 120 * splU * splU} r={9 * (1 - splU) + 2} fill="url(#t-drop)" />; }) : null}
        {landed ? <ellipse cx={dropX} cy={1212} rx={40} ry={9} fill="#dff0fa" opacity={0.5 * (1 - splU * 0.6)} /> : null}
        {f >= cEnter - 6 && f < cEnter + 30 ? <text x={540} y={770} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={3} fill="#dff2ff" opacity={ramp(f, cEnter - 6, cEnter) * (1 - ramp(f, cEnter + 20, cEnter + 30))}>ENTERS HER FIELD → FALLS</text> : null}
      </g>
    );
  } else if (f < cFount) {
    // walking between frozen cars at the crossroad; red light frozen; car hangs mid-turn with frozen spray
    const u = ramp(f, cCars, cFount);
    const sx = lerp(240, 640, u);
    shot = (
      <g transform={cam(lerp(1.22, 1.3, u), lerp(420, 640, eio(u)), 1340)}>
        <CityIntersection t={T0} frozen={1} hy={1000} />
        <TurningCar x={300} y={1300} s={1.25} rot={-14} c="#2a8a6a" />
        <FreezeTint k={1} />
        <TimeField x={sx} y={1800} h={600} f={f} k={0.45} />
        <Person {...CAST.still} x={sx} y={1800} h={600} t={f} walk={f * 0.22} mood="neutral" />
      </g>
    );
  } else if (f < cBird) {
    // slow fake orbit around a frozen fountain
    const u = ramp(f, cFount, cBird);
    const th = lerp(-0.6, 0.6, eio(u));
    const px = 540 + Math.sin(th * 2.2 + 1.2) * 470, behind = Math.cos(th * 2.2 + 1.2) < 0;
    const sxk = 0.86 + 0.14 * Math.cos(th);
    const P = <Person {...CAST.still} x={px} y={behind ? 1240 : 1420} h={behind ? 360 : 430} t={f} walk={f * 0.22} flip={Math.cos(th * 2.2 + 1.2) > 0} mood="neutral" />;
    shot = (
      <g transform={cam(1.08, 540, 1050)}>
        <rect x={-500} y={-500} width={2100} height={1700} fill="url(#t-sky)" />
        <g transform={`translate(${-th * 380} 0)`}>
          {Array.from({ length: 12 }).map((_, i) => { const x = -500 + i * 190, h = 380 + ((i * 97) % 300); return <rect key={i} x={x} y={1150 - h} width={150} height={h} fill={["#5a6270", "#4a525e", "#6a7280"][i % 3]} />; })}
        </g>
        <rect x={-500} y={1150} width={2100} height={1500} fill="#6a6e70" />
        {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={540 - th * 120} cy={1290} rx={260 + i * 120} ry={60 + i * 28} fill="none" stroke="#7e8284" strokeWidth={4} />)}
        <Rain t={T0} frozen={1} n={120} op={0.55} />
        {behind ? P : null}
        <g transform={`translate(${540 - th * 120} 1290) scale(${sxk} 1) translate(${-540} -1290)`}>
          <Fountain x={540} y={1290} t={T0} s={1.55} />
        </g>
        {!behind ? P : null}
        <FreezeTint k={1} />
      </g>
    );
  } else if (f < cClock) {
    // macro: bird frozen mid-flight; she studies it, hand kept back
    const u = ramp(f, cBird, cClock);
    shot = (
      <g transform={cam(lerp(1.0, 1.12, eio(u)), lerp(520, 460, u), 900)}>
        <Bokeh f={f} />
        <Rain t={T0} frozen={1} n={90} op={0.6} />
        <Bird x={400} y={720} t={T0 + 3} s={6.2} />
        {/* feather detail lines on the near wing */}
        <g opacity={0.6}>{Array.from({ length: 7 }).map((_, i) => <line key={i} x1={400 - 40 - i * 16} y1={720 - 30 - i * 10} x2={400 - 120 - i * 18} y2={720 - 70 - i * 22} stroke="#5a5a62" strokeWidth={3} />)}</g>
        <Dust f={f} n={30} />
        <g transform="translate(900 3080)"><Person {...CAST.still} x={0} y={0} h={2700} t={f} flip mood="smile" /></g>
        <TimeField x={900} y={1500} h={1600} f={f} k={0.25} R={560} />
      </g>
    );
  } else if (f < cWide) {
    // world clock frozen vs her watch running
    showTitle = false;
    const u = ramp(f, cClock, cWide);
    const k = ease(ramp(f, cClock, cClock + 10));
    const spin = (f - cClock) * 0.06;
    shot = (
      <g transform={cam(lerp(1.04, 1.0, u), 540, 960)}>
        <Bokeh f={f} dim={0.55} />
        <Rain t={T0} frozen={1} n={110} op={0.5} />
        <g opacity={k}>
          <Dial x={290} y={700} R={170} hr={0} min={0} sec={1 / 60} label="WORLD: 1 SECOND" sub="12:00:01 · FROZEN" />
          <Dial x={790} y={700} R={170} hr={spin / 12} min={spin} sec={spin * 12} face="#1a2230" rim="#c8a06a" accent="#ffcf5a" label="YOU: HOURS" sub="STILL RUNNING" />
          <text x={540} y={300} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={76} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={8} paintOrder="stroke">1 SECOND = HOURS</text>
        </g>
      </g>
    );
  } else {
    // wide: she walks on through the frozen street, the camera rising and pulling back
    const u = ramp(f, cWide, dur);
    const sx = lerp(480, 600, u);
    shot = (
      <g transform={cam(lerp(1.35, 1.0, eio(u)), 540, lerp(1500, 1250, eio(u)))}>
        <CityIntersection t={T0} frozen={1} hy={1000} />
        <FreezeTint k={1} />
        <TimeField x={sx} y={1750} h={480} f={f} k={0.5} />
        <Person {...CAST.still} x={sx} y={1750} h={480} t={f} walk={f * 0.22} mood="neutral" />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><TimeDefs /></defs>
        {shot}
        {showTitle && titleK > 0 ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`}>
            <text x={540} y={300} textAnchor="middle" fontFamily={SERIF} fontSize={90} fill="#eaf6ff" stroke="#0a1018" strokeOpacity={0.7} strokeWidth={10} paintOrder="stroke">THE WORLD IS YOURS</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
      </svg>
    </AbsoluteFill>
  );
};
