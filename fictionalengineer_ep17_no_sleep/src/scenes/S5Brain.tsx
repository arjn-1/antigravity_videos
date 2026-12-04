// S5 — WHAT ABOUT THE HUMAN BRAIN? (0:47–1:07). A scientific brain visualisation with firing neural
// pathways → REAL science: humans need sleep (memory, learning, brain function, physical health) →
// the FICTIONAL premise: an evolved alternative system takes over those jobs → the healthy, active hero
// learning, exercising, creating → a quiet beat at a window at dawn: more time ≠ a better life.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Dust, cam, ramp } from "../doc/kit";
import { ArchDefs } from "../doc/arch";
import { Person, CAST } from "../doc/people";
import { SANS, SERIF } from "../doc/palette";
import { NeonDefs, Brain, Callout, WindowFrame, Screen } from "../doc/x_s45";
import { clamp, ease, eio, eout, lerp } from "../kit/common";
import { wcue } from "../timing";

const vis = (f: number, a: number, b: number, fade = 12) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

const TopText: React.FC<{ f: number; a: number; b: number; lines: string[]; y?: number; s?: number; c?: string; tag?: string; tagC?: string }> = ({ f, a, b, lines, y = 190, s = 68, c = "#fff", tag, tagC = "#7fd8ff" }) => {
  const k = vis(f, a, b, 10);
  if (k <= 0) return null;
  const sl = 0.9 + 0.1 * eout(clamp((f - a + 10) / 14));
  return (
    <g opacity={k} transform={`translate(540 ${y}) scale(${sl})`}>
      {tag ? <g><rect x={-tag.length * 9.5 - 24} y={-78} width={tag.length * 19 + 48} height={50} rx={25} fill="rgba(6,12,22,0.85)" stroke={tagC} strokeWidth={3} />
        <text x={0} y={-44} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} letterSpacing={2} fill={tagC}>{tag}</text></g> : null}
      {lines.map((l, i) => <text key={i} x={0} y={i * s * 1.12 + s * 0.6} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={s} letterSpacing={2} fill={c} stroke="#000" strokeWidth={10} strokeOpacity={0.55} paintOrder="stroke">{l}</text>)}
    </g>
  );
};

export const S5Brain: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cReal = wcue(11, 0, "S5");
  const cMem = wcue(11, 6, "S5");
  const cLearn = wcue(11, 7, "S5");
  const cBrainF = wcue(11, 8, "S5");
  const cHealth = wcue(11, 11, "S5");
  const cImag = wcue(12, 0, "S5");
  const cDiff = wcue(12, 9, "S5");
  const cAnd = wcue(13, 0, "S5");
  const B0 = cReal - 10, C0 = cImag - 6, D0 = cDiff + 6, E0 = cAnd - 14;
  const vBrain = vis(f, -20, D0), vD = vis(f, D0, E0), vE = vis(f, E0, dur + 20);
  const alt = ease(ramp(f, C0, C0 + 30));
  const absorb = ease(ramp(f, cImag + 20, cDiff));
  const callK = (t: number) => clamp((f - t + 4) / 10) * (1 - absorb);
  return (
    <AbsoluteFill style={{ background: "#04070d" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ArchDefs /><NeonDefs /></defs>

        {/* A–C — the brain */}
        {vBrain > 0 ? <g opacity={vBrain}>
          <rect width={1080} height={1920} fill="url(#x45-brainbg)" />
          {/* faint lab grid */}
          <g opacity={0.12} stroke="#7fd8ff" strokeWidth={1}>
            {Array.from({ length: 20 }).map((_, i) => <line key={`v${i}`} x1={i * 60} y1={0} x2={i * 60} y2={1920} />)}
            {Array.from({ length: 33 }).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 60} x2={1080} y2={i * 60} />)}
          </g>
          <g transform={cam(lerp(1.15, 1.0, eio(ramp(f, 0, B0))), 540, 860)}>
            <Brain x={540} y={800} s={1.08} f={f} tint={ease(ramp(f, cBrainF - 4, cBrainF + 12)) * (1 - alt)} fire={ease(ramp(f, 4, 30))} alt={alt}
              glowHippo={ease(ramp(f, cMem - 4, cMem + 10)) * (1 - absorb)} lobeLabels={ease(ramp(f, cBrainF, cBrainF + 12)) * (1 - absorb)} />
            {/* the fictional evolved system: a cyan core that absorbs the four jobs */}
            {alt > 0 ? <g opacity={alt}>
              {[0, 1, 2].map((i) => <circle key={i} cx={540} cy={760} r={120 + i * 70 + Math.sin(f * 0.12 + i) * 12} fill="none" stroke="#3ff0d8" strokeWidth={6 - i * 1.5} strokeDasharray={`${30 + i * 10} ${18 + i * 8}`} transform={`rotate(${f * (2 - i)} 540 760)`} opacity={0.8 - i * 0.2} />)}
              <circle cx={540} cy={760} r={70 + 6 * Math.sin(f * 0.2)} fill="#3ff0d8" opacity={0.35} />
              <circle cx={540} cy={760} r={34} fill="#dffff9" />
            </g> : null}
          </g>
          {/* REAL science callouts (outside the subtitle band) */}
          <Callout x={290} y={1230} px={530} py={870} title="MEMORY" sub="sleep helps store memories" k={callK(cMem)} c="#ffd36f" />
          <Callout x={790} y={1230} px={640} py={760} title="LEARNING" sub="connections get strengthened" k={callK(cLearn)} c="#7fd8ff" />
          <Callout x={290} y={1680} px={330} py={680} title="BRAIN FUNCTION" sub="focus · mood · decisions" k={callK(cBrainF)} c="#ff9fd0" />
          <Callout x={790} y={1680} px={720} py={1000} title="PHYSICAL HEALTH" sub="repair · immunity · growth" k={callK(cHealth)} c="#8ff0c0" />
          {/* absorbed icons flying into the core */}
          {absorb > 0 && absorb < 1 ? [[290, 1230, "#ffd36f"], [790, 1230, "#7fd8ff"], [290, 1680, "#ff9fd0"], [790, 1680, "#8ff0c0"]].map(([x, y, c], i) => (
            <circle key={i} cx={lerp(x as number, 540, absorb)} cy={lerp(y as number, 760, absorb)} r={26 * (1 - absorb) + 6} fill={c as string} opacity={1 - absorb * 0.6} />
          )) : null}
          <TopText f={f} a={0} b={B0} lines={["THE HUMAN BODY", "WOULD NEED", "TO CHANGE"]} y={150} s={74} />
          <TopText f={f} a={B0} b={C0} lines={["REAL HUMANS", "NEED SLEEP"]} y={170} s={84} tag="REAL SCIENCE" tagC="#ffd36f" />
          <TopText f={f} a={C0} b={D0} lines={["AN EVOLVED", "ALTERNATIVE SYSTEM"]} y={170} s={70} c="#dffff9" tag="FICTIONAL · IMAGINED BIOLOGY" tagC="#3ff0d8" />
        </g> : null}

        {/* D — the healthy, active hero: learning · exercising · creating */}
        {vD > 0 ? <g opacity={vD}>
          {(() => {
            const seg = (E0 - D0) / 3;
            const i = Math.min(2, Math.floor((f - D0) / seg));
            const lf = f - D0 - i * seg;
            const bg = ["#1a2a3a", "#2a2a22", "#2a1e2e"][i];
            const label = ["LEARNING", "EXERCISING", "CREATING"][i];
            return <g>
              <g transform={cam(lerp(1.0, 1.08, lf / seg), 540, 960)}>
                <rect x={-200} y={-200} width={1480} height={2400} fill={bg} />
                <rect x={-200} y={1500} width={1480} height={700} fill="#14110e" />
                {i === 0 ? <g><Screen x={760} y={900} w={420} h={260} f={f} seed={7} c="#ffd36f" /><Person {...CAST.hero} x={400} y={1560} h={980} t={f} mood="smile" aL={40} eL={40} hold="book" facing={0.4} /></g> : null}
                {i === 1 ? <g>
                  {Array.from({ length: 8 }).map((_, k) => <rect key={k} x={((k * 220 - f * 14) % 1760 + 1760) % 1760 - 300} y={1500} width={120} height={14} fill="#3a3a30" />)}
                  <Person {...CAST.hero} x={540} y={1560} h={980} t={f} mood="smile" walk={f * 0.45} facing={0.3} />
                </g> : null}
                {i === 2 ? <g>
                  <rect x={600} y={620} width={360} height={460} fill="#f2ead8" stroke="#6a4428" strokeWidth={14} />
                  <path d={`M640,${1000 - lf * 4} C720,${780} 820,${900} 920,${700 + Math.sin(f * 0.1) * 20}`} stroke="#2f7f8f" strokeWidth={18} fill="none" strokeLinecap="round" />
                  <circle cx={760} cy={760} r={60} fill="#e8a23a" opacity={0.8} />
                  <path d="M640,1080 L600,1500 M920,1080 L960,1500" stroke="#6a4428" strokeWidth={14} />
                  <Person {...CAST.hero} x={360} y={1560} h={980} t={f} mood="smile" aR={110} eR={-30} facing={0.5} />
                </g> : null}
              </g>
              <text x={540} y={230} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={84} letterSpacing={8} fill="#fff" stroke="#000" strokeWidth={10} strokeOpacity={0.55} paintOrder="stroke">{label}</text>
            </g>;
          })()}
        </g> : null}

        {/* E — a quiet beat at the window, dawn */}
        {vE > 0 ? <g opacity={vE}>
          <g transform={cam(lerp(1.0, 1.1, eio(ramp(f, E0, dur))), 540, 900)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#15110e" />
            <WindowFrame x={180} y={260} w={720} h={900} fill="url(#x45-dawn)" />
            <circle cx={640} cy={980} r={90} fill="#fff1c8" opacity={0.85} />
            <path d="M180,1050 L260,960 L340,1010 L440,900 L560,990 L700,930 L900,1000 L900,1160 L180,1160 Z" fill="#3a3050" opacity={0.85} />
            <path d="M180,260 L900,1160" stroke="#fff4d8" strokeWidth={0} />
            <rect x={-200} y={1190} width={1480} height={1000} fill="#1c1612" />
            <path d="M260,1190 L120,1920 L960,1920 L820,1190 Z" fill="#ffcf8a" opacity={0.08} />
            <Person {...CAST.hero} x={540} y={1990} h={1250} t={f} mood="neutral" facing={-0.6} />
          </g>
          <text x={540} y={170} textAnchor="middle" fontFamily={SERIF} fontSize={54} fill="#fff4d8" stroke="#000" strokeWidth={8} strokeOpacity={0.5} paintOrder="stroke" opacity={ease(ramp(f, cAnd + 20, cAnd + 40))}>more time isn't always a better life</text>
        </g> : null}

        <Dust f={f} n={26} op={0.3} />
        <FilmLook f={f} grain={0.06} />
      </svg>
    </AbsoluteFill>
  );
};
