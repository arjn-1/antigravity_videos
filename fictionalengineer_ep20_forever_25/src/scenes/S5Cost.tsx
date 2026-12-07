// S5 — THE HIDDEN COST (0:50–1:05). Darker, slower: alone in an apartment at night beside a wall of
// photos of people he once knew; a city short of housing and supplies; a young descendant facing a
// "great-grandpa" who still looks 25; generations ghosting through the same doorway; and a clinic beat —
// ageless doesn't mean invincible.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Chapter, cam, ramp, Dust } from "../doc/kit";
import { ArchDefs, ModernSkyline } from "../doc/arch";
import { Person, CAST, Crowd } from "../doc/people";
import { MemDefs, MemFrame } from "../doc/memory";
import { Portrait, NotEqual, heroCloth, vis } from "../doc/x_s45";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const HERO = { ...CAST.ageless, ...heroCloth(3) };

const PEOPLE = [
  { bg: "#c8b48a", skin: "#c98f66", hair: "#3a2a1a", shirt: "#6a4a8a", grey: true },
  { bg: "#b8c8d8", skin: "#9a6a46", hair: "#1b1410", shirt: "#a84a3a", grey: true, longHair: true },
  { bg: "#d8c0a0", skin: "#e8c4a4", hair: "#6a3a1a", shirt: "#2f6f8f" },
  { bg: "#c0d0b8", skin: "#7a4e30", hair: "#1b1410", shirt: "#c98a2a", grey: true },
  { bg: "#d0b8c8", skin: "#b8865a", hair: "#241812", shirt: "#3a7a5a", longHair: true },
  { bg: "#b8b0d8", skin: "#a87650", hair: "#2a2a2a", shirt: "#8a2a3a", grey: true },
  { bg: "#d8d0b0", skin: "#c98f66", hair: "#c9a46a", shirt: "#4a5a8a", longHair: true, grey: true },
  { bg: "#c8d8d0", skin: "#9a6a46", hair: "#1b1410", shirt: "#e8a23a" },
  { bg: "#d8c8c0", skin: "#6a4228", hair: "#2a1a10", shirt: "#5a3a6a", grey: true },
];

export const S5Cost: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cRes = wcue(12, 0, "S5");
  const cFam = wcue(12, 4, "S5");
  const cGen = wcue(12, 9, "S5");
  const cSick = wcue(13, 5, "S5");
  const cHurt = wcue(13, 8, "S5");
  const cAgeless = wcue(13, 9, "S5");
  const A1 = cRes - 4, B2 = A1 + 24, B3 = A1 + 48, C0 = Math.max(cFam - 4, A1 + 74), D0 = cGen - 8, E0 = wcue(13, 0, "S5") - 6;
  const vA = vis(f, -20, A1), vB1 = vis(f, A1, B2), vB2 = vis(f, B2, B3), vB3 = vis(f, B3, C0), vC = vis(f, C0, D0), vD = vis(f, D0, E0), vE = vis(f, E0, dur + 20);
  return (
    <AbsoluteFill style={{ background: "#05070c" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <DocDefs /><ArchDefs /><MemDefs />
          <radialGradient id="s5lamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffcf8a" stopOpacity={0.55} /><stop offset="1" stopColor="#ffcf8a" stopOpacity={0} /></radialGradient>
        </defs>

        {/* A — alone at night, a wall of photographs of people he once knew */}
        {vA > 0 ? <g opacity={vA}>
          <g transform={cam(lerp(1.0, 1.08, eio(ramp(f, 0, A1))), 540, 980)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#141a28" />
            <rect x={60} y={420} width={420} height={560} fill="#0a1024" />
            <g transform="translate(270 980)"><ModernSkyline x={0} y={0} s={0.34} lit={1} seed={8} /></g>
            <rect x={60} y={420} width={420} height={560} fill="none" stroke="#2a3448" strokeWidth={14} />
            <path d="M270,420 V980" stroke="#2a3448" strokeWidth={8} />
            {PEOPLE.map((p, i) => (
              <MemFrame key={i} id={`s5w${i}`} x={600 + (i % 3) * 150} y={500 + Math.floor(i / 3) * 170} w={120} h={140} rot={((i * 37) % 9) - 4} k={ramp(f, 4 + i * 4, 18 + i * 4)} tone={p.grey ? "dim" : "warm"} f={f}>
                <Portrait w={120} h={140} {...p} />
              </MemFrame>
            ))}
            <circle cx={880} cy={1000} r={380} fill="url(#s5lamp)" />
            <rect x={-200} y={1240} width={1480} height={900} fill="#0c1018" />
            {/* sofa: he sits alone */}
            <Person {...HERO} x={430} y={1560} h={760} facing={0.5} mood="worried" t={f} aL={14} aR={14} />
            <rect x={130} y={1130} width={620} height={110} rx={30} fill="#3a2e3a" />
            <rect x={100} y={1210} width={680} height={330} rx={30} fill="#4a3a4a" />
            
            <rect x={860} y={1060} width={14} height={260} fill="#2a2e38" /><ellipse cx={867} cy={1050} rx={70} ry={40} fill="#e8c88a" />
          </g>
          <Chapter f={f} t0={0} dur={A1 - 10} kicker="THE HIDDEN COST" title={"ETERNAL YOUTH.\nNEW PROBLEMS."} x={540} y={170} a="middle" />
        </g> : null}

        {/* B1 — housing waitlist */}
        {vB1 > 0 ? <g opacity={vB1}>
          <g transform={cam(lerp(1.0, 1.1, ramp(f, A1, B2)), 540, 760)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#0b0e16" />
            <rect x={90} y={360} width={900} height={620} rx={20} fill="#1a1008" stroke="#5a3a1a" strokeWidth={8} />
            <text x={540} y={450} textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize={52} fill="#ffb03a" letterSpacing={4}>HOUSING WAITLIST</text>
            <rect x={130} y={480} width={820} height={3} fill="#ffb03a" opacity={0.6} />
            {[["APPLICANTS", (48291004 + (f - A1) * 1311).toLocaleString("en-US")], ["AVG. WAIT", "14.2 YEARS"], ["UNITS FREE", "0"], ["STATUS", Math.floor(f / 8) % 2 ? "FULL" : ""]].map(([k, v], i) => (
              <g key={i}>
                <text x={150} y={570 + i * 100} fontFamily="'JetBrains Mono'" fontSize={40} fill="#ffcf8a">{k}</text>
                <text x={930} y={570 + i * 100} textAnchor="end" fontFamily="'JetBrains Mono'" fontSize={44} fill={i === 3 ? "#ff5a4a" : "#ffb03a"}>{v}</text>
              </g>
            ))}
            <Crowd x={-60} y={1330} w={1200} n={18} rows={3} h={330} f={f} modern seed={5} />
          </g>
          <text x={540} y={200} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} letterSpacing={6} fill="#ffcf8a" stroke="#000" strokeOpacity={0.5} strokeWidth={5} paintOrder="stroke">RESOURCES UNDER PRESSURE</text>
        </g> : null}

        {/* B2 — empty shelves */}
        {vB2 > 0 ? <g opacity={vB2}>
          <g transform={cam(lerp(1.08, 1.0, ramp(f, B2, B3)), 540, 900)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#d8dce0" />
            {[0, 1, 2, 3, 4].map((r) => (
              <g key={r}>
                <rect x={60} y={420 + r * 190} width={960} height={18} fill="#8a9098" />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => ((r * 7 + k * 3) % 11 === 0 ? <rect key={k} x={80 + k * 78} y={420 + r * 190 - 70} width={56} height={70} rx={6} fill={["#e8433b", "#2f6f9f", "#f2c12e"][k % 3]} /> : null))}
              </g>
            ))}
            <rect x={340} y={250} width={400} height={100} rx={12} fill="#c9302c" />
            <text x={540} y={316} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={38} fill="#fff">LIMIT 1 PER PERSON</text>
          </g>
        </g> : null}

        {/* B3 — crowded transit */}
        {vB3 > 0 ? <g opacity={vB3}>
          <g transform={cam(lerp(1.0, 1.06, ramp(f, B3, C0)), 540, 1000)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#1a2230" />
            <rect x={-100} y={380} width={1280} height={520} rx={60} fill="#e8eef2" />
            {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-60 + i * 210} y={450} width={170} height={200} rx={20} fill="#2a3a4a" />)}
            <Crowd x={-80} y={660} w={1240} n={14} rows={2} h={180} f={f} modern seed={9} />
            <rect x={-100} y={880} width={1280} height={24} fill="#6ff6ff" opacity={0.5} />
            <rect x={-200} y={900} width={1480} height={1300} fill="#3a4250" />
            <Crowd x={-100} y={1330} w={1280} n={26} rows={4} h={360} f={f} modern seed={12} />
          </g>
          <text x={540} y={200} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} letterSpacing={6} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={5} paintOrder="stroke">NO ONE LEAVES. MORE ARRIVE.</text>
        </g> : null}

        {/* C — families change forever */}
        {vC > 0 ? <g opacity={vC}>
          <g transform={cam(lerp(1.0, 1.1, eio(ramp(f, C0, D0))), 540, 960)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#20283a" />
            <rect x={-200} y={1250} width={1480} height={900} fill="#151a26" />
            <rect x={700} y={300} width={300} height={380} fill="#0a1024" stroke="#2a3448" strokeWidth={12} />
            <Person {...HERO} x={330} y={1320} h={760} facing={0.5} mood="neutral" t={f} />
            <Person x={760} y={1320} h={740} outfit="modern" c="#7a4ab8" c2="#2a2e38" skin="#b8865a" hair="#241812" hairLong facing={-0.5} mood="worried" t={f} />
          </g>
          <g opacity={ease(ramp(f, C0 + 6, C0 + 18))}>
            <rect x={110} y={330} width={420} height={110} rx={16} fill="rgba(6,10,18,0.72)" stroke="#ffd98a" strokeWidth={3} />
            <text x={320} y={378} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#ffd98a">GREAT-GRANDPA</text>
            <text x={320} y={418} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={24} fill="#fff">AGE 104 · LOOKS 25</text>
            <rect x={560} y={330} width={420} height={110} rx={16} fill="rgba(6,10,18,0.72)" stroke="#7fe8ff" strokeWidth={3} />
            <text x={770} y={378} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#7fe8ff">GREAT-GRANDDAUGHTER</text>
            <text x={770} y={418} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={24} fill="#fff">AGE 22</text>
          </g>
          {f > C0 + 20 ? <text x={760} y={560} textAnchor="middle" fontFamily={SERIF} fontSize={110} fill="#7fe8ff" opacity={ease(ramp(f, C0 + 20, C0 + 30))} transform={`rotate(${Math.sin(f * 0.15) * 6} 760 520)`}>?</text> : null}
        </g> : null}

        {/* D — generations pass through the same doorway */}
        {vD > 0 ? <g opacity={vD}>
          <g transform={cam(lerp(1.06, 1.0, eio(ramp(f, D0, E0))), 540, 960)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#2a2a32" />
            <rect x={380} y={420} width={440} height={880} fill="#14161c" />
            <path d="M360,440 Q600,280 840,440" stroke="#6a6458" strokeWidth={40} fill="none" />
            <rect x={340} y={430} width={40} height={880} fill="#6a6458" /><rect x={820} y={430} width={40} height={880} fill="#6a6458" />
            <rect x={-200} y={1300} width={1480} height={900} fill="#1a1c22" />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const t = f - D0 - i * 12;
              if (t < 0 || t > 60) return null;
              const x = lerp(1100, 380, t / 60);
              const ER = [["#6a4a8a", "#2a2e38"], ["#e85a8a", "#3a3a4a"], ["#3ac8c8", "#2a2e38"], ["#5a6a7a", "#1a1a22"], ["#d9d9df", "#3a3a4a"], ["#f2f2f6", "#9aa8b8"]][i];
              return <g key={i} opacity={0.45 * Math.sin(Math.PI * t / 60)}>
                <Person x={x} y={1300} h={680} outfit={i % 2 ? "sari" : "modern"} c={ER[0]} c2={ER[1]} skin={["#c98f66", "#9a6a46", "#b8865a"][i % 3]} hair={i % 3 === 0 ? "#d8d2c8" : "#241812"} hairLong={i % 2 === 1} walk={t * 0.3} flip />
                <text x={x} y={540} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} fill="#ffd98a">{["2031", "2052", "2068", "2083", "2101", "2124"][i]}</text>
              </g>;
            })}
            <Person {...HERO} x={170} y={1320} h={700} facing={0.6} mood="worried" t={f} />
          </g>
          <text x={540} y={230} textAnchor="middle" fontFamily={SERIF} fontSize={60} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={6} paintOrder="stroke" opacity={ease(ramp(f, D0 + 10, D0 + 24))}>Generations pass.</text>
          <text x={540} y={290} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={28} letterSpacing={6} fill="#ffd98a" opacity={ease(ramp(f, D0 + 20, D0 + 34))}>HE STAYS.</text>
        </g> : null}

        {/* E — ageless doesn't mean invincible */}
        {vE > 0 ? <g opacity={vE}>
          <g transform={cam(lerp(1.0, 1.08, eio(ramp(f, E0, dur))), 540, 980)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#dfe9ec" />
            <rect x={-200} y={1260} width={1480} height={900} fill="#b8c8cc" />
            <rect x={80} y={1090} width={560} height={90} rx={20} fill="#f2f6f8" stroke="#9ab0b8" strokeWidth={6} />
            <rect x={110} y={1180} width={20} height={120} fill="#7a8a90" /><rect x={590} y={1180} width={20} height={120} fill="#7a8a90" />
            <Person {...HERO} x={360} y={1320} h={760} facing={0.4} mood="worried" t={f} aR={10} eR={-90} />
            {/* bandaged forearm + sling */}
            {f > cHurt - 4 ? <g opacity={ease(ramp(f, cHurt - 4, cHurt + 6))}>
              <path d={`M${360 + 93 * 0.962},${1320 - 463 * 0.962} L${360 - 30 * 0.962},${1320 - 441 * 0.962}`} stroke="#f4f2ec" strokeWidth={46} strokeLinecap="round" />
              <path d={`M${360 + 93 * 0.962},${1320 - 463 * 0.962} L${360 - 30 * 0.962},${1320 - 441 * 0.962}`} stroke="#d9d4c8" strokeWidth={4} strokeDasharray="10 12" />
              <path d={`M${360 - 50},${1320 - 600 * 0.962} L${360 - 40},${1320 - 430 * 0.962} L${360 + 100},${1320 - 450 * 0.962} L${360 + 60},${1320 - 590 * 0.962}`} stroke="#4a6a8a" strokeWidth={14} fill="none" strokeLinejoin="round" />
            </g> : null}
            {/* doctor with clipboard */}
            <Person x={790} y={1320} h={780} outfit="modern" c="#f8f8f8" c2="#3a5a7a" skin="#8a5a3a" hair="#1b1410" hairLong facing={-0.5} mood="neutral" t={f} aL={40} eL={60} />
            <rect x={640} y={820} width={120} height={160} rx={8} fill="#c9a46a" transform="rotate(-8 700 900)" />
            <rect x={655} y={840} width={90} height={120} fill="#fff" transform="rotate(-8 700 900)" />
            {/* fever chip on "sick" */}
            {f > cSick - 4 ? <g transform={`translate(560 640) scale(${pop(f - cSick + 4, 12)})`}>
              <rect x={-120} y={-46} width={240} height={80} rx={40} fill="#c9302c" />
              <text x={0} y={8} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={36} fill="#fff">38.9 °C</text>
            </g> : null}
          </g>
          {f > cAgeless - 6 ? <g transform={`translate(540 270) scale(${pop(f - cAgeless + 6, 12)})`}>
            <rect x={-470} y={-90} width={940} height={150} rx={20} fill="rgba(6,10,18,0.8)" stroke="#ffd98a" strokeWidth={4} />
            <text x={-235} y={14} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={60} letterSpacing={2} fill="#fff">AGELESS</text>
            <NotEqual x={-10} y={-6} s={1.0} />
            <text x={240} y={14} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={58} letterSpacing={2} fill="#ffd98a">INVINCIBLE</text>
          </g> : null}
        </g> : null}

        <Dust f={f} n={26} op={0.2} />
        <FilmLook f={f} grain={0.06} vig={1.2} />
        {f < 6 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 6} /> : null}
        {void clamp}
      </svg>
    </AbsoluteFill>
  );
};
