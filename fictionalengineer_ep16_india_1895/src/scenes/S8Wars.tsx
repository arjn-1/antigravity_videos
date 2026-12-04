// S8 — THEN THE WORLD WARS ARRIVE (≈4:30–5:06).
// Shots: (A) a dim office wall calendar tears from JULY to AUGUST 1914 + a period war headline (REAL);
// (B) world map: Western/Eastern Fronts + routes to the real theatres where Indian troops served (REAL);
// (C) Indian Army soldiers (khaki, pagri, puttees) embarking at Bombay docks (REAL, no combat);
// (D) a FICTIONAL Indian cabinet debating India's role at a lamp-lit table (ALT);
// (E) 1939 — the Second World War era, India's role left as an open question (ALT).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Letterbox, Badge, Year, Newspaper, Lower, Chapter, Dust, cam, ramp } from "../doc/kit";
import { D, W, H, SERIF, SANS } from "../doc/palette";
import { Person, CAST, SKIN } from "../doc/people";
import { ArchDefs, Sky, Calendar, Lamp, Port, Ship } from "../doc/arch";
import { WorldMap, wXY, WBOX } from "../doc/map";
import { clamp, ease, eio, eout, lerp } from "../kit/common";
import { wcue } from "../timing";

const S = "S8";
const xf = (f: number, a: number, len = 14) => ease(clamp((f - a) / len));

/** Dim office wall with the tearing calendar. */
const OfficeWall: React.FC<{ f: number; tear: number; z: number }> = ({ f, tear, z }) => (
  <g transform={cam(z, 700, 520)}>
    <rect x={-400} y={-300} width={2800} height={1800} fill="#3a2c22" />
    {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-400 + i * 180} y={-300} width={6} height={1800} fill="#2a1f18" />)}
    <rect x={-400} y={760} width={2800} height={40} fill="#5a4030" />
    <rect x={-400} y={800} width={2800} height={800} fill="#2a1f18" />
    <circle cx={1500} cy={300} r={520} fill="url(#ar-sun)" opacity={0.35} />
    {/* window with dusk light */}
    <rect x={1250} y={60} width={420} height={560} fill="#c98a5a" opacity={0.55} />
    <path d="M1460,60 V620 M1250,340 H1670" stroke="#2a1f18" strokeWidth={18} />
    <Calendar x={700} y={680} s={1.15} month="AUGUST" year={1914} />
    {tear < 1 ? <g opacity={1 - ease(clamp((tear - 0.5) * 2))} transform={`rotate(${tear * 28} ${700 + 184} ${680 - 483}) translate(${tear * 120} ${tear * 260})`}>
      <Calendar x={700} y={680} s={1.15} month="JULY" year={1914} />
    </g> : null}
    <Lamp x={300} y={760} s={1.3} on />
    {void f}
  </g>
);

/** Bombay docks: troopship, quay, soldiers marching in file towards the gangway. */
const Docks: React.FC<{ f: number; z: number }> = ({ f, z }) => {
  const march = f * 1.6;
  return (
    <g transform={cam(z, 960, 560)}>
      <Sky tone="dawn" sun={{ x: 1500, y: 300 }} seed={5} drift={f * 0.2} />
      <rect x={-200} y={430} width={2400} height={260} fill={D.waterD} opacity={0.5} />
      <Ship x={1220} y={560} s={1.55} kind="steamer" f={f} />
      <Ship x={300} y={520} s={0.6} kind="steamer" f={f + 30} haze={0.55} />
      <Port y={640} f={f} cranes={2} />
      {/* gangway */}
      <path d="M980,640 L1180,470" stroke={D.woodD} strokeWidth={22} />
      {/* column of soldiers walking right */}
      {Array.from({ length: 9 }).map((_, i) => {
        const x = ((-200 + i * 150 + march) % 1350) - 150;
        const sk = SKIN[(i * 3) % SKIN.length];
        return <Person key={i} {...CAST.soldier} skin={sk} beard={i % 3 === 0 ? "full" : "mustache"} x={x} y={900 - (i % 2) * 14} h={360 - (i % 2) * 14} walk={f * 0.22 + i} facing={0.6} aL={10} aR={14} />;
      })}
      {/* foreground soldier (hold) */}
      <Person {...CAST.soldier} x={1640} y={1010} h={620} facing={-0.5} aL={8} aR={10} t={f} />
      <rect x={-200} y={1000} width={2400} height={200} fill="#000" opacity={0.25} />
    </g>
  );
};

/** Lamp-lit cabinet room (fictional): long table, telegrams, ministers, the Premier standing. */
const Cabinet: React.FC<{ f: number; z: number; talkOn: boolean }> = ({ f, z, talkOn }) => {
  const minister = (x: number, i: number, facing: number) => (
    <Person key={i} outfit={i % 2 ? "kurta" : "achkan"} skin={SKIN[(i * 2 + 1) % SKIN.length]} hair="#1b1410" head={i % 3 === 0 ? "pagri" : i % 3 === 1 ? "topi" : "none"}
      headC={i % 2 ? "#e8dcc4" : D.maroon} beard={i % 2 ? "mustache" : "full"} c={i % 2 ? D.khadi : "#2a2420"} c2={D.cotton} x={x} y={900} h={420} facing={facing}
      aL={10} aR={i === 2 ? 40 + Math.sin(f * 0.08) * 10 : 12} t={f + i * 5} talk={i === 2 && !talkOn && Math.floor(f / 60) % 2 === 0} />
  );
  return (
    <g transform={cam(z, 960, 540)}>
      <rect x={-300} y={-200} width={2600} height={1500} fill="#2c211a" />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-300 + i * 240} y={-200} width={12} height={1500} fill="#22180f" />)}
      {/* tall arched windows, night */}
      {[360, 960, 1560].map((wx) => <g key={wx}><path d={`M${wx - 110},560 V160 Q${wx},40 ${wx + 110},160 V560 Z`} fill="#1a2436" /><path d={`M${wx},60 V560 M${wx - 110},330 H${wx + 110}`} stroke="#2c211a" strokeWidth={12} /></g>)}
      {/* large map of the world on the wall */}
      <g opacity={0.5}><WorldMap x={960} y={330} s={0.24} f={f} highlight={["india"]} labels={false} style="vintage" id="cabmap" /></g>
      {/* people behind the table */}
      {minister(330, 0, 0.5)}{minister(620, 1, 0.4)}{minister(1300, 2, -0.4)}{minister(1590, 3, -0.5)}
      <Person {...CAST.premier} x={960} y={880} h={560} facing={0} aL={14} aR={talkOn ? 55 + Math.sin(f * 0.07) * 12 : 16} eR={talkOn ? 30 : 8} t={f} talk={talkOn} hold="paper" />
      {/* table */}
      <rect x={120} y={700} width={1680} height={40} fill="#5a3a22" />
      <rect x={120} y={700} width={1680} height={8} fill="#7a5232" />
      <rect x={140} y={740} width={1640} height={400} fill="#3a2414" />
      {/* lamps & telegrams */}
      <Lamp x={520} y={706} s={1.1} on /><Lamp x={1400} y={706} s={1.1} on />
      {Array.from({ length: 7 }).map((_, i) => <g key={i} transform={`translate(${300 + i * 210} 712) rotate(${-6 + (i * 5) % 12})`}>
        <rect x={-50} y={-10} width={100} height={14} fill={D.paper} />
        <rect x={-40} y={-7} width={60} height={3} fill={D.sepia} opacity={0.6} />
      </g>)}
      <circle cx={960} cy={600} r={700} fill="url(#ar-sun)" opacity={0.18} />
    </g>
  );
};

export const S8Wars: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // cues
  const cBegins = wcue(30, 4, S);        // "begins"
  const cReal = wcue(30, 7, S);          // "In real history"
  const cMillion = wcue(30, 16, S);      // "more than a million"
  const cAlt = wcue(31, 0, S);           // "But in our alternate timeline"
  const c2nd = wcue(32, 0, S);           // "And by the time the Second World War"
  const cRole = wcue(32, 17, S);         // "its own role"
  const tMap = cReal - 6, tDocks = cMillion - 8, tCab = cAlt - 10, t39 = c2nd - 8;

  // shot opacities (crossfades)
  const oA = 1 - xf(f, tMap);
  const oB = xf(f, tMap) * (1 - xf(f, tDocks));
  const oC = xf(f, tDocks) * (1 - xf(f, tCab));
  const oD = xf(f, tCab) * (1 - xf(f, t39, 18));
  const oE = xf(f, t39, 18);

  const tear = eio(ramp(f, 24, 70));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs><DocDefs /><ArchDefs /></defs>

        {oA > 0 ? <g opacity={oA}>
          <OfficeWall f={f} tear={tear} z={lerp(1.0, 1.12, eio(ramp(f, 0, tMap)))} />
          <Newspaper x={1380} y={lerp(1300, 560, eout(ramp(f, cBegins - 20, cBegins + 12)))} w={760} rot={4}
            masthead="THE DAILY DISPATCH" date="LONDON, 5 AUGUST 1914" headline={"WAR IN\nEUROPE"} sub="Britain enters the conflict" alt={false} k={ramp(f, cBegins - 20, cBegins - 4)} />
          <Lower f={f} t0={10} dur={tMap - 30} text="1914" sub="THE FIRST WORLD WAR BEGINS · REAL HISTORY" />
        </g> : null}

        {oB > 0 ? <g opacity={oB}>
          <rect width={W} height={H} fill="#1e1a14" />
          {(() => {
            const k = ramp(f, tMap, tDocks + 10);
            const s = lerp(0.8, 0.88, eio(k));
            const fr0 = ease(ramp(f, tMap + 6, tMap + 50));
            const ro = ease(ramp(f, tMap + 40, tDocks - 6));
            const ind = wXY("India");
            return <g>
              <WorldMap x={lerp(1200, 1160, eio(k))} y={lerp(560, 520, eio(k))} s={s} f={f} highlight={["india", "europe"]} fronts={fr0} routes={ro} style="vintage" id="s8w" />
              <g transform={`translate(${lerp(1200, 1160, eio(k)) - (WBOX.w / 2) * s} ${lerp(560, 520, eio(k)) - (WBOX.h / 2) * s}) scale(${s})`}>
                <circle cx={ind.x} cy={ind.y} r={(14 + 6 * Math.sin(f * 0.15)) / s} fill="none" stroke={D.saffron} strokeWidth={3 / s} />
              </g>
            </g>;
          })()}
          <Lower f={f} t0={tMap + 10} dur={tDocks - tMap - 24} text="1914 – 1918" sub="INDIAN TROOPS ON MANY FRONTS" x={90} y={170} />
        </g> : null}

        {oC > 0 ? <g opacity={oC}>
          <Docks f={f - tDocks} z={lerp(1.0, 1.08, eio(ramp(f, tDocks, tCab)))} />
          <Lower f={f} t0={tDocks + 8} dur={tCab - tDocks - 20} text="1,000,000+" sub="INDIANS SERVED OVERSEAS IN THE FIRST WORLD WAR · REAL HISTORY" x={90} y={170} />
        </g> : null}

        {oD > 0 ? <g opacity={oD}>
          <Cabinet f={f} z={lerp(1.08, 1.0, eio(ramp(f, tCab, t39)))} talkOn={f > cAlt + 6} />
          <Dust f={f} n={30} seed={8} op={0.35} />
          <Lower f={f} t0={cAlt + 10} dur={t39 - cAlt - 26} text="CABINET OF SELF-GOVERNING INDIA" sub="DRAMATISATION · FICTIONAL" x={90} y={170} />
        </g> : null}

        {oE > 0 ? <g opacity={oE}>
          <rect width={W} height={H} fill="#141820" />
          {(() => {
            const k = ramp(f, t39, dur);
            const s = lerp(0.6, 0.72, eio(k));
            const ind = wXY("India");
            const mx = 1330, my = 560;
            return <g opacity={0.9}>
              <WorldMap x={mx} y={my} s={s} f={f} highlight={["india"]} style="night" labels={false} id="s8w2" />
              {f > cRole - 10 ? (() => {
                const px = mx - (WBOX.w / 2) * s + ind.x * s, py = my - (WBOX.h / 2) * s + ind.y * s;
                const kk = ease(ramp(f, cRole - 10, cRole + 8));
                return <g opacity={kk}>
                  <circle cx={px} cy={py} r={16 + 8 * Math.sin(f * 0.15)} fill="none" stroke={D.alt} strokeWidth={4} />
                  <circle cx={px} cy={py} r={7} fill={D.alt} />
                  <path d={`M${px},${py - 24} V${py - 96}`} stroke={D.alt} strokeWidth={3} fill="none" />
                  <text x={px} y={py - 112} textAnchor="middle" fontFamily={SERIF} fontSize={42} fill={D.alt} stroke="#000" strokeOpacity={0.5} strokeWidth={5} paintOrder="stroke">Its own role?</text>
                </g>;
              })() : null}
            </g>;
          })()}
          <Year year="1939" k={ramp(f, t39 + 6, t39 + 30)} x={470} y={470} s={200} sub="THE SECOND WORLD WAR ERA" />
          <text x={470} y={680} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={D.alt} opacity={ease(ramp(f, cRole - 10, cRole + 10))}>A negotiating partner?</text>
          <text x={470} y={740} textAnchor="middle" fontFamily={SANS} fontWeight={600} fontSize={24} letterSpacing={4} fill={D.text} opacity={0.9 * ease(ramp(f, cRole, cRole + 16))}>OUTCOME UNKNOWABLE · FICTIONAL SCENARIO</text>
        </g> : null}

        <Badge kind={f < tCab ? "real" : "alt"} k={f < 10 ? f / 10 : 1} x={1920 - (f < tCab ? 310 : 540)} y={50} />
        {f > tCab - 10 && f < tCab + 10 ? <rect width={W} height={H} fill="#000" opacity={0.4 * (1 - Math.abs(f - tCab) / 10)} /> : null}
        <Chapter f={f} t0={8} dur={110} kicker="CHAPTER 8" title={"Then the World\nWars arrive"} x={1200} y={780} />
        <Letterbox k={1} h={36} />
        <FilmLook f={f} grain={0.08} warm={oD} />
        {f < 12 ? <rect width={W} height={H} fill="#000" opacity={1 - f / 12} /> : null}
      </svg>
    </AbsoluteFill>
  );
};
