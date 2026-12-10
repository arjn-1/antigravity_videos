// S4 — THE DARK SIDE (0:33–0:47). Ethan is thrilled at first, eyes glowing, darting around a busy mall. Then the
// vision runs away with him: a Style-87 liquid flood opens his X-ray view (Style 59), and wall after wall turns to
// glass — pipes, wiring (Style 85 traces lighting up), people walking in the spaces behind, and another wall behind
// those. He squeezes his eyes shut, but the glow burns through his lids and the layers keep coming, faster and
// faster, until the frame is a cluttered stack of glass. Ends on his panicked face.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FaceCU } from "../components/faces";
import { lerp, ramp, sm } from "../components/ui";
import { GlassCanvas } from "../styles/glass-product/GlassCanvas";
import { drawGlass } from "../styles/glass-product/glass";
import { LidGlow, MallBG, Wiring, mallShot } from "../styles/glass-product/x_s45";
import { Goo, LiquidMask, LiquidReveal, drainBlobs, floodBlobs } from "../styles/liquid-motion/liquid";
import { wcue } from "../timing";

const Blur: React.FC<{ f: number }> = ({ f }) => <MallBG f={f} pan={f * 0.8} blur={16} ethan={false} />;

export const S4Overload: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cTerr = wcue(7, 5, "S4"); // "terrifying"
  const cNever = wcue(8, 2, "S4");
  const cNorm = wcue(8, 7, "S4"); // "normally"
  const cEvery = wcue(9, 0, "S4");
  const cLayer = wcue(9, 5, "S4"); // "layer…"
  const cAnother = wcue(9, 7, "S4"); // "…and another"
  const B0 = 70, C0 = 200, D0 = cEvery, E0 = cAnother + 34;
  // reveal schedule: each time a new wall turns to glass, a liquid flood carries the view to the next layer;
  // floods get shorter and come faster
  const reveals = [B0 + 22, cNever + 8, cNorm - 4, D0 + 6, D0 + 24, cLayer - 12, cLayer, cLayer + 9, cAnother - 4, cAnother + 3, cAnother + 9, cAnother + 14, cAnother + 19, cAnother + 24];
  const lens = [26, 22, 18, 16, 14, 12, 10, 9, 8, 7, 6, 6, 5, 5];
  let n = 0, k = 0, li = -1;
  reveals.forEach((r, i) => { if (f >= r + lens[i]) n = i + 1; else if (f >= r && li < 0) { li = i; k = (f - r) / lens[i]; } });
  const busy = sm(ramp(f, D0, cAnother));
  const push = sm(ramp(f, B0, dur));
  const shake = f > cLayer ? 60 * busy : 0;
  const glassAt = (nn: number) => (
    <GlassCanvas f={f} ss={0.7} paint={(ctx, t) => drawGlass(f, t, ctx, mallShot(f, nn, push, shake))} />
  );
  // ----- shot A: ECU, eyes glowing and darting, thrilled → frightened
  if (f < B0) {
    const fx = 540, fy = 980;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Blur f={f} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <FaceCU who="ethan" f={f} x={fx} y={fy} s={lerp(2.3, 2.55, f / B0)} expr="excited" expr2="fear" mix={sm(ramp(f, cTerr - 6, cTerr + 14))}
            glow={1} look={[Math.sin(f * 0.18) * 0.9, Math.cos(f * 0.13) * 0.4]} turn={Math.sin(f * 0.05) * 0.25} id="s4a" />
        </svg>
      </AbsoluteFill>
    );
  }
  // ----- shot C: close-up — he shuts his eyes, the glow and the layers keep coming through the lids
  if (f >= C0 && f < D0) {
    const shut = sm(ramp(f, C0 + 22, C0 + 30));
    const s = lerp(2.1, 2.5, ramp(f, C0, D0));
    const fx = 540, fy = 980;
    const ghost = 0.25 + 0.2 * Math.sin(f * 0.35);
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Blur f={f} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <FaceCU who="ethan" f={f} x={fx} y={fy} s={s} expr="fear" expr2="shock" mix={shut} glow={1 - shut * 0.6} blink={shut} tilt={Math.sin(f * 0.2) * 2 * shut} id="s4c" />
        </svg>
        <LidGlow x={fx} y={fy} s={s} k={shut * (0.8 + 0.2 * Math.sin(f * 0.5))} f={f} />
        <div style={{ position: "absolute", inset: 0, opacity: shut * ghost }}>
          <Wiring f={f} k={1} id="s4cw" seed={9} busy={0.6} />
        </div>
        <Goo id="s4cg" blobs={drainBlobs(f, ramp(f, C0 + 28, D0 + 10), 5)} fill="#9fe6ff" op={0.22 * shut} />
      </AbsoluteFill>
    );
  }
  // ----- shot E: panic — eyes clenched, glow pulsing, layers ghosting over his face
  if (f >= E0) {
    const s = lerp(2.3, 2.7, ramp(f, E0, dur));
    const fx = 540, fy = 990;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.55 }}>{glassAt(reveals.length)}</div>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: 0.92 }}>
          <FaceCU who="ethan" f={f} x={fx + Math.sin(f * 1.3) * 4} y={fy} s={s} expr="shock" expr2="fear" mix={0.5 + 0.5 * Math.sin(f * 0.2)} blink={1} glow={0.4} tilt={Math.sin(f * 0.3) * 3} id="s4e" />
        </svg>
        <LidGlow x={fx} y={fy} s={s} k={0.75 + 0.25 * Math.sin(f * 0.7)} f={f} />
        <Wiring f={f} k={0.45} id="s4ew" seed={13} busy={1} />
        <Goo id="s4eg" blobs={drainBlobs(f, ramp(f, E0, dur), 9)} fill="#9fe6ff" op={0.3} />
        <div style={{ position: "absolute", inset: 0, background: "#000", opacity: ramp(f, dur - 8, dur) * 0.8 }} />
      </AbsoluteFill>
    );
  }
  // ----- shots B and D: the mall, then the X-ray layers, wall after wall
  const mall = <MallBG f={f} pan={(f - B0) * 1.2} lookT={f * 0.06} />;
  let view: React.ReactNode;
  if (n === 0 && li < 0) view = mall;
  else if (n === 0) view = <LiquidReveal f={f} k={sm(k)} cx={560} cy={820} a={mall} b={glassAt(1)} id="s4r0" seed={2} />;
  else if (li >= 0) {
    const blobs = floodBlobs(f, sm(k), 540 + Math.sin(li * 2.1) * 260, 900 + Math.cos(li * 1.7) * 380, li + 3);
    view = (
      <>
        {glassAt(n)}
        <Goo id={`s4rim${li % 2}`} blobs={floodBlobs(f, Math.min(1, sm(k) * 1.05 + 0.02), 540 + Math.sin(li * 2.1) * 260, 900 + Math.cos(li * 1.7) * 380, li + 3)} fill="#bfefff" op={0.45} blur={14} shine={1.1} />
        <LiquidMask blobs={blobs} f={f}>{glassAt(n + 1)}</LiquidMask>
      </>
    );
  } else view = glassAt(n);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {view}
      <Wiring f={f} k={(n > 0 || li >= 0 ? 0.35 : 0) + busy * 0.4} id="s4bw" seed={5 + (n % 3)} busy={busy} />
      {f > D0 ? <Goo id="s4dg" blobs={drainBlobs(f, ((f - D0) / 40) % 1, n)} fill="#9fe6ff" op={0.12 + 0.18 * busy} /> : null}
      {/* his glowing eyes in a small inset, the "slow orbit" reaction during the reveal */}
      {f >= B0 + 50 && f < C0 ? (
        <div style={{ position: "absolute", left: 640, top: 160, width: 380, height: 380, borderRadius: 190, overflow: "hidden", border: "4px solid #bfefff", boxShadow: "0 0 30px #7fd4ff", opacity: sm(ramp(f, B0 + 50, B0 + 62)) }}>
          <svg width={380} height={380} viewBox="0 0 380 380">
            <rect width={380} height={380} fill="#2a3442" />
            <FaceCU who="ethan" f={f} x={190 + Math.sin(f * 0.04) * 12} y={250} s={1.25} expr="excited" expr2="fear" mix={sm(ramp(f, cNorm - 10, cNorm + 10))} glow={1} look={[Math.sin(f * 0.15), 0]} turn={Math.sin(f * 0.03) * 0.5} id="s4in" />
          </svg>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
