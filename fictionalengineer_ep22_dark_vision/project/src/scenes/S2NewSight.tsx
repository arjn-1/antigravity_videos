// S2 — BIOLOGICAL NIGHT VISION. Eye close-up emitting faint (fictional) infrared pulses with echoes returning →
// her POV of a pitch-black bedroom resolving into the sensed view → she walks a dark corridor, each pulse revealing
// it around her → split screen: an ordinary person stumbling vs. her walking straight through.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { NightDefs, Dark, Sensed, IRPulse, Echoes, POVFrame, IRHalo } from "../doc/night";
import { MemDefs, Eye } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";
import { Title, Label, Bedroom, Corridor } from "../doc/x_s23";

const SweepCut: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const u = (f - at) / 14;
  if (u < 0 || u > 1) return null;
  return <g><circle cx={540} cy={960} r={60 + u * 1300} fill="none" stroke="#cfefff" strokeWidth={30 * (1 - u)} opacity={0.8 * (1 - u)} /><rect width={1080} height={1920} fill="#cfefff" opacity={0.25 * (1 - u)} /></g>;
};

export const S2NewSight: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cBio = wcue(2, 5, "S2");
  const cDet = wcue(3, 0, "S2");          // → bedroom POV
  const cRef = wcue(3, 1, "S2");
  const cTurn = wcue(3, 4, "S2");         // → corridor
  const cWhere = wcue(4, 0, "S2");        // → split screen
  const cWalk = wcue(4, 5, "S2");
  const shot = f < cDet - 2 ? 0 : f < cTurn + 8 ? 1 : f < cWhere - 4 ? 2 : 3;
  const titleK = ease(ramp(f, cBio - 12, cBio + 4)) * (1 - ease(ramp(f, cDet - 14, cDet - 2)));

  let body: React.ReactNode = null;
  if (shot === 0) {
    // ---- A: extreme eye close-up
    const z = lerp(1.0, 1.18, eio(ramp(f, 0, cDet)));
    const dil = lerp(0.25, 0.85, eio(ramp(f, 8, 60)));
    const blink = f > 20 && f < 28 ? Math.sin(((f - 20) / 8) * Math.PI) : 0;
    const ex = 540, ey = 980;
    const pts = [{ x: 140, y: 560 }, { x: 960, y: 620 }, { x: 180, y: 1300 }, { x: 930, y: 1350 }, { x: 540, y: 420 }];
    body = (
      <g>
        <rect width={1080} height={1920} fill="#3a2618" />
        <g transform={cam(z, ex, ey)}>
          <Eye x={ex} y={ey} R={240} dil={dil} blink={blink} skin="#7a5236" />
          <rect x={-600} y={-600} width={2300} height={3200} fill="#04070e" opacity={0.42} />
          <IRHalo x={ex} y={ey} R={150} f={f} k={0.55 * ease(ramp(f, 30, 60))} />
        </g>
        <IRPulse x={ex} y={ey} f={f} period={16} maxR={900} k={ease(ramp(f, cBio - 20, cBio + 10))} />
        <Echoes to={{ x: ex, y: ey }} from={pts} f={f} k={ease(ramp(f, cBio + 20, cBio + 40))} />
        <Label x={540} y={1740} text="FICTIONAL ACTIVE INFRARED" s={28} k={ease(ramp(f, cBio + 10, cBio + 24))} />
      </g>
    );
  } else if (shot === 1) {
    // ---- B: POV, pitch-black bedroom → sensed view
    const t = f - cDet;
    const pan = lerp(-30, 40, ramp(f, cDet, cTurn + 8));
    const k = eio(ramp(f, cRef - 4, cRef + 34));
    const room = <g transform={`translate(${-pan} ${-pan * 0.3}) scale(1.05) translate(-27 -40)`}><Bedroom f={f} /></g>;
    body = (
      <g>
        {room}
        <Dark k={0.95} />
        <Sensed k={k} id="s2bed" cx={540} cy={960}>{room}</Sensed>
        <POVFrame f={f} k={ease(ramp(t, 0, 10))} />
        <Label x={540} y={1720} text="PITCH BLACK → CLEAR IMAGE" s={28} k={ease(ramp(f, cRef + 30, cRef + 44))} />
      </g>
    );
  } else if (shot === 2) {
    // ---- C: corridor, third person — each pulse reveals the walls around her
    const t = f - cTurn;
    const h = lerp(760, 900, ramp(t, 0, cWhere - cTurn));
    const fy = 1780, head = fy - h * 0.88;
    const pk = 0.2 + 0.06 * Math.sin(t * 0.25);
    const scene = (
      <g>
        <Corridor scroll={t * 0.03} />
        <Person {...CAST.seer} x={540} y={fy} h={h} walk={t * 0.3} t={f} mood="neutral" />
      </g>
    );
    body = (
      <g>
        {scene}
        <Dark k={0.94} />
        <Sensed k={pk} id="s2cor" cx={540} cy={head}>{scene}</Sensed>
        <IRPulse x={540} y={head} f={t} period={14} maxR={700} k={0.8} />
        <Label x={540} y={1740} text="SHE SEES · THE CORRIDOR IS DARK" s={26} />
      </g>
    );
  } else {
    // ---- D: split screen comparison
    const t = f - cWhere;
    const stumble = Math.sin(t * 0.12) * 18;
    const left = (
      <g transform="translate(-270 0)">
        <Corridor scroll={t * 0.005} />
        <Person outfit="modern" skin="#c89a78" hair="#6a4a2a" c="#7a5a3a" c2="#3a3a48" beard="none" x={540 + stumble} y={1760} h={820} aL={-70 + stumble * 0.5} aR={-64 - stumble * 0.5} eL={-10} eR={-12} walk={t * 0.08} t={f} mood="worried" />
      </g>
    );
    const rightScene = (
      <g transform="translate(270 0)">
        <Corridor scroll={t * 0.03} />
        <Person {...CAST.seer} x={540} y={1760} h={820} walk={t * 0.3} t={f} mood="neutral" />
      </g>
    );
    const div = ease(ramp(t, 0, 10));
    body = (
      <g>
        <clipPath id="s2L"><rect x={0} y={0} width={540} height={1920} /></clipPath>
        <clipPath id="s2R"><rect x={540} y={0} width={540} height={1920} /></clipPath>
        <g clipPath="url(#s2L)">{left}<Dark k={0.72} /></g>
        <g clipPath="url(#s2R)">
          <Sensed k={1} id="s2split" cx={810} cy={900}>{rightScene}</Sensed>
          <IRPulse x={810} y={1040} f={t} period={14} maxR={500} k={ease(ramp(f, cWalk - 6, cWalk + 6)) * 0.7} />
        </g>
        <rect x={537} y={0} width={6} height={1920 * div} fill="#cfefff" />
        <Label x={270} y={460} text="NORMAL EYES" s={30} c="#ffc890" k={div} />
        <Label x={810} y={460} text="FICTIONAL IR SIGHT" s={28} k={div} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><NightDefs /><MemDefs /></defs>
        {body}
        <Title k={titleK} sub="THE NEW WAY OF SEEING" text={"BIOLOGICAL\nNIGHT VISION"} y={260} />
        <SweepCut f={f} at={cDet - 2} />
        <SweepCut f={f} at={cTurn + 8} />
        <SweepCut f={f} at={cWhere - 4} />
        <FilmLook f={f} grain={0.05} />
      </svg>
    </AbsoluteFill>
  );
};
