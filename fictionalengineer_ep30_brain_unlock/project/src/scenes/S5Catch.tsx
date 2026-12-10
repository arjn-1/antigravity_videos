// S5 — MORE POWER. MORE PRESSURE. (0:52–1:08). Darker. She works in a busy research lab; then overload: rapid cuts
// of people moving, flashing screens, overlapping conversations, things changing, with a neural web sliding from
// organised to chaotic; she shuts her eyes and holds her head while a COGNITIVE LOAD meter climbs into the red;
// close-up of her tired face; real-science card: the brain uses ~20% of the body's energy; she rests (sleep).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BrainDefs, Brain, NeuralWeb } from "../doc/brain";
import { LabBG, Bubbles, LoadMeter, Lids, EnergyShare, RestIcon } from "../doc/x_s45";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const SKIN = CAST.mind.skin as string;
const WALKERS = [
  { c: "#e8e6e0", c2: "#2a2c32", skin: "#c89a74", hair: "#2a1a10", y: 1500, sp: 5, x0: -200 },
  { c: "#3a5a8a", c2: "#1a1a20", skin: "#7a4e30", hair: "#120c08", y: 1540, sp: -6, x0: 1300 },
  { c: "#8a3a3a", c2: "#2a2a30", skin: "#e0b48c", hair: "#8a6a3a", y: 1470, sp: 4, x0: 300 },
];

/** Her at the lab desk (legs hidden by the desk front). */
const AtDesk: React.FC<{ f: number; head: number; lid: number; walkers?: boolean; busy?: number; dark?: number }> = ({ f, head, lid, walkers = true, busy = 0, dark = 0 }) => {
  const X = 540, Y = 1640, H = 980;
  return (
    <g>
      <LabBG f={f} busy={busy} dark={dark * 0.6} />
      {walkers ? WALKERS.map((w, i) => <Person key={i} outfit="modern" x={((w.x0 + f * w.sp * (1 + busy)) % 1700 + 1700) % 1700 - 300} y={w.y} h={640} c={w.c} c2={w.c2} skin={w.skin} hair={w.hair} walk={f * 0.3 * (1 + busy)} t={f} flip={w.sp < 0} />) : null}
      <Person {...CAST.mind} x={X} y={Y} h={H} t={f} mood={head > 0.5 ? "worried" : "neutral"} aL={lerp(10, 145, head)} aR={lerp(10, 145, head)} eL={lerp(10, -150, head)} eR={lerp(10, -150, head)} />
      <Lids x={X} y={Y} h={H} lid={lid} skin={SKIN} />
      <rect x={-200} y={1330} width={1480} height={700} fill="#222a36" />
      <rect x={-200} y={1330} width={1480} height={16} fill="#3a4658" />
      <rect x={160} y={1250} width={200} height={84} rx={6} fill="#0e1622" stroke="#3a4a60" strokeWidth={4} />
      {dark > 0 ? <rect x={-800} y={-800} width={2700} height={3600} fill="#000" opacity={dark * 0.35} /> : null}
    </g>
  );
};

export const S5Catch: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cOv = wcue(10, 3, "S5") - 4;           // "doesn't mean infinite intelligence"
  const c11 = wcue(11, 0, "S5") - 2;           // "Too much information…"
  const cFace = wcue(11, 7, "S5") - 4;         // "and your brain would still need"
  const cRest = wcue(11, 13, "S5") - 4;        // "energy, sleep, and recovery"
  const titleK = pop(f - 4, 10);
  let shot: React.ReactNode;
  let meter = 0, meterK = 0;
  if (f < cOv) {
    const u = ramp(f, 0, cOv);
    shot = <g transform={cam(lerp(1.0, 1.08, u), 540, 1000)}><AtDesk f={f} head={0} lid={0} busy={0.2 * u} /></g>;
  } else if (f < c11) {
    // rapid overload cuts (every 7 frames)
    const i = Math.floor((f - cOv) / 7) % 5, lf = (f - cOv) % 7;
    const ov = ramp(f, cOv, c11);
    const r = rng(i * 13 + Math.floor((f - cOv) / 7));
    const shots = [
      <g key="ppl"><LabBG f={f} busy={1} />{Array.from({ length: 6 }).map((_, k) => <Person key={k} outfit="modern" x={((k * 230 + f * (k % 2 ? -14 : 12)) % 1500 + 1500) % 1500 - 200} y={1500 + (k % 3) * 60} h={720} c={["#e8e6e0", "#3a5a8a", "#8a3a3a", "#5a7a4a"][k % 4]} c2="#222" skin={["#c89a74", "#7a4e30", "#e0b48c"][k % 3]} hair="#1a1410" walk={f * 0.6} t={f} flip={k % 2 === 1} />)}</g>,
      <g key="scr" transform="translate(540 900) scale(2.2) translate(-540 -560)"><LabBG f={f * 3} busy={1} /></g>,
      <g key="bub"><LabBG f={f} busy={0.8} dark={0.4} /><Bubbles f={f * 3} k={1} n={9} seed={i + 3} /></g>,
      <g key="obj"><rect x={-500} y={-500} width={2100} height={2900} fill="#0e141e" />{Array.from({ length: 14 }).map((_, k) => { const x = r() * 1080, y = (r() * 1500 + lf * 40) % 1600; return <rect key={k} x={x} y={y} width={60 + r() * 80} height={40 + r() * 60} rx={8} fill={["#ffcf5a", "#7fd0ff", "#ff7a6a", "#5affb0"][k % 4]} opacity={0.85} transform={`rotate(${r() * 90 + lf * 8} ${x} ${y})`} />; })}</g>,
      <g key="web"><rect x={-500} y={-500} width={2100} height={2900} fill="#05080f" /><NeuralWeb x={-60} y={200} w={1200} h={1300} f={f * 2} n={60} organised={1 - ov} k={1} hot={ov > 0.4 ? 1 : 0} seed={7} /></g>,
    ];
    shot = <g transform={cam(1.0 + lf * 0.012, 540, 960)}>{shots[i]}</g>;
    meter = lerp(0.3, 0.7, ov); meterK = 1;
  } else if (f < cFace) {
    const u = ramp(f, c11, cFace);
    shot = (
      <g transform={cam(lerp(1.05, 1.25, eio(u)), 540, 1000)}>
        <AtDesk f={f} head={ease(ramp(f, c11, c11 + 16))} lid={ease(ramp(f, c11 + 6, c11 + 16))} busy={1} dark={0.3} />
        <NeuralWeb x={-60} y={200} w={1200} h={1000} f={f * 2} n={50} organised={0.1} k={0.45} hot={1} seed={5} />
        <Bubbles f={f * 2} k={0.6} n={6} seed={4} />
      </g>
    );
    meter = lerp(0.7, 0.98, ease(u)); meterK = 1;
  } else if (f < cRest) {
    const u = ramp(f, cFace, cRest);
    shot = (
      <g transform={cam(lerp(1.0, 1.06, u), 540, 900)}>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#0c111a" />
        <g transform="translate(540 3480)"><Person {...CAST.mind} x={0} y={0} h={3300} t={f} mood="worried" /><Lids x={0} y={0} h={3300} lid={0.55 + 0.1 * Math.sin(f * 0.1)} skin={SKIN} /></g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.3} />
        <g opacity={0.8}><Brain x={860} y={250} s={0.22} f={f} act={{ prefrontal: 0.5, frontal: 0.4, hippocampus: 0.5, occipital: 0.4 }} paths={[1, 3]} holo={1} /></g>
      </g>
    );
    meter = 0.98; meterK = 1 - ramp(f, cFace + 20, cFace + 30);
  } else {
    const u = ramp(f, cRest, dur);
    shot = (
      <g transform={cam(lerp(1.12, 1.0, eio(u)), 540, 1000)}>
        <AtDesk f={f} head={0} lid={1} walkers={false} dark={1} />
        <rect x={-800} y={-800} width={2700} height={3600} fill="#05070c" opacity={0.55 * ease(ramp(f, cRest, cRest + 20))} />
        <RestIcon x={540} y={420} k={ramp(f, cRest + 6, cRest + 20)} f={f} />
      </g>
    );
  }
  const shake = f >= dur - 8 ? (dur - f) * 2 * Math.sin(f * 3) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><BrainDefs /></defs>
        <g transform={`translate(${shake} 0)`}>{shot}</g>
        <LoadMeter x={540} y={1250} level={meter} k={meterK} />
        <EnergyShare x={540} y={1230} k={ramp(f, cFace + 20, cFace + 40) * (1 - ramp(f, cRest + 6, cRest + 14))} f={f} />
        {titleK > 0 ? (
          <g transform={`translate(540 230) scale(${titleK}) translate(-540 -230)`} opacity={1 - ramp(f, c11 - 6, c11)}>
            <text x={540} y={200} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">MORE POWER.</text>
            <text x={540} y={312} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill="#ff7a6a" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">MORE PRESSURE.</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.06} />
        {f >= dur - 6 ? <rect width={1080} height={1920} fill="#fff" opacity={0.7 * (1 - (dur - f) / 6)} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
