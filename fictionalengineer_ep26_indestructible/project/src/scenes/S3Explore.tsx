// S3 — NEW LIMITS OF EXPLORATION (0:23–0:36). "Disaster zones": she picks a careful path through a smoky collapsed
// zone while hi-vis rescuers watch from a distance; "extreme environments": a remote volcanic landscape, lava in the
// distance; "dangerous exploration": deep ocean, a whale glides past as the camera tracks with her (dive helmet +
// air); "places we once considered impossible": outside a spacecraft on a tether, sealed helmet + O2 pack — she still
// needs oxygen.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClimateDefs } from "../doc/climate";
import { OceanDefs, Water, GodRays, Bubbles, Snow as MarineSnow, Rocks, School } from "../doc/ocean";
import { Fog } from "../doc/night";
import { Rubble, Rescuer, Whale, EarthLimb, Spacecraft, Gear, Pill } from "../doc/x_s23";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

export const S3Explore: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cVol = wcue(6, 2, "S3") - 4;        // "extreme environments"
  const cSea = wcue(6, 5, "S3") - 4;        // "dangerous exploration"
  const cSpace = wcue(7, 0, "S3") - 8;      // "Humanity could reach…"
  const titleK = pop(f - 6, 10);

  let shot: React.ReactNode;
  let pill: { t: string; k: number; c?: string } = { t: "", k: 0 };
  if (f < cVol) {
    const u = ramp(f, 0, cVol);
    const sx = lerp(380, 640, u);
    shot = (
      <g transform={cam(lerp(1.08, 1.18, u), 540, 1180)}>
        <Rubble f={f} y={1600} pan={u * 120} />
        <Rescuer x={130} y={1520} h={230} f={f} light />
        <Rescuer x={230} y={1525} h={220} f={f + 5} />
        <Fog f={f} k={0.55} c="#4a4640" y0={700} y1={1700} />
        {/* careful path: she steps across the slabs */}
        <Person {...CAST.iron} x={sx} y={1640 + Math.sin(u * 12) * 6} h={560} t={f} walk={f * 0.18} mood="stern" />
        <Dust f={f} n={50} />
      </g>
    );
    pill = { t: "DISASTER ZONE · SEARCHING A SAFE PATH", k: ramp(f, 12, 20) };
  } else if (f < cSea) {
    const u = ramp(f, cVol, cSea);
    shot = (
      <g transform={cam(lerp(1.0, 1.1, eio(u)), lerp(520, 600, u), 1100)}>
        <rect x={-800} y={-800} width={2700} height={3600} fill="#1a0e10" /><rect x={-800} y={-800} width={2700} height={1600} fill="url(#c-lsky)" />
        <path d="M-200,820 L300,420 L420,450 L520,390 L980,820 Z" fill="#2a1a16" />
        <path d="M480,420 q14,-90 40,-150 q30,60 22,150 Z" fill="#ff8a2a" opacity={0.3 + 0.1 * Math.sin(f * 0.2)} />
        <path d="M520,400 C540,520 600,620 700,820" stroke="#ff5a1a" strokeWidth={14} fill="none" opacity={0.9} />
        <path d="M500,410 C470,540 420,660 360,820" stroke="#ff7a2a" strokeWidth={10} fill="none" opacity={0.85} />
        <rect x={-800} y={800} width={2700} height={400} fill="#1a1210" />
        {[0, 1, 2].map((i) => { const y = 860 + i * 70; let d = `M-200,${y}`; for (let x = -200; x <= 1300; x += 80) d += ` Q${x + 40},${y + Math.sin(x * 0.012 + i + f * 0.03) * 14} ${x + 80},${y}`; return <g key={i}><path d={d} stroke="#ff5a1a" strokeWidth={16 - i * 3} fill="none" opacity={0.85} /><path d={d} stroke="#ffc85a" strokeWidth={5} strokeDasharray="30 50" strokeDashoffset={-f * 2} fill="none" opacity={0.8} /></g>; })}
        <ellipse cx={540} cy={950} rx={900} ry={160} fill="#ff6a2a" opacity={0.15} />
        {/* dark rock ledge in the foreground where she stands, well back from the lava */}
        <path d="M-600,1120 L80,1060 L420,1100 L760,1080 L1700,1160 L1700,2600 L-600,2600 Z" fill="#120c0a" />
        <path d="M-600,1120 L80,1060 L420,1100 L760,1080 L1700,1160" stroke="#3a1a10" strokeWidth={8} fill="none" />
        <Person {...CAST.iron} x={420} y={1330} h={560} t={f} mood="neutral" flip />
      </g>
    );
    pill = { t: "REMOTE VOLCANO · NO HEAT DAMAGE (FICTIONAL)", k: ramp(f, cVol + 8, cVol + 16) };
  } else if (f < cSpace) {
    const u = ramp(f, cSea, cSpace);
    const y = 980 + Math.sin(f * 0.06) * 16;
    shot = (
      <g transform={cam(1.0, 540, 960)}>
        <Water id="s3o" />
        <GodRays f={f} id="s3o" k={0.35} />
        <g transform={`translate(${-u * 300} 0)`}>
          <Rocks y={1720} seed={8} c="#08202e" />
          <School f={f} cx={1100} cy={600} n={24} r={200} kind="silver" s={0.6} />
        </g>
        {/* whale glides past behind her, camera tracks along */}
        <Whale x={lerp(1500, -500, u)} y={720} s={1.1} f={f} flip />
        <g transform={`rotate(-70 540 ${y})`}>
          <Person {...CAST.iron} c="#1e262c" c2="#1e262c" x={540} y={y + 330} h={660} t={f} walk={f * 0.3} aL={150} aR={150} mood="smile" />
          <Gear x={540} y={y + 330} h={660} kind="dive" f={f} />
        </g>
        <Bubbles f={f} x={460} y={y - 120} n={10} spread={20} rise={800} seed={7} />
        <MarineSnow f={f} n={70} op={0.45} />
        <rect x={-800} y={-800} width={2700} height={3600} fill="#000814" opacity={0.3} />
      </g>
    );
    pill = { t: "DEEP OCEAN · BREATHING GEAR ON", k: ramp(f, cSea + 8, cSea + 16) };
  } else {
    const u = ramp(f, cSpace, dur);
    const pull = eio(ramp(f, wcue(7, 6, "S3") - 6, dur));
    const z = lerp(1.25, 0.8, pull);
    const ax = 600 + Math.sin(f * 0.03) * 30, ay = 900 + Math.cos(f * 0.025) * 24;
    shot = (
      <g transform={cam(z, 540, lerp(1000, 1100, pull))}>
        <EarthLimb f={f} cy={3800} R={2300} />
        <Spacecraft x={260} y={640} s={0.7} />
        {/* tether from the spacecraft to her pack */}
        <path d={`M${340},${710} C${420},${820} ${520},${780} ${ax + 40},${ay - 230}`} stroke="#e8e0c8" strokeWidth={4} fill="none" />
        <g transform={`rotate(${-14 + Math.sin(f * 0.02) * 6} ${ax} ${ay})`}>
          <Person {...CAST.iron} c="#e8ecf0" c2="#c8ccd2" x={ax} y={ay + 220} h={440} t={f} aL={40} aR={60} mood="smile" />
          <Gear x={ax} y={ay + 220} h={440} kind="space" f={f} />
        </g>
      </g>
    );
    pill = { t: "STILL NEEDS OXYGEN · O₂ SUPPLY 100%", k: ramp(f, cSpace + 14, cSpace + 24), c: "#5fe07a" };
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ClimateDefs /><OceanDefs d={0.8} id="s3o" /></defs>
        {shot}
        {titleK > 0 ? (
          <g transform={`translate(540 270) scale(${titleK}) translate(-540 -270)`} opacity={1 - ramp(f, cSpace, cSpace + 10)}>
            <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">NEW LIMITS OF</text>
            <text x={540} y={345} textAnchor="middle" fontFamily={SERIF} fontSize={104} fill="#ffd23f" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">EXPLORATION</text>
          </g>
        ) : null}
        <Pill x={540} y={1700} text={pill.t} k={pill.k} c={pill.c} w={pill.t.length * 19 + 90} />
        <FilmLook f={f} grain={0.05} />
        {[cVol, cSea, cSpace].some((c) => f >= c && f < c + 2) ? <rect width={1080} height={1920} fill="#fff" opacity={0.45} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
