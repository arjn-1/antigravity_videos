// S3 — Your house becomes a jungle. Claymation from Leo's eye level: carpet fibres tower like a forest,
// a fallen biscuit is a mountain with crumb boulders, a water bottle rises like a tower… then the pet cat:
// giant clay paws thump in, its face fills the frame ("That's a monster!"), Leo bolts behind a giant shoe.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClayDefs, twos } from "../kit/clay";
import { clamp, eio, lerp, ramp, rng } from "../kit/common";
import { Leo } from "../kit/leo";
import { wcue } from "../timing";

const W = 1080, H = 1920;

// clay title (Lilita One with a chunky dark outline + drop)
const ClayTitle: React.FC<{ text: string; f: number; t0: number; y?: number; size?: number; c?: string; out?: number }> = ({ text, f, t0, y = 260, size = 78, c = "#ffd23f", out = 1e9 }) => {
  if (f < t0 || f > out + 8) return null;
  const k = Math.min(1, (f - t0) / 6);
  const s = 0.6 + 0.4 * k + (k < 1 ? 0 : Math.sin((f - t0) * 0.6) * 0.01);
  const o = f > out ? 1 - (f - out) / 8 : 1;
  return (
    <g transform={`translate(540 ${y}) scale(${s})`} opacity={o}>
      <text textAnchor="middle" fontFamily="Lilita One" fontSize={size} fill="#2a1a0c" opacity={0.45} x={6} y={10}>{text}</text>
      <text textAnchor="middle" fontFamily="Lilita One" fontSize={size} fill={c} stroke="#3a2214" strokeWidth={size * 0.12} paintOrder="stroke" strokeLinejoin="round">{text}</text>
    </g>
  );
};

const Fibre: React.FC<{ x: number; h: number; c: string; sway: number; w?: number }> = ({ x, h, c, sway, w = 34 }) => (
  <path d={`M${x - w / 2},1240 Q${x - w / 2 + sway * 0.5},${1240 - h * 0.5} ${x + sway},${1240 - h} Q${x + w / 2 + sway * 0.5},${1240 - h * 0.5} ${x + w / 2},1240 Z`} fill={c} />
);

// clay sky-wall + carpet floor
const Room: React.FC<{ tilt?: number }> = ({ tilt = 0 }) => (
  <g>
    <rect x={-200} y={-200} width={W + 400} height={1500 + tilt} fill="#e8d6b8" />
    <rect x={-200} y={-200} width={W + 400} height={500} fill="#f2e4c8" />
    <rect x={-200} y={1200} width={W + 400} height={1000} fill="#b5523b" filter="url(#clay-bg)" />
  </g>
);

export const S3Jungle: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const t = twos(f);
  const cGig = wcue(7, 4, "S3"), cCarpet = wcue(8, 0, "S3"), cTrees = wcue(8, 4, "S3"), cBisc = wcue(8, 5, "S3"), cMount = wcue(8, 7, "S3");
  const cPet = wcue(8, 10, "S3"), cCat = wcue(8, 11, "S3"), cThats = wcue(9, 0, "S3"), cMonster = wcue(9, 7, "S3");
  const cWho = wcue(10, 0, "S3"), cTiger = wcue(10, 3, "S3");
  const B0 = cCarpet - 4, C0 = cBisc - 4, D0 = cPet - 6, E0 = cThats - 2, F0 = cWho - 8;
  const shot = f < B0 ? "A" : f < C0 ? "B" : f < D0 ? "C" : f < E0 ? "D" : f < F0 ? "E" : "F";
  const leoTalk = f >= cWho && f < cTiger + 24;
  return (
    <AbsoluteFill style={{ background: "#e8d6b8" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><ClayDefs f={f} /></defs>
        {shot === "A" ? (() => {
          // wide: a living room "wilderness" — couch cliff, table-leg trunks, lamp sun, Leo tiny on the carpet plain
          const z = lerp(0.85, 1.1, eio(ramp(f, 0, B0)));
          const lx = lerp(260, 620, ramp(t, 0, B0));
          return (
            <g transform={`translate(540 1000) scale(${z}) translate(-540 -1000)`}>
              <Room />
              <g filter="url(#clay-l)">
                <path d="M-100,1210 V700 Q-100,620 0,620 H360 Q440,620 440,700 V1210 Z" fill="#4a6fb0" />
                <path d="M-100,780 H440 V900 H-100 Z" fill="#3b5c98" />
              </g>
              <g filter="url(#clay-l)">
                <rect x={720} y={500} width={60} height={720} fill="#8a5a32" />
                <rect x={960} y={500} width={60} height={720} fill="#8a5a32" />
                <rect x={660} y={440} width={460} height={70} rx={20} fill="#a06a3a" />
              </g>
              <g filter="url(#clay-m)"><circle cx={900} cy={200} r={90} fill="#ffd86a" /></g>
              <g filter="url(#clay-m)">{Array.from({ length: 16 }, (_, i) => <Fibre key={i} x={-60 + i * 80} h={60 + (i % 3) * 20} c={i % 2 ? "#c4644a" : "#a8463a"} sway={Math.sin(t * 0.08 + i) * 6} w={22} />)}</g>
              <Leo x={lx} y={1230} s={0.32} walk={t * 0.35} face="shock" />
              <ClayTitle text="YOUR HOUSE = A GIANT JUNGLE" f={f} t0={cGig - 4} y={300} size={62} />
            </g>
          );
        })() : null}
        {shot === "B" ? (() => {
          // carpet fibres as a forest of giant trees; Leo weaves between them
          const pan = lerp(0, -260, eio(ramp(f, B0, C0)));
          const r = rng(4);
          const back = Array.from({ length: 14 }, (_, i) => ({ x: i * 95 - 40 + r() * 30, h: 700 + r() * 300, c: ["#b5523b", "#c4644a", "#9e4232"][i % 3] }));
          const front = Array.from({ length: 9 }, (_, i) => ({ x: i * 170 - 60 + r() * 40, h: 900 + r() * 500, c: ["#c96a50", "#a84a38", "#d47a5e"][i % 3] }));
          return (
            <g>
              <Room />
              <g transform={`translate(${pan * 0.5} 0)`} filter="url(#clay-bgS)" opacity={0.85}>
                {back.map((b, i) => <Fibre key={i} x={b.x} h={b.h} c={b.c} sway={Math.sin(t * 0.06 + i) * 18} w={46} />)}
              </g>
              <g transform={`translate(${-pan * 0.3 + 120} 0)`}><Leo x={420} y={1250} s={0.9} walk={t * 0.3} face="smile" /></g>
              <g transform={`translate(${pan} 0)`} filter="url(#clay-l)">
                {front.map((b, i) => <Fibre key={i} x={b.x} h={b.h} c={b.c} sway={Math.sin(t * 0.05 + i * 2) * 26} w={80} />)}
              </g>
            </g>
          );
        })() : null}
        {shot === "C" ? (() => {
          // biscuit mountain with crumb boulders; water-bottle tower behind
          const z = lerp(1.2, 1.0, eio(ramp(f, C0, D0)));
          const climb = eio(ramp(t, C0 + 6, D0 - 4));
          const lx = lerp(200, 520, climb), ly = lerp(1240, 760, Math.sin(climb * Math.PI * 0.5));
          return (
            <g transform={`translate(540 1000) scale(${z}) translate(-540 -1000)`}>
              <Room />
              {/* bottle tower */}
              <g filter="url(#clay-l)" opacity={eio(ramp(f, cMount - 10, cMount + 6)) * 0.95 + 0.05}>
                <rect x={780} y={-40} width={260} height={1260} rx={40} fill="#7fc8e8" opacity={0.85} />
                <rect x={780} y={300} width={260} height={180} fill="#2f7fb8" />
                <rect x={850} y={-160} width={120} height={140} rx={16} fill="#2a5fa8" />
              </g>
              <g filter="url(#clay-l)">
                <path d="M-80,1240 Q120,640 420,620 Q700,640 820,1240 Z" fill="#d9a05a" />
                {[[160, 900], [300, 760], [470, 820], [620, 1000], [380, 1040], [220, 1100]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill="#8a5a2a" />)}
              </g>
              <g filter="url(#clay-m)">
                {[[-20, 1210, 60], [860, 1200, 50], [700, 1220, 36], [80, 1225, 30]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#c98e4a" />)}
              </g>
              <Leo x={lx} y={ly} s={0.55} walk={climb > 0 && climb < 1 ? t * 0.35 : undefined} face={climb >= 1 ? "proud" : "grin"} armR={climb >= 1 ? 160 : 20} />
              <ClayTitle text="BISCUIT MOUNTAIN" f={f} t0={cMount - 2} y={500} size={64} c="#fff3b0" out={D0 - 4} />
            </g>
          );
        })() : null}
        {shot === "D" ? (() => {
          // "...and your pet cat?" — giant paws thump in around Leo, pause
          const p1 = clamp((f - (cCat - 6)) / 8, 0, 1), p2 = clamp((f - (cCat + 14)) / 8, 0, 1);
          const shake = (f >= cCat + 2 && f < cCat + 8) || (f >= cCat + 22 && f < cCat + 28) ? Math.sin(f * 3) * 10 : 0;
          return (
            <g transform={`translate(${shake} 0)`}>
              <Room />
              <g filter="url(#clay-m)">{Array.from({ length: 14 }, (_, i) => <Fibre key={i} x={-60 + i * 90} h={70 + (i % 3) * 30} c={i % 2 ? "#c4644a" : "#a8463a"} sway={Math.sin(t * 0.08 + i) * 6} w={26} />)}</g>
              {/* big cat shadow */}
              <ellipse cx={540} cy={1250} rx={700 * eio(ramp(f, D0, cCat))} ry={120} fill="#2a1a0c" opacity={0.25} />
              <Leo x={540} y={1250} s={0.7} face={f > cCat ? "scared" : "think"} armL={20} armR={20} />
              <g filter="url(#clay-l)">
                <g transform={`translate(180 ${lerp(-700, 1250, p1 * p1)})`}>
                  <ellipse cx={0} cy={-110} rx={170} ry={130} fill="#e0913a" />
                  {[-100, -35, 35, 100].map((x) => <ellipse key={x} cx={x} cy={-30} rx={44} ry={34} fill="#f0a84e" />)}
                  {[-60, 0, 60].map((x) => <path key={x} d={`M${x - 30},-200 q30,-30 60,0`} stroke="#b0661e" strokeWidth={14} fill="none" />)}
                  {[-100, -35, 35, 100].map((x) => <path key={"c" + x} d={`M${x},-2 l-6,30 l12,0 Z`} fill="#fffbe8" />)}
                </g>
                <g transform={`translate(900 ${lerp(-700, 1250, p2 * p2)})`}>
                  <ellipse cx={0} cy={-110} rx={170} ry={130} fill="#e0913a" />
                  {[-100, -35, 35, 100].map((x) => <ellipse key={x} cx={x} cy={-30} rx={44} ry={34} fill="#f0a84e" />)}
                  {[-60, 0, 60].map((x) => <path key={x} d={`M${x - 30},-200 q30,-30 60,0`} stroke="#b0661e" strokeWidth={14} fill="none" />)}
                  {[-100, -35, 35, 100].map((x) => <path key={"c" + x} d={`M${x},-2 l-6,30 l12,0 Z`} fill="#fffbe8" />)}
                </g>
              </g>
              <ClayTitle text="YOUR HOUSE = A GIANT JUNGLE" f={f} t0={D0} y={260} size={62} out={E0} />
            </g>
          );
        })() : null}
        {shot === "E" ? (() => {
          // the cat's face fills the whole frame; pupils narrow on "monster", whiskers twitch, sniff
          const z = lerp(1.0, 1.18, eio(ramp(f, E0, F0)));
          const slit = eio(ramp(f, cMonster - 6, cMonster + 4));
          const sniff = Math.sin(t * 0.9) * 6;
          return (
            <g transform={`translate(540 860) scale(${z}) translate(-540 -860)`}>
              <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#3a2a1c" />
              <g filter="url(#clay-bg)">
                <ellipse cx={540} cy={900} rx={760} ry={820} fill="#e0913a" />
                <path d="M-60,360 L120,-160 L360,240 Z M1140,360 L960,-160 L720,240 Z" fill="#c97a2a" />
                <path d="M60,280 L130,-60 L280,220 Z M1020,280 L950,-60 L800,220 Z" fill="#f2b8a0" />
                {[[-1, 180], [1, 180]].map(([s], i) => <path key={i} d={`M${540 + s * 120},560 Q${540 + s * 300},520 ${540 + s * 470},610`} stroke="#b0661e" strokeWidth={40} fill="none" />)}
                <ellipse cx={540} cy={1230} rx={330} ry={260} fill="#f6e2c4" />
              </g>
              <g filter="url(#clay-l)">
                {[-1, 1].map((s) => (
                  <g key={s}>
                    <ellipse cx={540 + s * 230} cy={760} rx={150} ry={170} fill="#c8d84a" />
                    <ellipse cx={540 + s * 230} cy={760} rx={lerp(70, 16, slit)} ry={150} fill="#141210" />
                    <circle cx={540 + s * 230 - 40} cy={700} r={22} fill="#fffbe8" />
                  </g>
                ))}
                <path d={`M490,${1060 + sniff} L590,${1060 + sniff} L540,${1120 + sniff} Z`} fill="#e86a7a" />
                <path d={`M540,${1120 + sniff} V1180 M540,1180 Q480,1240 420,1200 M540,1180 Q600,1240 660,1200`} stroke="#3a2214" strokeWidth={16} fill="none" strokeLinecap="round" />
              </g>
              <g filter="url(#clay-s)">
                {[-1, 1].map((s) => [0, 1, 2].map((i) => (
                  <path key={`${s}${i}`} d={`M${540 + s * 200},${1120 + i * 40} Q${540 + s * 420},${1080 + i * 50 + Math.sin(t * 0.3 + i) * 14} ${540 + s * 640},${1060 + i * 70}`} stroke="#fffbe8" strokeWidth={9} fill="none" strokeLinecap="round" />
                )))}
              </g>
              {/* Leo, tiny, at the bottom edge */}
              <Leo x={540} y={1300} s={0.35} face="scared" armL={150} armR={150} />
              <ClayTitle text="MONSTER!" f={f} t0={cMonster - 2} y={300} size={120} c="#ff5a3c" />
            </g>
          );
        })() : null}
        {shot === "F" ? (() => {
          // Leo sprints behind a giant sneaker and peeks out; a cat eye looms behind
          const run = eio(ramp(t, F0, F0 + 18));
          const lx = lerp(900, 460, run);
          const hidden = run >= 1;
          const peek = hidden ? Math.sin(t * 0.25) * 10 : 0;
          return (
            <g>
              <Room />
              <g filter="url(#clay-bgS)">
                <ellipse cx={980} cy={360} rx={220} ry={240} fill="#c8d84a" />
                <ellipse cx={980} cy={360} rx={34} ry={210} fill="#141210" />
              </g>
              <g filter="url(#clay-m)">{Array.from({ length: 14 }, (_, i) => <Fibre key={i} x={-60 + i * 90} h={70 + (i % 3) * 30} c={i % 2 ? "#c4644a" : "#a8463a"} sway={Math.sin(t * 0.08 + i) * 6} w={26} />)}</g>
              <Leo x={lx + peek} y={1240} s={0.85} flip={!hidden} walk={hidden ? undefined : t * 0.6} run face={leoTalk ? "scared" : "scared"} talk={leoTalk} t={f} armL={hidden ? 100 : 30} armR={hidden ? 30 : 30} />
              {/* the giant sneaker */}
              <g filter="url(#clay-l)">
                <path d="M-80,1250 V900 Q-60,780 120,760 Q260,760 300,880 L520,940 Q660,980 680,1100 V1250 Z" fill="#3a6fd0" />
                <path d="M-80,1250 V1170 H680 V1250 Z" fill="#f4f0e6" />
                {[860, 920, 980].map((y, i) => <path key={i} d={`M${120 + i * 40},${y - 40} l120,40`} stroke="#f4f0e6" strokeWidth={14} strokeLinecap="round" />)}
              </g>
              <ClayTitle text="HIDE!" f={f} t0={F0 + 4} y={300} size={110} c="#ffd23f" />
            </g>
          );
        })() : null}
        {/* clay-room vignette */}
        <rect width={W} height={H} fill="url(#clay-vig)" />
      </svg>
    </AbsoluteFill>
  );
};
