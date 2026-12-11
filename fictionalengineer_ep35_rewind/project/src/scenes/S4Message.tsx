// S4 — THE ONE MOMENT HE MUST CHANGE (0:31–0:44). A Style-70 silent-film flashback of the rainy crossing (Maya steps
// off the kerb, headlights, the car brakes hard, Noah reaches — cut away on the near-miss with an iris close).
// Back in yesterday's evening (Style 09 urban sketch): Noah's phone lights up — "Same place tomorrow?" — he types
// "Let's take the quieter street instead." and sends it. A slow push toward his determined eyes.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace, Hand } from "../components/cel";
import { Walker } from "../components/walker";
import { Buildings, Car, Phone, ROAD, Rain, Skid, Street } from "../components/x_s45";
import { INK, InkLayer, Intertitle, OneLineDefs, P, SilentDefs, SilentShot, UrbanDefs, UrbanPage, Wash, held3, lerp, outCubic, ramp, seed3, sk, skBox, sm } from "../styles/ep35/kit";
import { wcue } from "../timing";

const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const S4Message: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const hf = held3(f);
  const se = seed3(f);
  const cDanger = wcue(6, 9, "S4"); // "dangerous"
  const cChange = wcue(7, 2, "S4"); // "change"
  const cUntil = wcue(7, 5, "S4"); // "until"
  const cPower = wcue(7, 9, "S4"); // "power"
  const FB_END = Math.min(cDanger + 40, 132); // flashback ends with the iris close
  const ROOM_END = FB_END + 26; // a beat in his room as the phone lights up
  const PHONE_END = Math.max(cPower - 6, 270);

  // ---------- 1: silent-film flashback ----------
  if (f < FB_END) {
    const card = f < 16;
    const step = sm(ramp(hf, 18, cDanger + 4)); // Maya walks off the far kerb onto the crossing
    const carX = lerp(1180, 640, outCubic(ramp(hf, 30, cDanger + 12))); // brakes to a stop short of her
    const brake = ramp(hf, cDanger - 12, cDanger + 4);
    const reach = sm(ramp(hf, cDanger - 10, cDanger + 6));
    const irisK = ramp(f, FB_END - 14, FB_END);
    const irisOpen = ramp(f, 16, 26);
    const iris = irisOpen < 1 ? lerp(160, 1300, outCubic(irisOpen)) : lerp(1300, 40, irisK);
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><UrbanDefs /><SilentDefs /><OneLineDefs /></defs>
          {card ? (
            <SilentShot f={f}><Intertitle lines={["YESTERDAY", "8:17 PM"]} size={110} /></SilentShot>
          ) : (
            <SilentShot f={f} iris={iris} iy={1120}>
              <UrbanPage night={0.55} splat={false}>
                <Buildings se={se} />
                <Street se={se} wet />
                <Walker who="maya" f={hf} x={lerp(560, 600, step)} y={lerp(ROAD.far - 10, ROAD.far + 150, step)} h={lerp(330, 380, step)} phase={hf * 0.18} stride={1 - brake * 0.8} dir={1} umbrella id="s4m" expr={brake > 0.3 ? "shocked" : "neutral"} />
                {brake > 0 ? <Skid x0={carX + 20} x1={carX + 260} y={ROAD.far + 250} /> : null}
                <Car x={carX} y={ROAD.far + 250} s={1.15} se={se} lights={1} brake={brake} />
                <Walker who="noah" f={hf} x={210} y={1840} h={760} phase={0.4} stride={0.2 + reach * 0.4} reach={reach} id="s4n" expr="fearful" />
                <Rain f={f} />
              </UrbanPage>
            </SilentShot>
          )}
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- 2: his room, evening; the phone lights up ----------
  if (f < ROOM_END) {
    const g = f - FB_END;
    const light = ramp(g, 6, 12);
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><UrbanDefs /><OneLineDefs /></defs>
          <UrbanPage night={0.35}>
            <Wash>
              <path d="M120,260 H960 V1060 H120 Z" fill="#3a5288" opacity={0.85} />
              <path d="M140,700 H940 V1060 H140 Z" fill="#c9784a" opacity={0.55} />
              <path d="M0,1250 H1080 V1920 H0 Z" fill="#8f6a4a" opacity={0.7} />
            </Wash>
            <InkLayer>
              <path d={skBox(120, 260, 960, 1060, 11 + se)} stroke={INK} strokeWidth={4} {...round} />
              <path d={sk([P(540, 260), P(540, 1060)], 13 + se)} stroke={INK} strokeWidth={3} {...round} />
              {[[160, 640, 280], [330, 720, 210], [560, 600, 250], [760, 680, 190]].map(([x, y, w], i) => <path key={i} d={skBox(x, y, x + w, 1060, 20 + i + se)} stroke={INK} strokeWidth={2.4} {...round} />)}
              <path d={sk([P(0, 1250), P(1080, 1240)], 31 + se)} stroke={INK} strokeWidth={4} {...round} />
            </InkLayer>
            <Walker who="noah" f={hf} x={420} y={1780} h={720} phase={0} stride={0} reach={0.55} id="s4r" expr="serious" />
            {light > 0 ? <circle cx={610} cy={1340} r={70} fill="#cfe6ff" opacity={0.6 * light} /> : null}
          </UrbanPage>
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- 3: the phone: message, typing, send ----------
  if (f < PHONE_END) {
    const g = f - ROOM_END;
    const notif = ramp(g, 0, 8) * (1 - ramp(g, 22, 30));
    const m1 = ramp(g, 26, 34);
    const tStart = Math.max(cChange - ROOM_END - 6, 40);
    const tEnd = Math.max(cUntil - ROOM_END + 8, tStart + 36);
    const typingK = ramp(g, tStart, tEnd);
    const sent = ramp(g, tEnd + 6, tEnd + 14);
    const push = lerp(1, 1.05, ramp(g, 0, PHONE_END - ROOM_END));
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><UrbanDefs /><OneLineDefs /></defs>
          <UrbanPage night={0.3}>
            <Wash><path d="M0,0 H1080 V1920 H0 Z" fill="#5a6a8a" opacity={0.5} /></Wash>
            <g transform={`translate(540 860) scale(${push}) translate(-540 -860)`}>
              <Hand x={520} y={1540} s={1.25} rot={4} curl={[0.55, 0.62, 0.66, 0.7, 0.72]} spread={0.15} back watch />
              <Phone f={f} x={540} y={800} s={1.08} notif={notif} glow={ramp(g, 0, 6) * (1 - ramp(g, 30, 50))}
                msgs={[{ me: false, text: "Same place tomorrow?", k: m1 }, { me: true, text: "Let's take the quieter street instead.", k: sent }]}
                typing={sent > 0 ? "" : "Let's take the quieter street instead."} typingK={typingK} />
            </g>
            {sent > 0 ? <text x={540} y={200} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={40} fill="#e8a63a" stroke="#1e1a17" strokeWidth={6} paintOrder="stroke" opacity={sent}>SENT ✓</text> : null}
          </UrbanPage>
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- 4: his determined face, slow push toward the eyes ----------
  const g = f - PHONE_END;
  const k = sm(ramp(g, 0, dur - PHONE_END));
  const s = lerp(1.7, 3.2, k);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><UrbanDefs /><OneLineDefs /></defs>
        <UrbanPage night={0.3}>
          <Wash>
            <path d="M0,0 H1080 V1920 H0 Z" fill="#43557e" opacity={0.6} />
            <circle cx={820} cy={420} r={260} fill="#e8a94a" opacity={0.45} />
          </Wash>
          <CelFace who="noah" f={hf} x={540} y={lerp(1000, 960 + 30 * s, k)} s={s} expr="worried" expr2="serious" mix={sm(ramp(g, 0, 24))} look={[0.15, 0]} boil id="s4f" light="#cfe6ff" />
        </UrbanPage>
      </svg>
    </AbsoluteFill>
  );
};
