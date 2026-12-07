// S5 — NOT X-RAY VISION! Line 10: a cutaway — her pulses hit a thick concrete wall and stop; nothing beyond it.
// Line 11: POV of the wall, then fog, dust and rain scattering the signals (sensed view turns soft and noisy).
// A crowded hall overloads the picture; close-up of her confused face. Line 12: POV down a long dark road —
// near objects crisp, distant ones fade into noise (CLEAR · FAINT · LOST). Impact transition, fade out.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, cam } from "../doc/kit";
import { NightDefs, Sensed, IRPulse, Echoes, POVFrame, Static, Rain, Fog, Motes, IRHalo, Dark } from "../doc/night";
import { Person, CAST } from "../doc/people";
import { S45Defs, Head, Tag, Street, Site, Hall, LongRoad } from "../doc/x_s45";
import { SANS } from "../doc/palette";
import { clamp, ease, eio, lerp, pop, ramp, rng } from "../kit/common";
import { wcue } from "../timing";

const SC = "S5";

const Big: React.FC<{ text: string; k: number; c?: string }> = ({ text, k, c = "#ffffff" }) =>
  k > 0 ? (
    <g transform={`translate(540 330) scale(${0.9 + 0.1 * k})`} opacity={clamp(k)}>
      <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={120} letterSpacing={10} fill={c} stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">{text}</text>
    </g>
  ) : null;

export const S5Catch: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cX = wcue(10, 4, SC), cWalls = wcue(11, 0, SC), cAnd = wcue(11, 6, SC), cFog = wcue(11, 8, SC), cDust = wcue(11, 9, SC), cRain = wcue(11, 11, SC);
  const cInter = wcue(11, 13, SC), cSig = wcue(11, 16, SC), c12 = wcue(12, 0, SC), cFaint = wcue(12, 7, SC), cEcho = wcue(12, 9, SC);
  const tCrowd = cSig + 8, tFace = tCrowd + 20, tRoad = c12 - 2, tImpact = cEcho + 30;

  const seg = (a: number, b: number) => (f >= a && f < b);
  const shake = (amt: number) => `translate(${Math.sin(f * 1.7) * amt} ${Math.cos(f * 2.3) * amt})`;
  let body: React.ReactNode = null;

  if (f < cWalls) {
    // ---- cutaway: she (left) pulses at a thick concrete wall; beyond it — nothing.
    const h = 860, feetY = 1330, eyeY = feetY - h * (700 / 790);
    const z = lerp(1.0, 1.08, f / cWalls);
    const r = rng(2);
    body = (
      <g transform={cam(z, 520, 960)}>
        <Sensed k={1} id="wall">
          <rect x={-400} y={-400} width={1880} height={2720} fill="#3a404c" />
          <rect x={-400} y={feetY} width={1880} height={1000} fill="#5a606c" />
          <Person {...CAST.seer} x={250} y={feetY} h={h} t={f} mood="neutral" />
          <rect x={560} y={300} width={150} height={1050} fill="#8a8e96" />
          {Array.from({ length: 70 }).map((_, i) => <circle key={i} cx={565 + r() * 140} cy={305 + r() * 1040} r={2 + r() * 5} fill="#6a6e76" />)}
          {Array.from({ length: 8 }).map((_, i) => <line key={`l${i}`} x1={560} x2={710} y1={420 + i * 120} y2={420 + i * 120} stroke="#70747c" strokeWidth={3} />)}
        </Sensed>
        <Dark k={0.38} />
        <clipPath id="s5-left"><rect x={-400} y={-400} width={960} height={2720} /></clipPath>
        <g clipPath="url(#s5-left)"><IRPulse x={262} y={eyeY} f={f} period={14} maxR={420} k={1} /></g>
        <rect x={556} y={300} width={6} height={1050} fill="#dff6ff" opacity={0.6 + 0.4 * Math.sin(f * 0.3)} />
        <rect x={712} y={-400} width={1000} height={2720} fill="#010204" />
        <text x={890} y={860} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={150} fill="#2a3040">?</text>
        <IRHalo x={262} y={eyeY} R={40} f={f} k={0.8} />
      </g>
    );
  } else if (f < cAnd) {
    // ---- POV: the wall face — sharp outlines, the scan stops at its surface.
    const r = rng(5);
    const z = lerp(1.0, 1.12, ramp(f, cWalls, cAnd));
    const pts = [{ x: 260, y: 620 }, { x: 820, y: 560 }, { x: 540, y: 980 }, { x: 300, y: 1180 }, { x: 790, y: 1150 }];
    body = (
      <g>
        <g transform={cam(z, 540, 900)}>
          <Sensed k={1} id="wallpov">
            <rect x={-400} y={-400} width={1880} height={2720} fill="#7e828a" />
            {Array.from({ length: 12 }).map((_, i) => Array.from({ length: 5 }).map((__, j) => <rect key={`${i}-${j}`} x={-60 + j * 260 + (i % 2) * 130} y={200 + i * 120} width={250} height={112} fill="#8a8e96" stroke="#60646c" strokeWidth={4} />))}
            {Array.from({ length: 160 }).map((_, i) => <circle key={i} cx={r() * 1080} cy={180 + r() * 1500} r={2 + r() * 4} fill="#6a6e76" />)}
          </Sensed>
          <Dark k={0.45} />
          <Echoes to={{ x: 540, y: 1800 }} from={pts} f={f} k={1} />
        </g>
        <POVFrame f={f} label="INFRARED SENSING · FICTIONAL" />
        <Tag x={540} y={1660} text="WALLS BLOCK THE SIGNAL · NOTHING BEYOND" k={ease(ramp(f, cWalls, cWalls + 10))} c="#ffb8a8" size={26} />
      </g>
    );
  } else if (f < cDust) {
    // ---- FOG
    body = (
      <g>
        <g transform={cam(lerp(1.0, 1.06, ramp(f, cAnd, cDust)), 540, 960)}>
          <Sensed k={1} id="fog"><Street f={f} /><rect x={-400} y={-400} width={1880} height={2720} fill="#9aa0aa" opacity={0.45} /><Fog f={f * 2} k={0.45} c="#c8ccd4" y0={200} y1={1900} /><Fog f={f * 3 + 200} k={0.35} c="#b8bcc4" y0={500} y1={1600} /></Sensed>
          <Dark k={0.4} />
          <IRPulse x={540} y={1800} f={f} period={10} maxR={900} k={0.6} />
        </g>
        <POVFrame f={f} noise={0.45} label="SIGNAL SCATTERED" />
        <Big text="FOG" k={pop(f - cFog + 2, 8)} />
      </g>
    );
  } else if (f < cRain) {
    // ---- DUST
    body = (
      <g>
        <g transform={`${cam(lerp(1.05, 1.0, ramp(f, cDust, cRain)), 540, 960)}`}>
          <Sensed k={1} id="dust"><Site f={f} /><Fog f={f * 4} k={0.9} c="#c8b89a" y0={300} y1={1800} /><Motes f={f} n={240} c="#e8d8b8" op={0.9} /></Sensed>
          <Dark k={0.42} />
        </g>
        <POVFrame f={f} noise={0.55} label="SIGNAL SCATTERED" />
        <Big text="DUST" k={pop(f - cDust + 2, 8)} />
      </g>
    );
  } else if (f < tCrowd) {
    // ---- RAIN
    const nz = lerp(0.35, 0.8, ramp(f, cRain, cSig));
    body = (
      <g>
        <g transform={`${shake(2 + 4 * ramp(f, cInter, cSig))} ${cam(lerp(1.0, 1.1, ramp(f, cRain, tCrowd)), 540, 960)}`}>
          <Sensed k={1} id="rain"><Street f={f} wet /><Rain f={f} n={320} op={0.9} /></Sensed>
          <Dark k={0.42} />
          <Rain f={f + 7} n={120} op={0.5} seed={9} />
          <IRPulse x={540} y={1800} f={f} period={10} maxR={900} k={0.5} />
        </g>
        <POVFrame f={f} noise={nz} label="SIGNAL INTERFERENCE" />
        <Big text="RAIN" k={pop(f - cRain + 2, 8) * (1 - ease(ramp(f, cInter + 10, cInter + 20)))} />
        <Tag x={540} y={340} text="FOG · DUST · RAIN SCATTER THE PULSES" k={ease(ramp(f, cInter + 10, cInter + 20))} c="#ffb8a8" size={28} />
      </g>
    );
  } else if (f < tFace) {
    // ---- crowded hall: too many moving objects
    body = (
      <g>
        <g transform={cam(lerp(1.0, 1.06, ramp(f, tCrowd, tFace)), 540, 1100)}>
          <Sensed k={1} id="hall"><Hall f={f} /></Sensed>
          <Dark k={0.45} />
        </g>
        <POVFrame f={f} noise={0.6} label="TOO MANY MOVING ECHOES" />
      </g>
    );
  } else if (f < tRoad) {
    // ---- close-up of her face as the view breaks up
    const h = 3000;
    body = (
      <g>
        <g transform={cam(lerp(1.0, 1.08, ramp(f, tFace, tRoad)), 540, 820)}>
          <rect x={-400} y={-400} width={1880} height={2720} fill="#0a0e18" />
          <Person {...CAST.seer} x={540} y={820 + h * (690 / 790)} h={h} t={f} mood="worried" />
          <Dark k={0.45} />
          <IRHalo x={475} y={820 - 10 * 3.8} R={34} f={f} k={0.35} />
          <IRHalo x={605} y={820 - 10 * 3.8} R={34} f={f} k={0.35} />
        </g>
        <Static f={f} k={0.5 + 0.3 * Math.sin(f * 0.6)} seed={4} />
      </g>
    );
  } else {
    // ---- POV down a long dark road: echoes fade with distance
    const k = ease(ramp(f, tRoad, tRoad + 10));
    const out = ease(ramp(f, tImpact, tImpact + 6));
    const fade = ease(ramp(f, tImpact + 8, dur - 4));
    const z = lerp(1.0, 1.12, eio(ramp(f, tRoad, tImpact)));
    body = (
      <g transform={out > 0 && out < 1 ? shake(14 * (1 - out)) : undefined}>
        <g transform={cam(z, 540, 1000)}>
          <Sensed k={k} id="road" cx={540} cy={1900}><LongRoad f={f} /></Sensed>
          {/* distance falloff: haze + noise growing toward the horizon */}
          <Dark k={0.4} />
          <rect x={-400} y={560} width={1880} height={760} fill="url(#x45-far)" />
          <clipPath id="s5-far"><rect x={-400} y={560} width={1880} height={520} /></clipPath>
          <g clipPath="url(#s5-far)"><Static f={f} k={0.8} seed={8} /></g>
          <rect x={-400} y={-400} width={1880} height={962} fill="#05070c" />
        </g>
        <POVFrame f={f} label="INFRARED SENSING · FICTIONAL" />
        {/* range gauge */}
        <g opacity={ease(ramp(f, c12 + 6, c12 + 18))}>
          <rect x={940} y={640} width={26} height={600} rx={13} fill="url(#x45-range)" stroke="#cfefff" strokeWidth={2} />
          <text x={920} y={1240} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={26} fill="#dff6ff">CLEAR</text>
          <text x={920} y={950} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={26} fill="#8ac0dc">FAINT</text>
          <text x={920} y={660} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={26} fill="#5a7088">LOST</text>
        </g>
        <Tag x={540} y={300} text="FARTHER = FAINTER ECHO" k={ease(ramp(f, cFaint - 6, cFaint + 6))} c="#ffb8a8" size={34} />
        {out > 0 ? <rect width={1080} height={1920} fill="#ffffff" opacity={0.75 * (1 - ease(ramp(f, tImpact + 2, tImpact + 14))) * out} /> : null}
        {fade > 0 ? <rect width={1080} height={1920} fill="#000" opacity={fade} /> : null}
      </g>
    );
  }

  const titleK = f >= cX - 2 && f < cAnd ? pop(f - cX + 2, 10) : 0;
  void seg;
  return (
    <AbsoluteFill style={{ background: "#02030a" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><NightDefs /><S45Defs /></defs>
        {body}
        {titleK > 0 ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 0)`}>
            <Head lines={["NOT X-RAY", "VISION!"]} k={1} y={0} size={110} c="#ff8a7a" />
          </g>
        ) : null}
        <FilmLook f={f} grain={0.06} />
      </svg>
    </AbsoluteFill>
  );
};
