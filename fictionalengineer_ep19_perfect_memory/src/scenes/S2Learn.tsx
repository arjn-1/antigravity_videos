// S2 — LEARNING BECOMES A SUPERPOWER (0:10–0:23). Fast montage: she reads a page in a lamp-lit library →
// the page lifts into her mind, crisp and glowing → a cell diagram and equations snap into memory frames →
// languages float by → a city map lights up from memory → a wall of faces is recognised → she aces an
// exam (A+). On-screen: "ONE LOOK. FOREVER REMEMBERED."
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { MemDefs, MemFrame, Threads, Shards } from "../doc/memory";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, cam, ramp, Dust } from "../doc/kit";
import { clamp, ease, eio, eout, lerp, pop } from "../kit/common";
import { wcue } from "../timing";
import { BookPage, CellDiagram, EquationCard, CityMap, FaceWall, Library, StudyDesk, ExamHall, SERIF, SANS } from "../doc/x_s23";

const vis = (f: number, a: number, b: number, fade = 8) => Math.min(clamp((f - a) / fade + 1), clamp((b - f) / fade + 1));

const Title: React.FC<{ f: number; a: number; b: number }> = ({ f, a, b }) => {
  const k = vis(f, a, b, 10);
  if (k <= 0) return null;
  return (
    <g opacity={k} transform={`translate(540 ${200 - 20 * (1 - ease(clamp((f - a) / 14)))})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={44} letterSpacing={10} fill="#ffe3a8" stroke="#000" strokeOpacity={0.6} strokeWidth={6} paintOrder="stroke">ONE LOOK.</text>
      <text x={0} y={96} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#fff" stroke="#000" strokeOpacity={0.55} strokeWidth={8} paintOrder="stroke">FOREVER</text>
      <text x={0} y={192} textAnchor="middle" fontFamily={SERIF} fontSize={96} fill="#fff" stroke="#000" strokeOpacity={0.55} strokeWidth={8} paintOrder="stroke">REMEMBERED.</text>
    </g>
  );
};

export const S2Learn: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cEasy = wcue(2, 4, "S2");
  const cBook = wcue(3, 4, "S2");
  const cPage = wcue(3, 7, "S2");
  const cLang = wcue(4, 0, "S2");
  const cMaps = wcue(4, 1, "S2");
  const cFaces = wcue(4, 2, "S2");
  const cLearn = wcue(4, 3, "S2");
  const cEff = wcue(4, 7, "S2");
  // shot boundaries
  const A1 = cBook - 4, B1 = cPage + 30, C1 = cLang - 2, D1 = cMaps - 2, E1 = cFaces - 1, F1 = cLearn + 4;
  const vA = vis(f, -10, A1), vB = vis(f, A1, B1), vC = vis(f, B1, C1), vD = vis(f, C1, D1, 6), vE = vis(f, D1, E1, 5), vF = vis(f, E1, F1, 5), vG = vis(f, F1, dur + 20);
  return (
    <AbsoluteFill style={{ background: "#0b0d14" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><MemDefs />
          <radialGradient id="s2mind" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stopColor="#3a2a5a" /><stop offset="1" stopColor="#07080f" /></radialGradient>
        </defs>

        {/* A — reading in the library */}
        {vA > 0 ? <g opacity={vA}>
          <g transform={cam(lerp(1.0, 1.18, eio(ramp(f, 0, A1))), 540, 1050)}>
            <Library />
            <Person {...CAST.memo} x={540} y={1500} h={760} facing={0} aL={38} eL={70} aR={38} eR={70} mood="neutral" t={f} />
            <StudyDesk x={540} y={1190} s={0.95} pageTurn={ramp(f, cEasy - 10, cEasy + 8)} />
          </g>
          <Dust f={f} n={30} op={0.4} area={[200, 500, 700, 800]} />
        </g> : null}

        {/* B — the page lifts out into her mind */}
        {vB > 0 ? <g opacity={vB}>
          <rect width={1080} height={1920} fill="url(#s2mind)" />
          <g transform={cam(lerp(1.05, 0.95, ramp(f, A1, B1)), 540, 960)}>
            <Person {...CAST.memo} x={540} y={2620} h={1500} facing={0} mood="smile" t={f} />
            {(() => {
              const k = ease(ramp(f, A1, A1 + 22));
              return <MemFrame id="page" x={540} y={lerp(1000, 600, k)} w={620} h={780} rot={lerp(-12, -3, k)} k={k} f={f}>
                <BookPage w={620} h={780} reveal={ramp(f, A1 + 6, cPage + 10)} glow />
              </MemFrame>;
            })()}
            <Threads pts={[{ x: 260, y: 420 }, { x: 820, y: 420 }, { x: 800, y: 1000 }]} from={{ x: 540, y: 1300 }} f={f} k={ramp(f, cPage - 6, cPage + 8)} />
          </g>
          <Shards f={f} cx={540} cy={800} r={520} n={40} />
          <text x={540} y={1070} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={6} fill="#ffe3a8" opacity={ramp(f, cPage, cPage + 10)}>EVERY LINE · EVERY WORD</text>
        </g> : null}

        {/* C — diagrams and equations snap into memory */}
        {vC > 0 ? <g opacity={vC}>
          <rect width={1080} height={1920} fill="url(#s2mind)" />
          <g transform={cam(lerp(1.0, 1.08, ramp(f, B1, C1)), 540, 960)}>
            <Person {...CAST.memo} x={540} y={2250} h={1400} facing={0} mood="smile" t={f} />
            <MemFrame id="cell" x={320} y={640} w={420} h={330} rot={-5} k={pop(f - B1, 10)} f={f} label="CELL DIAGRAM"><CellDiagram w={420} h={330} k={ramp(f, B1 + 4, B1 + 30)} f={f} /></MemFrame>
            <MemFrame id="emc" x={790} y={500} w={330} h={170} rot={6} k={pop(f - B1 - 10, 10)} f={f}><EquationCard w={330} h={170} kind="emc" /></MemFrame>
            <MemFrame id="int" x={780} y={880} w={380} h={200} rot={-3} k={pop(f - B1 - 18, 10)} f={f} tone="cold"><EquationCard w={380} h={200} kind="integral" /></MemFrame>
            <MemFrame id="wave" x={300} y={1080} w={360} h={190} rot={4} k={pop(f - B1 - 26, 10)} f={f} tone="cold"><EquationCard w={360} h={190} kind="wave" /></MemFrame>
            <Threads pts={[{ x: 320, y: 640 }, { x: 790, y: 500 }, { x: 780, y: 880 }, { x: 300, y: 1080 }]} from={{ x: 540, y: 1180 }} f={f} />
          </g>
          <Shards f={f} cx={540} cy={800} r={520} n={40} seed={5} />
        </g> : null}

        {/* D — languages float by */}
        {vD > 0 ? <g opacity={vD}>
          <rect width={1080} height={1920} fill="url(#s2mind)" />
          <Person {...CAST.memo} x={540} y={2250} h={1400} facing={0.2} mood="smile" t={f} />
          {[["bonjour", "FRENCH"], ["hola", "SPANISH"], ["नमस्ते", "HINDI"], ["こんにちは", "JAPANESE"], ["olá", "PORTUGUESE"], ["Hallo", "GERMAN"]].map(([w, l], i) => {
            const k = pop(f - C1 - i * 3, 10);
            const x = [270, 790, 300, 790, 540, 540][i], y = [480, 430, 780, 760, 300, 1060][i];
            return <g key={w} transform={`translate(${x + Math.sin(f * 0.05 + i) * 12} ${y}) scale(${k})`}>
              <rect x={-190} y={-74} width={380} height={130} rx={18} fill="rgba(20,16,30,0.75)" stroke="#ffe3a8" strokeWidth={3} />
              <text x={0} y={10} textAnchor="middle" fontFamily="Montserrat, FreeSans, 'Noto Sans CJK JP', sans-serif" fontWeight={700} fontSize={54} fill="#fff">{w}</text>
              <text x={0} y={44} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={20} letterSpacing={4} fill="#ffe3a8">{l}</text>
            </g>;
          })}
        </g> : null}

        {/* E — a map seen once lights up from memory */}
        {vE > 0 ? <g opacity={vE}>
          <rect width={1080} height={1920} fill="#0b0d14" />
          <MemFrame id="map" x={540} y={760} w={860} h={1000} rot={-2} k={1} f={f} label="SEEN ONCE · EVERY STREET">
            <CityMap w={860} h={1000} lit={ramp(f, D1, E1)} />
          </MemFrame>
        </g> : null}

        {/* F — hundreds of faces, recognised */}
        {vF > 0 ? <g opacity={vF}>
          <rect width={1080} height={1920} fill="#0b0d14" />
          <g transform={cam(lerp(1.15, 1.0, ramp(f, E1, F1)), 540, 800)}>
            <FaceWall w={1080} h={1300} k={ramp(f, E1, F1)} f={f} />
          </g>
          <g transform="translate(540 300)">
            <rect x={-300} y={-60} width={600} height={100} rx={14} fill="rgba(5,10,20,0.8)" stroke="#7fe8ff" strokeWidth={3} />
            <text x={0} y={8} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} letterSpacing={4} fill="#7fe8ff">{Math.round(ramp(f, E1, F1) * 412)} FACES RECOGNISED</text>
          </g>
        </g> : null}

        {/* G — the exam */}
        {vG > 0 ? <g opacity={vG}>
          <g transform={cam(lerp(1.0, 1.1, ramp(f, F1, dur)), 540, 1000)}>
            <ExamHall f={f} />
            {/* her desk in the foreground */}
            <Person {...CAST.memo} x={540} y={1560} h={820} facing={0.1} aL={32} eL={60} aR={40 + 8 * Math.sin(f * 0.9)} eR={78} mood="smile" t={f} />
            <rect x={140} y={1200} width={800} height={40} fill="#6a4428" />
            <rect x={160} y={1240} width={760} height={500} fill="#4a2e1a" />
            <rect x={330} y={1150} width={420} height={56} fill="#f4f0e6" transform="skewX(-12)" />
            {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={360 + (i % 2) * 180} y={1160 + Math.floor(i / 2) * 14} width={150 * clamp((f - F1) / 30 - i * 0.3)} height={5} fill="#2a2a5a" transform="skewX(-12)" />)}
          </g>
          {f > cEff - 4 ? <g transform={`translate(800 420) rotate(-14) scale(${pop(f - cEff + 4, 10)})`}>
            <circle r={150} fill="none" stroke="#e83a3a" strokeWidth={12} />
            <text x={0} y={40} textAnchor="middle" fontFamily={SERIF} fontSize={140} fill="#e83a3a">A+</text>
            <text x={0} y={100} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill="#e83a3a">100%</text>
          </g> : null}
          <text x={80} y={300} fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={6} fill="#2a1d12" opacity={ramp(f, F1, F1 + 10)}>FINAL EXAM · 3 HRS</text>
        </g> : null}

        <Title f={f} a={4} b={A1 + 10} />
        <FilmLook f={f} grain={0.05} />
        {f < 5 ? <rect width={1080} height={1920} fill="#fff" opacity={0.4 * (1 - f / 5)} /> : null}
        {void eout}
      </svg>
    </AbsoluteFill>
  );
};
