// Strength demonstration reference: the props and their deformation states.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Machine, PaperCup, DoorWithHandle, LiftCar, IBeam, SteelWeight } from "../styles/ep39/strength";
const L: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <text x={x} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#f2efe8">{t}</text>;
export const PropSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "#14171d" }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <text x={540} y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill="#f2efe8">STRENGTH PROPS · DEFORMATION STATES</text>
      <Machine x={270} y={640} s={0.42} bend={0} /><Machine x={810} y={640} s={0.42} bend={1} />
      <L x={270} y={690} t="MACHINE BAR · INTACT" /><L x={810} y={690} t="MACHINE BAR · BENT" />
      <PaperCup x={180} y={960} s={1.2} crush={0} /><PaperCup x={420} y={960} s={1.2} crush={1} lid={false} />
      <L x={300} y={1010} t="PAPER CUP · HELD / CRUSHED" />
      <g transform="translate(800 880) scale(0.22)"><DoorWithHandle x={-700} y={0} s={1} bend={0} /><DoorWithHandle x={700} y={0} s={1} bend={1} /></g>
      <L x={800} y={1100} t="DOOR HANDLE · OK / BENT" />
      <LiftCar x={300} y={1420} s={0.7} lift={0} id="pc0" /><LiftCar x={790} y={1420} s={0.7} lift={140} id="pc1" />
      <L x={540} y={1470} t="CAR · PARKED / LIFTED (SUSPENSION DROOP)" />
      <IBeam x={300} y={1690} L={460} h={70} /><SteelWeight x={800} y={1760} s={0.6} label="10 t" />
      <L x={300} y={1790} t="STEEL I-BEAM" /><L x={800} y={1800} t="TRAINING WEIGHT" />
    </svg>
  </AbsoluteFill>
);
