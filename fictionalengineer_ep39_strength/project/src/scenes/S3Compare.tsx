// S3 HOW STRONG IS 1,000 TIMES STRONGER? — Style 22 Stick figure: an ordinary figure strains to lift a dumbbell; a second
// figure lifts a whole bus overhead without effort. Then Style 58 Brick toy (the repo's CPU brick renderer): a brick
// minifigure crouches, grips a brick car and raises it above the miniature road.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ramp } from "../styles/ep39/kit";
import { SK, Stick, clamp, lerp, sm } from "../styles/ep39/strength";
import { GlassCanvas } from "../styles/ep39/3d/GlassCanvas";
import { drawBricks } from "../styles/ep39/3d/bricks";

const W = 1080, H = 1920;
const Bus: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-170} width={600} height={190} rx={26} fill={SK.white} stroke={SK.ink} strokeWidth={10} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-270 + i * 90} y={-150} width={70} height={66} rx={8} fill="#cfe4f2" stroke={SK.ink} strokeWidth={6} />)}
    <rect x={-300} y={-60} width={600} height={22} fill={SK.amber} />
    {[-190, 190].map((wx) => <g key={wx}><circle cx={wx} cy={22} r={44} fill={SK.ink} /><circle cx={wx} cy={22} r={18} fill={SK.white} /></g>)}
  </g>
);
const Dumbbell: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-80} y={-8} width={160} height={16} rx={8} fill={SK.ink} /><rect x={-110} y={-44} width={40} height={88} rx={10} fill={SK.ink} /><rect x={70} y={-44} width={40} height={88} rx={10} fill={SK.ink} /></g>
);

export const S3Compare: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const B1 = 158;
  // stick figures: two panels stacked (top normal, bottom 1000×)
  const strain = 1;
  const dbY = 0 - 20 * Math.max(0, Math.sin(f * 0.15)); // barely lifts
  const busUp = sm(ramp(f, 60, 100));
  // bricks
  const b = f - B1;
  const squat = b < 30 ? sm(ramp(b, 0, 26)) : 1 - sm(ramp(b, 30, 70));
  const lift = sm(ramp(b, 36, 110));
  const armUp = sm(ramp(b, 30, 110));
  const shake = b > 30 && b < 60 ? Math.sin(b * 2.1) * 4 : 0;
  return (
    <AbsoluteFill style={{ background: SK.wall }}>
      {f < B1 ? (
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <defs><radialGradient id="s3-lamp" cx="0.5" cy="0" r="0.9"><stop offset="0" stopColor={SK.wallLit} /><stop offset="1" stopColor={SK.wall} /></radialGradient></defs>
          <rect width={W} height={H} fill="url(#s3-lamp)" />
          {/* top: normal */}
          <rect y={0} width={W} height={940} fill={SK.wall} opacity={0.35} />
          <text x={540} y={150} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={58} fill={SK.white} letterSpacing={4}>NORMAL STRENGTH</text>
          <rect y={860} width={W} height={80} fill={SK.floor} />
          <Stick x={540} floor={860} s={0.72} f={f} hl={{ x: 470, y: 860 - 330 + dbY }} hr={{ x: 610, y: 860 - 330 + dbY }} squat={0.6} strain={strain} shirt={SK.shirt} />
          <Dumbbell x={540} y={860 - 330 * 0.72 + dbY * 0.72} />
          <text x={540} y={930} textAnchor="middle" fontFamily="Anton" fontSize={80} fill={SK.amber} opacity={sm(ramp(f, 40, 56))}>VS</text>
          {/* bottom: 1000× */}
          <g opacity={sm(ramp(f, 46, 62))}>
            <text x={540} y={1870} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={58} fill={SK.amber} letterSpacing={4}>1,000× STRONGER</text>
            <rect y={1760} width={W} height={160} fill={SK.floor} />
            <Bus x={540} y={lerp(1700, 1030, busUp)} s={0.85} />
            <Stick x={540} floor={1760} s={0.72} f={f} hl={{ x: lerp(440, 440, busUp), y: lerp(1760 - 330, 1760 - 1000, busUp) }} hr={{ x: lerp(640, 640, busUp), y: lerp(1760 - 330, 1760 - 1000, busUp) }} squat={0.2} glad={busUp} shirt="#2f6fb0" />
          </g>
        </svg>
      ) : (
        <>
          <GlassCanvas f={f} ss={0.6} paint={(ctx, t) => drawBricks({ lift, squat, armUp, yaw: lerp(-30, -14, sm(ramp(b, 0, 196))), elev: lerp(12, 20, sm(ramp(b, 0, 196))), dist: lerp(1900, 1550, sm(ramp(b, 0, 196))), shake, }, t, ctx)} />
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
            <g opacity={sm(ramp(b, 40, 54))}>
              <rect x={190} y={190} width={700} height={110} rx={20} fill="#111" opacity={0.75} />
              <text x={540} y={268} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill="#f7c61a">CAR ≈ 1,500 kg</text>
            </g>
            <g opacity={sm(ramp(b, 100, 114))}>
              <rect x={240} y={320} width={600} height={90} rx={18} fill="#111" opacity={0.75} />
              <text x={540} y={382} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={42} fill="#ffffff">FEELS LIKE 1.5 kg</text>
            </g>
            <rect width={W} height={H} fill="#fff" opacity={ramp(f, dur - 6, dur) * 0.6} />
          </svg>
        </>
      )}
    </AbsoluteFill>
  );
};
