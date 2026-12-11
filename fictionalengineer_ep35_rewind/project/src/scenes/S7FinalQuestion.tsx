// S7 — THE FINAL QUESTION (1:13–1:25). Night: Noah beside his apartment window, the city glowing (Style 09). His watch
// glows; an engraved countdown (Style 29) reads 24 HOURS COMPLETE. He looks at Maya's photo, then back at the watch;
// a golden one-line (Style 13) begins to travel backwards around the dial — cut to black before he activates it.
// The question; FICTIONAL ENGINEER.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { EngravedWatch } from "../components/watch";
import { INK, OneLineDefs, UrbanDefs, held3, lerp, ramp, sm } from "../styles/ep35/kit";
import { wcue } from "../timing";
import { Apartment, Photo } from "./S6HiddenCost";

export const S7FinalQuestion: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = held3(f);
  const cTom = wcue(14, 1, "S7"); // "tomorrow"
  const cAgain = wcue(14, 7, "S7");
  const cRewrite = wcue(15, 5, "S7");
  const cEnd = wcue(15, 13, "S7") + 16; // after "it?"
  const T1 = Math.max(60, cAgain - 6); // window → countdown
  const T2 = T1 + 44; // countdown → photo/face
  const T3 = Math.max(T2 + 40, cRewrite - 10); // → final watch with the trail
  if (f >= cEnd) {
    const q = ramp(f, cEnd + 6, cEnd + 18);
    const brand = ramp(f, cEnd + 50, cEnd + 64);
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <g opacity={q} transform={`translate(540 800) scale(${0.92 + 0.08 * sm(q)}) translate(-540 -800)`}>
            <text x={540} y={740} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={68} fill="#fff">WOULD YOU REWIND</text>
            <text x={540} y={830} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={68} fill="#ffcf5a">YOUR LAST 24 HOURS?</text>
          </g>
          <g opacity={brand}>
            <text x={540} y={1180} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={60}><tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>
            <text x={540} y={1232} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={24} letterSpacing={5} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
            <text x={540} y={1640} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={22} fill="#7d8798">A fictional "what if". The time-reversal rules are invented for the story.</text>
            <text x={540} y={1672} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={20} fill="#5d6a80">Styles 09 · 13 · 29 · 70 from deenukhan/animation-styles (MIT)</text>
          </g>
        </svg>
      </AbsoluteFill>
    );
  }
  if (f < T1) {
    // Noah beside the window at night, the city glowing; his watch starts to glow
    const glow = sm(ramp(f, cTom, cTom + 30));
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><UrbanDefs /><OneLineDefs /></defs>
          <Apartment f={f} night={0.9}>
            <CelFace who="noah" f={sf} x={330} y={lerp(1060, 1040, ramp(f, 0, T1))} s={1.05} expr="serious" look={[0.9, -0.1]} turn={0.7} id="s7a" light="#9fb8ff" />
            <Hand x={560} y={1640} s={0.75} rot={-20} back watch curl={[0.3, 0.4, 0.45, 0.5, 0.55]} skin="#c68a62" skinS="#93583c" />
            {glow > 0 ? <circle cx={560 - 0.75 * 62 * Math.sin(-20 * Math.PI / 180)} cy={1640 + 0.75 * 62} r={60 + 10 * Math.sin(f * 0.3)} fill="#ffcf5a" opacity={0.45 * glow} filter="url(#ol-glow)" /> : null}
          </Apartment>
        </svg>
      </AbsoluteFill>
    );
  }
  if (f < T2) {
    const k = f - T1;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <EngravedWatch f={f} cx={540} cy={900} R={330} h={8} m={17} s={0} gears={1} gearRot={k * 0.01} glow={0.7 + 0.3 * Math.sin(f * 0.3)} label={k < 21 ? `23:59:${String(39 + k).padStart(2, "0")}` : "24:00:00"} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <text x={540} y={300} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={44} letterSpacing={6} fill="#ffd77a" opacity={ramp(k, 20, 28)}>24 HOURS COMPLETE</text>
          <text x={540} y={350} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={26} letterSpacing={6} fill="#e2ba62" opacity={ramp(k, 26, 34)}>READY</text>
        </svg>
      </AbsoluteFill>
    );
  }
  if (f < T3) {
    // he looks at Maya's photo, then back at the watch
    const k = f - T2;
    const half = (T3 - T2) / 2;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><UrbanDefs /></defs>
          <Apartment f={f} night={0.9} window={false}>
            {k < half ? <Photo f={f} x={540} y={900} s={2.2} rot={-3} id="s7p" /> : (
              <g>
                <CelFace who="noah" f={sf} x={540} y={980} s={1.9} expr="serious" expr2="worried" mix={sm(ramp(k, half, half + 20)) * 0.6} look={[0.2, 0.9]} boil id="s7f" light="#ffcf5a" />
                <rect width={1080} height={1920} fill="#ffcf5a" opacity={0.08 + 0.05 * Math.sin(f * 0.3)} style={{ mixBlendMode: "screen" }} />
              </g>
            )}
            <path d="M0,0" stroke={INK} />
          </Apartment>
        </svg>
      </AbsoluteFill>
    );
  }
  // final watch: the golden line travels backwards around the clock face … cut to black before he activates it
  const k = f - T3;
  const trail = sm(ramp(k, 4, cEnd - T3 - 4));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <EngravedWatch f={f} cx={540} cy={900} R={lerp(330, 380, ramp(k, 0, cEnd - T3))} h={8} m={17} s={0} gears={1} gearRot={-k * 0.02} glow={0.9} trail={trail} label="8:17 PM" />
      {void dur}
    </AbsoluteFill>
  );
};
