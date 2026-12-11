// S7 — THE FINAL TWIST (1:12–1:26). Extreme close-up of Adrian's eyes; the view sinks into his pupil and opens
// on a transparent head silhouette (his profile, a boiling Style-16 ink line) with a glowing Style-21 neural
// network forming inside. For a moment it is perfect; then connections vanish and start to rebuild, memories
// flicker as small chalk-like (Style 02) sketches. Adrian, confused. Cut to black: the question; branding.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { CHALK, CelBloom, CelDefs, CelGrain, ChalkDefs, Ink, Star4, celJit, hash, held3, lerp, ramp, sm } from "../styles/ep34/styles";
import { wcue } from "../timing";

// The head silhouette in profile (facing right), centred on (540, 900), ~800 tall.
const HEAD = "M380,1340 L380,1240 C300,1200 250,1100 250,960 C250,700 400,540 600,540 C780,540 880,660 890,800 C894,850 900,880 920,920 L960,1000 C966,1014 954,1022 938,1024 L932,1052 C942,1062 940,1076 928,1082 C938,1098 932,1122 914,1130 C900,1150 898,1186 880,1206 C850,1236 780,1244 720,1230 L720,1340";
// Brain region (inside the skull) for nodes.
const inBrain = (x: number, y: number) => ((x - 560) / 260) ** 2 + ((y - 800) / 190) ** 2 < 1;
type N = { x: number; y: number };
const NODES: N[] = (() => {
  const out: N[] = [];
  let i = 0;
  while (out.length < 64 && i < 4000) {
    const x = 300 + hash(i * 3.17) * 520, y = 600 + hash(i * 7.31) * 400;
    if (inBrain(x, y) && out.every((q) => Math.hypot(q.x - x, q.y - y) > 44)) out.push({ x, y });
    i++;
  }
  return out;
})();
const LINKS: [number, number][] = (() => {
  const out: [number, number][] = [];
  NODES.forEach((a, i) => {
    const near = NODES.map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) })).filter((q) => q.j > i).sort((p, q) => p.d - q.d).slice(0, 3);
    near.forEach((q) => { if (q.d < 130) out.push([i, q.j]); });
  });
  return out;
})();

export const S7Memory: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = held3(f);
  const j = celJit(f);
  const cBrain = wcue(14, 4, "S7"); // "brain"
  const cRegrow = wcue(14, 7, "S7"); // "regrow?"
  const cMem = wcue(15, 2, "S7"); // "memories"
  const cDiff = wcue(16, 6, "S7"); // "different"
  const cEnd = wcue(16, 7, "S7") + 18;
  const T_IN = Math.max(40, cBrain - 14); // sink into the pupil
  const T_HEAD = T_IN + 16;
  const T_CONF = cDiff - 28;
  // --- 1: extreme close-up of his eyes, sinking into the pupil
  if (f < T_HEAD) {
    const k = sm(ramp(f, T_IN - 6, T_HEAD));
    const s = lerp(4.6, 26, k * k);
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><CelDefs f={f} /></defs>
          <g id="s7a">
            <rect width={1080} height={1920} fill="#0b0a1c" />
            {/* zoom toward his left (screen-right) pupil */}
            <CelFace who="adrian" f={sf} x={540 - 64 * s + j.x} y={960 + 26 * s + j.y} s={s} expr="neutral" expr2="serious" mix={ramp(f, 10, 30)} look={[0, 0]} glow={0.25} boil id="s7e" light="#9fd0ff" />
            <rect width={1080} height={1920} fill="#05040c" opacity={ramp(f, T_HEAD - 8, T_HEAD)} />
          </g>
          <CelBloom href="s7a" op={0.55} />
          <CelGrain />
        </svg>
      </AbsoluteFill>
    );
  }
  // --- 2: transparent head with the neural network; perfect, then connections vanish and rebuild
  if (f < T_CONF) {
    const g = f - T_HEAD;
    const form = sm(ramp(g, 0, 50));
    const breakK = ramp(f, cMem, cMem + 20); // connections disappear
    const rebuild = ramp(f, cMem + 34, T_CONF - 4); // and start rebuilding
    const pulse = 0.6 + 0.4 * Math.sin(f * 0.25);
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><CelDefs f={f} /><ChalkDefs f={f} /></defs>
          <g id="s7b">
            <rect width={1080} height={1920} fill="#06061a" />
            <ellipse cx={560} cy={800} rx={420} ry={360} fill="#2a3a9a" opacity={0.25 * form} filter="url(#an-air)" />
            <g transform={`translate(${j.x} ${j.y})`}>
              <g opacity={0.9 * ramp(g, 0, 18)}><Ink d={HEAD} w={9} f={f} k={4} c="#9fdcff" amp={1.4} /></g>
              <path d={HEAD} fill="#9fdcff" opacity={0.05} />
              {LINKS.map(([a, b], i) => {
                const A = NODES[a], B = NODES[b];
                const born = hash(i * 1.7) * 0.8;
                const on = ramp(form, born, born + 0.2);
                const doomed = hash(i * 9.1) < 0.38; // the connections that vanish
                const gone = doomed ? breakK : 0;
                const back = doomed ? ramp(rebuild, hash(i * 4.4) * 0.6, hash(i * 4.4) * 0.6 + 0.4) : 0;
                const vis = doomed ? Math.max(1 - gone, back) : on;
                if (vis <= 0.01) return null;
                const len = doomed && gone > 0.5 ? back : 1;
                const col = doomed && gone > 0.5 ? "#ffb36b" : "#8fdcff";
                return <line key={i} x1={A.x} y1={A.y} x2={lerp(A.x, B.x, len)} y2={lerp(A.y, B.y, len)} stroke={col} strokeWidth={3.2} opacity={vis * (doomed && gone > 0.5 ? 0.9 : 0.75)} filter="url(#an-glint)" />;
              })}
              {NODES.map((n, i) => {
                const on = ramp(form, hash(i * 2.3) * 0.7, hash(i * 2.3) * 0.7 + 0.3);
                const flick = 0.6 + 0.4 * Math.sin(f * 0.3 + i);
                return <circle key={i} cx={n.x} cy={n.y} r={6 + 3 * flick} fill="#e8f8ff" opacity={on * flick} filter="url(#an-glint)" />;
              })}
              {/* impulses travelling the network while it is whole */}
              {breakK < 0.5 ? LINKS.slice(0, 30).map(([a, b], i) => {
                const t = (f * 0.04 + hash(i)) % 1;
                const A = NODES[a], B = NODES[b];
                return <circle key={`p${i}`} cx={lerp(A.x, B.x, t)} cy={lerp(A.y, B.y, t)} r={4} fill="#fff" opacity={form * pulse} />;
              }) : null}
              {/* memories: small chalk sketches drifting out of the head as connections drop */}
              <g filter="url(#ck-line)">
                {[
                  { x: 220, y: 420, d: "M-50,30 L-50,-20 L0,-55 L50,-20 L50,30 Z M-15,30 L-15,0 L15,0 L15,30" },
                  { x: 880, y: 480, d: "M-40,0 A40,40 0 1,1 40,0 A40,40 0 1,1 -40,0 M-14,-8 L-14,-6 M14,-8 L14,-6 M-16,14 Q0,26 16,14" },
                  { x: 250, y: 1190, d: "M-60,20 L60,20 M-40,20 L-40,-30 L40,-30 L40,20 M-20,-30 L-20,-50 L20,-50 L20,-30" },
                  { x: 860, y: 1230, d: "M0,40 C-60,0 -40,-50 0,-20 C40,-50 60,0 0,40 Z" },
                ].map((m, i) => {
                  const show = ramp(f, cMem + i * 6, cMem + 10 + i * 6) * (1 - ramp(f, cMem + 40 + i * 4, cMem + 60 + i * 4));
                  return show > 0.01 ? <path key={i} d={m.d} transform={`translate(${m.x} ${m.y - 30 * show})`} stroke={i % 2 ? CHALK.yellow : CHALK.white} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={show} /> : null;
                })}
              </g>
            </g>
          </g>
          <CelBloom href="s7b" op={0.8} />
          {form > 0.95 && breakK < 0.1 ? <g filter="url(#an-glint)" style={{ mixBlendMode: "screen" }}><Star4 x={NODES[5].x} y={NODES[5].y} s={0.5} rot={f} /></g> : null}
          <CelGrain />
        </svg>
      </AbsoluteFill>
    );
  }
  // --- 3: Adrian, confused — then cut to black, the question, branding
  const black = f >= cEnd;
  const q = ramp(f, cEnd + 4, cEnd + 16);
  const brand = ramp(f, cEnd + 46, cEnd + 60);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {!black ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs><CelDefs f={f} /></defs>
          <g id="s7c">
            <rect width={1080} height={1920} fill="#0b0a1c" />
            <ellipse cx={540} cy={800} rx={500} ry={600} fill="#2a2a6a" opacity={0.35} filter="url(#an-air)" />
            <CelFace who="adrian" f={sf} x={540 + j.x} y={1000 + j.y} s={1.9} expr="neutral" expr2="confused" mix={sm(ramp(f, T_CONF, T_CONF + 20))} look={[-0.5, 0.2]} tilt={-3} boil id="s7c" light="#9fd0ff" />
          </g>
          <CelBloom href="s7c" op={0.5} />
          <CelGrain />
        </svg>
      ) : (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <g opacity={q} transform={`translate(540 800) scale(${0.9 + 0.1 * sm(q)}) translate(-540 -800)`}>
            <text x={540} y={740} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={70} fill="#fff">WOULD YOUR MEMORIES</text>
            <text x={540} y={830} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={70} fill="#8fdcff">GROW BACK TOO?</text>
          </g>
          <g opacity={brand}>
            <text x={540} y={1180} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={60}><tspan fill="#ffd23f">Fictional</tspan><tspan fill="#3fe0ff">Engineer</tspan></text>
            <text x={540} y={1232} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={24} letterSpacing={5} fill="#cfd8e4">QUESTION REALITY. EXPLORE POSSIBILITIES.</text>
            <text x={540} y={1640} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={22} fill="#7d8798">A fictional "what if". These regeneration rules are invented, not real biology.</text>
            <text x={540} y={1672} textAnchor="middle" fontFamily="Montserrat" fontWeight={600} fontSize={20} fill="#5d6a80">Styles 02 · 08 · 16 · 21 from deenukhan/animation-styles (MIT)</text>
          </g>
        </svg>
      )}
    </AbsoluteFill>
  );
};
