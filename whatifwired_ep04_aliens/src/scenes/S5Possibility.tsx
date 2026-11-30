import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, springish } from "../popup/kit";
import { Earth, Escort, Mothership, Person, Stars } from "../popup/shapes";
import { wcue } from "../timing";

export const S5Possibility: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S5");
  const cScary = c(9, 2), cWe = c(10, 0), cUnder = c(10, 4), cIntent = c(10, 6), cAn = c(11, 0), cWar = c(11, 5), cOr = c(11, 6), cNever = c(11, 10);
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
  const aloneAt = cAn - 4;
  const eyeAt = cWar - 8;
  const darkAt = cNever - 8;

  const titles = (
    <>
      <PopLine f={f} inAt={cUnder - 4} outAt={cWar - 10} y={290} size={84} fill={PU.card} edgeColor={PU.ink} text="WE MAY NOT UNDERSTAND" tilt={-2} />
      <PopLine f={f} inAt={cIntent - 2} outAt={cWar - 8} y={430} size={116} fill={PU.cyan} text="THEIR INTENTIONS." tilt={2} />
    </>
  );

  // ---- part A: the fleet circles Earth, then freezes; the mothership opens and sends a signal ----
  if (f < aloneAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [aloneAt - 7, aloneAt], [0, 1], clamp));
    const stop = cScary + 4;
    const orbitT = f < stop ? f : stop + (1 - Math.exp(-(f - stop) / 4)) * 4;
    const iris = interpolate(f, [cWe, cUnder + 10], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const sh = f >= stop ? Math.exp(-(f - stop) / 7) * 16 : 0;
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #2a1f52 0%, #07061a 75%)" }}>
        <Book open={open} zoom={interpolate(f, [0, aloneAt], [1.05, 1.22], io)} x={(hash(f) - 0.5) * sh} y={110 + (hash(f * 2) - 0.5) * sh} top={330} backFill="#0b0a1c"
          back={<Stars n={60} t={f} w={1080} h={1100} />} floorFill="#1a1638">
          <Card z={60} shadow={false}>
            <Mothership x={540} y={240} s={0.75} t={f} open={iris} />
          </Card>
          <Card z={120} rise={springish(f + 4)}>
            <Earth cx={540} cy={720} r={220} id="s5e" rot={f * 0.0015} />
            <path d="M522,940 L514,1100 L566,1100 L558,940 Z" fill={PU.card} />
          </Card>
          {/* the encircling fleet: in front and behind */}
          {[0, 1].map((front) => (
            <Card key={front} z={front ? 200 : 90} shadow>
              {Array.from({ length: 8 }, (_, i) => {
                const a = orbitT * 0.025 + (i / 8) * Math.PI * 2;
                const isFront = Math.sin(a) > 0;
                if (isFront !== !!front) return null;
                return <Escort key={i} x={540 + Math.cos(a) * 380} y={720 + Math.sin(a) * 110} s={0.42 + 0.12 * Math.sin(a)} t={f + i} rot={Math.cos(a) * 20} />;
              })}
            </Card>
          ))}
          {/* the signal travelling down to Earth */}
          <Card z={150} shadow={false} opacity={iris}>
            {Array.from({ length: 4 }, (_, i) => {
              const p = ((f - cWe) * 0.025 + i * 0.25) % 1;
              if (f < cUnder) return null;
              const y = 360 + (500 - 360) * p;
              return <ellipse key={i} cx={540} cy={y} rx={60 + p * 160} ry={14 + p * 30} fill="none" stroke="#bff6ff" strokeWidth={8} opacity={1 - p} />;
            })}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part B: one person alone under the sky; the fleet in their eyes ----
  if (f < darkAt) {
    const g = f - aloneAt;
    const open = Math.min(springish(g, 150, 14), 1 - interpolate(f, [darkAt - 4, darkAt], [0, 1], clamp));
    const eye = springish(f - eyeAt, 160, 13);
    const warRed = interpolate(f, [cWar - 2, cWar + 6, cOr, cOr + 8], [0, 1, 1, 0], clamp);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #1f1a3a 0%, #05040c 75%)" }}>
        {f < eyeAt ? (
          <Book open={open} zoom={interpolate(g, [0, eyeAt - aloneAt], [1.0, 1.15], io)} y={interpolate(g, [0, eyeAt - aloneAt], [60, 0], io)} top={150} backFill="#120f28"
            back={<g><rect x={0} y={0} width={1080} height={1100} fill="#120f28" /><Stars n={60} t={f} w={1080} h={800} /></g>} floorFill="#1a2228">
            <Card z={40} shadow={false}>
              {Array.from({ length: 7 }, (_, i) => <Escort key={i} x={120 + i * 140} y={200 + (i % 3) * 70} s={0.3} t={f + i} />)}
              <Mothership x={540} y={120} s={0.7} t={f} open={1} />
            </Card>
            <Card z={200} rise={springish(g + 2)}>
              <path d="M200,1100 C300,980 780,980 880,1100 Z" fill="#1f2a2a" {...edge} />
              <Person x={540} y={1000} s={1.1} shirt="#3a4a6a" pose={{ aL: 10, aR: 10 }} smile={-0.4} />
            </Card>
          </Book>
        ) : (
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
              <g transform={`translate(540 900) scale(${0.6 + 0.4 * eye})`}>
                {/* skin around the eye */}
                <path d="M-520,0 C-300,-360 300,-360 520,0 C300,360 -300,360 -520,0 Z" fill="#d99a6c" stroke={PU.card} strokeWidth={18} />
                <path d="M-440,0 C-260,-260 260,-260 440,0 C260,260 -260,260 -440,0 Z" fill="#fbfaf6" stroke={PU.ink} strokeWidth={8} />
                <circle r={210} fill="#4a6a8a" stroke={PU.ink} strokeWidth={8} />
                <circle r={110} fill="#05040c" />
                {/* the fleet, reflected */}
                <clipPath id="iris"><circle r={206} /></clipPath>
                <g clipPath="url(#iris)">
                  <g transform="scale(0.32) translate(0 -260)"><Mothership x={0} y={0} s={1} t={f} open={1} /></g>
                  {Array.from({ length: 6 }, (_, i) => <Escort key={i} x={-150 + i * 60} y={70 + (i % 2) * 30} s={0.18} t={f + i} />)}
                  <circle r={210} fill={PU.red} opacity={0.35 * warRed} />
                </g>
                <circle cx={-80} cy={-90} r={40} fill="#fff" opacity={0.8} />
                <path d="M-440,0 C-260,-260 260,-260 440,0" fill="none" stroke="#5a3a2a" strokeWidth={16} />
              </g>
            </svg>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    );
  }

  // ---- part C: almost dark — only the ships' lights remain ----
  const g = f - darkAt;
  const k = Math.min(1, g / 10);
  return (
    <AbsoluteFill style={{ background: "#020205" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g opacity={0.25 * k}><Mothership x={540} y={700} s={1.05} t={f} open={1} dim={1} /></g>
        {Array.from({ length: 26 }, (_, i) => {
          const x = 540 - 500 + (i / 25) * 1000;
          const on = Math.sin(f * 0.3 + i * 1.7) > -0.3;
          return <circle key={i} cx={x} cy={700 + (i % 2 ? -38 : 38)} r={8} fill={i % 3 ? "#3fe0ff" : "#9b6bff"} opacity={on ? k : 0.2 * k} />;
        })}
        <path d="M30,700 L1050,700" stroke="#3fe0ff" strokeWidth={10} opacity={0.6 * k} strokeLinecap="round" />
        <circle cx={540} cy={836} r={50} fill="#bff6ff" opacity={(0.6 + 0.3 * Math.sin(f * 0.2)) * k} />
        {Array.from({ length: 10 }, (_, i) => <circle key={`e${i}`} cx={80 + i * 104} cy={1050 + (i % 3) * 60} r={5} fill="#3fe0ff" opacity={(0.4 + 0.4 * Math.sin(f * 0.25 + i)) * k} />)}
      </svg>
    </AbsoluteFill>
  );
};
