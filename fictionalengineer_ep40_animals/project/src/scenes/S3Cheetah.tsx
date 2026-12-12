// S3 SPEED — savanna. Alex drops into a crouch and the rig re-forms into a cheetah (hands become forepaws, legs become
// hind legs, a tail grows from the spine). Low tracking camera through the grass: rotary gallop, flexing spine, dust.
// Then it slows, stops and pants — a sprint can't last.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CreatureCanvas } from "../styles/ep40/creature/CreatureCanvas";
import { LIGHTS, Shot, cheetah, human, morph, still, toScreen, xform } from "../styles/ep40/creature/creature";
import { Acacia, Clouds, Grass, Label, Ranges, Sky, Vignette, clamp, hash, lerp, ramp, sm } from "../styles/ep40/creature/env";

const W = 1080, H = 1920;
const M0 = 44, M1 = 126, RUN = 120, SLOW = 286, STOP = 322;
// gait phase and speed as functions of frame (integrated so the phase never jumps)
const speedAt = (f: number) => sm(ramp(f, RUN, RUN + 30)) * (1 - sm(ramp(f, SLOW, STOP)));
const phaseAt = (f: number) => { let p = 0; for (let k = RUN; k < f; k++) p += 0.12 + 0.36 * speedAt(k); return p; };
const panAt = (f: number) => { let p = 0; for (let k = RUN; k < f; k++) p += 48 * speedAt(k); return p; };
const CAM = (f: number) => {
  const run = sm(ramp(f, M1 - 20, RUN + 20));
  return { target: [lerp(0, 20, run), lerp(90, 50, run), 0] as [number, number, number], elev: lerp(8, 2.5, run), yaw: lerp(-30, 14, run), dist: 1500, scale: lerp(2.6, 3.3, run), shiftX: lerp(0, 40, run), shiftY: lerp(160, 260, run) };
};
export const S3Cheetah: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const crouch = sm(ramp(f, M0 - 14, M0 + 30));
  const H0 = human({ crouch, lean: lerp(0, 52, crouch), armL: 6, armR: 6, reachF: lerp(0, 70, crouch) });
  const sp = speedAt(f), ph = phaseAt(f);
  const pant = f > STOP ? Math.sin(f * 0.9) : 0;
  const C = xform(cheetah({ ph, run: sp, crouch: lerp(0.9, 0, sm(ramp(f, M1, RUN + 10))), tailUp: 0.2 + sp * 0.2, headUp: -sp * 0.3 + pant * 0.05 }), 1.15);
  const mt = sm(ramp(f, M0, M1));
  const m = mt <= 0 ? still(H0) : morph(H0, C, mt);
  const cam = CAM(f);
  const shot: Shot = { m, cam, light: LIGHTS.savanna, frontGlow: [1.5, 1.1, 0.5] };
  const pan = panAt(f);
  // dust: puffs left where the hind paws strike
  const puffs: { x: number; y: number; t: number }[] = [];
  if (f > RUN) {
    for (let k = Math.max(RUN, f - 26); k <= f; k += 2) {
      const s = speedAt(k);
      if (s < 0.15) continue;
      const Ck = xform(cheetah({ ph: phaseAt(k), run: s }), 1.15);
      for (const leg of [4, 5]) {
        const paw = Ck[leg].pts[Ck[leg].pts.length - 1];
        if (paw[1] > 4) continue;
        const sc = toScreen(CAM(k), paw);
        puffs.push({ x: sc.x - (pan - panAt(k)) * 0.95, y: sc.y, t: (f - k) / 26 });
      }
    }
  }
  const shake = sp * 3 * Math.sin(f * 2.1);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Sky id="s3" stops={[[0, "#7fa6c8"], [0.45, "#e9d7b0"], [0.62, "#f4dfb0"]]} sun={{ x: 240, y: 700, r: 34, c: "#fff6dc", glow: "#ffe2a8", k: 0.7 }} />
        <Clouds f={f} y={520} c="#fff4e0" op={0.4} speed={-0.4} seed={9} />
        <g transform={`translate(0 ${shake})`}>
          <Ranges id="s3r" pan={pan} layers={[
            { y: 1120, amp: 120, scale: 300, c: "#b6a68a", seed: 51, par: 0.03 },
            { y: 1170, amp: 60, scale: 200, c: "#a48e64", seed: 53, par: 0.08 },
          ]} />
          {Array.from({ length: 8 }, (_, i) => { const x = ((hash(i * 3) * 1800 - pan * 0.15) % 1800 + 1800) % 1800 - 200; return <Acacia key={i} x={x} y={1176 + hash(i) * 20} s={0.5 + hash(i * 5) * 0.4} c="#4a3e26" />; })}
          <rect y={1180} width={W} height={740} fill="#c9a866" />
          <rect y={1180} width={W} height={740} fill="url(#s3g)" />
          <defs><linearGradient id="s3g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8bf84" /><stop offset="1" stopColor="#8c6a36" /></linearGradient></defs>
          {/* ground streaks give the speed */}
          {Array.from({ length: 50 }, (_, i) => { const y = 1190 + Math.pow(hash(i), 1.6) * 720; const par = 0.3 + (y - 1190) / 720 * 1.6; const x = ((hash(i * 7) * 1400 - pan * par) % 1400 + 1400) % 1400 - 160; const len = 30 + sp * 160 * par; return <path key={i} d={`M${x},${y} h${len}`} stroke={i % 2 ? "#a88a50" : "#e6d2a0"} strokeWidth={3 + par * 3} strokeLinecap="round" opacity={0.6} />; })}
          <Grass y={1250} pan={pan * 0.7} c="#b49a5a" tip="#dcc488" n={70} h={60} f={f} seed={3} />
        </g>
      </svg>
      <svg width={W} height={H} style={{ position: "absolute" }}><DustL pts={puffs} /></svg>
      <CreatureCanvas shot={shot} ss={0.62} style={{ transform: `translateY(${shake}px)` }} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <g transform={`translate(0 ${shake * 1.5})`}><Grass y={1900} pan={pan * 1.8} c="#8a7038" tip="#c8a860" n={40} h={190} f={f} seed={8} sway={2} /></g>
        <Label x={70} y={300} t="CHEETAH" sub="0 → 100 KM/H IN ABOUT 3 SECONDS" k={sm(ramp(f, RUN + 40, RUN + 56)) * (1 - sm(ramp(f, SLOW - 30, SLOW - 14)))} />
        <Label x={70} y={300} t="SPRINTS LAST SECONDS" sub="THEN IT MUST REST" k={sm(ramp(f, STOP - 4, STOP + 10))} c="#ff8a5a" />
        <Vignette k={0.45} id="s3v" />
      </svg>
    </AbsoluteFill>
  );
};
const DustL: React.FC<{ pts: { x: number; y: number; t: number }[] }> = ({ pts }) => (
  <g>{pts.map((p, i) => { const a = clamp(p.t); return <circle key={i} cx={p.x - a * 40} cy={p.y - 10 - a * 50} r={14 + a * 60} fill="#f0dcae" opacity={(1 - a) * 0.6} />; })}</g>
);
