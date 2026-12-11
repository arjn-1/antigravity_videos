// S2 — THE WORLD RUNS BACKWARDS (0:09–0:20). The main visual highlight.
//  A (0–40)   Style 29: Noah's engraved watch, glowing; the hands spin backwards past 8:17.
//  B (40–100) Style 09 + 13: the rainy night crossing frozen; a gold one-line wave winds outward from his wrist;
//             on "backwards" the rain starts rising off the street and splashes fold back into droplets.
//  C (100–140) the car reverses smoothly away from the crossing, wheels turning the wrong way; a door swings shut.
//  D (140–235) Style 70: the rewind as a silent film — people walking backwards, a paper plane flying back into a
//             hand, a cup gathering its spilled coffee and rising into a hand, the camera travelling backwards;
//             a gold time line races right-to-left with an engraved counter running to 24:00:00.
//  E (235–end) normal again: the same crossing, 8:17 PM the previous day; Noah alone remembers.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { Walker } from "../components/walker";
import { EngravedWatch } from "../components/watch";
import { Car, CityCrossing, EngravedText, Mug, Plate, Rain } from "../components/x_s23";
import {
  GOLD, INK, OneLine, OneLineDefs, SilentDefs, SilentShot, UrbanDefs, UrbanPage, Title, Wash, clamp, hash, lerp, ramp, seed3, sm, spiralPts, timelinePts,
} from "../styles/ep35/kit";
import { wcue } from "../timing";

const Defs = () => <defs><UrbanDefs /><OneLineDefs /><SilentDefs /></defs>;

// Paper plane path (screen), flown backwards: from the far right back to the boy's hand.
const PLANE = (u: number) => ({ x: lerp(980, 300, u), y: 820 + Math.sin(u * Math.PI * 1.4) * -160 + u * 160, a: -12 + Math.cos(u * 4) * 14 });

export const S2Rewind: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const se = seed3(f);
  const cBack = wcue(2, 6, "S2"); // "backwards"
  const cCars = wcue(3, 0, "S2");
  const cPeople = wcue(3, 2, "S2");
  const cRain = wcue(3, 5, "S2");
  const cRem = wcue(4, 8, "S2");
  const A1 = 40, B1 = Math.max(cCars - 6, 96), C1 = 142, D1 = Math.max(cRain + 30, 200);
  const DL = D1 - C1;
  // ---------- A: the watch
  if (f < A1) {
    const spin = sm(ramp(f, 10, A1)) ** 2 * 3; // hours rewound so far (visual)
    const m = 17 - spin * 60, h = 8 + m / 60;
    return (
      <AbsoluteFill>
        <EngravedWatch f={f} cx={540} cy={880} R={lerp(330, 360, f / A1)} h={h} m={((m % 60) + 60) % 60} s={(((-f * 9) % 60) + 60) % 60} glow={0.6 + 0.4 * Math.sin(f * 0.4)} gears={1} gearRot={-f * 0.06 * (1 + spin)} label="8:17 PM" trail={ramp(f, 6, A1)} />
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <EngravedText x={540} y={1700} text="REWIND · 24 H" size={60} id="s2a" op={ramp(f, 14, 22)} />
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- B/C: the frozen crossing, the gold wave, rain reversing, the car reversing
  if (f < C1) {
    const wave = ramp(f, A1, A1 + 36);
    const rev = ramp(f, cBack - 4, cBack + 10); // 0 frozen → 1 running backwards
    const rt = -Math.max(0, f - (cBack - 4)) * rev * 1.4; // rain time runs backwards
    const carU = sm(ramp(f, B1 - 2, C1 - 2));
    const carX = lerp(640, -420, carU);
    const pan = -60 * sm(ramp(f, B1, C1)); // camera drifting backwards
    const door = lerp(0.25, 1, sm(ramp(f, B1 + 10, C1 - 4))); // the shop door swings shut (backwards)
    const wrist = { x: 330, y: 1060 };
    return (
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <Defs />
          <UrbanPage night={0.55}>
            <CityCrossing f={f} seed={se} pan={pan} door={door} />
            <Car x={carX} y={1290} seed={se + 20} wheel={-carU * 900} lights={1} />
            <Walker who="maya" f={f} x={610 + pan} y={1330} h={460} phase={1.2 - rev * (f - cBack) * 0.18} stride={0.9} dir={1} id="s2m" />
            <Walker who="noah" f={f} x={300 + pan} y={1360} h={520} phase={0.4} stride={0.25} reach={0.9 * (1 - rev * 0.6)} id="s2n" />
          </UrbanPage>
          <rect width={1080} height={1920} fill="#0e1430" opacity={0.38} style={{ mixBlendMode: "multiply" }} />
          {/* headlight glow over the night wash */}
          <g style={{ mixBlendMode: "screen" }}><ellipse cx={carX + 226} cy={1220} rx={70} ry={40} fill="#fff1b0" opacity={0.5} /></g>
          <Rain t={rt} v={rev > 0.1 ? -1 : 1} op={0.6} />
          {/* the temporal wave: one gold line winding outward from his wrist */}
          <OneLine pts={spiralPts(wrist.x, wrist.y, 8, 120 + 1300 * wave, 4.5, 600, f * 0.05, 0.8)} b={Math.min(1, wave * 1.15)} w={7} op={1 - 0.75 * ramp(f, cBack + 4, cBack + 26)} />
          <OneLine pts={spiralPts(wrist.x, wrist.y, 4, 160, 2, 200, -f * 0.2)} b={1} w={5} dot={false} op={0.8} />
          {f >= cCars - 2 ? <text x={540} y={300} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={700} fontSize={34} fill="#ffd77a" opacity={ramp(f, cCars - 2, cCars + 6)}>◀◀ REVERSE</text> : null}
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- D: the rewind as a silent film
  if (f < D1) {
    const g = f - C1;
    const u = ramp(f, C1, D1); // rewind progress (speeds up)
    const fast = 1 + 3 * u * u;
    const t = -(g * fast);
    const pan = -t * 2.2; // camera travelling backwards: the city slides the other way
    const sub = g < DL * 0.36 ? 0 : g < DL * 0.66 ? 1 : 2;
    const hours = Math.min(24, Math.floor(u * u * 24.99));
    const mins = Math.floor((u * 24 * 60) % 60), secs = Math.floor((g * 37) % 60);
    const counter = `-${String(hours).padStart(2, "0")}:${String(hours >= 24 ? 0 : mins).padStart(2, "0")}:${String(hours >= 24 ? 0 : secs).padStart(2, "0")}`;
    const line = timelinePts(1700, 120, 3, -80, 1160, 500, 7).reverse(); // racing right → left
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <Defs />
          <SilentShot f={f} iris={g < 8 ? lerp(220, 1400, g / 8) : undefined} iy={900}>
            {sub === 0 ? (
              // people walking backwards on the crossing, rain rising
              <UrbanPage night={0.3}>
                <CityCrossing f={f} seed={se} pan={pan % 400} />
                {[0, 1, 2, 3].map((k) => (
                  <Walker key={k} who="extra" f={f} x={((200 + k * 260 - t * (5 + k)) % 1300 + 1300) % 1300 - 110} y={1300 + k * 40} h={420 + k * 30}
                    phase={t * 0.22 + k} dir={1} umbrella={k % 2 === 0} tint={{ coat: ["#7a6a9a", "#c76e3c", "#47708f", "#8fa070"][k], legs: "#3a3a42", hair: k % 2 ? "#2a1a10" : "#6a4a2a" }} id={`s2x${k}`} />
                ))}
              </UrbanPage>
            ) : sub === 1 ? (
              // a paper plane flying back into a hand
              <UrbanPage night={0.2}>
                <CityCrossing f={f} seed={se} pan={pan % 400} />
                {(() => {
                  const pu = sm(ramp(g, DL * 0.36, DL * 0.64));
                  const pl = PLANE(pu);
                  return (
                    <g>
                      <Walker who="extra" f={f} x={230} y={1340} h={430} phase={0.3} stride={0.1} reach={0.8 * pu} tint={{ coat: "#e8a93f", legs: "#47708f", hair: "#3a2414" }} id="s2kid" />
                      <g transform={`translate(${pl.x} ${pl.y}) rotate(${pl.a}) scale(1.9)`}>
                        <path d="M-70,0 L60,-26 L-10,8 Z M-10,8 L60,-26 L-40,30 Z" fill="#fffaf0" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
                      </g>
                      <path d={Array.from({ length: 12 }, (_, i) => { const q = PLANE(Math.max(0, pu - 0.25) + (i / 11) * Math.min(0.25, pu)); return `${i ? "L" : "M"}${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join("")} stroke={INK} strokeWidth={2.5} strokeDasharray="12 10" fill="none" opacity={0.6} />
                    </g>
                  );
                })()}
              </UrbanPage>
            ) : (
              // spilled coffee gathering back into a cup that rises into a hand
              <UrbanPage night={0.15}>
                {(() => {
                  const cu = sm(ramp(g, DL * 0.66, DL - 4));
                  const cy = lerp(1330, 840, cu);
                  return (
                    <g>
                      <Wash><path d="M30,1120 L1060,1100 L1060,1920 L30,1920 Z" fill="#8f7f68" opacity={0.75} /><ellipse cx={540} cy={1360} rx={260 * (1 - cu)} ry={36 * (1 - cu)} fill="#8f5430" opacity={0.85} /></Wash>
                      {Array.from({ length: 16 }, (_, i) => {
                        const a = (i / 16) * Math.PI * 2, r = 280 * (1 - cu) * (0.6 + hash(i) * 0.6);
                        return <circle key={i} cx={540 + Math.cos(a) * r} cy={lerp(1340, cy - 40, cu) + Math.sin(a) * r * 0.25 - Math.sin(cu * Math.PI) * 120 * hash(i * 3)} r={9 + hash(i) * 8} fill="#8f5430" stroke={INK} strokeWidth={2} opacity={1 - cu * 0.9} />;
                      })}
                      <Hand x={540} y={lerp(260, 420, cu)} s={1.1} rot={180} curl={[0.5, 0.45, 0.45, 0.45, 0.45].map((c) => c * cu)} watch={false} />
                      <Mug x={540} y={cy} rot={lerp(110, 0, cu)} seed={se + 30} s={1.4} />
                    </g>
                  );
                })()}
              </UrbanPage>
            )}
          </SilentShot>
          {/* racing gold line + engraved counter over the film */}
          <OneLine pts={line} b={Math.min(1, u * 1.3)} a={Math.max(0, u * 1.3 - 0.5)} w={9} />
          <Plate x={540} y={300} w={640} h={140}>
            <EngravedText x={540} y={338} text={counter} size={84} id="s2c" />
          </Plate>
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- E: normal again — the same crossing, yesterday at 8:17 PM
  const e = f - D1;
  const close = f >= cRem - 6;
  const k = ramp(e, 0, 10);
  if (!close) {
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <Defs />
          <g opacity={k}>
            <UrbanPage night={0.28}>
              <CityCrossing f={f} seed={se} pan={0} door={1} />
              <Car x={-260 + e * 2} y={1290} seed={se + 20} wheel={e * 6} lights={0.6} color="#47708f" />
              <Walker who="extra" f={f} x={760} y={1340} h={430} phase={0} stride={0} reach={0.55} tint={{ coat: "#8fa070", legs: "#3a3a42", hair: "#2a1a10" }} id="s2ph" />
              <Walker who="extra" f={f} x={880 - e * 3} y={1380} h={450} phase={e * 0.2} dir={-1} tint={{ coat: "#c76e3c", legs: "#47708f", hair: "#5a3a20" }} id="s2w" />
              <Walker who="noah" f={f} x={330} y={1370} h={540} phase={0} stride={0} id="s2n2" />
            </UrbanPage>
            {/* the passer-by's phone glow */}
            <g style={{ mixBlendMode: "screen" }}><circle cx={798} cy={1060} r={24} fill="#cfe4ff" opacity={0.6} /></g>
            <Plate x={540} y={300} w={720} h={130}>
              <EngravedText x={540} y={334} text="8:17 PM · YESTERDAY" size={62} id="s2y" />
            </Plate>
          </g>
          <rect width={1080} height={1920} fill="#fff6dc" opacity={0.7 * (1 - ramp(e, 0, 6))} />
        </svg>
      </AbsoluteFill>
    );
  }
  const c = f - (cRem - 6);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <Defs />
        <UrbanPage night={0.3}>
          <g opacity={0.55}><CityCrossing f={f} seed={se} pan={-40 - c} /></g>
          <CelFace who="noah" f={f} x={540} y={lerp(1000, 980, ramp(c, 0, 60))} s={lerp(1.55, 1.7, ramp(c, 0, 80))} expr="shocked" expr2="serious" mix={sm(ramp(c, 10, 40))} look={[0.3, 0]} boil id="s2f" />
        </UrbanPage>
        <OneLine pts={spiralPts(540, 900, 520, 420, 1, 300, -c * 0.03)} b={1} w={5} dot={false} op={0.5 * ramp(c, 0, 15)} />
      </svg>
      <Title lines={[["ONLY YOU", "#ffffff"], ["REMEMBER", GOLD]]} k={ramp(c, 22, 32) * (1 - ramp(f, dur - 6, dur))} y={260} size={74} />
    </AbsoluteFill>
  );
};
void clamp;
