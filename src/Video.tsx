import React from 'react';
import { Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import './styles.css';
import timing from './narration_timing.json';
import { Atmosphere } from './components/Atmosphere';
import { Subtitles } from './components/Subtitles';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2RelatableExample } from './scenes/Scene2RelatableExample';
import { Scene3CoreMechanism } from './scenes/Scene3CoreMechanism';
import { Scene4Contrast } from './scenes/Scene4Contrast';
import { Scene5Resolution } from './scenes/Scene5Resolution';

export interface ExplainerVideoProps {
  showSubtitles?: boolean;
  [key: string]: unknown;
}

export const ExplainerVideo: React.FC<ExplainerVideoProps> = ({ showSubtitles = false }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const s = timing.scenes;
  const f = (sec: number) => Math.round(sec * fps);

  const s1Start = f(s.HOOK.start);
  const s2Start = f(s.EXAMPLE.start);
  const s3Start = f(s.MECHANISM.start);
  const s4Start = f(s.CONTRAST.start);
  const s5Start = f(s.RESOLUTION.start);

  const s1Dur = s2Start - s1Start;
  const s2Dur = s3Start - s2Start;
  const s3Dur = s4Start - s3Start;
  const s4Dur = s5Start - s4Start;
  const s5Dur = durationInFrames - s5Start;

  let accent = '#38BDF8';
  if (t >= s.EXAMPLE.start && t < s.MECHANISM.start) accent = '#10B981';
  else if (t >= s.MECHANISM.start && t < s.CONTRAST.start) accent = '#F59E0B';
  else if (t >= s.CONTRAST.start && t < s.RESOLUTION.start) accent = '#EF4444';
  else if (t >= s.RESOLUTION.start) accent = '#38BDF8';

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, overflow: 'hidden', background: '#070B14' }}>
      <Atmosphere accentColor={accent} progress={frame / durationInFrames} />

      <Sequence from={s1Start} durationInFrames={s1Dur}>
        <Scene1Hook durationInFrames={s1Dur} />
      </Sequence>

      <Sequence from={s2Start} durationInFrames={s2Dur}>
        <Scene2RelatableExample durationInFrames={s2Dur} />
      </Sequence>

      <Sequence from={s3Start} durationInFrames={s3Dur}>
        <Scene3CoreMechanism durationInFrames={s3Dur} />
      </Sequence>

      <Sequence from={s4Start} durationInFrames={s4Dur}>
        <Scene4Contrast durationInFrames={s4Dur} />
      </Sequence>

      <Sequence from={s5Start} durationInFrames={s5Dur}>
        <Scene5Resolution durationInFrames={s5Dur} />
      </Sequence>

      {showSubtitles && <Subtitles />}
    </div>
  );
};
