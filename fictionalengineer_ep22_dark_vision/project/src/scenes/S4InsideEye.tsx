// S4 — YOUR EYES BECOME BIOLOGICAL SENSORS. Line 7 (REAL SCIENCE): normal eyes need light — rays focus on the
// retina; with zero light the retina goes dark. Line 8: push through the pupil into a cross-section where a
// FICTIONAL infrared emitter ring + sensor band appear; pulses leave the eye toward a tree and a chair.
// Line 9: reflections return to the sensors, travel the optic pathway to the brain, which builds a depth
// picture of a room (points → wireframe).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, cam } from "../doc/kit";
import { NightDefs, IRHalo } from "../doc/night";
import { MemDefs, Eye, Threads } from "../doc/memory";
import { S45Defs, LabBG, Head, Tag, EyeSection, ChairShape, TreeShape, Beam, HeadProfile, WireRoom } from "../doc/x_s45";
import { clamp, ease, eio, lerp, ramp } from "../kit/common";
import { wcue } from "../timing";

const SC = "S4";

export const S4InsideEye: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cNormal = wcue(7, 5, SC), cZero = wcue(7, 10, SC), cNothing = wcue(7, 14, SC);
  const cSo = wcue(8, 0, SC), cFict = wcue(8, 3, SC), cSend = wcue(8, 10, SC), cOut = wcue(8, 14, SC);
  const cRefl = wcue(9, 0, SC), cRet = wcue(9, 2, SC), cBrain = wcue(9, 5, SC), cRecon = wcue(9, 7, SC), cWorld = wcue(9, 9, SC);

  // phase weights
  const aK = ease(ramp(f, cNormal - 10, cNormal + 4));                  // eye close-up → diagram
  const toB = ramp(f, cSo, cSo + 34);                                    // push through the pupil
  const bK = ease(ramp(f, cSo + 22, cSo + 34));
  const cK = ease(ramp(f, cBrain - 14, cBrain + 2));                    // → head + brain

  // ---------- phase 0: her eye in the dark ----------
  const phase0 = aK < 1 ? (
    <g opacity={1 - aK} transform={cam(lerp(1.0, 1.5, ramp(f, 0, cNormal)), 540, 860)}>
      <rect x={-200} y={-200} width={1480} height={2320} fill="#05070c" />
      <Eye x={540} y={860} R={340} dil={0.85} skin="#5a3c28" />
      <rect x={-200} y={-200} width={1480} height={2320} fill="#020308" opacity={0.55} />
      <IRHalo x={540} y={860} R={380} f={f} k={0.25} />
    </g>
  ) : null;

  // ---------- phase A: REAL SCIENCE cross-section ----------
  const light = ease(ramp(f, cNormal - 4, cNormal + 10)) * (1 - ease(ramp(f, cZero, cZero + 12)));
  const darkLabel = ease(ramp(f, cZero + 4, cZero + 16));
  const zA = lerp(1.0, 1.05, ramp(f, cNormal, cSo)) * lerp(1, 7, eio(toB));
  const fcA = { x: lerp(560, 560 - 300 * 0.74, eio(toB)), y: 860 };
  const phaseA = aK > 0 && bK < 1 ? (
    <g opacity={aK * (1 - bK)}>
      <LabBG f={f} />
      <g transform={cam(zA, fcA.x, fcA.y)}>
        <circle cx={-60} cy={860} r={260} fill="url(#x45-focus)" opacity={0.5 * light} />
        <EyeSection cx={560} cy={860} R={300} f={f} light={light} labels={ease(ramp(f, cNormal + 6, cNormal + 20)) * (1 - toB)} />
        <rect x={-400} y={-400} width={1880} height={2720} fill="#000" opacity={0.35 * darkLabel} />
      </g>
      <g opacity={1 - ease(toB * 2)}>
        <Head kicker="REAL SCIENCE" kc="#ffd98a" lines={darkLabel > 0.5 ? ["NO LIGHT,", "NO VISION"] : ["NORMAL EYES", "NEED LIGHT"]} k={ease(ramp(f, cNormal - 2, cNormal + 10))} y={260} size={74} c={darkLabel > 0.5 ? "#ff9a8a" : "#fff4d8"} />
        {/* what the brain receives */}
        <g transform="translate(540 1720)">
          <rect x={-170} y={-80} width={340} height={160} rx={10} fill="#0a0c12" stroke="#cfd8e4" strokeWidth={3} />
          <g opacity={light}>
            <rect x={-166} y={-76} width={332} height={152} rx={8} fill="#e8c88a" />
            <rect x={-166} y={10} width={332} height={66} fill="#8a6a4a" />
            <path d="M-120,10 L-120,-50 L-40,-50 L-40,10 M60,10 L60,-30 L130,-30 L130,10" stroke="#5a3a2a" strokeWidth={10} fill="none" />
            <circle cx={110} cy={-50} r={18} fill="#fff6d0" />
          </g>
          <text x={0} y={-100} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={22} letterSpacing={4} fill="#cfd8e4">WHAT YOU SEE</text>
        </g>
      </g>
    </g>
  ) : null;

  // ---------- phase B: the FICTIONAL emitter + sensors ----------
  const ex = 800, ey = 860, eR = 230;
  const fict = ease(ramp(f, cFict - 4, cFict + 16));
  const send = ease(ramp(f, cSend - 6, cSend + 6));
  const treeP: [number, number] = [235, 710], chairP: [number, number] = [215, 1110];
  const emit: [number, number] = [ex - eR * 1.05, ey];
  const litTree = ease(ramp(f, cSend + 22, cSend + 34)), litChair = ease(ramp(f, cSend + 28, cSend + 40));
  const refl = ease(ramp(f, cRefl - 4, cRefl + 8));
  const sensors = ease(ramp(f, cRefl + 10, cRet + 6));
  const nerve = ease(ramp(f, cRet, cRet + 14));
  const zB = lerp(1.25, 1.0, eio(ramp(f, cSo + 22, cSo + 60))) * lerp(1, 1.04, ramp(f, cSo + 60, cBrain));
  const phaseB = bK > 0 && cK < 1 ? (
    <g opacity={bK * (1 - cK)}>
      <LabBG f={f} />
      <g transform={cam(zB, 560, 900)}>
        <TreeShape x={treeP[0]} y={treeP[1] + 200 * 0.8} s={0.8} k={litTree} f={f} />
        <ChairShape x={chairP[0]} y={chairP[1] + 100} s={1.0} k={litChair} />
        <Beam a={emit} b={treeP} f={f} k={send * (1 - refl * 0.6)} />
        <Beam a={emit} b={chairP} f={f + 13} k={send * (1 - refl * 0.6)} />
        <Beam a={[emit[0] + 10, emit[1] + 120]} b={[330, 1300]} f={f + 7} k={send * 0.6 * (1 - refl * 0.6)} n={3} />
        <Beam a={treeP} b={[ex - eR * 0.75, ey - 10]} f={f} k={refl} c="#9fe8ff" speed={0.035} />
        <Beam a={chairP} b={[ex - eR * 0.75, ey + 10]} f={f + 9} k={refl} c="#9fe8ff" speed={0.035} />
        <EyeSection cx={ex} cy={ey} R={eR} f={f} fict={fict} glowSensors={sensors} nerve={nerve} />
      </g>
      <Head kicker="FICTIONAL ABILITY" kc="#ff9a8a" lines={["YOUR EYES BECOME", "BIOLOGICAL SENSORS"]} k={ease(ramp(f, cFict - 2, cFict + 12))} y={250} size={68} />
      <g opacity={fict}>
        <Tag x={540} y={1660} text="FICTIONAL INFRARED EMITTER + SENSORS" c="#ffb8a8" size={28} />
        <Tag x={540} y={1704} text="(NOT A REAL ORGAN)" c="#ffb8a8" size={24} />
      </g>
      <Tag x={540} y={1770} text={refl > 0.5 ? "● REFLECTED SIGNALS RETURN" : "● INVISIBLE INFRARED PULSES OUT"} k={Math.max(send, refl)} c={refl > 0.5 ? "#9fe8ff" : "#ff8a78"} size={24} />
    </g>
  ) : null;

  // ---------- phase C: optic pathway → brain → depth picture ----------
  const path = ease(ramp(f, cBrain - 8, cBrain + 10));
  const cortex = ease(ramp(f, cBrain + 6, cRecon));
  const room = ramp(f, cRecon - 4, cWorld + 40);
  const zC = lerp(1.08, 1.0, eio(ramp(f, cBrain - 14, dur)));
  const cortexG = { x: 600 + 175 * 0.95, y: 1090 - 70 * 0.95 };
  const phaseC = cK > 0 ? (
    <g opacity={cK}>
      <LabBG f={f} />
      <g transform={cam(zC, 540, 960)}>
        <HeadProfile x={600} y={1090} s={0.95} f={f} path={path} cortex={cortex} />
        <Threads pts={[{ x: 260, y: 700 }, { x: 540, y: 620 }, { x: 820, y: 700 }]} from={cortexG} f={f} k={cortex * 0.8} c="#9fe8ff" />
        <rect x={150} y={330} width={780} height={420} rx={16} fill="#06101c" opacity={0.75 * ease(ramp(f, cRecon - 6, cRecon + 6))} stroke="#5fd4ff" strokeWidth={2} strokeOpacity={0.5} />
        <WireRoom x={190} y={370} w={700} h={340} k={room} f={f} />
      </g>
      <Tag x={540} y={300} text="FICTIONAL · BRAIN BUILDS A DEPTH PICTURE" k={ease(ramp(f, cRecon - 6, cRecon + 8))} c="#9fe8ff" size={26} />
      <Tag x={540} y={1680} text="SIGNALS → OPTIC PATHWAY → VISUAL CORTEX" k={path} c="#cfefff" size={24} />
    </g>
  ) : null;

  const flash = 0.5 * clamp(1 - Math.abs(f - (cSo + 26)) / 8);
  return (
    <AbsoluteFill style={{ background: "#04060c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><NightDefs /><MemDefs /><S45Defs /></defs>
        {phase0}
        {phaseA}
        {phaseB}
        {phaseC}
        {flash > 0 ? <rect width={1080} height={1920} fill="#dff6ff" opacity={flash} /> : null}
        <FilmLook f={f} grain={0.05} />
      </svg>
    </AbsoluteFill>
  );
};
