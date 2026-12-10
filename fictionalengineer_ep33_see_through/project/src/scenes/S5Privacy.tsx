// S5 — NOTHING IS PRIVATE (0:47–1:03). A quiet café. Ethan and Maya at a table. His eyes flare; his point of view
// turns the café's walls to glass (Style 59): the kitchen, a storeroom, the empty office upstairs, the street.
// Only rooms and objects, nobody up close. He grows uncomfortable; Maya notices. He looks away, shuts his eyes
// and deliberately switches the power off: the glow dims, the glass view drains away (Style 87), and he opens
// normal eyes. Maya's reassuring look; the two of them back in an ordinary café.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FaceCU } from "../components/faces";
import { Title, lerp, ramp, sm } from "../components/ui";
import { GlassCanvas } from "../styles/glass-product/GlassCanvas";
import { drawGlass } from "../styles/glass-product/glass";
import { CafeBG, LidGlow, cafeShot } from "../styles/glass-product/x_s45";
import { Goo, LiquidMask, LiquidReveal, drainBlobs } from "../styles/liquid-motion/liquid";
import { wcue } from "../timing";

const Warm: React.FC = () => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id="s5bk" cx={0.5} cy={0.4} r={0.8}><stop offset={0} stopColor="#6a4632" /><stop offset={1} stopColor="#241610" /></radialGradient>
      <radialGradient id="s5bo"><stop offset={0} stopColor="#ffd08a" stopOpacity={0.5} /><stop offset={1} stopColor="#ffd08a" stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#s5bk)" />
    {[[200, 360, 120], [860, 300, 90], [940, 1200, 140], [120, 1100, 80]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="url(#s5bo)" />)}
  </svg>
);

export const S5Privacy: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cProb = wcue(10, 3, "S5"); // "problem?"
  const cPriv = wcue(11, 0, "S5");
  const cDis = wcue(11, 3, "S5");
  const cYou = wcue(12, 0, "S5");
  const cNot = wcue(12, 6, "S5"); // "not"
  const cPow = wcue(12, 10, "S5");
  const A1 = 60, B0 = cPriv - 18, C0 = 228, Cm = 262, D0 = Math.max(cYou + 14, 312), E0 = 405;
  // ----- A: two-shot, calm; his eyes flare on "problem?"
  if (f < A1) {
    const glow = sm(ramp(f, cProb - 4, cProb + 8));
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <CafeBG f={f} glow={glow} ethanFacing={0.6} mayaMood="smile" zoom={lerp(1, 1.06, f / A1)} />
      </AbsoluteFill>
    );
  }
  // ----- A2: close on Ethan, glowing eyes looking round the room, growing uneasy
  if (f < B0) {
    const fx = 540, fy = 1000;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Warm />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <FaceCU who="ethan" f={f} x={fx} y={fy} s={2.3} expr="neutral" expr2="confused" mix={sm(ramp(f, A1 + 20, B0))} glow={1}
            look={[Math.sin((f - A1) * 0.05) * 0.9, -0.1]} turn={Math.sin((f - A1) * 0.03) * 0.4} id="s5a" />
        </svg>
      </AbsoluteFill>
    );
  }
  // ----- B: his point of view — the café walls clear to glass
  if (f < C0) {
    const solidity = 1 - sm(ramp(f, cPriv + 4, cDis + 10));
    const yaw = lerp(-10, 12, ramp(f, B0, C0));
    const rev = sm(ramp(f, B0, B0 + 24));
    const cafe = <CafeBG f={f} people={false} zoom={1.1} />;
    const pov = <GlassCanvas f={f} ss={0.7} paint={(ctx, t) => drawGlass(f, t, ctx, cafeShot(f, solidity, yaw))} />;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <LiquidReveal f={f} k={rev} cx={540} cy={760} a={cafe} b={pov} id="s5r" seed={4} />
        <Title lines={[["NOTHING", "#ffffff"], ["IS PRIVATE", "#7fdcff"]]} k={ramp(f, cDis, cDis + 10) * (1 - ramp(f, C0 - 8, C0))} y={250} size={70} />
      </AbsoluteFill>
    );
  }
  // ----- C: Ethan uncomfortable, glancing away; then Maya notices
  if (f < Cm) {
    const fx = 540, fy = 1000;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Warm />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <FaceCU who="ethan" f={f} x={fx} y={fy} s={2.3} expr="confused" expr2="serious" mix={sm(ramp(f, C0, C0 + 30))} glow={1}
            look={[lerp(0.2, -0.9, sm(ramp(f, C0 + 10, C0 + 30))), 0.4]} turn={lerp(0, -0.5, sm(ramp(f, C0 + 10, C0 + 34)))} tilt={-3} id="s5c" />
        </svg>
      </AbsoluteFill>
    );
  }
  if (f < D0) {
    const fx = 540, fy = 1000;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Warm />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <FaceCU who="maya" f={f} x={fx} y={fy} s={2.3} expr="neutral" expr2="confused" mix={sm(ramp(f, Cm + 4, Cm + 24))}
            look={[-0.7, 0.1]} turn={-0.25} tilt={4 * sm(ramp(f, Cm + 10, Cm + 30))} id="s5m" />
        </svg>
      </AbsoluteFill>
    );
  }
  // ----- D: he shuts his eyes and switches it off: glow dims, the glass drains away, normal eyes open
  if (f < E0) {
    const fx = 540, fy = 1000;
    const shut = sm(ramp(f, D0 + 4, D0 + 12)) * (1 - sm(ramp(f, cPow + 8, cPow + 18)));
    const glow = 1 - sm(ramp(f, D0 + 14, cNot + 14));
    const drain = ramp(f, D0 - 2, cNot + 24);
    const s = lerp(2.2, 2.45, ramp(f, D0, E0));
    const ghost = (
      <div style={{ position: "absolute", inset: 0, opacity: 0.5 }}>
        <GlassCanvas f={f} ss={0.6} paint={(ctx, t) => drawGlass(f, t, ctx, cafeShot(f, 0, 6, "s5d"))} />
      </div>
    );
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Warm />
        {drain < 1 ? <LiquidMask blobs={drainBlobs(f, drain, 7)} invert f={f}>{ghost}</LiquidMask> : null}
        {drain < 1 ? <Goo id="s5dg" blobs={drainBlobs(f, drain, 7)} fill="#9fe6ff" op={0.18} /> : null}
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <FaceCU who="ethan" f={f} x={fx} y={fy} s={s} expr="serious" expr2="exhausted" mix={sm(ramp(f, cPow, cPow + 24))} glow={glow * (1 - shut)} blink={shut} id="s5d" />
        </svg>
        <LidGlow x={fx} y={fy} s={s} k={shut * glow} f={f} />
        <Title lines={[["KNOW WHEN", "#ffffff"], ["NOT TO LOOK", "#ffd23f"]]} k={ramp(f, cNot, cNot + 8)} y={250} size={70} />
      </AbsoluteFill>
    );
  }
  // ----- E: Maya's reassuring look, then the two of them in an ordinary café
  if (f < E0 + 34) {
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Warm />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <FaceCU who="maya" f={f} x={540} y={1000} s={2.3} expr="neutral" expr2="excited" mix={0.4 * sm(ramp(f, E0, E0 + 20))} look={[-0.5, 0]} turn={-0.2} id="s5e" />
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <CafeBG f={f} ethanFacing={0.6} mayaMood="smile" ethanMood="neutral" zoom={lerp(1.08, 1, ramp(f, E0 + 34, dur))} />
    </AbsoluteFill>
  );
};
