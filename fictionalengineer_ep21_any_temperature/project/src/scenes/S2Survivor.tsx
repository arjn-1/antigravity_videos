// S2 — THE ULTIMATE SURVIVOR (0:09–0:22). Montage: blizzard (−45 °C) → desert walk (+55 °C, no sweat) →
// snowflakes resting on his cheek, no frostbite → standing on a rock ledge at a safe distance from a lava
// field (+120 °C air near the flows; he never touches lava) → thermal-camera sweep: core steady at 37.0 °C
// → triptych of all three worlds.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClimateDefs, Desert, Snowscape, Snow, Sand, LavaField, HeatHaze, TempGauge, Shield, ThermalOverlay } from "../doc/climate";
import { Person, CAST } from "../doc/people";
import { DocDefs, FilmLook, Chapter, cam, ramp } from "../doc/kit";
import { SANS, MONO } from "../doc/palette";
import { ease, eio, eout, lerp, rng, clamp } from "../kit/common";
import { wcue } from "../timing";
import { X23Defs, Flake, Tag } from "../doc/x_s23";

const Man: React.FC<{ x: number; y: number; h: number; f: number; walk?: number; facing?: number; aL?: number; aR?: number }> = ({ x, y, h, f, walk, facing = 0, aL, aR }) => (
  <Person {...CAST.thermo} x={x} y={y} h={h} walk={walk} t={f} facing={facing} aL={aL} aR={aR} mood="neutral" />
);

export const S2Survivor: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cNo2 = wcue(2, 5, "S2");          // "No more heatstroke"
  const cYour = wcue(3, 0, "S2");          // "Your body…"
  const cPerf = wcue(3, 4, "S2");          // "perfectly functional"
  const cEven = wcue(3, 6, "S2");          // "even when the environment…"
  const tB = cNo2 - 4, tC = Math.min(cYour - 44, 100), tD = cPerf - 22, tE = cEven - 4, tF = Math.max(wcue(3, 11, "S2") + 34, 300);

  let shot: React.ReactNode = null;
  let gauge: React.ReactNode = null;
  if (f < tB) {
    // A — blizzard, −45 °C
    const t = f / tB;
    shot = (
      <g>
        <g transform={cam(lerp(1.05, 1.16, t), 540, 1180)}>
          <Snowscape f={f} />
          <Snow f={f + 40} storm={1} n={120} op={0.5} seed={3} />
          <Shield x={560} y={1720} h={920} f={f} k={0.3} />
          <Man x={560} y={1720} h={920} f={f} facing={-0.3} aL={14} aR={12} />
        </g>
        <Snow f={f} storm={1} n={220} op={0.95} seed={8} />
        <rect width={1080} height={1920} fill="#dfeaf4" opacity={0.12 + 0.08 * Math.sin(f * 0.6)} />
      </g>
    );
    gauge = <TempGauge x={540} y={470} outside={-45} s={0.7} k={eout(ramp(f, 6, 16))} />;
  } else if (f < tC) {
    // B — desert walk, +55 °C, tracking shot
    const l = f - tB, t = l / (tC - tB);
    shot = (
      <g>
        <g transform={cam(1.12, 540 + l * 2.2, 1150)}>
          <Desert f={f} sunY={300} />
          {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={540 + l * 2.2 - 80 - i * 70} cy={1712 + (i % 2) * 14} rx={16} ry={6} fill="#9a6a3a" opacity={0.6 - i * 0.05} />)}
          <Man x={540 + l * 2.2} y={1720} h={880} f={f} walk={f * 0.3} facing={0.5} />
        </g>
        <HeatHaze f={f} y0={1000} y1={1800} op={0.12} />
        <Sand f={f} n={60} op={0.7} />
        <rect width={1080} height={1920} fill="#ff9a3a" opacity={0.08} />
      </g>
    );
    gauge = <g><TempGauge x={540} y={470} outside={55} s={0.7} k={1} /><Tag x={540} y={1680} a="middle" text="NO SWEAT · NO HEATSTROKE" c="#ffb25a" k={eout(ramp(l, 10, 20))} /></g>;
    void t;
  } else if (f < tD) {
    // C — extreme close-up: snowflakes resting on his cheek and shoulder, skin unharmed
    const l = f - tC, t = l / (tD - tC);
    const H = 4300, fy = 760 + H * 0.873; // face centre at y≈760
    const r = rng(21);
    const spots = Array.from({ length: 26 }).map(() => ({ x: 540 + (r() - 0.5) * 560, y: 520 + r() * 900, t0: r() * 40, s: 1.2 + r() * 1.8, rot: r() * 60 }));
    shot = (
      <g>
        <g transform={cam(1.0 + 0.06 * t, 540, 960)}>
          <g transform="translate(540 960) scale(1.8) translate(-540 -960)" opacity={0.75}><Snowscape f={f} /></g>
          <rect width={1080} height={1920} fill="#c8d8e8" opacity={0.35} />
          <Snow f={f} storm={0.7} n={60} op={0.45} seed={12} />
          <Man x={540 + lerp(-20, 20, t)} y={fy} h={H} f={f} facing={-0.35} aL={4} aR={4} />
          {/* flakes landing and staying (no melting, no frost damage) */}
          {spots.map((p, i) => {
            const k = clamp((l - p.t0) / 8);
            if (k <= 0) return null;
            return <Flake key={i} x={p.x + (1 - k) * 60} y={p.y - (1 - k) * 120} s={p.s} rot={p.rot + (1 - k) * 90} op={0.95} />;
          })}
        </g>
        <Snow f={f} storm={0.6} n={40} op={0.9} seed={30} />
        <g transform="translate(0 0)">
          <Tag x={540} y={1680} a="middle" text="SKIN 37.0°C · NO FROSTBITE" c="#7fe8ff" k={eout(ramp(l, 14, 24))} />
        </g>
      </g>
    );
  } else if (f < tE) {
    // D — lava field at a safe distance, +120 °C air
    const l = f - tD, t = l / (tE - tD);
    shot = (
      <g>
        <g transform={cam(lerp(1.0, 1.08, t), 540, lerp(1040, 1000, t))}>
          <LavaField f={f} />
          {/* dark basalt ledge in the foreground — he stands well back from the flows */}
          <path d="M-300,1560 Q200,1500 520,1530 Q800,1550 1400,1500 L1400,2400 L-300,2400 Z" fill="#140c0a" />
          <path d="M-300,1560 Q200,1500 520,1530 Q800,1550 1400,1500" stroke="#ff7a2a" strokeWidth={4} fill="none" opacity={0.55} />
          {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-100 + i * 170},${1600 + (i % 3) * 60} l60,-20 l50,30 Z`} fill="#24160f" />)}
          <Shield x={720} y={1760} h={760} f={f} k={0.45} hot />
          <Man x={720} y={1760} h={760} f={f} facing={-0.6} aL={10} aR={10} />
          {/* orange rim light from the lava */}
          <ellipse cx={720} cy={1420} rx={260} ry={420} fill="#ff6a1a" opacity={0.12} style={{ mixBlendMode: "screen" }} />
        </g>
        <HeatHaze f={f} y0={900} y1={1700} op={0.16} />
      </g>
    );
    gauge = <g><TempGauge x={540} y={470} outside={120} s={0.7} k={1} /><Tag x={540} y={1680} a="middle" text="NEAR THE LAVA · NOT IN IT" c="#ff8a4a" k={eout(ramp(l, 8, 18))} /></g>;
  } else if (f < tF) {
    // E — thermal-camera sweep: the world burns white-hot, his core stays a steady 37 °C
    const l = f - tE, t = l / (tF - tE);
    const scan = eio(ramp(l, 0, 26));
    const z = lerp(1.08, 1.32, eio(t));
    const cy = lerp(1000, 1180, eio(t));
    const sy = lerp(-40, 1960, scan);
    const scene = (
      <g transform={cam(z, 600, cy)}>
        <LavaField f={f} />
        <path d="M-300,1560 Q200,1500 520,1530 Q800,1550 1400,1500 L1400,2400 L-300,2400 Z" fill="#140c0a" />
        <Man x={720} y={1760} h={760} f={f} facing={-0.6} aL={10} aR={10} />
      </g>
    );
    // body position in screen space
    const bx = 540 + (720 - 600) * z, byFeet = 960 + (1760 - cy) * z, bh = 760 * z;
    shot = (
      <g>
        {scene}
        <defs><clipPath id="s2scan"><rect x={-10} y={-10} width={1100} height={sy + 10} /></clipPath></defs>
        <g clipPath="url(#s2scan)">
          <ThermalOverlay k={1} bodyX={-3000} bodyY={byFeet} bodyH={bh} />
          <ellipse cx={bx} cy={byFeet - bh * 0.5} rx={bh * 0.32} ry={bh * 0.6} fill="#ff4a2a" opacity={0.18} />
          <g transform={cam(z, 600, cy)}><Person {...CAST.thermo} x={720} y={1760} h={760} t={f} facing={-0.6} aL={10} aR={10} skin="#fff2a0" hair="#ffb02a" c="#ff5a1a" c2="#d8282a" /></g>
          {Array.from({ length: 40 }).map((_, i) => <rect key={i} x={0} y={i * 48} width={1080} height={2} fill="#fff" opacity={0.04} />)}
        </g>
        <rect x={0} y={sy - 3} width={1080} height={6} fill="#bff4ff" opacity={scan < 1 ? 0.9 : 0} />
        {/* HUD */}
        <g opacity={eout(ramp(l, 22, 32))}>
          <rect x={bx - bh * 0.3} y={byFeet - bh * 1.02} width={bh * 0.6} height={bh * 1.04} fill="none" stroke="#bff4ff" strokeWidth={3} strokeDasharray="30 18" />
          <text x={bx} y={byFeet - bh * 1.06} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill="#bff4ff">CORE 37.0°C · STABLE</text>
          <g transform="translate(980 300)">
            <rect x={-26} y={0} width={36} height={700} fill="url(#s2scale)" />
            {["+1100°", "+500°", "+120°", "+37°", "−45°"].map((s, i) => <text key={s} x={-40} y={20 + i * 168} textAnchor="end" fontFamily={MONO} fontSize={24} fill="#fff">{s}</text>)}
          </g>
          <text x={60} y={300} fontFamily={SANS} fontWeight={800} fontSize={28} letterSpacing={4} fill="#bff4ff">● THERMAL CAM</text>
        </g>
      </g>
    );
  } else {
    // F — triptych: desert / blizzard / lava; the same man, the same 37.0 °C
    const l = f - tF;
    const band = (i: number, node: React.ReactNode, label: string, c: string) => {
      const k = eout(ramp(l, i * 7, i * 7 + 16)), y0 = i * 640;
      const dx = (1 - k) * (i % 2 ? 1100 : -1100);
      return (
        <g key={i} transform={`translate(${dx} 0)`}>
          <defs><clipPath id={`s2b${i}`}><rect x={0} y={y0} width={1080} height={640} /></clipPath></defs>
          <g clipPath={`url(#s2b${i})`}><g transform={`translate(0 ${y0 - 1050 + l * 0.4})`}>{node}</g></g>
          <Tag x={640} y={y0 + 110} text={label} c={c} k={k} />
          <rect x={0} y={y0 + 636} width={1080} height={6} fill="#0a0a0a" />
        </g>
      );
    };
    shot = (
      <g transform={cam(1 + 0.03 * ramp(l, 0, dur - tF), 540, 960)}>
        <rect width={1080} height={1920} fill="#0a0a0a" />
        {band(0, <g><Desert f={f} /><Man x={300} y={1600} h={480} f={f} walk={f * 0.3} facing={0.5} /><Sand f={f} n={40} /></g>, "DESERT  +55°C", "#ffb25a")}
        {band(1, <g><Snowscape f={f} /><Man x={300} y={1600} h={480} f={f} facing={-0.3} /><Snow f={f} storm={1} n={140} /></g>, "BLIZZARD  −45°C", "#7fe8ff")}
        {band(2, <g><LavaField f={f} /><path d="M-300,1500 Q300,1470 1400,1490 L1400,2400 L-300,2400 Z" fill="#140c0a" /><Man x={300} y={1600} h={480} f={f} facing={-0.5} /></g>, "LAVA FIELD  +120°C", "#ff8a4a")}
      </g>
    );
    gauge = (
      <g opacity={eout(ramp(l, 24, 36))} transform="translate(780 960)">
        <rect x={-210} y={-90} width={420} height={180} rx={22} fill="rgba(8,12,20,0.8)" stroke="#9fe8ff" strokeWidth={3} />
        <text x={0} y={-40} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={24} letterSpacing={5} fill="#9fe8ff">BODY · ALL THREE</text>
        <text x={0} y={50} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={80} fill="#fff">37.0°C</text>
      </g>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><DocDefs /><ClimateDefs /><X23Defs />
          <linearGradient id="s2scale" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#ffd02a" /><stop offset="0.55" stopColor="#ff4a2a" /><stop offset="0.8" stopColor="#8a1aa8" /><stop offset="1" stopColor="#1a0a4a" /></linearGradient>
        </defs>
        {shot}
        {gauge}
        <Chapter f={f} t0={4} dur={tC - 10} kicker="ABILITY" title={"THE ULTIMATE\nSURVIVOR"} x={540} y={230} a="middle" />
        <FilmLook f={f} grain={0.05} />
        {[tB, tC, tD, tE, tF].map((c, i) => (f >= c && f < c + 3 ? <rect key={i} width={1080} height={1920} fill="#fff" opacity={0.35 * (1 - (f - c) / 3)} /> : null))}
      </svg>
    </AbsoluteFill>
  );
};
