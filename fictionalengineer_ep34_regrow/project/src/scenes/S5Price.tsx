// S5 — THE PRICE OF REBUILDING (0:47–1:01). Darker lab (Style 21, red-tinted CelLab). Adrian tries another
// regeneration; the glow flickers out; he sways, sits down, sweating and breathing hard; Nia is concerned.
// Then a Style 02 chalkboard explains the cost: a chalk body with a glowing outline, three regeneration stages
// (arm, leg, organ) each draining a big energy gauge, and the labels ENERGY REQUIRED, REGENERATION COMPLETE,
// RECOVERY NEEDED chalked on as they are spoken about.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CHALK, CelBloom, CelDefs, CelGrain, CelLab, ChalkBoard, ChalkDefs, celJit, chalkLine, chalkSide, clamp, held3, lerp, ramp, scanHatch, sm } from "../styles/ep34/styles";
import { CelFace } from "../components/cel";
import { AdrianWaist, armPts } from "../components/x_s456";
import { wcue } from "../timing";

const CF = "'Lilita One', 'Montserrat', sans-serif";
const BODY = "M300,330 a62,62 0 1,0 0.1,0 M300,454 L300,500 M220,500 C180,520 170,640 165,780 M380,500 C420,520 430,640 435,780 M220,500 L380,500 L372,800 L228,800 Z M240,800 L232,1180 M360,800 L368,1180 M232,1180 L200,1190 M368,1180 L400,1190";

const ChalkText: React.FC<{ x: number; y: number; t: string; k: number; size?: number; c?: string; anchor?: "start" | "middle" }> = ({ x, y, t, k, size = 52, c = CHALK.white, anchor = "middle" }) => {
  if (k <= 0.01) return null;
  const w = t.length * size * 0.62;
  const x0 = anchor === "middle" ? x - w / 2 : x;
  const id = `ct-${t.replace(/\W/g, "")}`;
  return (
    <g>
      <clipPath id={id}><rect x={x0 - 10} y={y - size} width={(w + 20) * clamp(k)} height={size * 1.4} /></clipPath>
      <g clipPath={`url(#${id})`} filter={chalkLine()}>
        <text x={x} y={y} textAnchor={anchor} fontFamily={CF} fontSize={size} fill={c} letterSpacing={2}>{t}</text>
      </g>
    </g>
  );
};

export const S5Price: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sf = held3(f);
  const j = celJit(f);
  const cPrice = wcue(9, 5, "S5"), cEnergy = wcue(10, 8, "S5"), cToo = wcue(11, 1, "S5"), cExh = wcue(11, 8, "S5");
  const T_SIT = 100, T_NIA = 150, T_BOARD = 186;
  if (f < T_BOARD) {
    let shot: React.ReactNode;
    if (f < T_SIT) {
      const flick = f < 40 ? 1 : Math.max(0, 1 - (f - 40) / 30) * (0.5 + 0.5 * Math.sign(Math.sin(f * 1.7)));
      const sway = f > 58 ? Math.sin((f - 58) * 0.12) * 4 * ramp(f, 58, 80) : 0;
      const pose = { a1: 20, a2: 140, curl: [0.2, 0.15, 0.2, 0.25, 0.3], spread: 0.4 };
      const A = armPts(1, pose);
      const S = 1.2, X = 500, Y = 560;
      const hx = X + A.wr.x * S, hy = Y + (A.wr.y - 90) * S;
      shot = (
        <g>
          <CelLab f={sf} tone={1} glowY={800} />
          <g transform={`translate(${j.x} ${j.y + ramp(f, 70, T_SIT) * 40})`}>
            <AdrianWaist f={f} x={X} y={Y} s={S} expr="serious" expr2={f < 62 ? "fearful" : "exhausted"} mix={f < 62 ? sm(ramp(f, cPrice - 10, cPrice + 6)) : sm(ramp(f, 62, 80))}
              look={[0.8, 0.4]} left={pose} regen={4} sweat={ramp(f, 66, 90)} breath={lerp(0.3, 1, ramp(f, 60, 90))} tilt={sway} id="s5a" />
            <circle cx={hx} cy={hy} r={120} fill="#ffb0a0" opacity={0.35 * flick} filter="url(#an-air)" />
            <circle cx={hx} cy={hy} r={60} fill="#fff0e0" opacity={0.5 * flick} filter="url(#an-air)" />
          </g>
        </g>
      );
    } else if (f < T_NIA) {
      // seated on the lab bench, breathing hard
      shot = (
        <g>
          <CelLab f={sf} tone={1} glowY={900} />
          <g transform={`translate(${j.x} ${j.y})`}>
            <AdrianWaist f={f} x={540} y={lerp(640, 720, sm(ramp(f, T_SIT, T_SIT + 20)))} s={1.2} expr="exhausted" look={[0, 0.7]} sweat={1} breath={1.1}
              left={{ a1: 6, a2: 22 }} right={{ a1: 6, a2: 22 }} tilt={-3} blink={0.15} id="s5b" />
            <rect x={-20} y={1270} width={1120} height={700} rx={10} fill="#3a1a2a" stroke="#1a1233" strokeWidth={5} />
            <rect x={-20} y={1270} width={1120} height={10} fill="#ff8a9a" opacity={0.5} />
          </g>
        </g>
      );
    } else {
      // Nia, concerned
      shot = (
        <g>
          <CelLab f={sf} tone={1} glowY={700} />
          <rect width={1080} height={1920} fill="#0c0610" opacity={0.3} />
          <g transform={`translate(${j.x} ${j.y})`}>
            <CelFace who="nia" f={f} x={540} y={860} s={1.6} expr="fearful" expr2="confused" mix={sm(ramp(f, T_NIA + 10, T_NIA + 30))} look={[-0.4, 0.5]} light="#ff8a9a" id="s5n" />
          </g>
        </g>
      );
    }
    return (
      <AbsoluteFill style={{ background: "#120a1a" }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs><CelDefs f={f} /></defs>
          <g id="s5-scene">{shot}</g>
          <CelBloom href="s5-scene" op={0.6} />
          <CelGrain />
        </svg>
      </AbsoluteFill>
    );
  }
  // ---------- the chalkboard explanation ----------
  const b = f - T_BOARD;
  const draw = sm(ramp(b, 0, 26));
  const stages = [
    { t0: 18, t1: 42, to: 0.68, x: 436, y: 640, label: "1" }, // arm
    { t0: 50, t1: 72, to: 0.36, x: 368, y: 1000, label: "2" }, // leg
    { t0: 80, t1: 114, to: 0.06, x: 300, y: 660, label: "3" }, // organ
  ].map((s) => ({ ...s, t0: s.t0 + cEnergy - T_BOARD, t1: s.t1 + cEnergy - T_BOARD }));
  let level = 1;
  let prev = 1;
  for (const s of stages) { level = lerp(level, s.to, sm(ramp(b, s.t0, s.t1))); prev = s.to; }
  void prev;
  const low = level < 0.2;
  const blink = low ? 0.72 + 0.28 * Math.sign(Math.sin(f * 0.5)) : 1;
  const gx = 660, gy = 380, gw = 230, gh = 820;
  const lvlY = gy + gh * (1 - level);
  const gaugeC = level > 0.5 ? CHALK.green : level > 0.25 ? CHALK.yellow : CHALK.orange;
  const glow = 0.5 + 0.5 * Math.sin(f * 0.2);
  return (
    <AbsoluteFill style={{ background: "#1b2925" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <ChalkDefs f={f} />
          <filter id="s5-glow" filterUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}><feGaussianBlur stdDeviation={14} /></filter>
          <clipPath id="s5-lvl"><rect x={gx} y={lvlY} width={gw} height={gy + gh - lvlY} /></clipPath>
        </defs>
        <ChalkBoard f={f}>
          {/* the body: chalk outline drawn on, then a glowing outline around it */}
          <g filter={`url(#s5-glow)`} opacity={0.55 * draw * (0.6 + 0.4 * glow) * (low ? 0.4 : 1)}>
            <path d={BODY} stroke={CHALK.blue} strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          </g>
          <g filter={chalkLine()}>
            <path d={BODY} stroke={CHALK.white} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />
          </g>
          {/* regeneration stages consuming the reserve */}
          {stages.map((s, i) => {
            const k = ramp(b, s.t0 - 4, s.t0 + 6), done = b > s.t1;
            const pulse = b > s.t0 && b < s.t1 ? 0.5 + 0.5 * Math.sin(b * 0.6) : 0;
            return k > 0 ? (
              <g key={i}>
                <circle cx={s.x} cy={s.y} r={52 + pulse * 18} fill={CHALK.yellow} opacity={0.25 * (pulse + (done ? 0.3 : 0))} filter="url(#s5-glow)" />
                <g filter={chalkLine()}>
                  <circle cx={s.x} cy={s.y} r={46} stroke={done ? CHALK.yellow : CHALK.white} strokeWidth={7} fill="none" pathLength={1} strokeDasharray={`${k} 1`} />
                  <text x={s.x} y={s.y + 18} textAnchor="middle" fontFamily={CF} fontSize={52} fill={done ? CHALK.yellow : CHALK.white} opacity={k}>{s.label}</text>
                  {/* a chalk arrow from the stage to the gauge */}
                  <path d={`M${s.x + 52},${s.y} Q${(s.x + gx) / 2},${s.y - 80} ${gx - 14},${Math.min(gy + gh - 20, Math.max(gy + 20, s.y - 40))}`} stroke={CHALK.pink} strokeWidth={5} fill="none" strokeDasharray="14 12" opacity={b < s.t1 + 10 ? k : 0.25} />
                </g>
              </g>
            ) : null;
          })}
          {/* the energy gauge */}
          <g opacity={draw}>
            <g filter={chalkSide()} clipPath="url(#s5-lvl)" opacity={blink}>
              <path d={scanHatch(gx, gy, gx + gw, gy + gh, 14, 66)} stroke={gaugeC} strokeWidth={11} fill="none" strokeLinecap="round" />
            </g>
            <g filter={chalkLine()}>
              <rect x={gx} y={gy} width={gw} height={gh} rx={18} stroke={CHALK.white} strokeWidth={9} fill="none" />
              <rect x={gx + gw * 0.3} y={gy - 34} width={gw * 0.4} height={34} rx={8} stroke={CHALK.white} strokeWidth={7} fill="none" />
              {[0.25, 0.5, 0.75].map((t) => <path key={t} d={`M${gx + gw},${gy + gh * t} l30,0`} stroke={CHALK.white} strokeWidth={6} />)}
              <path d={`M${gx - 20},${lvlY} L${gx + gw + 20},${lvlY}`} stroke={gaugeC} strokeWidth={8} />
              <text x={gx + gw + 70} y={Math.min(gy + gh - 10, Math.max(gy + 50, lvlY + 18))} textAnchor="middle" fontFamily={CF} fontSize={50} fill={low ? CHALK.orange : CHALK.white}>{Math.round(level * 100)}%</text>
            </g>
          </g>
          <ChalkText x={540} y={230} t="ENERGY REQUIRED" k={ramp(f, cEnergy - 2, cEnergy + 16)} size={68} c={CHALK.yellow} />
          <ChalkText x={540} y={1290} t="REGENERATION COMPLETE" k={ramp(f, cToo - 4, cToo + 18)} size={40} c={CHALK.green} />
          <g opacity={f > cExh + 20 ? blink : 1}>
            <ChalkText x={540} y={1660} t="RECOVERY NEEDED" k={ramp(f, cExh - 6, cExh + 12)} size={74} c={CHALK.orange} />
          </g>
        </ChalkBoard>
      </svg>
    </AbsoluteFill>
  );
};
