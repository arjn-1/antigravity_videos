// S3 — THE NIGHT IS YOURS. Montage: dark forest (she steps over roots) → unlit cave → city blackout where she
// guides people holding phone lights → nocturnal wildlife watched by a researcher → POV across a dark living room.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { NightDefs, NightCity, Dark, Sensed, IRPulse, POVFrame, Motes, PhoneLight } from "../doc/night";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { ease, eio, lerp } from "../kit/common";
import { wcue } from "../timing";
import { Title, Label, Forest, Fireflies, Cave, Owl, Deer, Fox, LivingRoom } from "../doc/x_s23";

const SweepCut: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const u = (f - at) / 12;
  if (u < 0 || u > 1) return null;
  return <g><circle cx={540} cy={960} r={60 + u * 1300} fill="none" stroke="#cfefff" strokeWidth={26 * (1 - u)} opacity={0.75 * (1 - u)} /><rect width={1080} height={1920} fill="#cfefff" opacity={0.2 * (1 - u)} /></g>;
};

export const S3NightIsYours: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cNight = wcue(5, 5, "S3");
  const cExpl = wcue(6, 0, "S3");      // → cave
  const cNav = wcue(6, 3, "S3");       // → blackout
  const cDisc = wcue(6, 6, "S3");      // → wildlife
  const cWould = wcue(6, 9, "S3");     // → POV living room
  const cuts = [cExpl - 6, cNav - 4, cDisc - 4, cWould - 4];
  const shot = f < cuts[0] ? 0 : f < cuts[1] ? 1 : f < cuts[2] ? 2 : f < cuts[3] ? 3 : 4;
  const titleK = ease(ramp(f, 6, 20)) * (1 - ease(ramp(f, cuts[0] - 16, cuts[0] - 4)));

  let body: React.ReactNode = null;
  if (shot === 0) {
    // ---- A: forest at night — black, then her sensed view sweeps in; she steps over roots
    const pan = f * 2.2;
    const walkX = lerp(420, 640, ramp(f, 0, cuts[0]));
    const step = Math.max(0, Math.sin(f * 0.15)) * 26;
    const h = 780, fy = 1740 - step;
    const head = fy - h * 0.88;
    const z = lerp(1.0, 1.08, ramp(f, 0, cuts[0]));
    const scene = (
      <g transform={cam(z, 540, 1000)}>
        <Forest f={f} pan={pan} />
        <Person {...CAST.seer} x={walkX} y={fy} h={h} walk={f * 0.15} t={f} mood="neutral" />
      </g>
    );
    const k = eio(ramp(f, cNight - 30, cNight + 10));
    body = (
      <g>
        {scene}
        <Dark k={0.95} />
        <Sensed k={k} id="s3for" cx={walkX} cy={head}>{scene}</Sensed>
        <IRPulse x={walkX} y={head} f={f} period={16} maxR={800} k={0.45 * k} />
        <Fireflies f={f} />
      </g>
    );
  } else if (shot === 1) {
    // ---- B: unlit cave, narrow passage, drips and dust
    const t = f - cuts[0];
    const z = lerp(1.0, 1.15, ramp(t, 0, cuts[1] - cuts[0]));
    const scene = (
      <g transform={cam(z, 560, 1100)}>
        <Cave f={f} />
        <Person {...CAST.seer} x={lerp(520, 580, ramp(t, 0, 50))} y={1580} h={560} walk={t * 0.2} t={f} mood="neutral" />
      </g>
    );
    body = (
      <g>
        <Sensed k={1} id="s3cave" cx={540} cy={960}>{scene}</Sensed>
        <Motes f={f} n={70} c="#e8f4ff" op={0.55} />
        <IRPulse x={560} y={1130} f={t} period={14} maxR={600} k={0.4} />
        <Label x={540} y={1740} text="UNLIT CAVE · ZERO LIGHT" s={28} k={ease(ramp(t, 4, 14))} />
      </g>
    );
  } else if (shot === 2) {
    // ---- C: city blackout — she leads people holding phone lights
    const t = f - cuts[1];
    const z = lerp(1.0, 1.06, ramp(t, 0, 60));
    const lead = lerp(560, 660, ramp(t, 0, 60));
    const follow = [{ x: lead - 260, h: 640, ang: -8 }, { x: lead - 440, h: 600, ang: -14 }, { x: lead - 120, h: 560, ang: 10 }];
    body = (
      <g transform={cam(z, 540, 1000)}>
        <NightCity f={f} lights={0} baseY={1150} near />
        {follow.map((p, i) => <Person key={i} outfit="modern" skin={["#c89a78", "#8a5a3a", "#b8865a"][i]} hair={["#5a3a20", "#111", "#3a2a1a"][i]} c={["#6a5a7a", "#7a3a3a", "#3a5a4a"][i]} c2="#2a2a30" beard={i === 1 ? "mustache" : "none"} x={p.x} y={1780 - i * 30} h={p.h} walk={t * 0.22 + i} t={f} aR={60} eR={-40} mood="worried" />)}
        <Dark k={0.6} />
        {follow.map((p, i) => <PhoneLight key={i} x={p.x + p.h * 0.17} y={1780 - i * 30 - p.h * 0.55} ang={p.ang + Math.sin(t * 0.1 + i) * 6} len={420} op={0.6} />)}
        <Sensed k={0.16 + 0.03 * Math.sin(t * 0.3)} id="s3city" cx={lead} cy={1780 - 720 * 0.88}>
          <NightCity f={f} lights={0} baseY={1150} near />
          <Person {...CAST.seer} x={lead} y={1800} h={720} walk={t * 0.22} t={f} aL={-40} eL={-30} mood="neutral" />
        </Sensed>
        <IRPulse x={lead} y={1800 - 720 * 0.88} f={t} period={14} maxR={500} k={0.6} />
        <Label x={540} y={360} text="CITY BLACKOUT" s={32} c="#ffd28a" k={ease(ramp(t, 4, 14))} />
      </g>
    );
  } else if (shot === 3) {
    // ---- D: researcher watching nocturnal wildlife (sensed view)
    const t = f - cuts[2];
    const z = lerp(1.04, 1.0, ramp(t, 0, 60));
    const scene = (
      <g transform={cam(z, 540, 1000)}>
        <Forest f={f} pan={300 + t * 0.6} />
        <Owl x={760} y={720} s={1.1} f={f} />
        <Deer x={lerp(180, 420, ramp(t, 0, 60))} y={1500} s={1.15} walk={t * 0.25} />
        <Fox x={lerp(1000, 760, ramp(t, 0, 60))} y={1700} s={0.9} walk={t * 0.4} />
        <Person outfit="modern" skin="#a87650" hair="#241812" c="#4a5a3a" c2="#2e3328" beard="full" x={120} y={1960} h={1000} aL={40} eL={-60} aR={30} eR={-70} t={f} mood="neutral" />
      </g>
    );
    body = (
      <g>
        <Sensed k={1} id="s3wild" cx={540} cy={960}>{scene}</Sensed>
        <POVFrame f={f} k={0.6} label="WILDLIFE RESEARCH · FICTIONAL IR SIGHT" />
        <Label x={540} y={360} text="NOCTURNAL WILDLIFE" s={32} k={ease(ramp(t, 4, 14))} />
      </g>
    );
  } else {
    // ---- E: POV crossing a dark living room without a light
    const t = f - cuts[3];
    const walk = eio(ramp(t, 0, dur - cuts[3]));
    const bob = Math.sin(t * 0.25) * 6;
    const k = eio(ramp(t, 6, 30));
    const room = <g transform={`translate(0 ${bob})`}><LivingRoom f={f} walk={walk} /></g>;
    body = (
      <g>
        {room}
        <Dark k={0.95} />
        <Sensed k={k} id="s3liv" cx={540} cy={960}>{room}</Sensed>
        <POVFrame f={f} k={ease(ramp(t, 0, 10))} />
        {/* the unused light switch */}
        <Label x={540} y={1740} text="LIGHTS: OFF · VIEW: CLEAR" s={28} k={ease(ramp(t, 40, 54))} />
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><NightDefs /></defs>
        {body}
        <Title k={titleK} sub="WHAT IT WOULD CHANGE" text={"THE NIGHT\nIS YOURS"} y={260} />
        {cuts.map((c, i) => <SweepCut key={i} f={f} at={c} />)}
        <FilmLook f={f} grain={0.05} />
      </svg>
    </AbsoluteFill>
  );
};
