import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, springish } from "../popup/kit";
import { Building, Earth, Escort, Moon, Mothership, Person, Stars } from "../popup/shapes";
import { wcue } from "../timing";

export const S1Arrival: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S1");
  const cAliens = c(0, 2), cInvaded = c(0, 4), cOneDay = c(1, 0), cLook = c(1, 3), cEnorm = c(1, 7), cFleet = c(1, 9);
  const groundAt = cOneDay - 4;
  const io = { ...clamp, easing: Easing.inOut(Easing.sin) };

  const titles = (
    <>
      <PopLine f={f} inAt={2} outAt={cAliens - 8} y={900} size={205} fill={PU.yellow} text="WHAT IF..." tilt={-3} />
      <PopLine f={f} inAt={cAliens - 2} outAt={groundAt - 8} y={290} size={130} fill={PU.card} edgeColor={PU.ink} text="WHAT IF ALIENS" />
      <PopLine f={f} inAt={cInvaded} outAt={groundAt - 6} y={440} size={138} fill={PU.cyan} text="INVADED EARTH?" tilt={-2} />
    </>
  );

  // ---- part A: Earth in space; the mothership slides out from behind the Moon ----
  if (f < groundAt) {
    const open = Math.min(springish(f - 12, 150, 14), 1 - interpolate(f, [groundAt - 7, groundAt], [0, 1], clamp));
    const emerge = interpolate(f, [cAliens - 6, groundAt], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const shadow = interpolate(f, [cInvaded, groundAt], [0, 0.55], clamp);
    const rumble = f > cAliens ? (hash(f) - 0.5) * 6 * emerge : 0;
    return (
      <AbsoluteFill style={{ background: PU.space }}>
        <AbsoluteFill style={{ opacity: interpolate(f, [10, 30], [0, 1], clamp), background: "radial-gradient(ellipse at 50% 45%, #2a2350 0%, #0d0a1c 60%, #04030a 100%)" }} />
        <AbsoluteFill style={{ opacity: interpolate(f, [10, 20], [0, 1], clamp) }}>
          <Book open={open} zoom={interpolate(f, [12, groundAt], [1.0, 1.12], io)} x={rumble} y={100} top={330} backFill="#0b0a1c"
            back={<Stars n={70} t={f} w={1080} h={1100} />} floorFill="#1a1638">
            <Card z={60} rise={springish(f - 16)}><Moon cx={830} cy={330} r={110} /></Card>
            <Card z={140} rise={springish(f - 14)}>
              <Earth cx={460} cy={700} r={230} id="s1e" rot={f * 0.0015} />
              <clipPath id="s1sh"><circle cx={460} cy={700} r={226} /></clipPath>
              <ellipse cx={interpolate(emerge, [0, 1], [760, 430])} cy={640} rx={380} ry={150} fill="#05030c" opacity={shadow} clipPath="url(#s1sh)" />
              <path d="M442,928 L436,1100 L484,1100 L478,928 Z" fill={PU.card} />
            </Card>
            {/* the mothership: starts tucked behind the Moon (z lower), swings forward and grows huge */}
            <Card z={interpolate(emerge, [0, 0.35, 1], [50, 120, 230])} shadow>
              <Mothership x={interpolate(emerge, [0, 1], [880, 540])} y={interpolate(emerge, [0, 1], [330, 320])} s={interpolate(emerge, [0, 1], [0.25, 1.05])} t={f} />
            </Card>
          </Book>
        </AbsoluteFill>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part B: "you look up" — the fleet fills the sky over a quiet hill ----
  const g = f - groundAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const fleetIn = interpolate(f, [cEnorm - 6, cFleet + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const tag = springish(g - 6, 220, 14) * interpolate(f, [cEnorm - 10, cEnorm - 2], [1, 0], clamp);
  const sh = f >= cFleet ? Math.exp(-(f - cFleet) / 8) * 16 : 0;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2a2350 0%, #0b0a1c 75%)" }}>
      <Book open={open} zoom={interpolate(g, [0, dur - groundAt], [1.25, 1.1])} x={(hash(f * 2) - 0.5) * sh} y={40 + (hash(f * 3) - 0.5) * sh} top={150} backFill="#1a1638" floorFill="#2a3a3a"
        back={<g>
          <rect x={0} y={0} width={1080} height={1100} fill="#1c1840" />
          <rect x={0} y={600} width={1080} height={500} fill="#3a2a5a" opacity={0.6} />
          <Stars n={50} t={f} w={1080} h={700} />
        </g>}>
        <Card z={40} shadow={false} opacity={interpolate(fleetIn, [0, 0.15], [0, 1], clamp)}>
          <Mothership x={540} y={interpolate(fleetIn, [0, 1], [-200, 300])} s={1.3} t={f} />
        </Card>
        <Card z={90} shadow>
          {[[200, 520, 0.7], [880, 480, 0.75], [380, 640, 0.5], [720, 660, 0.55], [100, 700, 0.4], [990, 720, 0.4]].map(([x, y, s], i) => {
            const k = interpolate(f, [cEnorm - 4 + i * 3, cFleet + 6 + i * 3], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
            return k > 0 ? <Escort key={i} x={x + (1 - k) * (x < 540 ? -500 : 500)} y={y - (1 - k) * 400} s={s} t={f} /> : null;
          })}
        </Card>
        <Card z={150} rise={springish(g + 2)}>
          {[[60, 120, 300], [190, 90, 380], [300, 110, 260], [720, 110, 330], [840, 140, 420], [990, 90, 280]].map(([x, w, h], i) => (
            <Building key={i} x={x - w / 2} w={w} h={h} color={i % 2 ? "#3a3f6a" : "#2f3558"} seed={i} lit={0.6} base={1040} />
          ))}
        </Card>
        <Card z={250} rise={springish(g)}>
          <path d="M40,1100 V1010 C240,970 420,960 540,970 C700,960 880,980 1040,1010 V1100 Z" fill="#2f4f46" {...edge} />
          <Person x={540} y={990} s={0.9} shirt="#3f8ec9" pose={{ aL: 12, aR: f > cLook ? 140 : 12, bR: f > cLook ? 40 : 0 }} smile={f > cEnorm ? -0.6 : 0.4} />
        </Card>
      </Book>
      {tag > 0.02 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `scale(${tag}) rotate(-3deg)`, background: PU.card, color: PU.ink, fontFamily: "Lilita One", fontSize: 46, padding: "10px 26px", borderRadius: 12, boxShadow: "6px 9px 0 rgba(0,0,0,0.4)", border: `5px solid ${PU.ink}` }}>
            A WHAT-IF SCENARIO
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
