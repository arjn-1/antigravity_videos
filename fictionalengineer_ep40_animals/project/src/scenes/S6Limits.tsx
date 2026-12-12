// S6 LIMITS — human again, on a cliff with Nina. A four-panel documentary montage of what each body can't do, each with
// its label and an energy / air gauge running down; back to the two of them.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CelFace } from "../components/cel";
import { Title } from "../components/ui";
import { Body } from "../styles/ep40/mat";
import { CreatureCanvas } from "../styles/ep40/creature/CreatureCanvas";
import { LIGHTS, Shot, cheetah, dolphin, eagle, octopus, still, placeAt, xform } from "../styles/ep40/creature/creature";
import { Cliff, Clouds, Ranges, Sky, Vignette, clamp, hash, lerp, ramp, sm } from "../styles/ep40/creature/env";

const W = 1080, H = 1920;
const M0 = 96, M1 = 282;
const PAN = [
  { x: 24, y: 300, t: "CHEETAH — SPEED", g: "ENERGY", c: "#ffb84a", a: 100, bg: ["#e9d6a6", "#b89058"] },
  { x: 548, y: 300, t: "DOLPHIN — UNDERWATER LIFE", g: "AIR", c: "#5ad8ff", a: 148, bg: ["#2a8ab0", "#06304a"] },
  { x: 24, y: 990, t: "EAGLE — FLIGHT", g: "BREATH", c: "#ff6a5a", a: 184, bg: ["#9cc6e0", "#2a6a8a"] },
  { x: 548, y: 990, t: "OCTOPUS — CAMOUFLAGE", g: "ENERGY", c: "#9cff8a", a: 226, bg: ["#8a8266", "#4a4636"] },
];
const PW = 508, PH = 640;
const Cliffside: React.FC<{ f: number; talk: number; id: string }> = ({ f, talk, id }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    <Sky id={`${id}s`} stops={[[0, "#4d7fb4"], [0.5, "#bcd6e6"], [0.62, "#e6eef0"]]} sun={{ x: 880, y: 520, r: 36, c: "#fffbe8", glow: "#fff2cc", k: 0.6 }} />
    <Clouds f={f} y={560} c="#ffffff" op={0.5} />
    <Ranges id={`${id}r`} pan={f * 0.5} layers={[
      { y: 1160, amp: 360, scale: 240, c: "#8ea2b8", sharp: 0.6, seed: 61, par: 0.2 },
      { y: 1260, amp: 260, scale: 190, c: "#64788c", sharp: 0.5, seed: 63, par: 0.4, rim: "#e6eef6" },
      { y: 1420, amp: 180, scale: 160, c: "#3e4e5a", seed: 65, par: 0.7 },
    ]} />
    <Cliff x0={-80} x1={980} y={1500} c="#4a4036" light="#a89880" dark="#1e1a16" seed={12} />
    <Body who="nina" f={f} x={330} y={1506} s={0.62} id={`${id}n`} expr={talk > 0.5 ? "curious" : "neutral"} look={[0.7, -0.1]} faceTurn={0.5} pose={{ la: 12, ra: 16 }} />
    <Body who="alex" f={f} x={700} y={1506} s={0.66} id={`${id}a`} expr={f > 300 ? "determined" : "exhausted"} look={[-0.6, 0]} faceTurn={-0.4} pose={{ la: 14, ra: 10 }} sweat={f < 120 ? 1 : 0} />
  </svg>
);
export const S6Limits: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  if (f < M0 || f >= M1) {
    const back = f >= M1;
    const lf = back ? f - M1 : f;
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <Cliffside f={f} talk={back ? 1 : 0} id={back ? "s6b" : "s6a"} />
        {back ? (
          <svg width={W} height={H} style={{ position: "absolute" }}>
            {PAN.map((p, i) => {
              const k = sm(ramp(lf, 10 + i * 8, 24 + i * 8));
              return (
                <g key={i} opacity={k} transform={`translate(${i % 2 ? 560 : 40} ${300 + Math.floor(i / 2) * 110 + (1 - k) * 30})`}>
                  <rect width={480} height={84} rx={42} fill="#0b1220" opacity={0.78} />
                  <circle cx={42} cy={42} r={12} fill={p.c} />
                  <text x={66} y={53} fontFamily="Montserrat" fontWeight={900} fontSize={25} fill="#fff">{p.t}</text>
                </g>
              );
            })}
            <g opacity={sm(ramp(lf, 70, 90))} transform="translate(540 680)">
              <text textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#fff" stroke="#02040a" strokeWidth={7} paintOrder="stroke">EVERY GIFT COMES</text>
              <text y={56} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#ffd23f" stroke="#02040a" strokeWidth={7} paintOrder="stroke">WITH ITS LIMITS</text>
            </g>
            <Vignette k={0.4} id="s6bv" />
          </svg>
        ) : (
          <>
            <svg width={W} height={H} style={{ position: "absolute" }}><Vignette k={0.4} id="s6av" /></svg>
            <Title lines={[["EVERY ANIMAL", "#ffffff"], ["HAS LIMITS", "#ff8a5a"]]} k={sm(ramp(f, 14, 28))} y={300} size={80} />
          </>
        )}
      </AbsoluteFill>
    );
  }
  // ---------- montage ----------
  const lf = f - M0;
  const shots: { shot: Shot; i: number }[] = [];
  const cx = (i: number) => PAN[i].x + PW / 2 - 540, cy = (i: number) => PAN[i].y + PH / 2 - 960 + 40;
  // cheetah: slowing to a stop and panting
  const cs = 1 - sm(ramp(f, PAN[0].a, PAN[0].a + 50));
  shots.push({ i: 0, shot: { m: still(xform(cheetah({ ph: f * (0.15 + cs * 0.3), run: cs * 0.8, headUp: -0.3 }), 1)), cam: { target: [0, 50, 0], elev: 4, yaw: 20, dist: 1400, scale: 2.1, shiftX: cx(0), shiftY: cy(0) + 40 }, light: LIGHTS.savanna } });
  // dolphin: rising for air
  const dr = sm(ramp(f, PAN[1].a, PAN[1].a + 60));
  shots.push({ i: 1, shot: { m: still(dolphin({ ph: f * 0.3, pitch: lerp(0, 40, dr) })), place: placeAt(0, dr * 60, 0), cam: { target: [0, 70, 0], elev: 4, yaw: 10, dist: 1400, scale: 2.0, shiftX: cx(1), shiftY: cy(1) }, light: LIGHTS.sea } });
  // eagle: over the water it can't enter
  shots.push({ i: 2, shot: { m: still(xform(eagle({ flap: f * 0.4, glide: 0.2, pitch: 6 }), 1.1)), cam: { target: [0, 110, 0], elev: 12, yaw: 25, dist: 1400, scale: 2.0, shiftX: cx(2), shiftY: cy(2) - 60 }, light: LIGHTS.day } });
  // octopus: in its rock pool
  shots.push({ i: 3, shot: { m: still(octopus({ ph: f * 0.1, spread: 0.8, mantleTilt: 30 })), cam: { target: [0, 20, 0], elev: 40, yaw: 0, dist: 1400, scale: 2.4, shiftX: cx(3), shiftY: cy(3) }, light: LIGHTS.pool, camo: 0.5 + 0.5 * Math.sin(f * 0.05), camoCol: [0.5, 0.46, 0.38] } });
  return (
    <AbsoluteFill style={{ background: "#05070c" }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <defs>{PAN.map((p, i) => <linearGradient key={i} id={`s6g${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.bg[0]} /><stop offset="1" stopColor={p.bg[1]} /></linearGradient>)}</defs>
        <text x={540} y={230} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill="#fff">EVERY BODY HAS LIMITS</text>
        {PAN.map((p, i) => {
          const k = sm(ramp(lf, i * 6, i * 6 + 14));
          return (
            <g key={i} opacity={k}>
              <rect x={p.x} y={p.y} width={PW} height={PH} rx={22} fill={`url(#s6g${i})`} />
              {i === 1 ? <rect x={p.x} y={p.y} width={PW} height={70} rx={22} fill="#bfe8f6" opacity={0.6} /> : null}
              {i === 2 ? <path d={`M${p.x},${p.y + 470} ${Array.from({ length: 14 }, (_, q) => `L${p.x + q * 39},${p.y + 470 + Math.sin(q + f * 0.2) * 6}`).join(" ")} L${p.x + PW},${p.y + PH} L${p.x},${p.y + PH} Z`} fill="#1d5f80" /> : null}
              {i === 0 ? <rect x={p.x} y={p.y + 380} width={PW} height={PH - 380} fill="#c8a462" /> : null}
            </g>
          );
        })}
      </svg>
      {shots.map(({ shot, i }) => (
        <div key={i} style={{ position: "absolute", inset: 0, clipPath: `inset(${PAN[i].y}px ${W - PAN[i].x - PW}px ${H - PAN[i].y - PH}px ${PAN[i].x}px round 22px)`, opacity: sm(ramp(lf, i * 6, i * 6 + 14)) }}>
          <CreatureCanvas shot={shot} ss={0.5} k={`p${i}`} />
        </div>
      ))}
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {PAN.map((p, i) => {
          const g = 1 - sm(ramp(f, p.a, p.a + 70)) * 0.88;
          const on = sm(ramp(f, p.a - 6, p.a + 6));
          return (
            <g key={i}>
              <rect x={p.x} y={p.y} width={PW} height={PH} rx={22} fill="none" stroke={on > 0.5 ? p.c : "#ffffff"} strokeOpacity={0.4 + on * 0.6} strokeWidth={on > 0.5 ? 6 : 3} />
              <rect x={p.x + 18} y={p.y + 18} width={PW - 36} height={58} rx={12} fill="#05070c" opacity={0.72} />
              <text x={p.x + PW / 2} y={p.y + 58} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={i === 1 ? 25 : 28} fill="#fff">{p.t}</text>
              {/* gauge */}
              <g transform={`translate(${p.x + 24} ${p.y + PH - 70})`}>
                <rect width={PW - 48} height={46} rx={12} fill="#05070c" opacity={0.75} />
                <rect x={8} y={8} width={(PW - 64) * g} height={30} rx={8} fill={g < 0.3 ? "#ff4a3a" : p.c} />
                <text x={(PW - 48) / 2} y={32} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill="#fff" stroke="#000" strokeWidth={4} paintOrder="stroke">{`${p.g} ${Math.round(g * 100)}%`}</text>
              </g>
              {i === 2 && on > 0.5 ? <g transform={`translate(${p.x + PW - 90} ${p.y + 520})`} opacity={on}><circle r={38} fill="#ff4a3a" /><path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g> : null}
              {i === 1 && on > 0.5 ? Array.from({ length: 8 }, (_, q) => <circle key={q} cx={p.x + 260 + hash(q) * 60} cy={p.y + 140 - ((f - p.a) * 2 + q * 18) % 90} r={4 + hash(q * 3) * 5} fill="none" stroke="#e8ffff" strokeWidth={2} />) : null}
            </g>
          );
        })}
        <Vignette k={0.35} id="s6mv" />
      </svg>
    </AbsoluteFill>
  );
};
void CelFace; void clamp;
