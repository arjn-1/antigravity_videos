// S1 — THE ULTIMATE HUMAN ABILITY (0:00–0:09). Style 21 cel + Style 16 boil.
// Extreme close-up of Adrian's hand in a dark room: a blue-white glow runs across the fingertips, particles stream
// up the finger, and the missing index fingertip rebuilds inside a boiling blueprint outline; a cinematic flash.
// Quick cut to his eyes; slow push-in on his astonished face; the title.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, indexTip } from "../components/cel";
import { AN, CelBloom, CelDefs, CelGrain, Ink, Star4, Title, celJit, hash, held3, lerp, ramp, sm } from "../styles/ep34/styles";
import { wcue } from "../timing";

export const DarkRoom: React.FC<{ f: number; beam?: number }> = ({ f, beam = 1 }) => (
  <g>
    <defs>
      <linearGradient id="dr-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0a1c" /><stop offset="0.6" stopColor="#1a1436" /><stop offset="1" stopColor="#0a0814" /></linearGradient>
      <linearGradient id="dr-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9fd0ff" stopOpacity={0.32} /><stop offset="1" stopColor="#9fd0ff" stopOpacity={0} /></linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#dr-bg)" />
    <g filter="url(#an-paint)" opacity={0.6} transform={`translate(${-f * 0.2} 0)`}>
      <ellipse cx={300} cy={500} rx={420} ry={40} fill="#3a3a8a" />
      <ellipse cx={860} cy={760} rx={380} ry={50} fill="#4a2a7a" />
      <ellipse cx={420} cy={1180} rx={480} ry={44} fill="#2a2a6a" />
    </g>
    <path d="M760,0 L1080,0 L1080,260 L120,1920 L-200,1920 Z" fill="url(#dr-beam)" opacity={beam} />
  </g>
);

// Particles streaming along the finger to the fingertip (the repo's motes, steered).
const Stream: React.FC<{ f: number; from: { x: number; y: number }; to: { x: number; y: number }; k: number; n?: number }> = ({ f, from, to, k, n = 46 }) => (
  <g style={{ mixBlendMode: "screen" }}>
    {Array.from({ length: n }, (_, i) => {
      const t = (f * 0.022 + hash(i * 3.1)) % 1;
      const side = (hash(i * 7.7) - 0.5) * 220 * (1 - t);
      const x = lerp(from.x + side, to.x, t * t) + Math.sin(f * 0.2 + i) * 6 * (1 - t);
      const y = lerp(from.y, to.y, t);
      return <circle key={i} cx={x} cy={y} r={(2 + hash(i) * 4) * (0.6 + t)} fill={i % 3 ? "#bfe8ff" : "#ffffff"} opacity={k * Math.sin(t * Math.PI) * 0.9} />;
    })}
  </g>
);

export const S1Fingertip: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = held3(f);
  const j = celJit(f);
  const cTitle = wcue(0, 4, "S1"); // "regrow"
  const cFin = wcue(1, 1, "S1"); // "finger"
  // shots
  const HAND_END = 74, EYES_END = 104;
  const glowRun = sm(ramp(sf, 3, 30));
  const tipK = lerp(0.02, 1, sm(ramp(sf, 18, 66)));
  const flash = ramp(f, 64, 69) * (1 - ramp(f, 69, 80));
  if (f < HAND_END) {
    const h = { x: 540 + j.x, y: 1500 + j.y, s: 2.5, rot: -4, curl: [0.15, 0, 0.08, 0.1, 0.14], spread: 0.5 };
    const tip = indexTip(h, tipK);
    const full = indexTip(h, 1);
    const wrist = { x: 540, y: 1700 };
    // the blueprint: the missing tip's outline, boiling, in blue-white
    const bp = `M${full.x - 52},${full.y + 120} L${full.x - 52},${full.y + 8} Q${full.x},${full.y - 62} ${full.x + 52},${full.y + 8} L${full.x + 52},${full.y + 120}`;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><CelDefs f={f} /></defs>
          <g id="s1a">
            <DarkRoom f={f} />
            <g transform={`translate(540 1100) scale(${lerp(1, 1.06, f / HAND_END)}) translate(-540 -1100)`}>
              <Hand {...h} back glow={glowRun * (0.6 + 0.4 * Math.sin(f * 0.3))} skin="#b97c55" skinS="#7c4a33" />
              {/* glow sweeping across the fingertips */}
              <g style={{ mixBlendMode: "screen" }}>
                {[0, 2, 3, 4].map((i) => {
                  const p = indexTip({ ...h, curl: h.curl, spread: h.spread }, 1);
                  void p;
                  return null;
                })}
                <ellipse cx={lerp(300, 820, glowRun)} cy={lerp(560, 640, glowRun)} rx={160} ry={60} fill="#bfe8ff" opacity={0.35 * (1 - ramp(f, 30, 40))} filter="url(#an-air)" />
              </g>
              {tipK < 0.999 ? <g opacity={0.9}><Ink d={bp} w={7} f={f} k={2} c="#9fdcff" amp={1.6} /></g> : null}
              <circle cx={tip.x} cy={tip.y} r={36 + 8 * Math.sin(f * 0.4)} fill="#dff4ff" opacity={0.65 * (1 - ramp(f, 66, 74))} filter="url(#an-air)" />
              {/* layered structures around the forming tip: rings of the blueprint closing in */}
              {[0, 1, 2].map((k) => {
                const r = lerp(120, 30, sm(ramp(sf, 18 + k * 12, 52 + k * 6)));
                return <ellipse key={k} cx={tip.x} cy={tip.y + 10} rx={r} ry={r * 0.5} fill="none" stroke={k === 1 ? "#ffffff" : "#8fd6ff"} strokeWidth={3} opacity={0.7 * ramp(sf, 18 + k * 12, 24 + k * 12) * (1 - ramp(f, 62, 70))} />;
              })}
              <Stream f={f} from={wrist} to={tip} k={ramp(f, 10, 20) * (1 - ramp(f, 62, 70))} />
            </g>
          </g>
          <CelBloom href="s1a" op={0.8} />
          {flash > 0 ? <g filter="url(#an-glint)" style={{ mixBlendMode: "screen" }}><Star4 x={full.x} y={full.y} s={1.6 * flash} rot={f * 2} /><rect width={1080} height={1920} fill="#eaf6ff" opacity={flash * 0.6} /></g> : null}
          <CelGrain />
        </svg>
      </AbsoluteFill>
    );
  }
  if (f < EYES_END) {
    // quick cut to his eyes
    const s = lerp(5.2, 4.8, ramp(f, HAND_END, EYES_END));
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><CelDefs f={f} /></defs>
          <g id="s1b">
            <DarkRoom f={f} beam={0.6} />
            <CelFace who="adrian" f={sf} x={540 + j.x} y={960 + 28 * s + j.y} s={s} expr="surprised" glow={0.5 * (1 - ramp(f, HAND_END, EYES_END))} look={[0, 0.6]} boil id="s1e" light="#9fd0ff" />
          </g>
          <CelBloom href="s1b" op={0.6} />
          <CelGrain />
        </svg>
      </AbsoluteFill>
    );
  }
  // slow push-in toward his astonished face; his regrown hand raised in the foreground
  const pk = sm(ramp(f, EYES_END, dur));
  const s = lerp(1.45, 1.9, pk);
  const raise = sm(ramp(sf, EYES_END, EYES_END + 24));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><CelDefs f={f} /></defs>
        <g id="s1c">
          <DarkRoom f={f} />
          <CelFace who="adrian" f={sf} x={540 + j.x} y={lerp(1000, 1060, pk) + j.y} s={s} expr="surprised" expr2="excited" mix={sm(ramp(f, cFin, cFin + 30)) * 0.4}
            look={[0.55, 0.5]} boil id="s1f" light="#9fd0ff" />
          <Hand x={lerp(980, 900, raise)} y={lerp(2300, 1880, raise)} s={1.35} rot={-14} back curl={[0.1, 0, 0.05, 0.08, 0.12]} spread={0.5} glow={0.25 * (1 - ramp(f, EYES_END, EYES_END + 60))} skin="#b97c55" skinS="#7c4a33" />
        </g>
        <CelBloom href="s1c" op={0.6} />
        <CelGrain />
      </svg>
      <Title lines={[["WHAT IF YOUR BODY", "#ffffff"], ["COULD REGROW ANYTHING?", "#8fdcff"]]} k={ramp(f, Math.max(EYES_END + 2, cTitle - 6), Math.max(EYES_END + 12, cTitle + 4))} y={230} size={62} />
    </AbsoluteFill>
  );
};
