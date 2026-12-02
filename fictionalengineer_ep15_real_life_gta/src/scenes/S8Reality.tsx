// S8 "THE BIGGEST PROBLEM" — Newsreel (71) montage of the confused city, then a slow Claymation (62)
// street moment: an elderly man falls, a passer-by treats it as a "side event", the hero helps him up
// and the game UI glitches away. Warm, quiet, human. Serious caption in plain type.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { wcue } from "../timing";
import { ClayDefs } from "../kit/clay";
import { clamp, ease, eio, lerp, ramp } from "../kit/common";
import { GameDefs, HudLayer, Marker, GlitchBars, GT, GU } from "../game/ui";
import { Building, Shop, Tree, Lamp, Road, CITY, NPCS } from "../game/city";
import { Hero } from "../film/hero";
import { NewsFrame, Headline, SpinPaper, NewsWipe, NewsPerson, Skyline, NR } from "../film/news";

const OLD = { pal: { hoodie: "#8a6f5a", hoodieD: "#6e5544", jeans: "#5b5f6a", hair: "#e2e2e2", skin: "#f0c6a0", skinD: "#d4a47c", shoe: "#5a3a22" }, hair: "bald" as const };

// sepia marker (newsreel) — a light column people stare at
const SepiaMarker: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  const b = Math.sin(f * 0.15) * 12;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-40} y={-420} width={80} height={420} fill={NR.cream} opacity={0.18} />
      <rect x={-14} y={-420} width={28} height={420} fill={NR.cream} opacity={0.3} />
      <path transform={`translate(0 ${-470 + b})`} d="M-50,-34 L0,18 L50,-34 L50,-6 L0,46 L-50,-6 Z" fill={NR.cream} stroke={NR.ink} strokeWidth={5} />
    </g>
  );
};

// the elderly man sitting on the pavement, legs out in front (lift 0..1 = getting up)
const OldSitting: React.FC<{ x: number; y: number; lift: number; f: number; mood: React.ComponentProps<typeof Hero>["mood"]; aL: number }> = ({ x, y, lift, f, mood, aL }) => {
  const s = 0.62, drop = 112 * s * (1 - lift);
  const P = OLD.pal;
  return (
    <g>
      <clipPath id="s8-oldclip"><rect x={x - 300} y={y - 600} width={600} height={600 + drop - 102 * s} /></clipPath>
      <g clipPath="url(#s8-oldclip)">
        <Hero x={x} y={y + drop} s={s} pal={P} hair={OLD.hair} t={f} mood={mood} aL={aL} aR={18} lean={-4} look={-1} />
      </g>
      {[[-20, 0], [24, 10]].map(([dx, dy], i) => (
        <g key={i} opacity={1 - lift}>
          <path d={`M${x + dx * s},${y - 14 + dy * s} L${x + dx * s + 120 * s},${y - 6 + dy * s}`} stroke={P.ink ?? "#1b1411"} strokeWidth={56 * s} strokeLinecap="round" />
          <path d={`M${x + dx * s},${y - 14 + dy * s} L${x + dx * s + 120 * s},${y - 6 + dy * s}`} stroke={P.jeans} strokeWidth={42 * s} strokeLinecap="round" />
          <ellipse cx={x + dx * s + 150 * s} cy={y - 18 + dy * s} rx={20 * s} ry={30 * s} fill={P.shoe} stroke="#1b1411" strokeWidth={5 * s} />
        </g>
      ))}
    </g>
  );
};

const NewsShotA: React.FC<{ f: number }> = ({ f }) => (
  <NewsFrame f={f} age={f} sc={1.05} cx={540} cy={900}
    world={<g>
      <rect x={-200} y={-200} width={1480} height={1400} fill={NR.light} />
      <Skyline y={1150} lit={0.2} seed={4} tone={NR.mid} night={false} />
      <rect x={-200} y={1150} width={1480} height={900} fill={NR.stone} />
      <rect x={-200} y={1150} width={1480} height={16} fill={NR.dark} />
      <SepiaMarker x={540} y={1330} f={f} />
      {[[160, 1520, 0], [330, 1600, 1], [760, 1560, 2], [920, 1500, 3], [560, 1700, 1], [80, 1720, 2], [1010, 1730, 0]].map(([x, y, s], i) => (
        <NewsPerson key={i} x={x} y={y} s={0.95} seed={s} phone={i % 3 === 0} hat={i === 2} />
      ))}
    </g>}
    over={<>
      <Headline age={f} text="CITIZENS CONFUSE CHORES" y={330} size={78} />
      <Headline age={f - 6} text="WITH 'SIDE QUESTS'" y={460} size={78} tilt={2} />
    </>}
  />
);

const NewsShotB: React.FC<{ f: number; age: number }> = ({ f, age }) => (
  <NewsFrame f={f} age={age} sc={1.0} cx={540} cy={860}
    world={<g>
      <rect x={-200} y={-200} width={1480} height={2400} fill={NR.mid} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 150 - 40} y={1300 + (i % 2) * 40} width={120} height={600} fill={NR.dark} opacity={0.5} />)}
    </g>}
    over={<SpinPaper age={age} title="QUEST CRAZE" sub="IS IT A GAME... OR REAL LIFE?" kicker="VISTA BAY DAILY" y={860} s={1.1} />}
  />
);

export const S8Reality: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // narration cues (local frames)
  const cIgnore = wcue(34, 0, "S8");      // "Someone ignores..."
  const cEvent = wcue(34, 11, "S8");      // "game event"
  const cThese = wcue(35, 0, "S8");       // "These aren't just game characters"
  const cReal = wcue(35, 6, "S8");        // "real people"
  const cEmerg = wcue(36, 0, "S8");       // "Emergencies aren't missions"
  const cConseq = wcue(36, 13, "S8");     // "real consequences"
  const cThank = wcue(37, 0, "S8");       // "Thank you, son."
  const cOkay = wcue(38, 0, "S8");        // hero "Okay... maybe..."

  const shotA = 40, shotB = cIgnore - 8; // newsreel montage until just before line 34
  if (f < shotA) return (<><NewsShotA f={f} /><NewsWipe f={f} at={shotA} /></>);
  if (f < shotB) return (<><NewsShotB f={f} age={f - shotA} /><NewsWipe f={f} at={shotA} /><NewsWipe f={f} at={shotB} /></>);

  // ---------- clay street ----------
  const t = f - shotB;
  const trip = cIgnore + 6;                 // old man trips
  const sat = trip + 12;                     // sitting on the pavement
  const passer0 = cIgnore - 6;
  const heroIn0 = cEvent - 4, heroIn1 = heroIn0 + 34;
  const help0 = heroIn1 + 6;                 // hero reaches out
  const rise0 = cThese + 18, rise1 = rise0 + 34;
  const glitch0 = help0 + 2, glitch1 = glitch0 + 26;

  // old man
  const oldX = 640;
  const groundY = 1250;
  const walkingOld = f < trip;
  const oldWalkX = walkingOld ? lerp(820, oldX, clamp((f - shotB) / (trip - shotB))) : oldX;
  const fallK = ease(ramp(f, trip, sat));
  const riseK = eio(ramp(f, rise0, rise1));
  // hero
  const heroX = f < heroIn0 ? -260 : f < heroIn1 ? lerp(-260, 440, eio(ramp(f, heroIn0, heroIn1))) : lerp(440, 470, riseK);
  const heroRun = f >= heroIn0 && f < heroIn1;
  const reach = ramp(f, help0, help0 + 10);
  const crouch = f >= help0 ? (1 - riseK) : 0;

  // passer-by: walks right->left past the old man, glances, keeps going
  const pX = lerp(1250, -300, ramp(f, passer0, passer0 + 150));
  const glance = f > trip && f < trip + 40;

  // UI presence: full game look before, glitches away during line 35
  const ui = f < glitch0 ? 1 : f > glitch1 ? 0 : (Math.floor(f / 3) % 2 ? 0.15 : 0.8) * (1 - ramp(f, glitch0, glitch1));
  const warm = ramp(f, glitch0 + 6, glitch1 + 30);
  const gk = f >= glitch0 && f <= glitch1 + 4 ? 1 - ramp(f, glitch0, glitch1 + 4) : 0;

  // slow camera: wide street -> slow push in on the two of them
  const z = lerp(1.0, 1.22, eio(ramp(f, cThese, dur)));
  const fx = lerp(540, 560, eio(ramp(f, cThese, dur)));
  const fy = lerp(980, 1040, eio(ramp(f, cThese, dur)));
  const camT = `translate(540 960) scale(${z}) translate(${-fx} ${-fy})`;
  const fadeIn = clamp(t / 8);

  // caption
  const capK = ease(ramp(f, cEmerg - 10, cEmerg + 20));
  const cap2K = ease(ramp(f, cConseq - 6, cConseq + 18));

  const oldMood = f < trip ? "neutral" : f < sat + 20 ? "shocked" : f < rise1 ? "worried" : "happy";
  const heroMood = f < heroIn0 ? "neutral" : f < cThank ? "worried" : f < cOkay ? "happy" : "sad";

  return (
    <AbsoluteFill style={{ background: "#2b2620" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <ClayDefs f={f} />
          <GameDefs />
          <linearGradient id="s8-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9cc6e0" />
            <stop offset="0.7" stopColor="#d9e4e2" />
            <stop offset="1" stopColor="#f0e2c4" />
          </linearGradient>
          <radialGradient id="s8-warm" cx="0.5" cy="0.55" r="0.75">
            <stop offset="0" stopColor="#ffd9a0" stopOpacity={0.35} />
            <stop offset="0.6" stopColor="#ffb870" stopOpacity={0.18} />
            <stop offset="1" stopColor="#3a1e0a" stopOpacity={0.55} />
          </radialGradient>
        </defs>
        <g transform={camT}>
          <rect x={-300} y={-300} width={1680} height={1500} fill="url(#s8-sky)" />
          <g filter="url(#clay-bg)">
            <Building x={-120} y={900} w={380} h={720} seed={21} c={CITY.brick} />
            <Building x={250} y={900} w={300} h={900} seed={22} c={CITY.teal} />
            <Shop x={560} y={900} w={430} h={380} label="BAKERY" awning={CITY.mustard} />
            <Building x={990} y={900} w={330} h={760} seed={23} c={CITY.plum} />
            <rect x={-300} y={900} width={1680} height={420} fill={CITY.walk} />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-280 + i * 150} y={905} width={6} height={410} fill={CITY.curb} />)}
            <Road y={1700} h={360} x0={-300} x1={1380} />
            <rect x={-300} y={1700} width={1680} height={500} fill={CITY.walk} />
          </g>
          <g filter="url(#clay-m)">
            <Tree x={110} y={1000} s={0.9} />
            <Lamp x={960} y={1030} s={1.1} />
          </g>
          {/* passer-by */}
          {pX > -280 && pX < 1240 ? (
            <g filter="url(#clay-m)">
              <Hero x={pX} y={groundY + 40} s={0.66} pal={NPCS[0].pal} hair={NPCS[0].hair} walk={f * 0.32} t={f} phone="R" look={glance ? 1 : -1} mood={glance ? "confused" : "neutral"} />
            </g>
          ) : null}
          {/* the elderly man */}
          <g filter="url(#clay-m)">
            {walkingOld ? (
              <Hero x={oldWalkX} y={groundY} s={0.62} pal={OLD.pal} hair={OLD.hair} walk={f * 0.22} t={f} mood={oldMood} look={-1} lean={f > trip - 4 ? 12 : 0} />
            ) : f < sat ? (
              <Hero x={oldX - fallK * 20} y={groundY + fallK * 10} s={0.62} pal={OLD.pal} hair={OLD.hair} t={f} mood="shocked" lean={lerp(12, 30, fallK)} aL={70} aR={70} />
            ) : riseK < 0.5 ? (
              <OldSitting x={oldX} y={groundY} lift={riseK * 2} f={f} mood={oldMood} aL={reach > 0 ? 70 * reach + 20 : 24} />
            ) : (
              <Hero x={oldX} y={groundY} s={0.62} pal={OLD.pal} hair={OLD.hair} t={f} mood={oldMood} aL={lerp(70, 18, ramp(f, rise1, rise1 + 20))} aR={14} lean={lerp(6, 0, ramp(f, rise1 - 10, rise1 + 10))} look={-1} talk={f >= cThank && f < cThank + 30} />
            )}
          </g>
          {f < sat + 6 && f > trip + 6 ? (
            <g opacity={1 - ramp(f, trip + 6, sat + 6)}>{[0, 1, 2, 3].map((i) => <circle key={i} cx={oldX - 60 + i * 40} cy={groundY - 10} r={14 + ramp(f, trip, sat + 6) * 30} fill="#e9dfcf" opacity={0.6} />)}</g>
          ) : null}
          {/* hero */}
          {heroX > -250 ? (
            <g filter="url(#clay-m)">
              <Hero x={heroX} y={groundY + crouch * 46} s={0.7} walk={heroRun ? f * 0.55 : undefined} t={f} mood={heroMood} look={1}
                lean={heroRun ? 10 : crouch * 14} aR={heroRun ? 30 : lerp(14, 78, Math.max(reach * (1 - riseK * 0.3), 0))} aL={heroRun ? 30 : 16} />
            </g>
          ) : null}
          {/* in-world game UI that goes away */}
          {ui > 0 ? (
            <g opacity={ui}>
              <Marker x={760} y={905} f={f} s={0.7} label="BAKERY" />
              {f > trip + 10 ? (
                <g transform={`translate(${oldX} ${groundY - 420})`}>
                  <rect x={-170} y={-50} width={340} height={70} rx={14} fill={GU.panel} stroke={GU.yel} strokeWidth={4} />
                  <GT x={0} y={0} s={40} a="middle" c={GU.yel} ls={3}>SIDE EVENT?</GT>
                </g>
              ) : null}
            </g>
          ) : null}
        </g>
        {/* screen-space HUD */}
        {ui > 0 ? <g opacity={ui}><HudLayer f={f} stars={0} money={1340} map={{ markers: [{ dx: 50, dy: -30, label: "!" }, { dx: -70, dy: 60, c: GU.cy }] }} /></g> : null}
        <GlitchBars f={f} k={gk} />
        {/* warm, natural grade once the UI is gone */}
        <rect width={1080} height={1920} fill="url(#s8-warm)" opacity={warm} />
        <rect width={1080} height={1920} fill="#1a1208" opacity={0.08 * warm} />
        {/* serious caption — plain type, not game UI */}
        {capK > 0 ? (
          <g opacity={capK} transform={`translate(0 ${(1 - capK) * 16})`}>
            <text x={540} y={300} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={66} letterSpacing={5} fill="#ffffff" stroke="#1a1208" strokeWidth={10} paintOrder="stroke">REAL WORLD.</text>
            <g opacity={cap2K}>
              <text x={540} y={390} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={66} letterSpacing={4} fill="#ffffff" stroke="#1a1208" strokeWidth={10} paintOrder="stroke">REAL CONSEQUENCES.</text>
            </g>
            <rect x={340} y={440} width={400 * cap2K} height={4} fill="#ffffff" opacity={0.85} />
          </g>
        ) : null}
        {/* slow letterbox for the serious moment */}
        <rect x={0} y={0} width={1080} height={70 * warm} fill="#000" />
        <rect x={0} y={1920 - 70 * warm} width={1080} height={70 * warm} fill="#000" />
        <rect width={1080} height={1920} fill="#000" opacity={1 - fadeIn} />
      </svg>
      <NewsWipe f={f} at={shotB} />
    </AbsoluteFill>
  );
};
