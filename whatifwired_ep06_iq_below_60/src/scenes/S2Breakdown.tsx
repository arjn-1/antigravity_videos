import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Book, Card, PU, PopLine, clamp, edge, hash, mixColor, noise, springish } from "../popup/kit";
import { AlertSign, CAST, Car, Person, PowerPlant, Stars, TrafficLight, Train, WorldMap } from "../popup/shapes";
import { wcue } from "../timing";

const io = { ...clamp, easing: Easing.inOut(Easing.sin) };
const WARN = "#f5a623";

// an icon for one essential system, drawn inside a control-room panel
const SysIcon: React.FC<{ kind: "transport" | "power" | "health" | "comms"; col: string }> = ({ kind, col }) => {
  if (kind === "transport") return (
    <g>
      <rect x={-60} y={-50} width={120} height={80} rx={16} fill={col} />
      <rect x={-44} y={-36} width={36} height={28} rx={4} fill="#0b1626" /><rect x={8} y={-36} width={36} height={28} rx={4} fill="#0b1626" />
      <circle cx={-34} cy={40} r={12} fill={col} /><circle cx={34} cy={40} r={12} fill={col} />
    </g>
  );
  if (kind === "power") return <path d="M14,-70 L-40,10 H-4 L-18,70 L42,-14 H6 Z" fill={col} />;
  if (kind === "health") return <path d="M-18,-60 h36 v42 h42 v36 h-42 v42 h-36 v-42 h-42 v-36 h42 Z" fill={col} />;
  return (
    <g>
      <path d="M0,-20 L-36,70 M0,-20 L36,70 M-22,30 H22" stroke={col} strokeWidth={10} strokeLinecap="round" />
      {[24, 46].map((r) => <path key={r} d={`M${-r},${-20 - r * 0.6} A${r},${r} 0 0 1 ${r},${-20 - r * 0.6}`} fill="none" stroke={col} strokeWidth={8} strokeLinecap="round" />)}
      <circle cx={0} cy={-20} r={10} fill={col} />
    </g>
  );
};

export const S2Breakdown: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c = (l: number, w: number) => wcue(l, w, "S2");
  const cWould = c(2, 2), cHarder = c(2, 4), cOperate = c(2, 6);
  const cTransport = c(3, 0), cElec = c(3, 1), cHealth = c(3, 2), cComms = c(3, 4), cSerious = c(3, 7), cDisrupt = c(3, 8);
  const roomAt = cTransport - 4;
  const mapAt = cSerious - 6;

  const titles = (
    <>
      <PopLine f={f} inAt={cHarder - 4} outAt={mapAt - 9} y={250} size={88} fill={PU.card} edgeColor={PU.ink} text="MODERN LIFE BECOMES" tilt={-2} />
      <PopLine f={f} inAt={cHarder + 2} outAt={mapAt - 8} y={400} size={104} fill={WARN} text="HARDER TO MANAGE!" tilt={2} />
    </>
  );

  // ---- part A: the paper city at dusk; signals fail, the train halts, the plant dims ----
  if (f < roomAt) {
    const open = Math.min(springish(f + 6, 150, 14), 1 - interpolate(f, [roomAt - 7, roomAt], [0, 1], clamp));
    const fault = f >= cWould + 6;
    const carsRun = 1 - interpolate(f, [cWould + 6, cHarder + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
    const carX = (i: number) => {
      // cars travel while the signals work, then brake to a stop
      const run = Math.min(f, cWould + 6) + Math.max(0, f - cWould - 6) * carsRun * 0.5;
      return ((i * 360 + run * (i % 2 ? -7 : 7)) % 1400 + 1400) % 1400 - 160;
    };
    const tx = interpolate(f, [0, cHarder + 4], [-900, 110], { ...clamp, easing: Easing.out(Easing.cubic) });
    const board = springish(f - cOperate + 4, 200, 12);
    const power = interpolate(f, [cHarder, cOperate + 6], [1, 0.25], clamp) * (f > cHarder && hash(Math.floor(f / 3)) < 0.25 ? 0.4 : 1);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #3a3f6a 0%, #0d1222 80%)" }}>
        <Book open={open} zoom={interpolate(f, [0, roomAt], [1.08, 1.18], io)} y={-120} top={330} backFill="#2a2f55" floorFill="#3a3f48"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#2f3560" />
            <rect x={0} y={560} width={1080} height={540} fill="#e07a4a" opacity={0.35} />
            <Stars n={30} t={f} w={1080} h={500} />
            <circle cx={860} cy={300} r={70} fill="#f2c26b" opacity={0.85} />
            <PowerPlant x={300} y={760} s={0.9} power={power} t={f} />
          </g>}>
          {/* skyline of paper buildings */}
          <Card z={70} rise={springish(f + 4)}>
            {[[40, 150, 420, "#4a5878"], [200, 140, 300, "#5a6890"], [700, 150, 380, "#4a5878"], [860, 180, 460, "#3e4a6a"]].map(([x, w, h, col], i) => (
              <g key={i}>
                <rect x={x as number} y={860 - (h as number)} width={w as number} height={h as number} fill={col as string} {...edge} />
                {Array.from({ length: 8 }, (_, k) => (
                  <rect key={k} x={(x as number) + 24 + (k % 2) * ((w as number) - 80)} y={860 - (h as number) + 30 + Math.floor(k / 2) * 70} width={32} height={40} rx={4}
                    fill={hash(i * 9 + k) < 0.3 + 0.6 * power ? "#ffe39a" : "#2a3048"} stroke={PU.card} strokeWidth={4} />
                ))}
              </g>
            ))}
          </Card>
          {/* the station with a train arriving and halting */}
          <Card z={120} rise={springish(f + 2)}>
            <rect x={0} y={860} width={1080} height={18} fill="#6b4a2e" />
            <rect x={600} y={760} width={420} height={100} fill="#8a96a2" {...edge} strokeWidth={8} />
            <path d="M580,760 H1040 L1000,720 H620 Z" fill={PU.red} {...edge} strokeWidth={8} />
            <g transform={`translate(${tx} 0)`}><Train x={0} y={860} s={0.62} cars={2} /></g>
            {board > 0.02 ? (
              <g transform={`translate(810 640) scale(${board})`}>
                <rect x={-150} y={-46} width={300} height={92} rx={12} fill={WARN} {...edge} strokeWidth={8} />
                <text y={18} textAnchor="middle" fontFamily="Lilita One" fontSize={54} fill={PU.ink}>DELAYED</text>
              </g>
            ) : null}
          </Card>
          {/* the road: traffic lights and cars */}
          <Card z={200} rise={springish(f)}>
            <rect x={0} y={960} width={1080} height={140} fill="#3a3f48" />
            {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 130} y={1024} width={70} height={10} fill="#e8e0c8" />)}
            {[0, 1, 2, 3].map((i) => <Car key={i} x={carX(i)} y={i % 2 ? 1060 : 1006} s={0.7} color={[PU.red, "#3f8ec9", PU.yellow, PU.leaf][i]} flip={i % 2 === 1} />)}
            <TrafficLight x={150} y={720} s={0.95} state={fault ? "fault" : "green"} t={f} />
            <TrafficLight x={940} y={720} s={0.95} state={fault ? "fault" : "red"} t={f + 3} />
            {fault ? <AlertSign x={150} y={440} s={0.8 * springish(f - cWould - 6, 220, 12)} mark="!" /> : null}
            {fault ? <AlertSign x={940} y={440} s={0.8 * springish(f - cWould - 10, 220, 12)} mark="?" /> : null}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part B: the control room; four essential systems flash warnings; the manual is a maze ----
  if (f < mapAt) {
    const g = f - roomAt;
    const open = Math.min(springish(g, 150, 14), 1 - interpolate(f, [mapAt - 7, mapAt], [0, 1], clamp));
    const panels: { kind: "transport" | "power" | "health" | "comms"; at: number; label: string }[] = [
      { kind: "transport", at: cTransport, label: "TRANSPORT" },
      { kind: "power", at: cElec, label: "ELECTRICITY" },
      { kind: "health", at: cHealth, label: "HEALTHCARE" },
      { kind: "comms", at: cComms, label: "COMMS" },
    ];
    const sheet = springish(g - 6, 170, 13);
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2a3448 0%, #0a0e18 80%)" }}>
        <Book open={open} zoom={interpolate(g, [0, mapAt - roomAt], [1.12, 1.2], io)} y={-70} top={330} backFill="#1c2433" floorFill="#2e3644"
          back={<g>
            <rect x={0} y={0} width={1080} height={1100} fill="#1f2838" />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={70 + (i % 6) * 160} y={130 + Math.floor(i / 6) * 40} width={120} height={20} rx={4} fill={hash(i + Math.floor(f / 4)) < 0.5 ? "#e2532e" : "#3a4656"} />)}
          </g>}>
          {/* the wall of four system panels */}
          <Card z={80} rise={springish(g + 2)}>
            {panels.map((p, i) => {
              const x = 170 + i * 247, y = 420;
              const k = springish(f - p.at + 3, 220, 12);
              const warn = f > p.at + 10;
              const blink = warn && Math.floor((f + i * 3) / 5) % 2 === 0;
              const col = warn ? (blink ? PU.red : WARN) : PU.cyan;
              return (
                <g key={i}>
                  <rect x={x - 110} y={y - 150} width={220} height={290} rx={16} fill="#2a2f38" {...edge} strokeWidth={10} />
                  <rect x={x - 94} y={y - 134} width={188} height={210} rx={8} fill={warn ? mixColor("#2a0e0e", "#4a1a10", blink ? 1 : 0) : "#071a24"} />
                  <g transform={`translate(${x} ${y - 30}) scale(${0.85 * k})`}><SysIcon kind={p.kind} col={col} /></g>
                  {warn ? <AlertSign x={x + 70} y={y - 110} s={0.45} mark={i % 2 ? "?" : "!"} color={blink ? PU.red : WARN} /> : null}
                  <text x={x} y={y + 112} textAnchor="middle" fontFamily="Lilita One" fontSize={p.label.length > 9 ? 28 : 34} fill={k > 0.5 ? PU.card : "#55606a"}>{p.label}</text>
                </g>
              );
            })}
          </Card>
          {/* console desk with blinking buttons */}
          <Card z={150} rise={springish(g)}>
            <path d="M40,840 L1040,840 L1000,760 H80 Z" fill="#4a5462" {...edge} />
            <rect x={40} y={840} width={1000} height={70} fill="#3a4250" {...edge} />
            {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={130 + i * 55} cy={800} r={12} fill={hash(i * 3 + Math.floor(f / 6)) < 0.4 ? PU.red : hash(i) < 0.5 ? WARN : "#3ccf6b"} stroke={PU.card} strokeWidth={3} />)}
          </Card>
          {/* workers studying a very complicated instruction sheet */}
          <Card z={230} rise={springish(g - 4)}>
            {[0, 1, 2].map((i) => {
              const p = CAST[[1, 3, 6][i]];
              return <Person key={i} x={250 + i * 290} y={1090} s={0.6} {...p} pose={i === 1 ? { aL: 60, aR: 60 } : { aL: 20, aR: i === 0 ? 70 : 20 }} smile={0} />;
            })}
            <g transform={`translate(540 930) scale(${sheet}) rotate(-3)`}>
              <rect x={-170} y={-120} width={340} height={200} rx={8} fill="#f6f0e0" {...edge} strokeWidth={8} />
              <text y={-82} textAnchor="middle" fontFamily="Lilita One" fontSize={28} fill={PU.ink}>MANUAL  v.12</text>
              {/* a tangled flow diagram with tiny unreadable steps */}
              {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-150 + (i % 3) * 105} y={-60 + Math.floor(i / 3) * 44} width={70} height={26} rx={4} fill="#dfe6ee" stroke="#5a6a7a" strokeWidth={3} />)}
              <path d="M-115,-47 C40,-10 -120,20 60,40 C140,60 -60,-40 95,-47 M-10,-47 C-80,30 120,0 -115,40" fill="none" stroke={PU.red} strokeWidth={3} />
            </g>
            {[0, 1, 2].map((i) => {
              const k = springish(g - 14 - i * 6, 220, 12);
              return k > 0.02 ? (
                <g key={i} transform={`translate(${250 + i * 290} ${560 - Math.sin(f * 0.15 + i) * 8}) scale(${k})`}>
                  <circle r={38} fill={PU.card} stroke={PU.ink} strokeWidth={5} />
                  <text y={20} textAnchor="middle" fontFamily="Lilita One" fontSize={58} fill={PU.ink}>?</text>
                </g>
              ) : null;
            })}
          </Card>
        </Book>
        {titles}
      </AbsoluteFill>
    );
  }

  // ---- part C: the world map; systems flash red across every continent ----
  const g = f - mapAt;
  const open = Math.min(springish(g, 150, 14), interpolate(f, [dur - 7, dur], [1, 0], clamp));
  const alarm = interpolate(f, [cDisrupt - 4, cDisrupt + 10], [0, 1], clamp);
  const sh = f >= cDisrupt && f < cDisrupt + 12 ? (noise(f * 0.9, 4) - 0.5) * 18 * (1 - (f - cDisrupt) / 12) : 0;
  const DOTS = [[190, 330], [260, 600], [520, 300], [540, 560], [800, 340], [880, 640], [680, 420], [360, 450], [950, 260], [140, 470]];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${mixColor("#1f3550", "#4a1a14", alarm)} 0%, #0a0e18 80%)`, transform: `translate(${sh}px, ${sh * 0.5}px)` }}>
      <Book open={open} zoom={interpolate(g, [0, dur - mapAt], [1.08, 1.18], io)} y={-60} top={150} backFill="#14223a" floorFill="#2a3448"
        back={<rect x={0} y={0} width={1080} height={1100} fill="#14223a" />}>
        <Card z={60} rise={springish(g + 2)}>
          <WorldMap x={0} y={-40} s={1} colors={["#6b7f6a", "#7a7f6a", "#6b7a80", "#7a6f66", "#6f6a80", "#6a7f7a"]} t={f} />
          {DOTS.map(([x, y], i) => {
            const on = f > cSerious - 4 + i * 2;
            const blink = Math.floor((f + i * 2) / 4) % 2 === 0;
            const col = i % 3 === 0 ? WARN : PU.red;
            return on ? (
              <g key={i} transform={`translate(${x} ${y - 40})`}>
                <circle r={46 + 10 * Math.sin(f * 0.4 + i)} fill={col} opacity={0.25 * (0.5 + alarm)} />
                <circle r={20} fill={blink ? col : mixColor(col, "#000000", 0.5)} stroke={PU.card} strokeWidth={5} />
              </g>
            ) : null;
          })}
        </Card>
        <Card z={200} rise={springish(g - 6)}>
          {[0, 1, 2, 3].map((i) => {
            const kinds: ("transport" | "power" | "health" | "comms")[] = ["transport", "power", "health", "comms"];
            const k = springish(g - 8 - i * 4, 220, 12);
            const x = 210 + i * 220;
            return (
              <g key={i} transform={`translate(${x} 960) scale(${k})`}>
                <circle r={80} fill="#2a2f38" stroke={PU.card} strokeWidth={10} />
                <g transform="scale(0.7)"><SysIcon kind={kinds[i]} col={Math.floor((f + i * 3) / 5) % 2 ? PU.red : WARN} /></g>
              </g>
            );
          })}
        </Card>
      </Book>
    </AbsoluteFill>
  );
};
