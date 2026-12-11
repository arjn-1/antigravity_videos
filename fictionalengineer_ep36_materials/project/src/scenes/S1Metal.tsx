// S1 THE HUMAN MADE OF METAL — Shadow Puppet stage (style 27) with Art Deco gold highlights (style 34).
// Shot A: a leather puppet of Rayan raises his hand; the hand and arm turn to steel in a travelling wave.
// Shot B: close-up of his hand cycling steel → rubber → glass → diamond on the narration's words.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Hand } from "../components/cel";
import { W, H, clamp, ramp, sm, lerp, hash, Title } from "../styles/ep36/kit";
import { Body, DecoDefs, DecoFan, DecoText, PuppetDefs, PuppetScreen, Rod, SP, handWorld, Mat } from "../styles/ep36/mat";
import { wcue } from "../timing";

// hand paints in the Hand's local space (wrist at 0,0, fingertips ~ -420)
const HandPaints: React.FC<{ f: number }> = ({ f }) => {
  const sh = (Math.sin(f * 0.08) + 1) / 2;
  const tri = 46;
  return (
    <>
      <linearGradient id="hp-steel" gradientUnits="userSpaceOnUse" x1={-160} y1={-460} x2={160} y2={120}>
        <stop offset="0" stopColor="#3a414a" /><stop offset={0.14 + sh * 0.08} stopColor="#e6ecf2" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="0.45" stopColor="#7c8794" />
        <stop offset="0.58" stopColor="#363d46" /><stop offset={0.72 + sh * 0.06} stopColor="#c8d1da" /><stop offset="0.88" stopColor="#f3f7fa" /><stop offset="1" stopColor="#59626d" />
      </linearGradient>
      <linearGradient id="hp-steelS" gradientUnits="userSpaceOnUse" x1={0} y1={-460} x2={0} y2={120}><stop offset="0" stopColor="#59626d" /><stop offset="1" stopColor="#2a3038" /></linearGradient>
      <linearGradient id="hp-rubber" gradientUnits="userSpaceOnUse" x1={-160} y1={0} x2={160} y2={0}>
        <stop offset="0" stopColor="#8a2412" /><stop offset="0.35" stopColor="#e2502c" /><stop offset="0.55" stopColor="#f57a52" /><stop offset="1" stopColor="#7a1e0e" />
      </linearGradient>
      <linearGradient id="hp-glass" gradientUnits="userSpaceOnUse" x1={-160} y1={-460} x2={160} y2={120}>
        <stop offset="0" stopColor="#e6f9ff" stopOpacity={0.55} /><stop offset="0.45" stopColor="#9fe4ff" stopOpacity={0.16} /><stop offset="1" stopColor="#70c9ef" stopOpacity={0.4} />
      </linearGradient>
      <pattern id="hp-dia" patternUnits="userSpaceOnUse" width={tri * 2} height={tri * 1.7} x={0} y={0}>
        <rect width={tri * 2} height={tri * 1.7} fill="#d8f3ff" />
        <path d={`M0,0 L${tri},${tri * 1.7} L${tri * 2},0 Z`} fill="#ffffff" />
        <path d={`M0,0 L${tri},${tri * 1.7} L0,${tri * 1.7} Z`} fill="#a9dbf4" />
        <path d={`M${tri * 2},0 L${tri},${tri * 1.7} L${tri * 2},${tri * 1.7} Z`} fill="#c9c4ff" opacity={0.8} />
        <path d={`M0,0 L${tri},${tri * 1.7} L${tri * 2},0`} fill="none" stroke="#fff" strokeWidth={2} />
      </pattern>
    </>
  );
};
const PAINT: Record<string, { skin: string; skinS: string; lineC: string }> = {
  steel: { skin: "url(#hp-steel)", skinS: "url(#hp-steelS)", lineC: "#1c2026" },
  rubber: { skin: "url(#hp-rubber)", skinS: "#6c1a0c", lineC: "#4a1208" },
  glass: { skin: "url(#hp-glass)", skinS: "#ffffff", lineC: "#e8fbff" },
  diamond: { skin: "url(#hp-dia)", skinS: "#ffffff", lineC: "#7fb4d6" },
};

export const S1Metal: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const CUT = 146;
  // ---------- Shot A ----------
  const raise = sm(ramp(f, 10, 46));
  const pose = { ra: lerp(10, 150, raise), rb: lerp(8, 16, raise), la: lerp(8, 22, raise), lb: 20, lean: Math.sin(f * 0.05) * 1.2 };
  const waveA = 0.18 * sm(ramp(f, 54, 112));
  const px = 540, py = 1460, ps = 0.95;
  const hw = handWorld(pose, "r", px, py, ps);
  const hl = handWorld(pose, "l", px, py, ps);
  const decoA = sm(ramp(f, 80, 120));
  const titleK = ramp(f, 4, 22) * (1 - ramp(f, CUT - 10, CUT));
  // ---------- Shot B ----------
  const g = f - CUT;
  const cues: [Mat, number][] = [["steel", -999], ["rubber", wcue(1, 1, "S1") - CUT - 4], ["glass", wcue(1, 2, "S1") - CUT - 4], ["diamond", wcue(1, 4, "S1") - CUT - 4]];
  let cur = 0;
  cues.forEach(([, t], i) => { if (g >= t) cur = i; });
  const WAVE = 16;
  const wv = cur > 0 ? clamp((g - cues[cur][1]) / WAVE) : 1;
  const prev = cur > 0 ? cues[cur - 1][0] : "steel";
  const now = cues[cur][0];
  const hx = 540, hy = 1180 + (1 - sm(ramp(g, 0, 16))) * 140, hs = 1.62;
  const curl = [0, 0, 0, 0, 0].map((_, i) => 0.06 + 0.1 * Math.max(0, Math.sin(g * 0.12 + i * 0.7)) * (1 - wv * 0.3));
  // wave from the fingertips down (world coords)
  const tipY = hy - 440 * hs;
  const R = sm(wv) * 1100;
  const zoom = 1 + g * 0.0006;
  const labelK = sm(ramp(g, 4, 14));
  const pop = cur > 0 ? 1 + 0.15 * Math.max(0, 1 - (g - cues[cur][1]) / 10) : 1;
  return (
    <AbsoluteFill style={{ background: "#120a05" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <PuppetDefs f={f} cx={560} cy={f < CUT ? 900 : 1000} />
          <DecoDefs f={f} />
          <HandPaints f={f} />
        </defs>
        {f < CUT ? (
          <g>
            <PuppetScreen f={f}>
              {/* Art Deco highlight: a gold sunburst opens behind the raised hand */}
              <g opacity={decoA}><DecoFan cx={hw.x} cy={hw.y} r0={60} r1={420} open={decoA} full /></g>
              {/* ground strip in puppet leather with perforations */}
              <path d={`M0,1500 Q270,1470 540,1500 T1080,1500 V1920 H0 Z`} fill={SP.ink} />
              <Rod x={hl.x} y={hl.y} x2={hl.x - 60} />
              <Rod x={hw.x} y={hw.y} x2={hw.x + 140} />
              <Body f={f} x={px} y={py} s={ps} pose={pose} from="puppet" to="steel" wave={waveA} id="s1p" deco={1} />
              {/* glints where the steel catches the lamp */}
              {waveA > 0.05 ? [0, 1, 2].map((k) => { const a = Math.max(0, Math.sin((f - 60 - k * 17) * 0.16)); return <path key={k} d={`M${hw.x + (k - 1) * 40},${hw.y - 40 - 30 * a} l6,24 l24,6 l-24,6 l-6,24 l-6,-24 l-24,-6 l24,-6 Z`} fill="#fffbe8" opacity={a} />; }) : null}
            </PuppetScreen>
            <Title lines={[["WHAT IF YOU COULD TURN", "#fff3d6"], ["YOUR BODY INTO", "#fff3d6"], ["ANY MATERIAL?", "#ffd23f"]]} k={titleK} y={230} size={64} />
          </g>
        ) : (
          <g transform={`translate(540 1000) scale(${zoom}) translate(-540 -1000)`}>
            <PuppetScreen f={f} frame={false}>
              <DecoFan cx={540} cy={1500} r0={200} r1={1250} open={sm(ramp(g, 0, 20))} />
              <circle cx={540} cy={1000} r={520} fill="url(#dc-glow)" />
            </PuppetScreen>
            <defs>
              <radialGradient id="s1-wg" gradientUnits="userSpaceOnUse" cx={hx} cy={tipY} r={Math.max(1, R)}>
                <stop offset="0" stopColor="#fff" /><stop offset={Math.max(0, 1 - 50 / Math.max(R, 51))} stopColor="#fff" /><stop offset="1" stopColor="#000" />
              </radialGradient>
              <radialGradient id="s1-wi" gradientUnits="userSpaceOnUse" cx={hx} cy={tipY} r={Math.max(1, R)}>
                <stop offset="0" stopColor="#000" /><stop offset={Math.max(0, 1 - 50 / Math.max(R, 51))} stopColor="#000" /><stop offset="1" stopColor="#fff" />
              </radialGradient>
              <mask id="s1-m" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><rect width={W} height={H} fill="url(#s1-wg)" /></mask>
              <mask id="s1-mi" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><rect width={W} height={H} fill="url(#s1-wi)" /></mask>
              <mask id="s1-hm" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><Hand x={hx} y={hy} s={hs} curl={curl} skin="#fff" skinS="#fff" lineC="#fff" /></mask>
            </defs>
            {/* sleeve cuff below the wrist stays a jacket */}
            <rect x={hx - 150} y={hy + 120} width={300} height={500} rx={30} fill="#1c1c20" stroke="#0d0907" strokeWidth={8} />
            <path d={`M${hx - 150},${hy + 170} H${hx + 150}`} stroke="#3a3a42" strokeWidth={8} />
            <g mask={wv < 1 ? "url(#s1-mi)" : undefined} opacity={wv < 1 ? 1 : 0}>
              <Hand x={hx} y={hy} s={hs} curl={curl} {...PAINT[prev]} />
            </g>
            <g mask={wv < 1 ? "url(#s1-m)" : undefined}>
              <Hand x={hx} y={hy} s={hs} curl={curl} {...PAINT[now]} />
            </g>
            {/* glass refracts the lamp: a prism fringe; diamond sparkles; steel has a moving glint */}
            <g mask="url(#s1-hm)">
              {now === "steel" ? <rect x={0} y={((g * 22) % 1400) - 200} width={W} height={40} fill="#fff" opacity={0.3} transform="skewY(-18)" /> : null}
              {now === "rubber" ? <ellipse cx={hx - 70} cy={hy - 260} rx={22} ry={110} fill="#fff1ea" opacity={0.5 * wv} /> : null}
              {now === "glass" ? <g opacity={wv}>{["#ff8ad0", "#ffe58a", "#8affc8", "#8ab8ff"].map((c, i) => <path key={c} d={`M${hx - 200 + i * 14},${hy - 700} L${hx + 80 + i * 14},${hy + 100}`} stroke={c} strokeWidth={10} opacity={0.4} />)}</g> : null}
              {now === "diamond" ? Array.from({ length: 6 }, (_, k) => { const a = Math.max(0, Math.sin(((g + k * 5) % 14) / 14 * Math.PI)); const x = hx + (hash(k * 3 + Math.floor((g + k * 5) / 14)) - 0.5) * 300, y = hy - 100 - hash(k * 7 + Math.floor((g + k * 5) / 14)) * 500; return <path key={k} d={`M${x},${y - 34 * a} L${x + 6},${y - 6} L${x + 34 * a},${y} L${x + 6},${y + 6} L${x},${y + 34 * a} L${x - 6},${y + 6} L${x - 34 * a},${y} L${x - 6},${y - 6} Z`} fill="#fff" />; }) : null}
              {wv < 1 ? <circle cx={hx} cy={tipY} r={Math.max(1, R - 20)} fill="none" stroke="#fff" strokeWidth={16} opacity={0.85} /> : null}
            </g>
            {/* Art Deco watch-band ring as a gold accent on the steel wrist */}
            <path d={`M${hx - 130},${hy + 40} H${hx + 130}`} stroke="url(#dc-goldh)" strokeWidth={6} opacity={now === "steel" ? 1 : 0.4} />
          </g>
        )}
        {f >= CUT ? (
          <g opacity={labelK} transform={`translate(540 330) scale(${(0.85 + 0.15 * labelK) * pop}) translate(-540 -330)`}>
            <DecoText y={360} t={now.toUpperCase()} size={150} ls={14} />
            <g transform="translate(0 420)">
              {(["steel", "rubber", "glass", "diamond"] as Mat[]).map((m, i) => {
                const on = i <= cur;
                const x = 540 + (i - 1.5) * 170;
                return <g key={m} opacity={on ? 1 : 0.35}>
                  <path d={`M${x},-26 L${x + 26},0 L${x},26 L${x - 26},0 Z`} fill={m === "steel" ? "#d5dde6" : m === "rubber" ? "#e2502c" : m === "glass" ? "#9fe4ff" : "#ffffff"} stroke="url(#dc-goldh)" strokeWidth={4} />
                </g>;
              })}
            </g>
          </g>
        ) : null}
        {/* a soft dip to black into the next scene */}
        <rect width={W} height={H} fill="#000" opacity={ramp(f, dur - 6, dur) * 0.9} />
      </svg>
    </AbsoluteFill>
  );
};
