// S2 — THE WORLD HAS NO SECRETS (0:09–0:21). Ethan walks a busy street; his eyes light; Style-87 liquid
// reveals open onto three X-ray views: a parked car as Style-59 glass (engine, pistons, transmission, wheels)
// with its wiring glowing as Style-85 traces; a locked door that clears to show the office behind it;
// an office tower turned to glass — floors, moving lifts, people at desks, stairs, glowing electrical risers —
// as the camera tilts up it.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FaceCU } from "../components/faces";
import { Title, lerp, ramp, sm } from "../components/ui";
import { GlassCanvas } from "../styles/glass-product/GlassCanvas";
import { drawGlass } from "../styles/glass-product/glass";
import { CAR_WIRES, DoorFront, RISERS, Street, carShot, doorShot, polyD, projPt, towerShot } from "../styles/glass-product/x_s23";
import { LiquidReveal } from "../styles/liquid-motion/liquid";
import { CircuitDefs, HotRoute, Impulse } from "../styles/circuit-board/circuit";
import { wcue } from "../timing";

const SS = 0.75;
// A tall glass-and-steel office tower seen from the street, tilting up (2.5D perspective).
const TowerFront: React.FC<{ f: number; tilt: number }> = ({ f, tilt }) => {
  const base = 1700 + tilt * 500, top = -900 + tilt * 700;
  const xL = (y: number) => 200 + (base - y) * 0.06, xR = (y: number) => 880 - (base - y) * 0.06;
  const rows = 26;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs><linearGradient id="tf-sky" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#5a8cc0" /><stop offset={1} stopColor="#cfe0ec" /></linearGradient>
        <linearGradient id="tf-gl" x1={0} y1={0} x2={1} y2={0}><stop offset={0} stopColor="#3a5a7e" /><stop offset={0.5} stopColor="#7ea8cc" /><stop offset={1} stopColor="#2e4a6a" /></linearGradient></defs>
      <rect width={1080} height={1920} fill="url(#tf-sky)" />
      <path d={`M${xL(base)},${base} L${xL(top)},${top} L${xR(top)},${top} L${xR(base)},${base} Z`} fill="url(#tf-gl)" />
      {Array.from({ length: rows }).map((_, i) => { const y = base - ((base - top) * i) / rows; return <line key={i} x1={xL(y)} y1={y} x2={xR(y)} y2={y} stroke="#20324a" strokeWidth={6} />; })}
      {Array.from({ length: 9 }).map((_, i) => { const u = i / 8; return <line key={i} x1={xL(base) + (xR(base) - xL(base)) * u} y1={base} x2={xL(top) + (xR(top) - xL(top)) * u} y2={top} stroke="#20324a" strokeWidth={5} />; })}
      <path d={`M${xL(base) + 60},${base} L${xL(top) + 40},${top} L${xL(top) + 120},${top} L${xL(base) + 150},${base} Z`} fill="#fff" opacity={0.12 + 0.04 * Math.sin(f * 0.05)} />
      <rect x={0} y={base} width={1080} height={600} fill="#6a6a66" />
    </svg>
  );
};
const Label: React.FC<{ text: string; k: number; x?: number; y?: number }> = ({ text, k, x = 60, y = 150 }) =>
  k > 0.01 ? (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g opacity={Math.min(1, k)}>
        <rect x={x - 14} y={y - 36} width={text.length * 17.5 + 28} height={52} rx={8} fill="#04121c" opacity={0.6} stroke="#7fdcff" strokeOpacity={0.5} />
        <text x={x} y={y} fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={28} letterSpacing={2} fill="#bfefff">{text}</text>
      </g>
    </svg>
  ) : null;

export const S2Secrets: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cEngine = wcue(2, 4, "S2");
  const cLocked = wcue(3, 2, "S2");
  const cBuild = wcue(4, 3, "S2");
  // --- shot boundaries
  const tFace = 16, tCar = cEngine - 8, tDoorN = cLocked - 30, tDoorX = cLocked - 2, tTowerN = cBuild - 34, tTowerX = cBuild - 4;
  const walk = f * 0.2;
  // normal street: Ethan walks toward the parked car
  const street = <Street f={f} pan={lerp(0, 520, sm(ramp(f, 0, tFace + 10)))} ethan={{ x: lerp(300, 470, ramp(f, 0, tFace + 10)), walk, facing: 0.5 }} />;
  const face = (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, filter: "blur(9px)", transform: "scale(1.15)" }}><Street f={f} pan={520} /></div>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <FaceCU who="ethan" f={f + 300} x={560} y={1000} s={2.2} expr="excited" glow={sm(ramp(f, tFace + 2, tFace + 12))} look={[0.8, 0.3]} turn={0.25} id="s2f" />
      </svg>
    </AbsoluteFill>
  );
  // --- X-ray shots
  const carK = sm(ramp(f, tCar, tDoorN));
  const car = carShot(f, carK);
  const carView = (
    <AbsoluteFill>
      <GlassCanvas f={f} ss={SS} paint={(ctx, t) => drawGlass(f, t, ctx, car)} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <CircuitDefs id="s2c" />
        {CAR_WIRES.map((w, i) => {
          const d = polyD(w.map((p) => projPt(car, SS, p)));
          const head = sm(ramp(f, tCar + 10 + i * 4, tCar + 30 + i * 4));
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="#2a9a68" strokeWidth={5} opacity={0.6 * head} strokeLinejoin="round" />
              <HotRoute id="s2c" d={d} head={head} f={f} w={6} col={i === 0 ? "#ffcf6b" : "#7fffc8"} />
              <Impulse id="s2c" d={d} u={((f * 0.03 + i * 0.27) % 1.3) - 0.1} w={8} />
            </g>
          );
        })}
      </svg>
      <Label text="ENGINE · PISTONS · WIRING" k={ramp(f, tCar + 14, tCar + 24)} />
    </AbsoluteFill>
  );
  const doorK = sm(ramp(f, tDoorX, tTowerN));
  const doorView = (
    <AbsoluteFill>
      <GlassCanvas f={f} ss={SS} paint={(ctx, t) => drawGlass(f, t, ctx, doorShot(f, doorK))} />
      <Label text="LOCKED · ROOM 4B" k={ramp(f, tDoorX + 10, tDoorX + 20)} />
    </AbsoluteFill>
  );
  const towerK = sm(ramp(f, tTowerX, dur));
  const tower = towerShot(f, towerK);
  const towerView = (
    <AbsoluteFill>
      <GlassCanvas f={f} ss={SS} paint={(ctx, t) => drawGlass(f, t, ctx, tower)} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <CircuitDefs id="s2t" />
        {RISERS(towerK).map((w, i) => {
          const d = polyD(w.map((p) => projPt(tower, SS, p)));
          const head = sm(ramp(f, tTowerX + 12 + i * 3, tTowerX + 40 + i * 3));
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="#2a9a68" strokeWidth={i === 0 ? 7 : 4} opacity={0.55 * head} />
              <HotRoute id="s2t" d={d} head={head} f={f} w={i === 0 ? 8 : 5} col="#7fffc8" />
              <Impulse id="s2t" d={d} u={((f * 0.025 + i * 0.13) % 1.3) - 0.1} w={i === 0 ? 10 : 7} col="#ffcf6b" />
            </g>
          );
        })}
      </svg>
      <Label text={`FLOORS 1–9 · LIFTS · POWER`} k={ramp(f, tTowerX + 14, tTowerX + 24)} />
    </AbsoluteFill>
  );
  const doorNormal = <DoorFront f={f} zoom={lerp(1, 1.12, ramp(f, tDoorN, tDoorX + 20))} />;
  const towerNormal = <TowerFront f={f} tilt={sm(ramp(f, tTowerN, tTowerX + 16))} />;
  // --- sequence (each X-ray entered through a liquid boundary)
  let view: React.ReactNode;
  if (f < tFace) view = street;
  else if (f < tCar) view = face;
  else if (f < tDoorN) view = <LiquidReveal f={f} k={sm(ramp(f, tCar, tCar + 18))} cx={620} cy={960} a={face} b={carView} id="s2a" />;
  else if (f < tDoorX) view = <LiquidReveal f={f} k={sm(ramp(f, tDoorN, tDoorN + 14))} cx={540} cy={1400} seed={4} a={carView} b={doorNormal} rim="#ffe7c0" id="s2b" />;
  else if (f < tTowerN) view = <LiquidReveal f={f} k={sm(ramp(f, tDoorX, tDoorX + 18))} cx={685} cy={1050} seed={7} a={doorNormal} b={doorView} id="s2c2" />;
  else if (f < tTowerX) view = <LiquidReveal f={f} k={sm(ramp(f, tTowerN, tTowerN + 14))} cx={540} cy={300} seed={9} a={doorView} b={towerNormal} rim="#e0f0ff" id="s2d" />;
  else view = <LiquidReveal f={f} k={sm(ramp(f, tTowerX, tTowerX + 20))} cx={540} cy={900} seed={11} a={towerNormal} b={towerView} id="s2e" />;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {view}
      <Title lines={[["THE WORLD HAS", "#ffffff"], ["NO SECRETS", "#7fdcff"]]} k={ramp(f, 2, 12) * (1 - ramp(f, tFace + 20, tFace + 28))} y={240} size={70} />
    </AbsoluteFill>
  );
};
