// S3 — NEVER FORGET? (0:23–0:36). She walks through a modern city; a passer-by glances past and his face is locked
// in (bracket + "STORED"); shards carry us into a dark 3D memory library of floating translucent frames at
// different depths (a face, a classroom, a book page, a conversation, a place); she reaches for one and it expands
// into a full reconstruction; then rapid ordered recall streams past. HIPPOCAMPUS inset.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BrainDefs, HudLabel } from "../doc/brain";
import { MemDefs, MemFrame, Threads, Shards } from "../doc/memory";
import { NightDefs } from "../doc/night";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { BrainInset, MemFace, MemClass, MemBook, MemTalk, MemPlace } from "../doc/x_s23";

const Street: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-800} y={-800} width={2700} height={3600} fill="#9ab4c8" />
    {Array.from({ length: 10 }).map((_, i) => { const w = 150 + (i % 3) * 60, h = 700 + ((i * 137) % 500), x = -500 + i * 200 - ((f * 1.2) % 200); return <g key={i}><rect x={x} y={1300 - h} width={w} height={h} fill={["#5a6878", "#6a7888", "#4e5c6c"][i % 3]} />{Array.from({ length: Math.floor(h / 70) }).map((_, j) => <rect key={j} x={x + 14} y={1300 - h + 24 + j * 70} width={w - 28} height={30} fill="#c8dcec" opacity={0.5} />)}</g>; })}
    <rect x={-800} y={1300} width={2700} height={60} fill="#8a8a86" />
    <rect x={-800} y={1360} width={2700} height={1400} fill="#6a6a68" />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-800 + i * 240 - ((f * 4) % 240)} y1={1360} x2={-900 + i * 240 - ((f * 4) % 240)} y2={2000} stroke="#5a5a58" strokeWidth={3} />)}
  </g>
);

export const S3Memory: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cLib = wcue(6, 0, "S3") - 14;          // into the library just before "Faces"
  const cPick = wcue(6, 7, "S3") - 8;          // "retrieved"
  const cRecall = wcue(6, 9, "S3") - 4;        // "extraordinary precision"
  const titleK = pop(f - 4, 10) * (1 - ramp(f, cLib - 10, cLib));

  let shot: React.ReactNode;
  let inset = 0;
  if (f < cLib) {
    // city walk; passer-by face lock
    const u = ramp(f, 0, cLib);
    const px = lerp(1250, 620, ramp(f, 10, 70));
    const lock = ramp(f, wcue(5, 1, "S3") - 2, wcue(5, 1, "S3") + 10);
    shot = (
      <g>
        <g transform={cam(lerp(1.0, 1.15, eio(u)), 540, 1100)}>
          <Street f={f} />
          <Person outfit="modern" x={px} y={1700} h={760} c="#7a3a2a" c2="#2a2a30" skin="#c89a74" hair="#3a2414" walk={f * 0.22} t={f} flip mood="neutral" />
          <Person {...CAST.mind} x={360} y={1780} h={860} walk={f * 0.22} t={f} mood={lock > 0.5 ? "surprised" : "neutral"} />
          {/* face lock bracket on the passer-by */}
          {lock > 0 ? <g opacity={lock}>
            {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <path key={i} d={`M${px + sx * 70},${1700 - 760 * 0.885 + sy * 70 - sy * 26} l0,${sy * 26} l${-sx * 26},0`} stroke="#7fe8ff" strokeWidth={5} fill="none" transform={`translate(0 0)`} />)}
          </g> : null}
          {Shards({ f, cx: 540, cy: 900, r: 700, n: 30, op: 0.6 * ramp(f, cLib - 16, cLib) })}
        </g>
        <HudLabel x={540} y={1260} text="FACE STORED" k={ramp(f, wcue(5, 1, "S3") + 8, wcue(5, 1, "S3") + 24)} size={28} />
      </g>
    );
    inset = ramp(f, wcue(5, 1, "S3"), wcue(5, 1, "S3") + 12);
  } else if (f < cPick) {
    // memory library: frames at depths; camera travels through
    const u = ramp(f, cLib, cPick);
    const zt = eio(u);
    const frames = [
      { id: "face", w: 340, h: 260, x: 270, y: 520, d: 0.2, word: 0, label: "A FACE", C: MemFace },
      { id: "book", w: 360, h: 260, x: 800, y: 420, d: 0.45, word: 1, label: "A BOOK PAGE", C: MemBook },
      { id: "class", w: 380, h: 260, x: 250, y: 1060, d: 0.35, word: 1, label: "A CLASSROOM", C: MemClass },
      { id: "talk", w: 380, h: 270, x: 820, y: 960, d: 0.6, word: 2, label: "A CONVERSATION", C: MemTalk },
      { id: "place", w: 400, h: 280, x: 540, y: 740, d: 0.85, word: 4, label: "A PLACE", C: MemPlace },
    ];
    shot = (
      <g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#05070e" />
        <Shards f={f} cx={540} cy={900} r={900} n={60} op={0.35} />
        <Threads pts={frames.map((fr) => ({ x: fr.x, y: fr.y }))} f={f} k={0.6} />
        {frames.map((fr) => {
          const z = 0.6 + fr.d * 0.5 + zt * (0.4 + fr.d * 0.6);
          const cx = 540 + (fr.x - 540) * z, cy = 860 + (fr.y - 860) * z;
          const k = ramp(f, wcue(6, fr.word, "S3") - 10, wcue(6, fr.word, "S3") + 4);
          const hl = f > wcue(6, fr.word, "S3") && f < wcue(6, fr.word, "S3") + 40;
          return <MemFrame key={fr.id} id={`s3${fr.id}`} x={cx} y={cy} w={fr.w * z * 0.9} h={fr.h * z * 0.9} k={Math.max(0.35, k)} tone={hl ? "warm" : "cold"} label={k > 0.5 ? fr.label : undefined} f={f}><fr.C w={fr.w * z * 0.9} h={fr.h * z * 0.9} f={f} /></MemFrame>;
        })}
        <g transform="translate(540 2700)"><Person {...CAST.mind} x={0} y={0} h={1500} t={f} mood="neutral" aR={lerp(10, 140, ramp(f, cPick - 26, cPick))} eR={30} /></g>
        <Dust f={f} n={30} />
      </g>
    );
    inset = 1;
  } else if (f < cRecall) {
    // the selected memory expands to fill the screen
    const u = ease(ramp(f, cPick, cPick + 18));
    const w = lerp(400, 1080, u), h = lerp(280, 1920, u);
    shot = (
      <g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#05070e" />
        <g transform={`translate(${540 - w / 2} ${lerp(740, 960, u) - h / 2})`}>
          <clipPath id="s3exp"><rect width={w} height={h} /></clipPath>
          <g clipPath="url(#s3exp)"><MemPlace w={w} h={h} f={f} /></g>
          <rect width={w} height={h} fill="none" stroke="#ffe3a8" strokeWidth={lerp(10, 0, u)} />
        </g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#ffe3a8" opacity={0.08} />
        <HudLabel x={540} y={260} text="MEMORY RECONSTRUCTED" k={ramp(f, cPick + 12, cPick + 26)} c="#ffe3a8" size={30} />
      </g>
    );
    inset = 1;
  } else {
    // rapid ordered recall stream
    const items = ["7", "3", "9", "1", "4", "MONDAY", "ROOM 214", "GATE B12", "8:45", "BLUE CAR", "AISHA", "52", "PAGE 118", "TRAIN 6"];
    const u = ramp(f, cRecall, dur);
    shot = (
      <g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#05070e" />
        <g transform="translate(540 2550)"><Person {...CAST.mind} x={0} y={0} h={1700} t={f} mood="neutral" /></g>
        <rect x={-500} y={-500} width={2100} height={2900} fill="#000" opacity={0.35} />
        {items.map((it, i) => {
          const t = f - cRecall - i * 5;
          if (t < 0) return null;
          const x = lerp(1250, -300, clamp(t / 50)), y = 360 + (i % 7) * 120;
          return <text key={i} x={x} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={54} fill={i % 2 ? "#7fe8ff" : "#ffe3a8"} opacity={0.9}>{it}</text>;
        })}
        <HudLabel x={540} y={1240} text={`RECALL ${Math.min(14, Math.floor((f - cRecall) / 5) + 1)}/14 · IN ORDER`} k={ramp(f, cRecall + 2, cRecall + 14) * (1 - ramp(f, dur - 6, dur))} size={28} />
        {u > 0.9 ? <rect width={1080} height={1920} fill="#fff" opacity={(u - 0.9) * 4} /> : null}
      </g>
    );
    inset = 1;
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><BrainDefs /><MemDefs /><NightDefs /></defs>
        {shot}
        <BrainInset x={890} y={1730} f={f} act={{ hippocampus: 1, temporal: 0.6, prefrontal: 0.4 }} paths={[3, 4]} label="HIPPOCAMPUS · MEMORY" k={inset} />
        {titleK > 0 ? (
          <g transform={`translate(540 270) scale(${pop(f - 4, 10)}) translate(-540 -270)`} opacity={titleK}>
            <text x={540} y={300} textAnchor="middle" fontFamily={SERIF} fontSize={118} fill="#ffe3a8" stroke="#000" strokeOpacity={0.6} strokeWidth={10} paintOrder="stroke">NEVER FORGET?</text>
          </g>
        ) : null}
        <FilmLook f={f} grain={0.04} />
      </svg>
    </AbsoluteFill>
  );
};
