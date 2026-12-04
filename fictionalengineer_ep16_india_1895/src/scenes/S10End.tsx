// S10 — FINAL QUESTION (5:41–6:07). Split screen: REAL HISTORY vs ALTERNATE (fictional) India;
// the two halves slide together into one map; the camera pulls back above the subcontinent at night;
// "WHAT WOULD INDIA LOOK LIKE TODAY?" and the FictionalEngineer end card with the debate question.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Badge, Dust, cam, ramp } from "../doc/kit";
import { IndiaMap } from "../doc/map";
import { D, SERIF, SANS } from "../doc/palette";
import { clamp, ease, eio, eout, lerp } from "../kit/common";
import { wcue } from "../timing";

export const S10End: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c37 = wcue(37, 0, "S10");
  const cBut = wcue(38, 0, "S10");
  const cQ = wcue(39, 0, "S10");
  const cShould = wcue(39, 3, "S10");
  const merge = ease(ramp(f, cBut - 10, cBut + 50));      // halves slide together
  const pull = eio(ramp(f, cBut + 20, cQ + 40));           // camera pulls back above the subcontinent
  const night = ramp(f, cBut + 30, cQ);
  const END0 = cShould - 6;
  const endK = ease(ramp(f, END0, END0 + 18));
  const split = 1 - merge;
  const panel = (side: -1 | 1) => {
    const real = side < 0;
    const x = 960 + side * 480 * split;
    return (
      <g>
        <clipPath id={`s10c${side}`}><rect x={side < 0 ? 0 : 960 - 960 * merge} y={0} width={side < 0 ? 960 + 960 * merge : 960 + 960 * merge} height={1080} /></clipPath>
        <g clipPath={`url(#s10c${side})`}>
          <rect width={1920} height={1080} fill={real ? "#2a2116" : "#10202a"} />
          <IndiaMap x={x} y={600} s={lerp(0.78, 1.0, merge)} style={real ? "vintage" : "clean"} f={f} id={`s10m${side}`}
            rails={1} altRails={real ? 0 : 1} labels={merge < 0.5} cartouche={false} compass={false} grid={!real}
            highlight={real ? [] : ["punjab", "bengal", "bombay", "madras", "nwp", "cp", "assam"]} hlK={0.35 * split} />
          {real ? <rect width={1920} height={1080} fill="#6a4a2a" opacity={0.18 * split} style={{ mixBlendMode: "multiply" }} /> : null}
        </g>
      </g>
    );
  };
  return (
    <AbsoluteFill style={{ background: "#07090c" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs><DocDefs /></defs>
        <g opacity={1 - endK}>
          <g transform={cam(lerp(1.0, 0.62, pull), 960, 560)}>
            <g opacity={1 - night}>{panel(-1)}{panel(1)}</g>
            {/* the night above the subcontinent */}
            {night > 0 ? <g opacity={night}>
              <rect x={-1200} y={-900} width={4320} height={2880} fill="#07101c" opacity={0.55} />
              <IndiaMap x={960} y={600} s={1.0} style="night" f={f} id="s10n" sea={false} paper={false} labels={false} cartouche={false} compass={false} grid={false} rails={1} altRails={1} />
            </g> : null}
          </g>
          {split > 0.02 ? <g opacity={split}>
            <rect x={958} y={0} width={4} height={1080} fill="#000" />
            <rect x={130} y={60} width={700} height={135} rx={8} fill="rgba(8,6,4,0.78)" />
            <rect x={1090} y={60} width={700} height={135} rx={8} fill="rgba(4,8,12,0.78)" />
            <text x={480} y={120} textAnchor="middle" fontFamily={SERIF} fontSize={54} fill={D.real}>REAL HISTORY</text>
            <text x={480} y={170} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={4} fill={D.text}>1947 · INDEPENDENCE AND PARTITION</text>
            <text x={1440} y={120} textAnchor="middle" fontFamily={SERIF} fontSize={54} fill={D.alt}>ALTERNATE HISTORY</text>
            <text x={1440} y={170} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={22} letterSpacing={4} fill={D.text}>1895 · SELF-RULE · FICTIONAL</text>
          </g> : null}
          {f > cQ - 20 ? <g opacity={ease(ramp(f, cQ - 20, cQ + 10))}>
            <text x={960} y={150} textAnchor="middle" fontFamily={SERIF} fontSize={76} fill={D.text} letterSpacing={3} stroke="#000" strokeOpacity={0.4} strokeWidth={6} paintOrder="stroke">WHAT WOULD INDIA LOOK LIKE TODAY?</text>
            <rect x={760} y={178} width={400 * ease(ramp(f, cQ, cQ + 20))} height={3} fill={D.real} />
          </g> : null}
          
          <Dust f={f} n={30} op={0.3} />
        </g>
        {/* end card */}
        {endK > 0 ? <g opacity={endK}>
          <rect width={1920} height={1080} fill="#0a0d12" />
          <rect width={1920} height={1080} fill="url(#d-vig)" />
          <text x={960} y={250} textAnchor="middle" fontFamily={SERIF} fontSize={56} fill={D.text}>Should Britain have granted India</text>
          <text x={960} y={330} textAnchor="middle" fontFamily={SERIF} fontSize={56} fill={D.text}>self-rule in 1895?</text>
          <text x={960} y={400} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={24} letterSpacing={8} fill={D.real}>TELL US IN THE COMMENTS</text>
          {(() => {
            const k = eout(clamp((f - END0 - 18) / 22));
            return <text x={960} y={640} textAnchor="middle" fontFamily="Lilita One" fontSize={150} opacity={k} transform={`translate(0 ${(1 - k) * 30})`} stroke="#0a0d12" strokeWidth={10} paintOrder="stroke">
              <tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>;
          })()}
          <rect x={560} y={690} width={800 * ease(ramp(f, END0 + 40, END0 + 60))} height={4} fill="#3fe0ff" />
          <text x={960} y={760} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={32} letterSpacing={8} fill={D.text} opacity={ease(ramp(f, END0 + 48, END0 + 64))}>QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
          <text x={960} y={850} textAnchor="middle" fontFamily={SANS} fontWeight={500} fontSize={20} letterSpacing={3} fill={D.real} opacity={ease(ramp(f, END0 + 60, END0 + 80)) * 0.85}>An alternate-history thought experiment. The 1895 settlement is fictional; real events are marked as such.</text>
        </g> : null}
        <FilmLook f={f} grain={0.07} />
        {f < 12 ? <rect width={1920} height={1080} fill="#000" opacity={1 - f / 12} /> : null}
        {f > dur - 12 ? <rect width={1920} height={1080} fill="#000" opacity={(f - (dur - 12)) / 12} /> : null}
        {void c37}
      </svg>
    </AbsoluteFill>
  );
};
