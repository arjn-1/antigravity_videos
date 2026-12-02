// S1 — REALITY JUST GLITCHED (Claymation + Hologram HUD), 0:00–0:15.
// A cosy clay bedroom; the hero sits up and grabs his phone; the world freezes for a second
// (grey, scanlines, "SYSTEM UPDATE"), then the HUD boots in piece by piece: minimap, health bar,
// a mission card, and the huge OPEN WORLD MODE ACTIVATED banner. The hook "REAL LIFE JUST
// BECAME GTA!" slams in inside the first second.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClayDefs, twos } from "../kit/clay";
import { blob, cam, clamp, ease, eio, eout, lerp, pop, ramp, rng } from "../kit/common";
import { Hero } from "../film/hero";
import { GameDefs, GT, GU, Bars, Minimap, MissionPop, Banner, Stars, Money, GlitchBars, BIG } from "../game/ui";
import { Building, CITY } from "../game/city";
import { wcue } from "../timing";

const Room: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* wall + floor */}
    <rect x={-300} y={-200} width={1700} height={1500} fill="#f3c98b" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-300 + i * 150} y={-200} width={60} height={1500} fill="#eebd78" />)}
    <rect x={-300} y={1300} width={1700} height={800} fill="#a8683e" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-300} y={1330 + i * 90} width={1700} height={8} fill="#8f5530" />)}
    <rect x={-300} y={1280} width={1700} height={36} fill="#7a4628" />
    {/* rug, slippers, game controller, hoodie on the floor */}
    <ellipse cx={460} cy={1480} rx={480} ry={110} fill="#2fa39a" />
    <ellipse cx={460} cy={1480} rx={400} ry={84} fill="#3cc9a5" />
    <ellipse cx={460} cy={1480} rx={300} ry={58} fill="#2fa39a" />
    <path d="M160,1440 q0,-34 50,-34 q60,0 70,30 v12 Z" fill="#ff7a6b" />
    <path d="M250,1470 q0,-34 50,-34 q60,0 70,30 v12 Z" fill="#ff7a6b" />
    <g transform="translate(700 1470) rotate(-12)">
      <path d="M-90,-10 Q-100,-60 -50,-60 L50,-60 Q100,-60 90,-10 Q84,30 50,24 L30,0 L-30,0 L-50,24 Q-84,30 -90,-10 Z" fill="#2b303a" />
      <circle cx={-48} cy={-32} r={14} fill="#4d535f" /><circle cx={44} cy={-38} r={8} fill="#ff4a5a" /><circle cx={60} cy={-24} r={8} fill="#49e8ff" />
    </g>
    {/* window with the clay city outside */}
    <rect x={560} y={160} width={460} height={560} rx={20} fill="#fff4dc" />
    <rect x={584} y={184} width={412} height={512} rx={10} fill="#8fd0f0" />
    <g>
      <Building x={600} y={700} w={120} h={330} c={CITY.teal} seed={4} />
      <Building x={730} y={700} w={150} h={430} c={CITY.brick} seed={5} />
      <Building x={890} y={700} w={110} h={280} c={CITY.plum} seed={6} />
    </g>
    <rect x={782} y={184} width={16} height={512} fill="#fff4dc" />
    <rect x={584} y={432} width={412} height={16} fill="#fff4dc" />
    <path d="M540,140 Q600,420 560,760 L620,760 Q650,420 600,140 Z" fill="#e8433b" />
    <path d="M1040,140 Q980,420 1020,760 L960,760 Q930,420 980,140 Z" fill="#e8433b" />
    {/* poster (original) */}
    <rect x={80} y={230} width={300} height={400} rx={10} fill="#2342E2" />
    <circle cx={230} cy={390} r={90} fill="#ffd23f" />
    <path d="M150,560 L230,440 L310,560 Z" fill="#ff4f7b" />
    <text x={230} y={600} textAnchor="middle" fontFamily="'Lilita One'" fontSize={44} fill="#fff">ROCKET RUN</text>
    {/* bed */}
    <rect x={60} y={980} width={720} height={330} rx={30} fill="#6b4a8f" />
    <rect x={30} y={760} width={70} height={560} rx={24} fill="#8a5a34" />
    <rect x={740} y={900} width={60} height={420} rx={22} fill="#8a5a34" />
    <ellipse cx={210} cy={930} rx={150} ry={70} fill="#ffffff" />
    {/* nightstand + lamp + clock */}
    <rect x={820} y={1010} width={230} height={300} rx={16} fill="#8a5a34" />
    <rect x={840} y={1100} width={190} height={14} fill="#6e4426" />
    <rect x={850} y={900} width={150} height={110} rx={18} fill="#2b303a" />
    <text x={925} y={975} textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize={52} fill={f % 30 < 18 ? "#ff5a4a" : "#5a1a18"}>7:00</text>
  </g>
);

export const S1Glitch: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const tf = twos(f);
  // cues
  const cGTA = wcue(0, 11, "S1");          // "GTA!"
  const cMap = wcue(1, 1, "S1");           // "minimap"
  const cHealth = wcue(1, 4, "S1");        // "health"
  const cMiss = wcue(1, 13, "S1");         // "missions!"
  const cHold = wcue(2, 0, "S1");          // hero line
  const freeze0 = cGTA + 6, freeze1 = freeze0 + 30; // the world freezes for one second
  const frozen = f >= freeze0 && f < freeze1;
  const fv = frozen ? freeze0 : tf;         // frozen clock

  // hero action: sleepy -> reaches for phone -> looks at it -> shocked
  const reach = ease(ramp(f, 40, 70));
  const phoneUp = ease(ramp(f, 70, 92));
  const mood = f < 40 ? "sleepy" : f < freeze0 ? (f < 110 ? "neutral" : "confused") : f < cHold ? "confused" : "shocked";
  const look = f < cHold ? (f > freeze1 ? -0.6 : 0.4) : 0;

  // camera: slow push, a punch at the freeze, push to the face on "am I in a game"
  const z = lerp(1.22, 1.32, eio(ramp(f, 0, freeze0))) + (frozen ? 0.04 : 0) + 0.22 * eio(ramp(f, cHold - 8, cHold + 22));
  const fy = lerp(860, 760, eio(ramp(f, cHold - 8, cHold + 22)));
  const shake = f >= freeze0 && f < freeze0 + 8 ? (rng(f)() - 0.5) * 30 : 0;

  // HUD boot
  const kMap = ease(ramp(f, cMap - 4, cMap + 12));
  const kBars = ease(ramp(f, cHealth - 4, cHealth + 14));
  const hookK = f < 6 ? 0 : 1;
  const hookOut = 1 - ease(ramp(f, 118, 132));
  const outGl = clamp((f - (dur - 14)) / 14);
  const inGl = f < 10 ? 1 - f / 10 : 0;

  return (
    <AbsoluteFill style={{ background: "#1a1008" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <ClayDefs f={fv} />
          <GameDefs />
          <filter id="s1-grey"><feColorMatrix type="saturate" values="0.05" /></filter>
          <pattern id="s1-scan" width={8} height={8} patternUnits="userSpaceOnUse"><rect width={8} height={3} fill="#000" opacity={0.35} /></pattern>
        </defs>
        <g filter={frozen ? "url(#s1-grey)" : undefined}>
          <g transform={`translate(${shake} 0) ${cam(z, 525, fy, 540, 900)}`}>
            <g filter="url(#clay-bg)"><Room f={fv} /></g>
            {/* hero sitting up in bed */}
            <g filter="url(#clay-m)">
              <Hero x={330} y={1120} s={0.95} sit mood={mood} aL={12} aR={lerp(12, 120, reach) - phoneUp * 40} phone={phoneUp > 0.5 ? "R" : undefined} look={look} t={fv} lean={f < 40 ? -6 : 0} />
            </g>
            {/* blanket over the legs */}
            <g filter="url(#clay-m)">
              <path d={`M40,${1000} Q300,${960 - Math.sin(fv * 0.05) * 6} 780,1000 L800,1250 Q420,1290 40,1250 Z`} fill="#3cc9a5" />
              <path d="M80,1060 Q300,1030 760,1060" fill="none" stroke="#2fa38a" strokeWidth={16} strokeLinecap="round" />
            </g>
            {/* phone on the nightstand before he grabs it */}
            {reach < 0.95 ? <g filter="url(#clay-s)"><rect x={900} y={980} width={90} height={30} rx={8} fill="#1d2433" /><rect x={910} y={984} width={70} height={18} rx={4} fill={GU.cy} opacity={0.8} /></g> : null}
            {/* sleepy Z's */}
            {f < 40 ? <GT x={470} y={560 - f * 2} s={70} c="#fff" big op={1 - f / 40}>Z z</GT> : null}
          </g>
        </g>

        {/* freeze FX */}
        {frozen ? <>
          <rect width={1080} height={1920} fill="url(#s1-scan)" />
          <rect x={0} y={860} width={1080} height={200} fill="rgba(2,10,16,0.85)" />
          <GT x={540} y={950} s={64} a="middle" c={GU.cy} glow ls={8}>SYSTEM UPDATE</GT>
          <rect x={240} y={985} width={600} height={24} rx={6} fill="none" stroke={GU.cy} strokeWidth={3} />
          <rect x={246} y={991} width={588 * ease((f - freeze0) / 30)} height={12} rx={3} fill={GU.cy} filter="url(#g-glow)" />
        </> : null}
        <GlitchBars f={f} k={f >= freeze0 - 4 && f < freeze0 + 6 ? 1 : f >= freeze1 && f < freeze1 + 6 ? 0.8 : inGl + outGl} />

        {/* HUD boots in */}
        <Minimap f={f} k={kMap} markers={f > cMiss ? [{ dx: 70, dy: -50, label: "!", pulse: true }] : []} />
        {kBars > 0 ? <g opacity={kBars}><Bars hp={kBars} st={kBars * 0.8} f={f} /></g> : null}
        {kBars > 0 ? <g opacity={ease(ramp(f, cHealth + 10, cHealth + 24))}><Stars n={0} /><Money value={lerp(0, 0, 0)} /></g> : null}
        {kMap > 0 && kMap < 1 ? <GT x={190} y={430} s={24} a="middle" c={GU.cy} mono op={1 - kMap}>MAP LOADED</GT> : null}
        <MissionPop f={f} t0={cMiss - 2} dur={100} title="GET OUT OF BED" sub="REWARD: COFFEE  ☕" y={560} />
        <Banner f={f} t0={freeze1 + 2} dur={62} text={"OPEN WORLD MODE\nACTIVATED"} y={1000} size={112} />

        {/* the hook */}
        {hookK > 0 && hookOut > 0 ? (
          <g opacity={hookOut} transform={`translate(540 ${560}) scale(${pop(f - 6, 10)}) rotate(-4)`}>
            <rect x={-500} y={-150} width={1000} height={250} rx={24} fill="#0a0612" stroke={GU.yel} strokeWidth={8} />
            <text x={0} y={-40} textAnchor="middle" fontFamily={BIG} fontSize={100} fill="#fff" letterSpacing={3}>REAL LIFE JUST</text>
            <text x={0} y={70} textAnchor="middle" fontFamily={BIG} fontSize={118} fill={GU.yel} letterSpacing={4} filter="url(#g-glow)">BECAME GTA!</text>
          </g>
        ) : null}
        {/* glitch flash at the very start */}
        {f < 8 ? <rect width={1080} height={1920} fill="#fff" opacity={0.6 * (1 - f / 8)} /> : null}
        {outGl > 0.5 ? <rect width={1080} height={1920} fill="#000" opacity={(outGl - 0.5) * 2 * 0.9} /> : null}
        <rect width={1080} height={1920} fill="url(#clay-vig)" opacity={0.6} />
        {void blob}{void eout}
      </svg>
    </AbsoluteFill>
  );
};
