// S5 — A BRAIN THAT NEVER LETS GO (0:50–1:06). A stylised side-view brain with its network firing; left: useful
// memories organised into a clean glowing structure; right: unwanted fragments competing. ORGANISE / UNDERSTAND /
// DECIDE WHAT MATTERS on their words. Real science: memory is reconstructive (a memory re-assembles slightly
// differently) and forgetting helps us focus (the noise clears). Close-up of her face: struggling, then calm.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Chapter, cam, ramp } from "../doc/kit";
import { MemDefs, MemFrame, Threads, Shards } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { Brain, VLearn, VAwkward, VArgument, VFailure, VHeartbreak, VYesterday } from "../doc/x_s45";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const Tag: React.FC<{ y: number; k: number; kicker: string; text: string; c: string }> = ({ y, k, kicker, text, c }) => k > 0 ? (
  <g opacity={ease(clamp(k))} transform={`translate(0 ${(1 - ease(clamp(k))) * 20})`}>
    <rect x={90} y={y - 74} width={900} height={150} rx={18} fill="rgba(6,10,20,0.78)" stroke={c} strokeWidth={3} />
    <text x={540} y={y - 20} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={28} letterSpacing={8} fill={c}>{kicker}</text>
    <text x={540} y={y + 44} textAnchor="middle" fontFamily={SERIF} fontSize={56} fill="#fff">{text}</text>
  </g>
) : null;

export const S5Brain: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cSmart = wcue(10, 7, "S5");
  const cOrg = wcue(11, 6, "S5");
  const cUnd = wcue(11, 8, "S5");
  const cDec = wcue(11, 11, "S5");
  const cReal = wcue(12, 0, "S5");
  const cReb = wcue(12, 2, "S5");
  const cForget = wcue(12, 11, "S5");
  const cFocus = wcue(12, 16, "S5");
  const CLOSE = cForget + 6;
  const recon = ramp(f, cReal - 6, cReal + 6) * (1 - ramp(f, CLOSE - 8, CLOSE));
  const clear = ease(ramp(f, cForget - 4, cForget + 22));
  const closeK = ease(ramp(f, CLOSE, CLOSE + 14));
  const z = lerp(1.0, 1.06, f / dur);
  const r = rng(7);
  // left: organised tiles (neat grid), right: chaotic fragments
  const tiles = Array.from({ length: 6 }).map((_, i) => ({ x: 130 + (i % 3) * 140, y: 1120 + Math.floor(i / 3) * 140, t: 20 + i * 8 }));
  const chaos = Array.from({ length: 16 }).map((_, i) => ({ x: 610 + r() * 400, y: 1040 + r() * 300, rot: (r() - 0.5) * 50, w: 100 + r() * 90, v: i % 5, ph: r() * 6 }));
  const V = [VAwkward, VArgument, VFailure, VHeartbreak, VYesterday];
  // reconstructive memory: a 3x3 frame whose pieces fly out and come back slightly differently
  const cyc = (f - cReb) / 34;
  const scatter = cyc < 0 ? 0 : Math.max(0, Math.sin(Math.PI * (cyc % 1))) * (cyc < 2 ? 1 : 0);
  const version = cyc < 0 ? 0 : Math.min(2, Math.floor(cyc + 0.5));
  return (
    <AbsoluteFill style={{ background: "#060912" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><MemDefs />
          <radialGradient id="s5bg" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stopColor="#1a2440" /><stop offset="1" stopColor="#060912" /></radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#s5bg)" />
        <g opacity={1 - closeK} transform={cam(z, 540, 960)}>
          {/* split hint */}
          <rect x={0} y={960} width={540} height={460} fill="#ffd98a" opacity={0.05 * (1 - recon)} />
          <rect x={540} y={960} width={540} height={460} fill="#8fd0ff" opacity={0.05 * (1 - recon)} />
          <path d="M540,990 V1400" stroke="#ffffff" strokeOpacity={0.15 * (1 - recon)} strokeWidth={2} strokeDasharray="10 10" />
          <g transform="translate(540 700)"><Brain f={f} s={0.92} k={0.6 + 0.4 * Math.abs(Math.sin(f * 0.05))} hippo={ramp(f, 10, 40)} noise={1 - clear} /></g>
          {/* threads from the hippocampus down to both sides */}
          <g opacity={1 - recon}>
            <Threads pts={tiles.map((t) => ({ x: t.x, y: t.y }))} from={{ x: 580, y: 760 }} f={f} c="#ffd98a" k={ramp(f, 30, 60)} />
            <Threads pts={chaos.slice(0, 7).map((c) => ({ x: c.x, y: c.y }))} from={{ x: 580, y: 760 }} f={f * 2.2} c="#8fd0ff" k={ramp(f, 30, 60) * (1 - clear)} />
            {tiles.map((t, i) => (
              <MemFrame key={i} id={`s5t${i}`} x={t.x} y={t.y} w={110} h={80} k={pop(f - t.t, 12)} tone="warm" f={0}><VLearn w={110} h={80} kind={i} /></MemFrame>
            ))}
            {chaos.map((c, i) => {
              const Comp = V[c.v];
              const jx = Math.sin(f * 0.35 + c.ph) * 10, jy = Math.cos(f * 0.3 + c.ph) * 8;
              return <MemFrame key={i} id={`s5c${i}`} x={c.x + jx} y={c.y + jy} w={c.w} h={c.w * 0.7} rot={c.rot + Math.sin(f * 0.1 + c.ph) * 6} k={ramp(f, 24 + i * 3, 34 + i * 3) * (1 - clear)} tone="dim" f={f}><Comp w={c.w} h={c.w * 0.7} f={f} /></MemFrame>;
            })}
            <text x={270} y={1030} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={6} fill="#ffd98a" opacity={ramp(f, 30, 50)}>USEFUL</text>
            <text x={810} y={1030} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={6} fill="#8fd0ff" opacity={ramp(f, 30, 50) * (1 - clear)}>UNWANTED</text>
            {/* organise / understand / decide what matters */}
            {[["ORGANISE", cOrg], ["UNDERSTAND", cUnd], ["DECIDE WHAT MATTERS", cDec]].map(([t, c], i) => {
              const k = pop(f - (c as number) + 2, 12);
              return k > 0 ? <g key={i} transform={`translate(${60} ${1110 + i * 96}) scale(${k})`}>
                <rect x={-10} y={-38} width={(t as string).length * 21 + 70} height={58} rx={29} fill="#ffd98a" stroke="#1a1206" strokeWidth={3} />
                <text x={16} y={2} fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={2} fill="#1a1206">{`${i + 1}. ${t}`}</text>
              </g> : null;
            })}
          </g>
          {/* reconstructive memory */}
          {recon > 0 ? (
            <g opacity={recon} transform="translate(540 1150)">
              {Array.from({ length: 9 }).map((_, i) => {
                const gx = (i % 3) - 1, gy = Math.floor(i / 3) - 1;
                const rr = rng(100 + i + version * 17);
                const dx = gx * 150 + (rr() - 0.5) * 18 * version, dy = gy * 100 + (rr() - 0.5) * 14 * version, rot = (rr() - 0.5) * 6 * version;
                const sx = scatter * (gx * 160 + (rr() - 0.5) * 120), sy = scatter * (gy * 140 + (rr() - 0.5) * 120);
                return (
                  <g key={i} transform={`translate(${dx + sx} ${dy + sy}) rotate(${rot + scatter * (rr() - 0.5) * 40})`}>
                    <clipPath id={`s5p${i}`}><rect x={-75} y={-50} width={150} height={100} /></clipPath>
                    <g clipPath={`url(#s5p${i})`}><g transform={`translate(${-75 - (gx + 1) * 150} ${-50 - (gy + 1) * 100})`}><VHeartbreak w={450} h={300} f={0} /></g></g>
                    <rect x={-75} y={-50} width={150} height={100} fill="none" stroke="#f4efe6" strokeWidth={3} />
                  </g>
                );
              })}
              <text x={0} y={-210} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={6} fill="#ffd98a">{`RECALL #${version + 1}`}</text>
            </g>
          ) : null}
        </g>
        <Shards f={f} cx={540} cy={900} r={600} n={40} c={clear > 0.5 ? "#ffe3a8" : "#9fd8ff"} op={0.4 * (1 - clear) + 0.15} />
        {/* close-up: struggling, then calm */}
        {closeK > 0 ? (
          <g opacity={closeK}>
            <rect width={1080} height={1920} fill="#0e1424" />
            <ellipse cx={540} cy={700} rx={700} ry={700} fill="#ffd9a0" opacity={0.18 * ramp(f, cFocus - 10, cFocus + 10)} />
            <g transform={`translate(0 ${lerp(0, -30, ramp(f, CLOSE, dur))})`}>
              <Person {...CAST.memo} x={540} y={2980} h={2600} t={f} mood={f < cFocus - 4 ? "worried" : "smile"} facing={Math.sin(f * 0.2) * 0.15 * (1 - ramp(f, cFocus - 10, cFocus))} />
            </g>
            {Array.from({ length: 6 }).map((_, i) => {
              const a = (i / 6) * Math.PI * 2 + f * 0.01, k = 1 - ramp(f, cFocus - 16 + i * 2, cFocus + i * 2);
              const Comp = V[i % 5];
              return k > 0 ? <MemFrame key={i} id={`s5f${i}`} x={540 + Math.cos(a) * 420} y={720 + Math.sin(a) * 420} w={170} h={120} rot={(i - 3) * 6} k={k} tone="dim" f={f}><Comp w={170} h={120} f={f} /></MemFrame> : null;
            })}
            <rect width={1080} height={1920} fill="#fff4dc" opacity={0.5 * ramp(f, dur - 12, dur)} />
          </g>
        ) : null}
        {/* titles */}
        <Chapter f={f} t0={4} dur={cReal - 30} title={"MEMORY ISN'T THE SAME\nAS INTELLIGENCE"} kicker="THE SCIENCE" x={540} y={190} a="middle" />
        <Tag y={220} k={ramp(f, cReal - 4, cReal + 10) * (1 - ramp(f, cForget - 8, cForget))} kicker="REAL SCIENCE" text="Memory is reconstructive" c="#ffd98a" />
        <Tag y={220} k={ramp(f, cForget - 4, cForget + 10)} kicker="REAL SCIENCE" text="Forgetting helps us focus" c="#8fe3ff" />
        <FilmLook f={f} grain={0.06} />
        {f < 10 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 10} /> : null}
        {void eio}{void cSmart}
      </svg>
    </AbsoluteFill>
  );
};
