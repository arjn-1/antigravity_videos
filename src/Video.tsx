import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import './styles.css';
import timing from './narration_timing.json';
import { CourtBackground } from './components/CourtBackground';
import { Subtitles } from './components/Subtitles';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2CourtGathers } from './scenes/Scene2CourtGathers';
import { Scene3BirbalChallenge } from './scenes/Scene3BirbalChallenge';
import { Scene4TheSilence } from './scenes/Scene4TheSilence';
import { Scene5EvenTheEmperor } from './scenes/Scene5EvenTheEmperor';
import { Scene6BirbalReveals } from './scenes/Scene6BirbalReveals';
import { Scene7Moral } from './scenes/Scene7Moral';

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

  const s1Start = 0;
  const s2Start = f(s.SCENE_2.start);
  const s3Start = f(s.SCENE_3.start);
  const s4Start = f(s.SCENE_4.start);
  const s5Start = f(s.SCENE_5.start);
  const s6Start = f(s.SCENE_6.start);
  const s7Start = f(s.SCENE_7.start);

  const s1Dur = s2Start - s1Start;
  const s2Dur = s3Start - s2Start;
  const s3Dur = s4Start - s3Start;
  const s4Dur = s5Start - s4Start;
  const s5Dur = s6Start - s5Start;
  const s6Dur = s7Start - s6Start;
  const s7Dur = durationInFrames - s7Start;

  // Show royal throne in court scenes (scenes 2 through 6)
  const isCourtScene = t >= s.SCENE_2.start && t < s.SCENE_7.start;

  return (
    <div style={{ position: 'relative', width: 1080, height: 1920, overflow: 'hidden', background: '#070B14' }}>
      <CourtBackground glowColor="#FACC15" showThrone={isCourtScene} />

      {/* Audio Layer: Mixed voiceover + procedural royal underscore + SFX */}
      <Audio src={staticFile('mix.wav')} />

      {/* 7 Story Scenes */}
      <Sequence from={s1Start} durationInFrames={s1Dur}>
        <Scene1Hook durationInFrames={s1Dur} />
      </Sequence>

      <Sequence from={s2Start} durationInFrames={s2Dur}>
        <Scene2CourtGathers durationInFrames={s2Dur} />
      </Sequence>

      <Sequence from={s3Start} durationInFrames={s3Dur}>
        <Scene3BirbalChallenge durationInFrames={s3Dur} />
      </Sequence>

      <Sequence from={s4Start} durationInFrames={s4Dur}>
        <Scene4TheSilence durationInFrames={s4Dur} />
      </Sequence>

      <Sequence from={s5Start} durationInFrames={s5Dur}>
        <Scene5EvenTheEmperor durationInFrames={s5Dur} />
      </Sequence>

      <Sequence from={s6Start} durationInFrames={s6Dur}>
        <Scene6BirbalReveals durationInFrames={s6Dur} />
      </Sequence>

      <Sequence from={s7Start} durationInFrames={s7Dur}>
        <Scene7Moral durationInFrames={s7Dur} />
      </Sequence>

      {/* Dynamic Synchronized Subtitles */}
      {showSubtitles && <Subtitles />}
    </div>
  );
};
