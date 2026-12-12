// Animal reference sheets (custom style 91 materials on the shared creature rig): side / three-quarter / front views.
import React from "react";
import { AbsoluteFill } from "remotion";
import { CreatureCanvas } from "../styles/ep40/creature/CreatureCanvas";
import { FormName, LIGHTS, formOf, still, morph, human, eagle, Shot } from "../styles/ep40/creature/creature";

const INFO: Record<FormName, { t: string; sub: string; pose: any; target: [number, number, number]; dist: number }> = {
  human: { t: "ALEX · BASE FORM", sub: "the shared rig in human configuration", pose: { armL: 12, armR: 12 }, target: [0, 95, 0], dist: 900 },
  eagle: { t: "GOLDEN EAGLE", sub: "Aquila chrysaetos · ~2 m wingspan · golden nape · hooked yellow-based beak · feathered legs", pose: { spread: 1, glide: 1 }, target: [0, 110, 0], dist: 1000 },
  cheetah: { t: "CHEETAH", sub: "Acinonyx jubatus · solid black spots · ringed tail, white tip · deep chest, small head", pose: { run: 0.0 }, target: [0, 60, 0], dist: 900 },
  dolphin: { t: "BOTTLENOSE DOLPHIN", sub: "Tursiops truncatus · countershaded grey · falcate dorsal fin · horizontal flukes", pose: { ph: 0, amp: 0.3 }, target: [0, 60, 0], dist: 1000 },
  octopus: { t: "COMMON OCTOPUS", sub: "Octopus vulgaris · 8 arms with two rows of suckers · mantle · papillae · camouflage skin", pose: { ph: 0.6, spread: 0.85 }, target: [0, 30, 0], dist: 720 },
};
export const AnimalSheet: React.FC<{ which: FormName }> = ({ which }) => {
  const I = INFO[which];
  const m = still(formOf(which, I.pose));
  const views: { y: number; yaw: number; elev: number; label: string }[] = [
    { y: -560, yaw: 0, elev: 6, label: "SIDE" },
    { y: 0, yaw: 40, elev: 18, label: "THREE-QUARTER" },
    { y: 560, yaw: 90, elev: which === "octopus" ? 35 : 10, label: which === "eagle" ? "FRONT" : "FRONT" },
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#1c2228,#0e1114)" }}>
      {views.map((v, i) => {
        const shot: Shot = { m, cam: { target: I.target, elev: v.elev, yaw: v.yaw, dist: I.dist, scale: which === "octopus" ? 4 : which === "human" ? 2.6 : 3.2, shiftY: v.y }, light: LIGHTS.day };
        return <CreatureCanvas key={i} shot={shot} ss={0.7} k={`v${i}`} />;
      })}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={540} y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={48} fill="#fff">{I.t}</text>
        <text x={540} y={106} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={18} fill="#b9c3cc">{I.sub}</text>
        {views.map((v, i) => <text key={i} x={60} y={960 + v.y - 200} fontFamily="Montserrat" fontWeight={800} fontSize={22} fill="#ffd23f">{v.label}</text>)}
        <text x={540} y={1890} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={16} fill="#7d8790">custom style 91 · Wildlife Documentary Realism · procedural CPU 3D (FictionalEngineer extension)</text>
      </svg>
    </AbsoluteFill>
  );
};
// morph strip: the same rig at 6 points of a transformation
export const MorphSheet: React.FC<{ to: FormName }> = ({ to }) => {
  const A = human({ armL: 12, armR: 12 }), B = formOf(to, INFO[to].pose);
  const ts = [0, 0.2, 0.4, 0.6, 0.8, 1];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#232a33,#0e1114)" }}>
      {ts.map((t, i) => {
        const shot: Shot = { m: morph(A, B, t), cam: { target: [0, 90, 0], elev: 10, yaw: 25, dist: 1300, scale: 2.2, shiftX: (i % 2 ? 1 : -1) * 260, shiftY: -620 + Math.floor(i / 2) * 600 }, light: LIGHTS.golden };
        return <CreatureCanvas key={i} shot={shot} ss={0.6} k={`m${i}`} />;
      })}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={540} y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#fff">{`HUMAN → ${to.toUpperCase()}`}</text>
        <text x={540} y={104} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={18} fill="#b9c3cc">custom style 90 · Creature Morph Cinematic · one rig, every ring re-shaped in order</text>
        {ts.map((t, i) => <text key={i} x={540 + (i % 2 ? 1 : -1) * 260} y={480 + Math.floor(i / 2) * 600} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={22} fill="#ffd23f">{`t = ${t.toFixed(1)}`}</text>)}
      </svg>
    </AbsoluteFill>
  );
};
void eagle;
