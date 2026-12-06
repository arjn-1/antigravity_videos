// S5 — THE BIOLOGICAL CATCH (0:51–1:07). A semi-transparent anatomical model: water flows in through the
// mouth and out over hypothetical neck gills; a zoom into a capillary shows O₂ diffusing from water into
// blood; air vs seawater oxygen card; circulation + heartbeat; the three requirements; and the fictional
// premise tag (gills AND lungs).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DocDefs, FilmLook, Chapter, cam, ramp } from "../doc/kit";
import { Anatomy, O2, fade } from "../doc/x_s45";
import { clamp, ease, eout, lerp, pop, rng } from "../kit/common";
import { wcue } from "../timing";

const SC = "S5";
const MONT = "Montserrat";

const Grid: React.FC<{ f: number }> = ({ f }) => (
  <g opacity={0.25}>
    {Array.from({ length: 20 }).map((_, i) => <path key={`v${i}`} d={`M${i * 60},0 V1920`} stroke="#2a6a8a" strokeWidth={1} />)}
    {Array.from({ length: 34 }).map((_, i) => <path key={`h${i}`} d={`M0,${((i * 60 + f * 0.5) % 2040) - 60} H1080`} stroke="#2a6a8a" strokeWidth={1} />)}
  </g>
);

/** Capillary close-up: water side above a thin membrane, blood vessel below; O₂ crosses the membrane. */
const Capillary: React.FC<{ f: number; t0: number }> = ({ f, t0 }) => {
  const r = rng(11);
  const t = f - t0;
  return (
    <g>
      <rect x={-100} y={560} width={1300} height={420} fill="#0e4a6a" />
      <text x={70} y={620} fontFamily={MONT} fontWeight={700} fontSize={26} letterSpacing={4} fill="#9fe8ff">WATER</text>
      {/* flowing water lines */}
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${((t * 4 + i * 160) % 1400) - 200},${680 + i * 34} q60,-10 120,0`} stroke="#bff4ff" strokeOpacity={0.35} strokeWidth={3} fill="none" />)}
      {/* membrane */}
      <path d={`M-100,990 ${Array.from({ length: 30 }).map((_, i) => `Q${-100 + i * 45 + 22},${980 + Math.sin(i + t * 0.05) * 6} ${-100 + (i + 1) * 45},990`).join(" ")}`} stroke="#ffd2da" strokeWidth={10} fill="none" />
      <text x={1010} y={970} textAnchor="end" fontFamily={MONT} fontWeight={600} fontSize={22} fill="#ffd2da">THIN GILL MEMBRANE</text>
      {/* capillary with red blood cells */}
      <rect x={-100} y={1000} width={1300} height={280} fill="#5a0e1c" />
      <text x={70} y={1260} fontFamily={MONT} fontWeight={700} fontSize={26} letterSpacing={4} fill="#ffb3c1">BLOOD</text>
      {Array.from({ length: 14 }).map((_, i) => {
        const x = ((t * 5 + i * 110) % 1500) - 200, y = 1060 + (i % 3) * 60;
        return <g key={i}><ellipse cx={x} cy={y} rx={46} ry={22} fill="#d8283e" /><ellipse cx={x} cy={y} rx={22} ry={8} fill="#a8182c" /></g>;
      })}
      {/* O2 molecules: drift in the water, cross the membrane, hitch a ride on red cells */}
      {Array.from({ length: 12 }).map((_, i) => {
        const ph = r() * 120, x0 = 80 + r() * 920;
        const u = clamp(((t + ph) % 130) / 130);
        const y = u < 0.6 ? lerp(640 + r() * 200, 960, u / 0.6) : lerp(960, 1120, (u - 0.6) / 0.4);
        const x = x0 + (u > 0.6 ? (u - 0.6) * 300 : Math.sin(u * 10 + i) * 20);
        return <O2 key={i} x={x} y={y} s={0.9} c={u > 0.6 ? "#ffe08a" : "#7ff6ff"} />;
      })}
    </g>
  );
};

export const S5Biology: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cCatch = wcue(10, 2, SC), cOxy = wcue(10, 8, SC), cAir = wcue(10, 10, SC);
  const c11 = wcue(11, 0, SC), cGills = wcue(11, 4, SC), cCirc = wcue(11, 6, SC), cSalt = wcue(11, 11, SC);
  const c12 = wcue(12, 0, SC), cImag = wcue(12, 2, SC), cLungs = wcue(12, 12, SC);
  const A1 = cOxy - 14, B1 = c11 + 30, C1 = c12 - 6;
  const vA = fade(f, -20, A1, 12), vB = fade(f, A1, B1, 12), vC = fade(f, A1 + 0.1 > B1 ? B1 : B1, dur + 20, 12);
  const beatPh = (f % 24) / 24;
  const beat = beatPh < 0.15 ? Math.sin((beatPh / 0.15) * Math.PI) : beatPh > 0.3 && beatPh < 0.42 ? 0.6 * Math.sin(((beatPh - 0.3) / 0.12) * Math.PI) : 0;
  const glowAll = ramp(f, cImag, cImag + 20);
  const icons: [number, string, string][] = [[cGills, "SPECIALISED", "GILLS"], [cCirc, "POWERFUL", "CIRCULATION"], [cSalt, "SALT & WATER", "BALANCE"]];
  return (
    <AbsoluteFill style={{ background: "#020a14" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <DocDefs />
          <radialGradient id="s5-bg" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor="#0a3048" /><stop offset="1" stopColor="#020a14" /></radialGradient>
          <radialGradient id="s5-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#7fe8ff" stopOpacity={0.35} /><stop offset="1" stopColor="#7fe8ff" stopOpacity={0} /></radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#s5-bg)" />
        <Grid f={f} />

        {/* A + C — the anatomical model */}
        {(vA > 0 || vC > 0) ? <g opacity={Math.max(vA, vC)}>
          <g transform={cam(f < B1 ? lerp(1.0, 1.25, ramp(f, 0, A1)) : lerp(1.15, 0.95, ease(ramp(f, B1, dur))), 540, f < B1 ? lerp(900, 760, ramp(f, 0, A1)) : 920)}>
            <circle cx={540} cy={820} r={520} fill="url(#s5-glow)" opacity={0.6 + 0.4 * glowAll} />
            <Anatomy x={540} y={820} s={0.85} f={f} flow={f < B1 ? ramp(f, 4, 20) : 0.6}
              lungs={lerp(0.35, 1, glowAll)} gills={f < B1 ? 0.7 : lerp(0.6, 1, Math.max(ramp(f, cGills, cGills + 10), glowAll))}
              beat={f > B1 ? beat : 0.4 * beat} circ={f > B1 ? ramp(f, cCirc - 4, cCirc + 14) : 0} />
            {/* labels */}
            <g opacity={f < B1 ? ramp(f, 30, 45) : 0}>
              <path d="M600,620 L820,520" stroke="#7fe8ff" strokeWidth={2} />
              <text x={830} y={515} fontFamily={MONT} fontWeight={700} fontSize={26} fill="#7fe8ff">WATER IN</text>
              <path d="M420,650 L230,580" stroke="#ff9aa8" strokeWidth={2} />
              <text x={70} y={570} fontFamily={MONT} fontWeight={700} fontSize={26} fill="#ff9aa8">OUT OVER GILLS</text>
            </g>
          </g>
          {/* requirement icons */}
          {f > B1 ? icons.map(([t0, a, b], i) => {
            const k = pop(f - t0, 12);
            if (k <= 0) return null;
            const x = 180 + i * 360;
            return (
              <g key={b} transform={`translate(${x} 1680) scale(${k})`}>
                <rect x={-160} y={-80} width={320} height={160} rx={18} fill="rgba(4,20,32,0.85)" stroke={i === 1 ? "#ff6a7a" : "#7fe8ff"} strokeWidth={3} />
                {i === 0 ? <g transform="translate(0 -26)">{[0, 1, 2].map((j) => <path key={j} d={`M-40,${j * 14 - 14} q40,-12 80,0`} stroke="#ff9aa8" strokeWidth={5} fill="none" />)}</g> : null}
                {i === 1 ? <path transform={`translate(0 -26) scale(${1 + 0.15 * beat})`} d="M0,18 C-40,-6 -30,-46 0,-26 C30,-46 40,-6 0,18 Z" fill="#ff4a62" /> : null}
                {i === 2 ? <g transform="translate(0 -26)"><path d="M-30,-20 L30,-20 L0,24 Z" fill="none" stroke="#7fe8ff" strokeWidth={4} /><circle cx={-34} cy={8} r={6} fill="#fff" /><circle cx={34} cy={8} r={6} fill="#7fe8ff" /></g> : null}
                <text x={0} y={28} textAnchor="middle" fontFamily={MONT} fontWeight={600} fontSize={20} letterSpacing={2} fill="#cfefff">{a}</text>
                <text x={0} y={58} textAnchor="middle" fontFamily={MONT} fontWeight={800} fontSize={26} letterSpacing={2} fill="#fff">{b}</text>
              </g>
            );
          }) : null}
          {/* fictional premise tag */}
          {glowAll > 0 ? (
            <g opacity={glowAll * (1 - ramp(f, dur - 10, dur))} transform={`translate(540 1250)`}>
              <rect x={-420} y={-44} width={840} height={70} rx={10} fill="rgba(4,20,32,0.9)" stroke="#ffd166" strokeWidth={3} />
              <text x={0} y={2} textAnchor="middle" fontFamily={MONT} fontWeight={800} fontSize={30} letterSpacing={3} fill="#ffd166">FICTIONAL EVOLUTION · LUNGS KEPT FOR LAND</text>
            </g>
          ) : null}
          {f > cLungs - 4 ? <g opacity={ramp(f, cLungs - 4, cLungs + 8)}>
            <text x={300} y={1120} textAnchor="middle" fontFamily={MONT} fontWeight={700} fontSize={26} fill="#ffb3c1">LUNGS · AIR</text>
            <text x={780} y={1120} textAnchor="middle" fontFamily={MONT} fontWeight={700} fontSize={26} fill="#ff9aa8">GILLS · WATER</text>
          </g> : null}
        </g> : null}

        {/* B — zoom into the gill: O₂ crosses into blood; air vs seawater */}
        {vB > 0 ? <g opacity={vB}>
          <rect width={1080} height={1920} fill="#020a14" opacity={0.85} />
          <g transform={cam(lerp(1.1, 1.0, ramp(f, A1, B1)), 540, 940)}>
            <Capillary f={f} t0={A1} />
          </g>
          {/* comparison card */}
          <g transform="translate(540 380)" opacity={ramp(f, A1 + 4, A1 + 18)}>
            <rect x={-480} y={-120} width={960} height={250} rx={16} fill="rgba(4,20,32,0.9)" stroke="#7fe8ff" strokeOpacity={0.6} strokeWidth={2} />
            <text x={-440} y={-62} fontFamily={MONT} fontWeight={800} fontSize={30} fill="#fff">AIR</text>
            <rect x={-300} y={-90} width={720 * ease(ramp(f, A1 + 6, A1 + 26))} height={40} rx={6} fill="#ffd166" />
            <text x={-440} y={-20} fontFamily={MONT} fontWeight={500} fontSize={22} fill="#cfefff">≈21% oxygen · ~210 mL O₂ per litre</text>
            <text x={-440} y={50} fontFamily={MONT} fontWeight={800} fontSize={30} fill="#fff">SEAWATER</text>
            <rect x={-300} y={22} width={Math.max(4, 24 * ease(ramp(f, cAir - 6, cAir + 10)))} height={40} rx={4} fill="#7fe8ff" />
            <text x={-250} y={52} fontFamily={MONT} fontWeight={800} fontSize={28} fill="#7fe8ff" opacity={ramp(f, cAir, cAir + 10)}>≈30× LESS</text>
            <text x={-440} y={98} fontFamily={MONT} fontWeight={500} fontSize={22} fill="#cfefff">≈5–8 mL dissolved O₂ per litre</text>
          </g>
          <g opacity={ramp(f, c11 - 10, c11 + 6)}>
            <rect x={60} y={1580} width={960} height={180} rx={16} fill="rgba(4,20,32,0.9)" stroke="#ff9aa8" strokeOpacity={0.6} strokeWidth={2} />
            <text x={100} y={1640} fontFamily={MONT} fontWeight={800} fontSize={26} fill="#ffb3c1">LUNGS ≈ 70 m² exchange surface (for air)</text>
            <text x={100} y={1690} fontFamily={MONT} fontWeight={500} fontSize={24} fill="#cfefff">Water would need a far larger, thinner,</text>
            <text x={100} y={1728} fontFamily={MONT} fontWeight={500} fontSize={24} fill="#cfefff">deeply folded gill surface — and a lot more pumping.</text>
          </g>
        </g> : null}

        <Chapter f={f} t0={cCatch - 10} dur={A1 - cCatch + 4} kicker="THE CATCH" title={"EVOLUTION WOULD HAVE\nTO REBUILD OUR BIOLOGY"} x={70} y={250} />
        {f > B1 ? <Chapter f={f} t0={B1 + 4} dur={C1 - B1 - 10} kicker="WHAT IT WOULD TAKE" title={"EVOLUTION WOULD HAVE\nTO REBUILD OUR BIOLOGY"} x={70} y={250} /> : null}
        <FilmLook f={f} grain={0.05} />
        {f < 6 ? <rect width={1080} height={1920} fill="#000" opacity={1 - f / 6} /> : null}
        {void eout}
      </svg>
    </AbsoluteFill>
  );
};
