// S5 — The most terrifying problem: water. Blueprint + Hologram HUD.
// A blueprint drop falls on Leo and he runs; the drawing lifts off into a hologram where a droplet
// traps him; a surface-tension diagram shows the surface "skin"; a raindrop crown-splashes nearby
// and a bird's shadow sweeps over; then Leo yells up at a wobbling, giant droplet.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BP, BlueprintFrame, Dim, Label, Trace, obj, thin } from "../film/blueprint";
import { HC, HT, HudFrame, HudPanel } from "../film/hud";
import { clamp01, inOut, lerp, ramp, rnd, shotAt } from "../film/common";
import { Leo } from "../kit/leo";
import { wcue } from "../timing";

const circle = (cx: number, cy: number, r: number) => `M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0`;

// A glowing hologram droplet (sphere with highlight + refraction ring)
const HoloDrop: React.FC<{ x: number; y: number; r: number; wob?: number; c?: string }> = ({ x, y, r, wob = 0, c = HC.cy }) => (
  <g transform={`translate(${x} ${y}) scale(${1 + wob} ${1 - wob})`}>
    <circle r={r} fill={c} fillOpacity={0.12} stroke={c} strokeWidth={5} />
    <ellipse cx={0} cy={r * 0.35} rx={r * 0.75} ry={r * 0.18} fill="none" stroke={c} strokeWidth={2} opacity={0.5} />
    <ellipse cx={-r * 0.38} cy={-r * 0.42} rx={r * 0.2} ry={r * 0.12} fill={HC.white} opacity={0.8} transform={`rotate(-35 ${-r * 0.38} ${-r * 0.42})`} />
    <path d={`M${-r * 0.7},${r * 0.2} A${r * 0.8},${r * 0.8} 0 0 0 ${r * 0.5},${r * 0.62}`} fill="none" stroke={HC.white} strokeWidth={3} opacity={0.4} />
  </g>
);

// Bird silhouette (shadow)
const BirdShadow: React.FC<{ x: number; y: number; s: number; flap: number }> = ({ x, y, s, flap }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-200,${-40 * flap} Q-100,${-20 - 30 * flap} -30,-10 L0,-30 L30,-10 Q100,${-20 - 30 * flap} 200,${-40 * flap} Q90,20 30,24 L10,70 L-10,70 L-30,24 Q-90,20 -200,${-40 * flap} Z`} fill="#000" />
);

export const S5Water: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cStrength = wcue(14, 7, "S5"), cWater = wcue(15, 0, "S5"), cTrap = wcue(15, 3, "S5"), cSurf = wcue(15, 5, "S5");
  const cImp = wcue(15, 8, "S5"), cRain = wcue(15, 13, "S5"), cDanger = wcue(15, 18, "S5");
  const cIts = wcue(16, 0, "S5"), cHuge = wcue(16, 10, "S5"), lineEnd = cHuge + 16;
  const { shot, age } = shotAt(f, [
    { a: 0, k: "bpFall" }, { a: cWater - 6, k: "trap" }, { a: cSurf - 6, k: "tension" }, { a: cRain - 14, k: "splash" }, { a: cIts - 6, k: "huge" },
  ]);
  const k = shot.k;
  // blueprint → hologram "lift-off" crossfade around the first cut
  const lift = clamp01((f - (cWater - 6)) / 12);

  const title = f >= cRain - 14 ? (
    <g opacity={Math.min(1, (f - cRain + 14) / 8)}>
      <rect x={70} y={180} width={940} height={170} rx={16} fill={HC.bg2} opacity={0.85} stroke={HC.or} strokeWidth={4} />
      <HT x={540} y={250} s={50} a="middle" c={HC.white} ls={2}>THE MINIATURE WORLD</HT>
      <HT x={540} y={320} s={56} a="middle" c={HC.or} ls={2}>HAS GIANT DANGERS</HT>
    </g>
  ) : null;

  if (k === "bpFall" || (k === "trap" && lift < 1)) {
    // Blueprint: a drop falls along a dashed trajectory; Leo runs; dimension lines give the scale
    const ff = Math.min(f, cWater + 6);
    const dropY = lerp(280, 1010, inOut(ramp(ff, 6, cStrength + 10)));
    const leoX = lerp(560, 230, inOut(ramp(ff, 20, cStrength + 16)));
    const running = ff > 20 && ff < cStrength + 16;
    const bp = (
      <BlueprintFrame f={f} title="WATER HAZARD" sheet="SHEET 05" zoom={lerp(1, 1.08, ramp(f, 0, cWater))}>
        <Trace d="M60,1200 H1020" k={ramp(f, 0, 14)} />
        <path d="M560,240 V1000" {...thin} strokeDasharray="14 10" opacity={0.8} />
        <path d={circle(560, dropY, 120)} {...obj} />
        <ellipse cx={515} cy={dropY - 48} rx={26} ry={16} {...thin} />
        <Label x={720} y={dropY + 10} text="RAINDROP  Ø ≈ 4 mm" s={30} a="start" />
        <Leo x={leoX} y={1200} s={0.95} mode="holo" c={BP.line} face={running ? "scared" : "shock"} walk={running ? f * 0.55 : undefined} run flip={running} />
        <Dim a={{ x: leoX - 120, y: 1200 }} b={{ x: leoX - 120, y: 1200 - 330 }} label="YOU ≈ 15 mm" />
        <Label x={540} y={430} text="YOUR BIGGEST ENEMY?" s={50} c={BP.accent} o={ramp(f, 4, 14)} />
      </BlueprintFrame>
    );
    if (k === "bpFall") return <AbsoluteFill>{bp}</AbsoluteFill>;
    return <AbsoluteFill>{bp}<AbsoluteFill style={{ opacity: lift }}><Trapped f={f} age={age} cTrap={cTrap} /></AbsoluteFill></AbsoluteFill>;
  }

  if (k === "trap") return <AbsoluteFill><Trapped f={f} age={age} cTrap={cTrap} /></AbsoluteFill>;

  if (k === "tension") {
    // Surface tension: molecules inside pulled every way, surface molecules pulled inward → a "skin"
    const draw = ramp(age, 0, 30);
    const skin = ramp(f, cSurf + 10, cImp);
    const mols: { x: number; y: number; surf: boolean }[] = [];
    for (let r = 0; r <= 4; r++) {
      const n = r === 0 ? 1 : r * 7;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + r * 0.3;
        mols.push({ x: 540 + Math.cos(a) * r * 78, y: 820 + Math.sin(a) * r * 78 * 0.9, surf: r === 4 });
      }
    }
    return (
      <AbsoluteFill>
        <HudFrame f={f} zoom={lerp(1.05, 1, ramp(age, 0, 40))}>
          <ellipse cx={540} cy={820} rx={360 * draw} ry={330 * draw} fill={HC.cy} fillOpacity={0.06} stroke={HC.cy} strokeWidth={4} />
          {mols.map((m, i) => {
            const j = Math.sin(f * 0.2 + i) * 3;
            const dx = m.surf ? 540 - m.x : 0, dy = m.surf ? 820 - m.y : 0, L = Math.hypot(dx, dy) || 1;
            return (
              <g key={i} opacity={ramp(age, i * 0.4, i * 0.4 + 8)}>
                <circle cx={m.x + j} cy={m.y} r={16} fill={m.surf ? HC.or : HC.cy} fillOpacity={0.35} stroke={m.surf ? HC.or : HC.cy} strokeWidth={3} />
                {m.surf ? <path d={`M${m.x},${m.y} L${m.x + (dx / L) * 50},${m.y + (dy / L) * 50}`} stroke={HC.or} strokeWidth={4} markerEnd="url(#none)" /> : null}
                {!m.surf && i % 5 === 0 ? [0, 1, 2, 3].map((q) => <path key={q} d={`M${m.x},${m.y} l${Math.cos(q * 1.57) * 34},${Math.sin(q * 1.57) * 34}`} stroke={HC.dim} strokeWidth={3} />) : null}
              </g>
            );
          })}
          {/* the "skin" */}
          <ellipse cx={540} cy={820} rx={372} ry={342} fill="none" stroke={HC.white} strokeWidth={8} strokeDasharray={`${2400 * skin} 2400`} />
          <HudPanel x={90} y={1130} w={420} h={140} title="SURFACE" c={HC.or}>
            <HT x={120} y={1230} s={34} c={HC.or}>PULLED INWARD</HT>
          </HudPanel>
          <HudPanel x={570} y={1130} w={420} h={140} title="INSIDE">
            <HT x={600} y={1230} s={34} c={HC.cy}>PULLED ALL WAYS</HT>
          </HudPanel>
          <HT x={540} y={300} s={68} a="middle" c={HC.white} ls={3} op={ramp(f, cSurf, cSurf + 8)}>SURFACE TENSION</HT>
          <HT x={540} y={380} s={32} a="middle" c={HC.cy} op={ramp(f, cImp - 6, cImp + 4)}>A "SKIN" STRONG ENOUGH TO HOLD YOU</HT>
          {/* tiny Leo stuck on the skin, arms flailing */}
          <g opacity={ramp(f, cImp - 4, cImp + 6)}>
            <Leo x={840} y={540} s={0.42} mode="holo" c={HC.white} face="scared" armL={120 + Math.sin(f * 0.6) * 30} armR={120 - Math.sin(f * 0.6) * 30} lean={42} />
          </g>
        </HudFrame>
      </AbsoluteFill>
    );
  }

  if (k === "splash") {
    // A raindrop hits nearby: crown splash, ripples, a bird's shadow sweeps across; puddle to the side
    const hit = cRain + 6;
    const fall = ramp(f, cRain - 14, hit);
    const sp = f - hit;
    const crown = sp > 0 ? Math.min(1, sp / 8) * Math.exp(-Math.max(0, sp - 14) / 18) : 0;
    const shake = sp > 0 && sp < 10 ? (rnd(f) - 0.5) * 18 : 0;
    const birdX = lerp(-500, 1600, ramp(f, cDanger - 30, cIts - 6));
    return (
      <AbsoluteFill>
        <HudFrame f={f} red={sp > 0 && sp < 12 ? 1 - sp / 12 : 0} zoom={1} cx={540 + shake}>
          <path d="M40,1180 H1040" stroke={HC.dim} strokeWidth={4} />
          {/* puddle obstacle */}
          <ellipse cx={850} cy={1185} rx={220} ry={26} fill={HC.cy} fillOpacity={0.15} stroke={HC.cy} strokeWidth={3} />
          <HT x={850} y={1260} s={26} a="middle" c={HC.cy}>PUDDLE = LAKE</HT>
          {sp <= 0 ? <HoloDrop x={420} y={lerp(-150, 1080, fall * fall)} r={110} wob={0.12 * Math.sin(f * 0.8)} /> : null}
          {crown > 0 ? (
            <g>
              {Array.from({ length: 9 }, (_, i) => {
                const a = Math.PI + (i / 8) * Math.PI;
                const L = 60 + crown * 230;
                const x = 420 + Math.cos(a) * L * 1.1, y = 1180 + Math.sin(a) * L * 0.9;
                return <g key={i}><path d={`M420,1180 Q${(420 + x) / 2},${y - 40} ${x},${y}`} fill="none" stroke={HC.cy} strokeWidth={5} opacity={crown} /><circle cx={x} cy={y - 10} r={14 * crown} fill={HC.cy} fillOpacity={0.4} stroke={HC.cy} strokeWidth={3} /></g>;
              })}
              {[0, 1, 2].map((i) => <ellipse key={i} cx={420} cy={1182} rx={(sp * 9 + i * 60) % 420} ry={((sp * 9 + i * 60) % 420) * 0.12} fill="none" stroke={HC.cy} strokeWidth={3} opacity={0.6} />)}
            </g>
          ) : null}
          <Leo x={sp > 0 ? 150 - Math.min(sp, 20) * 2 : 160} y={1180} s={0.6} mode="holo" c={HC.white} face={sp > 0 ? "scared" : "shock"} armL={sp > 0 ? 150 : 30} armR={sp > 0 ? 150 : 30} />
          <HudPanel x={600} y={430} w={420} h={170} title="RAINDROP IMPACT" c={HC.red}>
            <HT x={630} y={520} s={34} c={HC.or}>MASS ≈ 30 mg</HT>
            <HT x={630} y={570} s={34} c={HC.red}>≈ 1/10 OF YOU</HT>
          </HudPanel>
          <HT x={540} y={1110} s={30} a="middle" c={HC.or} op={ramp(f, cDanger, cDanger + 6)}>⚠ SERIOUS DANGER  (NOT ALWAYS DEADLY)</HT>
        </HudFrame>
        {/* bird shadow overhead (outside the glow) */}
        <AbsoluteFill>
          <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
            <g opacity={0.55}><BirdShadow x={birdX} y={820} s={2.6} flap={Math.sin(f * 0.35)} /></g>
            {title}
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // "huge": Leo yells up at a giant wobbling droplet hanging from a leaf tip
  const talking = f >= cIts && f < lineEnd;
  const wob = 0.06 * Math.sin(f * 0.5);
  const zIn = lerp(1, 1.12, ramp(f, cIts, dur));
  return (
    <AbsoluteFill>
      <HudFrame f={f} zoom={zIn} cy={900}>
        <path d="M80,420 Q500,360 1000,470" stroke={HC.green} strokeWidth={8} fill="none" />
        <path d="M600,420 Q620,470 600,520" stroke={HC.cy} strokeWidth={4} fill="none" />
        <HoloDrop x={600} y={740} r={250} wob={wob} />
        <path d="M60,1200 H1020" stroke={HC.dim} strokeWidth={4} />
        <Leo x={560} y={1200} s={0.95} mode="holo" c={HC.white} face={talking ? "talk" : "scared"} talk={talking} t={f} armL={150 + Math.sin(f * 0.5) * 10} armR={150 - Math.sin(f * 0.5) * 10} />
        <HudPanel x={70} y={1010} w={330} h={130} title="DROPLET" c={HC.or}>
          <HT x={100} y={1100} s={40} mono c={HC.or}>Ø {(5 + Math.sin(f * 0.2) * 0.1).toFixed(1)} mm</HT>
        </HudPanel>
        <HT x={840} y={1080} s={30} a="middle" c={HC.cy}>YOU: 15 mm</HT>
      </HudFrame>
      <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}>{title}</svg></AbsoluteFill>
      {f > dur - 10 ? <AbsoluteFill style={{ background: "#fff", opacity: (f - (dur - 10)) / 10 * 0.8 }} /> : null}
    </AbsoluteFill>
  );
};

const Trapped: React.FC<{ f: number; age: number; cTrap: number }> = ({ f, age, cTrap }) => {
  const stuck = ramp(f, cTrap - 4, cTrap + 6);
  const tug = Math.sin(f * 0.5) * 6 * stuck;
  return (
    <HudFrame f={f} zoom={lerp(1.1, 1.2, ramp(age, 0, 60))} cy={900}>
      <path d="M60,1180 H1020" stroke={HC.dim} strokeWidth={4} />
      <HoloDrop x={620} y={1180 - 210} r={210} wob={0.04 * Math.sin(f * 0.3)} />
      {/* Leo's arm caught in the droplet, pulling back */}
      <Leo x={360 - tug} y={1180} s={0.95} mode="holo" c={HC.white} face={stuck > 0.5 ? "scared" : "shock"} armR={70} armL={30 + tug} lean={-8 * stuck} />
      <HudPanel x={80} y={420} w={480} h={180} title="WATER DROPLET" c={stuck > 0.5 ? HC.red : HC.cy}>
        <HT x={110} y={520} s={40} c={HC.white}>ADHESION: HIGH</HT>
        <HT x={110} y={575} s={40} c={stuck > 0.5 ? HC.red : HC.cy}>{stuck > 0.5 ? "STATUS: TRAPPED" : "STATUS: …"}</HT>
      </HudPanel>
    </HudFrame>
  );
};
