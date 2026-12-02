// S6 — The final question. Hologram Earth spinning under a glowing 3G ring; the HUD zooms down to
// crayon Sam straining to stand, the frame FREEZES with a flash, then "COULD YOU SURVIVE 3G?" and the
// FictionalEngineer end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, CrayonDefs, Kid, Rect, WaxFill, rectP } from "../crayon/kit";
import { HC, HT, HudFrame, HudPanel } from "../film/hud";
import { clamp01, lerp, ramp, rnd, springish } from "../film/common";
import { wcue } from "../timing";
import { SAM } from "./S1Wake";

const sm = (t: number) => { t = clamp01(t); return t * t * (3 - 2 * t); };

export const S6Question: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cCould = wcue(17, 0, "S6"), cYou = wcue(17, 1, "S6"), cGrav = wcue(17, 9, "S6");
  const FREEZE = cGrav + 10;
  const END = FREEZE + 16;
  const frozen = f >= FREEZE;
  const ff = frozen ? FREEZE : f;
  // camera: Earth wide → dive to Sam
  const dive = sm(ramp(f, cCould - 6, cYou + 18));
  const earthZ = lerp(1, 5, dive);
  const earthOp = 1 - sm(ramp(f, cYou + 4, cYou + 18));
  const camK = sm(ramp(f, cYou + 6, cYou + 20));
  const flash = frozen ? Math.exp(-(f - FREEZE) / 3) : 0;
  const strain = frozen ? 0 : (rnd(Math.floor(f / 2)) - 0.5) * 8;
  const lift = frozen ? 0.3 : Math.max(0, Math.sin(f * 0.16)) * 0.6;
  const endK = sm(ramp(f, END, END + 12));
  return (
    <AbsoluteFill>
      <HudFrame f={f} zoom={1} under={
        camK > 0 && f < END + 12 ? (
          <g opacity={camK * (1 - endK)}>
            <CrayonDefs se={(Math.floor(ff / 3) % 3) + 1} />
            <clipPath id="s6view"><rect x={120} y={430} width={840} height={820} rx={20} /></clipPath>
            <g clipPath="url(#s6view)" filter={frozen ? "url(#s6bw)" : undefined}>
              <rect x={120} y={430} width={840} height={820} fill="#fff4d6" />
              <WaxFill pts={rectP(120, 430, 840, 560)} c={C.cream} gap={34} ang={14} w={28} bg seed={3} />
              <WaxFill pts={rectP(120, 990, 840, 300)} c={C.brown} gap={30} ang={8} w={24} bg seed={4} />
              <g transform={`translate(${540 + strain} ${1180 - lift * 70})`}>
                <Kid x={0} y={0} s={1.25} adult skin={SAM.skin} hair={SAM.hair} shirt={SAM.shirt} pants={SAM.pants} mood="worried" aL={40 + lift * 50} aR={40 + lift * 50} seed={30} />
              </g>
              {!frozen ? [0, 1, 2].map((i) => <Rect key={i} x={300 + i * 200} y={480 + ((ff * 6 + i * 50) % 160)} w={18} h={60} r={9} c={C.sky} ink={5} seed={50 + i} gap={6} />) : null}
            </g>
            <defs>
              <filter id="s6bw"><feColorMatrix type="saturate" values="0.15" /><feComponentTransfer><feFuncR type="linear" slope="1.1" /><feFuncG type="linear" slope="1.05" /></feComponentTransfer></filter>
            </defs>
          </g>
        ) : null
      }>
        {/* spinning hologram Earth with a 3G ring */}
        {earthOp > 0.01 ? (
          <g opacity={earthOp} transform={`translate(540 820) scale(${earthZ}) translate(-540 -820)`}>
            <circle cx={540} cy={820} r={300} fill={HC.cy} fillOpacity={0.07} stroke={HC.cy} strokeWidth={5} />
            {Array.from({ length: 8 }, (_, i) => {
              const ph = ((i / 8) * Math.PI + f * 0.03) % Math.PI;
              const rx = Math.abs(Math.cos(ph)) * 300;
              return <ellipse key={i} cx={540} cy={820} rx={rx} ry={300} fill="none" stroke={HC.cy} strokeWidth={2.4} opacity={0.6} />;
            })}
            {[-200, -100, 0, 100, 200].map((dy) => <ellipse key={dy} cx={540} cy={820 + dy} rx={Math.sqrt(300 * 300 - dy * dy)} ry={22} fill="none" stroke={HC.dim} strokeWidth={2} />)}
            <ellipse cx={540} cy={820} rx={420} ry={90} fill="none" stroke={HC.red} strokeWidth={8} transform={`rotate(-14 540 820)`} />
            <g transform="translate(860 640)">
              <rect x={-90} y={-60} width={180} height={100} rx={12} fill={HC.bg2} stroke={HC.red} strokeWidth={4} />
              <HT x={0} y={20} s={74} a="middle" mono c={HC.red} ls={0}>3G</HT>
            </g>
            {Array.from({ length: 10 }, (_, i) => {
              const a = (i / 10) * Math.PI * 2, r = 330 + ((f * 5 + i * 20) % 120);
              return <path key={i} d={`M${540 + Math.cos(a) * (r + 60)},${820 + Math.sin(a) * (r + 60)} L${540 + Math.cos(a) * r},${820 + Math.sin(a) * r}`} stroke={HC.or} strokeWidth={4} opacity={0.7} />;
            })}
          </g>
        ) : null}
        {/* viewfinder chrome around Sam */}
        {camK > 0 && f < END + 12 ? (
          <g opacity={camK * (1 - endK)}>
            <rect x={120} y={430} width={840} height={820} rx={20} fill="none" stroke={frozen ? HC.red : HC.cy} strokeWidth={6} />
            <HudPanel x={140} y={350} w={420} h={60} c={frozen ? HC.red : HC.cy}>
              <HT x={170} y={393} s={32} c={frozen ? HC.red : HC.cy}>{frozen ? "■ FRAME FROZEN" : "● SUBJECT: STAND UP"}</HT>
            </HudPanel>
            <HT x={940} y={395} s={34} a="end" mono c={HC.or}>3.0G</HT>
          </g>
        ) : null}
        {/* end card */}
        {endK > 0 ? (
          <g opacity={endK}>
            <HT x={540} y={430} s={78} a="middle" c={HC.white} ls={3}>COULD YOU</HT>
            <HT x={540} y={530} s={92} a="middle" c={HC.red} ls={3}>SURVIVE 3G?</HT>
            <HT x={540} y={720} s={30} a="middle" c={HC.dim} ls={8}>A WHAT-IF STORY BY</HT>
            <text x={540} y={880} textAnchor="middle" fontFamily="Lilita One" fontSize={150 * Math.min(1, springish(f - END - 6, 160, 12))} fill="#ffd23f">Fictional</text>
            <text x={540} y={1040} textAnchor="middle" fontFamily="Lilita One" fontSize={150 * Math.min(1, springish(f - END - 12, 160, 12))} fill="#3fe0ff">Engineer</text>
            <rect x={250} y={1080} width={580 * sm(ramp(f, END + 24, END + 40))} height={6} fill={HC.cy} />
            <HT x={540} y={1140} s={30} a="middle" c={HC.white} ls={3} op={sm(ramp(f, END + 28, END + 40))}>QUESTION REALITY. EXPLORE POSSIBILITIES.</HT>
          </g>
        ) : null}
      </HudFrame>
      {/* freeze flash */}
      {flash > 0.02 ? <AbsoluteFill style={{ background: "#ffffff", opacity: flash * 0.9 }} /> : null}
      {/* title for "could YOU survive" before the dive */}
      {f >= cCould && f < cYou + 16 ? (
        <AbsoluteFill>
          <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
            <text x={540} y={300} textAnchor="middle" fontFamily="Tektur" fontSize={86} fill={HC.cy} opacity={Math.min(1, (f - cCould) / 4)} letterSpacing={4}>COULD YOU…?</text>
          </svg>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
