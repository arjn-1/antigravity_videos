// S1 — The impossible transformation. Clay bedroom: Leo wakes, hops out of bed… ZAP — he shrinks to a
// speck, the camera dives to the floor, and the bed rises like a mountain beside a giant slipper.
// "WAIT! WHY IS MY BED A MOUNTAIN?" — then a hologram panel: height 1.8 cm, silhouette shrinking next
// to an ant, strength 100 % human (the thought experiment's fictional rule).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClayDefs, twos } from "../kit/clay";
import { Ant, Leo } from "../kit/leo";
import { blob, clamp, ease, eio, lerp, pop, ramp } from "../kit/common";
import { HC, HT, HudDefs, HudPanel } from "../film/hud";
import { wcue } from "../timing";

const Title: React.FC<{ f: number; from: number; to?: number; y: number; size: number; lines: [string, string][] }> = ({ f, from, to = 1e9, y, size, lines }) => {
  if (f < from || f > to + 8) return null;
  const k = pop(f - from, 14);
  const o = 1 - ramp(f, to, to + 8);
  return (
    <g opacity={o} transform={`translate(540 ${y}) scale(${k}) translate(-540 ${-y})`}>
      {lines.map(([t, c], i) => (
        <text key={i} x={540} y={y + i * size * 1.05} textAnchor="middle" fontFamily="Lilita One" fontSize={size} fill={c} stroke="#231613" strokeWidth={14} paintOrder="stroke" letterSpacing={2}>{t}</text>
      ))}
    </g>
  );
};

export const S1Shrink: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = twos(f);
  const cSud = wcue(0, 3, "S1"), cAnt = wcue(0, 9, "S1"), cWait = wcue(2, 0, "S1"), cMount = wcue(2, 6, "S1"), cCong = wcue(3, 0, "S1"), cTiny = wcue(3, 2, "S1"), cPow = wcue(3, 6, "S1");
  const leoTalkEnd = cMount + 20;
  // timeline
  const UP = 14;                     // Leo hops out of bed
  const SHR0 = cSud, SHR1 = cSud + 16; // shrink
  const DIVE0 = SHR1 + 4, DIVE1 = cAnt + 10; // camera dives to the floor
  const ground = f >= DIVE1;          // cut to ground-level set
  const shrinkK = eio(ramp(sf, SHR0, SHR1));
  const leoS = lerp(1.05, 0.05, shrinkK);
  const diveK = eio(ramp(f, DIVE0, DIVE1));
  const z = lerp(1, 9, diveK);
  const LX = 600, LY = 1240; // Leo's spot on the bedroom floor
  const fx = lerp(540, LX, diveK), fy = lerp(960, LY - 20, diveK);
  const flash = Math.max(f >= SHR0 && f < SHR0 + 8 ? 1 - (f - SHR0) / 8 : 0, f >= DIVE1 && f < DIVE1 + 6 ? 1 - (f - DIVE1) / 6 : 0);
  const hud = ramp(f, cCong - 4, cCong + 8);
  return (
    <AbsoluteFill style={{ background: "#2a1a10" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><ClayDefs f={f} /><HudDefs /></defs>
        {!ground ? (
          <g transform={`translate(540 960) scale(${z}) translate(${-fx} ${-fy})`}>
            {/* bedroom: wall, window with morning sun, floor */}
            <rect x={-200} y={-200} width={1480} height={1450} fill="#f3d9a6" />
            <g filter="url(#clay-bgS)">
              <rect x={640} y={260} width={330} height={300} rx={18} fill="#8fd0f0" />
              <circle cx={800} cy={380} r={56} fill="#ffd23f" />
              <rect x={622} y={244} width={366} height={30} rx={10} fill="#a2643a" />
            </g>
            <rect x={-200} y={1240} width={1480} height={900} fill="#c48a52" />
            <g filter="url(#clay-bg)">{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-200 + i * 260} y={1250} width={240} height={700} rx={8} fill={i % 2 ? "#b97d47" : "#cf9558"} />)}</g>
            {/* rug */}
            <g filter="url(#clay-bgS)"><ellipse cx={560} cy={1330} rx={360} ry={70} fill="#e8743b" /><ellipse cx={560} cy={1330} rx={280} ry={46} fill="#ffd23f" /></g>
            {/* bed */}
            <g filter="url(#clay-l)">
              <rect x={60} y={980} width={560} height={90} rx={20} fill="#8a5530" />
              <rect x={60} y={1060} width={36} height={180} rx={10} fill="#8a5530" />
              <rect x={584} y={1060} width={36} height={180} rx={10} fill="#8a5530" />
              <rect x={40} y={800} width={50} height={440} rx={14} fill="#8a5530" />
              <rect x={70} y={900} width={540} height={100} rx={34} fill="#ffffff" />
              <rect x={200} y={880} width={420} height={130} rx={40} fill="#3a7fd8" />
              <ellipse cx={140} cy={895} rx={70} ry={36} fill="#fffaf0" />
            </g>
            {/* nightstand + lamp */}
            <g filter="url(#clay-l)">
              <rect x={820} y={1030} width={170} height={210} rx={14} fill="#a2643a" />
              <rect x={890} y={930} width={20} height={100} fill="#555" />
              <path d="M840,940 L960,940 L930,870 L870,870 Z" fill="#ff9ec2" />
            </g>
            {/* slippers */}
            <g filter="url(#clay-m)"><ellipse cx={400} cy={1262} rx={60} ry={22} fill="#ff4f7b" /><ellipse cx={490} cy={1266} rx={60} ry={22} fill="#ff4f7b" /></g>
            {/* Leo: in bed, hops out, then shrinks */}
            {f < UP ? (
              <g transform="translate(330 905) rotate(-90)"><Leo x={0} y={0} s={0.8} face="smile" blink={f < 8} armL={170} armR={170} /></g>
            ) : (
              <Leo x={LX} y={LY - (f < UP + 10 ? Math.sin(((f - UP) / 10) * Math.PI) * 120 : 0)} s={leoS} face={f > SHR0 ? "shock" : "grin"} armL={f < SHR0 ? 150 : 40} armR={f < SHR0 ? 150 : 40} />
            )}
            {/* shrink sparkle rings */}
            {f >= SHR0 && f < SHR1 + 10 ? [0, 1, 2].map((i) => {
              const k = ramp(f, SHR0 + i * 3, SHR1 + i * 3);
              return <circle key={i} cx={LX} cy={LY - 150 * leoS} r={lerp(260, 8, k)} fill="none" stroke={["#ffd23f", "#5ff3ff", "#ff4f7b"][i]} strokeWidth={lerp(14, 2, k)} opacity={1 - k * 0.6} />;
            }) : null}
          </g>
        ) : (
          <GroundSet f={f} sf={sf} t0={DIVE1} cWait={cWait} talkEnd={leoTalkEnd} cMount={cMount} />
        )}
        {/* HUD: new height, silhouette shrinking next to an ant */}
        {hud > 0 ? (
          <g filter="url(#hu-glow)" opacity={hud} transform={`translate(${(1 - ease(hud)) * 400} 0)`}>
            <rect x={560} y={380} width={480} height={560} rx={18} fill={HC.bg2} opacity={0.82} />
            <HudPanel x={560} y={380} w={480} h={560} title="SCALE SCAN">
              {(() => {
                const k = eio(ramp(f, cCong + 4, cTiny + 10));
                const s = lerp(1.15, 0.2, k);
                return (
                  <g>
                    <path d="M590,860 H1010" stroke={HC.dim} strokeWidth={3} />
                    <Leo x={700} y={860} s={s} mode="holo" c={HC.cy} face="smile" />
                    <g transform="translate(800 860) scale(0.3)"><Ant x={0} y={0} mode="sticker" filter="none" /></g>
                    <HT x={600} y={460} s={24} c={HC.dim}>HEIGHT</HT>
                    <HT x={600} y={510} s={48} mono c={HC.cy} ls={0}>{(lerp(175, 1.8, k)).toFixed(k > 0.98 ? 1 : 0)} cm</HT>
                    <HT x={1020} y={460} s={24} a="end" c={HC.dim}>STRENGTH</HT>
                    <HT x={1020} y={510} s={48} a="end" mono c={HC.green} ls={0}>100%</HT>
                    <HT x={1020} y={545} s={18} a="end" c={HC.or}>FICTIONAL RULE</HT>
                    <text x={790} y={800} fontFamily="Tektur" fontSize={22} fill={HC.dim}>ANT</text>
                  </g>
                );
              })()}
            </HudPanel>
          </g>
        ) : null}
        <Title f={f} from={2} to={cSud - 2} y={250} size={84} lines={[["WHAT IF YOU", "#ffffff"], ["SHRANK?!", "#ffd23f"]]} />
        <Title f={f} from={cPow - 4} y={230} size={78} lines={[["ANT-SIZED HUMAN.", "#ffffff"], ["FULL HUMAN STRENGTH!", "#ffd23f"]]} />
        {flash > 0 ? <rect width={1080} height={1920} fill="#fffbe8" opacity={flash * 0.9} /> : null}
        {/* out-transition: a hologram glitch-wipe into scene 2 */}
        {f > dur - 10 ? <rect x={0} y={0} width={1080 * ease(ramp(f, dur - 10, dur))} height={1920} fill="#2342E2" /> : null}
      </svg>
    </AbsoluteFill>
  );
};

// Ground level: the bed edge as a cliff/mountain, a giant slipper, dust bunnies, tiny Leo.
const GroundSet: React.FC<{ f: number; sf: number; t0: number; cWait: number; talkEnd: number; cMount: number }> = ({ f, sf, t0, cWait, talkEnd, cMount }) => {
  const age = f - t0;
  const tilt = lerp(1.25, 1.0, eio(ramp(f, t0, t0 + 50)));
  const talking = f >= cWait && f < talkEnd;
  return (
    <g transform={`translate(540 1000) scale(${tilt}) translate(-540 -1000)`}>
      <rect x={-100} y={-100} width={1280} height={2200} fill="#f3d9a6" />
      {/* light beam from the far window */}
      <path d="M1080,0 L1080,300 L300,1200 L80,1200 Z" fill="#fff6d0" opacity={0.35} />
      {/* the bed: a towering cliff of blanket and wooden leg */}
      <g filter="url(#clay-bgS)">
        <path d="M-100,330 Q120,250 330,300 Q520,260 640,330 Q700,560 660,700 Q700,840 600,980 L-100,980 Z" fill="#3a7fd8" />
        <path d="M560,320 Q660,330 640,330 Q700,560 660,700 Q640,720 600,680 Q630,480 560,320 Z" fill="#2f6bc0" />
        <path d="M-100,300 Q120,200 300,240 Q480,200 620,300 Q440,280 300,310 Q100,280 -100,340 Z" fill="#ffffff" />
        <ellipse cx={120} cy={250} rx={170} ry={70} fill="#fffaf0" />
        <rect x={420} y={960} width={150} height={340} rx={24} fill="#8a5530" />
      </g>
      {/* giant slipper */}
      <g filter="url(#clay-bgS)" transform={`translate(${780 + Math.sin(sf * 0.05) * 2} 1180)`}>
        <ellipse cx={0} cy={0} rx={360} ry={120} fill="#ff4f7b" />
        <path d="M-200,-60 Q0,-230 220,-70 Q0,-120 -200,-60 Z" fill="#ff9ec2" />
      </g>
      {/* floor */}
      <rect x={-100} y={1280} width={1280} height={800} fill="#c48a52" />
      <g filter="url(#clay-bg)">{[0, 1, 2].map((i) => <rect key={i} x={-100 + i * 460} y={1290} width={440} height={700} rx={10} fill={i % 2 ? "#b97d47" : "#cf9558"} />)}</g>
      {/* dust bunnies drifting */}
      <g filter="url(#clay-m)">
        <circle cx={160 + Math.sin(sf * 0.04) * 30} cy={1250} r={46} fill="#d8d0c8" />
        <circle cx={940 - Math.sin(sf * 0.05) * 20} cy={1300} r={30} fill="#d8d0c8" />
      </g>
      {/* tiny Leo (still a normal size on screen — the world got huge) */}
      <Leo x={330} y={1290} s={0.95} face={talking ? "talk" : age < 20 ? "shock" : "scared"} talk={talking} t={f}
        armL={f > cMount - 6 && f < talkEnd + 20 ? 160 : 30 + Math.sin(sf * 0.3) * 10} armR={40} lean={Math.sin(sf * 0.2) * 3} />
      {/* "!" pop */}
      {age < 24 ? <text x={330} y={880} textAnchor="middle" fontFamily="Lilita One" fontSize={140 * pop(age, 10)} fill="#ffd23f" stroke="#231613" strokeWidth={10} paintOrder="stroke">!</text> : null}
    </g>
  );
};
