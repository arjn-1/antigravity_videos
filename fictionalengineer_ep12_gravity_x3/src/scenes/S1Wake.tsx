// S1 — The shocking discovery. Crayon bedroom: the alarm rings, Sam leaps out of bed… and SLAMS back
// onto the mattress. A hologram gravity meter glitches in and climbs 1G → 3G. Sam tries to stand, shouts
// "WHAT?! Why am I so heavy?", then a HUD body scan shows MASS unchanged, gravity ×3.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, INK, Ink, Kid, Oval, Page, Rect, SKINS, Shape, Stroke, Title, WaxFill, Wipe, arc, polyP, rectP } from "../crayon/kit";
import { HC, HT, HudDefs, HudPanel } from "../film/hud";
import { clamp01, lerp, ramp, rnd, springish } from "../film/common";
import { wcue } from "../timing";

const sm = (t: number) => { t = clamp01(t); return t * t * (3 - 2 * t); };
export const SAM = { skin: SKINS[0], hair: "#3a2414", shirt: C.orange, pants: C.blue };

export const S1Wake: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cThree = wcue(1, 3, "S1"), cWhat = wcue(2, 0, "S1"), cNo = wcue(3, 0, "S1"), cTrip = wcue(3, 8, "S1");
  const JUMP = 10, SLAM = 22;
  // gravity reading: 1G until the slam, glitches upward, locks at 3G on "three times"
  const g = f < SLAM ? 1 : lerp(1, 3, sm(ramp(f, SLAM, cThree + 14))) + (f < cThree + 14 ? rnd(f) * 0.3 : 0);
  // poses
  const lying = f < JUMP;
  const air = f >= JUMP && f < SLAM;
  const jumpY = air ? -Math.sin(((f - JUMP) / (SLAM - JUMP)) * Math.PI) * 260 : 0;
  const slamK = f >= SLAM ? Math.exp(-(f - SLAM) / 6) : 0;
  const squash = 1 - 0.25 * slamK;
  const shake = f >= SLAM && f < SLAM + 12 ? Math.sin(f * 4) * 14 * slamK : 0;
  // trying to stand (bob up a little, sink back)
  const tryK = f > SLAM + 20 && f < cWhat ? Math.max(0, Math.sin((f - SLAM - 20) * 0.11)) : 0;
  const strain = f > SLAM + 20 ? (rnd(Math.floor(f / 2)) - 0.5) * 5 : 0;
  // camera: wide → punch in on the face for "WHAT?!" → back out for the HUD scan
  const zIn = sm(ramp(f, cWhat - 6, cWhat + 4)) * (1 - sm(ramp(f, cNo - 4, cNo + 10)));
  const z = 1.18 + zIn * 1.0 + slamK * 0.05;
  const fx = lerp(600, 470, zIn), fy = lerp(860, 640, zIn);
  const scanK = sm(ramp(f, cNo, cNo + 14));
  const mood = f < SLAM ? "happy" : f < cWhat ? "worried" : f < cNo ? "wow" : "worried";
  return (
    <AbsoluteFill>
      <Page bg="#fff4d6">
        <g transform={`translate(${540 + shake} 900) scale(${z}) translate(${-fx} ${-fy})`}>
          {/* bedroom wall + window + floor */}
          <WaxFill pts={rectP(-40, -40, 1160, 1180)} c={C.cream} gap={36} ang={14} w={30} bg seed={2} />
          <Rect x={640} y={250} w={340} h={300} r={8} c={C.sky} seed={5} />
          <Oval cx={820} cy={360} rx={60} c={C.yellow} seed={6} />
          <Ink pts={[{ x: 810, y: 250 }, { x: 810, y: 550 }]} w={10} seed={7} />
          <Ink pts={[{ x: 640, y: 400 }, { x: 980, y: 400 }]} w={10} seed={8} />
          <WaxFill pts={rectP(-40, 1100, 1160, 900)} c={C.brown} gap={30} ang={8} w={26} bg seed={9} />
          <Ink pts={[{ x: -20, y: 1100 }, { x: 1100, y: 1096 }]} w={12} seed={10} />
          {/* alarm clock on the nightstand, ringing */}
          <Rect x={40} y={900} w={170} h={200} r={8} c={C.purple} seed={11} />
          <g transform={`translate(125 860) rotate(${f < 40 ? Math.sin(f * 2.5) * 10 : 0})`}>
            <Oval cx={0} cy={0} rx={46} c={C.red} seed={12} />
            <Oval cx={0} cy={0} rx={30} c={C.white} ink={6} seed={13} />
            <Ink pts={[{ x: 0, y: 0 }, { x: 0, y: -20 }]} w={5} seed={14} />
            <Ink pts={[{ x: 0, y: 0 }, { x: 14, y: 6 }]} w={5} seed={15} />
          </g>
          {f < 40 ? [0, 1].map((i) => <Ink key={i} pts={arc(125, 860, 70 + i * 20, 200, 250, 5)} w={7} seed={16 + i} />) : null}
          {/* the bed: legs buckle a little at the slam */}
          <g transform={`translate(600 1100) scale(1 ${squash}) translate(-600 -1100)`}>
            <Rect x={260} y={960} w={700} h={60} r={10} c={C.brown} seed={20} />
            {[280, 920].map((x, i) => <Rect key={x} x={x} y={1020} w={26} h={80} r={4} c={C.brown} seed={21 + i} />)}
            <Rect x={260} y={880 + (1 - squash) * 80} w={700} h={90 - (1 - squash) * 80} r={20} c={C.white} seed={23} />
            <Rect x={880} y={820} w={160} h={70} r={30} c={C.white} seed={24} />
          </g>
          {/* Sam */}
          {lying ? (
            <g transform="translate(600 900) rotate(-90)">
              <Kid x={0} y={0} s={0.9} adult skin={SAM.skin} hair={SAM.hair} shirt={SAM.shirt} pants={SAM.pants} mood="happy" blink={f < 6} aL={160} aR={160} seed={30} />
            </g>
          ) : (
            <g transform={`translate(${560 + strain} ${(f < SLAM ? 900 : 960) + jumpY - tryK * 60}) scale(1 ${f >= SLAM ? squash : 1}) translate(-560 -900)`}>
              <Kid x={560} y={900} s={0.9} adult sit={f >= SLAM} skin={SAM.skin} hair={SAM.hair} shirt={SAM.shirt} pants={SAM.pants}
                mood={mood} aL={air ? 165 : f < cWhat ? 30 + tryK * 40 : 150} aR={air ? 165 : f < cWhat ? 30 + tryK * 40 : 140} seed={30} />
            </g>
          )}
          {/* impact lines + dust at the slam */}
          {slamK > 0.05 ? (
            <g opacity={slamK}>
              {[-1, 1].map((s) => [0, 1, 2].map((i) => <Ink key={`${s}${i}`} pts={[{ x: 600 + s * (380 + i * 30), y: 900 + i * 40 }, { x: 600 + s * (470 + i * 40), y: 880 + i * 40 }]} w={9} seed={40 + i} />))}
              {[0, 1, 2, 3].map((i) => <Oval key={i} cx={300 + i * 200} cy={1080 - (1 - slamK) * 60} rx={40 + (1 - slamK) * 40} ry={22} c={C.grey} ink={6} seed={45 + i} />)}
            </g>
          ) : null}
          {/* sweat drops while straining */}
          {f > SLAM + 20 ? [0, 1].map((i) => {
            const t = ((f + i * 14) % 28) / 28;
            return <Shape key={i} pts={polyP([0, -14, 9, 4, 0, 14, -9, 4]).map((p) => ({ x: p.x + 470 + i * 160, y: p.y + 560 + t * 70 }))} c={C.sky} ink={5} seed={50 + i} gap={6} w={7} />;
          }) : null}
          {/* shock lines on "WHAT?!" */}
          {f >= cWhat && f < cNo ? Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2, r0 = 170 + (f % 6) * 4;
            return <Ink key={i} pts={[{ x: 470 + Math.cos(a) * r0, y: 610 + Math.sin(a) * r0 }, { x: 470 + Math.cos(a) * (r0 + 60), y: 610 + Math.sin(a) * (r0 + 60) }]} w={8} seed={60 + i} />;
          }) : null}
        </g>
        <Title f={f} inAt={SLAM} outAt={cWhat - 4} y={250} size={150} c={C.red} text="THUD!" rot={-6} dur={6} />
      </Page>
      {/* Hologram gravity meter (corner), then the body scan */}
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <HudDefs />
          {f >= SLAM - 2 ? (
            <g filter="url(#hu-glow)" transform={`translate(${lerp(0, -40, scanK)} 0)`} opacity={f < SLAM + 3 ? (f % 2 ? 0.3 : 1) : 1}>
              <rect x={640} y={420} width={380} height={300} rx={18} fill={HC.bg2} opacity={0.8} />
              <HudPanel x={640} y={420} w={380} h={300} title="GRAVITY" c={g > 2.5 ? HC.red : g > 1.5 ? HC.or : HC.cy}>
                <HT x={830} y={590} s={120} a="middle" mono c={g > 2.5 ? HC.red : g > 1.5 ? HC.or : HC.cy} ls={0}>{g.toFixed(1)}G</HT>
                <rect x={670} y={640} width={320} height={22} fill="none" stroke={HC.dim} strokeWidth={3} />
                <rect x={670} y={640} width={320 * clamp01(g / 3)} height={22} fill={g > 2.5 ? HC.red : HC.cy} />
                <HT x={670} y={700} s={22} c={HC.dim}>EARTH  ·  SURFACE</HT>
              </HudPanel>
            </g>
          ) : null}
          {scanK > 0 ? (
            <g filter="url(#hu-glow)" opacity={scanK}>
              <rect x={60} y={760} width={500} height={480} rx={18} fill={HC.bg2} opacity={0.75} />
              <HudPanel x={60} y={760} w={500} h={480} title="BODY SCAN">
                {/* wireframe body */}
                <g transform="translate(170 1180) scale(0.55)" stroke={HC.cy} strokeWidth={6} fill="none">
                  <circle cx={0} cy={-560} r={60} /><path d="M0,-500 V-230 M-90,-450 L0,-470 L90,-450 M-90,-450 L-110,-280 M90,-450 L110,-280 M-50,-230 L-60,0 M50,-230 L60,0" />
                  <path d={`M-140,${-620 + ((f * 12) % 640)} H140`} stroke={HC.green} />
                </g>
                <HT x={300} y={850} s={26} c={HC.dim}>MASS</HT>
                <HT x={300} y={905} s={52} mono c={HC.green} ls={0}>70 KG ✓</HT>
                <HT x={300} y={975} s={26} c={HC.dim}>GRAVITY</HT>
                <HT x={300} y={1030} s={52} mono c={HC.or} ls={0}>×3</HT>
                <HT x={300} y={1100} s={26} c={HC.dim}>WEIGHT FEELS</HT>
                <HT x={300} y={1160} s={52} mono c={HC.red} ls={0}>{Math.round(lerp(70, 210, sm(ramp(f, cNo + 10, cTrip))))} KG</HT>
              </HudPanel>
            </g>
          ) : null}
          {f >= cTrip - 2 ? (
            <g filter="url(#hu-glow)" opacity={Math.min(1, (f - cTrip + 2) / 4)}>
              <rect x={150} y={170} width={780} height={110} rx={14} fill={HC.bg2} opacity={0.85} stroke={HC.red} strokeWidth={4} />
              <HT x={540} y={248} s={64} a="middle" c={HC.red} ls={4}>EARTH GRAVITY: 3G</HT>
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}><Wipe f={f} dur={dur} first c={C.orange} /></svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
