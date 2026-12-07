// S4 — A CENTURY PASSES (0:35–0:50). Time-lapse on one street corner: 2025 → 2125. Shops become glass
// towers, cars become pods and maglev, fashion changes, friends beside him grow old and are replaced —
// his face never changes. He meets his great-great-grandchildren, then looks at an old family photo.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Chapter, cam, ramp, Dust } from "../doc/kit";
import { ArchDefs, Sky, mix } from "../doc/arch";
import { Person, CAST } from "../doc/people";
import { MemDefs, MemFrame } from "../doc/memory";
import { OldShops, Tower, Vehicle, Passers, heroCloth, vis } from "../doc/x_s45";
import { SANS, SERIF } from "../doc/palette";
import { clamp, ease, eio, lerp, pop } from "../kit/common";
import { wcue } from "../timing";

const GROUND = 1190;

const Street: React.FC<{ f: number; e: number; heroC: { c: string; c2: string }; friends?: boolean }> = ({ f, e, heroC, friends = true }) => {
  const night = e > 0 && e < 2.98 ? 0.5 + 0.5 * Math.sin(f * 0.32) : 0;
  const towerCols = ["#4a6a8a", "#5a7a9a", "#3a5a7a", "#6a8aa8", "#4a5a7a", "#7a9ab8"];
  const futur = clamp((e - 1.6) / 1.2);
  return (
    <g>
      <Sky tone={e > 2.9 ? "dusk" : "day"} sun={{ x: 820, y: 360 }} drift={f} />
      <rect x={-300} y={-300} width={1700} height={GROUND + 300} fill="#0a1030" opacity={0.55 * night} />
      {/* skyline: towers rise era by era */}
      {[[90, 170], [300, 200], [520, 150], [720, 220], [930, 180], [1100, 160]].map(([x, w], i) => {
        const h = lerp(120, 650 + (i % 3) * 260, clamp((e - 0.4 - i * 0.12) / 1.4));
        return <Tower key={i} x={x} y={GROUND - 120} w={w} h={h} c={mix(towerCols[i], "#cfe6f4", futur * 0.35)} lit={0.25 + 0.6 * night} seed={i + 3} crown={e > 2.5 && i % 2 === 0} />;
      })}
      <OldShops y={GROUND - 110} op={1 - clamp((e - 0.6) / 0.6)} />
      {/* elevated maglev rail appears in the future */}
      {futur > 0 ? <g opacity={futur}>
        <rect x={-200} y={GROUND - 330} width={1500} height={22} fill="#cfe6f4" />
        {[100, 500, 900].map((x) => <rect key={x} x={x} y={GROUND - 310} width={26} height={200} fill="#9ab0c0" />)}
        <rect x={((f * 16) % 2600) - 1300} y={GROUND - 390} width={900} height={56} rx={28} fill="#f2f6f8" />
        <rect x={((f * 16) % 2600) - 1260} y={GROUND - 376} width={820} height={18} rx={9} fill="#1a2a3a" />
      </g> : null}
      {/* road + vehicles of the era */}
      <rect x={-300} y={GROUND - 110} width={1700} height={110} fill={mix("#4a4e58", "#3a4450", futur)} />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={((k * 320 + f * 9) % 1400) - 200} y={GROUND - 58} width={110} height={8} fill="#e8dcb0" opacity={1 - futur} />)}
      {futur > 0 ? <rect x={-300} y={GROUND - 60} width={1700} height={4} fill="#6ff6ff" opacity={0.7 * futur} /> : null}
      <Vehicle x={((f * 14) % 1600) - 250} y={GROUND - 14} era={e} c={["#c9302c", "#e8a23a", "#2a3a4a", "#f2f2f6"][Math.round(clamp(e, 0, 3))]} f={f} />
      <Vehicle x={1250 - ((f * 11 + 500) % 1600)} y={GROUND - 40} era={e} c={["#2f6f9f", "#3ac8c8", "#d9d9df", "#cfe8f4"][Math.round(clamp(e, 0, 3))]} s={0.85} flip f={f} />
      {/* pavement */}
      <rect x={-300} y={GROUND} width={1700} height={900} fill={mix("#b8b0a2", "#d8dee4", futur)} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-120 + i * 160} y={GROUND} width={4} height={900} fill="#000" opacity={0.07} />)}
      {[0, 1, 2, 3].map((k) => <Passers key={k} f={f} era={k} y={GROUND + 10} n={6} h={300} seed={k * 7 + 2} op={clamp(1 - Math.abs(e - k) * 1.4)} />)}
      {/* friends beside him age, then new generations take their place */}
      {friends ? <g>
        <Person x={250} y={GROUND + 230} h={lerp(660, 610, clamp(e / 2))} outfit="modern" c="#6a4a8a" c2="#2a2e38" skin="#c98f66" hair={mix("#3a2a1a", "#d8d2c8", clamp(e / 1.8))} beard={e > 1 ? "grey" : "none"} mood={e > 1.2 ? "worried" : "smile"} op={1 - clamp((e - 1.9) / 0.4)} facing={0.4} t={f} />
        <Person x={250} y={GROUND + 230} h={640} outfit="modern" c={e > 2.6 ? "#e8eef2" : "#2a3a3a"} c2="#9aa8b8" skin="#a87650" hair="#2a1a10" hairLong op={clamp((e - 2.1) / 0.4)} facing={0.4} mood="smile" t={f} />
        <Person x={830} y={GROUND + 230} h={lerp(640, 590, clamp(e / 1.4))} outfit="sari" c="#a84a3a" c2="#d98a2a" skin="#9a6a46" hair={mix("#1b1410", "#d8d2c8", clamp(e / 1.2))} hairLong mood={e > 0.8 ? "worried" : "smile"} op={1 - clamp((e - 1.3) / 0.4)} facing={-0.4} t={f} />
        <Person x={830} y={GROUND + 230} h={lerp(420, 650, clamp((e - 1.5) / 1.2))} outfit="modern" c={e > 2.6 ? "#cfe8f4" : "#2a5a8a"} c2="#3a3a4a" skin="#9a6a46" hair="#1b1410" op={clamp((e - 1.5) / 0.4)} facing={-0.4} mood="smile" t={f} />
      </g> : null}
      {/* HIM — never changes, only his clothes do */}
      <Person {...CAST.ageless} c={heroC.c} c2={heroC.c2} x={540} y={GROUND + 250} h={700} facing={0} mood="neutral" t={f} />
    </g>
  );
};

export const S4Century: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cFace = wcue(8, 10, "S4");
  const cMeet = wcue(9, 0, "S4");
  const cGG = wcue(9, 3, "S4");
  const cYounger = wcue(9, 6, "S4");
  const cWitness = wcue(10, 0, "S4");
  const T0 = 12, T1 = cMeet - 18;
  const e = 3 * eio(ramp(f, T0, T1));
  const year = Math.round(2025 + 100 * eio(ramp(f, T0, T1)));
  const heroC = heroCloth(e);
  const B = cMeet - 6, C = cWitness - 4;
  const vA = vis(f, -20, B), vB = vis(f, B, C), vC = vis(f, C, dur + 20);
  const famIn = ease(ramp(f, B, B + 40));
  const tree = ["YOU · AGE 125", "CHILD · 98", "GRANDCHILD · 71", "GREAT-GRANDCHILD · 47", "GREAT-GREAT-GRANDCHILDREN · 22 & 19"];
  return (
    <AbsoluteFill style={{ background: "#0a0c12" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ArchDefs /><MemDefs /></defs>

        {/* A — the time-lapse on one street corner */}
        {vA > 0 ? <g opacity={vA}>
          <g transform={cam(lerp(1.0, 1.06, f / B), 540, 1000)}><Street f={f} e={e} heroC={heroC} /></g>
          <Chapter f={f} t0={0} dur={B - 20} kicker="TIME-LAPSE" title={"100 YEARS\nLATER..."} x={540} y={210} a="middle" />
          <g transform="translate(540 520)">
            <rect x={-190} y={-78} width={380} height={110} rx={14} fill="rgba(6,10,18,0.62)" stroke="#ffd98a" strokeWidth={3} />
            <text x={0} y={10} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={88} letterSpacing={6} fill="#fff">{year}</text>
          </g>
          {f > cFace - 6 ? <g opacity={ramp(f, cFace - 6, cFace + 6) * (1 - ramp(f, B - 14, B))}>
            <circle cx={540} cy={GROUND + 250 - 700 * 0.873 - 40} r={72} fill="none" stroke="#ffd98a" strokeWidth={5} strokeDasharray="14 10" />
            <text x={540} y={GROUND + 250 - 700 * 0.873 - 130} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={3} fill="#ffd98a" stroke="#000" strokeOpacity={0.5} strokeWidth={5} paintOrder="stroke">FACE: UNCHANGED</text>
          </g> : null}
        </g> : null}

        {/* B — meeting the great-great-grandchildren, 2125 */}
        {vB > 0 ? <g opacity={vB}>
          <g transform={cam(lerp(1.08, 1.16, ramp(f, B, C)), 560, 1010)}>
            <Street f={f} e={3} heroC={heroCloth(3)} friends={false} />
            {/* the family walks in from the right */}
            <g transform={`translate(${(1 - famIn) * 600} 0)`}>
              <Person x={760} y={GROUND + 240} h={690} outfit="modern" c="#cfe8f4" c2="#5a6a7a" skin="#b8865a" hair="#8a8478" beard="greyMustache" mood="smile" facing={-0.5} t={f} walk={famIn < 1 ? f * 0.25 : undefined} talk={f > cGG && f < cGG + 30} />
              <Person x={930} y={GROUND + 250} h={660} outfit="modern" c="#e8f0f2" c2="#9aa8b8" skin="#a87650" hair="#9a9490" hairLong mood="smile" facing={-0.5} t={f} walk={famIn < 1 ? f * 0.25 + 2 : undefined} />
              <Person x={330} y={GROUND + 260} h={650} outfit="modern" c="#b8f0ff" c2="#3a4a5a" skin="#b8865a" hair="#241812" mood="smile" facing={0.5} t={f} />
              <Person x={170} y={GROUND + 270} h={600} outfit="modern" c="#f2f2f6" c2="#d6e2ea" skin="#a87650" hair="#3a2a1a" hairLong mood="smile" facing={0.5} t={f} />
            </g>
          </g>
          {/* family-tree card */}
          <g transform="translate(540 140)" opacity={ease(ramp(f, cGG - 8, cGG + 8))}>
            <rect x={-420} y={-50} width={840} height={tree.length * 78 + 30} rx={18} fill="rgba(6,10,18,0.72)" stroke="#ffd98a" strokeWidth={3} />
            {tree.map((t, i) => {
              const k = ease(ramp(f, cGG - 6 + i * 5, cGG + 6 + i * 5));
              return <g key={i} opacity={k}>
                {i ? <path d={`M0,${i * 78 - 52} v26`} stroke="#ffd98a" strokeWidth={4} /> : null}
                <text x={0} y={i * 78 + 6} textAnchor="middle" fontFamily={SANS} fontWeight={i === 0 || i === 4 ? 800 : 600} fontSize={i === 4 ? 32 : 30} letterSpacing={2} fill={i === 0 ? "#ffd98a" : i === 4 ? "#7fe8ff" : "#fff"}>{t}</text>
              </g>;
            })}
          </g>
          {f > cYounger - 4 ? <g transform={`translate(540 ${GROUND - 470}) scale(${pop(f - cYounger + 4, 12)})`}>
            <rect x={-210} y={-44} width={420} height={70} rx={35} fill="#ffd98a" />
            <text x={0} y={4} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={2} fill="#1a1208">AGE 125 · LOOKS 25</text>
          </g> : null}
        </g> : null}

        {/* C — the old family photograph; slow push-in on his face */}
        {vC > 0 ? <g opacity={vC}>
          <rect width={1080} height={1920} fill="#14161e" />
          <rect width={1080} height={1920} fill="url(#d-vig)" />
          <g transform={cam(lerp(1.0, 1.14, eio(ramp(f, C, dur))), 540, 860)}>
            <rect x={-200} y={-200} width={1480} height={2400} fill="#1e2230" />
            <circle cx={880} cy={300} r={320} fill="#ffd98a" opacity={0.08} />
            <Person {...CAST.ageless} c={heroCloth(3).c} c2={heroCloth(3).c2} x={540} y={2080} h={1620} facing={-0.25} mood={f > C + 60 ? "worried" : "neutral"} t={f} />
          </g>
          <g filter="url(#d-sepiaF)">
            <MemFrame id="s4photo" x={540} y={380} w={600} h={400} rot={-3} k={ease(ramp(f, C, C + 16))} tone="warm" f={f} label="FAMILY · 2025">
              <rect width={600} height={400} fill="#c8b48a" />
              <rect y={300} width={600} height={100} fill="#8a7a5a" />
              <Person x={150} y={400} h={300} outfit="modern" c="#6a4a8a" c2="#2a2e38" skin="#c98f66" hair="#3a2a1a" mood="smile" />
              <Person x={270} y={400} h={290} outfit="sari" c="#a84a3a" c2="#d98a2a" skin="#9a6a46" hair="#1b1410" hairLong mood="smile" />
              <Person {...CAST.ageless} x={390} y={400} h={300} mood="smile" />
              <Person x={490} y={400} h={180} outfit="modern" c="#e8a23a" c2="#2a3a5a" skin="#b8865a" hair="#241812" mood="smile" />
            </MemFrame>
          </g>
          <g opacity={ease(ramp(f, cWitness + 30, cWitness + 50))}>
            <text x={540} y={1220} textAnchor="middle" fontFamily={SERIF} fontSize={56} fill="#ffd98a" stroke="#000" strokeOpacity={0.6} strokeWidth={7} paintOrder="stroke">Almost everyone in it is gone.</text>
            <text x={540} y={1278} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={8} fill="#fff" stroke="#000" strokeOpacity={0.5} strokeWidth={5} paintOrder="stroke">HE STILL LOOKS 25.</text>
          </g>
        </g> : null}

        <Dust f={f} n={28} op={0.25} />
        <FilmLook f={f} grain={0.05} />
        {f < 6 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 6} /> : null}
        {void clamp}
      </svg>
    </AbsoluteFill>
  );
};
