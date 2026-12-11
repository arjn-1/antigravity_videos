// S5 — THE NEW TIMELINE (0:44–0:59). The next day, bright urban sketch. Noah meets Maya before the crossing and
// points to another street; they walk together down a quiet street (tracking shot, parallax). Maya talks and smiles
// — she remembers nothing; Noah is relieved. The crossing they avoided: the same car passes an empty crossing. SAFE.
// Then the small changes, each with a golden one-line branch: an empty café chair, a different bus, a clock at a
// different minute, a message Maya never got before.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Walker } from "../components/walker";
import { Branch, Buildings, Bus, Car, Clock, Phone, ROAD, Street } from "../components/x_s45";
import { INK, InkLayer, OneLineDefs, P, SilentDefs, Title, UrbanDefs, UrbanPage, Wash, held3, lerp, ramp, seed3, sk, skBox, sm } from "../styles/ep35/kit";
import { wcue } from "../timing";

const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

// A quiet residential street for the walk: low houses, trees, a long fence — panned for the tracking shot.
const QuietStreet: React.FC<{ se: number; pan: number }> = ({ se, pan }) => (
  <g>
    <Wash>
      <path d="M0,0 H1080 V760 H0 Z" fill="#8fc0e6" opacity={0.8} />
      <circle cx={880} cy={240} r={110} fill="#ffe08a" opacity={0.8} />
    </Wash>
    <g transform={`translate(${(-pan * 0.35) % 1400} 0)`}>
      {Array.from({ length: 6 }, (_, i) => {
        const x = i * 460 - 200;
        return (
          <g key={i}>
            <Wash>
              <path d={`M${x},560 L${x + 170},430 L${x + 340},560 V1060 H${x} Z`} fill={["#e2b07a", "#c98e6a", "#d8c08a"][i % 3]} opacity={0.85} />
              <circle cx={x + 400} cy={760} r={110} fill="#7e9e5e" opacity={0.85} />
            </Wash>
            <InkLayer>
              <path d={sk([P(x, 560), P(x + 170, 430), P(x + 340, 560), P(x + 340, 1060), P(x, 1060), P(x, 560)], 40 + i + se)} stroke={INK} strokeWidth={3} {...round} />
              <path d={skBox(x + 60, 640, x + 140, 740, 50 + i + se)} stroke={INK} strokeWidth={2.4} {...round} />
              <path d={skBox(x + 200, 820, x + 280, 1060, 60 + i + se)} stroke={INK} strokeWidth={2.4} {...round} />
              <path d={sk([P(x + 400, 860), P(x + 400, 1060)], 70 + i + se)} stroke={INK} strokeWidth={5} {...round} />
              <path d={sk(Array.from({ length: 13 }, (_, k) => P(x + 400 + Math.cos((k / 12) * 6.283) * 110, 760 + Math.sin((k / 12) * 6.283) * 110)), 80 + i + se)} stroke={INK} strokeWidth={2.6} {...round} />
            </InkLayer>
          </g>
        );
      })}
    </g>
    <Wash><path d="M0,1060 H1080 V1920 H0 Z" fill="#c9b89a" opacity={0.75} /></Wash>
    <g transform={`translate(${(-pan) % 120} 0)`}>
      <InkLayer>
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={sk([P(i * 120, 1080), P(i * 120 + 40, 1920)], 90 + i + se)} stroke={INK} strokeWidth={1.6} opacity={0.4} {...round} />)}
      </InkLayer>
    </g>
    <InkLayer><path d={sk([P(0, 1060), P(1080, 1060)], 99 + se)} stroke={INK} strokeWidth={4} {...round} /></InkLayer>
  </g>
);

export const S5NewTimeline: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const hf = held3(f);
  const se = seed3(f);
  const cRoute = wcue(8, 8, "S5"); // "changed their route"
  const cSafe = wcue(9, 4, "S5");
  const cFuture = wcue(10, 2, "S5");
  const cDiff = wcue(10, 6, "S5");
  const MEET_END = cRoute + 22;
  const WALK_END = MEET_END + 52;
  const SAFE0 = WALK_END, SAFE_END = cSafe + 26;
  const FACES_END = Math.max(SAFE_END + 50, cFuture - 34);
  const T1 = FACES_END, V = Math.floor((dur - T1) / 4);

  const defs = <defs><UrbanDefs /><OneLineDefs /><SilentDefs /></defs>;
  // ---------- 1: meeting at the corner; he points to the other street ----------
  if (f < MEET_END) {
    const mx = lerp(900, 640, sm(ramp(hf, 0, 50)));
    const point = sm(ramp(hf, cRoute - 30, cRoute - 10));
    return (
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">{defs}
          <UrbanPage>
            <Buildings se={se} day />
            <Street se={se} day />
            <Walker who="maya" f={hf} x={mx} y={1800} h={720} phase={hf * 0.18} stride={1 - sm(ramp(hf, 44, 56))} dir={-1} id="s5m1" expr="happy" />
            <Walker who="noah" f={hf} x={260} y={1820} h={760} phase={0.3} stride={0.15} reach={point * 0.9} id="s5n1" expr="smile" />
            {point > 0 ? <g opacity={point}>
              <path d="M140,640 C260,560 380,560 470,610" stroke="#e8a63a" strokeWidth={10} fill="none" strokeLinecap="round" />
              <path d="M118,622 L140,640 L130,666" stroke="#e8a63a" strokeWidth={10} fill="none" strokeLinecap="round" />
              <text x={300} y={540} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={34} fill="#1e1a17">QUIET STREET</text>
            </g> : null}
          </UrbanPage>
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- 2: walking together down the quiet street (tracking shot) ----------
  if (f < WALK_END) {
    const g = f - MEET_END;
    const pan = g * 9;
    return (
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">{defs}
          <UrbanPage>
            <QuietStreet se={se} pan={pan} />
            <Walker who="maya" f={hf} x={600} y={1300} h={640} phase={hf * 0.2 + 1.2} dir={1} id="s5m2" expr="happy" />
            <Walker who="noah" f={hf} x={430} y={1360} h={680} phase={hf * 0.2} dir={1} id="s5n2" expr="smile" />
          </UrbanPage>
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- 3: the crossing they avoided: the same car passes; nobody there ----------
  if (f < SAFE_END) {
    const g = f - SAFE0;
    const carX = lerp(1150, -560, g / (SAFE_END - SAFE0));
    const safeK = ramp(f, cSafe - 2, cSafe + 8);
    return (
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">{defs}
          <UrbanPage>
            <Buildings se={se} day />
            <Street se={se} day />
            <Car x={carX} y={ROAD.far + 250} s={1.15} se={se} />
          </UrbanPage>
        </svg>
        <Title lines={[["SAFE", "#7ac46a"]]} k={safeK} y={300} size={110} />
      </AbsoluteFill>
    );
  }
  // ---------- 4: Maya talking, Noah relieved ----------
  if (f < FACES_END) {
    const g = f - SAFE_END;
    const half = (FACES_END - SAFE_END) / 2;
    const maya = g < half;
    return (
      <AbsoluteFill>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">{defs}
          <UrbanPage>
            <Wash>
              <path d="M0,0 H1080 V1920 H0 Z" fill="#9cc6e8" opacity={0.55} />
              <circle cx={maya ? 250 : 830} cy={420} r={240} fill="#ffd98a" opacity={0.5} />
            </Wash>
            {maya
              ? <CelFace who="maya" f={hf} x={540} y={1000} s={1.8} expr="happy" talk={0.8} look={[0.4, 0]} turn={0.3} boil id="s5fm" />
              : <CelFace who="noah" f={hf} x={540} y={1000} s={1.8} expr="worried" expr2="smile" mix={sm(ramp(g - half, 0, 18))} look={[-0.4, 0]} turn={0.25} boil id="s5fn" />}
          </UrbanPage>
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- 5: small changes, each a golden branch ----------
  const g = f - T1;
  const i = Math.min(3, Math.floor(g / V));
  const lg = g - i * V;
  const bk = ramp(lg, 4, V - 6);
  const titleK = ramp(f, cDiff - 2, cDiff + 10);
  let panel: React.ReactNode = null;
  if (i === 0) {
    // the café: the man who sat by the window yesterday is not there
    const gone = ramp(lg, 10, 22);
    panel = (
      <g>
        <Wash>
          <path d="M100,360 H980 V1240 H100 Z" fill="#e8c48a" opacity={0.75} />
          <path d="M160,420 H920 V860 H160 Z" fill="#9cc6e8" opacity={0.8} />
          <path d="M100,1240 H980 V1320 H100 Z" fill="#8f5430" opacity={0.85} />
        </Wash>
        <InkLayer>
          <path d={skBox(100, 360, 980, 1240, 3 + se)} stroke={INK} strokeWidth={4} {...round} />
          <path d={skBox(160, 420, 920, 860, 5 + se)} stroke={INK} strokeWidth={3} {...round} />
          <text x={540} y={320} textAnchor="middle" fontFamily="'Lilita One'" fontSize={64} fill="#1e1a17">CAFÉ</text>
          {/* table and two chairs */}
          <path d={sk([P(380, 1040), P(700, 1040)], 7 + se)} stroke={INK} strokeWidth={6} {...round} />
          <path d={sk([P(540, 1040), P(540, 1220)], 8 + se)} stroke={INK} strokeWidth={5} {...round} />
          <path d={sk([P(260, 960), P(260, 1220), P(330, 1220), P(330, 1100), P(260, 1100)], 9 + se)} stroke={INK} strokeWidth={4} {...round} />
          <path d={sk([P(820, 960), P(820, 1220), P(750, 1220), P(750, 1100), P(820, 1100)], 10 + se)} stroke={INK} strokeWidth={4} {...round} />
        </InkLayer>
        {gone < 1 ? <g opacity={1 - gone}><Walker who="extra" f={hf} x={800} y={1150} h={420} stride={0} dir={-1} tint={{ coat: "#6a7a5a", legs: "#3a3a44" }} id="s5x" /></g> : null}
        <rect x={430} y={1000} width={36} height={40} fill="#f4efe4" stroke={INK} strokeWidth={3} />
      </g>
    );
  } else if (i === 1) {
    // the bus: yesterday the 12; today the 47
    const num = lg < V * 0.45 ? "12" : "47";
    const bx = lerp(1200, 160, sm(ramp(lg, 0, V * 0.4)));
    panel = (
      <g>
        <Buildings se={se} day />
        <Street se={se} day zebra={false} />
        <Bus x={bx} y={ROAD.far + 250} num={num} se={se} col={num === "12" ? "#d9a23a" : "#5a8fbf"} />
        {num === "47" ? <text x={540} y={420} textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontWeight={800} fontSize={44} fill="#1e1a17"><tspan textDecoration="line-through">BUS 12</tspan>  →  BUS 47</text> : null}
      </g>
    );
  } else if (i === 2) {
    // a phone rings at a different minute: the clock moves from 9:14 to 9:31
    const m = lerp(14, 31, sm(ramp(lg, 4, V * 0.5)));
    const ring = Math.sin(lg * 1.4) * 8 * ramp(lg, V * 0.5, V * 0.55);
    panel = (
      <g>
        <Wash><path d="M0,0 H1080 V1920 H0 Z" fill="#e8c48a" opacity={0.5} /></Wash>
        <Clock x={540} y={640} r={240} h={9} m={m} se={se} />
        <g transform={`translate(${540 + ring} 1160) rotate(${ring})`}>
          <rect x={-90} y={-150} width={180} height={300} rx={26} fill="#16171b" stroke={INK} strokeWidth={5} />
          <rect x={-74} y={-130} width={148} height={258} rx={14} fill={ring !== 0 ? "#bfe0ff" : "#2a2c34"} />
          {ring !== 0 ? <text x={0} y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={28} fill="#1e1a17">RING</text> : null}
        </g>
      </g>
    );
  } else {
    // Maya gets a message she never got before
    const light = ramp(lg, 6, 12);
    panel = (
      <g>
        <Wash><path d="M0,0 H1080 V1920 H0 Z" fill="#9cc6e8" opacity={0.5} /></Wash>
        <CelFace who="maya" f={hf} x={330} y={1020} s={1.05} expr="neutral" expr2="confused" mix={light} look={[0.8, 0.6]} turn={0.5} id="s5fm2" />
        <Phone f={f} x={790} y={980} s={0.52} msgs={[{ me: false, text: "New message…", k: light }]} glow={light} />
      </g>
    );
  }
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">{defs}
        <UrbanPage>
          {panel}
          <Branch x={540} y={1650} k={bk} f={f} w={680} />
        </UrbanPage>
      </svg>
      <Title lines={[["A DIFFERENT", "#1e1a17"], ["TOMORROW", "#e8a63a"]]} k={titleK} y={230} size={70} stroke="#f4efe4" />
    </AbsoluteFill>
  );
};
