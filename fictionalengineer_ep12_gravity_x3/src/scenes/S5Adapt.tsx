// S5 — Could humans adapt? Hologram HUD → Crayon Book.
// The lab scans Sam's body under 3G; redesigned vehicles and braced structures; an underground
// shelter; a gravity comparison chart; then back in crayon, Sam sits and slowly heaves a coffee cup up.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { inOut, lerp, ramp, shotAt, springish } from "../film/common";
import { Glitch, HC, HT, HudFrame, HudPanel } from "../film/hud";
import { HoloBraced, HoloRover, WireHuman } from "../x_s45";
import { C, Ground, Kid, Oval, Page, Rect, SKINS, ScribbleWipe, Title, WaxFill, Wipe, rectP } from "../crayon/kit";
import { wcue } from "../timing";

const Head: React.FC<{ f: number }> = ({ f }) => {
  const k = springish(f, 180, 14);
  return (
    <g opacity={Math.min(1, k)} transform={`translate(540 230) scale(${0.7 + 0.3 * Math.min(1.1, k)}) translate(-540 -230)`}>
      <rect x={130} y={170} width={820} height={100} fill={HC.bg2} stroke={HC.cy} strokeWidth={4} />
      <HT x={540} y={240} s={60} a="middle" c={HC.white}>CAN HUMANITY ADAPT?</HT>
    </g>
  );
};

export const S5Adapt: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S5");
  const cStr = c(14, 4), cTech = c(14, 5), cFood = c(14, 6), cSpec = c(14, 8), cInfra = c(14, 10);
  const cBut = c(15, 0), cNever = c(15, 4);
  const SH = [{ a: 0 }, { a: cTech - 2 }, { a: cSpec - 4 }, { a: cInfra + 6 }, { a: cBut }];
  const { i, age } = shotAt(f, SH);

  if (i < 4) {
    const glitch = ramp(f, cBut - 8, cBut);
    return (
      <AbsoluteFill>
        <HudFrame f={f} zoom={lerp(1.0, 1.05, ramp(age, 0, 60))} cx={540} cy={800}>
          {i === 0 ? (
            <g>
              {/* lab: two scientists at consoles flank Sam's body scan */}
              {[170, 910].map((x, j) => (
                <g key={j}>
                  <WireHuman x={x} y={1210} s={0.42} c={HC.green} t={f + j * 30} />
                  <rect x={x - 90} y={930} width={180} height={110} fill={HC.green} fillOpacity={0.08} stroke={HC.green} strokeWidth={3} />
                  <path d={`M${x - 70},${1010} L${x - 30},${980 - (f % 20)} L${x + 10},${1000} L${x + 60},${960}`} stroke={HC.green} strokeWidth={3} fill="none" />
                </g>
              ))}
              <WireHuman x={540} y={1220} s={1.18} strain={0.7 + 0.1 * Math.sin(f * 0.2)} t={f} />
              <HT x={540} y={1265} s={30} a="middle" c={HC.or} mono>SAM · 70 KG MASS · FEELS 210 KG</HT>
              {[
                { y: 420, t: "HEART", v: "142 BPM", c: HC.red, k: 0.85 },
                { y: 540, t: "BREATHING", v: "LABOURED", c: HC.or, k: 0.7 },
                { y: 660, t: "MUSCLE LOAD", v: "×3", c: HC.or, k: 0.9 },
              ].map((r, j) => {
                const kk = springish(f - 8 - j * 6, 180, 14);
                return (
                  <g key={j} opacity={Math.min(1, kk)} transform={`translate(${(1 - Math.min(1, kk)) * 200} 0)`}>
                    <HudPanel x={700} y={r.y} w={300} h={96} c={r.c}>
                      <HT x={720} y={r.y + 38} s={24} c={HC.white}>{r.t}</HT>
                      <HT x={980} y={r.y + 80} s={34} a="end" mono c={r.c}>{r.v}</HT>
                    </HudPanel>
                  </g>
                );
              })}
              <HudPanel x={80} y={420} w={300} h={160} c={f > cStr ? HC.green : HC.cy} title="STRENGTH">
                <rect x={110} y={500} width={240} height={30} fill="none" stroke={HC.dim} strokeWidth={3} />
                <rect x={110} y={500} width={240 * lerp(0.25, 0.9, inOut(ramp(f, cStr - 4, cStr + 14)))} height={30} fill={f > cStr ? HC.green : HC.cy} />
                <HT x={110} y={565} s={26} mono c={HC.white}>TRAINING +{Math.round(lerp(0, 60, inOut(ramp(f, cStr - 4, cStr + 14))))}%</HT>
              </HudPanel>
            </g>
          ) : null}
          {i === 1 ? (
            <g>
              <HT x={540} y={380} s={44} a="middle" c={HC.cy}>TECHNOLOGY · REDESIGNED FOR 3G</HT>
              <HoloRover x={lerp(-260, 520, inOut(ramp(age, 0, 30)))} y={760} s={1.05} spin={f * 0.15} />
              <HT x={540} y={820} s={28} a="middle" c={HC.dim} mono>LOW · WIDE · 6 REINFORCED WHEELS</HT>
              <HoloBraced x={300} y={1220} h={300} k={inOut(ramp(age, 8, 22))} />
              <HT x={300} y={1260} s={26} a="middle" c={HC.green} mono>BRACED COLUMNS ×3</HT>
              {f > cFood - 2 ? (
                <g opacity={Math.min(1, (f - cFood + 2) / 6)}>
                  <HudPanel x={600} y={900} w={400} h={320} c={HC.green} title="FOOD">
                    {[0, 1, 2].map((r) => (
                      <g key={r}>
                        <rect x={640} y={960 + r * 85} width={320} height={14} fill={HC.green} fillOpacity={0.4} />
                        {[0, 1, 2, 3, 4].map((p) => {
                          const g = inOut(ramp(f, cFood + p * 2 + r * 3, cFood + 12 + p * 2 + r * 3));
                          return <path key={p} d={`M${670 + p * 64},${960 + r * 85} v${-40 * g} m0,${16 * g} l-14,-12 m14,12 l14,-14`} stroke={HC.green} strokeWidth={4} fill="none" />;
                        })}
                      </g>
                    ))}
                    <HT x={800} y={1205} s={24} a="middle" c={HC.white} mono>INDOOR FARMS</HT>
                  </HudPanel>
                </g>
              ) : null}
            </g>
          ) : null}
          {i === 2 ? (
            <g>
              <HT x={540} y={380} s={44} a="middle" c={HC.cy}>INFRASTRUCTURE</HT>
              {/* surface + underground shelter cutaway */}
              <path d="M60,560 Q300,520 540,560 T1020,560" stroke={HC.cy} strokeWidth={4} fill="none" />
              {Array.from({ length: 10 }, (_, j) => <circle key={j} cx={100 + j * 95} cy={620 + (j % 3) * 30} r={4} fill={HC.dim} />)}
              {[{ x: 300, w: 380 }, { x: 760, w: 420 }].map((r, j) => {
                const k = inOut(ramp(age, 4 + j * 8, 20 + j * 8));
                return (
                  <g key={j} opacity={k}>
                    <path d={`M${r.x - r.w / 2},1180 V${880} Q${r.x},${740} ${r.x + r.w / 2},880 V1180 Z`} fill={HC.cy} fillOpacity={0.08} stroke={HC.cy} strokeWidth={5} />
                    {[-0.3, 0, 0.3].map((t) => <rect key={t} x={r.x + t * r.w - 14} y={900} width={28} height={280} fill={HC.green} fillOpacity={0.3} stroke={HC.green} strokeWidth={3} />)}
                    <rect x={r.x - r.w / 2 + 30} y={1080} width={r.w - 60} height={20} fill={HC.or} opacity={0.5 + 0.3 * Math.sin(f * 0.3 + j)} />
                  </g>
                );
              })}
                      <path d={`M300,1000 H760`} stroke={HC.cy} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-f * 3} />
              <path d="M60,1190 H1020" stroke={HC.cy} strokeWidth={3} />
              <HT x={540} y={1260} s={28} a="middle" c={HC.dim} mono>REINFORCED SHELTERS · 12 M DEEP</HT>
            </g>
          ) : null}
          {i === 3 ? (
            <g>
              <HT x={540} y={380} s={44} a="middle" c={HC.cy}>GRAVITY COMPARISON</HT>
              {[
                { t: "MOON", g: 0.17, c: HC.dim }, { t: "MARS", g: 0.38, c: HC.dim }, { t: "EARTH", g: 1, c: HC.cy },
                { t: "JUPITER", g: 2.53, c: HC.or }, { t: "NEW EARTH", g: 3, c: HC.red },
              ].map((b, j) => {
                const k = inOut(ramp(age, j * 3, 12 + j * 3));
                const w = 560 * (b.g / 3) * k;
                const y = 480 + j * 150;
                return (
                  <g key={j}>
                    <HT x={110} y={y + 60} s={30} c={HC.white}>{b.t}</HT>
                    <rect x={340} y={y + 20} width={Math.max(4, w)} height={60} fill={b.c} fillOpacity={0.35} stroke={b.c} strokeWidth={3} />
                    <HT x={350 + w + 10} y={y + 62} s={32} mono c={b.c}>{(b.g * k).toFixed(2)}G</HT>
                  </g>
                );
              })}
            </g>
          ) : null}
          <Head f={f} />
        </HudFrame>
        <Glitch f={f} k={glitch} />
      </AbsoluteFill>
    );
  }

  // ---------- E: crayon — Sam heaves a coffee cup up, slowly ----------
  const e = age;
  const lift = inOut(ramp(e, 8, 70));
  const trem = Math.sin(f * 1.9) * 3 * (lift > 0 && lift < 1 ? 1 : 0.3);
  const ang = 35 + 85 * lift + trem;
  const a = (ang * Math.PI) / 180;
  const KX = 450, KY = 1180, S = 1.5;
  const hand = { x: KX + (52 + Math.sin(a) * 140) * S, y: KY + (-210 + Math.cos(a) * 140) * S };
  const z = lerp(1.0, 1.12, ramp(e, 0, 80));
  return (
    <Page bg="#fff3d6">
      <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
        <WaxFill pts={rectP(-60, -60, 1200, 1260)} c={C.cream} gap={36} ang={14} w={30} bg seed={500} />
        <Rect x={130} y={300} w={300} h={260} r={10} c={C.sky} seed={501} />
        <Ground y={1180} c={C.brown} sticks={false} />
        <Rect x={300} y={760} w={260} h={40} r={8} c={C.red} seed={502} />
        <Rect x={310} y={800} w={30} h={380} r={6} c={C.red} seed={503} />
        <Kid x={KX} y={KY} s={S} adult sit skin={SKINS[0]} hair="#3a2414" hairStyle="short" shirt={C.orange} pants={C.blue}
          mood={lift > 0.95 ? "sad" : "worried"} aL={15} aR={ang} blink={f % 60 > 56} seed={510} />
        <Rect x={600} y={1040} w={420} h={36} r={8} c={C.brown} seed={520} />
        <Rect x={960} y={1076} w={30} h={110} r={6} c={C.brown} seed={521} />
        {/* the mug in Sam's hand */}
        <g transform={`translate(${hand.x} ${hand.y})`}>
          <Rect x={-30} y={-80} w={60} h={74} r={10} c={C.teal} seed={530} />
          <Oval cx={40} cy={-44} rx={18} ry={22} c={C.teal} seed={531} ink={7} />
          {lift > 0.2 ? [0, 1].map((j) => <path key={j} d={`M${-12 + j * 22},-92 q-10,-20 0,-40`} stroke="#c8b8a0" strokeWidth={5} fill="none" opacity={0.7} />) : null}
        </g>
        {/* sweat drops */}
        {[0, 1].map((j) => {
          const t = ((f + j * 25) % 50) / 50;
          return lift > 0.1 ? <Oval key={j} cx={KX + (j ? 70 : -70) * S} cy={KY - 440 * S + t * 120} rx={10} ry={14} c={C.sky} seed={540 + j} ink={5} /> : null;
        })}
        <Title f={f} inAt={cNever - 4} y={260} size={92} c={C.orange} text="NEVER THE SAME" rot={-3} />
      </g>
      {e < 9 ? <g transform="rotate(180 540 960)"><ScribbleWipe k={1 - e / 9} c={C.sky} /></g> : null}
      <Wipe f={f} dur={dur} first c={HC.cy} />
    </Page>
  );
};
