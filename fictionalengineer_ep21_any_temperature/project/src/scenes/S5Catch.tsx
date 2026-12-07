// S5 — TEMPERATURE IMMUNITY ≠ INVINCIBILITY (0:52–1:07). Darker mood: confident in the lava field, then the
// blizzard wind still shoves him back; quick vignettes synced to the words — dehydration (empty canteen),
// lack of oxygen (smoke), radiation, toxic gases, serious injury (falling debris). Then the physics limit:
// a counter races past thousands of degrees to a plasma star surface where atoms break apart; impact.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClimateDefs, Desert, Snowscape, Snow, LavaField, Shield, Sand } from "../doc/climate";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { S45Defs, Smoke, Industrial, Trefoil, Debris, StarSurface, Atoms, Tag, Title3, Canteen, handAt, CoverMouth } from "../doc/x_s45";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export const S5Catch: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S5");
  const cDoesnt = c(9, 3), cInv = c(9, 6);
  const cYou = c(10, 0), cDehyd = c(10, 5), cOxy = c(10, 6), cRad = c(10, 9), cTox = c(10, 10), cOr = c(10, 12), cInj = c(10, 15);
  const cAnd = c(11, 0), cLimits = c(11, 4), cHot = c(11, 5), cMatter = c(11, 8), cApart = c(11, 11);
  // shot boundaries
  const S = [0, cDoesnt - 6, cYou - 2, cOxy - 4, cRad - 4, cTox - 2, cOr - 2, cAnd - 6, cMatter - 6, dur + 1];
  const shot = S.findIndex((s, i) => f >= s && f < S[i + 1]);
  const lf = f - S[shot];
  const px = 540, py = 1330, ph = 820;
  const man = (extra: Partial<React.ComponentProps<typeof Person>> = {}) => <Person {...CAST.thermo} x={px} y={py} h={ph} t={f} mood="worried" {...extra} />;
  const z = 1 + lf * 0.0016;
  const shake = (t0: number, amp = 14) => { const t = f - t0; return t >= 0 && t < 14 ? Math.sin(t * 2.7) * amp * (1 - t / 14) : 0; };
  const injShake = shake(cInj + 4, 18) + shake(cOr + 22, 12);
  const impact = cApart + 14;
  const flash = f >= impact ? Math.max(0, 1 - (f - impact) / 10) : 0;
  const cut = (S.includes(f) || S.includes(f - 1)) && f > 2 && f < cAnd ? 0.5 : 0;

  let world: React.ReactNode = null;
  let tag: React.ReactNode = null;
  if (shot === 0) {
    // lava field: confident, shield holding
    world = <g transform={cam(1.02 + lf * 0.001, 540, 960)}>
      <LavaField f={f} />
      <rect x={-500} y={-500} width={2100} height={3000} fill="#000" opacity={0.25} />
      <Shield x={px} y={py} h={ph} f={f} k={0.7} hot />
      {man({ mood: "smile", aL: 14, aR: 14 })}
    </g>;
  } else if (shot === 1) {
    // blizzard: the wind still shoves him back
    const lean = -9 - 3 * Math.sin(f * 0.3);
    const slide = lf * 1.2;
    world = <g transform={cam(1.05, 540, 960)}>
      <Snowscape f={f} />
      <rect x={-500} y={-500} width={2100} height={3000} fill="#203040" opacity={0.3} />
      <g transform={`translate(${slide} 0) rotate(${lean} ${px} ${py})`}>
        <Shield x={px} y={py} h={ph} f={f} k={0.45} />
        {man({ aL: 40, eL: 60, aR: 20, facing: -0.6 })}
      </g>
      <Snow f={f} n={320} storm={1} op={1} seed={7} />
      {Array.from({ length: 18 }).map((_, i) => { const y = (i * 113) % 1900, x = ((i * 271 + f * 46) % 1700) - 300; return <line key={i} x1={x} y1={y} x2={x + 220} y2={y + 30} stroke="#ffffff" strokeWidth={3} opacity={0.45} />; })}
    </g>;
    tag = <Tag x={540} y={1670} text="WIND STILL HITS" fs={40} c="#9fe8ff" k={ease(ramp(f, cInv + 12, cInv + 20))} />;
  } else if (shot === 2) {
    // desert: empty canteen
    const h = handAt(px, py, ph, 150, 25);
    const tilt = lerp(120, 180, ease(ramp(lf, 4, 24)));
    world = <g transform={cam(z, 540, 900)}>
      <Desert f={f} sunY={260} />
      <rect x={-500} y={-500} width={2100} height={3000} fill="#3a1a0a" opacity={0.18} />
      {man({ aR: 150, eR: 25, facing: 0.3, mood: "worried" })}
      <Canteen x={h.x + 8} y={h.y - 50} rot={tilt} s={1.1} />
      {lf > 22 ? <ellipse cx={h.x + 8 + Math.sin(tilt * 0.0174) * 80} cy={h.y - 50 + 70 + ((lf - 22) % 30) * 6} rx={5} ry={8} fill="#9fe8ff" opacity={(lf - 22) % 30 < 20 ? 0.9 : 0} /> : null}
      <Sand f={f} n={50} op={0.5} />
    </g>;
    tag = <>
      <Tag x={540} y={330} text="DEHYDRATION" fs={64} c="#ffb25a" k={ease(ramp(f, cDehyd - 2, cDehyd + 6))} />
      <g opacity={ease(ramp(f, cDehyd, cDehyd + 8))}>
        <text x={540} y={1640} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={28} letterSpacing={4} fill="#ffd8a8">BODY WATER</text>
        <rect x={290} y={1665} width={500} height={34} rx={17} fill="#1a1006" stroke="#ffd8a8" strokeWidth={3} />
        <rect x={296} y={1671} width={488 * lerp(0.7, 0.32, ramp(f, cDehyd, S[3]))} height={22} rx={11} fill="#ff7a3a" />
      </g>
    </>;
  } else if (shot === 3) {
    // smoke: lack of oxygen
    world = <g transform={cam(z, 540, 900)}>
      <rect x={-500} y={-500} width={2100} height={3000} fill="#1e1a18" />
      <path d="M-200,1100 L60,1100 L60,780 L180,780 L180,960 L320,960 L320,700 L420,700 L420,1100 L700,1100 L700,840 L840,840 L840,1000 L1000,1000 L1000,760 L1300,760 L1300,1400 L-200,1400 Z" fill="#0e0c0b" />
      <ellipse cx={300} cy={1150} rx={500} ry={200} fill="url(#x45-glowO)" opacity={0.6 + 0.2 * Math.sin(f * 0.6)} />
      <rect x={-500} y={1300} width={2100} height={1200} fill="#141210" />
      <Smoke f={f} n={10} op={0.8} seed={3} y0={200} y1={1100} />
      {man({ aR: -60, eR: -144, aL: 20, mood: "worried" })}
      <CoverMouth x={px} y={py} h={ph} />
      <Smoke f={f + 40} n={12} op={0.6} seed={8} speed={1.5} />
    </g>;
    tag = <>
      <Tag x={540} y={330} text="LACK OF OXYGEN" fs={58} c="#d8d8d8" k={ease(ramp(f, cOxy - 2, cOxy + 6))} />
      <text x={540} y={1650} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={4} fill="#ff6a5a" opacity={ease(ramp(f, cOxy + 2, cOxy + 10)) * (0.6 + 0.4 * Math.sin(f * 0.6))}>OXYGEN LEVEL: LOW</text>
    </>;
  } else if (shot >= 4 && shot <= 6) {
    // industrial accident: radiation → toxic gases → injury
    const arms = shot === 6 ? { aL: 150, eL: 81, aR: 150, eR: 81 } : shot === 5 ? { aR: -60, eR: -144, aL: 20 } : { aL: 14, aR: 30, eR: 20, facing: -0.5 };
    world = <g transform={`translate(${injShake} ${injShake * 0.6}) ${cam(z, 540, 900)}`}>
      <Industrial f={f} alarm={1} />
      <Trefoil x={shot === 4 ? 230 : 160} y={760} s={shot === 4 ? 1.25 : 0.8} />
      {shot === 4 ? <g>
        {Array.from({ length: 4 }).map((_, i) => { const r = ((lf * 5 + i * 60) % 240); return <circle key={i} cx={230} cy={780} r={140 + r} fill="none" stroke="#ffd23f" strokeWidth={4} opacity={0.5 * (1 - r / 240)} />; })}
      </g> : null}
      {shot >= 5 ? <Smoke f={f} n={12} op={0.85} seed={12} grad="x45-gas" y0={500} y1={1400} speed={1.2} /> : null}
      {man({ ...arms, mood: "worried" })}
      {shot === 5 ? <CoverMouth x={px} y={py} h={ph} /> : null}
      {shot === 5 ? <Smoke f={f + 30} n={6} op={0.6} seed={14} grad="x45-gas" y0={900} y1={1500} speed={2} /> : null}
      {shot === 6 ? <Debris f={f} t0={cOr} floor={1330} /> : null}
      {shot === 6 ? Array.from({ length: 14 }).map((_, i) => { const t = f - (cOr + 20); if (t < 0 || t > 20) return null; const a = i * 0.45; return <circle key={i} cx={540 + Math.cos(a) * t * 22} cy={1320 - Math.abs(Math.sin(a)) * t * 14 + t * t * 0.4} r={5} fill="#ffd8a0" opacity={1 - t / 20} />; }) : null}
    </g>;
    tag = shot === 4 ? <Tag x={540} y={330} text="RADIATION" fs={66} c="#ffd23f" k={ease(ramp(f, cRad - 2, cRad + 6))} />
      : shot === 5 ? <Tag x={540} y={330} text="TOXIC GASES" fs={64} c="#c8f04a" k={ease(ramp(f, cTox - 2, cTox + 6))} />
      : <Tag x={540} y={330} text="SERIOUS INJURY" fs={60} c="#ff6a5a" k={ease(ramp(f, cInj - 2, cInj + 6))} />;
  } else if (shot === 7) {
    // the counter climbs past thousands of degrees
    const t = eio(ramp(f, cLimits - 2, cMatter - 4));
    const temp = 37 * Math.pow(5500 / 37, t);
    const hot = ramp(f, cHot - 6, cMatter);
    world = <g>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#06060a" />
      <StarSurface f={f} k={hot} />
      {/* vertical thermometer */}
      <g opacity={0.95}>
        <rect x={110} y={420} width={50} height={860} rx={25} fill="#0e0e12" stroke="#fff" strokeWidth={4} />
        <rect x={122} y={1270 - 840 * t} width={26} height={840 * t + 4} rx={13} fill={t > 0.6 ? "#ffffff" : "#ff5a2a"} />
        {[100, 1000, 5500].map((v) => { const yy = 1270 - 840 * (Math.log(v / 37) / Math.log(5500 / 37)); return <g key={v}><line x1={160} y1={yy} x2={190} y2={yy} stroke="#fff" strokeWidth={3} /><text x={200} y={yy + 10} fontFamily={SANS} fontWeight={700} fontSize={28} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={5} paintOrder="stroke">{fmt(v)}°C</text></g>; })}
      </g>
      <g transform={`translate(640 760) scale(${1 + 0.04 * pop(f - cHot, 10)})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={130} fill="#ffffff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">{fmt(temp)}°C</text>
      </g>
    </g>;
    tag = <Tag x={540} y={330} text="EVERY TEMPERATURE HAS LIMITS" fs={40} c="#ffd23f" k={ease(ramp(f, cLimits - 6, cLimits + 4))} />;
  } else {
    // plasma: atoms break apart
    const b = ease(ramp(f, cMatter + 2, cApart + 8));
    world = <g transform={cam(1 + lf * 0.002, 540, 900)}>
      <StarSurface f={f} k={1} />
      <rect x={-500} y={-500} width={2100} height={3000} fill="#1a0602" opacity={0.35} />
      <Atoms f={f} b={b} />
    </g>;
    tag = <>
      <Tag x={540} y={300} text="≈ 5,500°C · SUN'S SURFACE" fs={44} c="#ffd23f" k={ease(ramp(f, S[8] + 2, S[8] + 10))} />
      <Tag x={540} y={1240} text="ATOMS BREAK APART → PLASMA" fs={40} c="#9fe8ff" k={ease(ramp(f, cApart - 6, cApart + 4))} />
    </>;
  }
  const darkOut = ease(ramp(f, impact + 6, dur));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ClimateDefs /><S45Defs /></defs>
        {world}
        {/* darker mood grade */}
        {shot < 7 ? <rect width={1080} height={1920} fill="#0a0410" opacity={0.16} /> : null}
        {tag}
        <Title3 k={ease(ramp(f, 6, 18)) * (1 - ease(ramp(f, cYou - 10, cYou)))} />
        {cut ? <rect width={1080} height={1920} fill="#000" opacity={cut} /> : null}
        {flash > 0 ? <rect width={1080} height={1920} fill="#fff6e0" opacity={flash} /> : null}
        {f >= impact && f < impact + 24 ? <circle cx={540} cy={900} r={(f - impact) * 70} fill="none" stroke="#ffffff" strokeWidth={30 * (1 - (f - impact) / 24)} opacity={1 - (f - impact) / 24} /> : null}
        <FilmLook f={f} grain={0.06} vig={1.1} />
        {darkOut > 0 ? <rect width={1080} height={1920} fill="#000" opacity={darkOut * 0.9} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
