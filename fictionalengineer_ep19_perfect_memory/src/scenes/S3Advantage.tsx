// S3 — THE ULTIMATE ADVANTAGE (0:23–0:34). She walks a busy street; someone waves across the road → an
// instant recall card (where they met, what they wore); a conversation replays word for word; a detective
// board where a tiny remembered detail (a receipt time) cracks the case; a room rebuilds itself from memory;
// SCIENTIST · DETECTIVE · RESEARCHER. On-screen: "AN UNFAIR ADVANTAGE?"
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MemDefs, MemFrame, Threads, Shards } from "../doc/memory";
import { Person, CAST, Crowd } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp, Typed } from "../doc/kit";
import { clamp, ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { Street, CrimeBoard, Receipt, SERIF, SANS, MONO } from "../doc/x_s23";

const vis = (f: number, a: number, b: number, fade = 8) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

/** small café scene drawn inside a memory frame (w×h) */
const CafeMemory: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g>
    <rect width={w} height={h} fill="#e8c9a0" />
    <rect x={0} y={h * 0.62} width={w} height={h * 0.38} fill="#8a5a3a" />
    <rect x={w * 0.08} y={h * 0.1} width={w * 0.4} height={h * 0.38} fill="#9fd0e8" />
    <text x={w * 0.72} y={h * 0.24} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={h * 0.1} fill="#5a3a2a">CAFÉ</text>
    <Person x={w * 0.62} y={h * 0.98} h={h * 0.86} outfit="modern" skin="#c98f66" hair="#6a3a1a" c="#e8dcc4" c2="#3a3a46" mood="smile" />
    <path d={`M${w * 0.56},${h * 0.3} q${w * 0.06},${h * 0.06} ${w * 0.12},0 l-${w * 0.02},${h * 0.1} l-${w * 0.08},0 Z`} fill="#2f6fd0" />
    <rect x={w * 0.2} y={h * 0.66} width={w * 0.22} height={h * 0.05} fill="#f4f0e6" />
  </g>
);

export const S3Advantage: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cRec = wcue(5, 1, "S3");
  const cInst = wcue(5, 3, "S3");
  const cRecall = wcue(5, 4, "S3");
  const cWord = wcue(5, 6, "S3");
  const cNotice = wcue(5, 10, "S3");
  const cMissed = wcue(5, 14, "S3");
  const cYou = wcue(6, 0, "S3");
  const cSci = wcue(6, 5, "S3");
  const cDet = wcue(6, 6, "S3");
  const cRes = wcue(6, 8, "S3");
  const A1 = cRecall - 2, B1 = cNotice - 4, C1 = cYou + 4, D1 = cSci - 6;
  const vA = vis(f, -10, A1), vB = vis(f, A1, B1), vC = vis(f, B1, C1), vD = vis(f, C1, D1, 6), vE = vis(f, D1, dur + 20);
  return (
    <AbsoluteFill style={{ background: "#0b0d14" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><MemDefs />
          <radialGradient id="s3mind" cx="0.5" cy="0.45" r="0.65"><stop offset="0" stopColor="#2a2a4a" /><stop offset="1" stopColor="#07080f" /></radialGradient>
        </defs>

        {/* A — the street; a wave; instant recall */}
        {vA > 0 ? <g opacity={vA}>
          <g transform={cam(lerp(1.0, 1.06, ramp(f, 0, A1)), 540, 1000)}>
            <rect x={-400} y={-400} width={1900} height={1200} fill="#9fc4dc" />
            <Street y={1080} scroll={f * 2} />
            <Crowd x={-100} y={1130} w={1300} n={10} rows={1} h={300} f={f} walk modern seed={4} />
            {/* the waving friend across the street */}
            <Person x={820} y={1120} h={330} outfit="modern" skin="#c98f66" hair="#6a3a1a" c="#e8dcc4" c2="#3a3a46" aR={150 + 15 * Math.sin(f * 0.6)} eR={10} mood="smile" t={f} />
            <Crowd x={-200} y={1800} w={1500} n={6} rows={1} h={820} f={f} walk modern seed={9} />
            <Person {...CAST.memo} x={lerp(360, 420, ramp(f, 0, A1))} y={1880} h={980} facing={0.5} walk={f < cRec ? f * 0.3 : undefined} mood={f > cInst - 6 ? "smile" : "neutral"} t={f} />
          </g>
          {f > cInst - 6 ? <MemFrame id="cafe" x={720} y={560} w={460} h={320} rot={4} k={pop(f - cInst + 6, 10)} f={f}>
            <CafeMemory w={460} h={320} />
          </MemFrame> : null}
          {f > cInst ? <g opacity={ramp(f, cInst, cInst + 8)}>
            <rect x={470} y={770} width={500} height={70} rx={10} fill="rgba(10,8,6,0.75)" />
            <text x={720} y={816} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={3} fill="#ffe3a8">3 YEARS AGO · CAFÉ · BLUE SCARF</text>
          </g> : null}
          {f > cInst - 6 ? <Threads pts={[{ x: 720, y: 560 }]} from={{ x: 420, y: 1000 }} f={f} /> : null}
        </g> : null}

        {/* B — a conversation, word for word */}
        {vB > 0 ? <g opacity={vB}>
          <rect width={1080} height={1920} fill="url(#s3mind)" />
          <g transform={cam(lerp(1.0, 1.06, ramp(f, A1, B1)), 540, 960)}>
            <Person {...CAST.memo} x={300} y={2300} h={1500} facing={0.7} mood="neutral" t={f} />
          </g>
          {[
            ["“Meet me at platform 4 at 6:15,", 0], ["by the old clock — not the new one.”", 1], ["“And bring the blue folder.”", 2],
          ].map(([t, i]) => {
            const a = A1 + 4 + (i as number) * 14;
            return <g key={i as number} opacity={ramp(f, a, a + 6)}>
              <rect x={90} y={430 + (i as number) * 130} width={900} height={100} rx={20} fill="rgba(255,240,210,0.1)" stroke="#ffe3a8" strokeOpacity={0.5} strokeWidth={2} />
              <Typed f={f} a={a} b={a + 22} text={t as string} x={130} y={495 + (i as number) * 130} s={40} c="#fff3d8" font={SERIF} caret={false} />
            </g>;
          })}
          <text x={540} y={340} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={6} fill="#ffe3a8" opacity={ramp(f, cWord - 4, cWord + 6)}>RECALLED WORD FOR WORD · 14 MONTHS LATER</text>
          <Shards f={f} cx={540} cy={700} r={500} n={30} />
        </g> : null}

        {/* C — the detective board: a tiny remembered detail */}
        {vC > 0 ? <g opacity={vC}>
          <rect width={1080} height={1920} fill="#1a1410" />
          <g transform={cam(lerp(1.0, 1.08, ramp(f, B1, C1)), 540, 900)}>
            <g transform="translate(60 330)"><CrimeBoard w={960} h={760} solved={ramp(f, cMissed - 4, cMissed + 10)} f={f} /></g>
            <Person {...CAST.memo} x={820} y={1900} h={900} facing={-0.6} aL={20} aR={120 * ramp(f, B1 + 10, B1 + 24)} eR={20} mood={f > cMissed ? "smile" : "stern"} t={f} />
          </g>
          {(() => {
            const k = ease(ramp(f, B1 + 4, B1 + 18));
            return <MemFrame id="rcpt" x={lerp(780, 330, k)} y={lerp(300, 1150, k)} w={360} h={300} rot={-6} k={k} f={f} tone="cold" label="3 WEEKS AGO">
              <Receipt w={360} h={300} hi={ramp(f, B1 + 20, B1 + 34)} />
            </MemFrame>;
          })()}
          <path d={`M330,1150 L${lerp(330, 530, ramp(f, B1 + 30, cMissed))},${lerp(1150, 710, ramp(f, B1 + 30, cMissed))}`} stroke="#e83a3a" strokeWidth={8} />
        </g> : null}

        {/* D — a room rebuilds itself from memory; familiar faces */}
        {vD > 0 ? <g opacity={vD}>
          <rect width={1080} height={1920} fill="url(#s3mind)" />
          {[
            { x: 140, y: 500, w: 800, h: 40, c: "#8a6a4a" }, { x: 140, y: 540, w: 40, h: 600, c: "#6a5a4a" }, { x: 900, y: 540, w: 40, h: 600, c: "#6a5a4a" },
            { x: 240, y: 620, w: 260, h: 200, c: "#9fd0e8" }, { x: 600, y: 640, w: 220, h: 300, c: "#4a3a5a" }, { x: 200, y: 960, w: 340, h: 60, c: "#a86a3a" },
            { x: 250, y: 1020, w: 30, h: 120, c: "#5a3a22" }, { x: 470, y: 1020, w: 30, h: 120, c: "#5a3a22" }, { x: 640, y: 980, w: 160, h: 160, c: "#2f6f5a" },
            { x: 140, y: 1140, w: 800, h: 30, c: "#5a4a3a" },
          ].map((p, i) => {
            const k = ease(ramp(f, C1 + i * 2, C1 + i * 2 + 12));
            return <rect key={i} x={p.x + (1 - k) * (i % 2 ? 300 : -300)} y={p.y + (1 - k) * (i % 3 - 1) * 260} width={p.w} height={p.h} fill={p.c} opacity={k}
              stroke="#ffe3a8" strokeOpacity={0.6 * (1 - k)} strokeWidth={4} />;
          })}
          <text x={540} y={420} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={6} fill="#ffe3a8">REBUILT FROM MEMORY</text>
          <Shards f={f} cx={540} cy={820} r={460} n={40} />
        </g> : null}

        {/* E — scientist · detective · researcher */}
        {vE > 0 ? <g opacity={vE}>
          <rect width={1080} height={1920} fill="url(#s3mind)" />
          <g transform={cam(lerp(1.08, 1.0, ramp(f, D1, dur)), 540, 1000)}>
            <Person {...CAST.memo} x={540} y={1900} h={1000} facing={0} aL={14} aR={14} mood="smile" t={f} />
          </g>
          {[["SCIENTIST", cSci, 200, "🔬"], ["DETECTIVE", cDet, 540, "🔍"], ["RESEARCHER", cRes, 880, "📚"]].map(([t, c, x]) => {
            const k = pop(f - (c as number) + 2, 10);
            return <g key={t as string} transform={`translate(${x} 860) scale(${k})`}>
              <rect x={-150} y={-120} width={300} height={200} rx={20} fill="rgba(20,16,30,0.8)" stroke="#ffe3a8" strokeWidth={3} />
              {t === "SCIENTIST" ? <g><path d="M-20,-90 h40 v40 l40,70 h-120 l40,-70 Z" fill="none" stroke="#9ff0e8" strokeWidth={6} /><circle cx={-6} cy={4} r={8} fill="#9ff0e8" /></g> : null}
              {t === "DETECTIVE" ? <g><circle cx={-10} cy={-40} r={36} fill="none" stroke="#9ff0e8" strokeWidth={8} /><path d="M16,-14 L50,20" stroke="#9ff0e8" strokeWidth={12} strokeLinecap="round" /></g> : null}
              {t === "RESEARCHER" ? <g>{[0, 1, 2].map((i) => <rect key={i} x={-60 + i * 40} y={-90 + (i % 2) * 6} width={32} height={100} fill="none" stroke="#9ff0e8" strokeWidth={5} />)}</g> : null}
              <text x={0} y={56} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={28} letterSpacing={3} fill="#fff">{t as string}</text>
            </g>;
          })}
          {/* the on-screen question */}
          <g opacity={ramp(f, D1 + 2, D1 + 12)} transform={`translate(540 ${330})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={44} letterSpacing={10} fill="#ffe3a8" stroke="#000" strokeOpacity={0.6} strokeWidth={6} paintOrder="stroke">AN UNFAIR</text>
            <text x={0} y={110} textAnchor="middle" fontFamily={SERIF} fontSize={120} fill="#fff" stroke="#000" strokeOpacity={0.55} strokeWidth={8} paintOrder="stroke">ADVANTAGE?</text>
          </g>
          <Shards f={f} cx={540} cy={900} r={520} n={30} seed={8} />
        </g> : null}

        {/* the title also opens the scene, small, over the street */}
        <g opacity={vis(f, 4, cRec + 10, 8)} transform="translate(540 230)">
          <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} letterSpacing={10} fill="#fff" stroke="#000" strokeOpacity={0.6} strokeWidth={6} paintOrder="stroke">AN UNFAIR ADVANTAGE?</text>
        </g>
        <FilmLook f={f} grain={0.05} />
        {void eio}{void MONO}
      </svg>
    </AbsoluteFill>
  );
};
