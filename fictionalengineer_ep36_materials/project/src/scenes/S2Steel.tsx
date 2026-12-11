// S2 BECOME STEEL — Style 34 Art Deco testing bay. Rayan turns to chrome steel (continuous wave from his right hand),
// plants a heavy step, lifts a 2-tonne I-beam overhead, shrugs off flying bolts, then the floor cracks under his weight.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Body, Chevrons, DC, DecoDefs, DecoFan, DecoFrame, DecoText, handWorld, Pose } from "../styles/ep36/mat";
import { clamp, lerp, ramp, sm } from "../styles/ep36/kit";
import { DecoGauge, Dust, IBeam, Porthole, Spark, floorCracks, hexBolt, shake } from "../components/x_s23";
import { wcue } from "../timing";

const FY = 1400, S = 0.85, X = 540;

export const S2Steel: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const tBecome = wcue(2, 3, "S2"), tSteel = wcue(2, 4, "S2");
  const tLift = wcue(3, 2, "S2"), tResist = wcue(3, 6, "S2");
  const tBut = wcue(4, 0, "S2"), tInc = wcue(4, 5, "S2"), tHeavy = wcue(4, 6, "S2");

  const wave = sm(ramp(f, tBecome, tBecome + 50));
  const stepT = tBecome + 46; // heavy step lands
  const lift = sm(ramp(f, tLift - 4, tLift + 30));
  const lower = sm(ramp(f, tBut, tBut + 26));
  const release = sm(ramp(f, tBut + 26, tBut + 36));
  const hitTimes = [tResist + 2, tResist + 12, tResist + 24];
  const sink = sm(ramp(f, tInc - 6, tHeavy + 18)) * 24;
  const cracks = sm(ramp(f, tInc - 4, tHeavy + 24));

  // poses
  const grip = clamp(ramp(f, tLift - 26, tLift - 6));
  let a = lerp(8, 20, grip), b = lerp(8, 0, grip);
  const up = lift * (1 - lower);
  a = lerp(a, 165, up);
  b = b + Math.sin(up * Math.PI) * 70;
  a = lerp(a, 8, release);
  b = lerp(b, 8, release);
  const bob = f < stepT ? -sm(ramp(f, stepT - 14, stepT - 4)) * 22 * (1 - ramp(f, stepT - 4, stepT)) : 0;
  const recoil = hitTimes.reduce((acc, t) => acc + (f >= t && f < t + 10 ? Math.sin(((f - t) / 10) * Math.PI) * 4 : 0), 0);
  const pose: Pose = { la: a, lb: b, ra: a, rb: b, crouch: 0.06 * Math.sin(up * Math.PI) + sink / 200, lean: -recoil * 0.6 };
  const Y = FY + bob + sink;

  // beam: rests on plinths, follows the hands while held
  const lh = handWorld(pose, "l", X, Y, S), rh = handWorld(pose, "r", X, Y, S);
  const held = f >= tLift - 6 && f < tBut + 28;
  const beamY = held ? (lh.y + rh.y) / 2 - 4 : 1052;
  const beamRot = held ? (Math.atan2(rh.y - lh.y, rh.x - lh.x) * 180) / Math.PI : 0;

  const hits: [number, number][] = [[stepT, 16], [tLift + 30, 6], ...hitTimes.map((t) => [t, 5] as [number, number]), [tBut + 26, 9]];
  const rumble = f > tInc - 6 && f < tHeavy + 30 ? Math.sin(f * 2.1) * 3 * (1 - ramp(f, tHeavy + 10, tHeavy + 30)) : 0;
  const sh = shake(f, hits);

  const gaugeV = ramp(f, tInc - 4, tHeavy + 10);
  const mult = 1 + Math.round(sm(gaugeV) * 6.9);
  const chest = { x: X + 20, y: Y - 600 * S };

  return (
    <AbsoluteFill style={{ background: DC.black }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DecoDefs f={f} /></defs>
        <g transform={`translate(${sh.x + rumble} ${sh.y})`}>
          <rect x={-40} y={-40} width={1160} height={2000} fill={DC.black} />
          <DecoFrame>
            {/* back wall: sunburst opens as the steel spreads */}
            <DecoFan cx={540} cy={1060} r0={170} r1={760} open={0.35 + 0.65 * wave} />
            <ellipse cx={540} cy={1000} rx={360} ry={420} fill="url(#dc-glow)" opacity={0.35 + 0.5 * wave} />
            {/* fluted pilasters */}
            {[170, 910].map((x) => <g key={x}>{[0, 1, 2, 3].map((k) => <rect key={k} x={x - 30 + k * 16} y={600} width={8} height={800} fill={k % 2 ? "url(#dc-gold)" : DC.ivory} opacity={k % 2 ? 0.8 : 0.18} />)}</g>)}
            {/* floor */}
            <rect x={0} y={FY} width={1080} height={400} fill="#071a1a" />
            {[0, 30, 72, 132, 214, 330].map((d, i) => <path key={i} d={`M0,${FY + d} H1080`} stroke="url(#dc-goldh)" strokeWidth={i ? 3 : 8} opacity={0.85} />)}
            {Array.from({ length: 13 }, (_, i) => { const x = -660 + i * 200; return <path key={i} d={`M${540 + (x - 540) * 0.25},${FY} L${x},${FY + 360}`} stroke="#d7ae57" strokeWidth={2.5} opacity={0.6} />; })}
            <Chevrons y={1560} n={4} />
          </DecoFrame>
          <DecoText y={330} t="STRENGTH TRIALS · BAY 7" size={30} ls={5} op={0.85} />
          <DecoText y={450} t="STEEL" size={96} ls={18} op={sm(ramp(f, tSteel, tSteel + 14))} />

          {/* floor cracks + sink shadow under the feet */}
          <ellipse cx={X} cy={FY + 6} rx={230} ry={22} fill="#000" opacity={0.5 + 0.3 * cracks} />
          {cracks > 0 ? <g stroke="#000" strokeWidth={9} fill="none" strokeLinecap="round">
            <path d={floorCracks(X - 110, FY + 8, cracks * 2.4, 3)} />
            <path d={floorCracks(X + 110, FY + 8, cracks * 2.4, 9)} />
          </g> : null}
          {cracks > 0 ? <g stroke="#f7e6a8" strokeWidth={2.5} fill="none" opacity={0.8}>
            <path d={floorCracks(X - 110, FY + 6, cracks * 2.4, 3)} />
            <path d={floorCracks(X + 110, FY + 6, cracks * 2.4, 9)} />
          </g> : null}

          {/* Art Deco plinths for the beam */}
          {[300, 780].map((x) => <g key={x}><rect x={x - 32} y={1094} width={64} height={FY - 1094} fill={DC.black} stroke="url(#dc-gold)" strokeWidth={4} /><path d={`M${x - 44},1094 H${x + 44} M${x - 38},1110 H${x + 38}`} stroke="url(#dc-gold)" strokeWidth={5} /><path d={`M${x},1130 V${FY - 20}`} stroke="url(#dc-gold)" strokeWidth={2} /></g>)}

          <Body f={f} x={X} y={Y} s={S} pose={pose} from={f < tBecome ? "human" : wave < 1 ? "human" : "steel"} to="steel" wave={wave} id="s2r"
            expr="neutral" expr2="determined" mix={ramp(f, 20, 40)} mood={f > tInc - 6 ? "surprised" : "determined"} />

          <IBeam x={held ? (lh.x + rh.x) / 2 : X} y={beamY} rot={beamRot} id="s2b" f={f} />

          {/* flying bolts bounce off the steel chest */}
          {hitTimes.map((t, i) => {
            const d = f - t;
            if (d < -14 || d > 26) return null;
            const sx = 1120, sy = 700 + i * 70;
            const tx = chest.x + 30, ty = chest.y + i * 40;
            const p = d < 0 ? 1 + d / 14 : 1;
            const x = d < 0 ? lerp(sx, tx, p) : tx + d * 14;
            const y = d < 0 ? lerp(sy, ty, p) : ty - d * 9 + d * d * 0.9;
            return <path key={i} d={hexBolt(x, y, 18, f * 0.5)} fill="#8a939e" stroke="#2a2f36" strokeWidth={3} />;
          })}
          {hitTimes.map((t, i) => <Spark key={i} f={f} t={t} x={chest.x + 30} y={chest.y + i * 40} />)}

          <Dust f={f} t={stepT} x={X} y={FY} />
          <Dust f={f} t={tBut + 26} x={X} y={FY} spread={300} n={8} />
          {f > tInc ? <Dust f={f} t={tInc + 10} x={X} y={FY + 4} spread={260} c="#c9bf9f" /> : null}

          <DecoGauge x={245} y={860} r={96} v={0.04 + 0.93 * sm(gaugeV)} label="WEIGHT" value={gaugeV >= 1 ? "≈ 8× HEAVIER" : `×${mult}`} op={sm(ramp(f, tBut - 10, tBut + 8))} />
          <Porthole x={850} y={860} r={100} f={f} who="leah" expr="amazed" expr2="worried" mix={sm(ramp(f, tInc - 10, tInc + 10))} k={ramp(f, tSteel + 10, tSteel + 26)} id="s2l" look={[-0.6, 0]} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
