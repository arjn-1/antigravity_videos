// S6 BRINGING TIME BACK — Kai breathes, a blue glow gathers at his fingers, he snaps; a slow-motion silkscreen restoration wave
// (style 31); the intersection from S1 comes back to life from the exact frozen state (rain, cars, birds, people, the falling cup);
// Aria smiles and carries on talking, unaware; Kai is relieved.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand, LOOK } from "../components/cel";
import { ramp } from "../styles/ep37/kit";
import { BigDrop, CutDefs, FreezeGrade, NightCity, PaperGrain, Rain, SS, SilkDefs, SsLayer, TimeWave, Vignette, Wave, raysPath, sm, ssJ, lerp, clamp } from "../styles/ep37/time";
import { S1Street, STOP0 } from "./S1Stop";
import { wcue, sceneFrom } from "../timing";

const W = 1080, H = 1920;
export const S6Restart: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const G = f + sceneFrom("S6"); // global frame, so the street continues from S1's frozen state
  const SNAP = wcue(10, 4, "S6");
  const GO = SNAP + 44; // the wave reaches the wide shot
  const C1 = GO, C2 = wcue(12, 0, "S6") - 6, C3 = C2 + 74;
  const waves: Wave[] = [
    { f0: STOP0, cx: 690, cy: 1500, speed: 34, kind: "stop" },
    { f0: sceneFrom("S6") + GO - 8, cx: 880, cy: 1500, speed: 46, kind: "go" },
  ];
  const glow = sm(ramp(f, 8, SNAP - 4));
  const snapK = ramp(f, SNAP - 4, SNAP + 2);
  // middle finger snaps down past the thumb
  const curl = [0.35 + 0.3 * snapK, 0.15, f < SNAP ? 0.25 + 0.2 * snapK : 0.95, 0.5, 0.55];
  const breathe = Math.sin(f * 0.12) * (f < SNAP ? 1 : 0.3);
  // slow-motion wave (B): a poster-print ring that grows slowly
  const B0 = SNAP, B1 = GO;
  const slow = clamp((f - B0) / (B1 - B0));
  const ringR = 40 + 900 * Math.pow(slow, 1.6);
  return (
    <AbsoluteFill style={{ background: "#05080e" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><CutDefs seed={(Math.floor(G / 3) % 5) + 1} /><SilkDefs />
          <radialGradient id="s6-g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#bfe8ff" stopOpacity={0.9} /><stop offset="1" stopColor="#7fd0ff" stopOpacity={0} /></radialGradient>
        </defs>
        {f < SNAP + 2 ? (
          <g>
            {/* still frozen: Kai's face, then his hand */}
            <g opacity={1 - sm(ramp(f, 26, 34))}>
              <S1Street f={G} waves={[waves[0]]} showKai={false} cam={{ s: 1.5, cx: 700, cy: 1150 }} />
              <rect width={W} height={H} fill="#0b1220" opacity={0.45} />
              <CelFace who="kai" f={f} x={540} y={880 + breathe * 4} s={1.45} expr="lonely" expr2="serious" mix={sm(ramp(f, 10, 28))} look={[0, 0.5]} light="#9fdcff" id="s6k" />
            </g>
            <g opacity={sm(ramp(f, 26, 34))}>
              <rect width={W} height={H} fill="#0b1220" />
              <g opacity={0.45}><S1Street f={G} waves={[waves[0]]} showKai={false} cam={{ s: 1.8, cx: 500, cy: 1100 }} /></g>
              <circle cx={560} cy={760} r={260 + glow * 180} fill="url(#s6-g)" opacity={glow * 0.8} />
              <Hand x={540} y={1240} s={1.5} rot={-8} curl={curl} skin={LOOK.kai.skin} skinS={LOOK.kai.skinS} glow={glow} back />
              {Array.from({ length: 12 }, (_, i) => { const a = i * 0.52 + f * 0.05, r = 200 + (i % 3) * 40 + Math.sin(f * 0.1 + i) * 20; return <circle key={i} cx={560 + Math.cos(a) * r} cy={800 + Math.sin(a) * r * 1.2} r={4 + (i % 3) * 2} fill="#d8f2ff" opacity={glow * 0.8} />; })}
              {[[180, 420, 40], [900, 520, 56], [240, 1400, 70], [880, 1300, 48]].map(([x, y, r], i) => <BigDrop key={i} x={x} y={y} r={r} />)}
            </g>
            <FreezeGrade k={1} />
          </g>
        ) : f < B1 ? (
          // slow-motion restoration wave as a silkscreen print
          <g>
            <rect width={W} height={H} fill={SS.navy} />
            <SsLayer seed={1} dx={ssJ(f, 1)} dy={ssJ(f, 2)}><path d={raysPath(560, 820, 22, f * 0.006)} fill={SS.teal} /></SsLayer>
            <SsLayer seed={2} dx={ssJ(f, 3)} dy={ssJ(f, 4)}><path d={raysPath(560, 820, 22, f * 0.006 + 0.07)} fill={SS.gold} opacity={0.75} /></SsLayer>
            <SsLayer seed={3} dx={ssJ(f, 5)} dy={ssJ(f, 6)}>
              <circle cx={560} cy={820} r={ringR + 60} fill="none" stroke={SS.paper} strokeWidth={34} />
              <circle cx={560} cy={820} r={ringR} fill="none" stroke={SS.blue} strokeWidth={46} />
              <circle cx={560} cy={820} r={Math.max(1, ringR - 70)} fill="none" stroke={SS.red} strokeWidth={18} />
            </SsLayer>
            <SsLayer seed={4} dx={ssJ(f, 7)} dy={ssJ(f, 8)}>
              {/* drops in the ring start to fall again: short streaks inside, beads outside */}
              {Array.from({ length: 70 }, (_, i) => { const x = (i * 97.3) % W, y = (i * 211.7) % H; const d = Math.hypot(x - 560, y - 820); const fall = d < ringR ? (ringR - d) * 0.25 : 0; return d < ringR ? <line key={i} x1={x} y1={y + fall} x2={x - 2} y2={y + fall - 34} stroke={SS.paper} strokeWidth={4} strokeLinecap="round" /> : <circle key={i} cx={x} cy={y} r={5} fill={SS.paper} />; })}
              <g transform="translate(560 820) scale(0.9)"><Hand x={0} y={420} s={1.2} rot={-8} curl={[0.65, 0.15, 0.95, 0.5, 0.55]} skin={SS.navy} skinS={SS.navy} lineC={SS.paper} /></g>
            </SsLayer>
            <SsLayer seed={2} multiply dx={ssJ(f, 9)} dy={ssJ(f, 10)}><circle cx={600} cy={860} r={ringR * 0.8} fill={SS.navy} opacity={0.35} /></SsLayer>
          </g>
        ) : f < C2 ? (
          // wide: the city resumes from exactly where it stopped
          <g>
            <S1Street f={G} waves={waves} kaiPose={{ ra: 14, la: 14 }} kaiExpr="surprised" cam={{ s: 1 + (f - C1) * 0.0007, cx: 540, cy: 1300 }} />
            <TimeWave f={G} w={waves[1]} rays={0.6} />
            <FreezeGrade k={1 - sm(ramp(f, C1, C1 + 40))} />
          </g>
        ) : f < C3 ? (
          // Aria, mid-conversation, has no idea
          <g>
            <NightCity f={G} ground={1500} px={-(f - C2) * 1.2} id="s6n" />
            <Rain f={G} n={120} seed={8} size={1.3} op={0.6} />
            <rect width={W} height={H} fill="#0b1220" opacity={0.35} />
            <CelFace who="aria" f={f} x={540} y={900} s={1.45} expr="happy" expr2="excited" mix={0.3 * Math.max(0, Math.sin((f - C2) * 0.08))} talk={0.7} look={[0.4, 0]} turn={0.3} id="s6a" light="#ffcf8a" />
            {/* her coffee cup, steam moving again */}
            <g transform="translate(250 1460)">
              <path d="M-50,-90 L50,-90 L40,60 L-40,60 Z" fill="#f4efe6" stroke="#2a2018" strokeWidth={5} />
              <rect x={-54} y={-110} width={108} height={24} rx={6} fill="#3a2a22" />
              {[0, 1].map((k) => <path key={k} d={`M${-12 + k * 24},-120 q-16,-40 0,-70 q16,-30 0,-60`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.35} transform={`translate(${Math.sin(f * 0.1 + k) * 6} ${-((f * 2 + k * 30) % 40)})`} />)}
            </g>
          </g>
        ) : (
          <g>
            <NightCity f={G} ground={1500} px={-(f - C3) * 1.2 - 90} id="s6m" />
            <Rain f={G} n={120} seed={9} size={1.3} op={0.6} />
            <rect width={W} height={H} fill="#0b1220" opacity={0.35} />
            <CelFace who="kai" f={f} x={540} y={900} s={1.45} expr="happy" expr2="smile" mix={sm(ramp(f, C3 + 20, C3 + 50))} look={[-0.4, 0]} turn={0.2} id="s6r" light="#ffcf8a" />
          </g>
        )}
        <Vignette k={0.5} />
        <PaperGrain op={0.1} />
        <rect width={W} height={H} fill="#000" opacity={ramp(f, dur - 6, dur) * 0.6} />
      </svg>
    </AbsoluteFill>
  );
};
