// S1 — THE FIRST PERFECT MEMORY (0:00–0:10). Extreme eye close-up with a street reflected in the iris;
// a rapid zoom into the pupil; she looks at a crowded street for one second (shutter flash); the street
// freezes into a memory and every face, sign, vehicle and tiny detail lifts out as linked fragments.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MemDefs, MemFrame, Threads, Shards, Eye } from "../doc/memory";
import { Person, CAST, Crowd } from "../doc/people";
import { ArchDefs, Sky, ModernSkyline } from "../doc/arch";
import { DocDefs, FilmLook, cam, ramp } from "../doc/kit";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const Car: React.FC<{ x: number; y: number; c: string; s?: number; flip?: boolean }> = ({ x, y, c, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-150,-30 L-146,-80 Q-140,-96 -110,-98 L-70,-100 L-30,-146 Q-20,-154 0,-154 L70,-154 Q92,-154 110,-120 L130,-100 Q150,-96 152,-70 L152,-30 Z" fill={c} />
    <path d="M-60,-104 L-26,-140 L10,-140 L10,-104 Z M20,-104 L20,-140 L66,-140 Q82,-140 96,-104 Z" fill="#9fd4f0" />
    <circle cx={-90} cy={-30} r={30} fill="#1e2128" /><circle cx={92} cy={-30} r={30} fill="#1e2128" />
    <circle cx={-90} cy={-30} r={13} fill="#9aa0aa" /><circle cx={92} cy={-30} r={13} fill="#9aa0aa" />
    <rect x={136} y={-84} width={16} height={12} rx={4} fill="#fff4b0" />
  </g>
);

/** The street she memorises (drawn in a 1080x1920 world). frozen = time stopped. */
const Street: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky tone="day" />
    <ModernSkyline x={540} y={900} s={0.8} lit={0.1} seed={6} haze={0.45} />
    {/* shopfronts */}
    {[["BAKERY", "#c96a3a"], ["BOOKS", "#2f5f8a"], ["CAFÉ 24", "#3a7a5a"], ["FLOWERS", "#a84a7a"]].map(([n, c], i) => (
      <g key={n}>
        <rect x={-40 + i * 290} y={780} width={280} height={420} fill={i % 2 ? "#e8dcc4" : "#d9c9a8"} />
        <rect x={-30 + i * 290} y={800} width={260} height={70} rx={6} fill={c} />
        <text x={100 + i * 290} y={850} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={40} fill="#fff">{n}</text>
        <rect x={-10 + i * 290} y={900} width={140} height={200} fill="#9fcfe8" opacity={0.9} />
        <rect x={150 + i * 290} y={920} width={90} height={280} fill="#5a3e2a" />
        {Array.from({ length: 6 }).map((_, k) => <path key={k} d={`M${-30 + i * 290 + k * 44},${870} h44 v30 q-22,16 -44,0 Z`} fill={k % 2 ? "#fff" : c} />)}
      </g>
    ))}
    <rect x={-200} y={1200} width={1480} height={60} fill="#b8b0a2" />
    <rect x={-200} y={1260} width={1480} height={700} fill="#4a4e58" />
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-100 + i * 180} y={1500} width={100} height={14} fill="#f2e6c4" />)}
    <Car x={330 + f * 2} y={1440} c="#c9302c" s={1.1} />
    <Car x={880 - f * 1.5} y={1660} c="#2f6f9f" s={1.2} flip />
    {/* the tiny detail: a lost yellow glove on the kerb */}
    <path d="M760,1232 q10,-26 26,-24 l6,-14 q6,-6 10,2 l-2,14 q16,-6 20,10 q4,22 -26,24 Z" fill="#f2c12e" />
    <Crowd x={-60} y={1260} w={1200} n={16} rows={2} h={330} f={f} walk modern seed={12} />
  </g>
);

export const S1Eye: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cEvery = wcue(1, 0, "S1"), cStreet = wcue(1, 3, "S1"), cTiny = wcue(1, 5, "S1"), cForever = wcue(1, 7, "S1");
  const ZOOM = 40, LOOK = 44, SNAP = 76, FREEZE = SNAP;
  const fz = Math.min(f, FREEZE);                            // time freezes at the snap
  const eyeZ = lerp(1, 7, Math.pow(ramp(f, 14, ZOOM), 2.2));
  const recall = ramp(f, SNAP + 6, SNAP + 30);
  const hookK = pop(f - 4, 12), hookOut = 1 - ease(ramp(f, cEvery - 10, cEvery + 6));
  const pts = [{ x: 240, y: 520 }, { x: 830, y: 470 }, { x: 250, y: 1050 }, { x: 840, y: 1060 }];
  const frames = [
    { t: cEvery, label: "EVERY FACE", cx: 210, cy: 1050, cw: 260, ch: 320 },
    { t: cStreet, label: "EVERY SIGN", cx: 250, cy: 800, cw: 320, ch: 150 },
    { t: cStreet + 12, label: "EVERY CAR", cx: 330, cy: 1330, cw: 360, ch: 200 },
    { t: cTiny, label: "EVERY DETAIL", cx: 780, cy: 1215, cw: 120, ch: 90 },
  ];
  return (
    <AbsoluteFill style={{ background: "#07080c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ArchDefs /><MemDefs /></defs>
        {f < LOOK ? (
          <g transform={cam(eyeZ, 540, 960 + (eyeZ - 1) * 0)}>
            <Eye x={540} y={960} R={330} dil={0.35 + 0.25 * ramp(f, 10, 40)} blink={f < 3 ? 1 - f / 3 : 0}>
              <g transform="translate(-330 -330) scale(0.6875 0.34375)"><Street f={f} /></g>
            </Eye>
          </g>
        ) : (
          <g>
            <g transform={cam(lerp(1.0, 1.08, ramp(f, LOOK, dur)), 540, 1000)}>
              <Street f={fz} />
              {/* her, seen from behind at the corner, taking one look */}
              <Person {...CAST.memo} x={540} y={1960} h={900} facing={-0.9} t={f} mood="neutral" />
            </g>
            {/* the frozen memory: desaturate a little, glow edges */}
            {recall > 0 ? <rect width={1080} height={1920} fill="#1a1208" opacity={0.35 * recall} /> : null}
            {frames.map((fr, i) => {
              const k = ramp(f, fr.t - 4, fr.t + 10);
              if (k <= 0) return null;
              const p = pts[i];
              const sx = 300 / fr.cw;
              return (
                <g key={i}>
                  <rect x={fr.cx - fr.cw / 2} y={fr.cy - fr.ch / 2} width={fr.cw} height={fr.ch} fill="none" stroke="#ffe3a8" strokeWidth={4} opacity={k} />
                  <MemFrame id={`s1f${i}`} x={lerp(fr.cx, p.x, ease(k))} y={lerp(fr.cy, p.y, ease(k))} w={300} h={fr.ch * sx > 360 ? 360 : fr.ch * sx} rot={(i % 2 ? 4 : -4) * k} k={k} f={f} label={fr.label}>
                    <g transform={`scale(${sx}) translate(${-(fr.cx - fr.cw / 2)} ${-(fr.cy - fr.ch / 2)})`}><Street f={fz} /></g>
                  </MemFrame>
                </g>
              );
            })}
            <Threads pts={pts.filter((_, i) => f > frames[i].t + 6)} from={{ x: 540, y: 700 }} f={f} k={ramp(f, cEvery + 6, cEvery + 20)} />
            {f > cForever - 4 ? <g transform={`translate(540 700) scale(${pop(f - cForever + 4, 12)})`}>
              <circle r={120} fill="url(#m-glow)" />
              <text x={0} y={18} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={44} letterSpacing={6} fill="#fff">STORED</text>
              <text x={0} y={64} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={26} letterSpacing={8} fill="#ffe3a8">FOREVER</text>
            </g> : null}
            <Shards f={f} cx={540} cy={800} n={40} op={recall * 0.8} />
          </g>
        )}
        {/* camera-shutter flash for the one-second look */}
        {f >= SNAP && f < SNAP + 6 ? <rect width={1080} height={1920} fill="#fff" opacity={0.85 * (1 - (f - SNAP) / 6)} /> : null}
        {f >= LOOK && f < SNAP ? <g opacity={0.9}>
          <rect x={390} y={600} width={300} height={70} rx={35} fill="rgba(0,0,0,0.55)" />
          <text x={540} y={648} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={36} fill="#fff">{(1 - clamp((f - LOOK) / (SNAP - LOOK))).toFixed(1)}s LOOK</text>
        </g> : null}
        {/* hook */}
        {hookOut > 0 ? (
          <g opacity={hookOut} transform={`translate(540 ${f < LOOK ? 260 : 380}) scale(${hookK})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SERIF} fontSize={120} fill="#fff" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">NEVER FORGET</text>
            <text x={0} y={130} textAnchor="middle" fontFamily={SERIF} fontSize={130} fill="#ffd98a" stroke="#000" strokeOpacity={0.55} strokeWidth={10} paintOrder="stroke">ANYTHING!</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.05} />
        {f >= LOOK - 3 && f < LOOK + 3 ? <rect width={1080} height={1920} fill="#000" opacity={1 - Math.abs(f - LOOK) / 3} /> : null}
        {void eio}
      </svg>
    </AbsoluteFill>
  );
};
